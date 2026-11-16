---
id: dependency-explained-not-reachability
title: A business dependency is a phraseable, directed, owned-or-reported edge; multi-hop impact is a derivation and incomplete is not "no impact"
shape: pattern
classification: OPINIONATED_PACK
confidence: low
witnesses:
  - situation-room/machine-reverse-impact
related:
  - reference-resolution-and-causation
  - authority-class-and-strength-order
  - projection-explains-itself
sources:
  - ecosystem-lab/src/dependency/edge.ts
  - ecosystem-lab/src/dependency/impact.ts
---

## Shape

A dependency edge: `dependent -> dependsOn`, a relation from a closed vocabulary where every entry carries the phrase a reader sees, an authority class (owned, reported or derived; forecast, simulation and interpretation refused), a revision set that supersedes atomically and never rolls backward. Reverse impact walks edges backwards from the thing that changed. One hop keeps the edge's own authority; more than one hop is a derivation and never stronger than one. Impact is derived when asked, never stored. An incomplete analysis reports that it could not find out, in the sentence, using the same limit vocabulary as an incomplete assessment.

## Meaning

"CNC-04 affects Customer Nova" with nothing under it gives somebody a reason to ring a customer and nothing to say when the customer asks how we know. The explanation is the product. This is not the epistemic `restsOn` graph (what evidence does this conclusion depend on) and the two must never merge: they draw similar arrows at different questions and keep different identities.

## Witnesses

- `situation-room/machine-reverse-impact`: the only witness. CNC-04 to OP-30 to ORDER-42 to COMMITMENT-42, every hop phraseable, the first hop an EXTERNAL_OBSERVATION from the planning system and the chain a DERIVED_FACT; a thin estate that cannot say where work is planned reports that it could not find out; a bare plan reference is named and unowned.

## Observable consequence

`dependency()` refuses a relation it does not define. A re-plan publishes a revision set; a stale older revision arriving late retires nothing. A screen shows the path and the sentence for each hop; an agent gets the same path structurally.

## Invariants

- Directed, always. Two orders scheduled in one plan depend on nothing of each other's.
- Guessed edges (FORECAST, SIMULATION, AI_INTERPRETATION) refused.
- Multi-hop impact never stronger than DERIVED_FACT.
- "Cannot run" and "ran and could not see" are two answers.

## Deliberate negative space

- No `RELATED_TO`, no generic node, no property bag.
- No fingerprints or hashes.
- No stored fan-out.
- No Plan concept: a subject reference is cheap and a situation is earned.

## Evidence concentration

One corpus, one scenario, six settlements. The reasoning is thorough; the executable pressure is thin.

## Known limitations

- Relation vocabulary is Situation Room's planning vocabulary (planned on, requires, carried by, owed, schedules).
- Never tested with cycles, with edges of mixed authority along one path beyond the seeded case, or with a second domain's notion of dependency.

## Classification

OPINIONATED PACK ("dependency and reverse impact"), low confidence. The refusals (phraseable relations only, directed, no guessed edges) are strong precedent; the pack as a whole rests on one scenario.

## Sources

- `ecosystem-lab/src/dependency/edge.ts` header
- `ecosystem-lab/AGENTS.md`: "Dependency and reverse impact: the explanation is the product" (six Wave-4 settlements)
