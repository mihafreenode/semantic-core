---
id: record-time-vs-occurrence-time
title: When it happened, when we learned it and when it took effect are different times; reconstructing knowledge filters on record time
shape: rule
classification: CORE
confidence: high
witnesses:
  - situation-room/failed-delivery
  - situation-room/supplier-eta-corrected
  - situation-room/approval-outside-mandate
  - ledger-lab/i3-credit-note
  - ledger-lab/i7-changed-terms
related:
  - provenance-source-and-method
  - decision-judged-at-the-time
  - corrections-never-overwrite
  - identity-across-vendor-migration
sources:
  - ecosystem-lab/src/views/known-at.ts
  - ecosystem-lab/src/events/envelope.ts (D-22)
  - ledger-lab/src/world/credit-note.ts
  - ledger-lab/src/terms/terms.ts
  - ledger-lab/src/terms/due.ts
---

## Shape

Every recorded occurrence carries `occurredAt` (in the world) and, through its provenance, `capturedAt` (when we learned it). Nothing may be recorded before it happened. A rule that governs obligations carries a third time, `effectiveFrom` (when it starts governing), which coincides with its record time only in the special case of a purely forward rule.

Three readings of the past, and each filters on a different time:

| reading | question | filters on |
| --- | --- | --- |
| world | what happened between 1 May and 15 May? | occurrence time |
| knowledge | what did we know on 15 May? what did Ana see at 14:52? | record time |
| effect | which rule governed this invoice on 31 March, and which governs it now? | effective time, gated by record time |

## Meaning

A late report about an early event was not known early. Historical analysis, decision review and simulation baselines must not use knowledge that had not arrived at the moment analysed, or the review commits the most natural injustice an audit trail can: judging someone against evidence they never had. That is the knowledge reading, and it is the one both corpora enforce as a refusal.

The world reading is the one science and casework ask most ("was the contract in force on that date"). The effect reading is the one I-7 forced: on 31 March the February invoice read as overdue; on 15 April, holding an amendment recorded 2 April and effective from 20 March, it reads as not yet due; both readings are correct and neither rewrites the other. The first extraction stated the knowledge reading as the only legitimate question about the past. It is one of three.

## Witnesses

- `situation-room/failed-delivery`: a customer's contradiction recorded at 14:53 is excluded from "what was known at 14:52"; the decision is judged against the snapshot of identifiers visible when it was taken.
- `situation-room/supplier-eta-corrected`: the withdrawn ETA stays readable for every moment before the correction, so the expedited shipping authorised on its strength remains defensible.
- `situation-room/approval-outside-mandate`: authority is verified against the grant as it stood at the act, never against today's.
- `ledger-lab/i3-credit-note`: reading the world at 1 May with a 15 May credit note in the module still returns EUR 60000 and no credit. Proved by replay rather than described.
- `ledger-lab/i7-changed-terms`: three temporal dimensions (recorded, effective, scope) that no two of which may be collapsed; `told` (what was established when the obligation arose, never revised) and `nowDue` (what every rule now known to apply makes it) are the same computation asked at two reading moments; a rule recorded 2 April may not be applied by a reading dated 31 March, and a rule outranked for one invoice is neither retired nor wrong.

## Observable consequence

A `known-at` query at an earlier moment returns fewer events and lists the ones not yet known. A scenario that replays to a moment produces a different picture than the final one. An event whose record predates its occurrence is refused at construction. In I-7, `judgeTerms` returns every rule held at the reading moment with a verdict (GOVERNS, OUTRANKED, NOT_YET_EFFECTIVE, OUT_OF_SCOPE) and the moved-line sentence names the rule's record time to keep the earlier assessment honest.

## Invariants

- `occurredAt <= capturedAt` for every event.
- Reconstructing knowledge filters on `capturedAt`.
- A correction or amendment is a new record; the original keeps its capture time and keeps being returned for earlier moments.
- A rule's effective time is gated by its record time: no reading may apply a rule it could not yet know.

## Deliberate negative space

- No five timestamps on every row. The minimum is occurrence and record time on the event spine; effective time arrives on rules that govern obligations, and I-7 needed no `effectiveUntil` because "outranked is not retired".
- No rewriting of historical provenance when a source system is replaced: a 2026 record says SAP in 2030.
- No bitemporal query layer and no `asOf` API in I-7: the world's own `now` gates what is knowable, and `effectiveFrom` is compared against it. One gate and one comparison.

## Evidence concentration

Two unrelated corpora and five witness families. In Situation Room the knowledge reading is enforced on the envelope and consumed by decisions, simulations and the perspective time-travel machinery; in ledger-lab it is proved by replaying an invoice world to an earlier date, and I-7 adds the effect reading. Both corpora make `occurredAt <= capturedAt` a factory refusal, not a convention. The effect reading has one corpus and one family.

## Known limitations

- **One clock.** The refusal assumes occurrence and capture are stamped by clocks that agree. A bank stamp one second after our capture clock is refused; the honest fix, recording both stamps as the two sources gave them, is what the factory forbids. Both corpora had one clock. Q17.
- **Exact occurrence only.** `occurredAt` is a required exact instant. Symptom onset "sometime in March", an archaeological date, a legal "on or about": occurrence known only as a range or not at all has no witness and no representation. Q17.
- Situation Room found that only fixtures written to replay can rebuild a full Situation at a moment; others can filter their ledgers but not reconstruct derived state (gap `UX1-G7`, narrowed, not closed).
- Retention and reproducibility conflict: an observation citing a since-purged raw source cannot be fully reproduced. Provenance says so honestly; whether cited evidence should be pinned is unresolved.

## Classification

CORE, high confidence, for the distinction between the times and for the refusal that nothing is recorded before it happened; it is a statement about knowing, and it did identical work in a logistics dispute, a credit-note replay and a terms amendment. The rule as first extracted ("the past is read on record time") was one product's audit question generalised into the only question, and is decomposed above into three readings, of which the third has one corpus.

## Sources

- `ecosystem-lab/src/views/known-at.ts`; `ecosystem-lab/src/events/envelope.ts`
- `ecosystem-lab/AGENTS.md`: "'What was known then' filters on record time"
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, D-22, H-8, H-9
- `ledger-lab/AGENTS.md`, I-3 finding 15; "Rules over time: I-7's rules", findings 23 to 27
- `ledger-lab/src/terms/terms.ts`, `src/terms/due.ts`, `src/world/changed-terms.ts`
