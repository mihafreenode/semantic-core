// Atlas rendering provider, ASP.NET Core / Blazor. Copy into a test project of the application; see ../guidance.md.
// Nothing in this file names an application. What is specific to one lives in Provider.cs.
using System.Collections.Concurrent;
using System.Diagnostics;
using System.Diagnostics.Tracing;
using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

namespace AtlasRender;

/// <summary>The scenes file: what to draw, and the recipes that bring the application's data to a state.</summary>
internal sealed record ScenePlan(IReadOnlyList<SceneRequest> Scenes, IReadOnlyList<Recipe>? Recipes = null);

/// <summary>
/// One scene. State is "seed" (the application answers from what it holds), "record:set" (the same, and every
/// answer at a seam is written to the fixture set) or "replay:set" (answered only from that set).
/// </summary>
internal sealed record SceneRequest(string Scene, string Path, string? State = null, string? Note = null, bool BeforeRecipes = false,
    string? Capture = null, IReadOnlyList<SceneStep>? Steps = null, IReadOnlyList<string>? Deny = null,
    IReadOnlyList<string>? Fail = null, IReadOnlyList<string>? Hold = null, bool Trial = false,
    string? Locale = null, string? TimeZone = null, int? Width = null, int? Height = null);

/// <summary>One thing a person does before the scene is the scene: press, type, or wait for something to be there.</summary>
internal sealed record SceneStep(string? Click = null, string? Fill = null, string? Text = null, string? WaitFor = null);

internal sealed record SceneResult(string Scene, string Path, string? State, int Status, bool Ok, long Milliseconds, long Bytes,
    string File, IReadOnlyList<string> Problems, IReadOnlyList<string> Network, string Capture = "prerender", string? Screenshot = null);

/// <summary>What the atlas reads beside the pages. See rendering/contract.md, "Evidence manifest".</summary>
internal sealed record Manifest(string Provider, string Kind, string Mechanism, IReadOnlyList<string> Fidelity, string Commit, string CapturedAt,
    string Clock, long StartupMilliseconds, long TotalMilliseconds, IReadOnlyList<string> HostedServicesKept,
    IReadOnlyList<string> HostedServicesRemoved, IReadOnlyList<string> StartupNetwork, IReadOnlyList<SceneResult> Scenes,
    IReadOnlyList<string>? OutsideAnyScene = null, IReadOnlyList<SceneResult>? Trials = null);

/// <summary>What a provider is given to build its host from.</summary>
internal sealed record HostSetup(string Repository, string Work, SceneCatalog Catalog, Diagnostics Diagnostics, SceneTime Time);

/// <summary>What the tool needs of a host, whatever the application's entry point is.</summary>
internal interface IPreviewHost : IAsyncDisposable
{
    /// <summary>Starts the host if it has not started. With a port (0 for any), it listens on a real socket.</summary>
    Uri? Start(int? port);
    HttpClient Client();
    IServiceProvider Services { get; }
    IReadOnlyList<string> HostedKept { get; }
    IReadOnlyList<string> HostedRemoved { get; }
    /// <summary>An address that answers when the application is up, e.g. a liveness endpoint or "/".</summary>
    string ReadyPath { get; }
}

/// <summary>
/// The application's own entry point inside the integration test host. A provider derives from this, names the
/// settings that point the application at throwaway storage, and replaces the few services that reach outside.
/// </summary>
internal abstract class PreviewHost<TEntryPoint>(HostSetup setup) : WebApplicationFactory<TEntryPoint>, IPreviewHost where TEntryPoint : class
{
    private readonly List<string> _kept = [], _removed = [];
    protected HostSetup Setup { get; } = setup;
    public IReadOnlyList<string> HostedKept => _kept;
    public IReadOnlyList<string> HostedRemoved => _removed;
    public virtual string ReadyPath => "/";

    /// <summary>
    /// The web project's directory, where its settings files and static files are. The test host finds it by
    /// itself only when a solution file sits above the tool; saying it here works everywhere.
    /// </summary>
    protected virtual string? ContentRoot => null;
    /// <summary>The environment name the application starts in. The provider's choice, stated in the manifest.</summary>
    protected virtual string Environment => "Development";
    /// <summary>Settings that point the application at storage under <see cref="HostSetup.Work"/> and switch optional integrations off.</summary>
    protected virtual IReadOnlyDictionary<string, string?> Settings => new Dictionary<string, string?>();
    /// <summary>Background services to take out, by type name. Keep everything a recipe needs to finish its work.</summary>
    protected virtual bool RemoveHosted(string typeName) => false;
    /// <summary>Replace what reaches outside the process or decides who is looking. Runs after the application's own registrations.</summary>
    protected abstract void Replace(IServiceCollection services);

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment(Environment);
        builder.ConfigureLogging(logging => logging.SetMinimumLevel(LogLevel.Warning));
        builder.ConfigureAppConfiguration((_, configuration) =>
            Microsoft.Extensions.Configuration.MemoryConfigurationBuilderExtensions.AddInMemoryCollection(configuration, Settings));
        builder.ConfigureTestServices(services =>
        {
            foreach (var descriptor in services.Where(d => d.ServiceType == typeof(IHostedService)).ToArray())
            {
                var name = descriptor.ImplementationType?.Name ?? "(registered by a factory)";
                if (RemoveHosted(name)) { services.Remove(descriptor); _removed.Add(name); } else _kept.Add(name);
            }
            services.AddHttpContextAccessor();
            services.AddSingleton(Setup.Catalog);
            services.AddSingleton(Setup.Diagnostics);
            services.AddScoped<SceneContext>();
            Replace(services);
            // Anything that tries to leave the process over HTTP is refused and written down.
            services.ConfigureHttpClientDefaults(http => http.ConfigurePrimaryHttpMessageHandler(provider =>
                new RefusingHandler(Setup.Diagnostics, provider.GetService<IHttpContextAccessor>())));
        });
    }

    public Uri? Start(int? port)
    {
        if (ContentRoot is { } root)
            System.Environment.SetEnvironmentVariable("ASPNETCORE_TEST_CONTENTROOT_" +
                typeof(TEntryPoint).Assembly.GetName().Name!.ToUpperInvariant().Replace('.', '_'), root);
        if (port is not { } p) { _ = Server; return null; }
        UseKestrel(p);
        StartServer();
        // On a real socket the factory's own client does not learn the port; ask the server.
        var listening = Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()!.Addresses.First();
        return _origin = new UriBuilder(listening) { Host = "localhost" }.Uri;
    }

    private Uri? _origin;
    public HttpClient Client() => _origin is null
        ? CreateClient(new WebApplicationFactoryClientOptions { AllowAutoRedirect = true })
        : new HttpClient { BaseAddress = _origin };

    /// <summary>
    /// Wraps a registered service so that its answers are recorded and replayed per scene. The real service keeps
    /// its lifetime. The wrapper of a singleton is made per scope, because a scene is known per scope; a singleton
    /// that itself consumes the wrapped service will then be refused by scope validation, which is the signal to
    /// put the seam one level further in.
    /// </summary>
    protected void Seam<TService>(IServiceCollection services) where TService : class
    {
        var original = services.Last(d => d.ServiceType == typeof(TService));
        services.Remove(original);
        services.Add(new ServiceDescriptor(typeof(Inner<TService>), provider => new Inner<TService>((TService)(original.ImplementationInstance
            ?? original.ImplementationFactory?.Invoke(provider)
            ?? ActivatorUtilities.CreateInstance(provider, original.ImplementationType!))), original.Lifetime));
        services.Add(new ServiceDescriptor(typeof(TService), provider => SceneSeam<TService>.Wrap(
            provider.GetRequiredService<Inner<TService>>().Value, () => provider.GetService<SceneContext>(), Setup.Catalog, Setup.Diagnostics),
            original.Lifetime == ServiceLifetime.Singleton ? ServiceLifetime.Scoped : original.Lifetime));
    }
}

internal sealed record Inner<TService>(TService Value);

/// <summary>The scenes this host can show and where their fixtures are.</summary>
internal sealed class SceneCatalog(ScenePlan plan, string fixtureRoot, bool replay)
{
    public const string Parameter = "atlas-scene";
    private readonly Dictionary<string, SceneRequest> _byId = plan.Scenes.ToDictionary(s => s.Scene, StringComparer.Ordinal);
    public string FixtureRoot { get; } = fixtureRoot;
    /// <summary>Answer every scene that names a fixture set from that set, whatever its state says, and run no recipe.</summary>
    public bool Replay { get; } = replay;
    public IReadOnlyList<SceneRequest> Scenes => plan.Scenes;
    public SceneRequest? Find(string? id) => id is not null && _byId.TryGetValue(id, out var scene) ? scene : null;
    public static string Address(SceneRequest scene) =>
        scene.Path + (scene.Path.Contains('?', StringComparison.Ordinal) ? "&" : "?") + Parameter + "=" + Uri.EscapeDataString(scene.Scene);
}

/// <summary>
/// Which scene the current scope belongs to. A scope is one request while the server renders a page and one
/// circuit once a server-interactive page is live, so two scenes open at once on one host never see each other.
/// The scene is read from the address the page was opened with; later navigation inside the page keeps it.
/// </summary>
internal sealed class SceneContext(SceneCatalog catalog, IServiceProvider services, IHttpContextAccessor http)
{
    private SceneRequest? _scene;
    private bool _resolved;

    public SceneRequest? Scene
    {
        get
        {
            if (_resolved) return _scene;
            var id = FromNavigation() ?? FromRequest();
            if (id is null) return null; // not known yet: ask again on the next call
            _resolved = true;
            return _scene = catalog.Find(id);
        }
    }

    private string? FromNavigation()
    {
        try
        {
            var uri = services.GetService<NavigationManager>()?.Uri;
            return uri is null ? null : Query(new Uri(uri).Query);
        }
        catch (InvalidOperationException) { return null; } // no renderer in this scope
    }

    private string? FromRequest() => IdOf(http.HttpContext?.Request);

    /// <summary>True while the server is answering the page request itself, before the page is live.</summary>
    public bool FirstAnswer => http.HttpContext is { } current && !current.WebSockets.IsWebSocketRequest &&
        !current.Request.Path.StartsWithSegments("/_blazor");

    public static string? IdOf(HttpRequest? request)
    {
        if (request is null) return null;
        if (request.Query.TryGetValue(SceneCatalog.Parameter, out var value)) return value.ToString();
        if (request.Headers.TryGetValue("X-Atlas-Scene", out var header)) return header.ToString();
        // A request a page makes for itself (a form post, a fetch) carries the page's address as its referrer.
        return Uri.TryCreate(request.Headers.Referer.ToString(), UriKind.Absolute, out var referer) ? Query(referer.Query) : null;
    }

    private static string? Query(string query)
    {
        foreach (var pair in query.TrimStart('?').Split('&', StringSplitOptions.RemoveEmptyEntries))
        {
            var parts = pair.Split('=', 2);
            if (parts[0] == SceneCatalog.Parameter && parts.Length == 2) return Uri.UnescapeDataString(parts[1]);
        }
        return null;
    }
}

/// <summary>What happened while scenes were drawn that a reader of the evidence has to know.</summary>
internal sealed class Diagnostics
{
    private readonly ConcurrentQueue<(string Scene, string Line)> _lines = new();
    public void Add(string? scene, string line) => _lines.Enqueue((scene ?? "", line));
    public IReadOnlyList<string> Take(string scene)
    {
        var mine = new List<string>();
        var rest = new List<(string, string)>();
        while (_lines.TryDequeue(out var item)) { if (item.Scene == scene) mine.Add(item.Line); else rest.Add(item); }
        foreach (var item in rest) _lines.Enqueue(item);
        return mine;
    }
}

/// <summary>
/// Refuses every HTTP request the application tries to send, and writes it down against the scene whose
/// request was being served. A request made outside any scene's request is kept for the end of the run.
/// </summary>
internal sealed class RefusingHandler(Diagnostics diagnostics, IHttpContextAccessor? http) : HttpMessageHandler
{
    protected override Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken cancellationToken)
    {
        var line = $"{request.Method} {request.RequestUri}";
        diagnostics.Add(SceneContext.IdOf(http?.HttpContext?.Request), "refused outbound request: " + line);
        throw new HttpRequestException($"atlas-render refused an outbound request: {line}");
    }
}

/// <summary>
/// Hears every attempt by this process to open a socket or resolve a name, whichever library makes it, so a
/// database, broker, cache or identity provider cannot be reached unnoticed. It records; it does not block.
/// </summary>
internal sealed class NetworkWatch : EventListener
{
    private readonly ConcurrentQueue<string> _attempts = new();
    private string? _own;

    /// <summary>The tool and its browser reach the host on this port; those are not the application leaving the process.</summary>
    public void Own(int port) => _own = $":{{{port >> 8},{port & 255},";

    protected override void OnEventSourceCreated(EventSource eventSource)
    {
        if (eventSource.Name is "System.Net.Sockets" or "System.Net.NameResolution")
            EnableEvents(eventSource, EventLevel.Informational);
    }

    protected override void OnEventWritten(EventWrittenEventArgs eventData)
    {
        if (eventData.EventName is not ("ConnectStart" or "ResolutionStart")) return;
        var detail = eventData.Payload is { Count: > 0 } ? string.Join(" ", eventData.Payload.Select(p => p?.ToString())) : "";
        if (_own is not null && (detail.Contains(_own, StringComparison.Ordinal) || (eventData.EventName == "ResolutionStart" && detail == "localhost"))) return;
        _attempts.Enqueue($"{eventData.EventSource.Name} {eventData.EventName} {detail}".Trim());
    }

    public IReadOnlyList<string> Drain()
    {
        var list = new List<string>();
        while (_attempts.TryDequeue(out var a)) list.Add(a);
        return list;
    }
}

/// <summary>
/// The time scenes are drawn at. While recording it starts at the real time and runs, because an application
/// usually reads the wall clock in more places than its clock abstraction and stalls when the two are far apart.
/// In replay nothing of the application has to make progress, so it stands still at the recorded instant.
/// Register it for the application's clock abstraction in Provider.cs.
/// </summary>
internal sealed class SceneTime(DateTimeOffset origin, bool frozen) : TimeProvider
{
    private readonly Stopwatch _elapsed = Stopwatch.StartNew();
    public DateTimeOffset Origin => origin;
    public DateTimeOffset Now => frozen ? origin : origin + _elapsed.Elapsed;
    public override DateTimeOffset GetUtcNow() => Now;
}

internal static class Json
{
    public static readonly JsonSerializerOptions Options = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
    };
}

internal sealed class Arguments
{
    private readonly Dictionary<string, string> _values = new(StringComparer.Ordinal);
    public string Command { get; private init; } = "";
    public string Get(string name, string fallback) => _values.TryGetValue(name, out var v) ? v : fallback;
    public static Arguments Parse(string[] args)
    {
        var parsed = new Arguments { Command = args.Length > 0 ? args[0] : "" };
        for (var i = 1; i + 1 < args.Length; i += 2)
            parsed._values[args[i].TrimStart('-')] = args[i + 1];
        return parsed;
    }
}

internal static class Repository
{
    /// <summary>The nearest directory above the tool that holds a .git entry; the tool's own directory otherwise.</summary>
    public static string Root()
    {
        for (var dir = new DirectoryInfo(AppContext.BaseDirectory); dir is not null; dir = dir.Parent)
            if (Directory.Exists(Path.Combine(dir.FullName, ".git")) || File.Exists(Path.Combine(dir.FullName, ".git")))
                return dir.FullName;
        return AppContext.BaseDirectory;
    }

    public static string Describe(string repository)
    {
        try
        {
            using var process = Process.Start(new ProcessStartInfo("git", "describe --always --dirty")
            {
                WorkingDirectory = repository, RedirectStandardOutput = true, RedirectStandardError = true, UseShellExecute = false,
            });
            if (process is null) return "unknown";
            var text = process.StandardOutput.ReadToEnd().Trim();
            process.WaitForExit();
            return text.Length > 0 ? text : "unknown";
        }
        catch (System.ComponentModel.Win32Exception) { return "unknown"; }
    }
}
