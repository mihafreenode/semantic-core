---
id: perspective-declares-labels-not-values
title: A perspective declares the semantic labels it wants, never the values; a gap is reported, classified and never filled
shape: mechanism
classification: MACHINERY
confidence: high
witnesses:
  - situation-room/failed-delivery
  - situation-room/external-signature
  - situation-room/approval-outside-mandate
  - situation-room/machine-failure
  - equipment-rental/late-return
  - equipment-rental/replacement-decided
related:
  - decision-judged-at-the-time
  - kinds-of-absence
  - omission-may-not-close-over
sources:
  - ecosystem-lab/src/atlas/model.ts
  - ecosystem-lab/src/atlas/resolve.ts
  - ecosystem-lab/src/atlas/pages/gaps.ts
  - ecosystem-lab/tests/atlas/ux1.test.ts
---

## Shape

A generated human-facing perspective (Situation Room calls it Atlas) sits over the executable model and never beside it. A screen declares labels; a resolver fetches each from the model at the declared moment and returns exactly one of RESOLVED, NOT_YET (the model can say this, nobody knew it yet), MISSING (nothing in the model ever says this) or WITHHELD (a presentation judgement the model does not enforce). Every resolved value carries the raw scalars it came from, checked against a deep walk of the model so a hand-written value fails the build. A label that resolves nowhere is a gap, classified (missing domain fact, missing semantic projection, missing provenance, missing authorization rule, missing temporal reconstruction, presentation only) with a status (open, narrowed, closed, by design), attributed to the scenarios that hit it, and left visible. The completion test: deleting every perspective artefact must change nothing in the executable model.

## Meaning

This is how a perspective exposes a model gap without becoming a second source of truth. A gap is an output, not a failure to finish a screen. WITHHELD is also where a viewer-relative absence lives: since 2026-09-12 the library's `Knowledge<T>` carries no INACCESSIBLE kind, because "this viewer may not see it" is a read-time answer for a declared viewer, not a property of the value (see `kinds-of-absence`). "Not known here" is not "unknowable": a label another story resolves is a fixture question, not a modelling one, and printing the two as one list sent three fixture gaps to the promotion table as candidates for domain identity.

## Witnesses

- `situation-room/failed-delivery`: the delivery ending's screens wanted "who decided, what, when, under what authority, why" and the model could not say it; rendered as missing, not invented.
- `situation-room/external-signature`: the case story traces one of nine steps because its lifecycle happens by assembly rather than by recorded occurrences; the trace page says so loudly rather than drawing a history.
- `situation-room/approval-outside-mandate`: the same decision hole from a second angle. Three unrelated scenarios with one shape were the evidence that made `Decision` a concept (gap `UX0-G1`, closed by WP-2).
- `situation-room/machine-failure`: a screen at an early frame resolves the projected completion as NOT_YET, not MISSING, because the fixture replays and the model *can* say it later.

## Observable consequence

The gap register's promotion table ranks open gaps by how many independent scenarios hit them. Every gap the pack raised carried a declared status field after the first ones were built, because a register that records its own resolution in prose stops being true four packages later. A test compares every scenario's output across a full pack build to prove the perspective changed nothing.

## Invariants

- Labels, not values; values carry raw scalars checked against the model.
- Four availabilities, never collapsed.
- A story that cannot be rebuilt at a moment may not place a screen there.
- The perspective may not change the model to make a screen look finished: not a domain fact, not a projection, not a decision, not an access rule.

## Deliberate negative space

- No historical baseline, no severity ranking, no inbound email body, no connected causation between unrelated incidents: each was within reach and would have made a screen look finished.
- The pack is low fidelity on purpose and self-contained (no CDN, no fonts, no computing script), so it is understandable from a zip and invites argument rather than acceptance.
- Relevance is per story, never per role: a global per-role field list is the first step towards a role engine.

## Evidence concentration

One corpus; every scenario in it is explored, and the completion test is asserted across all of them. The approach is machinery and its generality is argued from the philosophy rather than from a second corpus.

## Known limitations

- The Atlas gap kinds are one product's taxonomy; semantic-core will need to test whether they cover a relational or API perspective's gaps.
- Only fixtures written to replay support screens at earlier moments.
- `equipment-rental/late-return` and `replacement-decided` (2026-09-17) are designed witnesses from this repository's own authors, over `src/scenario`: a reservation desk declares labels, a return time is NOT_YET before the return, the decision labels are MISSING in one story and RESOLVED in the other and are therefore a fixture gap, the customer's telephone is MISSING in both and a modelling gap, and a photograph is WITHHELD from the customer without the model enforcing it. Same shape as Atlas, one family, designed; the completion test (deleting the generated artefacts changes nothing in the runs) is asserted.

## Classification

MACHINERY, high confidence. It is the reusable presentation approach this repository plans to build its generated site on (see `docs/inspection-site.md`): derived facts and authored assertions visibly separated, gaps reported rather than filled, and the executable model winning every disagreement.

## Sources

- `ecosystem-lab/src/atlas/model.ts`, `resolve.ts`, `pages/gaps.ts`, `pages/semantics.ts`, `html.ts`
- `ecosystem-lab/tests/atlas/ux1.test.ts`
- `ecosystem-lab/AGENTS.md`: "Atlas: the UX exploration layer"; `ecosystem-lab/docs/design/situation-room/README.md` (concept board and test matrix)
