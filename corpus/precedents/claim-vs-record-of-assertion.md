---
id: claim-vs-record-of-assertion
title: A claim is a proposition with its own identity; the record that someone made it is a different fact
shape: distinction
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/failed-delivery
  - situation-room/machine-failure
  - ledger-lab/i2-disputed-line
related:
  - authority-bounded-by-source-domain
  - evidence-is-a-relation
sources:
  - ecosystem-lab/src/execution/claim.ts
  - ledger-lab/src/dispute/events.ts
---

## Shape

A claim: `{ about, proposition (a code, not prose), assertedBy, assertedAt, assertedVia (the event), provenance }`. The event records that the assertion was made (indisputable); the claim carries what was asserted (disputable); evidence bears on the claim. Standing is derived.

## Meaning

A driver pressing FAILED with reason CUSTOMER_CLOSED does two things: an action (the delivery is marked failed) and a claim (the customer was closed). Putting both in the event gives evidence nowhere coherent to attach: contradicting the event reads as "the customer denies the delivery failed", which is nonsense. What evidence bears on is the proposition, so the proposition needs an identity.

## Witnesses

- `situation-room/failed-delivery`: the scenario that forced the concept. Splitting into two events did not help; the customer is not contradicting the fact that the driver spoke either. What was missing was a subject, not a source.
- `situation-room/machine-failure`: "spindle problem" is a claim and "the bearing is failing" a stronger one needing different evidence; neither is the observation that the machine stopped.
- `ledger-lab/i2-disputed-line`: the customer's assertion that goods did not arrive is recorded as an attributed external statement whose truth stays open; the record holds that Kestrel asserted it and nothing more, and somebody with standing must attribute it to a billed item before it scopes anything.

## Observable consequence

`supports(customerEmail, CLAIM-1, CONTRADICTS)` is expressible; `supports(customerEmail, DeliveryFailed, CONTRADICTS)` is not what anyone means. A screen shows "Ana reported CUSTOMER_CLOSED · DISPUTED" and can never show "the customer was closed".

## Invariants

- A claim asserts something; an empty proposition is refused.
- The proposition is comparable (a code), so evidence can bear on it; prose belongs in a note.
- Standing is never stored.

## Deliberate negative space

- No new event origin for claims: the driver is HUMAN_ACTIVITY in both roles.
- No incident-truth field collapsing observation, claim and diagnosis.
- No automatic resolution of a dispute; that is a human act.

## Evidence concentration

Two corpora, but the second is a near-match rather than the same mechanism: Situation Room derives a *standing* from evidence relations; ledger-lab needs an *attribution* act to scope the assertion and has no evidence relations at all. Recorded as open question Q2.

## Known limitations

- Whether `Claim` and ledger-lab's `Assertion` are one concept is unresolved; a third witness needing both standing and attribution would settle it.
- Propositions as codes require a vocabulary per domain, which the corpus does not provide guidance for building.

## Classification

EARNED LIBRARY, medium confidence. Forced by one scenario, confirmed by a second in the same corpus, and echoed in a different mechanism in the second corpus. A new model needs it the first time somebody says something about a party they do not own and somebody else disagrees.

## Sources

- `ecosystem-lab/src/execution/claim.ts` header
- `ecosystem-lab/AGENTS.md`: "A claim is not the record of someone making it"; "Observation, claim and diagnosis are three things"
- `ledger-lab/AGENTS.md`: "asserted is not established"
