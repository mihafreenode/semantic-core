---
id: reference-resolution-and-causation
title: Reference observed, entity resolved, business link confirmed are three states; correlation is not causation
shape: distinction
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/external-signature
  - situation-room/failed-delivery
  - situation-room/machine-reverse-impact
related:
  - provenance-source-and-method
  - dependency-explained-not-reachability
sources:
  - ecosystem-lab/src/kernel/link.ts
  - docs/design/operational-ecosystem/conceptual-reconstruction.md (D-4, D-15)
---

## Shape

A typed link between subjects carries a relation from a closed vocabulary, a target that is UNRESOLVED text, AMBIGUOUS among named candidates, or RESOLVED to a subject, a resolution status (REFERENCED, RESOLVED, CONFIRMED), an optional confidence, and provenance. CAUSED_BY may be stated only by a method that can demonstrate it (derived, confirmed, manually entered, supplied), never by observation, inference, extraction or the simulator, and only with a named basis.

## Meaning

"Regarding order 1842" gives you the string "1842". The model must be able to hold that without pretending it is `ERP/SalesOrder/SO-1842`, and must be able to hold two candidates without choosing. Two things happening together is a fact a sensor can record; that one caused the other is a finding that needs a demonstration.

## Witnesses

- `situation-room/external-signature`: contract references are extracted from an email as text, resolved by a deterministic resolver, and only then confirmed; an inferred fuzzy match may not confirm a business link.
- `situation-room/failed-delivery`: vehicle presence inside the customer geofence is CORRELATED_WITH the failed delivery; the step that notices the co-occurrence is forbidden from writing CAUSED_BY, so a screen can say "the van was there" and cannot say "so the driver is right".
- `situation-room/machine-reverse-impact`: the same discipline one level up: a business dependency edge is owned, reported or derived, never guessed, and multi-hop impact is a derivation, never a stated cause.

## Observable consequence

An extracted string cannot appear as a CONFIRMED link. An AMBIGUOUS target with one candidate is refused (that is a resolution wearing a disguise). A causal claim from a sensor or a model throws at construction.

## Invariants

- REFERENCED targets text; RESOLVED and CONFIRMED target a subject.
- CONFIRMED carries no confidence; if the match is uncertain the resolution is RESOLVED.
- CAUSED_BY requires a demonstrating method and a non-empty basis.

## Deliberate negative space

- Not a universal entity graph. Seven relations, closed.
- No probabilistic or AI correlation: a stupid deterministic rule is preferred because only it can be wrong in a testable way.
- Record causation (`causationId`, process bookkeeping) is a separate field on the event and is never a claim about the world.

## Evidence concentration

One corpus. ledger-lab did not copy the type; nothing there extracts references from prose. Its disputed-line story refuses to relate a customer's words to a billed item by substring, which is the same rule stated as a refusal and recorded here as a near-witness, not a witness.

## Known limitations

- **The CAUSED_BY guard checks method, not standing.** A clerk manually entering that a machine they neither own nor observe caused a failure is accepted, because MANUALLY_ENTERED is a demonstrating method and no standing model exists in this code. The source-domain rule's whole point is standing; the factory cannot see it. Recorded, not closed: a standing model would be an invention.
- **Confidence is a bare 0..1** with no statement of what it is a confidence *of*; `received-assessment-before-produced` refuses exactly that, and the two are unreconciled (Q20). Not tightened here because the stricter shape rests on a low-confidence precedent.
- The relation vocabulary (ABOUT, REFERENCES, RESPONDS_TO, UPDATES, DERIVED_FROM, CORRELATED_WITH, CAUSED_BY) is Situation Room's; a new domain may need relations these seven do not name, and the guidance for adding one (it must be phraseable) is prose.

## Classification

EARNED LIBRARY, medium confidence, for the three resolution states and for "correlation is not causation". The seven relations are one product's vocabulary and library-grade at most. Two strong scenarios in two families of one corpus (both designed) and a refusal echoed in the other. A new model should adopt the distinction when its evidence arrives as text that mentions things, or when anything wants to say "because", and should name its own relations.

## Sources

- `ecosystem-lab/src/kernel/link.ts`; `ecosystem-lab/tests/kernel/link.test.ts`
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, D-4, D-15, I-5, I-8
- `ledger-lab/AGENTS.md`: "Prose naming an item is not an attribution to it"
