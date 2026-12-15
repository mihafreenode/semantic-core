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
- `digest` is a short hash of the drawn content of this state, across its renderings. It is what makes a review mark go stale when the drawing changes. Compute it from the slice of the page that draws the state, not from the whole page.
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
