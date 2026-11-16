---
id: concern-identity-vs-evidence
title: A concern's identity is stable while its evidence moves; material change keeps the keys
shape: concept
classification: EARNED_LIBRARY
confidence: high
witnesses:
  - situation-room/signature-lifecycle
  - situation-room/machine-failure
  - situation-room/snoozed-then-worse
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i2-disputed-line
related:
  - silence-is-the-product
  - several-facts-not-one-status
  - attention-facts-are-independent
sources:
  - ecosystem-lab/src/assurance/concern.ts
  - ledger-lab/src/assurance/concern.ts
---

## Shape

A concern is a condition warranting attention. Its identity is a small set of business dimensions (type, primary subject, cause, and in Situation Room what it affects) formatted as a readable key, never a hash. Its evidence snapshot is the minimal comparable values for that type. Lifecycle NEW, ONGOING, WORSENED, IMPROVED, RESOLVED moves only by evaluation against the condition; a RESOLVED concern accepts no further transition, and WORSENED or IMPROVED require a snapshot that moved. `changedKeys(before, after)` says *what* moved, in deterministic order; the boolean reduces to it.

## Meaning

An amount corrected from 84k to 82k, still over the mandate, is the same concern with different evidence, not a new one and not worth saying anything about. A part-payment moves the snapshot and leaves the key alone. The lifecycle compares a concern against its own last evaluation, which is a different question from whether the subject is better off than it once was.

## Witnesses

- `situation-room/signature-lifecycle`: one overdue signature evaluated three times produces one concern identity, three evaluations and observations only on transitions.
- `situation-room/machine-failure`: a projected lateness is ordered, so "still bad" and "worse than when you looked" became different facts; WORSENED and IMPROVED were earned here.
- `situation-room/snoozed-then-worse`: overtaking a deferral needs both a WORSENED lifecycle and material movement since the deferred-against snapshot; `changedKeys` is what says "lateByMinutes was 20, now 74".
- `ledger-lab/i1-half-paid-invoice`: `PAYMENT_OVERDUE | invoice | DUE_DATE_PASSED` is the same problem at EUR 28000 and at EUR 8000; and IMPROVED did *not* fire, because the concern was born after the payment, which exposed two meanings of "improved".
- `ledger-lab/i2-disputed-line`: two concerns coexist on one bill at one moment with different subjects, causes and ending conditions, and neither absorbs the other; the identity/evidence split carried that unchanged.

## Observable consequence

A mutation that folds the outstanding amount into the key makes every payment start a new problem, and a test kills it. Worsening a RESOLVED concern throws; until 2026-09-12 it produced WORSENED with `resolvedAt` still set, which was REOPENED through the back door, and recording IMPROVED on an identical snapshot was accepted. A briefing says "was 20 min late, now 74", never "the situation has changed".

## Invariants

- The key is readable and deterministic; a collision is diagnosable.
- Only evidence that the condition no longer holds resolves a concern; a payment arriving, a person acknowledging, a message being sent resolve nothing by themselves.
- A RESOLVED concern cannot be worsened, improved, continued or resolved again (enforced; mutation L8).
- WORSENED and IMPROVED require a moved snapshot (enforced; mutation L9).
- Resolution never un-happens the fact underneath.
- REOPENED does not exist, and is now refused rather than reachable.

## Deliberate negative space

- No hash keys, no prose keys, no timestamp keys.
- No copy of the business record in the snapshot; only what decides material change.
- No stored severity.
- No REOPENED until a scenario produces a condition that comes back after resolution; the guard's error message says so.

## Evidence concentration

Two unrelated corpora and five witness families, including under the hardest test in the second (two coexisting concerns on one subject). Acknowledgement and `arisesFrom` are single-corpus additions and are recorded under the attention pack instead.

## Known limitations

- **The shape was not unchanged between the corpora**, as the first extraction said. ledger-lab's `ConcernIdentity` has no `affects` and its key has three segments; nothing in an invoice story ties a concern to a separate commitment. The library carries the four-segment shape from Situation Room with `affects` optional.
- Where the material-change threshold lives (code, configuration, or relative to the affected expectation's margin) was never settled (open question Q6); ONGOING may therefore carry an immaterial movement.
- "A different human decision implies a different concern" is an intuition the source recorded as needing a counter-example before adoption (H-4).
- Whether concerns raised on restricted evidence respect visibility scope (H-11) is open (Q18).

## Classification

EARNED LIBRARY, high confidence for the identity/snapshot split: two corpora, five scenarios, one recorded difference. The lifecycle invariants were prose until the reconciliation of 2026-09-12 made them refusals with mutations; before that the harness could not reach them. Not CORE because a model without an attention register has no use for it, and because the concern is one half of a work/attention split whose other half (`case-vs-concern`) is unclear.

## Sources

- `ecosystem-lab/src/assurance/concern.ts`; `ledger-lab/src/assurance/concern.ts` (three-segment key, no `affects`)
- `ecosystem-lab/AGENTS.md`: "Material change keeps the keys, not the boolean"; "Acknowledgement is not resolution"
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, G "Concern identity", D-12, D-16, D-17
- `docs/adversarial-review-2026-09-12.md`, section 4.6 and probes P7a to P7c
