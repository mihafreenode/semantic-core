---
id: option-set-is-a-question
title: An option set is a question with two or more answers, every consequence a simulation, no option a plan, and a run remembers its baseline
shape: pattern
classification: OPINIONATED_PACK
confidence: medium
witnesses:
  - situation-room/failed-delivery
  - situation-room/machine-failure
related:
  - decision-judged-at-the-time
  - received-assessment-before-produced
  - record-time-vs-occurrence-time
sources:
  - ecosystem-lab/src/options/option-set.ts
  - ecosystem-lab/src/simulations/run.ts
---

## Shape

An option set exists only against a real concern, has two or more options, and no recommendation or ranking. Each option's consequence is a projection at SIMULATION authority whose conditional lives in its own summary. Choosing goes through a decision; only the causally linked deed changes anything; the set survives the decision unpruned. A simulation run carries its baseline: the ledger as it stood by reference, plus a computed do-nothing outcome from the same projector, so a delta read a month later still answers "+1800 against what?". Two runs are comparable only against the same baseline, and a comparison always says whether they were.

## Meaning

The thing this pattern must be able to say truthfully at once: "we found a fix, it costs 1800, and it keeps Friday, and nothing has changed." A variation is a name, never an expression: the moment it grows an operator it is a query language and the scenarios stop defining what is supported. Comparing two simulations is the dangerous operation, not running one: two answers from different worlds may differ because the options changed or because the world moved, and no arithmetic can tell which.

## Witnesses

- `situation-room/failed-delivery`: retry now versus do nothing; the retry would finish at 15:18 and still break the commitment; doing nothing is on the same list; the world is byte-identical before and after the set exists.
- `situation-room/machine-failure`: overtime, another line, reschedule; three comparable counterfactuals on one order, each labelled with the world it was answered in; a superseded run stays readable with its own baseline and comes off the offer.

## Observable consequence

A single-option set renders as "no choice available", never as a recommendation. A Decide button beside numbers computed against a world that has since moved is refused by keeping superseded runs off the current offer. A comparison across moved worlds carries its caveat above the differences.

## Invariants

- Two or more options; a concern it arises from; every consequence SIMULATION.
- No option changes the world; "origin is not the proof that nothing changed" was replaced by the real assertion: no SYSTEM_ACTION, and every AUTHORITATIVE_FACT byte-identical across the moment.
- A run evaluated against knowledge that had not arrived when it ran is refused.
- Baseline comparison is whole-world until relevance-of-an-event-to-a-subject arrives on its own evidence.

## Deliberate negative space

- No recommendation, ranking, or score.
- No persisted simulation run until a scenario reads one the current process did not produce.
- No expression language for variations.
- `mitigations`, the degenerate predecessor, is not retired until the option set is the only counterfactual anybody reads.

## Evidence concentration

One corpus, two scenarios in one domain family (operational recovery). No second corpus and no second kind of choice (a commercial, legal or clinical option set would be the challenge).

## Known limitations

- Whole-world baseline comparison will be too strict as soon as unrelated events are frequent; the fix needs a relevance concept the model does not have (F-8).
- The pack presumes a deterministic projector exists to compute consequences; a domain whose consequences are judgements has no projector to run.

## Classification

OPINIONATED PACK ("options and simulation"), medium confidence. Coherent and rigorously refused-into-shape, but every witness is operational recovery and the refusals (no ranking, no recommendation) are a product stance another domain might not share.

## Sources

- `ecosystem-lab/src/options/option-set.ts`, `src/simulations/run.ts` headers
- `ecosystem-lab/AGENTS.md`: "An option set is a question with two or more answers"; "Comparing two simulations is the dangerous operation"; findings F-6, F-7, F-8
