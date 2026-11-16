---
id: authority-class-and-strength-order
title: Authority class says what a value licenses; a derivation is never stronger than its weakest input
shape: distinction
classification: CORE
confidence: medium
witnesses:
  - situation-room/machine-failure
  - situation-room/failed-delivery
  - situation-room/order-on-plan
  - situation-room/approval-outside-mandate
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i5-duplicate-payment
  - equipment-rental/late-return
related:
  - projection-explains-itself
  - provenance-source-and-method
  - received-assessment-before-produced
sources:
  - ecosystem-lab/src/kernel/authority.ts
  - ecosystem-lab/src/projectors/contract.ts (R1)
  - ledger-lab/src/kernel/kernel.ts (Authority)
---

## Shape

Six classes: AUTHORITATIVE_FACT, DERIVED_FACT, FORECAST, SIMULATION, EXTERNAL_OBSERVATION, AI_INTERPRETATION. A **partial** order over *epistemic commitment*: the established tier (an established fact and an external observation, which do not outrank each other) above DERIVED_FACT, above a conjectural tier in which FORECAST and SIMULATION are incomparable modalities, above AI_INTERPRETATION. **R1**: a value computed from other values may not claim a class that outranks any of them.

## Meaning

Three questions that look like one: how do we know (provenance), what kind of occurrence produced it (origin), and what does it license us to conclude (authority). A deterministic subtraction over a forecast is a forecast. A learned model's number is an interpretation with a decimal point unless the rule is stated and reproducible.

What has two corpora behind it is the distinction **established / derived / interpretation** and R1 in its central case: arithmetic over established inputs is DERIVED and never established. The rest of the vocabulary and the order among the conjectural classes are one corpus's.

## Witnesses

- `situation-room/machine-failure`: commitment exposure computed over a projected completion, which rests on a return-to-service somebody *expects*, is a FORECAST however deterministic the arithmetic; the capacity view paints two of four bands as forecasts for the same reason.
- `situation-room/failed-delivery`: a retry's consequence is a SIMULATION and the renderer's language follows the class; the world is proved unchanged beside it.
- `situation-room/order-on-plan`: a healthy order's exposure is a DERIVED_FACT over authoritative inputs, and says so with nothing to alarm anyone.
- `situation-room/approval-outside-mandate`: the effect of an out-of-mandate approval is a derived nil; the grant's validity is an authoritative fact about the grant.
- `ledger-lab/i1-half-paid-invoice`: R1 survived in a financial domain with no forecast anywhere in it: our invoice (fact) minus the bank's report (external observation) is a DERIVED_FACT and cannot claim more.
- `ledger-lab/i5-duplicate-payment`: R1 reached further than expected: a matching rule's derived attribution caps what the total may claim.

## Observable consequence

A projector declared DERIVED_FACT that consumes a FORECAST throws at construction. A projector declared FORECAST that consumes SIMULATION runs constructs (an ensemble forecast), and so does the reverse; until 2026-09-12 the first was refused by a total order that ranked FORECAST above SIMULATION. A screen renders "projected to finish after its commitment, assuming the return maintenance stated", never "will be late".

## Invariants

- `outranks(EXTERNAL_OBSERVATION, AUTHORITATIVE_FACT)` and the reverse are both false.
- `outranks(FORECAST, SIMULATION)` and the reverse are both false.
- `outranks(DERIVED_FACT, FORECAST)` and `outranks(DERIVED_FACT, SIMULATION)` are true; `outranks(AUTHORITATIVE_FACT, DERIVED_FACT)` is true.
- A projector may produce only DERIVED_FACT, FORECAST or SIMULATION.
- AI_INTERPRETATION is never citable as evidence.

## Deliberate negative space

- No seventh class for estimates, costs, probabilities or narratives. The Situation Room board work concluded the existing distinctions suffice: reproducible from stated inputs is derived; forward-looking is forecast; conditional on an unperformed act is simulation; opaque or learned is interpretation.
- No trustworthiness ranking. The bank is not less reliable than our billing run; it reports a domain it owns.
- No total order. "What will happen" and "what would happen if" differ in modality, not in strength; a scale that orders them refuses legitimate derivations.
- No `describesReality` predicate, since 2026-09-12: a renderer's concern for a single-corpus class, with no renderer here.

## Evidence concentration

Two unrelated corpora and six witness families. Situation Room exercises all six classes; ledger-lab exercises three (fact, external observation, derived) and copied the other three unexercised. FORECAST, SIMULATION and AI_INTERPRETATION therefore have a single corpus of witnesses, and the order among them has one corpus too. Two of the four Situation Room witnesses are designed stories.

## Known limitations

- **EXTERNAL_OBSERVATION may not belong on this axis.** Authority answers "what does this license?"; EXTERNAL_OBSERVATION answers "who supplied it?" (a party outside our boundary). No kernel predicate here distinguishes it from AUTHORITATIVE_FACT; the only code that treats them differently is ledger-lab's `Application` and `Attribution`, which refuse it to enforce the source-domain rule. The design record itself was unstable here: D-10 lists five classes including "approved decision", B.5 lists six with EXTERNAL_OBSERVATION and no approved decision. It stays because both executable corpora carry it and one consumes it; the review's reading, that it is a provenance-side fact some rules consult, is recorded in Q9 rather than acted on, because it presupposes a boundary (see "Assumptions the corpora share" in `corpus/negative-space.md`).
- **There is no class for a claim.** The source-domain rule says an assertion without standing is a claim; none of the six values names it. Situation Room uses a separate `Claim` subject with derived standing; ledger-lab uses an EXTERNAL_REPORT whose truth "stays open" in prose. Q15.
- **R1 is a policy, not a law about knowing.** Aggregation over many weak inputs can be stronger than any one of them; a bad rule over strong inputs is weaker than all of them. R1 survives as a conservative default for derivations over established facts; its extension across the conjectural tier is one corpus's stance.
- Combining two producers' confidences is unmodelled by decision.
- `equipment-rental/late-return` (2026-09-17) is a designed witness from this repository's own authors: a forty-five-minute expected delay is a FORECAST with its arithmetic beside it, and a projector claiming a DERIVED_FACT over it is refused. It shows the shape is sayable in a second domain; it is not independent evidence for FORECAST as a class, and the derived counts record it as designed.

## Classification

CORE for the three-tier distinction and for R1 over established inputs, medium confidence: two corpora, one of which exercised only that part. EARNED LIBRARY for FORECAST and SIMULATION as classes and for R1's reach into them. EXTERNAL_OBSERVATION's place on the axis is contested and recorded as open. Confidence was high before the adversarial review of 2026-09-12; the total order it defended was wrong for at least one legitimate derivation and was replaced by a partial order, which is the weaker claim. A fork should inherit the three tiers and earn everything else.

## Sources

- `ecosystem-lab/src/kernel/authority.ts`; `ecosystem-lab/src/projectors/contract.ts`
- `ecosystem-lab/docs/design/situation-room/implementation-plan.md`, "The seven distinctions are enough" and R1
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, B.5 and D-10 (the two lists disagree)
- `ledger-lab/src/kernel/kernel.ts`, section "Authority"; `ledger-lab/src/billing/application.ts`
- `docs/adversarial-review-2026-09-12.md`, section 3.3 and probes P4, P5, P18
