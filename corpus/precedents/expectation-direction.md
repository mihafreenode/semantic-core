---
id: expectation-direction
title: A deadline is ours to meet; a waiting is somebody else's act we await; nothing is owed by nobody
shape: concept
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/external-signature
  - situation-room/machine-failure
  - situation-room/day-in-the-world
  - situation-room/approval-outside-mandate
  - ledger-lab/i1-half-paid-invoice
related:
  - expectation-satisfaction-stored-vs-derived
  - accountability-register-and-nobody
  - concern-identity-vs-evidence
sources:
  - ecosystem-lab/src/expectations/expectation.ts
  - ledger-lab/src/expectations/expectation.ts
---

## Shape

An expectation is what should be true: a subject, a kind, an authority for how binding it is (contractual, SLA, internal target, workflow policy, published plan), a due moment, what would settle it (a set of event types, bound to the subject), and who is expected to act. The kind carries direction: a DEADLINE is ours to meet; a WAITING is somebody else's act we await and must name that party and a moment, or it is inactivity with a date on it. Situation Room adds APPROVAL and DECISION kinds; ledger-lab does not need them.

## Meaning

"Somebody owes information" is not a new concept each time it appears. A decision somebody owes, a return time maintenance owes us, an update we owe a customer and a payment a customer owes us are four wrappers over one mechanism, and the direction is carried by the kind. Do not add a fourth concept for a fourth audience, and do not point an existing one the wrong way.

## Witnesses

- `situation-room/external-signature`: a WAITING on an external signer with a due moment; the case's current responsibility is derived from it.
- `situation-room/machine-failure`: an expected return to service is a WAITING maintenance owes inward, satisfied by `MachineAvailable`; a missed return worsens the promise and invents no second failure.
- `situation-room/day-in-the-world`: a communication obligation is a DEADLINE we owe outward, discharged at dispatch (our own deed).
- `situation-room/approval-outside-mandate`: an APPROVAL names who decides; a rejection discharges the obligation to decide and advances nothing.
- `ledger-lab/i1-half-paid-invoice`: the customer is to pay by 31 March: a WAITING. The direction rule transferred straight from "maintenance owes us a return time" to "a customer owes us money" without adjustment, which ledger-lab calls the strongest evidence in the experiment that the concept is general.

## Observable consequence

A WAITING that names nobody is refused. An expectation that nothing could settle is refused. A contract date does not pause for our process, while an internal target may. Two approvals on one case are two subjects, or one event settles both.

## Invariants

- WAITING requires a responsible party and a due moment.
- Satisfaction binds on subject identity: `ApprovalGranted(APPROVAL-17)` does not satisfy `APPROVAL-42`.
- CONTRACTUAL expectations cannot be paused; a counterparty may *amend* them, which is a new attributed fact, not our arithmetic.
- An amendment supersedes; it never overwrites, so "what was believed to apply when the plan was published" stays answerable.

## Deliberate negative space

- No generic obligation engine; one shared shape, typed kinds.
- No `Commitment` faked with a CONTRACTUAL deadline: a promise to an external party has a consequence a deadline does not.
- No default responsible party.

## Evidence concentration

Two unrelated corpora for the direction rule and the responsible-party requirement. The clock lifecycle (paused, extended, superseded) and the APPROVAL/DECISION kinds are one corpus.

## Known limitations

- **Direction presupposes a first-person organisation.** DEADLINE ("ours to meet") and WAITING ("somebody else's act we await") build a boundary into the kind. A court recording "A shall pay B by the 30th", a public registry, a trial protocol ("the site shall report adverse events within 24 hours") have no "ours". Direction is a relation between the obligation and a declared perspective party; both corpora had one such party and put it in the kind. See "Assumptions the corpora share" in `corpus/negative-space.md`.
- **"Nothing is owed by nobody" has unmet cases.** An obligation on a role not yet filled (the on-call surgeon), on a class rather than an instance (every invoice in scope, which is what I-7 does with payment terms), or held jointly or severally (one `responsibleParty`). Neither corpus has any of these.
- Situation Room stores a clock state and satisfies on one event; ledger-lab derives satisfaction. The disagreement is real and is recorded as its own precedent and as open question Q1. That is why no expectation code is extracted into `src/`.
- `EXPECTATION_AUTHORITIES` is Situation Room's list; ledger-lab used two of five.

## Classification

EARNED LIBRARY, medium confidence: the direction rule and the responsible-party rule transferred to a second *first-person* domain, which is what two corpora can show and all they can show. Confidence was high before the adversarial review of 2026-09-12 and is medium because the rule's presupposition is now recorded and unwitnessed outside it. Not CORE because the mechanism that settles an expectation is contested between the corpora, because a model without obligations does not need it, and because a model without a first person cannot say it.

## Sources

- `ecosystem-lab/src/expectations/expectation.ts`; `ecosystem-lab/AGENTS.md`: "'Somebody owes information' is an Expectation, not a new concept" (DD-1)
- `ledger-lab/src/expectations/expectation.ts` header; `ledger-lab/AGENTS.md`, I-1 findings 1 and 2
