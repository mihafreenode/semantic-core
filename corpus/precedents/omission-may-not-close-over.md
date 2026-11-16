---
id: omission-may-not-close-over
title: A perspective may omit; it may not claim completeness over what it omitted; composition runs may-see, must-see, should-see
shape: rule
classification: OPINIONATED_PACK
confidence: medium
witnesses:
  - situation-room/day-in-the-world
  - situation-room/snoozed-then-worse
related:
  - attention-facts-are-independent
  - accountability-register-and-nobody
  - perspective-declares-labels-not-values
sources:
  - ecosystem-lab/src/viewing/awareness.ts
  - ecosystem-lab/src/views/briefing.ts
---

## Shape

A briefing is composed at read time and never stored. Composition order is fixed: authorization first (MAY SEE), then awareness duty (MUST SEE: a promise you answer for is projected to break, or a decision or update you owe), then relevance (SHOULD SEE). An awareness obligation is derived and never stored; showing something once does not discharge it. `assembleBriefing` refuses to construct a briefing that drops a must-see item *and* keeps "everything else is on plan". The same omission without the claim is fine and is recorded in `omitted`. A subject whose basis is partly withheld appears marked partial and, where the viewer is accountable, as an access conflict to name.

## Meaning

Omission was always legitimate; the lie is the remainder. "Everything else is fine" has to be earned. Grading a deferred item below must-see would be a one-line change that lets a briefing drop it, find nothing omitted, and keep the closing sentence: the deferral would have bought the lie. Authorization gates accountability, never the reverse; a responsible party who may not see the basis is a defect to name, not to route around.

## Witnesses

- `situation-room/day-in-the-world`: a briefing with three buckets (must see, deferred, omitted); a must-see item dropped while claiming the rest is healthy fails to construct, in the factory, so a second renderer inherits it.
- `situation-room/snoozed-then-worse`: a valid deferral moves an item from active to deferred and never to omitted; the count of must-see items covers both accounted-for buckets, because a number that fell when somebody clicked snooze would say the duty had gone.

## Observable consequence

A briefing factory throws on the specific combination of omission and closure. The overview counts what is routine and lists what needs attention. A viewer's relationship to an item is one of four states and the screen renders which.

## Invariants

- MAY SEE, then MUST SEE, then SHOULD SEE, never inverted.
- Awareness obligations are derived, never stored, never dismissable.
- Omission plus a completeness claim is refused at construction.
- A deferral may never hide an access conflict.

## Deliberate negative space

- No briefing table, no aggregate document, no "Big Briefing Data": every panel is a projection assembled at read time.
- No scheduling and no digest.
- No generated prose: a verbatim selection of other components' sentences is not an interpretation.

## Evidence concentration

One corpus, two scenarios, one UX target. It is the rule that made the concept board's "Everything else is fine!" true rather than plausible.

## Known limitations

- Field-level authorization does not exist; only a subject-level deny register is enforced, and the perspective's other restrictions are judgements marked as unenforced.
- The must-see bases are Situation Room's (threatened commitment, decision owed, update owed).

## Classification

OPINIONATED PACK ("awareness and briefing"), medium confidence. The general lesson, that a summary must not claim completeness over what it left out, is worth stating in the modelling principles; the composition ladder and its bases are a stance.

## Sources

- `ecosystem-lab/src/viewing/awareness.ts` header; `ecosystem-lab/src/views/briefing.ts`
- `ecosystem-lab/AGENTS.md`: "A projection may omit; it may not close over what it omitted (D-MS-2)"; "Composition order is MAY SEE, MUST SEE, SHOULD SEE"; "A briefing is composed and never stored (R4)"
