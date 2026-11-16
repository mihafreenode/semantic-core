# Module: the design track

Optional. Load only when the project defines its user experience through a prototype that a group of owners reviews and approves area by area in iterations. It is set apart from `method.md` because it assumes that way of working; a project that specifies its screens differently owes it nothing. The pattern for any future module is the same: one document that confers normativity, one lifecycle, one board, and the failures each rule was written against.

## The process document confers normativity

One document (`docs/design/design-workflow.md`) defines the loop, the roles, the lifecycle, what "approved" means, versioning, the sync rule, the shared-resource rule, the hand-off contract, what gets recorded, and the status board. Descriptive documents beside it (the prototype spec, the domain brief) say in their own headers that they confer nothing.

## The loop

1. A review meeting picks the next area.
2. The development group builds that area into the prototype.
3. The next meeting reviews it; comments are collected.
4. The prototype is amended in the following iteration.
5. When an area is approved it is done; the track moves on; waiting implementation work is released.

One area in flight at a time, on a fixed cadence. **The review date is the binding constraint on iteration scope, not the other way round.** Review readiness is a checklist of states each screen must demonstrate before a review: empty, loading, error, long content. The happy path working is not readiness.

## Area lifecycle

`Selected` → `In prototype` → `In review` → `Changes requested` → (loop) → `Approved`. `Approved` is terminal for the track; implementation is not a design-track state and returns to the backlog.

## What "approved" means

The review group agrees the prototype's **behaviour** is acceptable. That closes the area, releases the waiting features, and fixes the reference set: the per-area spec in prose and the prototype in motion. **The approval artefact is the prototype as demonstrated, at a version.** Without a version, "approved" points at a moving target. Approval covers behaviour and interaction only; the look has a different owner and reference (the design system) and is approved indirectly, because the prototype is built from it. An implementer must not read an approved prototype as a pixel reference.

## The spec is written by hand, as decisions are taken

`specs/<area>.md` is created from the template when the area enters `In prototype` and filled alongside the prototype. It is not derived from the finished prototype at approval: rules and edge cases are decisions made while building, and code cannot say which of its behaviours anyone chose. Approval promotes a document that already exists instead of commissioning one from memory.

The stamp tracks the lifecycle: `Status: Proposed` · `In review` + `Reviewed: v<x.y.z>` · `Changes requested` · `Approved` + `Approved: v<x.y.z>`. Only `Approved` is normative. Sections, in the same order across areas so they diff against each other: purpose and scope; rules (one observable, checkable bullet each); states and transitions; interactions; edge cases and error states (at least the four from readiness); domain rules relied on, keeping mined-from-data and authored-by-us visibly distinct; explicitly out of scope, with why; open questions with owners; review log. When a section is drafted by an agent rather than by the area owner, the stamp says so ("drafted by an agent, not reviewed by the area owner") and stays that way until someone reviews it.

Where a reconnaissance has reconstructed the area, its sketch (`wireframe`) and its functional draft are the starting point for the spec, stamped as reconstructed, and the proposal check (`propose`) answers a proposed screen from the model before anyone builds it.

## Versioning

`MAJOR.MINOR.PATCH`, each component carrying a decision-relevant meaning:

| bump | fires when | obliges |
| --- | --- | --- |
| `MAJOR` | behaviour already approved changes | re-approval of that area; work orders citing the old version are suspect |
| `MINOR` | a new area or new behaviour; the normal iteration | a changelog entry; nothing downstream invalidated |
| `PATCH` | fixes, polish, data refresh, restructuring | a changelog entry only |
| `1.0.0` | the first-release scope is complete and fully approved | the track's finish line |

- One changelog entry per version, newest first, naming the meeting and its outcome. **Every changelog bullet carries `Affects implementation: yes/no`**: the version answers for the release as a whole, the flag answers per change, so catching a feature up starts by scanning flags.
- Each release is an annotated tag aimed at **the commit that rebuilds the demonstrated artefact, not the tip at the time of tagging**; the two diverge within hours of a review as a matter of course.
- A tag may be moved before the review starts if nothing was approved at the earlier position. It is never moved after: once a comment attaches to what was on screen, moving the tag makes the comment unreadable. Anything landing afterwards takes a new number.
- The running artefact self-identifies on screen with every independently moving number (application, design system, data snapshot), so the badge doubles as a desync detector.
- **A version stamp written on every save by whatever process saved it is a stamp of the writer, not the content.** It is not a proxy for lineage; round-trip comparisons exclude it.
- Independent things get independent numbers when they have different consumers. A version history can only be kept forward: numbering starts when it is needed and earlier states are deliberately not retro-numbered.

## The hand-off contract: what an approval obliges

1. Stamp the spec `Approved: v<x.y.z>` and cut the tag.
2. Update the affected stories in the epic narratives if behaviour changed.
3. **Promote the matching bullets out of *Deferred* into full work orders**, each citing both the spec section and the approved version in its references.
4. Create the tracker items mirroring those work orders.

Implementation cites two references: the spec for behaviour in prose, the tagged prototype for behaviour in motion. Catching a feature up between two approved versions costs a diff of the spec between two tags, not a re-read. **A gap found during implementation goes back to the reference first**: decide which reference is missing (behaviour → prototype and spec; look → design system), change it there, version it (re-approve if `MAJOR`), then implement citing the new version. The alternative invents a screen in the application where nobody reviews it.

## A shared canvas is a checked-out resource

A design tool with no branches, no history, no conflict detection and silent last-write-wins is a resource that cannot detect a collision, and one that cannot should not be shared; it is taken in turns.

- One holder at a time. A hand-maintained line naming the holder is a claim, not a lock, and it decays; the commit log is the evidence.
- **The hand-off is a commit.** Take (announce) → work → check in (a scripted pull, byte-exact, with arrival checks) → release (that commit is the signal; no commit, no hand-off).
- A pull is valid only once the turn is over. Establish who holds it before pulling.
- Each iteration carries a paste-ready prompt, derived mechanically from the plan and spec so it cannot quietly disagree with them.
- Freeze the working day before a review; the holder at freeze owns the snapshot, tag and badge check.
- Reading is not serialised, only editing. Two single-file hot spots (changelog, status board) are always resolved append-and-merge, newest first, never by choosing a side.
- Scratch copies of the shared resource are not created when they cannot be deleted.

## What gets recorded, and what does not

Deliberately minimal. **Required:** the status board row per area (state, version reviewed, version approved, spec, ticket) and the changelog entry per version, plus the per-area spec written as the iteration runs. **Optional, `meetings/YYYYMMDD.md`:** only when a meeting produces something the board and changelog cannot hold: a long comment list, a contested decision with its rationale, a conditional approval. The meeting file does not restate the comments; they are one entry each in the observations log and the file points at them. It states its provenance and how far to trust it ("reconstructed from an automatic transcript; substance reliable, attributions probable"). **Meeting reading-papers** (what changed since the last review; the open observations, each flagged *needs a decision / needs your steer / awareness only*) are derived from the log, are the meeting's copies, and are not updated afterwards.

A required artefact that costs more than it earns is removed with the reasoning recorded, not quietly abandoned. **Nothing is retro-fabricated:** an unknown meeting date stays unknown; an internal session is not recorded as an approval meeting.

## Status board

```markdown
| Area | State | Reviewed at | Approved at | Spec | Ticket |
| :--- | :--- | :--- | :--- | :--- | :--- |
| <area> | `Changes requested` | `v0.3.0` · date · previously `v0.2.0` · date | — | specs/<area>.md `Changes requested` | <key> |
```

Notes beneath the board carry what a row cannot: which tag is not the tip and why, a reversal made at a review, the next review date, and which surfaces are hidden rather than removed. Absence from the interface is not absence from the prototype, and the board is where someone hunting a missing surface looks first.
