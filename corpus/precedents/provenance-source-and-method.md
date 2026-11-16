---
id: provenance-source-and-method
title: Provenance separates who supplied a value from how it was produced
shape: concept
classification: CORE
confidence: high
witnesses:
  - situation-room/external-signature
  - situation-room/failed-delivery-after-purge
  - situation-room/machine-failure
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i5-duplicate-payment
related:
  - authority-class-and-strength-order
  - record-time-vs-occurrence-time
  - no-bare-predicates
sources:
  - ecosystem-lab/src/kernel/provenance.ts
  - ledger-lab/src/kernel/kernel.ts (Provenance)
---

## Shape

`{ source, method, methodVersion?, capturedAt, basis?, note? }`. `source` is who or what supplied the value; `method` is how it was produced. A derived or inferred value must name the version of the rule or model that produced it. `capturedAt` is when we learned it, never when it became true and never when it took effect.

## Meaning

"Where did this value come from?" has two independent answers, who and how, and a third that is easy to forget: when we came to know it. Provenance attaches to values, links and classifications, not only to events, which is what makes "where did Sep 17 come from?" answerable.

The **shape** and the **version rule** are the CORE candidate. The **method vocabulary** (supplied, manually entered, observed, extracted, derived, inferred, confirmed, simulator-generated) is library-grade: half of it has one corpus, and what each method licenses is not the method's to say.

## Witnesses

- `situation-room/external-signature`: a contract reference EXTRACTED from an email and the same reference SUPPLIED by the CRM are the same string with different standing; the method is what lets a consumer treat them differently.
- `situation-room/failed-delivery-after-purge`: a derived observation outlives its purged raw source honestly because its provenance says what it was derived from and the basis reads as purged.
- `situation-room/machine-failure`: a projected completion carries the projector version; without it the forecast cannot be reproduced or disputed.
- `ledger-lab/i1-half-paid-invoice`: the invoice total and the payment total are both numbers known in different ways (we issued one, a bank told us the other); the subtraction rests on that difference and R1 acts on it.
- `ledger-lab/i5-duplicate-payment`: a matching rule's derived attribution must name its rule, or the total it caps rests on an unexplained guess.

## Observable consequence

A "why?" traversal can name the rule and version behind every derived number. A purge test shows a provenance line reading "raw telemetry deleted on 8 October" rather than a blank. A derivation without a version is refused at construction.

## Invariants

- DERIVED and INFERRED require `methodVersion`.
- `capturedAt` is record time; occurrence time lives on the event, and effective time (ledger-lab I-7) lives on the rule, not here.

## Deliberate negative space

- No trust score on a source. Authority is contextual to the proposition, not a ranking of speakers (see `authority-bounded-by-source-domain`).
- No merging of provenance with authority class: how a value was produced and what it licenses are different axes. A simulator-generated CRM request is an authoritative fact inside its world.
- No `isDefeasible` predicate, since 2026-09-12. The kernel once said EXTRACTED and INFERRED values are "beliefs, not established facts" while the library accepted an EXTRACTED value as an AUTHORITATIVE_FACT. The predicate had no consumer and encoded Situation Room's email-reference use case; an OCR of a printed laboratory report is extracted and is the fact. What an extracted value licenses is the authority class's job.

## Evidence concentration

Two unrelated corpora and five witness families. The shape is identical in both. The method vocabulary is not evenly witnessed: SUPPLIED, MANUALLY_ENTERED, OBSERVED and DERIVED are used in both corpora; EXTRACTED, INFERRED, CONFIRMED and SIMULATOR_GENERATED appear only in Situation Room.

## Known limitations

- **The vocabulary is closed and cannot be extended without forking.** Legal work has attested and sworn statements (an affidavit is not MANUALLY_ENTERED), adjudicated findings, translations; statistics has imputed values. None has a cell. It stays closed in code because three factories branch on it; that is a machinery reason, and the kernel's shape is decided by library needs here (Q19).
- **Which methods need a version is one corpus's asymmetry.** An extractor has a version and an instrument has a calibration; only DERIVED and INFERRED are asked.
- **Provenance is one hop.** Patient tells nurse, nurse types into the record, we extract from the record: one `source` and one `method` cannot say who said it versus who recorded it, and `basis` is a flat list. Both corpora are fed by structured systems, so neither needed a chain.

## Classification

CORE for the shape and the version rule, high confidence: it held in operations and in billing without change, and ledger-lab reported leaning on it harder than expected. The method vocabulary is EARNED LIBRARY (four values two corpora, four values one), and the doc comments that once said what each method licenses were one product's and are gone.

## Sources

- `ecosystem-lab/src/kernel/provenance.ts`
- `ledger-lab/src/kernel/kernel.ts`, section "Provenance"
- `docs/design/operational-ecosystem/conceptual-reconstruction.md`, B.1 and D-19
- `docs/adversarial-review-2026-09-12.md`, section 3.2
