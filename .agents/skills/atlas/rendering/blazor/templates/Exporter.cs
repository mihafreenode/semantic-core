using System.Diagnostics;
using System.Text.RegularExpressions;
using AngleSharp.Dom;
using AngleSharp.Html.Parser;

namespace AtlasRender;

/// <summary>Asks the host for a scene's address and saves the answer as a page a browser can open from disk.</summary>
internal sealed partial class Exporter(IPreviewHost host, string outDir, Diagnostics diagnostics, NetworkWatch network)
{
    private readonly HashSet<string> _assets = new(StringComparer.Ordinal);
    private HttpClient _client = null!;

    public async Task<long> StartAsync()
    {
        Directory.CreateDirectory(Path.Combine(outDir, "_assets"));
        var watch = Stopwatch.StartNew();
        _client = host.Client();
        using var response = await _client.GetAsync(new Uri(host.ReadyPath, UriKind.Relative));
        return watch.ElapsedMilliseconds;
    }

    public RecipeRunner? Recipes { get; private set; }
    public BrowserCapture? Browser { get; set; }

    public async Task<long> PrepareAsync(ScenePlan plan, DateTimeOffset now, string fixtures, bool replay, TimeSpan patience)
    {
        var watch = Stopwatch.StartNew();
        Recipes = new RecipeRunner(_client, now, patience);
        var valuesFile = Path.Combine(fixtures, "_values.json");
        if (replay)
        {
            // The ids a recorded answer was asked for are part of the recording.
            if (File.Exists(valuesFile))
                foreach (var (name, value) in System.Text.Json.JsonSerializer.Deserialize<Dictionary<string, string>>(await File.ReadAllTextAsync(valuesFile))!)
                    if (name[0] != '_') Recipes.Values[name] = value;
            return watch.ElapsedMilliseconds;
        }
        foreach (var recipe in plan.Recipes ?? []) await Recipes.RunAsync(recipe);
        Directory.CreateDirectory(fixtures);
        var saved = new Dictionary<string, string>(Recipes.Values) { ["_clock"] = now.ToString("O", System.Globalization.CultureInfo.InvariantCulture) };
        await File.WriteAllTextAsync(valuesFile, System.Text.Json.JsonSerializer.Serialize(saved, Json.Options));
        return watch.ElapsedMilliseconds;
    }

    public async Task<SceneResult> ExportAsync(SceneRequest scene)
    {
        var watch = Stopwatch.StartNew();
        var problems = new List<string>();
        var file = scene.Scene + ".html";
        long bytes = 0;
        var status = 0;
        string? screenshot = null;
        SceneResult Result() => new(scene.Scene, scene.Path, scene.State, status, problems.Count == 0, watch.ElapsedMilliseconds, bytes, file,
            problems, network.Drain(), scene.Capture ?? "prerender", screenshot is null ? null : scene.Scene + ".png");
        try
        {
            var address = SceneCatalog.Address(scene with { Path = Recipes?.Fill(scene.Path) ?? scene.Path });
            string html;
            if (scene.Capture == "browser")
            {
                if (Browser is null) { problems.Add("this scene needs a browser; run with --browser"); return Result(); }
                (status, html, screenshot) = await Browser.CaptureAsync(scene, address, Path.Combine(outDir, scene.Scene + ".png"), problems);
            }
            else
            {
                using var request = new HttpRequestMessage(HttpMethod.Get, new Uri(address, UriKind.Relative));
                if (scene.Locale is { } locale) request.Headers.AcceptLanguage.ParseAdd(locale);
                using var response = await _client.SendAsync(request);
                status = (int)response.StatusCode;
                html = await response.Content.ReadAsStringAsync();
            }
            if (status is < 200 or > 299) problems.Add($"the host answered {status}");
            var document = await new HtmlParser().ParseDocumentAsync(html);
            foreach (var script in document.QuerySelectorAll("script").ToArray()) script.Remove();
            // Comments carry the renderer's per-request markers and nothing a reader sees.
            foreach (var comment in document.Descendants<AngleSharp.Dom.IComment>().ToArray()) comment.Remove();
            // A per-request token no reader sees; left in, no two captures of one scene would be equal.
            foreach (var token in document.QuerySelectorAll("input[name=__RequestVerificationToken]")) token.SetAttribute("value", "");
            // Handles the framework gives an element for one session only.
            foreach (var element in document.All)
                foreach (var attribute in element.Attributes.Where(at => at.Name.StartsWith("_bl_", StringComparison.Ordinal)).ToArray())
                    element.RemoveAttribute(attribute.Name);
            foreach (var extra in document.QuerySelectorAll("link[rel=preload], link[rel=modulepreload], base").ToArray()) extra.Remove();
            foreach (var link in document.QuerySelectorAll("link[href]"))
                link.SetAttribute("href", await AssetAsync(link.GetAttribute("href")!, problems));
            foreach (var image in document.QuerySelectorAll("img[src]"))
                image.SetAttribute("src", await AssetAsync(image.GetAttribute("src")!, problems));
            if (document.Body is null || document.Body.TextContent.Trim().Length == 0) problems.Add("the page body is empty");
            var text = "<!DOCTYPE html>\n" + document.DocumentElement.OuterHtml;
            bytes = text.Length;
            var target = Path.Combine(outDir, file);
            await File.WriteAllTextAsync(target + ".tmp", text);
            File.Move(target + ".tmp", target, overwrite: true);
        }
        catch (Exception exception) when (exception is HttpRequestException or InvalidOperationException or TaskCanceledException or Microsoft.Playwright.PlaywrightException or TimeoutException)
        {
            problems.Add(exception.GetType().Name + ": " + exception.Message);
        }
        problems.AddRange(diagnostics.Take(scene.Scene));
        return Result();
    }

    private async Task<string> AssetAsync(string href, List<string> problems)
    {
        if (href.StartsWith("data:", StringComparison.Ordinal) || href.StartsWith('#')) return href;
        if (Uri.TryCreate(href, UriKind.Absolute, out var absolute) && absolute.Scheme is "http" or "https")
        {
            problems.Add("the page links to another origin: " + href);
            return href;
        }
        var path = href.Split('?', '#')[0].TrimStart('/');
        var local = "_assets/" + path;
        if (!_assets.Add(path)) return local;
        using var response = await _client.GetAsync(new Uri("/" + path, UriKind.Relative));
        if (!response.IsSuccessStatusCode) { problems.Add($"asset {path} answered {(int)response.StatusCode}"); return local; }
        var target = Path.Combine(outDir, "_assets", path.Replace('/', Path.DirectorySeparatorChar));
        Directory.CreateDirectory(Path.GetDirectoryName(target)!);
        var content = await response.Content.ReadAsByteArrayAsync();
        await File.WriteAllBytesAsync(target, content);
        if (path.EndsWith(".css", StringComparison.OrdinalIgnoreCase))
        {
            var folder = path.Contains('/', StringComparison.Ordinal) ? path[..(path.LastIndexOf('/') + 1)] : "";
            foreach (Match match in CssUrl().Matches(System.Text.Encoding.UTF8.GetString(content)))
            {
                var reference = match.Groups[1].Value.Trim('\'', '"', ' ');
                if (reference.Length == 0 || reference.StartsWith("data:", StringComparison.Ordinal) || reference.StartsWith('#')) continue;
                var resolved = reference.StartsWith('/') ? reference : folder + reference;
                await AssetAsync("/" + Normalise(resolved), problems);
            }
        }
        return local;
    }

    private static string Normalise(string path)
    {
        var parts = new List<string>();
        foreach (var part in path.TrimStart('/').Split('/'))
        {
            if (part == "." || part.Length == 0) continue;
            if (part == "..") { if (parts.Count > 0) parts.RemoveAt(parts.Count - 1); continue; }
            parts.Add(part);
        }
        return string.Join('/', parts);
    }

    [GeneratedRegex(@"url\(([^)]+)\)|@import\s+['""]([^'""]+)['""]")]
    private static partial Regex CssUrl();
}
