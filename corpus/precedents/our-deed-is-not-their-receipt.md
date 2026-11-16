---
id: our-deed-is-not-their-receipt
title: Our own deed is evidence that we did it, never by itself that it landed; what we owe is to tell them, not for them to know
shape: rule
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/external-signature
  - situation-room/signature-lifecycle
  - situation-room/day-in-the-world
  - situation-room/order-change-refused
related:
  - event-origin-taxonomy
  - authority-bounded-by-source-domain
  - expectation-direction
sources:
  - ecosystem-lab/src/interactions/dispatch.ts
  - ecosystem-lab/src/interactions/communication-obligation.ts
  - ecosystem-lab/src/integration/command.ts
---

## Shape

Every outbound path carries a response ladder (dispatched, delivered, opened, acknowledged, approved, submitted, signed, qualified signature) and only an EXTERNAL_REPORT or INDEPENDENT_OBSERVATION can raise it above DISPATCHED. A communication obligation is discharged at DISPATCHED, our own deed. An outbound command carries no field for the resulting state; acceptance is agreement to act, and what the far system's record then holds arrives separately as its own report. There is no rung named `informed` or `read`.

## Meaning

`OutboundDispatched` does not mean delivered; `SignatureRequested` does not mean received, opened or signed; "we requested it" is never "they changed it". The round trip is decision, requested action, acknowledgement or refusal, later observed source truth, and no step may be collapsed into another. `OPENED` means a transport reported an open and is not a person having read anything.

## Witnesses

- `situation-room/external-signature`: a signature request is dispatched; the provider's report of the signature is an EXTERNAL_REPORT; the signed artefact names the rendering it succeeds, and `traceable: false` is a real outcome.
- `situation-room/signature-lifecycle`: three status checks of the same request are three external reports; the ladder does not move on our reminders.
- `situation-room/day-in-the-world`: "no customer communication sent yet" is a certain negative (a DERIVED_FACT over our own complete outbound record); the obligation it sits beside is discharged when we send, and whether the customer knows is a question the model declines to answer.
- `situation-room/order-change-refused`: a decision followed by an ERP refusal; the command's acknowledgement is not the ERP's record, and the scenario exists only because a connector can request a change and be refused.

## Observable consequence

An attempt to mark a message delivered from our own send event is refused by the ladder. A commitment's communications row shows how far the message actually got and whether arrival was evidenced. A command result has no place to put "the order now says Friday".

## Invariants

- Only EXTERNAL_REPORT and INDEPENDENT_OBSERVATION can evidence an external effect.
- Communication obligations discharge at DISPATCHED.
- `OutboundCommand` has no resulting-state field, not even optional.
- Nothing reaches outside without a decision id.

## Deliberate negative space

- No `informed` or `read` rung; never infer knowledge from a send.
- No collapsing of acknowledgement into effect.
- No canonical ERP/CRM/MES/TMS schema: promote meaning, not fields, and only when a cross-system story becomes dishonest without it.

## Evidence concentration

One corpus, four scenarios, all crossing an organisational boundary outward. ledger-lab sends nothing and has no witness; its "silence is not an answer in either direction" is the same instinct pointed inward.

## Known limitations

- **"Never" is "never by itself".** Service of process by post is deemed served after a statutory period; constructive notice makes a filing "known" to parties who never read it. In those domains our deed legally *constitutes* their receipt, by conferred effect. The rule survives as "a deed does not by itself evidence its landing"; the conferring rule would be a domain rule on top of it, and no corpus has one.
- **The rule presupposes a first person.** "Our deed", "their receipt" and "outside our boundary" need an organisation with a boundary; see "Assumptions the corpora share" in `corpus/negative-space.md`.
- The response ladder's rungs are Situation Room's and encode a signing-and-notification worldview; the rule is general within its presupposition, the ladder is not.
- Business-process-declared required strength ("this process needs a qualified signature") exists in the design and thinly in code.

## Classification

EARNED LIBRARY for the rule, medium confidence; the ladder itself is OPINIONATED PACK ("outbound interaction"). One corpus, four scenarios, four families, two of them designed. The rule follows directly from the origin taxonomy's `canEvidenceExternalEffect`, whose consumer (the ladder) lives in Situation Room and not in this repository, and is stated separately because it is the one most often broken by well-meaning tidiness.

## Sources

- `ecosystem-lab/AGENTS.md`: "A rule that binds every outbound path"; "What we owe a customer is to tell them, never for them to know"; "We requested it is never they changed it"
- `ecosystem-lab/src/interactions/dispatch.ts`, `communication-obligation.ts`; `ecosystem-lab/src/integration/command.ts`
