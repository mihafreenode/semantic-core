---
id: placement-requires-standing
title: Saying "this outside thing belongs to that subject of ours" needs a party with standing; an outside reference is evidence toward it, never the placement
shape: rule
classification: UNCLEAR
confidence: medium
witnesses:
  - ledger-lab/i5-duplicate-payment
  - ledger-lab/i2-disputed-line
  - ledger-lab/i3-credit-note
  - ledger-lab/i7-changed-terms
related:
  - authority-bounded-by-source-domain
  - claim-vs-record-of-assertion
  - identity-across-vendor-migration
sources:
  - ledger-lab/AGENTS.md (CP-1)
  - ledger-lab/src/billing/application.ts
  - ledger-lab/src/dispute/attribution.ts
  - ledger-lab/src/terms/terms.ts
---

## Shape

Four concrete concepts in one corpus arrived independently at one rule: placing an outside thing on a subject of ours is done by a party with standing over our subject, and the outside party's own words are evidence toward it, never the placement. They agree on the rule and disagree on nearly everything else: a payment and a customer's statement are placed by a separate act; a credit note is placed by the issuing act itself; a rule's scope places every invoice it reaches, derived at every reading and stored nowhere. All four refuse EXTERNAL_OBSERVATION as the authority, and the fourth refuses the counterparty amending the agreement alone.

## Meaning

Quoting is not belonging. A remittance reference is the payer's words, evidence toward an attribution and never one. Reading a customer's prose onto our document is work somebody does, with a name, a time, an authority and a reason, not a comparison a computer wins. The precedent says placement needs *standing*; it does not say placement needs a separate ceremony (the third witness), and it does not say placement is a fact in the record at all (the fourth witness): only the standing behind it must be.

## Witnesses

- `ledger-lab/i5-duplicate-payment`: two payments quote one invoice and only one is applied to it; the bank may not say what a payment was for.
- `ledger-lab/i2-disputed-line`: Kestrel wrote "the 120 mounting rails"; Dana decided those words are about item X17 and said why; the customer may not say which of our items their words are about.
- `ledger-lab/i3-credit-note`: issued by a named person against our own invoice; no `applyCredit` exists; a mutation imposing one makes an agreed reduction vanish until somebody performs a step nobody in the business would recognise. The precedent survived by predicting the difference.
- `ledger-lab/i7-changed-terms`: which rule governs an invoice is a placement over a **class** rather than an instance (Roos writes a scope; every invoice the scope reaches is placed by it), it is **derived at every reading and stored nowhere**, and the refusal that keeps it honest is `establishTerms` refusing the counterparty amending the agreement it is party to.

## Observable consequence

An application or attribution constructed with EXTERNAL_OBSERVATION is refused. A second payment quoting a paid invoice reads as unapplied money, shown and not resolved, rather than as a negative balance. A customer writing "Net-60" into an amendment cannot change when they have to pay. The four shapes remain four pieces of code: a field, a record, a field, and a derivation.

## Invariants

- Placement carries AUTHORITATIVE_FACT (we say so) or DERIVED_FACT (our rule worked it out, and says which rule), never EXTERNAL_OBSERVATION.
- An outside reference or prose is evidence toward placement, never placement.
- Placement scopes; it does not make the outside statement true.
- Placement need not be stored; the standing behind it must be.

## Deliberate negative space

- The four copies are deliberately left unmerged: they agree on the rule and disagree on ceremony, storage and granularity, which is precisely the pattern a premature abstraction would flatten. ledger-lab calls CP-1 "the best-evidenced thing in this lab and the least ready to become a type".
- No consequence ("somebody now owes somebody something") derived from placement arithmetic.
- No authority register behind the I-7 refusal: the model refuses a counterparty amending alone and makes no claim about whether the person named held authority on that date. The limit is stated rather than implied.

## Evidence concentration

One corpus, four stories, four witness families, one domain family (receivables). The first extraction counted three; the adversarial review of 2026-09-12 registered I-7. The rule reads as the source-domain rule applied to *our* subjects rather than *theirs*; whether it is the same rule is open question Q3.

## Known limitations

- No witness outside finance.
- Nothing in Situation Room is framed this way, although resolving an extracted reference to a subject (`reference-resolution-and-causation`) may be the same act under another name.
- Like the source-domain rule, it presupposes a first person with subjects of its own; see `corpus/negative-space.md`.

## Classification

UNCLEAR, medium confidence in the uncertainty. It may be a manifestation of `authority-bounded-by-source-domain` (the review suggests both are instances of one rule about standing, whose sources the corpora witnessed two of), or a distinct library rule about scoping outside statements to our subjects. Four witnesses make it well evidenced; they do not make the classification question go away, and resolving it by argument is what the corpus refuses to do. Recorded as its source recorded it: a candidate precedent, watched, not extracted, and not a licence to build a shared type.

## Sources

- `ledger-lab/AGENTS.md`: "Candidate precedents: watched, not extracted", CP-1, its third witness and its fourth ("I-7, and the prediction survived again")
- `ledger-lab/src/billing/application.ts`, `src/dispute/attribution.ts`, `src/billing/credit.ts`, `src/terms/terms.ts` headers
