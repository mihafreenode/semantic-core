---
id: subject-reference
title: A subject is a role-qualified reference; labels and vendors are not identity
shape: concept
classification: CORE
confidence: medium
witnesses:
  - situation-room/erp-replaced
  - situation-room/failed-delivery
  - situation-room/external-signature
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i2-disputed-line
related:
  - identity-across-vendor-migration
  - provenance-source-and-method
sources:
  - ecosystem-lab/src/kernel/refs.ts
  - ecosystem-lab/AGENTS.md (External identity over time)
  - ledger-lab/src/kernel/kernel.ts (References)
---

## Shape

One reference type: `{ system, type, id, label? }`. `system` names the **role** a source plays ("ERP", "Billing", "Bank"), never a product. `label` is presentation and never part of identity. Actor, party and source are roles a subject plays in a record, not distinct kinds of thing. The canonical form is `system/type/id`. Segments admit letters and digits of any script.

## Meaning

Anything can refer to anything without a universal entity base class or a shared database, and the identity of a business thing survives renaming, relabelling and the replacement of the system that holds it.

This precedent is two things of different standing. The **rules** (identity is a reference, not a class; a label is never identity; a system segment names a role) are what both corpora witness. The **fixed triple**, with `type` inside identity and a mandatory owning system, is the shape both corpora happen to use, and it is library-grade: see the known limitations.

## Witnesses

- `situation-room/erp-replaced`: the sharpest one. `ERP/Order/SO-418` is the same order before and after SAP is replaced by Dynamics. Putting the vendor into the subject would have rewritten the identity of every order, event, concern and commitment on cutover night.
- `situation-room/failed-delivery`: one person is actor (pressed the button), source (quoted in the case) and party (on the contract). Three role aliases, one identity, no conversion at any boundary.
- `situation-room/external-signature`: a resolver, a signing provider and a person are all subjects; a computation is a source like any other.
- `ledger-lab/i1-half-paid-invoice`: `Billing/Invoice/INV-2026-0412` is an identity and buys nothing else; no `Invoice` type exists in that lab and none was needed. The bank is a role too.
- `ledger-lab/i2-disputed-line`: three billed items, two with the same amount, so an amount identifies nothing and each item needs an identity of its own.

## Observable consequence

A vendor migration changes no event, concern or commitment. A relabelled customer is still one customer. A test that compares two references with different labels must report them equal; a test that puts a vendor name into `system` must fail the migration scenario. A project whose canonical model language is Slovenian can construct `ERP/Naročilo/N-1`.

## Invariants

- Two references with the same `system/type/id` and different labels are equal.
- A segment may not contain `/` or whitespace, so the canonical form round-trips; letters and digits of any script are admitted.
- No enumeration of systems or types exists in the kernel; those are domain vocabulary.

## Deliberate negative space

- No entity base class, no graph store, no `RELATED_TO`.
- No `SAP | DYNAMICS | SALESFORCE` enum. A vocabulary that must grow when a customer buys something is not a vocabulary.
- No `currentBinding`: two systems legitimately hold one subject during a cutover.
- No ASCII restriction, since 2026-09-12. The earlier restriction was Situation Room's early choice of English (H-13) travelling into the kernel, and it contradicted the language policy this repository asks every project to record.

## Evidence concentration

Two unrelated corpora, five domains (contracts, logistics, manufacturing, invoicing, disputes), and five witness families. Every scenario in both corpora uses it; the witnesses listed are the ones in which a sentence would become false without one of its rules, which is a stricter test than usage. Two of the three Situation Room witnesses are designed stories.

## Known limitations

- **`type` sits inside identity.** A lead converted to an account, a manuscript that becomes an article, a suspect who becomes a defendant: the same business thing acquires a new identity. The precedent's own argument (actor, party and source are roles, not kinds) is the argument against this, and the shape does not apply it to itself. Neither corpus reclassifies anything; the only remedy on offer is a binding, a single-witness library concept. Open question Q13.
- **Every referent must have an owning system.** A person, a physical place, a statute, a specimen or a species has to be forced into some system's record (`Org/Person/dana`, `EU/Regulation/2016-679`). That is the "shared layer over business systems" worldview in the shape of the type.
- **One canonical identity.** Medicine (INN, ATC, NDC), publishing (DOI, ISBN, PMID) and persons (national id, passport, patient number) hold several legitimate canonical identities at once; neither corpus does. Open question Q14.
- **The label is load-bearing once.** `identity-across-vendor-migration` puts the vendor name, which the reviewer's question is about, in the connector's label, a field documented as presentation.
- Identity is cheap and openability is earned: a reference with nothing behind it is valid and ordinary.
- Sequential reuse of an external identifier is allowed and overlapping reuse refused, but reuse the model never learns about is undetectable.

## Classification

CORE for the three rules, medium confidence: they held unchanged across an operational estate spanning four business systems and a billing domain with a bank as a counterparty, and no counterexample against them has been found. The fixed triple is EARNED LIBRARY at most: it is the shape the corpora used, not a shape they tested against reclassification, ownerless referents or multiple identifiers, and the counterexamples above are concrete. The frontmatter carries one classification, so it carries the rules'; the code carries the triple because no replacement has a witness. Confidence was high before the adversarial review of 2026-09-12 and is medium because those counterexamples are unanswered.

## Sources

- `ecosystem-lab/src/kernel/refs.ts`, `ecosystem-lab/src/identity/binding.ts`
- `ecosystem-lab/AGENTS.md`, section "External identity over time"
- `ledger-lab/src/kernel/kernel.ts`, section "References"
- `docs/adversarial-review-2026-09-12.md`, section 3.1; `docs/reconciliation-2026-09-12.md`
