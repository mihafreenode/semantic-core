# Rendering provider contract

A rendering provider draws atlas scenes with an application's own code. The atlas knows nothing about the technology; it reads the provider's pages and manifest. A provider is a command-line program in the project; nothing here requires a particular language.

## The provider's steps

Eleven steps were proposed for this contract. Seven survived use as things the atlas or a caller depends on; the rest are how a provider keeps those promises, and stay inside it.

| step | promise |
| --- | --- |
| **discover** | Says whether it applies to this repository and why, from files it names. Done once, by the agent, and written down in the project; not a runtime call. |
| **capabilities** | States in the manifest what it can and cannot show: which captures (`prerender`, `browser`), which controls over state (data, person, clock, locale, steps), and its fidelity limits in sentences. |
| **start** | Starts the application with storage in a temporary folder, optional integrations off, outbound requests refused, sockets and name lookups recorded. Reports the start time and what it kept and removed. |
| **resolve scene** | Maps an atlas scene id to an address that carries the scene's identity, so scenes are isolated from each other on one host. |
| **configure state** | Brings data to the scene's state (recipes, fixtures) and applies its person, locale, time zone and clock. Unanswered fixture requests fail and name the request, and so does a fixture whose shape no longer matches the answer type it is read back as. |
| **capture** | Waits until the page is ready by the application's own sign, performs the scene's steps, and writes the page, optionally a screenshot, and every problem seen: status, console errors, failed requests, requests to other origins, refused outbound requests, unanswered fixtures. |
| **stop** | Stops the host and deletes the temporary folder. |

Folded in, not separate: *prepare* is the project's ordinary build; *wait ready* and *interactions* are part of capture; *reset* is achieved by isolation per scene and by a fresh temporary folder per run, not by a call.

Two commands are enough:

```
export --scenes <file> --out <dir> [--mode record|replay] [--browser on] [--only <prefix>] [--against <stored dir>] [--parallel <n>]
serve  --scenes <file> [--port <n>] [--mode replay]
```

`export` exits 0 when every scene was drawn clean, 1 when a scene has problems, 3 when `--against` found a scene that differs from the stored pages. `serve` keeps the host up and prints each scene's address, for a person or the probe to open.

## Scenes file

Kept in the project, next to the atlas. `scene` is an atlas scene id; nothing else links the two.

```json
{
  "recipes": [
    { "name": "two", "steps": [
      { "method": "POST", "path": "/api/loans", "body": { "title": "The Left Hand of Darkness", "member": "M. Okafor" }, "capture": { "first": "record" } },
      { "method": "GET", "path": "/api/loans/${two.first}", "until": { "state": "ready" } }
    ] }
  ],
  "scenes": [
    { "scene": "desk.loans--empty", "path": "/loans", "state": "record:empty", "beforeRecipes": true },
    { "scene": "desk.loans--listed", "path": "/loans", "state": "record:two" },
    { "scene": "desk.loans--renewing", "path": "/loans", "state": "record:two", "capture": "browser",
      "steps": [ { "click": "role=button[name=\"Renew\"]" }, { "waitFor": "role=dialog" } ] }
  ]
}
```

- `state`: `seed` (the application answers from what it holds), `record:<set>` (the same, and each answer at a seam is written to fixture set `<set>`), `replay:<set>` (only the set answers). `--mode replay` reads every `record:` as `replay:` and runs no recipe.
- `beforeRecipes`: drawn from the untouched start state, before any recipe changes the data.
- `capture`: `prerender` (default; the server's first answer, no script ran) or `browser`.
- `steps`: `click`, `fill` with `text`, `waitFor` (present, not necessarily visible).
- `fail`: calls that fail in this scene; `hold`: calls that do not answer once the page is live. They are the two states no data can produce, and what gets drawn is the page's own handling of them. Calls are named as the seam names them.
- `deny` (permissions this scene's person lacks), `locale`, `timeZone`, `width`, `height`: applied when the provider supports them; a provider that does not says so in its capabilities.
- `trial`: a state worth seeing that the atlas has no scene for. Its result goes to the manifest's `trials`, not `scenes`, and the atlas does not show it; when it is worth keeping, the atlas gains the scene first.
- A recipe step is one call to the application's own interface. `capture` keeps a value from the answer as `<recipe>.<name>`; `until` repeats the call until the answer has those values; `${name}` in a later path or body is replaced, `"${=name}"` with its quotes by the bare value, `${now}` and `${now+24h}` by the run's instant.

## Fixtures

`<fixtures>/<set>/<call>-<hash of arguments>.json`, one file per call, with the call's name, its arguments, the answer, and `origin`: where the answer came from. `_values.json` holds the identifiers the recipes returned and `_clock`, the instant of recording. Fixtures are project data: private to the project, reviewed like code, never copied into this skill.

## Evidence manifest

`<out>/manifest.json`, beside one page per scene and an `_assets` folder. A rendering in `atlas.config.json` names it: `{ "id": "implementation", "label": "Implementation (fixtures)", "evidence": "<path>/manifest.json" }`.

```json
{
  "provider": "LendingDesk.AtlasRender",
  "kind": "fixture",
  "mechanism": "one paragraph: what was started, what was replaced, how a page was saved",
  "fidelity": ["sentences a reviewer must read before trusting a scene"],
  "commit": "a1b2c3d-dirty",
  "capturedAt": "2031-03-04T09:00:00+00:00",
  "clock": "2031-03-04T08:58:10+00:00",
  "startupMilliseconds": 2400,
  "hostedServicesKept": ["…"], "hostedServicesRemoved": ["…"],
  "startupNetwork": [],
  "outsideAnyScene": [],
  "trials": [],
  "scenes": [
    { "scene": "desk.loans--listed", "path": "/loans", "state": "record:two", "status": 200, "ok": true,
      "milliseconds": 96, "bytes": 4070, "file": "desk.loans--listed.html", "capture": "prerender",
      "problems": [], "network": [], "screenshot": null }
  ]
}
```

- `kind` is `fixture` (the application's code over fixture data) or `live` (recorded from a running application). The viewer words the two differently and never merges them.
- `mechanism` and `fidelity` are shown to the reader. Write them for a reviewer, not for the author.
- `commit` with `-dirty` means the pages came from uncommitted source; the validator lists that as a gap.
- `problems` is everything that went wrong for that scene; `ok` is false when it is not empty. `startupNetwork` and `network` are every socket or name lookup the process attempted, other than to its own host. `outsideAnyScene` is what could be tied to no scene; anything there fails the run.

`build/validate.mjs` refuses a manifest without `mechanism` or `kind`, evidence for a scene the atlas does not have, and a named page that does not exist; it lists scenes drawn with problems as gaps and prints coverage as a count of the atlas's scenes.
