---
id: several-facts-not-one-status
title: A summary of independent facts is derived at read time and never stored; a status word that is itself an authoritative act is a fact
shape: pattern
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/route-with-one-failure
  - situation-room/order-on-plan
  - situation-room/machine-failure
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i3-credit-note
related:
  - concern-identity-vs-evidence
  - projection-explains-itself
sources:
  - ecosystem-lab/AGENTS.md (A route has no status; Relevance is commitment exposure)
  - ledger-lab/AGENTS.md (Standing rules: No overall status)
---

## Shape

Where a system would store one word that *summarises* several independent facts (`AT_RISK`, `DELAYED`, `PARTIALLY_PAID`, `High`), the model carries the facts the word would summarise, each separately true, each separately checkable, each with its own authority class, and lets a perspective compose a sentence at read time. The stored word is refused because it is a derived value stored as data, which is `projection-explains-itself` in reverse.

A status word that is *not* a summary, because it is the primary fact an owner of the lifecycle asserts (a case is CLOSED, a route is IN_PROGRESS, a rule GOVERNS), is a fact and is stored as one. Both corpora do so.

## Meaning

A summarising status has to choose which of two facts is *the* fact about a thing. "EUR 20000 arrived" and "the date was missed" are both true of one invoice, and neither is the invoice's status. "A stop failed" is a fact that stays in the record for good; "the concern resolved" is a lifecycle; "Delayed (resolved)" is two facts that a chip would compress into a lie.

The first extraction titled this "never one status word" and classified it CORE. That was one product's refusal to be a system of record for anybody else's object, generalised. Where a model *is* the system of record (a court's procedural status, a quality release on a lot, an admission status, an editorial status, an enrolment status) the status is an authoritative act by the owner, and modelling it as "several facts" would be the bare-predicate error in reverse: inventing facts behind a decision that is itself the fact.

## Witnesses

- `situation-room/route-with-one-failure`: a route has PLANNED, IN_PROGRESS, COMPLETED (an owned lifecycle, stored) and nothing a failed stop could be rounded into; the situation carries resolved concerns as a separate field because "(resolved)" is unsayable without it.
- `situation-room/order-on-plan`: there is no `AT_RISK` on an order; exposure is a projection with a sentence, and a healthy order renders as one row and no prose.
- `situation-room/machine-failure`: a lateness field on a machine incident would make the shop floor the author of a commercial claim; the machine situation has no projected completion, margin or commitment.
- `ledger-lab/i1-half-paid-invoice`: invoiced, received, outstanding, due passed, settled, breached are six statements; `settled`, `duePassed` and `breached` are three questions, and collapsing any two produces a sentence somebody would act on.
- `ledger-lab/i3-credit-note`: a bill that is EUR 60000 as issued, EUR 56000 collectible and EUR 0 outstanding has no true answer to "is this invoice adjusted?"; gross and net are both carried and never summarised.

## Observable consequence

A mutation that reads breach off the clock alone, or off the money alone, is killed by a test. A renderer cannot compose a fact and a lifecycle into one chip because no field holds the composite. Relevance ordering falls out of time-to-breach with the projector's sentence beside it.

## Invariants

- No stored severity, priority, urgency or overall status that summarises independent facts.
- A derived summary of "the ways X can move" is refused, because it stops being true when a story adds a way (ledger-lab deleted `reducedBy` for exactly this).
- Every composed sentence names the facts it was composed from.

## Deliberate negative space

- No High/Medium/Low bands stored as data; the board's bands are a rendering of an exposure sentence.
- No `PARTIALLY_PAID`, no per-item status, no `Delayed`.
- **Not** "no status word at all". Situation Room stores `CASE_STATES`, `ROUTE_STATES`, `MACHINE_STATES` and `CONCERN_LIFECYCLES`; ledger-lab stores `TERMS_VERDICTS` and `CONCERN_LIFECYCLES`. What both refuse is a derived summary stored as data.

## Evidence concentration

Two unrelated corpora, five witness families; the refusal of stored summaries was reached independently in each and stated as a standing rule in both. It is the most consistently applied modelling habit across all 23 scenarios. Neither corpus is the system of record for the objects it summarises, which is exactly the case the pattern has not been tested against.

## Known limitations

- It costs consumers effort: every screen has to compose, and the ordering rule (exposure, time-to-breach) is itself an opinion that a different product might not share.
- No scenario has a stored status that behaves legitimately as the primary fact of a domain the model owns beyond its own lifecycles (a regulatory category assigned by an authority, a QC release). That is the challenge case, and the first extraction named it and classified CORE anyway.

## Classification

EARNED LIBRARY, medium confidence. Folded toward `projection-explains-itself`: a summary of independent facts is derived and never stored. The stronger form, "no status word at all", is the system-of-record refusal of one product and is recorded in the skill's `precedent-epistemology.md` as a stance. Downgraded from CORE by the reconciliation of 2026-09-12 on a concrete counterexample: both corpora store the status words of lifecycles they own.

## Sources

- `ecosystem-lab/AGENTS.md`: "A route has no status", "Relevance is commitment exposure, never a score", "Execution truth carries no planning consequence"
- `ecosystem-lab/src/cases/case.ts` (`CASE_STATES`), `src/execution/route.ts` (`ROUTE_STATES`), `src/execution/machine.ts` (`MACHINE_STATES`)
- `ledger-lab/AGENTS.md`: "Standing rules: No overall status", "Gross and net are both carried"; `ledger-lab/src/terms/terms.ts` (`TERMS_VERDICTS`)
- `docs/adversarial-review-2026-09-12.md`, section 3.6
