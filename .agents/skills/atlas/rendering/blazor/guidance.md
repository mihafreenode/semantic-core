# Rendering provider for ASP.NET Core and Blazor

Load this only when the application in front of you is ASP.NET Core with Razor components. It maps the steps of `../contract.md` onto that platform, says what discovery must settle first, and points at templates that were compiled and run against two applications: a large private one and the invented one in `example/`. Statements about the platform were checked against Microsoft's documentation and source for .NET 10 on 2026-12-15; re-check them for a later version.

## Discovery: what to settle before any code

| question | where to look | why it decides |
| --- | --- | --- |
| Which render modes are in use, per page or globally? | the root component's `@rendermode` or `RenderMode` on `Routes`/`HeadOutlet`; `AddInteractiveServerComponents`, `AddInteractiveWebAssemblyComponents`; a separate `.Client` project; a standalone WebAssembly project with `wwwroot/index.html` | Server-drawn pages are captured from the server; WebAssembly pages need a browser and their data seam is in the client project or at the wire |
| Is prerendering on? | `prerender:` in the render mode; it is on by default for interactive components, and an application may switch it by environment | With prerendering off, the server's first answer is an empty shell and every scene needs a browser |
| What do pages inject to get data? | `@inject` lines across pages, counted | The narrowest interface every page goes through is the seam |
| How is the host built? | `Program.cs`, whether `Program` is public or the project has `InternalsVisibleTo` for tests, extension methods that register infrastructure | The test host needs an entry point type; start-time work must each be answered |
| What runs at start and in the background? | `IHostedService` registrations, start-up checks, migrations | Keep what a recipe needs to finish its work; remove only what cannot run without the outside |
| Which storage, and is a file-based engine supported by configuration? | provider switches in settings, what the existing tests use | A file in a temporary folder is the cheapest isolated storage; otherwise use what the project's tests already start |
| How does a request become a person? | authentication handlers, a development handler, where pages ask for permission | Decides whether a scene's person is a setting, a header, or a wrapped permission service |
| Is there a clock abstraction, and how many direct reads of the system clock are there beside it? | `TimeProvider` or the application's own interface; search for `DateTime.UtcNow`, `DateTimeOffset.UtcNow` | Bounds what a scenario clock can promise |
| What do the tests already have? | a `WebApplicationFactory` subclass, a browser-test host on Kestrel, bUnit tests, fakes for remote services | Reuse them; an existing browser-test host already answers most of the questions above |

Three applications on this platform end with three different providers: one with rich fixtures and browser tests reuses its test host and fakes and adds only scene identity and recording; one with only Razor components and no host worth starting draws components alone and says how little that shows; a standalone WebAssembly application over a remote interface serves its static output and answers the interface from fixtures. The contract and the atlas are the same for all three.

## Strategies on this platform

1. **The application's entry point in `WebApplicationFactory<TEntryPoint>`, services replaced in `ConfigureTestServices`.** The default for server-drawn applications. `ConfigureTestServices` runs after the application's own registrations, so a replacement wins. For a browser, call `UseKestrel(0)` before the first use and `StartServer()`, then ask `IServer` for `IServerAddressesFeature`; the factory's own client does not learn the port. Both members are new in .NET 10; earlier versions need a second host or a hand-built one.
2. **A minimal host referencing the UI assemblies.** Only when the real entry point cannot be started without the outside. It is a second composition root: say so in the manifest.
3. **A WebAssembly front end with its remote interface answered by fixtures.** Serve the published output; answer the interface from a small fixture endpoint in the provider or by browser interception; treat an unanswered request as a failure. Services registered only in the client project do not exist while the server prerenders.
4. **Browser interception alone.** Useless for server-interactive pages: what crosses the wire is the framework's own connection carrying interface updates, not data.
5. **bUnit or `HtmlRenderer`.** A component alone, as markup. No browser, no layout engine; script interop is emulated or absent. Good for one component in many states and for regression of markup; not a screen. Do not present its output as the implementation rendering of a scene without saying so.

## The templates

`templates/` holds a provider with nothing application-specific in it, and `Provider.example.cs`, the one file to rewrite. Copy them into a test project that references the web project and the packages `Microsoft.AspNetCore.Mvc.Testing`, `AngleSharp` and, for browser capture, `Microsoft.Playwright`, at the versions the project already uses.

| file | what it is |
| --- | --- |
| `Core.cs` | the scenes file's types, `PreviewHost<TEntryPoint>` (the factory with the common replacements), scene identity, refusal of outbound requests, the network record, the scene clock |
| `Fixtures.cs` | `SceneSeam<TService>`: wraps any service interface and records or replays its answers per scene |
| `Recipes.cs` | calls to the application's own interface with captured values |
| `Exporter.cs` | saves a scene as a page that opens from disk, with its stylesheets and images |
| `BrowserCapture.cs` | the same scene in a browser, after the scene's steps |
| `Tool.cs` | the `export` and `serve` commands, the manifest, the regression comparison |
| `Provider.example.cs` | names the entry point, the settings, the seams, the clock, the readiness sign |

What `Provider.cs` decides, each from discovery:

- **`ContentRoot`**: the web project's folder. The test host finds it alone only when a solution file sits above the tool.
- **`Settings`**: storage under the temporary folder, optional integrations off.
- **`RemoveHosted`**: background services to remove. Start by removing none; remove one only when it cannot run without the outside, and name it. Recipes usually need the application's own workers.
- **`Release`**: let go of whatever would keep the temporary folder locked, such as pooled database connections.
- **`Replace`**: `Seam<T>` for each data interface; the clock; fakes for remote services, taken from the project's tests; a wrapper for the permission service that takes away what the scene's `deny` lists.
- **`BrowserReady`**: for server-interactive pages, the framework's script is present and the reconnect dialog is not open. A scene adds its own `waitFor` when the page settles later.

### Scene identity and isolation

`SceneContext` is registered scoped and reads the scene id from the address the page was opened with (`?atlas-scene=<id>`), through `NavigationManager` when a renderer exists and through the request, a header or the referrer otherwise. A scope is one request while the server prerenders and one circuit while a page is interactive, so any number of scenes can be open on one warm host, and navigation inside a page keeps its scene after the parameter has gone from the address. A seam wrapped around a singleton is resolved per scope for the same reason; a singleton that consumes a wrapped service is refused by scope validation, which means the seam belongs one level further in. For WebAssembly, scoped services behave as singletons per browser tab; isolate by browser context instead.

### What a saved page is

The server's answer or the browser's document, with scripts, comments, per-request tokens and per-session element handles removed, and stylesheets and images copied beside it. A prerendered page ran no script: what a component draws after its first render, or through script interop, is absent, and such scenes need `"capture": "browser"`.

## Limits

- Not an end-to-end run: the deployed database engine, identity provider, message transport and remote services are not involved, and a fake stands for anything replaced.
- `OnAfterRender`, script interop and anything positioned by script exist only in a browser capture.
- A page prerendered and then made interactive renders twice; a capture before and after can differ unless the application persists its prerendered state.
- With the Auto render mode, the first visit is server-drawn and later visits WebAssembly; a warm browser profile changes what is captured. Use a fresh context per scene.
- A component that reads the system clock directly moves between captures whatever the scene clock says; the regression comparison will show it, and the honest fix is in the application.
- A prerendered page awaits its data before the server answers, so a loading state exists only in a browser capture with a held call.
- The network record hears the process's sockets and name lookups; it does not stop them. Refusal is enforced for HTTP clients built by the application's client factory, and nothing else.

## The example

`example/` is an invented lending desk: the SDK's Blazor template plus one service, one page, one endpoint and a client that calls another host on purpose. Its scenes file shows a state reached by a recipe, a dialog opened by a step, a held call drawn as the page's loading state, a trial that fails because the application tried to leave the process, and a trial in which a call fails and the page, having no handling for it, is reported rather than drawn. To run it, create a Blazor Web App named `LendingDesk` with server interactivity, add the files under `example/LendingDesk`, and build `example/LendingDesk.AtlasRender`. Measured on that example on one developer machine on 2026-12-15, for scale only: host start 2.4 s, a prerendered scene 0.1 to 0.5 s, a browser scene 1.7 s, 123 MB working set, under 60 lines of application-specific code, most of them the sentences of the manifest.
