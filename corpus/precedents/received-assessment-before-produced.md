---
id: received-assessment-before-produced
title: A value somebody else computed arrives naming its producer, version, basis and what its confidence is a confidence of
shape: concept
classification: EARNED_LIBRARY
confidence: low
witnesses:
  - situation-room/machine-failure
  - situation-room/failed-delivery
related:
  - authority-class-and-strength-order
  - projection-explains-itself
  - option-set-is-a-question
sources:
  - ecosystem-lab/src/assessments/received.ts
---

## Shape

`ReceivedAssessment<T> = { value, authority, producer, producerVersion, basis, explanation, confidence?: { value in 0..1, of } , rule? }`. It may carry DERIVED_FACT, FORECAST, SIMULATION or AI_INTERPRETATION and never AUTHORITATIVE_FACT or EXTERNAL_OBSERVATION. DERIVED_FACT requires a stated rule and refuses a confidence. It is the sibling of a projection: we computed a projection, here, deterministically; somebody else computed this, elsewhere, by means we may not reproduce.

## Meaning

The model must know how to receive an estimator's output before anybody writes an estimator, so the first ETA or delay probability arrives into a shape that already refuses to let it become a fact. "92%" on a screen is a bare predicate with a decimal point: ninety-two percent of what, computed by what, over what history? And an assessment is not a report: a report is state a source owns and arrives as an event.

## Witnesses

- `situation-room/machine-failure`: an option's feasibility of 0.92 carries producer, version and what it is a confidence of; an estimated return to service arrives as an assessment and every forecast resting on it inherits its class under R1.
- `situation-room/failed-delivery`: a retry option's feasibility is DETERMINED (driver hours, a yes or no somebody can check) rather than estimated; the two shapes of feasibility are kept apart.

## Observable consequence

A bare percentage is inexpressible. A DERIVED_FACT assessment with a stated rule and no basis rows is valid SQL and an invalid derivation, and the regression test proving revival goes through the factory is kept on purpose.

## Invariants

- Never AUTHORITATIVE_FACT or EXTERNAL_OBSERVATION: an outside judgement establishes no fact about a domain it does not own.
- A confidence says what it is a confidence of, in 0..1.
- DERIVED_FACT plus a confidence is refused.

## Deliberate negative space

- No estimator in the model, and no arithmetic over confidences: combining two producers' numbers is a modelling question nobody has answered.
- No `RECEIVED_ASSESSMENT` participant in the evidence relation until a forecast contradicts a claim.

## Evidence concentration

One corpus, two scenarios, both in the same options-and-simulation family. No estimator exists yet, so the shape has received nothing real.

## Known limitations

- Untested against a real producer; designed from the concept board's "Feasibility 92%" as the thing to make inexpressible. No estimator has ever produced anything into this shape.
- **The refusal list is not earned.** "Never AUTHORITATIVE_FACT or EXTERNAL_OBSERVATION" depends on the line between an assessment and a report, and a certified result from an accredited laboratory tests it hard: they measured our sample; is that a report of their domain or an assessment of ours? Keep the refusals as the corpus's stance, not as a rule.
- Its relationship to `Link.confidence` (a bare 0..1 with no `of`) is unreconciled (Q20); the link was not tightened to this shape because this shape is the less evidenced of the two.

## Classification

EARNED LIBRARY, low confidence. Well-reasoned refusals with thin executable evidence. Recorded because the *ordering* it encodes (receive and qualify before produce) is a useful precedent for any model that will consume machine-learned or external estimates.

## Sources

- `ecosystem-lab/src/assessments/received.ts` header
- `ecosystem-lab/AGENTS.md`: "Receive before produce"; "A confidence must say what it is a confidence of"
- `ecosystem-lab/docs/design/situation-room/implementation-plan.md`, R2 and finding F-3, F-4
