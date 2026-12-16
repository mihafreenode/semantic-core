using System.Diagnostics;
using System.Globalization;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace AtlasRender;

// export --scenes <file> --out <dir> [--mode record|replay] [--browser on] [--only <prefix>] [--against <stored dir>]
//        [--parallel <n>] [--clock <instant>] [--fixtures <dir>]
// serve  --scenes <file> [--port <n>] [--mode replay] [--clock <instant>] [--fixtures <dir>]
//
// Exit codes: 0 every scene drawn; 1 a scene has problems; 2 wrong use; 3 a scene differs from the stored pages.
internal static partial class Tool
{
    private static async Task<int> Main(string[] args)
    {
        var options = Arguments.Parse(args);
        if (options.Command is not ("export" or "serve") || options.Get("scenes", "").Length == 0)
        {
            Console.Error.WriteLine("usage: export --scenes <file> --out <dir> [--mode record|replay] [--browser on] [--only <prefix>] [--against <dir>] [--parallel <n>] | serve --scenes <file> [--port <n>] [--mode replay]");
            return 2;
        }
        using var network = new NetworkWatch();
        var repository = Repository.Root();
        var work = Path.Combine(Path.GetTempPath(), "atlas-render-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(work);
        var diagnostics = new Diagnostics();
        var started = Stopwatch.StartNew();
        IPreviewHost? host = null;
        try
        {
            var scenesFile = Path.GetFullPath(options.Get("scenes", ""));
            var plan = JsonSerializer.Deserialize<ScenePlan>(await File.ReadAllTextAsync(scenesFile), Json.Options)
                ?? throw new InvalidOperationException("The scenes file is empty.");
            var fixtures = Path.GetFullPath(options.Get("fixtures", Path.Combine(Path.GetDirectoryName(scenesFile)!, "fixtures")));
            var replay = options.Get("mode", "record") == "replay";
            var valuesFile = Path.Combine(fixtures, "_values.json");
            var recorded = replay && File.Exists(valuesFile)
                ? JsonSerializer.Deserialize<Dictionary<string, string>>(await File.ReadAllTextAsync(valuesFile))! : [];
            // A replay stands at the instant its answers were recorded; a recording runs on the real clock.
            var instant = options.Get("clock", recorded.GetValueOrDefault("_clock", "")) is { Length: > 0 } text
                ? DateTimeOffset.Parse(text, CultureInfo.InvariantCulture, DateTimeStyles.AssumeUniversal) : DateTimeOffset.UtcNow;
            var time = new SceneTime(instant, frozen: replay);
            var catalog = new SceneCatalog(plan, fixtures, replay);
            var setup = new HostSetup(repository, work, catalog, diagnostics, time);
            host = Provider.Create(setup);

            if (options.Command == "serve")
            {
                var address = host.Start(int.Parse(options.Get("port", "8150"), CultureInfo.InvariantCulture))!;
                var values = recorded.Where(p => p.Key[0] != '_').ToDictionary(p => p.Key, p => p.Value);
                Console.WriteLine($"atlas-render: the application with fixture data is on {address} (started in {started.ElapsedMilliseconds} ms).");
                foreach (var scene in plan.Scenes)
                    Console.WriteLine($"  {scene.Scene}: {new Uri(address, SceneCatalog.Address(scene with { Path = Fill(scene.Path, values) }))}");
                Console.WriteLine("ready");
                var stop = new TaskCompletionSource();
                Console.CancelKeyPress += (_, e) => { e.Cancel = true; stop.TrySetResult(); };
                await stop.Task;
                return 0;
            }

            var outDir = Path.GetFullPath(options.Get("out", ""));
            var only = options.Get("only", "");
            if (!replay && only.Length > 0 && (plan.Recipes?.Count ?? 0) > 0)
            {
                // A recipe makes new identifiers every time it runs; recording some scenes against them would
                // leave the rest of the fixture set pointing at identifiers that no longer exist.
                Console.Error.WriteLine("atlas-render: --only needs --mode replay when the scenes file has recipes; record the whole set instead.");
                return 2;
            }
            var parallel = int.Parse(options.Get("parallel", "1"), CultureInfo.InvariantCulture);
            var withBrowser = options.Get("browser", "off") == "on";
            var origin = host.Start(withBrowser ? 0 : null);
            if (origin is not null) network.Own(origin.Port);
            var exporter = new Exporter(host, outDir, diagnostics, network);
            var startup = await exporter.StartAsync();
            var startupNetwork = network.Drain();
            await using var capture = withBrowser ? await BrowserCapture.StartAsync(origin!, Provider.BrowserReady) : null;
            exporter.Browser = capture;
            network.Drain(); // the browser's own sockets to this host are not the application leaving the process
            var selected = plan.Scenes.Where(s => s.Scene.StartsWith(only, StringComparison.Ordinal)).ToArray();
            var results = new SceneResult[selected.Length];
            // Scenes of the untouched seed are drawn before any recipe changes the data.
            for (var i = 0; i < selected.Length; i++)
                if (selected[i].BeforeRecipes) results[i] = await exporter.ExportAsync(selected[i]);
            var prepare = await exporter.PrepareAsync(plan, instant, fixtures, replay, Provider.RecipePatience);
            var recipeNetwork = network.Drain();
            Console.WriteLine($"  recipes ran in {prepare} ms; network during recipes: {(recipeNetwork.Count == 0 ? "none" : string.Join(" | ", recipeNetwork))}");
            var render = Stopwatch.StartNew();
            await Parallel.ForEachAsync(Enumerable.Range(0, selected.Length).Where(i => !selected[i].BeforeRecipes),
                new ParallelOptions { MaxDegreeOfParallelism = parallel }, async (i, _) => results[i] = await exporter.ExportAsync(selected[i]));
            render.Stop();
            // What happened in no scene's request: background work of the application, or a page in a browser
            // whose connection outlived its request. It belongs to the run and fails it.
            var outside = diagnostics.Take("");
            // A trial is a state worth seeing that the atlas has no scene for; it is kept apart from the atlas's scenes.
            var trial = selected.Where(s => s.Trial).Select(s => s.Scene).ToHashSet(StringComparer.Ordinal);
            var manifest = new Manifest(
                Provider: Provider.Name,
                Kind: "fixture",
                Mechanism: Provider.Mechanism,
                Fidelity: Provider.Fidelity,
                Commit: Repository.Describe(repository),
                CapturedAt: DateTimeOffset.UtcNow.ToString("O", CultureInfo.InvariantCulture),
                Clock: instant.ToString("O", CultureInfo.InvariantCulture),
                StartupMilliseconds: startup,
                TotalMilliseconds: started.ElapsedMilliseconds,
                HostedServicesKept: host.HostedKept,
                HostedServicesRemoved: host.HostedRemoved,
                StartupNetwork: [.. startupNetwork, .. recipeNetwork],
                Scenes: [.. results.Where(r => !trial.Contains(r.Scene))],
                OutsideAnyScene: outside.Count == 0 ? null : outside,
                Trials: trial.Count == 0 ? null : [.. results.Where(r => trial.Contains(r.Scene))]);
            var manifestPath = Path.Combine(outDir, "manifest.json");
            await File.WriteAllTextAsync(manifestPath + ".tmp", JsonSerializer.Serialize(manifest, Json.Options));
            File.Move(manifestPath + ".tmp", manifestPath, overwrite: true);
            foreach (var r in results)
                Console.WriteLine($"{(r.Ok ? "ok  " : "FAIL")} {r.Scene,-44} {r.Status} {r.Milliseconds,5} ms {r.Bytes,8} B {string.Join("; ", r.Problems)}");
            Console.WriteLine($"atlas-render: {results.Count(r => r.Ok)} of {results.Length} scenes written to {outDir}");
            Console.WriteLine($"  host start {startup} ms; scenes {render.ElapsedMilliseconds} ms at parallel {parallel}; total {started.ElapsedMilliseconds} ms; working set {Process.GetCurrentProcess().WorkingSet64 / (1024 * 1024)} MB");
            Console.WriteLine($"  hosted services kept: {string.Join(", ", host.HostedKept)}");
            Console.WriteLine($"  hosted services removed: {string.Join(", ", host.HostedRemoved)}");
            Console.WriteLine($"  network at startup: {(startupNetwork.Count == 0 ? "none" : string.Join(" | ", startupNetwork))}");
            // Regression: the same scenes drawn again must be the pages that were stored.
            if (options.Get("against", "") is { Length: > 0 } stored)
            {
                var changed = results.Where(r => r.Ok && !Same(Path.Combine(outDir, r.File), Path.Combine(Path.GetFullPath(stored), r.File))).Select(r => r.Scene).ToArray();
                Console.WriteLine(changed.Length == 0 ? $"  unchanged against {stored}: all {results.Count(r => r.Ok)} scenes" : $"  CHANGED against {stored}: {string.Join(", ", changed)}");
                if (changed.Length > 0) return 3;
            }
            foreach (var line in outside) Console.WriteLine("  outside any scene: " + line);
            return results.All(r => r.Ok) && outside.Count == 0 ? 0 : 1;
        }
        finally
        {
            if (host is not null) await host.DisposeAsync();
            Provider.Release();
            try { Directory.Delete(work, recursive: true); } catch (IOException) { } catch (UnauthorizedAccessException) { }
        }
    }

    private static bool Same(string a, string b) => File.Exists(a) && File.Exists(b) && Normal().Replace(File.ReadAllText(a), "") == Normal().Replace(File.ReadAllText(b), "");

    // What may differ between two captures of one unchanged scene: what a browser writes onto elements while a
    // page lives. Add to this only what was seen to differ, and say in the provider's notes why it may.
    [GeneratedRegex(@"\sstyle=""[^""]*""|\s(data-permanent|aria-activedescendant)=""[^""]*""")]
    private static partial Regex Normal();

    private static string Fill(string path, Dictionary<string, string> values)
    {
        foreach (var (name, value) in values) path = path.Replace("${" + name + "}", value, StringComparison.Ordinal);
        return path;
    }
}
