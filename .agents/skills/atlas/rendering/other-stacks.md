# Other technologies: research notes, not adapters

Nothing here was built or run. These notes say, for technologies other than the one with an adapter, what discovery would look for, what could host a rendering provider, and where the contract fits badly. They rest on vendor documentation and source read on 2026-12-15; each line marked *unconfirmed* could not be tied to a primary source and must be checked before it is relied on. Versions move: re-read before building.

## What holds across all of them

- The steps of `contract.md` fit every stack below. The awkward ones are always the same three: **the server's clock**, **reset between scenes**, and **knowing when a page is ready**.
- Where the screen is drawn decides the data seam. Drawn on the server: replace a service or bean on the server, keyed by scene. Drawn in the browser: answer the wire per browser context. Mixed: both, and the provider must know which page is which.
- Interception in the browser never sees what the server fetched for itself.
- A component workshop (stories) renders components outside the routed application. It is a useful rendering and a different one; label it as such.
- "Fail on an unanswered request" is rarely the default. It has to be configured in every tool below.

| stack | host | data seam | who is looking | clock | unit of isolation | main limit |
| --- | --- | --- | --- | --- | --- | --- |
| Spring MVC, Thymeleaf | the application on a random port from a test-classpath main | replaced beans, scene-aware | a test security filter | an application `Clock` bean, if it has one | HTTP session or a scene header | no rollback on a real port; the mock servlet layer has no layout |
| Vaadin Flow | the same, with a real browser | replaced beans on the server | as above | as above | one server session per browser context | interface state lives on the server; the browserless test mode has no pixels |
| React on a bundler | dev or preview server | routes answered per browser context | stored browser state, answered sign-in calls | the browser's clock | browser context | fixtures at the wire drift from the server |
| Angular | the served application | as React | as React | the browser's clock | browser context | the unit-test bed is not a browser by default; server rendering is missed |
| Next.js, App Router | dev server with the experimental test proxy | server-side fetch answered per test, plus browser routes | cookies, answered sign-in fetches | none on the server | one browser test | experimental; data not fetched over HTTP bypasses it; caches |
| plain script front ends | the project's own server | browser routes | stored browser state | the browser's clock | browser context | nothing to discover: the provider must be told how to serve and where data comes from |

## Spring Boot, server-rendered

- **Discovery.** The web starter with a template starter and templates under the resources folder; controllers returning view names rather than bodies. A separate single-page front end in the same repository may be what actually draws the screens; the dependency list does not say.
- **Host.** `@SpringBootTest` with a random port starts a real server; the mock environment and `@WebMvcTest` start none, and documentation says code depending on container behaviour cannot be tested that way. For a long-lived host, the documented test-classpath main (`SpringApplication.from(...).with(TestConfiguration)`) with the build tool's test-run task.
- **Seams.** `@TestConfiguration` adds to the primary configuration; `@MockitoBean` replaces a bean. Fixture-backed beans keyed by a scene cookie or header give isolation. Security test helpers bound to the mock servlet layer do not work across a real port; a test filter does. A replaceable `Clock` bean is an application convention (*unconfirmed* as a documented seam).
- **Awkward.** Reset: with a real port, server transactions do not roll back.

## Thymeleaf

- **Discovery.** The Thymeleaf starter and templates with `th:` attributes. A natural template opens in a browser as a static prototype, with its prototype values, not with fixture data.
- **Host.** The Spring host above. The engine can also run alone (template, context, writer): deterministic, but controllers, layout dialects, the security dialect and static files are lost unless wired by hand, and there is no address to open. The former testing library for templates is archived; do not build on it.

## Vaadin Flow

- **Discovery.** The vendor's dependency set and classes annotated as routes. A front-end folder with component views means the other programming model, which is closer to the React row.
- **Host.** The vendor's browserless test mode runs without a browser or servlet container: useful for logic, no capture. The vendor's browser test product is commercial; an open browser driver against the real server is also documented. An independent browserless library states that script cannot be tested with it.
- **Seams.** Server-side bean replacement. One browser context per scene gives one server session per scene.
- **Awkward.** Readiness for a driver other than the vendor's (*unconfirmed*), reset (a new session), and the server's clock.

## React on a bundler

- **Discovery.** The bundler's configuration, an entry document with a module script, the router and data library in use. A stories folder or a service-worker mock file means fixtures already exist.
- **Host.** The dev server, or a production build behind the preview server (documented as not a production server).
- **Seams.** Browser routes per context with a catch-all that aborts and records; recorded archives replay and abort what does not match. Sign-in by stored browser state or answered sign-in calls; time by the browser's clock control.
- **Component workshop.** A static build lists its stories and opens each at its own address, so it can serve as a provider for components. Its documentation says connected pages may not fit that structure.
- **Mock service worker.** Can answer the wire inside the page; a service worker hides requests from browser routes, so use one or the other. The name and default of its strictness option differ between versions (*unconfirmed*).
- **Component testing in the browser driver.** Its packaging and status changed between versions (*unconfirmed*): check the installed one.

## Angular

- **Discovery.** The workspace file; a server-rendering package means some pages are drawn on the server and browser interception will miss their data.
- **Host.** The served application, as React. The unit-test bed with the HTTP testing backend fails on unexpected or unanswered requests, which is the right behaviour, but it is component-level and by default not a real browser: unsuitable as the host. Component harnesses are documented for both unit and end-to-end use and are a good source of stable selectors.

## Next.js, App Router

- **Discovery.** An `app` directory, client boundaries, an instrumentation file, experimental flags in the configuration.
- **Fact that decides.** Pages and layouts are server components by default and fetch on the server; their data arrives inlined in the page. Browser interception misses it.
- **Host.** The framework's experimental test mode for the browser driver intercepts external fetches on both sides, per test, on one warm server: scene identity is built in. The instrumentation hook runs once per server start and can install a mock server in the process; the framework's own documentation does not describe that use (*unconfirmed* as supported).
- **Awkward.** It is experimental; data read without HTTP (a database client in a server component) bypasses it and needs a module seam; caches can leak between scenes; nothing controls the server's clock. Whether an unanswered fetch fails by default is *unconfirmed*: add an explicit catch-all.

## Plain script front ends

No framework signal. The provider is told the serve command and the remote interface; everything else is the React row. Discovery and readiness are the weak steps.

## Before building any of these

Run discovery (`workflows/render.md`, step 1) on a real repository of that technology, try the cheapest strategy on one scene, and write the adapter from what broke. An adapter written from these notes alone would be a guess.
