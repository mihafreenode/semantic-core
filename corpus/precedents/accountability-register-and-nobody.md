---
id: accountability-register-and-nobody
title: Accountability is an append-only register with no default owner; an unowned subject renders as NOBODY
shape: concept
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/route-with-one-failure
  - situation-room/handed-over-not-picked-up
  - situation-room/machine-reverse-impact
  - situation-room/day-in-the-world
related:
  - expectation-direction
  - attention-facts-are-independent
sources:
  - ecosystem-lab/src/accountability/accountability.ts
---

## Shape

`{ subject, party, role (in words), since, provenance }`, append-only. `accountableFor(subject)` answers about now and may return nothing; `accountableAt(subject, moment)` answers about a moment. No hierarchy, no delegation, no escalation, no inheritance from a parent subject, no effective-dating beyond `since`, and above all no default owner.

## Meaning

"Who owes this customer an update?" and "who should have noticed this?" need an accountable insider for subjects that are not cases. The important return value is nothing: a subject with nobody accountable is a real, reportable state, and it must render as NOBODY rather than as a blank or as untroubled. Nothing may be owed by a party who does not exist.

## Witnesses

- `situation-room/route-with-one-failure`: one promise on the route has an accountable party, so a communication obligation arises; the neighbouring promise has nobody, so the situation reports it as unowned rather than as fine. The counter-case is kept deliberately.
- `situation-room/handed-over-not-picked-up`: a handover appends an entry dated at acceptance; a review of what went wrong that morning names whoever actually held it that morning.
- `situation-room/machine-reverse-impact`: a bare plan reference is named and unowned; `accountableFor` returns nothing and the sentence says NOBODY, with no Plan concept added to carry an owner.
- `situation-room/day-in-the-world`: authorization gates accountability, never the reverse; a responsible party who may not see the basis is a defect to name, not to route around.

## Observable consequence

An obligation raised against a subject with no accountable party is not raised, and *that* is the finding reported. A reassignment cannot rewrite who was accountable before it. A screen shows "NOBODY" as a word.

## Invariants

- The role is prose and must be non-empty: "somebody is responsible" without saying for what cannot be acted on or disputed.
- Append-only; `accountableAt` preserves history.
- No default owner is ever substituted.

## Deliberate negative space

- No `assignedTo` column on a concern.
- No default owner is ever substituted.
- **Stance, not library:** "no role hierarchy, no delegation path, no escalation, no inheritance" is one product's refusal. Hospitals (attending and resident), law firms (power of attorney, delegated signing authority) and any regulated organisation with a mandatory escalation path would reject it. It is recorded here as the attention pack's stance, beside `attention-facts-are-independent`, and not as something the register requires.

## Evidence concentration

One corpus, four scenarios. ledger-lab did not copy it because its first story never asks who answers for the invoice; that absence is recorded as evidence that the concept is needed only where obligations have insiders.

## Known limitations

- Whether accountability scope should be typed rather than prose is unexplored; prose was chosen because "commercial contact for ACME" and "dispatcher on shift" are both real and neither is a category.
- The pattern assumes an organisation with insiders; a model of a marketplace or a public register may have no such notion.

## Classification

EARNED LIBRARY, medium confidence, for the append-only register with no default owner and NOBODY as a reportable answer. Four scenarios, four families, one corpus, one clear negative witness. The refusal of hierarchy, delegation and escalation is OPINIONATED PACK ("attention"). A new model should adopt the register the first time a scenario asks "who owes this?" about something that is not a case, and should decide for itself whether delegation and escalation are part of its domain rather than inherit one product's refusal of them.

## Sources

- `ecosystem-lab/src/accountability/accountability.ts` header
- `ecosystem-lab/AGENTS.md`: "Nothing is owed by nobody"; "Reassignment appends; it never rewrites"; finding F-11 (closed by WP-8)
