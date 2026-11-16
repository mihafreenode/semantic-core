---
id: expectation-satisfaction-stored-vs-derived
title: Whether an expectation's satisfaction is a stored state or a question asked of the ledger
shape: rule
classification: UNCLEAR
confidence: medium
witnesses:
  - situation-room/external-signature
  - situation-room/signature-lifecycle
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i3-credit-note
related:
  - expectation-direction
  - projection-explains-itself
sources:
  - ecosystem-lab/src/expectations/clock.ts
  - ledger-lab/src/billing/settlement.ts
---

## Shape

Two executable answers to one question. Situation Room: the expectation carries a clock with a stored state (running, paused, satisfied, breached, superseded) and `satisfy(event)` moves it. ledger-lab: the expectation states the obligation and its moment; whether it was met is derived by a projector from what actually arrived, with an authority class attached; `hasPassed` knows about time and nothing about money.

## Meaning

The stored clock works when exactly one event settles an obligation: a signature arrives, a machine comes back, a decision is taken. An obligation settled by an accumulation forces a choice between two lies: call `satisfy` on the part payment (partial means satisfied) or let it breach unsatisfied (overdue means nothing was paid). Both render as something a person would act on.

## Witnesses

- `situation-room/external-signature`: one signature settles the waiting; the stored clock is exact.
- `situation-room/signature-lifecycle`: an overdue signature evaluated three times moves the clock to breached once and produces one concern identity; the stored state is what makes routine re-evaluation silent.
- `ledger-lab/i1-half-paid-invoice`: EUR 20000 of EUR 48000 arrives inside terms; the date passes; on day 31 the date has passed, money has arrived, and neither fact is derivable from the other. Satisfaction was removed from the expectation.
- `ledger-lab/i3-credit-note`: because satisfaction was derived, the expectation carried no amount, and a credit note found nothing on it to revise; I-1's contradiction is what made I-3 cheap.

## Observable consequence

In one corpus, `remaining()` on a paused clock returns UNAVAILABLE with the pause reason; in the other, a settlement returns six separately true statements and no status. A model that picks the stored shape and meets an accumulation will lie in one of two directions, and a mutation test can show which.

## Invariants

Common to both: an expectation names what could settle it; a WAITING names who; the due moment passing and the obligation being met are two facts. Contested: whether "met" is written or computed.

## Deliberate negative space

- ledger-lab copied no PAUSED state, no `extendDue`, no supersession: a payment date does not stop for our process.
- Situation Room did not derive satisfaction because every story there is settled by one event; the derivation would have been machinery for a case that had not arrived.

## Evidence concentration

Two corpora, one each way. The contradiction is between corpora, not within one, which is exactly what an independent replication is for.

## Known limitations

- Nobody has yet shown whether the stored clock is a degenerate case of the derived rule (one event, full satisfaction) or a genuinely different shape.
- Pausing a clock (the deadline does not run while a request is incomplete, borrowed from administrative procedure) has no derived-form equivalent yet.

## Classification

UNCLEAR, medium confidence *in the classification being unclear*: the evidence is good and it points two ways. Recorded as open question Q1. Do not extract expectation code until a third corpus, or a demonstration that one shape contains the other, settles it. What would settle it is modelling evidence, not a stakeholder.

## Sources

- `ecosystem-lab/src/expectations/clock.ts`, `expectation.ts`
- `ledger-lab/src/expectations/expectation.ts` header ("What I-1 contradicted"); `ledger-lab/src/billing/settlement.ts`
- `ledger-lab/AGENTS.md`: "The contradiction, stated once"
