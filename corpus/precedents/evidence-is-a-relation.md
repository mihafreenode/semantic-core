---
id: evidence-is-a-relation
title: Evidence is a relation between an artefact and a proposition, not a type; how disagreement is weighed is a stance
shape: pattern
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/failed-delivery
  - situation-room/agents-disagree
  - situation-room/external-signature
related:
  - claim-vs-record-of-assertion
  - authority-class-and-strength-order
  - silence-is-the-product
sources:
  - ecosystem-lab/src/events/supports.ts
  - ecosystem-lab/src/projectors/claim-standing.ts
---

## Shape

`supports(source, claim, stance)` where the source is an event, artefact, decision, concern or claim, the claim is any of those or an agent observation, and the stance is SUPPORTS or CONTRADICTS. An agent observation can be the thing supported and never the thing supporting. Standing is derived from the relations, never stored: UNCORROBORATED, SUPPORTED, or DISPUTED, and any contradiction makes it DISPUTED regardless of how many supports exist.

## Meaning

A photograph, a telemetry-derived observation, a deterministic calculation and a signed document are different things that sometimes play the same part. Modelling "evidence" as a type forces a copy per role; modelling it as a relation lets the same artefact support one claim, contradict another and be irrelevant to a third. Corroboration is never proof, and reconciling a dispute is a human act.

## Witnesses

- `situation-room/failed-delivery`: the driver's account is supported by vehicle presence and the photo and contradicted by the customer's email; two for and one against is DISPUTED, not SUPPORTED, and the product does not pick a side.
- `situation-room/agents-disagree`: two assurance perspectives reach opposite conclusions about one world; neither observation can be cited as evidence for the other, so the disagreement stays visible rather than being resolved by whichever wrote last.
- `situation-room/external-signature`: a signed artefact names the presentation it succeeds; `traceable: false` is a real outcome when the chain does not hold, rather than the signature being taken as proof of the dispatch.

## Observable consequence

A `supports` relation whose source is an agent observation is refused in types, at runtime and in the schema. A claim panel shows supporting and contradicting evidence in two columns and a standing computed from them. Adding a third supporting artefact to a disputed claim changes nothing.

## Invariants

Library (the relation shape):

- AI_INTERPRETATION is never citable as evidence.
- Something cannot be evidence for itself.
- Standing is derived at read time; no stored standing exists.

Stance (the assurance pack's epistemics, not the library's):

- One CONTRADICTS makes the standing DISPUTED whatever the count of SUPPORTS. A court weighs evidence; a product that does so has rejected this rule, not the relation shape.

## Deliberate negative space

- No evidence *type* hierarchy (`NoteEvidence | PhotoEvidence | TelemetryEvidence`): that conflates artefact types with the evidential role.
- No `RECEIVED_ASSESSMENT` participant, until a forecast contradicts a claim.
- No evidence weighting or scoring.

## Evidence concentration

One corpus, three scenarios. ledger-lab did not copy `Claim`/`supports` because nobody in its first stories investigates anything: there is no evidence for or against to weigh. That absence is itself informative about when the pattern is needed.

## Known limitations

- "Disagreement beats weight of numbers" is a deliberate epistemic stance a different product might reject (a court weighs evidence). It is recorded as the corpus's stance, not as a universal.
- Only event-shaped evidence can be checked against "what was known then"; artefacts and claims fall outside that check.

## Classification

EARNED LIBRARY, medium confidence, for the relation shape: an artefact supports or contradicts a proposition, standing is derived and never stored. OPINIONATED PACK ("assurance") for "disagreement beats weight of numbers", which the reconciliation of 2026-09-12 separated out of the invariants; the skill's `conflicting-evidence.md` no longer presents it as the move. One corpus with three scenarios in three families, and one corpus that had no need for any of it. A new model should adopt the relation the first time two sources disagree about one proposition, and should decide for itself how disagreement is weighed.

## Sources

- `ecosystem-lab/src/events/supports.ts`; `ecosystem-lab/src/projectors/claim-standing.ts`
- `ecosystem-lab/AGENTS.md`: "Agent prose is never evidence"; "Disagreement beats weight of numbers"
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, B.3 "Evidence is a relation, not a type", D-9
