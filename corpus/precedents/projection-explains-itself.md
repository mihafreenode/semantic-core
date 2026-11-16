---
id: projection-explains-itself
title: A derived value carries its authority, its calculation version and an explanation whose terms name its inputs
shape: mechanism
classification: EARNED_LIBRARY
confidence: high
witnesses:
  - situation-room/external-signature
  - situation-room/machine-failure
  - situation-room/order-on-plan
  - situation-room/failed-delivery
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i5-duplicate-payment
related:
  - authority-class-and-strength-order
  - several-facts-not-one-status
  - perspective-declares-labels-not-values
sources:
  - ecosystem-lab/src/projectors/contract.ts
  - ledger-lab/src/projectors/contract.ts
---

## Shape

A projector is a pure function over recorded state that never chooses. It declares a version and an authority (only DERIVED_FACT, FORECAST or SIMULATION), and `project(input, at, restsOn)` returns `{ value, authority, calculationVersion, calculatedAt, explanation: { summary, because: [terms with evidence to open] }, restsOn }`. It throws if the explanation is empty or if any input it rests on is weaker than the authority it declares.

## Meaning

A read model that returns an unexplained boolean (`waiting: true`, `effective: false`) is unusable to a human deciding what to do and to an agent deciding whether to speak. Both need the terms the answer rests on and something to open. The summary must state the whole answer, never a favourable part of it. This is what makes not-storing derived state worth doing.

## Witnesses

- `situation-room/external-signature`: "current responsibility is the external signer, because WAIT-SIGN-42 is open and awaited from them" is a DERIVED_FACT with the waiting expectation as evidence; nothing stores an assignee.
- `situation-room/machine-failure`: a projected completion is a FORECAST naming the resumption basis it assumes; commitment exposure rests on it and cannot claim more.
- `situation-room/order-on-plan`: a healthy order's exposure is computed and explained and produces no prose beyond one row, because the explanation is there to be opened, not pushed.
- `situation-room/failed-delivery`: an option's consequence is a SIMULATION whose conditional lives in the projector's own summary, so no renderer has to remember a caption.
- `ledger-lab/i1-half-paid-invoice`: the settlement is the smallest possible derivation (what arrived subtracted from what was invoiced) and it exercises the whole contract; a mutation that reports the favourable half ("EUR 20000 received") instead of the whole answer is killed.
- `ledger-lab/i5-duplicate-payment`: the total rests on attributions, so a matching rule's derived guess caps what the total may claim.

## Observable consequence

A "why?" traversal is assembly, not inference: every reason was written by the projector that produced the value. A projector declaring AUTHORITATIVE_FACT throws. A perspective can show the authority beside every derived number without knowing how it was computed.

## Invariants

- Projector authorities: DERIVED_FACT, FORECAST, SIMULATION only.
- Empty explanation refused; empty version refused.
- R1 enforced through `restsOn` against the kernel's partial order: a DERIVED_FACT may not rest on a FORECAST or a SIMULATION; a FORECAST may rest on SIMULATION runs and the reverse, because the kernel does not order the two modalities (changed 2026-09-12; the earlier total order refused an ensemble forecast).
- Forecast and simulation differ by the input, not by the machinery: a counterfactual is the same projector run against a hypothetical input.

## Deliberate negative space

- No solver, optimiser or feasibility engine. A projector computes what follows; it does not choose.
- No fixture-supplied projections: a fixture value cannot be wrong, so it proves nothing.
- Assurance interprets; it does not recompute. A second implementation of a rule is a second place for it to be wrong.

## Evidence concentration

Two unrelated corpora, unchanged. ledger-lab placed R1 and this contract in its bootstrap rather than its library because "subtracting two numbers deterministically does not turn a report into a fact" is a statement about knowing.

## Known limitations

- **R1 is an honour system at this seam.** Omitting `restsOn` when a projection was consumed defeats it; the contract cannot detect it, no test or mutation can catch it (review probe P14), and the strongest kernel rule therefore depends on the projector's documentation at the one place that matters. Recorded, not closed: nothing here can see what a `compute` function read.
- **"A projector never chooses and never interprets" is a stance.** It excludes optimisers and language-model summaries by construction. Useful, and not universal: a domain whose derived values are judgements has no projector to run.
- The rule "arithmetic over records cannot establish a fact about the world" presupposes that the world is outside the model. Where the model is the system of record, a derivation over its own authoritative acts is a different question nobody here has asked.
- The explanation is prose terms; nothing structures *which* term was decisive.

## Classification

EARNED LIBRARY, high confidence, and the closest of the library concepts to CORE. Kept in the library because it is a mechanism a model needs only once it derives anything, and because semantic-core's own perspective machinery may subsume it.

## Sources

- `ecosystem-lab/src/projectors/contract.ts`; `ecosystem-lab/src/views/why.ts`
- `ecosystem-lab/AGENTS.md`: "A derived value must explain itself"; "Assurance interprets; it does not recompute"
- `ledger-lab/src/projectors/contract.ts` header
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, H-5
