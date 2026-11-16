---
id: identity-across-vendor-migration
title: A binding records what a source called a subject and when; there is no current binding during a cutover; the validity-window shape reads at two moments
shape: concept
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/erp-replaced
  - ledger-lab/i7-changed-terms
related:
  - subject-reference
  - record-time-vs-occurrence-time
  - placement-requires-standing
sources:
  - ecosystem-lab/src/identity/binding.ts
  - ledger-lab/src/terms/due.ts
---

## Shape

`ExternalBinding = { subject, system (a role), connector (whose label carries the product name), externalType (the source's word), externalId, validFrom, validTo?, provenance }`. Stored, not resolved. `bindingsAt(subject, moment)` returns a list. One external identity means one thing at a time (overlapping reuse refused; sequential reuse allowed). A binding refers; it never copies state.

The reusable part is the **validity-window shape read at a moment**: `identityTrace(bindings, subject, then, now)` asks the same question at two reading moments. ledger-lab I-7 arrived at exactly that shape for payment terms, from an unrelated question, and gave it a second dimension: `told` and `nowDue` are one computation asked at the issue moment and at now, gated by what was knowable at each.

## Meaning

A reviewer in 2027 asks about a 2026 record: this subject was represented in SAP as sales order 00001842 then; today the same business subject is represented in Dynamics under another identity. Two halves, two moments, one stable semantic subject. The old system may be switched off, so a binding that had to be looked up live would be unanswerable exactly when it matters.

## Witnesses

- `situation-room/erp-replaced`: bindings, no situations, fully readable; two bindings hold at once during the cutover and the sentence says neither is the one true link.
- `ledger-lab/i7-changed-terms`: finding 29, "`ExternalBinding`'s shape transferred, and gained a dimension". A rule's validity is `effectiveFrom` plus a scope window; which rule governs an invoice is read at two moments (when the obligation arose, and now), and a later-effective rule outranks without retiring the earlier one, so there is no `effectiveUntil`, as there is no `currentBinding`.

## Observable consequence

`bindingsAt` during the cutover returns two entries. The subject's events, concerns and commitments are unchanged by the migration. A binding with a status or a `lastSyncedAt` cannot be constructed. In I-7, `dueStanding` returns `told` and `nowDue` with the rule behind each and a `moved` flag that is neither an error nor a correction.

## Invariants

- A subject may be represented in several systems at once; one representation may not be two subjects at once.
- No `currentBinding`; no `effectiveUntil`.
- A binding earns a subject nothing: no situation, no screen, no obligation to be openable.
- A reading at a moment uses only what was knowable at that moment.

## Deliberate negative space

- No vendor enum; the product name is a label.
- No live resolution and no "external identity resolution" capability: translating a semantic subject into whatever a source calls it is the connector's business.
- No snapshot of the external object's state.
- No `TermsAmendment` type in I-7: an amendment is a new rule with a later `effectiveFrom`, exactly as Situation Room has no "binding amendment".

## Evidence concentration

Two corpora, two witness families, one scenario each. The first extraction recorded one witness and low confidence because the extraction record wrongly described I-7 as untested; the adversarial review of 2026-09-12 corrected that. The second corpus witnesses the validity-window-at-two-moments shape, not external bindings as such: ledger-lab has no connector and no migration.

## Known limitations

- **The label is load-bearing.** The vendor name, which the reviewer's whole question is about, sits in the connector's label, a field `subject-reference` documents as presentation and never identity. A semantically necessary fact is stored in a field documented as decoration.
- Reuse the model never learns about is undetectable; recorded rather than closed with global identity machinery.
- Which system is the record of the day during a cutover is a business decision the model declines to make; a consumer that needs one has no hook.

## Classification

EARNED LIBRARY, medium confidence: two corpora where the second exercises the shape (a validity window read at two moments, no retirement of the outranked) and not the concept (bindings to external systems). The underlying rule (system is a role) is CORE and recorded under `subject-reference`. A new model needs this the first time a source system is replaced, two systems hold one thing, or a rule that governs obligations changes under them.

## Sources

- `ecosystem-lab/src/identity/binding.ts` header
- `ecosystem-lab/AGENTS.md`: "External identity over time: the subject does not move when the vendor does" (six settlements)
- `ledger-lab/AGENTS.md`, finding 29 and "Rules over time: I-7's rules"; `ledger-lab/src/terms/due.ts` ("Same function, two moments")
