---
id: attention-facts-are-independent
title: Seen, acknowledged, deferred, transferred, accepted, acted upon and resolved are seven facts from seven acts
shape: pattern
classification: OPINIONATED_PACK
confidence: medium
witnesses:
  - situation-room/snoozed-then-worse
  - situation-room/handed-over-not-picked-up
  - situation-room/day-in-the-world
  - situation-room/signature-lifecycle
related:
  - concern-identity-vs-evidence
  - accountability-register-and-nobody
  - omission-may-not-close-over
sources:
  - ecosystem-lab/AGENTS.md (The attention register)
  - ecosystem-lab/src/attention/deferral.ts
  - ecosystem-lab/src/attention/transfer.ts
---

## Shape

An attention register of per-party acts beside the concerns, never on them. A read position (an opportunity to know, forward-only). An acknowledgement (an attention fact that resolves nothing). A deferral ("not until later, unless it materially changes"), keyed on the concern, recording the evidence snapshot it was deferred against, with standing HOLDING, ELAPSED or OVERTAKEN computed when somebody looks. A responsibility transfer, offered and then accepted, with the register moving only on acceptance. None is derived from, ordered by, or implied by another. Nothing is scheduled.

## Meaning

Any two of these collapsing produces a tidier screen that says something false. A concern can be resolved having never been seen. A deferral suppresses repetition, not material worsening: without the snapshot basis it would be unconditional silence with the clock as its only exit; without the lifecycle conjunct every correction would break every deferral. Responsibility you can hand away by clicking is not responsibility, so the transferor answers until acceptance and the unattended interval stays visible.

## Witnesses

- `situation-room/snoozed-then-worse`: Maja defers a concern until after the run; it worsens first; her briefing shows the deferral, its reason and its time *before* what moved, so the sentence does not blame her for the second thing. Marko's screen is untouched throughout.
- `situation-room/handed-over-not-picked-up`: a transfer offered at 10:35 and accepted at 14:02; the register entry is dated at acceptance, and three and a half hours in which nobody who knew was watching stay visible.
- `situation-room/day-in-the-world`: a resolved concern appears once for a viewer who was away and stops once their read position passes it; a briefing has three buckets (must see, deferred, omitted) and a deferred item still counts as must-see.
- `situation-room/signature-lifecycle`: acknowledgement touches the attention facts and not the lifecycle; only evidence that the condition no longer holds resolves it.

## Observable consequence

A `snoozedUntil` column on a concern is impossible; a deferral is one person's. A briefing count that fell when somebody clicked snooze would say the duty had gone, so it does not fall. Rebuilding the register from the ledger alone through the factories is checked, not asserted.

## Invariants

- Responsibility transfers on acceptance, not on offer; transfer history is append-only.
- Deferral requires an explicit evidence basis and is repeatable.
- Overtaking requires both a WORSENED lifecycle and material movement since the deferred-against basis.
- Deferral is per party and about the deferrer's own attention; no `onBehalfOf`.
- Nothing in the register is scheduled: no queue, reminder, wake-up, escalation, or automatic substitute.

## Deliberate negative space

- No `DECLINED` transfer state: the model already says the operative thing, that the transferor is still accountable.
- No agent that defers, transfers or accepts; an agent is not reminded of anything.
- No mode flag making a transfer immediate.
- Attention events are HUMAN_ACTIVITY and not generalised to agent origins.

## Evidence concentration

One corpus, four scenarios, one product worldview about human attention in an operations room. ledger-lab has nobody looking at anything and deliberately copied none of it.

## Known limitations

- The whole register rests on one corpus and one UX target (the Situation Room concept board). A product that wants reminders or escalation has rejected this pack's central refusal, and nothing here says how it would be adapted.
- Whether awareness-item-keyed deferrals are ever needed (items resting on no concern) is unforced.

## Classification

OPINIONATED PACK ("attention"), medium confidence. Coherent, well-witnessed within its worldview, and clearly non-universal: it encodes a stance about human attention, silence and accountability that another product could reasonably reject. It must not be flattened into the library because several of its distinctions are useful.

## Sources

- `ecosystem-lab/AGENTS.md`: "The attention register: five facts, and none of them is a status"; eight Wave-3 settlements
- `ecosystem-lab/src/attention/deferral.ts`, `transfer.ts`, `ledger.ts`; `ecosystem-lab/tests/attention/*`
