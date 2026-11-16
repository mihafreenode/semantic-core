# Pack draft: Ledger & Financial Control

**Status:** design draft, 2026-09-12. Not begun as code. No TypeScript, tests, mutations, scenarios or skills exist for this pack, and nothing here changes a semantic-core rule, a precedent or a verdict. Sections A to F were drafted without consulting the semantic core; section G was written afterwards. Nothing in this document is CORE or EARNED_LIBRARY.

**Discipline this pack speaks for:** general-ledger accounting and financial control, as practised by people who close periods, reconcile subledgers to control accounts, answer auditors, and have been asked to "just fix last year's number". The author of this pack is assumed never to have seen the other four packs. No accounting standard is assumed; where a fable would need a recognition or measurement rule, it says so.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed CORE rules.

1. **An economic event happened once, at a time, whether or not anyone recorded it.** A document evidences it. A journal entry recognises it. A balance summarises entries. Four things; none is another.
2. **The ledger is append-only.** Nothing posted is changed. Error is corrected by a further entry that names what it corrects and why. The history of correction is itself part of the financial truth, and a reader may always ask "what did the ledger say on that day".
3. **Every entry carries at least two times: when the event took effect economically and when the entry was posted.** A reporting period contains entries by one of those times under a declared policy, and the policy is visible on the period, not implied by the software.
4. **A closed period is a commitment to readers: this is what was reported for it.** Later knowledge about a closed period is recognised in an open period with a trail back. A restatement is a new report that says an earlier report was wrong, and the earlier report remains what was reported.
5. **A balance is derived and has no authority of its own.** Its authority is that of the entries and the rule that summed them, and it must be reproducible from them for any reading date. A balance that cannot be rebuilt is a number somebody typed.
6. **Reconciliation compares two records of the same events.** A difference is a fact about the records, not yet a fact about the world; it is explained, item by item, and never eliminated by adjusting one side to match the other without an explanation that stands on its own.
7. **An estimate, an accrual, a budget and a forecast are propositions of a different kind from a recorded historical event, even when they sit in the same statement.** Posting an estimate is a real act; the amount remains a judgement that is later trued up, never "proved".

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **economic event** | a transaction or occurrence that changes the entity's financial position: goods shipped, service rendered, cash moved, currency moved | the document about it; the entry recognising it |
| **document** | evidence of an event, produced by a party: an invoice, a receipt, a bank statement line, a contract, a delivery note | the event; the entry; proof that the event occurred as described |
| **invoice (issued)** | our document asserting that a counterparty owes us an amount for a described supply | the supply itself; the receivable (which arises from the supply under a recognition rule); the payment |
| **invoice (received)** | a supplier's document asserting that we owe them | our liability (which we recognise, or dispute); an instruction to pay |
| **payment** | a movement of money, evidenced by a bank record, with a payer, a payee, an amount, a currency and a value date | the discharge of any particular debt; the allocation |
| **allocation (application)** | the assignment of a payment, in whole or in part, to one or more open items | the payment; the payer's designation; a permanent fact (it can be re-allocated, with a trail) |
| **payer's designation** | the payer's statement of which debt the payment is for, on a remittance advice or otherwise | our allocation; a fact about which debt is legally discharged (which needs a rule) |
| **journal entry** | the ledger's recognition of an event: dated, posted by someone, balanced, referencing its documents | the event; the document; a balance movement |
| **posting** | the act that makes an entry part of the ledger, at a posting time, into a period | the entry's effective date |
| **effective (accounting) date** | the date the entry is treated as taking economic effect | the posting date; the document date; the value date of a payment |
| **document date** | the date printed on a document by its issuer | either of the above |
| **reversal** | a new entry that exactly negates an earlier one, naming it | deletion of the earlier one; a credit note; a correction (which usually pairs a reversal with a corrected entry) |
| **credit note** | our document reducing what a counterparty owes, with a reason | a correction of the original invoice (the invoice stands); a refund; a reversal |
| **correction entry** | an entry posted to remedy an error, naming the erroneous entry and the reason | a change to the erroneous entry; a restatement |
| **adjustment** | an entry proposed or posted at period end to bring the ledger to what the period's policy requires (accruals, provisions, revaluations) | a correction of an error; a proposal that has not been booked |
| **auditor-proposed adjustment** | an adjustment the auditor believes necessary, recorded in the audit file, which management books or declines | a booked entry; an authority over the ledger |
| **reporting period** | a bounded interval with a status (open, soft-closed, closed) and a policy for which entries it contains | a calendar month; the entries themselves |
| **period close** | the act by an authorised person that changes a period's status so that ordinary posting into it stops | the truth about the period being final; the period's figures being correct |
| **derived balance** | the sum of entries for an account under a rule, at a reading date, by effective or posting date | a stored figure; the truth about what is owed; the history |
| **trial balance** | all derived balances at a date | evidence that the entries are right (it proves only that they balance) |
| **subsidiary ledger (subledger)** | a detailed record of one class of item (receivables by customer, payables by supplier, fixed assets) | the general ledger; the source of truth for the control account (whichever way the policy points) |
| **general ledger** | the record of entries by account from which statements are prepared | the subledger; the only truth |
| **control account** | the general-ledger account that should equal the subledger's total | proof that the subledger is right |
| **reconciliation** | a dated comparison of two records of the same events, listing every difference with an explanation and a status | agreement; adjustment of one side to match the other |
| **reconciling item (discrepancy)** | one explained difference between the two records: timing, error in A, error in B, unexplained | an error; a fact about the world |
| **restatement** | a later report that presents a prior period's figures differently from how they were reported, with a reason | a change to the prior period's ledger entries; a correction entry; a reclassification |
| **change in estimate** | a later, different judgement about an amount that was always an estimate | an error; a restatement |
| **FX rate** | a rate between two currencies from a named source at a named date and time, for a named purpose (transaction, closing, average) | the rate; the value of anything |
| **revaluation** | the re-expression of a foreign-currency balance at a closing rate, recognised as an unrealised difference | the balance changing in its own currency; a realised gain or loss |
| **realised difference** | the difference between the rate at which an item was recognised and the rate at which it was settled | the revaluation |
| **authoritative ledger** | the record that, by declared policy, wins when records disagree, for a stated class of items | the general ledger by default; the truth |
| **forecast / budget** | a statement about a future period, by someone, at a date, under assumptions | an actual; evidence that anything happened |
| **cut-off** | the rule for which events belong to which period at a boundary | the close |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The Invoice That Arrived After the Books Closed

**Actors and things:** a supplier invoice dated 28 March for services rendered in March, its arrival on 12 April, the March period (soft-closed 3 April, closed 8 April), an accrual for the services posted 31 March at an estimated 9 000, the actual invoice for 9 600, the accounts payable clerk, the controller.

**Story:** March was closed with an accrual of 9 000 based on the purchase order. The invoice arrives in April for 9 600. The clerk asks whether to reopen March "so the number is right".

**Semantic question:** Where does 9 600 belong? The service was rendered in March (effective date). The invoice was known in April (posting date). March reported 9 000 as an estimate. What is the March figure now: 9 000 as reported, 9 600 as known, or both with a trail? What does reopening March do to everyone who read the March close?

**Tempting collapse:** *late evidence → rewrite the closed period*, *posting date → effective date* (book it as an April expense with no link to March), and *the accrual → the invoice* (treat the 9 000 as if it had been the fact). The pack posts the difference in April with effective-date and document references back to March, keeps the March close as reported, and lets a reader ask both "what did March report" and "what does March cost, as now known".

### 2. The Balance That Looked Right

**Actors and things:** a customer account, an invoice for 10 000 issued in error (wrong customer), a credit note for 10 000, a reissued invoice for 10 000, a payment of 10 000, the current balance (zero), a revenue report showing 20 000 gross and 10 000 credits, an auditor.

**Story:** The balance is zero and correct. The auditor asks why gross revenue for this customer shows 20 000. The sales manager says "the balance is right, what is the problem".

**Semantic question:** What does the zero say? That the entries sum to zero. What does it hide? Four entries, one error, one correction, one real sale, one payment. Is the customer's history "one invoice, paid"? No. Is the revenue 20 000? No, and the credit is not a discount either.

**Tempting collapse:** *current balance → the history*, *net → nothing happened*, and *credit note → the original never existed*. The pack requires the balance to be derived and explainable from its entries, and requires each entry's reason (error, correction, sale, settlement) to be readable in the trail.

### 3. Whose Payment Is It

**Actors and things:** a customer with two open invoices, A for 5 000 (older) and B for 7 500, a payment of 7 500, a remittance advice reading "Invoice A, and part of B", the credit controller who wants to clear B (it is the disputed one), the sales director who wants A cleared first (oldest first), the customer's later insistence that they paid B.

**Story:** The money moved: 7 500 arrived. The remittance advice names both invoices and an amount that matches neither reading cleanly. Credit control allocates to B. Sales objects. The customer, asked, says B.

**Semantic question:** Who decides which debt a payment discharges? The payer designated, unclearly. Our allocation is our act, with an author and a time. Does the payer's designation bind us? Under many rules, a payer's clear designation does; an unclear one may leave the choice to the payee under a default. The fable's remittance is unclear. Is "the customer later said B" a designation, a clarification, or a new fact?

**Tempting collapse:** *the bank's record → the allocation* (the bank knows nothing of invoices), *our allocation → the customer's designation*, *remittance text → a fact about which debt is discharged*, and *re-allocation → the earlier allocation erased*. The pack's position: the payment is a fact; the designation is the payer's assertion and, where clear, has standing over allocation; our allocation is our act; where the designation is unclear the record must show the allocation as OURS, PROVISIONAL, DESIGNATION UNCLEAR rather than settle it by default. This is the pack's deliberately ambiguous fable.

### 4. Reversed in the Wrong Period

**Actors and things:** an entry posted in March (rent, 12 000) that duplicated another, the discovery in May, the May reversal (effective date May), the March period (closed), a year-to-date report (correct), the March report (still showing 24 000 rent), a budget holder comparing March to budget.

**Story:** The duplicate is found in May and reversed in May because March is closed. Year to date is right. March, read on its own, is still wrong and will be forever.

**Semantic question:** Which period does the correction belong to? By effective date of the error, March; by posting policy, May. Does March "still contain" the error? As reported, yes; as known, no. Which reading does the budget holder need, and can the model give both?

**Tempting collapse:** *reversal → the original never happened*, *reversal dated May → the error was a May error*, and *post the reversal with a March effective date → the closed period silently changes*. The pack keeps both readings and states the policy that chose the posting period.

### 5. The Rate on Which Day

**Actors and things:** a receivable of 100 000 USD invoiced on 10 March at 1.10, the entity's EUR books, the 31 March closing rate of 1.05, the unrealised loss recognised at close, the payment on 20 April at 1.08, the realised difference, three "values" for one receivable.

**Story:** The receivable is recognised at 90 909 EUR. At close it is revalued to 95 238 EUR and a loss recognised. It is settled for 92 593 EUR. Three EUR figures; one USD receivable that never changed.

**Semantic question:** Which is "the" value of the receivable? Each is the same USD amount expressed under a different rule at a different date for a different purpose. Did the revaluation change the receivable? No; it changed its EUR expression. Is the unrealised loss a loss? It is a recognised difference under a policy; the realised one is another.

**Tempting collapse:** *revaluation → the receivable changed*, *unrealised → realised*, *closing rate → historical rate overwritten*, and *one currency → one value*. The pack keeps the original amount and currency, each rate with its source, date and purpose, and each difference as its own entry.

### 6. The Auditor's Proposed Adjustment

**Actors and things:** the auditor, a proposed adjustment of 40 000 (an inventory write-down the auditor considers necessary), management (who disagree), the materiality threshold (250 000), the schedule of unadjusted differences, the signed audit opinion, the ledger (which does not contain the entry).

**Story:** The auditor proposes; management declines; the amount is below materiality; the auditor lists it as an unadjusted difference and signs an unqualified opinion. The ledger never carries the 40 000.

**Semantic question:** Is the ledger wrong? The auditor thinks so, by 40 000, and has said so in the audit file. Who has authority over the ledger? Management. Who has authority over the opinion? The auditor. Is the 40 000 a fact, a proposal, a disagreement, or an accepted misstatement?

**Tempting collapse:** *proposed → booked*, *auditor → authority over the ledger*, and *unqualified opinion → the ledger has no known error*. The pack records the proposal, the decline with its reason, the schedule, and the opinion as four facts with four authors.

### 7. Restated

**Actors and things:** revenue for 2025 reported as 12.0 million in the 2025 statements, an error found in 2026 (revenue recognised a year early on one contract), the 2026 statements presenting 2025 "as restated" at 11.4 million, a bonus paid in early 2026 on 12.0 million, the 2025 ledger (closed), the board.

**Story:** The 2026 statements restate 2025. The 2025 ledger is not reopened; the correcting entries are posted in 2026 with references. The bonus was computed on 12.0 million. The board asks "what was 2025 revenue".

**Semantic question:** What was reported for 2025? 12.0 million, on its date, and that report remains what readers received. What is now presented for 2025? 11.4 million, as restated, with the reason. Which figure was the bonus lawfully based on? The one available at the time, and whether it is clawed back is a decision, not a consequence of the restatement. Is 12.0 million "false"? It was the reported figure; it is now known to have been misstated. Both sentences stand.

**Tempting collapse:** *restated → the original figure erased*, *restatement → the 2025 ledger entries changed*, *restatement → the bonus basis changes retroactively*, and *change of estimate → error* (or the reverse; the pack distinguishes them and the fable is an error).

### 8. Two Ledgers, One Truth?

**Actors and things:** the receivables subledger (total 1 203 400), the general-ledger control account (1 198 400), a difference of 5 000, a manual journal posted directly to the control account by a controller in a hurry, the reconciliation, the policy that says the subledger is authoritative for customer balances.

**Story:** The reconciliation finds the manual journal. The subledger knows nothing of it. Policy says the subledger is authoritative for customer balances; the general ledger is authoritative for the statements.

**Semantic question:** Which record is right? Each is right about what it records. The difference is a fact about the records. Its explanation is the manual journal: a valid entry in one record with no counterpart in the other. What follows: a subledger entry, a general-ledger reversal, or a standing reconciling item, and who decides?

**Tempting collapse:** *general ledger → truth* (or *subledger → truth*), *difference → error in one side*, and *reconciled → difference eliminated*. The pack records the difference, explains it, and lets "authoritative" be a policy statement per class of item rather than a property of a ledger.

### 9. The Forecast in the Board Pack

**Actors and things:** a board pack showing actual cash to August and forecast cash to December, the September figure (forecast: 2.1 million), the board minutes recording "cash at end of Q3 was 2.1 million", an accrual entry for a bonus provision (an estimate, but a posted entry), a lender reading the minutes.

**Story:** The minutes convert a forecast into a past fact. Separately, the bonus provision is an estimate that is nonetheless in the ledger as a posted entry.

**Semantic question:** What is 2.1 million? A forecast by someone at a date under assumptions. What is the posted provision? A real entry (it happened, it is in the ledger) whose amount is an estimate. Are those the same kind of uncertainty? No: one is about a future fact, the other about the measurement of a present obligation. Can the ledger hold an entry that is a fact and an amount that is a judgement?

**Tempting collapse:** *forecast → evidence of a historical event*, and *posted → measured*. The pack keeps the forecast out of the ledger and lets a posted estimate carry two standings: the entry is a fact, the amount is a judgement with a true-up path.

### 10. Document Without Event, Event Without Document

**Actors and things:** an invoice issued on 30 June for goods that ship on 3 July, goods shipped on 28 June for which no invoice is raised until 15 July, the June cut-off, the revenue for June, the auditor's cut-off test.

**Story:** Two mismatches at the period boundary. In one, the document precedes the event; in the other, the event precedes the document. June revenue depends on which the recognition rule follows.

**Semantic question:** What happened in June? One shipment. What documents are dated June? One invoice, for the other shipment. Which belongs in June? Under a rule that recognises on shipment: the 28 June shipment, undocumented; not the 30 June invoice. Is an invoice without a shipment evidence of revenue? It is evidence that an invoice was issued.

**Tempting collapse:** *document → event*, *no document → no event*, and *invoice date → revenue date*. The pack records events and documents separately with their own dates and requires the recognition rule to say which it follows.

## D. Three hero fables

Selected: **1. The Invoice That Arrived After the Books Closed**, **3. Whose Payment Is It**, **7. Restated**.

- **Fable 1** carries the pack's temporal spine in its most ordinary form: effective date, posting date, period status, an estimate that stood in for a fact, and the temptation to reopen. It is the case every close deals with and the case that most software gets wrong by making "reopen" a button.
- **Fable 3** is the deliberately ambiguous one. It puts the payer's designation, our allocation, and the bank's record in tension and asks who has standing over "which debt is discharged". The pack's position is that a clear designation by the payer has standing and an unclear one leaves the allocation provisional, and that a system which defaults to oldest-first has decided a legal question. It tests whether the model can hold an allocation as OURS, PROVISIONAL with the reason.
- **Fable 7** carries reporting versus ledger versus history at the scale of a year: a figure reported, a figure restated, a decision (the bonus) taken on the first, and the demand that neither figure erase the other.

Together they cover the period boundary (1), standing over an allocation (3), and the report as a historical object distinct from the ledger (7). Fable 2 is the smallest form of fable 7's "current figure hides history" and travels with it; fable 4 is fable 1's shape for an error instead of an estimate; fable 9 supports fable 7 by separating three kinds of non-fact. Fable 6 is the bridge to any pack about conferred authority and would be the fourth.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `late evidence → reopen and rewrite the closed period`
- `posting date → effective date` (the April entry loses its link to March)
- `accrual estimate → the invoiced fact` (9 000 is read as having been the cost)
- `period closed → the March event did not occur in March`
- `close → figures final and correct` (the close is read as a truth claim rather than a commitment to readers)

**Fable 3**
- `bank record → allocation` (the bank's line is read as saying which invoice)
- `remittance text → discharged debt` (an unclear designation is read as a fact)
- `our allocation → the payer's designation` (our act is recorded as their statement)
- `re-allocation → earlier allocation erased`
- `DESIGNATION UNCLEAR → oldest-first by default` (the model legislates)
- `customer's later statement → designation at the time of payment`

**Fable 7**
- `restated → original figure erased`
- `restatement → 2025 ledger entries edited`
- `restated figure → bonus basis retroactively changed`
- `error → change in estimate` (or the reverse)
- `2026 correcting entries → 2025 events` (the correction's posting period is confused with the error's effective period)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from any accounting standard or textbook.

- Recognition and measurement rules: when revenue is recognised, when a liability exists, how inventory is valued. Fables 1, 7 and 10 need such a rule and each says "under a rule that...", without supplying it.
- What materiality is and who sets it. Fable 6 uses a threshold as a given.
- Debit and credit semantics, the chart of accounts, and what "balanced" means beyond "the entry's sides sum to zero".
- Which of effective date and posting date defines a period. Principle 3 says the policy is declared; no fable tests a policy other than "closed periods receive nothing".
- Whether a soft close is a close, and what may be posted into a soft-closed period by whom.
- Who may post, close, reopen, or restate. Authority appears (fable 6, fable 8's controller) and is never modelled.
- Segregation of duties and approval of entries.
- Multi-entity consolidation, intercompany, and elimination.
- Tax, depreciation, provisions beyond a single accrual, leases, and every other specific accounting topic.
- The legal effect of a payer's designation (fable 3 says it "has standing" where clear and does not say under what law, or what the payee's default is where unclear).
- Whether a credit note can exceed the open position, and what a refund is. Fable 2 has a credit exactly equal to its invoice.
- Cash-basis accounting. Every fable is accrual-based.
- What a reconciliation's "unexplained" item becomes after a period of time, and who may write it off.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md` and `corpus/negative-space.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing. Note before reading: the existing corpus already has a financial replication (`ledger-lab`, invoicing and disputes); this pack is a different tradition (general ledger, period close, reporting) but the same broad domain, and a witness from it is not "unrelated" in the corpus's sense. See section H.

| observation | classification |
| --- | --- |
| `record-time-vs-occurrence-time`: the pack's effective date is occurrence time, the posting date is record time, and "what did March report" is the knowledge reading. Fables 1, 4 and 7 exercise all three readings. | appears to support |
| The core puts effective time on *rules that govern obligations* (`effectiveFrom`). This pack puts an effective date on every *entry*, and a period's membership is a policy over it. Same word, different carrier, and a reporting period is a third thing (a bounded interval with a status) the core does not have. | superficially similar but semantically different |
| `corrections-never-overwrite`: reversal, correction entry, credit note and restatement are all new records naming the old (fables 2, 4, 7). Ledger-lab's "a counter-instrument is not a correction" (its credit note) is confirmed and split further: this pack has reversal, correction, credit note, adjustment and restatement as five distinct instruments. | appears to support; refines |
| The author-only half of the same precedent: an auditor proposes (fable 6), a regulator may compel a restatement (fable 7's shape), a controller corrects a clerk's entry (fable 4). None is the author, none is a "claim". | appears to contradict the author-only half |
| `placement-requires-standing` (ledger-lab's CP-1) and `authority-bounded-by-source-domain`: ledger-lab holds that the bank has no standing over which receivable a payment discharges and that a customer's words cannot place themselves onto our items. This pack agrees about the bank and **disagrees about the customer**: a payer's clear designation has standing over allocation (fable 3), and our contrary allocation is the assertion that needs justification. Ledger-lab's I-2 explicitly withheld judgement on the customer's standing; this pack takes the other side for the payment case. | appears to contradict for the payer's designation; supports for the bank |
| `authority-class-and-strength-order` and R1: a derived balance is DERIVED and never stronger than its entries (fables 2, 8). Supported. But fable 9's posted provision is an AUTHORITATIVE entry (the posting happened) with an *estimated amount*; the class attaches to the value in the core and here it must attach separately to the act and to the amount. | supports R1; appears to pressure "one class per value" |
| FORECAST: fable 9's board-pack forecast is the core's FORECAST and the minute's conversion is exactly the collapse the class exists to prevent. | appears to support |
| `projection-explains-itself`: a balance must name its rule, reading date and entries; a balance that cannot be rebuilt is refused. | appears to support |
| `amount-says-what-it-is-an-amount-of` (ledger-lab): "refuses arithmetic across currencies". Fable 5 is that arithmetic, done legitimately with a rate that has a source, a date and a purpose. It supports the refusal *without a rule* and shows the shape of the rule. | appears to support; supplies the missing witness |
| `several-facts-not-one-status`: a stored balance is refused; a period's status (open, soft-closed, closed) is an owned lifecycle and is stored. Consistent with the precedent's boundary. | appears to support |
| `claim-vs-record-of-assertion`: an invoice received is a supplier's assertion that we owe; the record that it arrived is a fact; the liability is our recognition (fable 1, fable 10). | appears to support |
| `kinds-of-absence`: "no document yet for an event" (fable 10), "no counterpart entry in the other ledger" (fable 8), "unexplained reconciling item" are absences with different consequences. | supports the distinction; the library's kinds do not name these |
| Q12 (first person): the pack has a first person (the reporting entity) throughout. The auditor (fable 6) is a second party with conferred authority over the *opinion* and none over the ledger, which is a finer split than the corpora's "ours"/"theirs". | supports the assumption; refines it |
| Q16 (conferred standing): the auditor's authority over the opinion and the payer's standing over designation are both conferred by role or rule. | appears to pressure |
| Q17 (time beyond instants): effective dates, document dates, value dates and period boundaries are civil dates, not instants. Every fable would have to force a date into an instant. | appears to pressure |
| `decision-judged-at-the-time`: the bonus in fable 7 was decided on the figure available; the pack keeps it and separates clawback as a fresh decision. | appears to support |
| `expectation-satisfaction-stored-vs-derived` (Q1): an open item's remaining balance is derived from allocations (fable 3), which is ledger-lab's side of Q1. | appears to support one side of an open question, from the same broad domain |

## H. Extraction risks

Ways this pack could mislead extraction if it is later turned into a corpus.

- **Not an unrelated corpus.** Ledger-lab already exercised invoices, payments, credit notes, allocation and terms over time from a billing standpoint. This pack is the general-ledger and reporting tradition and reaches places ledger-lab did not (periods, restatement, subledgers, FX, audit), but under the corpus's own rule a witness here strengthens a financial precedent less than a witness from an unrelated domain would. Anything this pack and ledger-lab agree on should be counted as one domain's view, not two.
- **One accounting tradition.** Accrual accounting, double entry, period close, a general ledger with control accounts, an external audit. Cash-basis entities, fund accounting, and continuous-close systems would not share several principles. The FX and restatement fables imply a reporting framework the pack does not name.
- **The payer's designation is legal doctrine.** Fable 3's position that a clear designation binds allocation is one legal tradition's rule of appropriation of payments and varies by jurisdiction and contract. It is stated as the pack's standpoint to create the disagreement with ledger-lab; it must not be extracted as a fact about payments.
- **Every fable is designed.** Each was written to force a distinction the author already held. Natural precedents (real reconciliations, real restatement notes, real audit adjustment schedules) exist in abundance and would be stronger evidence.
- **Software-shaped vocabulary.** "Soft close", "subledger", "control account" and "posting" are how ledger software talks. The semantics (a period is a commitment to readers; a balance is derived) predate the software, and an extractor should not inherit the software's shapes as concepts.
- **Estimates as a special case.** Fable 9's "the entry is a fact, the amount is a judgement" could be read as a general theory of attributed values. It is one observation from one fable.
- **Fable 3's ambiguity may be read as a bug.** An implementer under pressure to make the story "pass" will apply oldest-first. The provisional allocation is the finding.
