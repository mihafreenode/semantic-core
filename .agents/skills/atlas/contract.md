# Atlas data contract

The viewer and the check in `starter/` read exactly this. Layout and styling of mocks stay ordinary code in whatever the project uses; the data says which scene is shown, never how it is drawn.

The examples are invented: a lending desk in a small library. They show shape only.

```text
<atlas>/
  atlas.config.json            how to serve and frame; authored
  build/
    serve.mjs                  from the starter
    validate.mjs               from the starter
    discover.mjs               the project's own; writes data/derived only
  viewer/                      from the starter
  data/
    derived/inventory.json     recomputed on refresh
    curated/areas.json         authored from here down
    curated/scenes.json
    curated/scenarios.json
    curated/links.json
    curated/decisions.json
    curated/aliases.json
    review/review.json         written by the viewer through the server
```

Every path inside the data is relative to `serveRoot`, the directory the server serves, so that the atlas and the pages it frames share one origin.

## atlas.config.json

```json
{
  "title": "Lending desk atlas",
  "summary": "One paragraph a newcomer reads on the map.",
  "serveRoot": "../..",
  "port": 8140,
  "watch": ["../mocks"],
  "textTypes": [".py"],
  "sceneSeparator": "--",
  "renderings": [
    { "id": "wireframe", "label": "Wireframe" },
    { "id": "design", "label": "Design", "hide": [".review-toolbar"], "css": "main{padding:0 !important}" }
  ],
  "frames": {
    "handbook": { "hideInside": ["figcaption"] }
  },
  "viewports": [
    { "id": "desktop", "label": "Desktop", "width": 1440, "height": 820, "overlayWidth": 760 },
    { "id": "phone", "label": "Phone", "width": 390, "height": 780, "overlayWidth": 390 }
  ],
  "selection": { "row": "tbody tr, [role=row], li", "key": "td, th, [role=cell]" }
}
```

- `watch`: directories outside the atlas whose changes should reload the open viewer (the mocks).
- `textTypes`: extensions of source files the atlas links to, served as plain text.
- `renderings[].hide`: selectors of page chrome to hide anywhere in the page. `hideInside`: the same, inside the isolated element only. `css`: extra rules for the framed page. `flatten: false` turns off flattening of the path to an isolated element.
- `renderings[].evidence`: the path, from the atlas directory, of an evidence manifest written by a rendering provider (`rendering/contract.md`). Such a rendering has no targets in the inventory: its pages are the ones the manifest lists, per scene, and the viewer shows beside each how it was made and within what limits. The validator counts its coverage separately and does not list it among missing drawings.
- `frames`: per page family, the same keys; a rendering target names its family with `frame`.
- `selection`: what counts as a selectable row in a framed page, and which cell holds its readable key. A row may also carry `data-key`.

## data/derived/inventory.json

```json
{
  "derived": { "from": "mocks/registry.json", "inputs": { "mocks/registry.json": "3f9a0c1d2b7e" } },
  "screens": [
    {
      "id": "desk.loans",
      "name": "Loans",
      "area": "desk",
      "group": "Everyday",
      "kind": "page",
      "thumb": "mocks/thumbs/loans.png",
      "badges": [{ "label": "built", "tone": "real", "title": "exists in the running application" }],
      "facts": [{ "label": "Who", "value": "Librarian" }],
      "states": [
        {
          "key": "listed",
          "label": "Loans listed",
          "note": "Includes one overdue loan.",
          "renderings": {
            "wireframe": { "url": "mocks/wire/desk.html", "isolate": "desk.loans--listed" },
            "design": { "url": "mocks/design/loans.html", "hash": "listed" }
          },
          "sources": [{ "kind": "test", "label": "overdue loan is flagged", "path": "tests/test_loans.py" }],
          "digest": "0c017c2c9993"
        }
      ],
      "missing": { "design": "Not drawn yet." },
      "sources": [{ "kind": "screen", "label": "/loans", "path": "app/loans.py" }]
    }
  ]
}
```

- `area` groups screens on the map; `group` is a sub-heading inside the area.
- A rendering target is `{ url }` plus, optionally, `hash` (the page shows a state by its fragment), `isolate` (the id of the one element to show out of a page that draws many) and `frame` (page family).
- `digest` is a short hash of the drawn content of this state, across its renderings. It is what makes a review mark go stale when the drawing changes. Compute it from the slice of the page that draws the state, not from the whole page, with `textDigest` from `build/digest.mjs`, which ignores how the checkout stores line endings.
- `missing` gives the reason a rendering does not exist, per rendering id, or `"*"` for none at all.
- `badges[].tone` is `real`, `proposed` or `none`; it only colours the badge.
- `sources[].kind` is free text; the viewer groups by it.
- A screen with no states is itself one scene, with `renderings` on the screen.

Every drawn state is a scene with the id `<screen><separator><state key>` without anyone writing it down.

## data/curated/areas.json

```json
[{ "id": "desk", "name": "Lending desk", "summary": "What a librarian does with a reader in front of them." }]
```

Order here is the order on the map. Areas that appear only in the inventory are appended.

## data/curated/scenes.json

A curated scene with the id of a drawn state adds to it. One with a new id is a further scene of that screen and state.

```json
[
  {
    "id": "desk.loans--listed",
    "screen": "desk.loans",
    "state": "listed",
    "intent": {
      "actor": "Librarian, with a reader at the desk",
      "goal": "See what this reader has out.",
      "decision": "Whether another loan can be made.",
      "needs": ["What is on loan and when it is due", "Whether anything is overdue"],
      "onDemand": ["History of returned loans"],
      "diagnostic": ["Internal record number"]
    },
    "sources": [{ "kind": "handbook", "label": "Why the desk shows this", "path": "docs/handbook.html", "anchor": "loans" }]
  },
  {
    "id": "desk.loans--listed-one-open",
    "screen": "desk.loans",
    "state": "listed",
    "title": "Loans with the overdue one opened",
    "ui": { "selected": "The Left Hand of Darkness", "open": ["desk.loan-detail--overdue"] }
  }
]
```

`ui.selected` is the readable key of the selected row. `ui.open` lists scenes shown opened beside this one.

## data/curated/scenarios.json

```json
[
  {
    "id": "renew-an-overdue-loan",
    "area": "desk",
    "title": "Renew a loan that is already overdue",
    "actor": "Librarian",
    "goal": "Let the reader keep the book without a fine they did not expect.",
    "when": "A reader asks to renew and the loan is past its date.",
    "status": "draft",
    "origin": "Drafted from the handbook chapter on renewals; not reviewed.",
    "sources": [{ "kind": "handbook", "label": "Renewals", "path": "docs/handbook.html", "anchor": "renewals" }],
    "steps": [
      {
        "id": "find",
        "scene": "desk.loans--listed",
        "title": "Find the loan",
        "situation": "Optional: where the person is coming from.",
        "do": "Open the reader's loans.",
        "expect": "The overdue loan is marked and is the first thing seen.",
        "why": "The decision here is about that one loan.",
        "gap": "Optional: what is missing for this step to be real."
      }
    ]
  }
]
```

`title`, `actor`, `goal` and at least one step are required. `do` is what the person does at this step; `expect` is what they should then see. `status: "draft"` and `origin` are shown to the reader.

## data/curated/links.json

```json
[
  { "from": "desk.loans", "to": "desk.loan-detail", "kind": "open", "action": "Open a loan" },
  { "from": "desk.loan-detail--overdue", "to": "desk.loans--listed", "kind": "act", "action": "Renew" }
]
```

An end is a screen id or a scene id. `kind` is `navigate`, `act`, `event` or `open`. An `open` link from the current scene becomes a detail that can be opened beside it.

## data/curated/decisions.json

```json
[
  {
    "id": "D-004",
    "target": { "scene": "desk.loans--listed", "rendering": "design", "element": "Record number" },
    "status": "accepted",
    "date": "2031-03-02",
    "text": "The record number is shown only under details.",
    "source": { "kind": "record", "label": "Decision 12", "path": "docs/decisions/0012.md" }
  }
]
```

`target` names a `scene` or a `screen`, and optionally a `rendering` and an `element` by its visible label. A decision is never dropped when its target moves; it is re-pointed.

## data/curated/aliases.json

```json
{ "desk.loans--list": "desk.loans--listed" }
```

Old id to current id, for screens and scenes. An alias whose old id still exists is an error, as is a loop.

## data/review/review.json

```json
{
  "version": 1,
  "revision": 7,
  "comments": [
    {
      "id": "c-lx2k9a-3",
      "target": { "scene": "desk.loans--listed", "rendering": "design", "element": "Renew", "selected": "The Left Hand of Darkness" },
      "text": "Renew is as loud as Return; it should not be.",
      "at": "2031-03-02T09:14:00.000Z",
      "status": "open"
    }
  ],
  "marks": {
    "desk.loans--listed": { "mark": "reviewed", "at": "2031-03-02T09:20:00.000Z", "fingerprint": "1iqxchz" }
  }
}
```

A comment with no `rendering` is about the scene (content, flow); with one, about that drawing (look). `mark` is `reviewed` or `needs-change`. `revision` increases with every save; the server refuses a save based on an older one. No script other than the server writes this file, and the project decides whether it is committed (shared review) or ignored (personal review).

A person's answers to agent findings are kept here too, under `verdicts`:

```json
"verdicts": { "F-012": { "verdict": "intended", "at": "2031-03-04T10:02:00.000Z", "note": "Staff asked for it during the pilot." } }
```

`verdict` is `agree`, `disagree` (not a problem), `intended` or `decide` (needs a decision). A verdict may also be keyed by a group of the decision queue (`data/findings/queue.json`); it then carries `choice` when the person picked one of the group's options, and it is the verdict of every finding in the group that has none of its own. A finding's own verdict always wins.

## data/derived/probe.json and facts.json

Written by `viewer/probe.html` (through the server) and `build/facts.mjs`. Per scene, rendering and viewport: horizontal overflow, clipped text, every visible control with its label and whether it is enabled, and, at the first viewport, the visible text top to bottom, headings, repeated sentences and a word count. `facts.json` lists what is worth a look, each fact with a `kind`, the scene and the rendering. At every viewport the probe also records `structure` (tables with their mode `table`, `stacked` or `scrolls` and their visible headings, card groups, labels, help, used width, height) and, for the first viewport's frame, `breakpoints`: the widths at which the structure changes. A fact may carry `viewport`, `pattern` (the same wording on every scene that shows it), `sharedWith` (how many scenes) and `explained` (the recorded adaptation that covers it). With more than two renderings, every pair is compared and a fact that compares two carries `between`, the two rendering ids. Both are overwritten on every run and carry no judgment.

A responsive change the owner has confirmed is recorded once and covers every matching fact:

```json
"review": { "adaptations": [
  { "kind": "layout-transform", "rendering": "design", "viewport": "phone", "match": "stacked",
    "reason": "Lists become one card per row on a phone; each value keeps its label.", "decision": "D-014",
    "source": "where the rule is written, when it is" }
] }
```

`atlas.config.json` may list words the project's users do not use, to be reported when visible:

```json
"review": { "internalTerms": ["record id", "sync token"] }
```

## data/findings/findings.json

Written by reviewing agents. Never by the viewer, never by discovery, and never edited to make a check pass.

```json
[
  {
    "id": "F-012",
    "scene": "desk.loan-detail--returned",
    "rendering": "both",
    "element": "Renew",
    "kind": "lifecycle",
    "claim": "Renew is drawn, disabled, on a loan that has been returned. A returned loan can never be renewed.",
    "evidence": [
      { "type": "text", "quote": "Renew" },
      { "type": "source", "label": "Loan lifecycle", "path": "docs/domain/loans.md" }
    ],
    "basis": "lifecycle: returned is permanent; renew is not legal in it",
    "suggestion": "Leave Renew out of the returned state.",
    "needs": "correction",
    "seen": "drawing",
    "pattern": "control that can never be used in this state",
    "considered": ["D-004"],
    "check": { "absent": ["Renew"] },
    "reviewer": "domain pass",
    "round": "2031-03-03"
  }
]
```

`kind` is one of `hierarchy`, `load`, `language`, `control`, `lifecycle`, `journey`, `truth`, `consistency`. `needs` is `correction` or `decision`. `evidence` is required and at least one entry quotes what is visible. `considered` lists every decision recorded on the scene or its screen; the check fails otherwise. A decision recorded after a review round names that round under `after` (one label or several); findings of that round are then not refused for missing it, and each is reported as a gap until it is rechecked against the decision and lists it. `check`, when present, is evaluated by `facts.mjs` once a person has agreed: text that must be gone, or must be there. `seen` says what the claim was checked against: `drawing` (a static drawing), `code` (code or documents read) or `running` (the running application), one value or several. A finding without it is reported as a gap; a claim about behaviour is not verified until it has been seen on the running application.

## data/findings/queue.json

Written by the agent that adjudicates the findings. Optional. It groups findings, and measured patterns from `facts.json`, into questions a person answers once: one cause, one convention, one product decision. The example is invented.

```json
{
  "groups": [
    {
      "id": "Q-03",
      "question": "Should every list of loans show the due date in the same place?",
      "kind": "convention",
      "findings": ["F-012", "F-019"],
      "patterns": ["due date below the fold at phone width"],
      "questions": ["Do staff ever sort loans by anything but the due date?"],
      "scenes": ["desk.loans--listed", "desk.reader--loans"],
      "options": [{ "label": "First column, every width", "changes": "Two list screens move one column." }, "Leave as drawn"],
      "recommendation": "First column, every width.",
      "answeredBy": [{ "path": "docs/decisions/lists.md", "note": "Lists lead with the date the reader acts on." }],
      "evidence": [{ "path": "docs/style/lists.md", "note": "where the convention is written" }],
      "examples": [{ "scene": "desk.reader--loans", "what": "the due date is the fourth column" }],
      "decider": "product owner"
    }
  ]
}
```

- `findings`, `patterns`, `questions`: what one answer settles; a group joins at least one of them. `questions` are open questions a review raised without a finding, for example where no source states the intent.
- `findings`: a finding is in at most one group; the check refuses one in two. Findings in no group are answered one by one and counted as a gap.
- `answeredBy`: sources the project has already accepted that answer the question. The group then asks for a confirmation, not a decision; it is still a proposal until a person confirms it.
- `options`: strings or `{ label, changes }`. With more than one option the viewer offers each as an answer and records the pick as `choice`.
- A group id must not be the id of a finding: both key verdicts.

A scene may also carry, beside `intent`, what the domain says about the thing it shows:

```json
"lifecycle": {
  "state": "returned",
  "permanence": "permanent",
  "legalActions": ["Lend again"],
  "illegalForever": ["Renew", "Return"],
  "unavailableNow": [{ "action": "Lend again", "until": "the copy is back on the shelf" }]
}
```

A decision may carry `"kind": "intended" | "exception"`, `"status": "open"` for one not yet taken, `"answers": ["F-012"]` for the finding that prompted it, and a `check` of the same shape.

## data/curated/diagrams.json

Authored; see `workflows/diagrams.md`. An array of diagrams. The example is invented.

```json
{
  "id": "loan-lifecycle", "type": "lifecycle",
  "title": "A loan, from desk to shelf",
  "question": "Which states can a loan be in, and what may be done in each?",
  "summary": "optional, one or two sentences a newcomer reads first",
  "nodes": [
    { "id": "overdue", "label": "Overdue", "kind": "state",
      "summary": "The due date has passed.",
      "scenes": ["desk.loan-detail--overdue"],
      "sources": [{ "kind": "rule", "label": "Lending rules", "path": "docs/lending.md", "locator": "Overdue loans" }] },
    { "id": "returned", "label": "Returned", "kind": "final", "uncertain": "Two documents disagree on whether a return can be undone." }
  ],
  "edges": [
    { "from": "overdue", "to": "returned", "label": "Return", "actor": "Librarian", "condition": "optional", "sources": [] }
  ],
  "unknown": [{ "question": "Who sends reminders?", "who": "the library" }],
  "sources": []
}
```

- `type`: `overview`, `lifecycle` or `decision`.
- `kind` of a box: `actor`, `capability`, `store`, `external` (overview, each with a `band`); `state`, `final` (lifecycle); `question`, `allow`, `refuse`, `note` (decision).
- `scenes`: scene ids, or a screen id for all of its scenes. `detail`: the id of the diagram that looks closer. `ref`: `<diagram id>/<box id>`, the same thing in another diagram.
- A connection may carry `actor` (a person named in an overview, for what a person does; anything else for what happens by itself), `condition`, and `control`, the exact wording of the control as drawn, when it differs from the label.
- `uncertain` on a box or connection: `true` or one sentence. A box with neither sources nor `uncertain` is a gap.
- Boxes are laid out in the order written; no coordinates are stored.

`data/derived/diagram-basis.json` is written by `build/stamp.mjs`: per diagram, a digest of each cited source file (`fileDigest` from `build/digest.mjs`: text is hashed with its line endings normalised, a binary file as it is). The check reports a diagram whose source has changed since.

## data/curated/counterparts.json

Authored, on an owner's stated rule; see "Screens that should mirror each other" in `workflows/review.md`. Optional. The example is invented.

```json
{
  "decision": "D-021",
  "between": ["members-desk", "staff-desk"],
  "renderings": ["design"],
  "pairs": [
    { "model": "members.loans", "mirror": "staff.loans" },
    { "model": "members.account", "mirror": "staff.reader", "states": { "overdue": "has-overdue" },
      "except": "the staff page adds the fines ledger", "confidence": "guess" }
  ],
  "unpaired": [ { "screen": "staff.stocktake", "why": "Staff only." } ]
}
```

- `decision`: the recorded decision that states the rule. Required; a mirror rule is a person's decision.
- `between`: the areas the rule covers. Every screen in them is paired, or unpaired with a reason, or a gap.
- `renderings`: which renderings are compared. Omitted, all of them.
- `states`: which state of the model corresponds to which state of the mirror, when the keys differ. Omitted, states with the same key are compared.
- `except`: what may differ; switches off the structural comparison for the pair.
- `confidence: "guess"`: inferred, not confirmed by a person; reported until removed.

A decision may target a whole area instead of a screen or scene: `"target": { "area": "staff-desk" }`. It is then shown on every scene of that area.
