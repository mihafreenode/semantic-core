# Pack draft: Contractual Obligations & Performance

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: the management of commercial obligations between parties over time, as practised by people who administer supply, service and licensing agreements and who have to say, on a given day, what is owed, what has been done, and what the other side may now do about it. The pack uses the vocabulary of the international commercial-contract instruments (non-performance, cure, additional period, termination) because that vocabulary was designed to be neutral between legal traditions, and it leaves every jurisdiction-specific consequence open. See section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **An obligation is a relation, not a thing.** An obligor owes a specified performance to an obligee, arising from a source (a term, a rule, a prior act), due at a moment or within a period, possibly subject to a condition. It is not the contract document, not the invoice, not a payment, and not a status word.
2. **Performance is an act; discharge is a consequence.** Performance that conforms and is tendered at the right time and place ordinarily discharges the obligation. Non-conforming, late, partial or refused performance is still an act that happened, and whether it discharged anything, and what else it did, is a question for a rule the pack records but does not supply.
3. **Time is part of what is owed.** A due moment or period belongs to the obligation. Late performance is performance and is non-performance at once; both facts stand, and one does not erase the other.
4. **Notice is an act with several times.** It has a sender, a content, a moment of dispatch and a moment of receipt, and in some cases a moment of reading. Which of those counts for a given purpose is a rule, not a fact, and the model records all of them.
5. **Acceptance of a performance is the obligee's act, distinct from receiving it and from being satisfied by it.** What acceptance forgives, if anything, is a rule. A reservation of rights is an act that exists precisely because acceptance can be read as forgiveness.
6. **Amendment creates a term with its own effective moment; the earlier term remains what governed until then.** Termination ends the parties' future performance and does not undo what had accrued before it; what is returned is a separate question.
7. **Two parties can agree on every event and disagree on whether performance occurred.** "Performed" is a characterisation of events under terms, made by each party. The model records the events and each characterisation and holds no truth-of-performance field.
8. **Where the answer depends on governing law, the model records the question, the law that would answer it, and the parties' positions.** It does not answer.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **party** | a person or organisation bound by or entitled under the agreement | a signatory (who may sign for a party); a third party who performs or benefits |
| **obligation** | a relation: obligor, obligee, content, source, due moment or period, conditions | the contract; a clause; an invoice; "a deliverable" |
| **obligor** | the party who owes the performance | whoever actually performs |
| **obligee (beneficiary)** | the party to whom the performance is owed | whoever receives it; a third-party beneficiary (in negative space) |
| **source (term)** | the agreement clause, rule or prior act from which the obligation arises, with its effective period | the obligation itself; the latest version of the clause |
| **content of performance** | what must be done, delivered, paid or refrained from, to what standard | the act that was done |
| **due moment / due period** | when performance is owed: an instant, a date, a window, or "on demand" | the delivery date on a document; the date something actually happened |
| **condition** | an uncertain event on which the existence or the due-ness of an obligation depends | a term of the content; a warranty; a "condition" in the sense of an essential term (some traditions) |
| **condition precedent** | a condition that must occur before the obligation becomes due | a condition that ends an obligation (a resolutive condition); a formality |
| **performance (act)** | what the obligor or someone else actually did toward the content | discharge; conformity; acceptance |
| **tender** | an offer of performance made in a way that lets the obligee take it | performance received; delivery in a shipping sense |
| **conformity** | whether the performance matched the content in kind, quality, quantity, time and place | acceptance (the obligee may accept a non-conforming performance) |
| **non-performance** | any failure to perform as owed, including defective and late performance (the neutral umbrella term) | breach (a legal characterisation with consequences in a given system); fault |
| **fundamental non-performance** | a non-performance serious enough, under the applicable rule, to permit termination | any non-performance; lateness as such |
| **late performance** | performance after the due moment or period | non-performance without performance; a cured non-performance |
| **defective performance** | performance that does not conform in kind or quality | late performance; non-delivery |
| **notice** | a communication from one party to the other with a purpose (of defect, of default, of termination, of an impediment), with dispatch, receipt and reading times | knowledge; a complaint; the event it is about |
| **acceptance (of performance)** | the obligee's act of taking the performance as performance | receipt; use; approval of quality; waiver of anything |
| **rejection** | the obligee's act of refusing to take a tendered performance as performance | non-receipt; a defect notice |
| **cure** | a further performance by the obligor that remedies a non-performance, within a period allowed | erasure of the earlier non-performance; a new obligation |
| **additional period** | a period the obligee grants for performance after the due moment, during which certain remedies are held | an amendment of the due moment; forgiveness |
| **waiver** | the obligee's giving up of a right arising from a non-performance | acceptance; silence; delay in claiming |
| **reservation of rights** | the obligee's statement that taking or accepting a performance does not give up rights arising from its non-conformity | a rejection; a claim |
| **amendment (variation)** | an agreed change to a term, with its own effective moment | a rewrite of history; a waiver |
| **suspension (withholding)** | a party's withholding of its own performance while the other's is outstanding, where a rule permits | termination; non-performance by the withholding party |
| **termination** | a party's act ending both parties' future performance under the agreement, on a ground, by notice | avoidance, rescission or cancellation (differently defined in different systems); expiry; the contract never having existed |
| **accrued right** | a right to a remedy that arose before termination | a future performance; something termination cancels |
| **restitution** | return of what was supplied or paid under a terminated agreement, where a rule requires | damages; the accrued invoice |
| **discharge** | the obligation ceasing to be owed, by performance, by agreement, by a rule | performance; the passage of the due date |
| **remedy** | what an obligee may do about a non-performance: require performance, withhold, reduce price, claim damages, terminate | a punishment; a single thing |
| **excuse (impediment, force majeure)** | a rule-recognised ground on which a non-performance does not attract certain remedies for a period, usually requiring notice | cancellation of the obligation; automatic suspension of the whole agreement |
| **hardship** | a rule-recognised change of circumstances that entitles a party to seek renegotiation | excuse; non-performance |
| **characterisation** | a party's statement that events do or do not amount to performance, non-performance, cure, waiver or termination under the terms | the events; the truth; the other party's statement |
| **governing law** | the legal system whose rules decide the questions the pack leaves open | the pack's rules; a jurisdiction clause (which chooses a forum) |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. Late, Accepted, Used, Then Claimed

**Actors and things:** Kovinar d.o.o. (supplier of turbine blades), Elektro Sava (customer), a delivery obligation due 1 March, a liquidated-damages clause of 0.5% per day of delay, actual delivery on 10 March, Elektro's goods-inward record (accepted, no remark), installation on 14 March, Elektro's invoice for nine days' liquidated damages on 19 April, Kovinar's reply that acceptance and use without reservation waived the claim.

**Story:** The blades were nine days late. Elektro took them, signed for them, installed them, ran the turbine, and forty days later claimed the contractual consequence of the delay. Kovinar says the claim was given up by conduct.

**Semantic question:** What is recorded as fact? Due 1 March; delivered 10 March; accepted 10 March without reservation; used from 14 March; claim made 19 April. What is characterised? Kovinar: acceptance without reservation waived the delay remedy. Elektro: acceptance concerned conformity of the goods, not the time of delivery, and the clause needs no reservation. Which is right? That depends on the clause's wording, on whether a reservation was required, and on the governing law's treatment of acceptance and waiver, none of which the fable supplies.

**Tempting collapse:** *acceptance → waiver*, *use → satisfaction with everything including time*, *late → non-performance only* (the fact that the blades were delivered and used is dropped), and *claim forty days later → a new obligation*. The pack records late performance as both performance and non-performance, acceptance as an act about the goods, the claim as an act, and the waiver question as OPEN with the rule that would settle it. This is the pack's deliberately ambiguous fable and the required hero candidate.

### 2. Sent Friday, Read Tuesday

**Actors and things:** Ledina Software (supplier), a municipal customer, a defect discovered by the customer on Monday 3 June, a clause requiring notice of defects "within five days of discovery", an email sent Friday 7 June at 17:55 to the supplier's general contact address, the supplier's support desk (which opens the mailbox on Tuesday 11 June), the customer's later claim under warranty.

**Story:** The customer discovered the defect on Monday and sent notice on Friday evening. The supplier read it the following Tuesday. Five days from Monday ends on Saturday, or on Friday, or on Monday, depending on how days are counted. Whether the notice was "given" on Friday or Tuesday depends on whether dispatch, arrival at the server, or reading counts.

**Semantic question:** When was notice given? There are at least three candidate moments and a rule chooses. Was it in time? That depends on the chosen moment and on how "five days" is counted. What does the model record? Discovery (Monday), dispatch (Friday 17:55), arrival (Friday 17:55 at the server), reading (Tuesday), and the clause; and the supplier's characterisation (out of time) and the customer's (in time).

**Tempting collapse:** *sent → received*, *read → received*, and *five days → 120 hours*. The pack records every moment the parties can prove and refuses to pick the one that counts.

### 3. The Condition That Was Withdrawn

**Actors and things:** Adria Biotech (payer), a consultancy (payee), a success fee of 200 000 payable "upon regulatory approval of product X being obtained by 30 June", the regulatory application, Adria's withdrawal of the application on 12 May for commercial reasons, 30 June passing with no approval, the consultancy's invoice.

**Story:** The fee was conditional on an approval. The approval did not happen. It did not happen because the payer withdrew the application.

**Semantic question:** Is the fee owed? The condition did not occur, which ordinarily means the obligation never became due. The payer prevented its occurrence, which under some rules deems the condition fulfilled and under others does not, and depends on whether the payer was free to withdraw. What is recorded? The condition, its non-occurrence, the withdrawal as an act by the payer on a date, and the question.

**Tempting collapse:** *condition failed → nothing owed* by default, and *obligor prevented the condition → condition deemed fulfilled* by default. Both are rules. The pack records the condition's state as NOT OCCURRED, the prevention as a fact with an actor, and the consequence as OPEN.

### 4. Performed by Someone Else

**Actors and things:** Čista Hiša (a cleaning contractor), an office tenant, a contract for nightly cleaning by "the Contractor's vetted staff", a subcontractor Čista Hiša engaged without telling the tenant, three months of cleaning done well, the tenant's discovery and refusal to pay, Čista Hiša's claim that the work was done.

**Story:** The content of the performance (clean offices, nightly) was delivered. The person who delivered it was not who the term named. The tenant says the obligation was personal and unperformed; the contractor says the tenant got exactly what it paid for.

**Semantic question:** Was the obligation performed? The events are agreed. Whether performance by a third party discharges an obligation depends on whether the obligation was one the obligor had to perform personally, which the term's wording ("vetted staff") suggests and does not settle. Is the tenant's refusal to pay a remedy or a non-performance of its own?

**Tempting collapse:** *content delivered → obligation discharged*, and *wrong performer → nothing performed*. The pack records who performed, that the term named the performer, each party's characterisation, and the discharge question as OPEN.

### 5. Amended After the Fact

**Actors and things:** a supplier of switchgear, a contractor, a delivery due 1 March, no delivery on 1 March, a signed amendment on 10 March moving the delivery date to 1 April, delivery on 28 March, the contractor's later claim for delay costs incurred between 1 and 10 March.

**Story:** The original term said 1 March. Nothing arrived. The parties then agreed a new date, and delivery met it. The contractor had costs in the nine days before the amendment.

**Semantic question:** Was there a non-performance? From 1 March until the amendment took effect, the term in force was 1 March and nothing had been delivered; historically, yes. Did the amendment erase it? It supersedes the term going forward; whether it also settles the intervening period depends on what the amendment says, and this one says nothing about it. Was the 28 March delivery late? Under the term then in force, no.

**Tempting collapse:** *amendment → the original term rewritten → no non-performance ever*, and its mirror, *original term stands forever → delivery on 28 March was late*. The pack keeps two terms with effective periods, one non-performance interval, and an OPEN question about the amendment's reach.

### 6. Terminated, but the Invoice Stands

**Actors and things:** a managed-services provider, a retailer, monthly service fees invoiced in arrears, the retailer's termination for fundamental non-performance by notice on 15 May, April's invoice (services delivered and accepted), services delivered 1 to 15 May, the retailer's refusal to pay anything after termination, the provider's invoice for 1 to 15 May.

**Story:** The retailer terminates and stops paying. The provider says April is owed regardless and half of May too. The retailer says termination ended everything.

**Semantic question:** What did termination end? Future performance by both parties. What did it leave? Rights that had accrued before it, such as payment for April's accepted services. What about 1 to 15 May, delivered but never invoiced before termination? That is a question of whether the right accrued on delivery or on invoice, and of restitution for value received, which the fable's terms do not settle.

**Tempting collapse:** *termination → all obligations void from the start*, *termination → accrued invoice cancelled*, and *1 to 15 May → nothing owed* or *fully owed* by default. The pack records the termination with its effective moment, the accrued obligation as accrued, and the partial-period question as OPEN with the rule it needs.

### 7. Same Events, Two Characterisations

**Actors and things:** Ledina Software again, a hospital customer, a deliverable due 30 September, handover on 30 September, an acceptance-test protocol of 100 tests, results: 94 passed, 6 failed, an acceptance clause ("all critical tests pass"), a dispute over whether 3 of the 6 are critical, the supplier's characterisation ("delivered on time"), the customer's ("not delivered").

**Story:** Nobody disputes any event: the handover, the test results, the clause. The parties disagree about whether the events amount to delivery, because they disagree about whether three tests are critical.

**Semantic question:** Did performance occur? The events occurred. "Delivered" is a characterisation under the clause, and the clause's application turns on a classification the parties dispute. What does the model hold? Events, the clause, each party's characterisation with its reason, and no field that says whether the deliverable was delivered.

**Tempting collapse:** *events → a delivered boolean*, *supplier's characterisation → the truth*, *94 of 100 → 94% performed*, and *dispute → non-performance*. The pack refuses the boolean.

### 8. The Door That Would Not Open

**Actors and things:** a supplier of laboratory reagents, a research institute, a delivery due 12 June at the institute's goods-inward, the carrier's arrival at 09:40 on 12 June, the institute's refusal to accept because no purchase order number was on the paperwork, the return of the consignment, the supplier's position that it tendered performance, the institute's position that nothing was delivered.

**Story:** The goods arrived on the day at the place. The obligee's own process turned them away. The obligation's content was a delivery; a tender was made; nothing was received.

**Semantic question:** Is the obligation outstanding? A tender was made on time and refused for a reason internal to the obligee. Whether a refused tender discharges, suspends, or leaves the obligation outstanding while shifting consequences to the obligee is a rule; who bears the cost of the return and the risk of the goods in the meantime are further rules. What is recorded? The tender (time, place, by whom), the refusal (time, reason, by whom), and both characterisations.

**Tempting collapse:** *not received → not performed*, and *tendered → discharged*. The pack records the tender and the refusal as two acts by two parties and leaves the consequence OPEN.

### 9. Cured, and Still Late

**Actors and things:** a supplier of machined housings, a manufacturer, a batch delivered on the due date 5 April, a defect notice on 8 April (out-of-tolerance bores), an additional period to 22 April granted by the manufacturer for replacement, a conforming replacement batch delivered 20 April, the manufacturer's line stoppage costs from 8 to 20 April.

**Story:** The supplier performed on time and defectively, was told, was given time, and cured within it. The manufacturer lost twelve days.

**Semantic question:** What exists in the record? A defective performance on 5 April; a notice on 8 April; an additional period; a conforming performance on 20 April, after the original due date. Did cure erase the defect? It remedied it; the defective performance remains a historical fact and the interval's consequences remain a question. Was the conforming performance late? Against the original due date, yes; within the additional period, it was what the period was for.

**Tempting collapse:** *cure → the defect never happened*, *cure → no lateness*, and *additional period → amended due date*. The pack keeps both performances, the notice, the period as a distinct instrument, and the interval.

### 10. The Impediment That Excused Half

**Actors and things:** a supplier shipping two items under one agreement, a port closure that prevents shipment of item A and not of item B (which ships from elsewhere), the supplier's notice of the impediment sent three weeks after the closure, a clause requiring notice of impediments "without delay", the customer's claim for both items.

**Story:** An event outside the supplier's control prevented one performance. The supplier treated the whole agreement as suspended and notified late.

**Semantic question:** What does the impediment excuse? Non-performance of item A for the period the impediment lasts, if the rule's conditions are met. Item B? Nothing prevented it. What does the late notice change? Under the instruments this pack follows, a party who fails to notify is liable for harm caused by the non-receipt of notice, which is a different consequence from losing the excuse altogether. What is recorded? The impediment with dates, its scope per obligation, the notice with dispatch and receipt times, and two characterisations.

**Tempting collapse:** *impediment → whole agreement suspended*, *impediment → automatic excuse without notice*, and *late notice → no excuse* by default. The pack scopes the excuse per obligation and records the notice's timing as a fact with its own consequence question.

## D. Three hero fables

Selected: **1. Late, Accepted, Used, Then Claimed**, **6. Terminated, but the Invoice Stands**, **7. Same Events, Two Characterisations**.

- **Fable 1** is the required hero and the deliberately ambiguous one. It holds late performance as both performance and non-performance, separates acceptance from waiver, and refuses to decide whether conduct gave up the claim without the clause and the law. It is the fable most likely to be flattened by any system with an `accepted` flag.
- **Fable 6** carries time and termination: an act that ends the future and does not reach the past, an accrued right that survives, and a partial period whose treatment needs a rule. It is where "terminated" is most tempting to read as "void".
- **Fable 7** carries principle 7 in its purest form: agreed events, disputed characterisation, no truth field. It is the fable that makes a `delivered` boolean unsayable.

Together they cover the act/consequence split under time (1), the effect of an ending (6), and the epistemics of performance (7). **Fable 5** is the fourth to add: amendment as a term with an effective period, with the interval before it left open, is the pack's clearest statement that terms have histories. Fable 2 supports all three by giving notice its several times; fable 9 supports fable 1 by showing cure alongside a persisting historical defect; fable 8 supports fable 7 by splitting tender from receipt.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `acceptance → waiver`
- `use → satisfaction with time as well as goods`
- `late performance → non-performance only` (the delivery and use disappear)
- `late performance → performance only` (the delay disappears)
- `claim after forty days → new obligation` or `→ too late by default`
- `OPEN → waived` or `OPEN → not waived` (the model applies a rule nobody supplied)

**Fable 6**
- `termination → void from the start`
- `termination → accrued invoice cancelled`
- `delivered, uninvoiced → nothing owed` by default, or `→ fully owed` by default
- `termination notice sent → termination effective` (the notice's receipt time is dropped)
- `restitution → damages` (two remedies become one)

**Fable 7**
- `events → delivered boolean`
- `supplier's characterisation → truth` (or the customer's)
- `94 of 100 → 94% performed`
- `disputed classification → non-performance` (or `→ performance`) by default
- `characterisation → event` (a party's statement is recorded as something that happened to the deliverable)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from any jurisdiction's doctrine.

- Whether acceptance without reservation waives a delay remedy (fable 1), whether a refused tender discharges (fable 8), whether prevention of a condition deems it fulfilled (fable 3), whether a personal obligation is discharged by a third party's performance (fable 4), whether an amendment reaches the interval before it (fable 5), and whether a right to payment accrues on delivery or on invoice (fable 6). Each is OPEN in its fable and the pack names the rule that would close it.
- Whether dispatch, receipt or reading is the moment of notice (fable 2), and how "days" are counted.
- Passing of risk, title and insurance in delivery.
- Quantification of damages, interest, penalty clauses and their enforceability, price reduction, specific performance.
- Good faith as an independent duty; interpretation rules; implied terms.
- Formation (offer, acceptance of an offer, consideration, formalities). The pack begins with obligations already in existence.
- Representation versus warranty and the different consequences of a false pre-contractual statement.
- Third-party beneficiaries, assignment, novation, set-off, agency and signing authority.
- Limitation periods and time bars beyond the contractual notice periods in fables 2 and 9.
- Consumer, employment and construction-specific regimes.
- Multi-party and network agreements. Every fable has two parties.
- Whether "hardship" (renegotiation) exists at all in the applicable system.
- The forum: courts, arbitration, and what a decision there does to the record.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `expectation-direction` ("a deadline is ours to meet; a waiting is somebody else's act we await; nothing is owed by nobody"): an obligation here has an obligor and an obligee and is the same relation seen from two sides. DEADLINE and WAITING are one obligation read from inside one party. The core's concept is a first-person projection of this pack's relation; correct from inside a party and unsayable from a third-party record of the agreement. "Nothing is owed by nobody" is shared. | superficially similar but semantically different |
| `expectation-satisfaction-stored-vs-derived` (Q1: is satisfaction a stored state or a question asked of the ledger?): this pack says neither shape settles it, because "satisfied" is a characterisation under terms (fable 7) and can be legitimately disputed with every event agreed. Satisfaction is not derivable from arrivals alone, and storing it decides a question the parties may be litigating. The pack would answer Q1 with "characterised, per party, with reasons; discharge is a rule's output". | appears to pressure both sides of an open question |
| `record-time-vs-occurrence-time` and its effect reading (I-7: a rule recorded 2 April, effective 20 March, governs an invoice without rewriting the 31 March reading): fable 5 is that shape. An amendment has a record date (10 March) and an effective date (its own), and the interval before it stays governed by the earlier term. | appears to support |
| I-7's finding "outranked is not retired" and its refusal of `effectiveUntil`: fable 5's original term is not retired by the amendment for the purpose of the 1 to 10 March interval. | appears to support |
| `our-deed-is-not-their-receipt` ("our own deed is evidence that we did it, never by itself that it landed"): fable 2's dispatch versus receipt and fable 8's tender versus receipt are the same distinction. The pack adds that which one *counts* is a rule, and that in some rules the deed does suffice (dispatch rules exist). The core's precedent is written from the sender's side; the pack has both sides. | appears to support; adds that the consequence is a rule |
| `corrections-never-overwrite`: an amendment supersedes and never edits (fable 5); cure does not erase the defective performance (fable 9); termination does not erase accrued rights (fable 6). | appears to support |
| ledger-lab's negative space "no refund obligation falling out of a subtraction; money owed back is a business fact somebody has to establish": fable 6's restitution is exactly that, kept separate from the accrued invoice and from damages. | appears to support |
| `several-facts-not-one-status`: no `delivered` boolean, no `accepted` flag that also means waiver, no `status: terminated` that also means void. Fables 1, 6 and 7 are three refusals of a summary word. | appears to support |
| `claim-vs-record-of-assertion` and `authority-bounded-by-source-domain`: each party's characterisation (fables 1, 4, 7, 8, 10) is an assertion about the meaning of events under terms, recorded with its author; neither party is authoritative about it. The events themselves (a signature at goods-inward, an email's arrival) are facts each party can establish about its own acts. | appears to support |
| Q12 (first person): an agreement has two parties and the record of it may be kept by either or by neither (an escrow, a platform, a court). The pack's fables are written from outside both. Precedents that say "ours" become unsayable in such a record rather than false. | appears to pressure |
| Q17 (time beyond instants): "within five days of discovery", "by 30 June", "without delay", a delivery date at a place. Every due moment in the pack is a civil date or a period counted in days, and fable 2 turns on how days are counted. | appears to pressure |
| `decision-judged-at-the-time`: the retailer's termination (fable 6) was decided on the non-performance as then characterised; the pack records it as an act with its ground and does not revisit it when characterisations change. | appears to support |
| Q16 (conferred standing): governing law is a conferred authority over every OPEN question in the pack; a court or arbitrator would close them. Not modelled, and the pack records the law as the answerer. | no evidence yet beyond naming the authority |
| `accountability-register-and-nobody`: an obligation always has an obligor; NOBODY is not a possible answer for who owes. | appears to support (in the narrow form "nothing is owed by nobody") |
| `kinds-of-absence`: "not yet due" (a condition precedent outstanding, fable 3), "tendered and refused" (fable 8) and "not received" are absences with different consequences that no library kind names. | superficially similar but semantically different |
| `subject-reference`: a term is a subject with an effective period; an amendment is a new term, not a new version of one. Same rule as I-7's "an amendment is a new rule with a later effectiveFrom". | appears to support |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Intellectual lineage.** The vocabulary comes from the UNIDROIT Principles and the CISG, which were designed for international commercial sales and services between merchants. Their neutrality is a design goal, not an achievement; "non-performance" as an umbrella, "additional period" (a civil-law device), and "fundamental non-performance" as the termination threshold are choices those instruments made. An extractor could take the neutral-sounding vocabulary as the vocabulary of obligations in general.
- **Goods dominate.** Six of ten fables deliver things. Services, licences, payment obligations, obligations to refrain, and continuing obligations (confidentiality, maintenance) are thinner or absent, and their performance semantics differ (there is no "tender" of a confidentiality obligation).
- **Two parties, business to business, written terms.** No consumer, no employee, no state as a party, no oral agreement, no network of subcontracts, no platform intermediary. The pack's "both characterisations" device presumes two roughly equal parties who can each state a position.
- **Every fable is designed.** Each was written by someone who already held the distinction it forces. Naturally occurring evidence (contract-administration logs, dispute correspondence, arbitral awards with the facts anonymised) would be stronger, and the discipline produces it constantly.
- **OPEN as a device could be misread as the pack having no rules.** The pack has rules about what to record; it declines the consequences. An extractor might infer that "the answer depends on governing law" is a general semantic category rather than the pack's way of naming an unsupplied rule.
- **Time as civil dates and counted days.** Every due moment is a date or a period. Obligations timed by events ("on completion", "on demand") appear only as vocabulary.
- **Hidden technology assumptions.** Email with server timestamps (fable 2), acceptance-test protocols (fable 7), goods-inward records (fable 1). Paper notices and oral acceptance would leave the model with fewer provable moments.
- **Vocabulary that looks universal because every fable uses it.** "Characterisation" and "OPEN" are the pack's operational devices and recur in all ten. They would be over-counted as witnessed.
- **Missing institutions.** No court, no arbitrator, no regulator. The pack names governing law as the answerer and never shows an answer arriving; how a decision changes the record is unwitnessed.
- **Hindsight.** Fables 1, 5 and 9 are told from after the dispute crystallised. A natural precedent would show the goods-inward record on the day, when nobody knew a claim would follow.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- UNIDROIT, *Principles of International Commercial Contracts* (2016 edition). The black-letter text could not be rendered from the downloaded PDF during this session; article numbers were checked against secondary sources and the wording below is paraphrased from prior familiarity. Article 1.10 (a notice becomes effective when it reaches the addressee: the receipt principle) influenced principle 4 and fable 2. Article 7.1.1 (non-performance includes defective and late performance) influenced the umbrella term. Article 7.1.4 (cure by the non-performing party, and liability for harm before cure) influenced fable 9. Article 7.1.5 (additional period for performance) influenced the vocabulary entry and fable 9. Article 7.1.7 (force majeure, including the duty to give notice and liability for harm from non-receipt of notice) influenced fable 10. Article 7.3.1 (right to terminate for fundamental non-performance) and 7.3.2 (termination by notice) influenced fable 6. Article 7.3.5 (termination releases both parties from future performance, does not preclude a claim for damages for non-performance, and does not affect dispute-settlement provisions) influenced principle 6 and fable 6.
- United Nations Convention on Contracts for the International Sale of Goods (1980). Article 39 (the buyer loses the right to rely on a lack of conformity without notice specifying its nature within a reasonable time after discovery, and in any event within two years) influenced fable 2's notice clause. Article 48 (the seller's right to cure after the date for delivery) influenced fable 9. Article 81 (avoidance releases both parties from their obligations subject to damages due; does not affect dispute-settlement provisions; a party who has performed may claim restitution) was fetched in text and influenced principle 6 and fable 6.
- Uniform Commercial Code (United States), Article 2, from prior familiarity: section 2-508 (cure by the seller), 2-606 and 2-607 (what constitutes acceptance; the buyer must notify of breach within a reasonable time after discovery or be barred from any remedy), and section 1-308 (performance or acceptance under reservation of rights). These influenced the vocabulary entries for acceptance, notice and reservation of rights, and fable 1's dispute.
- Incoterms (International Chamber of Commerce), from prior familiarity, for the observation that "delivery" in trade usage is a defined point that may differ from physical receipt. Influenced the tender/receipt split in fable 8 and the negative space on risk.
- Principles of European Contract Law and the Draft Common Frame of Reference were not consulted in detail; they are named because a reader from that tradition will look for them.

**Terminology on which sources disagree**

- "Termination" (UNIDROIT), "avoidance" (CISG), "rescission", "cancellation" and "repudiation" name overlapping but not identical acts and effects in different systems. The pack uses "termination" and defines it narrowly.
- "Breach" (common-law systems, with fault-neutral and fault-based variants) versus "non-performance" (the international instruments). The pack uses "non-performance".
- "Condition": an uncertain event (this pack, following the international instruments) versus an essential term whose breach permits termination (English usage). The pack uses only the first sense and names the second in the vocabulary.
- "Warranty": a term of secondary importance (English usage) versus a promise about quality with its own remedies (US usage). Left in negative space.
- "Acceptance": of an offer (formation) versus of goods or a performance. The pack uses only the second.
- "Delivery": a defined transfer point (trade usage) versus physical handover versus receipt. Fable 8 turns on this.

**Important traditions not represented**

Consumer-protection regimes; employment; construction standard forms with their own certification and variation machinery; civil-law doctrines of good faith and abuse of right as independent grounds; common-law consideration and estoppel as the basis of waiver; equitable remedies; Islamic finance contracts; smart contracts and automated performance; multi-party and platform agreements; dispute resolution as a process that changes the record.

**Deliberate choices made by this pack**

- The international instruments' vocabulary, chosen for neutrality and flagged as a choice.
- Late performance is recorded as both performance and non-performance.
- Notice carries dispatch, receipt and reading moments and the pack never chooses among them.
- Acceptance is an act about the performance received; waiver is a separate question.
- Every consequence that depends on a rule the fable does not supply is recorded as OPEN with the rule named.

**Executable interpretations rather than statements made by a source**

- "Characterisation per party" (principle 7, fable 7) is the pack's device; the instruments speak of a party's rights and do not prescribe a record of competing characterisations.
- OPEN as a recorded answer with the rule that would close it is the pack's device.
- Scoping an excuse per obligation rather than per agreement (fable 10) follows from the instruments' structure and is the pack's arrangement.
- Treating an additional period as a distinct instrument rather than an amended due date (fable 9) follows the instruments' separate treatment and is here made a rule of the record.
