# Draw scenes with the application's own code

A wireframe says what a scene should hold. A designed mock says how it should look. Neither says what the application draws. This workflow adds a third rendering: the scene as the application's own pages and components draw it, in a known state, from fixture data, with as little of the application's surroundings as will still start. It is produced by a **rendering provider**: a small program in the project's test area, written for that project from what discovery finds.

Load `rendering/contract.md` before writing a provider or reading its output. Load one technology note (`rendering/blazor/guidance.md`) only when that technology is in front of you. `rendering/other-stacks.md` is research, not an adapter.

## What this rendering is, and is not

- It is the application's code, drawing a state that was put there on purpose. It is evidence of what the implementation does with that state.
- It is **not** an end-to-end run. Whatever was replaced to make it start (a database engine, a sign-in, a clock, a remote service) was not exercised. The evidence manifest says what was replaced, and the viewer shows that sentence beside the scene. Never present a fixture rendering as proof that the deployed application behaves so.
- It does not make a mock right. An approved mock can hold a design defect, and an implementation that matches it has the same defect. A difference between renderings is a fact for the review loop (`workflows/review.md`), never a verdict; so is their agreement.

## 1. Discover before choosing

Detecting a framework settles nothing. Two applications on the same framework can need different providers; the questions below decide. Answer each from the repository, with the file that shows it, and write the answers down in the project (not here) as: finding, evidence, confidence, what is still unknown.

1. **Where is a screen drawn?** On the server per request, on the server over a live connection, in the browser, or a mix per page. Find the declaration, not the dependency.
2. **Through what does a screen get its data?** Look for the narrowest thing every page goes through: one dispatcher or mediator, a handful of service interfaces, an HTTP client to the application's own interface, a generated client. Count the call sites. One seam that carries everything is worth more than ten that carry most.
3. **What starts when the application starts?** Entry point, configuration sources, storage, background work, checks that run at start, anything that opens a connection. List them; each one is kept, pointed somewhere harmless, or replaced.
4. **Who is looking?** How a request becomes a person with permissions, and where a page asks whether something is allowed.
5. **What time is it?** Whether there is a clock abstraction, and how much code reads the system clock around it. Count the direct reads; they bound what a scenario clock can promise.
6. **What do the tests already do?** An integration test host, a browser test host, fixtures, builders, a fake for a remote service, a second database engine for tests. An existing browser test host is usually three quarters of a provider. Reuse its conventions and its fakes; do not fork its fixtures.
7. **How is state reached today?** Through the application's own interface (calls a client would make), through seeds, through direct writes. Prefer the first: a state reached by the application's own rules is a state the application can be in.
8. **What must never be touched?** Storage the application owns, shared environments, anything a rule of the project places out of bounds.

## 2. Choose the smallest strategy that is faithful enough

Candidates, from most to least of the real application. Pick by what the scenes need, try the cheapest that could work on one scene before building anything, and record what was tried and why it was left.

| strategy | gives | costs or loses |
| --- | --- | --- |
| the application's own entry point in the test host, with a few services replaced | real routing, layout, pages, styles, permission checks, real handlers when wanted | start-up time; every start-time dependency must be answered |
| a minimal host that references the UI assemblies | fast start, no start-time dependencies | a second composition root that drifts from the real one; layout and routing may not be the application's |
| the browser application with its remote interface answered by fixtures | faithful for browser-drawn screens | nothing server-drawn; fixtures at the wire can drift from the server |
| interception in the browser | no code in the application | sees only what crosses the wire; blind to server-drawn pages and to live server connections |
| a component drawn alone to static markup | fastest; good for one component in many states | no page, no layout engine, no script: a different thing from a screen |

Prefer what the platform and the project's test conventions already provide. Add an abstraction only when a scene could not be drawn without it.

## 3. Build the provider in the project

It lives where the project keeps test or development tooling, references the application, and is referenced by nothing that ships. The application acquires no preview endpoint, no test sign-in, no fixture source and no dependency on the atlas. Check that claim rather than assert it: the application's own project files and deployed output are unchanged by the provider's existence.

A provider does the steps of `rendering/contract.md`. In practice it needs five things:

- **A host**: the application started with storage in a temporary folder and optional integrations switched off by configuration.
- **Isolation**: outbound requests refused and written down; every socket and name lookup recorded. An unanswered fixture request is a failure that names the request, never an empty page.
- **A scene identity that travels with the page**, so several scenes can be open on one warm host without seeing each other. Put it in the address the page is opened with and resolve it once per unit of isolation (a request, a live connection, a browser context).
- **A seam that records and replays.** While recording, the application's own services answer and each answer is written to a file named for the call. In replay only the files answer. Fixtures are then real answers that can be read, edited into hard states, and reviewed, and no second data set is kept by hand for each rendering.
- **Recipes**: ordered calls to the application's own interface that bring data to a state, with the identifiers they return kept by name for later calls and for scene addresses.

### What breaks, from real use

- **A scenario clock far from the real time can stall the application.** Where code reads the system clock beside the clock abstraction, queues and leases stop making sense. Record on the real clock; freeze the clock only in replay, at the instant the recording was made, when nothing of the application has to make progress.
- **Recipes mint new identifiers on every run**, and recorded answers are keyed by them. Record the whole set in one run; replay reuses the stored identifiers and runs no recipe. Refuse to record a subset.
- **A scene drawn twice is not byte-identical until the per-session noise is removed**: renderer markers, request tokens, element handles, anything positioned from the moment of capture. Remove only what was seen to differ, and name each removal.
- **"Ready" is the application's own notion.** Idle network is not enough for a page that settles over a live connection; wait for something the page itself shows when it has settled, declared per scene.
- **Whatever is shared between scenes is attributed wrongly under parallelism.** Any log of refusals or failures is keyed by scene from the start, and what belongs to no scene fails the run.
- **A replaced part that looks like a detail can be load-bearing.** A fake for a remote service must honour what the application checks about its answers; copy the project's existing test fake rather than writing a looser one.
- **A second connection settles later than the page.** Where a page also listens on a live-update channel, two captures differ by whether its first message had arrived. Wait for a sign that it has, not for the element that will show it.
- **A recorded answer outlives the type it was recorded from.** It still reads back, with defaults where the type grew, and the page is drawn from an answer the application can no longer give. On replay, write the answer back out and compare names with the file; a difference fails the scene.
- **A page can fail after it went live and still have text.** Check the framework's own error indicator in a browser capture; the document alone does not say.
- **The tool's own connections are not the application leaving the process.** Exclude the host's own port from the network record, and nothing else.

## 4. Scenes, states and fixtures

A provider's scenes file names atlas scenes; it is the only link between the two, and the validator refuses evidence for a scene the atlas does not have. One fixture set serves every scene that shares a state, and one state serves every rendering of it.

Hard states come from the same three sources, in this order of preference:

1. a **recipe** that reaches the state through the application (empty, populated, published, sent back);
2. a **recorded answer edited** into the state (very long content, a large list, a stale or partial answer, a failure the service can report);
3. a **replaced decision** for the scene (a person without a permission, a feature switched off, a locale, a time zone).

Two states no data produces, a request that fails and one that has not answered yet, are set on the scene (`fail`, `hold`) and drawn by the page's own handling of them. A page with no handling is reported as a problem, which is the finding.

Say on each fixture where it came from: recorded from the application, edited by hand, or invented. An edited or invented answer may describe a state the application cannot reach; that is useful for layout and says nothing about behaviour.

## 5. Evidence and the viewer

The provider writes pages and a manifest (`rendering/contract.md`). A rendering in `atlas.config.json` points at the manifest with `"evidence"`. The viewer then offers the scene as wireframe, design and implementation, and beside the implementation shows how it was made, from which state and build, with what problems and within what limits. A scene with problems is shown with them, never hidden.

Keep three kinds apart in words and in data: `fixture` (the application's code over fixture data), `live` (recorded from a running, deployed-like application), and proof kept elsewhere by the project's own tests, which the atlas links to and does not produce.

## 6. Compare

Run the probe; `build/facts.mjs` compares every pair of renderings of a scene: structure, labels, controls, text, widths at which layout changes, overflow, small targets. Then follow `workflows/review.md`. Three cautions specific to the implementation rendering:

- Application chrome (navigation, account menu) appears in it and in no mock. Record that once as an adaptation instead of reading it on every scene.
- Fixture data differs from the invented data in a mock, so text differences are expected; structure, labels and controls are the signal.
- Group what recurs. One cause (a list built as cards where the mocks draw a table; a table that scrolls where the design stacks it) shows on every scene that shares it and is one finding.

## 7. Keep it honest and cheap

- Replay is the everyday loop and the regression check: draw again, compare with the stored pages, fail on a difference. Recording is for when the application or the wanted states changed.
- Measure before setting any limit: cold and warm build, host start, per scene with and without a browser, the whole set serial and parallel, memory, lines of project-specific code. Write the numbers down with the machine and the date. A gate invented before a baseline measures nothing.
- State coverage as a count against the atlas (`validate.mjs` prints it). Scenes not drawn are not covered, and scenes drawn only without script are not checked for what script draws.

## Limits to state every time

- What was replaced, and therefore not exercised.
- Which scenes ran script and which are the server's first answer only.
- Which fixtures are recorded, edited, invented.
- Which guarantees are enforced by the provider (a refusal, a failure) and which were only observed in the runs made (nothing else happened to connect, nothing else happened to differ).
- That a comparison found differences or none, and that neither is a judgment of the design.

## Outside this workflow: journeys with behaviour

This workflow draws a scene: one screen in one prepared state, and a few steps to open what is closed. It does not simulate a backend. A recorded answer is fixed, so after a person acts, the next screen shows what was recorded, not what their act would have caused.

The next question, recorded and not started, is whether the same production frontend can be walked as a stateful journey with simulated backend behaviour: real navigation, dialogs and lifecycle transitions, for manual exploration, automated browser verification and living documentation, without the full infrastructure. What this workflow leaves for it: scene identity per live connection already survives navigation; recipes already reach states through the application's own rules; the seam already separates what a page asks from what answers. What it does not have: answers that change with what was done, a way to say which transitions a simulation supports, and a way to keep a simulated backend from drifting from the real one. It must not become a second application or a parallel frontend; if the simulation needs its own screens or its own rules, the approach has failed.
