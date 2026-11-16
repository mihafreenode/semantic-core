---
id: amount-says-what-it-is-an-amount-of
title: An amount carries its currency, stays unsigned, refuses fractions without a rule, and refuses arithmetic across currencies
shape: concept
classification: EARNED_LIBRARY
confidence: low
witnesses:
  - ledger-lab/i1-half-paid-invoice
  - ledger-lab/i3-credit-note
  - ledger-lab/i5-duplicate-payment
related:
  - several-facts-not-one-status
  - corrections-never-overwrite
sources:
  - ledger-lab/src/money/amount.ts
  - ecosystem-lab/docs/design/situation-room/implementation-plan.md (F-5)
---

## Shape

`Amount = { units (integer), currency (code, as data) }`. `plus`, `minus` and `compare` refuse across currencies. `amount()` refuses a non-integer. There is no sign: direction is a property of the instrument (an invoice establishes, a credit note reduces), and crediting or applying past the position is refused at the act rather than allowed to fall out as a minus.

## Meaning

A model holding `28000` while a reader is shown "€28,000" has a display layer asserting a business fact the record does not support. Picking half-up silently is how a model acquires an accounting policy nobody chose. A negative balance is a business fact, that we owe the payer money, falling silently out of a subtraction; if the customer has overpaid, somebody has to establish that.

## Witnesses

- `ledger-lab/i1-half-paid-invoice`: `Amount` was one of only two concepts genuinely forced by the first story; the currency is carried because the sentence needs it.
- `ledger-lab/i3-credit-note`: "CN-2026-0091 credits EUR 4000 against INV-2026-0533" contains nothing negative; a negative credit is refused at both record and event because a charge is an invoice and needs to be issued as one.
- `ledger-lab/i5-duplicate-payment`: applying more than is outstanding is refused at the act; unapplied money is an ordinary state, shown and not resolved.

## Observable consequence

Mutations that combine two currencies because both are numbers, round a fraction, or drop the currency code are each killed by a test. A settlement summary formats the amount with its own currency, never a guessed one.

## Invariants

- No cross-currency arithmetic.
- Integers only; the scenario that brings fractions brings the rounding rule.
- Unsigned; refusals at the act, not signs in the data.
- No currency enum; the code is data.

## Deliberate negative space

- No allocation across invoices, ageing buckets, write-offs, interest.
- Situation Room has no currency anywhere (finding F-5) and refuses to add a `Money` type for one field: when currency arrives it arrives for every amount at once.

## Evidence concentration

One corpus (ledger-lab), three stories in one domain. Situation Room contributes a recorded *absence* with a stated reason, which is evidence about when the concept becomes necessary rather than a witness for its shape. The cross-currency refusal is demonstrated by a unit test, not by any business story: no story has two currencies.

## Known limitations

- Untested against a second currency in a real story, against rounding rules, or against any domain other than invoicing.
- The relationship between this and Situation Room's bare `deltaCost` and `contractAmount` is a known inconsistency between the two corpora.

## Classification

EARNED LIBRARY, low confidence. A textbook example of a concept that should not be in a bootstrap and should be introduced exactly when a sentence needs a currency; ledger-lab introduced it on the first such sentence and Situation Room has deliberately not.

## Sources

- `ledger-lab/src/money/amount.ts`; `ledger-lab/AGENTS.md`: "An amount says what it is an amount of"; "Direction lives in the instrument, not in a sign"
- `ecosystem-lab/docs/design/situation-room/implementation-plan.md`, finding F-5
