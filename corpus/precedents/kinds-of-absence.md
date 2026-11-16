---
id: kinds-of-absence
title: Not every absence is the same absence, and none of them is null; the kinds are a library vocabulary, not a fixed taxonomy
shape: distinction
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/failed-delivery-after-purge
  - situation-room/agent-cannot-finish
  - situation-room/external-signature
  - situation-room/machine-failure
related:
  - silence-is-the-product
  - capability-required-vs-enhances
  - perspective-declares-labels-not-values
sources:
  - ecosystem-lab/src/kernel/absence.ts
  - ecosystem-lab/AGENTS.md (Partial integration is a first-class condition)
---

## Shape

`Knowledge<T>` is either KNOWN with a value or an absence of a named kind. The library carries four kinds, all facts about the world or about our record of it: MISSING (should exist, does not), UNAVAILABLE (exists, could not be obtained), PURGED (existed, deliberately disposed of under a named policy), NOT_YET_RECEIVED (expected, waiting, optionally from whom). There is no default and no `orElse`.

A fifth kind, INACCESSIBLE ("exists, this viewer may not see it"), was carried until 2026-09-12 and is not here: it is a fact about a *viewer*, and the value carried no viewer.

## Meaning

Blank is the most common way an operational system lies. A dash renders "we are waiting for the signature" and "the telemetry was purged in October" identically, and the two call for completely different next actions.

The distinction that has library standing is that absences differ and a representation must be able to say how. The **particular kinds** are the ones Situation Room's stories branched on; another domain will branch on others (not supported, not applicable; in science, unmeasured, which is not "something is wrong"). The vocabulary is a starting set, not a taxonomy.

## Witnesses

- `situation-room/failed-delivery-after-purge`: raw telemetry reads PURGED under retention on 8 October while the derived observation is retained; a viewer sees the policy, not a blank.
- `situation-room/agent-cannot-finish`: "no connector here can answer" and "the connector is down right now" look identical to a caller who gets nothing back and mean opposite things (buy an integration versus try after lunch).
- `situation-room/external-signature`: the signature is NOT_YET_RECEIVED from a named signer, which is a different situation from a signature being MISSING.
- `situation-room/machine-failure`: a machine down with nobody saying when it returns reports the expected return as NOT_YET_RECEIVED naming who owes it, and produces no projection at all rather than a default.

## Observable consequence

A purge test shows `purged`, not `unknown`. A paused clock's remaining time is UNAVAILABLE with the pause reason, not a number that is quietly wrong. A consumer that needs a value fails loudly rather than defaulting.

## Invariants

- No absence is represented as `null` or `undefined`.
- `requireKnown` throws; there is no default that re-collapses the kinds.
- Each kind carries the detail that makes it actionable (policy and time for PURGED, expected source for NOT_YET_RECEIVED).
- No kind at rest is relative to a viewer.

## Deliberate negative space

- **INACCESSIBLE as a property of a value.** Stored at rest it is wrong for every reader who may see the value; computed at read time for a declared viewer it is the WITHHELD availability of `perspective-declares-labels-not-values`, already classified MACHINERY. The reviewer who is allowed to know restricted evidence exists without reading it is served by the resolver, not by the value. The question underneath, whether concerns raised on restricted evidence respect visibility scope (Situation Room's H-11), is open question Q18.
- `not supported` (this source cannot answer the question at all) and `not applicable` (the question does not apply to this subject) are named in Situation Room's integration notes and represented nowhere, because no scenario has branched on them.
- No normative gloss in the code. MISSING no longer says "something is wrong" and UNAVAILABLE no longer says "try again later": the first is a rule's judgement, the second an integration posture.
- No `orDefault`.

## Evidence concentration

One corpus, four scenarios, four witness families (three of the four witnesses are designed stories). ledger-lab noticed two materially different kinds of not-knowing in its disputed-line story (nothing here could report a delivery at all, versus somebody with standing could decide and has not) and carried them as prose because nothing branched on the difference. That is a near-witness recorded honestly as not one.

## Known limitations

- The taxonomy may be a property of the *question* rather than of the value: "unavailable" for a read is different from "unavailable" for a command. Unexplored.
- Four may be the wrong number in either direction; see `corpus/open-questions.md`, Q8.
- Situation Room keeps INACCESSIBLE in its own `absence.ts`. This library and the source corpus now differ here, deliberately, and the difference is recorded.

## Classification

EARNED LIBRARY, medium confidence. Strong within one corpus, deliberately unadopted in the other, and decomposed by the reconciliation of 2026-09-12 on a concrete counterexample (a viewer-relative kind with no viewer). A new model should introduce the distinction the first time a scenario needs to tell two kinds of "we do not have this" apart, and should name its own kinds rather than adopt these four.

## Sources

- `ecosystem-lab/src/kernel/absence.ts`; `ecosystem-lab/tests/kernel/absence.test.ts`
- `ecosystem-lab/AGENTS.md`, table under "Partial integration is a first-class condition"
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, D-18, D-19, H-11
- `ledger-lab/AGENTS.md`, I-2 finding 14
- `docs/adversarial-review-2026-09-12.md`, section 4.2 and probe P8
