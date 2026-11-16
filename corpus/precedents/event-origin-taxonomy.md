---
id: event-origin-taxonomy
title: An event's origin is the semantic nature of the occurrence, fixed per type, in five cells
shape: concept
classification: EARNED_LIBRARY
confidence: high
witnesses:
  - situation-room/external-signature
  - situation-room/machine-failure
  - situation-room/failed-delivery
  - situation-room/route-with-one-failure
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i3-credit-note
related:
  - our-deed-is-not-their-receipt
  - authority-class-and-strength-order
  - record-time-vs-occurrence-time
sources:
  - ecosystem-lab/src/events/origin.ts
  - ecosystem-lab/src/events/envelope.ts
  - ledger-lab/src/events/events.ts
---

## Shape

A business event is a durable, attributed, semantic statement that something happened. Its type names what happened in the business, never that a row changed. Its origin is one of HUMAN_ACTIVITY, INDEPENDENT_OBSERVATION, SYSTEM_DERIVATION, SYSTEM_ACTION, EXTERNAL_REPORT, chosen by two questions: who, and did it change the world or only our knowledge. Origin is fixed on the definition; a type that seems to need two origins is two types. A human origin requires an accountable actor. The envelope carries no authority class: epistemic weight belongs to values in the payload.

## Meaning

Origin is not "which component emitted the record" (that is `provenance.source`); asking "who ran the code?" makes everything a derivation and destroys the distinction. Telemetry threshold detection computed by our code is an INDEPENDENT_OBSERVATION because the occurrence is the machine vibrating; reference extraction computed by our code is a SYSTEM_DERIVATION because it rearranges an email we already had.

## Witnesses

- `situation-room/external-signature`: `OutboundDispatched` (SYSTEM_ACTION) and `DeliveryReceiptReceived` (EXTERNAL_REPORT) describe one message and mean completely different things; the fifth cell, SYSTEM_ACTION, was the empty cell this story exposed.
- `situation-room/machine-failure`: `MachineStopped` is INDEPENDENT_OBSERVATION and `OperationCompleted` is EXTERNAL_REPORT; both may carry authoritative values, because origin classifies the occurrence and authority classifies the value.
- `situation-room/failed-delivery`: the driver is HUMAN_ACTIVITY both as actor and as claimant; the split that story needed was a subject (the claim), not a new origin.
- `situation-room/route-with-one-failure`: `RouteStarted` is an EXTERNAL_REPORT about a domain the TMS owns; `RouteRevisionPublished` is our SYSTEM_ACTION. Two origins inside one subject, and the split is the ownership boundary.
- `ledger-lab/i1-half-paid-invoice`: `InvoiceIssued` (SYSTEM_ACTION) and `PaymentReceived` (EXTERNAL_REPORT) are subtracted to answer what remains owed, and the standing of the answer depends entirely on which cell each came from.
- `ledger-lab/i3-credit-note`: `CreditNoteIssued` is HUMAN_ACTIVITY (somebody's judgement) and the envelope must name them, which places the standing of the note.

## Observable consequence

A `RecordUpdated` event type is refused. A human event without an actor is refused. A timeline renders each row with its origin, so a person can tell a device sensing from a person asserting from a third party reporting.

## Invariants

- Event types are PascalCase and semantic; a closed list of generic names is refused.
- HUMAN_ACTIVITY requires an actor.
- Only EXTERNAL_REPORT and INDEPENDENT_OBSERVATION can, by themselves, evidence an effect outside our boundary.
- `occurredAt <= capturedAt`.

## Deliberate negative space

- No `Activity` and `Observation` as separate persisted concepts; one spine with an origin discriminator, provisionally, set to be broken by adversarial stories and not yet broken.
- No authority class on the envelope.
- No agent origin: attention events stay HUMAN_ACTIVITY until a scenario forces a second type.

## Evidence concentration

Two unrelated corpora, six witness families; three of the four Situation Room witnesses are designed stories. Situation Room exercises all five cells; ledger-lab exercises three and found the taxonomy load-bearing in a domain with no machines, routes or plans. INDEPENDENT_OBSERVATION and SYSTEM_DERIVATION have one corpus of witnesses.

## Known limitations

- **Two cells are empty because of the standpoint.** A device that acts (a lab-automation robot performing a step, a warehouse robot moving a pallet, a thermostat) is a deed by something that is neither a person nor our system. A third party that changes the world and reports it (a carrier moving goods) is filed as "changed only our knowledge" because the grid assumes third parties only report. Both follow from a first-person organisation whose devices sense and whose third parties report; see "Assumptions the corpora share" in `corpus/negative-space.md`.
- **"Someone is accountable" is implemented as "the record names them".** A human act whose actor must not be recorded (a secret ballot, a whistleblower, a de-identified patient) is refused. Neither corpus has one.
- Humans occupy both columns and are not split, because nothing yet needs the distinction between a person acting and a person reporting.
- The collapse of activity and observation into one spine is still marked provisional in the source (open question Q5).
- Two predicates over the grid (`isDeed`, `introducesWorldInformation`) were removed on 2026-09-12: nothing consumed them, and a distinction carried only by a name and a test that restates the name is not a distinction that matters. The grid stays in the documentation.

## Classification

EARNED LIBRARY, high confidence. Two corpora, unchanged, and each found a sentence it could not say without the cell distinction. Not CORE because an empty model may legitimately begin without an event spine at all (a purely structural model, a form), and because two of five cells rest on one corpus.

## Sources

- `ecosystem-lab/src/events/origin.ts`, `envelope.ts`; `ecosystem-lab/tests/events/origin-taxonomy.test.ts`
- `ecosystem-lab/AGENTS.md`: "Origin describes the semantic nature of the occurrence (A-1)"; "The device observes; the system reports"
- `ledger-lab/src/events/events.ts` header
