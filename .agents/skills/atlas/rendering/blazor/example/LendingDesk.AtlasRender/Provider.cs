// The one file that knows the application. This example is for an invented lending desk whose pages read
// everything through one service, ILoanDesk, whose clock is TimeProvider and whose sign-in is a development
// handler configured by settings. Replace every name in it with what discovery found; see ../guidance.md.
using LendingDesk;
using Microsoft.Extensions.DependencyInjection;

namespace AtlasRender;

internal static class Provider
{
    public const string Name = "LendingDesk.AtlasRender";

    public const string Mechanism =
        "The application's own entry point started in the integration test host (WebApplicationFactory) with its " +
        "data service wrapped by a recording seam and its clock replaced through ConfigureTestServices, over storage " +
        "in a temporary folder. A scene is the server's prerendered answer, or the page as a browser held it after " +
        "the scene's steps; scripts are removed from the saved page.";

    public static readonly string[] Fidelity =
    [
        "The application's own pages, layout, components and stylesheets.",
        "A prerendered scene ran no script: nothing drawn after the first render or by script is in it.",
        "A scene in state 'seed' or 'record:*' was answered by the application's own services; 'replay:*' only by recorded fixtures.",
        "Outbound HTTP is refused; every socket and name lookup is recorded in the manifest.",
        "Not an end-to-end run: the deployed database engine, identity provider and integrations were not involved.",
    ];

    /// <summary>What a browser waits for before a page counts as ready. Null for pages with no script.</summary>
    public const string? BrowserReady = "() => !!window.Blazor && !document.querySelector('#components-reconnect-modal[open]')";

    /// <summary>How long a recipe step may wait for the application's own background work to finish.</summary>
    public static readonly TimeSpan RecipePatience = TimeSpan.FromSeconds(30);

    public static IPreviewHost Create(HostSetup setup) => new Host(setup);

    /// <summary>Let go of anything that would keep the temporary folder locked, e.g. pooled database connections.</summary>
    public static void Release() { }

    private sealed class Host(HostSetup setup) : PreviewHost<Program>(setup)
    {
        protected override string? ContentRoot => Path.Combine(Setup.Repository, "LendingDesk");

        protected override IReadOnlyDictionary<string, string?> Settings => new Dictionary<string, string?>
        {
            ["Storage:Directory"] = Setup.Work,
            ["Integrations:Notifications:Enabled"] = "false",
        };

        protected override void Replace(IServiceCollection services)
        {
            Seam<ILoanDesk>(services);
            foreach (var clock in services.Where(d => d.ServiceType == typeof(TimeProvider)).ToArray()) services.Remove(clock);
            services.AddSingleton<TimeProvider>(Setup.Time);
        }
    }
}
