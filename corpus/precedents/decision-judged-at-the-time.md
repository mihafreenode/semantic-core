---
id: decision-judged-at-the-time
title: A decision records who, what, when, under what authority, seeing what; validity and effect are separate sentences
shape: concept
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/approval-outside-mandate
  - situation-room/failed-delivery
  - situation-room/order-change-refused
  - equipment-rental/replacement-decided
related:
  - record-time-vs-occurrence-time
  - option-set-is-a-question
  - perspective-declares-labels-not-values
sources:
  - ecosystem-lab/src/decisions/decision.ts
  - ecosystem-lab/src/projectors/decision-effect.ts
---

## Shape

A decision is a subject: who decided (an authoritative fact about their own act), what they chose from the options they had, when, under which grant as it then stood, what they could see (a snapshot of event, observation and concern *identifiers* at the moment), and the reason they gave (their words; a claim the moment it asserts anything about the world). Decision, authority verdict and effect are three sentences, always all three. The deed follows through a seam that receives the deed it might emit and decides whether to.

## Meaning

Judging a decision against evidence that arrived afterwards is the most natural injustice an audit trail can commit. A granted approval made beyond the decider's mandate is a real historical fact: the outcome stays GRANTED, the authority verdict is REFUSED, and the effect is nil. Never rewrite the outcome to agree with the verdict, and never let a silently dropped deed pass for a refused one.

## Witnesses

- `situation-room/approval-outside-mandate`: the three sentences, and the factory that refuses to show a deed beside a refused authority.
- `situation-room/failed-delivery`: the route revision was recorded as a deed and nothing recorded the choice behind it, so a recovery concern could not close; the hole that produced the concept.
- `situation-room/order-change-refused`: a decision nobody could fault followed by a command the ERP refused; the decision stands, the deed did not land, and the result says why no change followed.

## Observable consequence

The knowledge snapshot is by reference, so a review opens the same events the decider opened. Nothing in the read surface has a path to the write seam (asserted architecturally). An out-of-mandate decision causes nothing and the result says why.

## Invariants

- `evidenceVisible` is dated at `decidedAt`; the factory refuses one dated differently.
- Grants are immutable and policy versions never removed, so authority is verified as it stood at the act.
- Decision, validity and effect are never rendered without each other.
- Nothing reaches outside without a decision id.

## Deliberate negative space

- Authority scope is case-shaped and was deliberately not broadened: where no mandate requirement can honestly be stated, the model records none, checks validity only, and renders "the grant was in force; nothing establishes that it covered this decision". A silent PERMITTED is the worst available answer.
- `Decision` and `ApprovalDecision` overlap and are not consolidated for neatness.
- An agent may take a decision under standing delegated authority only as its recorded actor; interpretation alone never changes reality.

## Evidence concentration

One corpus, three scenarios that produced the same hole from three angles, which Situation Room's own gap register called "the evidence a single instance could not supply". No second corpus.

## Known limitations

- The authority-grant machinery around decisions is application-shaped (case classifications, mandate amounts) and is recorded as domain material, not extracted.
- Whether approval is a specialisation of decision at the persisted level is open (Q7).
- `equipment-rental/replacement-decided` (2026-09-17) is a designed witness from this repository's own authors: a replacement decision records who, what, from which options, seeing which event identifiers, and the reason given, and the sibling story without it shows a screen's decision labels missing rather than inferred from the changed reservation. It carries no authority verdict and no effect seam, so it witnesses the record of the decision and not the three-sentence rule.

## Classification

EARNED LIBRARY, medium confidence. Strong internal evidence (three scenarios, discovered through a perspective rather than designed), one corpus. A new model should adopt it the first time a scenario needs to review a choice fairly after the fact.

## Sources

- `ecosystem-lab/src/decisions/decision.ts` header; `ecosystem-lab/src/decisions/command.ts`
- `ecosystem-lab/AGENTS.md`: "A decision is judged against what was visible when it was taken"; "Decision, authority and effect are three sentences"; finding F-1
- Atlas gap `UX0-G1` (closed by WP-2), `ecosystem-lab/src/atlas/pages/gaps.ts`
