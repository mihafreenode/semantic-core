---
id: corrections-never-overwrite
title: A correction supersedes and never overwrites; in the corpora only the author corrects their own report; a counter-instrument is not a correction
shape: rule
classification: EARNED_LIBRARY
confidence: medium
witnesses:
  - situation-room/supplier-eta-corrected
  - situation-room/external-signature
  - ledger-lab/i3-credit-note
related:
  - record-time-vs-occurrence-time
  - claim-vs-record-of-assertion
  - authority-bounded-by-source-domain
sources:
  - ecosystem-lab/src/integration/correction.ts
  - ledger-lab/src/billing/credit.ts
---

## Shape

An external correction points at the report it corrects (never modified), is RETRACTED (should never have been said, no replacement) or SUPERSEDED (restated, replacement named), and is made by whoever made the original report; a second party contradicting it is a claim with standing, not a correction. The same discipline governs amendment of an expectation: two rows, the original retired, both questions still answerable. ledger-lab adds the limit: a credit note is *our* instrument, withdraws nothing, claims no error, and moves the current position while the original stays historically true; it is not a correction and the correction shape does not fit it.

## Meaning

The lie is silent and feels like tidiness: the bad report is edited or removed, the forecasts recompute, and the record now says nobody ever thought the material was late. But somebody did, for ninety-nine minutes, and authorised expedited shipping on the strength of it. A record that cannot show why that was reasonable cannot defend it. Recording an agreed goodwill reduction as a correction tells everyone who later opens the invoice that we billed badly: a defamation of the past for the convenience of the present.

## Witnesses

- `situation-room/supplier-eta-corrected`: the supplier withdraws its ETA; the original stays on the ledger with its capture time, `knownAt` keeps returning it for earlier moments, and the planner's disagreement with the supplier is refused as a correction and recorded as a claim.
- `situation-room/external-signature`: a counterparty amends a contractual due moment; the superseded obligation is retired, not overwritten, so "what due moment was believed to apply when the plan was published" stays answerable.
- `ledger-lab/i3-credit-note`: `ExternalCorrection` does not fit on three counts (a third party withdrawing its own report; kinds RETRACTED/SUPERSEDED; nothing for "the statement stands and a later instrument moves the position"); forcing it in would have made "does the invoice still stand" false.

## Observable consequence

A correction by anyone other than the original author throws with a message telling the caller to record a claim instead. Reading the world before the correction returns the uncorrected report. A credit note applied as a correction would flip `stillStands(invoice)`, and the test that reads 1 May with a 15 May note in the module catches the temptation.

## Invariants

- Nothing is overwritten; a correction is a new record pointing at the old one.
- In both corpora, only the author corrects; others make claims. See the known limitations for where a non-author correction is neither a claim nor an error.
- The historical figure (what was said on the day) is never revised; the current position is derived beside it.

## Deliberate negative space

- No edit or delete of a report.
- No refund obligation falling out of a credit that exceeds the position; crediting past the position is refused at the act.
- A credit note with no reason is refused: "EUR 4000 off" with nothing behind it cannot be told apart from "we billed wrongly".

## Evidence concentration

Two corpora. The first supplies the rule; the second supplies the limit, which is arguably the more valuable witness: a shape that looked general turned out to be a shape for third parties withdrawing their own reports, and a neighbouring situation needed a different concept.

## Known limitations

- **"Only the author corrects" meets conferred authority.** A data subject compels rectification of our record (GDPR Article 16), a regulator orders a restatement, a court corrects a clerical error in a party's filing. In each, the corrector is not the author and the correction is not a claim. The supersede-never-overwrite half survives all of these; the author-only half is what two first-person corpora met. Recorded with conferred standing in `corpus/negative-space.md` and Q16.
- A terms amendment (ledger-lab I-7) is not a correction, not a supersession and not a counter-instrument: a later rule outranks an earlier one for the obligations both reach, and the earlier rule is neither retired nor wrong. A third neighbouring shape the correction concept does not cover.
- Whether "does the invoice still stand" and "was any correction recorded" are one observation or two is collapsed in ledger-lab because nothing there can withdraw anything; recorded as a collapse with a cause.
- Presentations (stored or regenerated after a correction) are unresolved in Situation Room (H-10).

## Classification

EARNED LIBRARY, medium confidence. Two corpora, and the second corpus's contribution is a boundary rather than a repetition. A new model should adopt the rule the first time any external report can be wrong, and should expect to need a separate concept the first time it issues an instrument of its own that changes a position.

## Sources

- `ecosystem-lab/src/integration/correction.ts` header; `ecosystem-lab/src/expectations/expectation.ts` (`amend`)
- `ecosystem-lab/AGENTS.md`: "Only the author may correct their own report"
- `ledger-lab/AGENTS.md`: I-3 findings 15 to 22; "A counter-instrument is not a correction"
