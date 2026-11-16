# Pack draft: Project & Programme Management

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: the management of temporary endeavours against recorded commitments (baselines, tolerances, milestones) and against intended benefits, as practised by project managers, programme managers and PMO analysts who report status, assess change and re-baseline. The pack adopts the governance-and-control tradition (PRINCE2 and MSP style management by exception, EIA-748 style baseline discipline, benefits owned outside the project); the principle-led PMBOK 7 reading, critical chain and backlog-based agile delivery are competing traditions recorded in section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A baseline is a commitment recorded at a date by a named authority, not a description of the future.** Once approved it is a version. It can be superseded by a later version that points back to it, but the earlier version is never edited, because it is the only record of what was promised and by whom. A plan that can be quietly rewritten is not a baseline, it is a forecast with a misleading name.

2. **Plan, forecast and actual are three different kinds of statement about the same milestone.** The plan is what was committed, the forecast is what the project manager currently expects (a dated claim that will be revised), the actual is what is observed to have happened, recorded on a date that may be later than the event. A report that shows one date per milestone has hidden which of the three it is.

3. **Deliverables are not outcomes and outcomes are not benefits.** A project hands over outputs; the business uses them and its way of working changes (outcome); a measured improvement follows or does not (benefit). Benefits are usually realised after the project has closed and belong to a benefits owner in the business, not to the project manager. A project can deliver everything and the investment can still fail.

4. **Change to a baseline is a governed decision by an authority with the tolerance to give, not a fact discovered in the schedule.** A change request is assessed for impact, decided by whoever holds authority at that level (project manager within tolerance, project board, change authority, programme), and only then incorporated. Approved, incorporated and delivered are three separate events with three dates.

5. **Status is a judgement, not a measurement.** A red, amber or green rating is an assessment made by a named person on a date against criteria that ought to be written down. Two competent people can rate the same project differently on the same day, and an assurance review may disagree with both. The pack records who judged, when, against what, and never a bare colour.

6. **Derived measures inherit their assumptions.** Earned value, schedule and cost variance, and estimate at completion are computed from a named baseline, a stated earning technique and booked actuals. Change the baseline and the variance changes without any work having moved. A number without the baseline it was computed against is not a measure.

7. **A risk is uncertain; an issue has happened.** They are different records with different owners and different responses. When a risk materialises, the risk is closed and an issue is opened that points back to it. Editing a risk into an issue destroys the record of what was foreseen.

8. **A dependency is an assertion by one party about another, and it binds nobody until the other party acknowledges it.** Programmes exist partly to turn asserted dependencies into acknowledged ones. A dependency register that cannot tell the two apart is a wish list.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **project** | a temporary endeavour with a mandate, a baseline and a defined close, run by a project manager under a board or sponsor | the outputs it produces; the benefits that follow it; the team |
| **programme** | a temporary structure coordinating several projects and business change to achieve outcomes and benefits; has its own authority over project mandates | a big project; a portfolio; a department |
| **objective** | the stated purpose the mandate gives the project (why it exists), set by the sponsor or programme | a deliverable; a benefit target; a milestone |
| **deliverable (output)** | a specified, acceptable thing the project hands over against acceptance criteria | an outcome; a task; work performed |
| **outcome** | the changed state of the business once outputs are in use | the output itself; a benefit measurement |
| **benefit** | a measurable improvement resulting from an outcome, perceived as positive by a stakeholder, owned by a benefits owner and usually measured after project closure | project success; revenue that merely coincided with the project; a deliverable |
| **dis-benefit** | a measurable worsening resulting from an outcome, recorded alongside benefits | a risk; a cost of the project |
| **benefits owner** | the business role accountable for realising and measuring a benefit after handover (MSP: business change manager; APM: the sponsor accountable through the business case) | the project manager; the supplier |
| **sponsor / executive** | the individual accountable for the business case and for the decision to continue, change or stop | the customer of the outputs; the programme manager |
| **project board** | the body that authorises stages, sets stage tolerances and decides exceptions | a steering committee that merely receives reports; the programme board |
| **tolerance** | the permitted deviation from a plan target (time, cost, scope, quality, benefits, risk) within which the next level down may act without escalating | contingency money; a forecast range |
| **exception** | a forecast that a tolerance will be exceeded; it triggers escalation to the level that set the tolerance | an actual overrun already booked; an issue in general |
| **baseline** | an approved, dated, versioned record of scope, schedule and budget against which performance is measured | the current schedule file; the forecast; the original estimate |
| **baseline version** | one immutable instance of a baseline, with approver, approval date and a pointer to the version it superseded | an edit to the previous version |
| **re-baseline** | approval of a new baseline version for remaining work, leaving the earlier version and its variances on record | erasing variance; updating dates in a tool; a corrected plan |
| **forecast** | the project manager's current dated expectation for a future date, cost or outcome; revisable; a claim not a commitment | a promise; a baseline; an actual |
| **actual** | an observed event or booked cost, with the date it occurred and the date it was recorded | a forecast marked 100 percent; a claim of completion |
| **milestone** | a named point of significance with up to three dates: baseline, forecast, actual; plus an acceptance criterion that says when it counts as reached | a task; a calendar date; an activity finishing |
| **acceptance** | a recorded decision by a named accepter that a deliverable meets its criteria, with the date of the decision | the team declaring done; the milestone forecast date arriving |
| **done (team sense)** | the delivering team's own quality state for an increment (a Definition of Done in a backlog-based team) | acceptance by the customer; the milestone being reached |
| **backlog item** | a unit of intended work in a backlog-based project; a forecast of value, not a baselined commitment | a milestone; a deliverable in the contractual sense |
| **variance** | the difference between actual or earned and a named baseline version at a date | a bad thing; an issue; the difference between two forecasts |
| **earned value** | budgeted value of work performed, computed by a stated earning technique against a named baseline | percent of time elapsed; money spent; a fact independent of technique |
| **estimate at completion** | a forecast of final cost or date built from performance to date and assumptions about the remainder | the budget; the baseline end date; a commitment |
| **risk** | an uncertain future event or condition with an owner, an assessment and a planned response | an issue; a certainty with a scary name; a concern |
| **issue** | something that has happened or is present and needs a decision or action; typed as request for change, off-specification, or problem | a risk; a task; a complaint |
| **change request** | a formal proposal to alter a baselined product or baseline, with an impact assessment and a decision pending | an approved change; scope creep discovered later |
| **approved change** | a change request decided in favour by the authority with the tolerance to give, on a date | an incorporated change (plan updated); a delivered change |
| **decision (log entry)** | who decided what, when, among which options, on what information, under what authority; distinct from whether the decision proved right | the outcome; the meeting; consensus |
| **dependency (asserted)** | a declaration by one party that its work requires an output or decision from another by a date | a commitment by the other party |
| **dependency (acknowledged)** | an asserted dependency the providing party has recorded as accepted, with its own forecast | an asserted dependency the programme office copied into a register |
| **status assessment (RAG)** | a dated judgement by a named assessor, against stated criteria, of the likelihood of delivering to the baseline | the project's condition; a measurement; a consensus |
| **assurance review** | an independent judgement of delivery confidence by a review team that does not report to the project | an audit of accounts; the project manager's own status |
| **closure** | the recorded decision that the project has ended (delivered, terminated or absorbed), with the date; benefits review may remain open | benefits realised; all milestones reached |
| **benefits review** | a dated measurement of a benefit against its profile, after closure, by or for the benefits owner | closure; a lessons-learned session |
| **record date vs occurrence date** | every actual, decision and assessment carries the date it happened and the date it entered the record; they differ routinely | one timestamp |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The bridge that opened and nobody crossed

**Actors and things:** Tadeja Kranjc (project manager, footbridge and cycle link project), Bojan Rutar (executive and sponsor, municipal infrastructure board), Ines Perko (business change manager for the mobility programme), the approved project baseline v2, the benefit profile "modal shift of 8 percent within 24 months", the benefits review of March 2028.

**Story:** The footbridge is accepted on 14 October 2026, two weeks early and under budget. Tadeja closes the project in November; the board minutes record "all products accepted, project closed, green". In March 2028 Ines runs the benefits review: counted crossings are a third of the profile and modal shift is 1 percent. Bojan writes that "the project failed". Tadeja objects that the project delivered every product against its baseline, and that the connecting cycle lane on the far bank, owned by another project in the same programme, was cancelled in 2027. Ines notes that the benefit profile assumed that lane. The audit office asks who the benefit belonged to after November 2026.

**Semantic question:** Is "the project succeeded" and "the benefit was not realised" a contradiction? No: they are judgements by different bodies on different objects (products against baseline; benefit against profile) at different dates. Who owned the benefit after closure? The benefits owner (Ines), who inherited it with an assumption that later failed. Did the project close? Yes; closure is a recorded decision, and it is not undone by the benefits review.

**Tempting collapse:** *products accepted → benefit realised*, *benefit not realised → project failed*, *closure → nothing remains open*. The pack records project closure (November 2026, by the board) and benefit shortfall (March 2028, by the benefits owner) as separate dated findings, and the profile's assumption about the cycle lane as an asserted dependency that was never acknowledged.

### 2. Three dates for one milestone

**Actors and things:** Milestone M4 "customer portal live" (baseline 30 June 2026), Rok Zajec (project manager), the delivery team working from a backlog with its own Definition of Done, Helena Vidmar (head of customer service, named accepter), the weekly highlight report, the portfolio dashboard.

**Story:** In April the forecast for M4 is 30 June. In May it is 14 July, in June it is 28 July. On 22 July the team marks the final backlog items done under their Definition of Done and Rok reports "M4 achieved 22 July". Helena has not signed acceptance: two acceptance criteria concern call-handling scripts that are not the team's work. She signs on 11 August, and writes "effective from 22 July, portal was live and used from that date". The dashboard shows a single column labelled "date" that has held 30 June, 14 July, 28 July and 22 July at various times, and the portfolio office cannot say which of them was ever a commitment.

**Semantic question:** How many dates does M4 have? A baseline date (30 June, committed in baseline v1), a series of forecast dates each with the date it was made, an actual date (occurrence 22 July, recorded 11 August when accepted). Is the team's "done" the milestone? No: done is the team's quality state; the milestone is reached when the named accepter records acceptance. Is the actual 22 July or 11 August? Occurrence 22 July, record 11 August, and both are kept.

**Tempting collapse:** *latest forecast → the plan*, *Definition of Done met → milestone reached*, *acceptance signed on 11 August → milestone reached 11 August*. The pack records the baseline date, each forecast with its own date, the acceptance decision (by Helena, 11 August) and the accepted occurrence date (22 July) as four different kinds of statement.

### 3. The baseline that was edited

**Actors and things:** A PMO analyst, Matic Hribar; the schedule in the planning tool; change request CR-17 (approved by the project board on 3 March 2026, adding a second test cycle); the internal auditor Nika Šuštar; the board papers from November 2025.

**Story:** After CR-17 is approved, Matic "updates the baseline" by typing the new dates into the baseline fields of the schedule tool. In September Nika asks what completion date the board committed to in November 2025. The tool now shows only the post-CR-17 dates. Matic says the November date "no longer applies". Nika replies that she is not asking whether it applies, she is asking what it was, because the supplier's claim for delay damages is calculated from it. The November board papers are found in a shared folder; they say 15 May 2026. The tool says 26 June 2026 and has always said so, as far as it can tell.

**Semantic question:** Did CR-17 change the baseline or rewrite it? It authorised a new baseline version (v2, approved 3 March) that supersedes v1 for measurement going forward. Is v1 false? No: it remains true that the board committed to 15 May in November 2025. What is the record of the change? Approval of CR-17 (3 March), incorporation into v2 (whenever Matic did it), and a pointer from v2 to v1 with the reason.

**Tempting collapse:** *approved change → edit the baseline in place*, *superseded → deleted*, *current plan → what was committed*. The pack records baseline v1 and v2 as separate immutable versions, the approval and the incorporation as separate dated events, and v1 as still true about November 2025.

### 4. Re-baseline in the middle of a red month

**Actors and things:** A signalling replacement contract; Andrej Mlakar (contractor project manager), Petra Golob (customer project manager), the performance measurement baseline, the monthly earned value report for August 2026 (cost variance minus 1.4 million, schedule performance index 0.78), the proposed over-target baseline, the programme board that funds the contract.

**Story:** Andrej proposes a re-baseline: the remaining work is re-planned with realistic budgets, the completion date moves out five months. The September report, computed against the new baseline, shows cost variance zero and schedule performance index 1.0. The programme board's dashboard turns green. Petra notes that no work moved between August and September and asks that the report carry the cumulative variance against the original baseline alongside the new one. Andrej agrees but points out that the customer notified of the over-target baseline is not the same as the customer approving it, and the contract is silent on who approves. The programme board says it was never asked; the project board says it approved the re-baseline as an exception plan within programme tolerance, which the programme office disputes because the completion date breached the programme's own tolerance for the tranche.

**Semantic question:** Is the project now on schedule? Against baseline v3, yes by construction; against v1, five months late; both statements are true and both must carry their baseline. What did the re-baseline change? Future measurement, not the past: the August variance remains on record against v1. Who owned the decision? The authority whose tolerance the new completion date breached, which the pack takes to be the programme board because the tranche tolerance was exceeded; the project board's approval is recorded as a decision made outside its authority, and the notification to the customer is recorded as notification, not approval.

**Tempting collapse:** *new baseline → variance erased*, *SPI 1.0 → on schedule*, *customer notified → customer approved*, *board approved → board had authority*. The pack records earned value as derived from a named baseline version, keeps the cumulative variance against v1, and records the re-baseline decision with the authority that made it and the authority that should have.

### 5. The risk that had already happened

**Actors and things:** Risk R-08 "key subcontractor becomes insolvent" (probability medium, impact high, owner Katja Bezjak), the subcontractor's insolvency filing on Friday 5 June 2026, the risk register updated on Monday 8 June, the issue register, the fortnightly risk review on 12 June.

**Story:** Katja learns of the filing on Monday morning. She changes R-08 to probability "high" and adds "filed 5 June" in the notes. At the review on 12 June the project board asks why an issue with a live impact is being discussed as a risk with a probability. Katja says the risk register is where the history is. The board's chair, Damjan Kovačič, says the history is exactly what the edit destroyed: nobody can now see what the project believed about the subcontractor on 4 June, which matters because the board approved a payment on 4 June on the strength of that belief.

**Semantic question:** Is a materialised risk a risk? No: certainty is not a probability. What should happen to R-08? It is closed on 8 June with the reason "materialised on 5 June", and issue I-31 is opened pointing back to it. Was the 4 June belief wrong? Not necessarily; it was the assessment at that date and is judged on what was known then.

**Tempting collapse:** *risk materialised → set probability to 100 percent*, *risk record → editable history*, *later knowledge → earlier assessment was wrong*. The pack records the risk assessment as dated, closes it with a reason, opens a new issue that points back, and keeps the 4 June assessment as what it was.

### 6. The dependency nobody accepted

**Actors and things:** Project Lighthouse (project manager Ana Kobal), Project Harbour (project manager Jure Pintar), the programme office dependency register kept by Sabina Turk, the interface specification Harbour is to deliver, the programme board.

**Story:** In February Ana records in Lighthouse's plan "dependency: Harbour interface specification by 30 June". Sabina copies it into the programme register. Nobody tells Jure. Harbour's own baseline has the specification in September. In May the programme register shows the dependency as "at risk" and Harbour is asked to explain the slip. Jure replies that Harbour has never slipped and never committed to June. Ana says the dependency was "in the register for three months and nobody objected". The programme board asks what, exactly, the register entry asserted.

**Semantic question:** What did the entry assert? That Lighthouse needs the specification by June, a claim by Ana about Lighthouse. Did Harbour commit? No: an asserted dependency binds the asserting party's plan, not the provider, until the provider acknowledges it with its own forecast. Is there a slip? Not in Harbour; there is a mismatch between Lighthouse's need and Harbour's commitment, which is a programme-level issue owned by the programme.

**Tempting collapse:** *asserted → agreed*, *silence for three months → acceptance*, *provider's date later than my need → provider is late*. The pack records the dependency as asserted (by Ana, February), unacknowledged by Harbour, and the mismatch as a programme issue with its own owner.

### 7. Green, said the project manager

**Actors and things:** A hospital records migration project; Vesna Oblak (project manager) reporting amber on 30 April 2026; the sponsor Gregor Štrukelj, who changes the colour to green in the portfolio pack the same day "because the recovery plan is credible"; a gateway assurance review that rates delivery confidence amber/red on 30 April; the portfolio committee reading the pack on 5 May.

**Story:** The committee sees green. A member has also received the assurance report and asks which rating is "the status of the project". Gregor says his, because he is accountable. Vesna says hers, because she wrote the criteria into the project's reporting standard and applied them. The review team says theirs is a delivery confidence assessment against a published scale and is not a status report at all. The committee minutes record "status: green (sponsor), amber (PM), amber/red (assurance)".

**Semantic question:** Which is the status? None is the status; each is a dated judgement by a named assessor against stated criteria. Was Gregor entitled to change Vesna's rating? He was entitled to record his own; overwriting hers removed a judgement from the record. Do the three disagree? They answer different questions (project standard, sponsor's confidence, assurance scale) and are all preserved.

**Tempting collapse:** *colour → fact about the project*, *higher authority's colour → the colour*, *criteria differ → one of them is wrong*. The pack records three assessments with assessor, date and criteria, and treats the sponsor's overwrite as a second assessment plus the loss of the first, which it restores.

### 8. The programme moved the goalposts

**Actors and things:** Project Meridian (a laboratory information system replacement), baselined in January 2026 with the objective "replace the legacy system in all five laboratories by December"; the programme board that in April decides the programme will close two laboratories; the project manager Luka Perme; the project board chaired by Maja Zupanc; the programme manager Tomaž Kralj.

**Story:** Tomaž tells Luka in April that Meridian now covers three laboratories and that "the objective has changed". Luka keeps reporting against the January baseline for three weeks because no change request has reached his board. In May the project board receives a programme directive, treats it as an exception, and approves baseline v2 with the new objective. In November Meridian is complete for three laboratories. A councillor asks whether Meridian "achieved its objective". Maja says yes, against v2. The councillor says the January objective was five laboratories, and the two remaining laboratories now have an unsupported system.

**Semantic question:** Did the objective change or was it rewritten? The programme, which held the mandate, issued a new objective; the project board incorporated it as v2. The January objective remains what was committed in January. Which baseline answers the councillor? Both, with dates and authorities: five laboratories was committed in January by the project board under the programme's then mandate; three was directed by the programme in April and baselined in May. Who bears the unsupported laboratories? The programme, whose decision created that state; the pack records that as a programme decision with consequences, not as a Meridian shortfall.

**Tempting collapse:** *programme said so → baseline changed that day*, *objective changed → earlier objective never existed*, *delivered v2 → nothing was lost against v1*. The pack records the programme decision (April, programme board), the project board's incorporation (May, v2) and the gap between v1 and v2 as a consequence attributed to the programme's decision.

### 9. The change that was approved but never made

**Actors and things:** Change request CR-22 (add a data-retention module), approved by the change authority (Irena Lah) on 9 February 2026 with a budget release of 180 thousand; the decision log; the planning tool where the module never appeared; the June status report showing "on budget"; the supplier who was never instructed; the sponsor's question in July about where the module is.

**Story:** Irena's approval is minuted. The project manager, Blaž Kotnik, intends to incorporate it "at the next re-plan", which does not happen. Status reports through June compare spend against a baseline that excludes the module and show green. In July the sponsor asks for the module. The supplier has no instruction. Blaž says the change was approved. Irena says approved is not the same as done. The finance partner says the 180 thousand was released to the project in February and sits unspent, which the reports counted as under-spend.

**Semantic question:** What events exist? Approval (9 February, Irena), incorporation into the baseline (never), instruction to the supplier (never), delivery (never). Was the June report wrong? It was computed against a baseline that omitted an approved change, so its "on budget" compared spend against the wrong commitment; the report is a true computation against a stale baseline, and the staleness is the finding. Who owns the failure? The project manager, whose duty was timely incorporation.

**Tempting collapse:** *approved → in the plan*, *in the decision log → in the baseline*, *under-spend → good news*. The pack records approval, incorporation, instruction and delivery as four separate dated events, and marks a baseline as stale when an approved change is not incorporated.

### 10. Whose sales were they?

**Actors and things:** A customer-ordering system project closed in September 2026; benefit profile B-3 "order value up 6 percent within 12 months, attributable to online ordering"; the benefits owner Špela Rozman (sales director); the finance partner Miran Debeljak; the market: a competitor left the region in January 2027; the benefits review of October 2027 showing order value up 12 percent.

**Story:** Špela reports B-3 as realised at double the target. Miran says the whole market grew and the competitor's exit alone explains most of the rise; he estimates the system's share at 2 to 3 percent, below target. Špela replies that customers who use online ordering grew faster than those who do not. Miran says those customers were the largest and would have grown anyway. The benefit profile, written in 2025, says "attributable to the programme" and gives a measurement method (total order value) but no counterfactual, no control group and no rule for external effects. The programme board must decide whether to record B-3 as realised, because the next tranche's funding case cites it.

**Semantic question:** Was the benefit realised? The measurement (12 percent) is an observed actual. Attribution is a separate claim, and the profile gave no rule by which attribution could be decided. Can the pack say whether the profile's target was met? Only if "met" means the measured total, in which case yes and the attribution clause is ignored; or attribution is required, in which case the discipline has no rule to apply. The pack records the measurement as an actual, the two attribution claims as competing dated assertions with their reasons, and the benefit as UNDETERMINED with respect to attribution. What would close it is an attribution rule agreed by the benefits owner and the sponsor before measurement (a counterfactual, a comparison group or an accepted apportionment) or a retrospective agreement, recorded as a decision, to accept one of the two claims. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *measured rise → benefit realised*, *plausible alternative cause → benefit not realised*, *benefits owner says so → attributed*. The pack records the actual, both attribution claims, and UNDETERMINED with what would close it.

## D. Three hero fables

- **1. The bridge that opened and nobody crossed** carries the central separation of the discipline: outputs accepted, project closed, benefit unrealised, and each of these a dated judgement by a different body about a different object. It also seeds the asserted-but-unacknowledged dependency that fable 6 develops.
- **4. Re-baseline in the middle of a red month** carries baselines as versions, earned value as a derived measure that changes when the baseline changes, the survival of the earlier variance, and the authority question (who may re-baseline, and what notification is not).
- **10. Whose sales were they?** is the ambiguous hero. It carries measurement versus attribution, competing claims by two legitimate parties, and the discipline's inability to decide without a rule that should have been set before the project closed.

Together they cover three regions rather than one distinction: the benefits chain after closure (1), baseline and measurement discipline during delivery (4), and the boundary where the discipline's own method runs out (10). Fable 1 is about objects and owners, fable 4 about versions and derived numbers, fable 10 about claims and their unresolvability. The fourth to add would be **7. Green, said the project manager**, because status as a judgement by a named assessor is the distinction every stakeholder in the other three fables consumes, and it is the one most often collapsed in practice.

## E. Mutation ideas

Conceptual only; none is implemented.

**1. The bridge that opened and nobody crossed**
- `all products accepted → benefit realised`
- `project closed → benefit ownership ended`
- `benefit not realised → project failed`
- `assumption in benefit profile → acknowledged dependency`
- `benefits review date → closure date`

**4. Re-baseline in the middle of a red month**
- `new baseline version → earlier version deleted`
- `re-baseline → cumulative variance reset to zero`
- `SPI 1.0 against v3 → on schedule`
- `customer notified → customer approved`
- `project board approved → project board had authority`
- `estimate at completion → commitment`

**10. Whose sales were they?**
- `measured increase → attributed increase`
- `benefits owner asserts → benefit realised`
- `credible alternative cause → benefit refuted`
- `UNDETERMINED → partially realised (split the difference)`
- `profile said attributable → attribution rule existed`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of project and programme management.

- How tolerances should be sized, or whether a tolerance of zero is meaningful.
- How the critical path or critical chain is computed, and whether float belongs to the task or the project.
- Which earning technique (milestone weighting, percent complete, level of effort) is appropriate for what kind of work.
- How risks are quantified (probability times impact, Monte Carlo, expected monetary value) or how contingency and management reserve are sized.
- Whether benefits should be valued in money, and how discounting or a net present value treats benefits realised years after closure.
- What makes a business case adequate, and when a project should be stopped for lack of justification.
- Contract forms, payment mechanisms and liquidated damages, although fable 3 shows a baseline being used to compute them.
- Procurement, supplier selection and subcontract flow-down.
- Stakeholder engagement, communication plans and leadership of teams.
- How a backlog-based team should estimate, size sprints or measure velocity; the pack only says what a backlog item is not.
- Whether a programme should be organised in tranches, and how a tranche boundary review is conducted.
- Portfolio prioritisation, resource levelling across projects and capacity planning.
- Quality management methods (reviews, inspections, testing regimes) beyond the fact of acceptance by a named accepter.
- Lessons learned and whether they change anything.
- Whether the sponsor's overwrite in fable 7 is misconduct; the pack records the loss and the restoration, not the culpability.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `record-time-vs-occurrence-time` (three readings). Fable 2 keeps M4's occurrence (22 July) and record (11 August, at acceptance); fable 5 keeps the filing (Friday) apart from the register update (Monday) and judges the 4 June payment on 4 June knowledge; fable 3 asks the world question "what was committed in November". The pack adds a reading the core's table does not list: a baseline version is *effective for measurement* from its approval, which is the effect reading applied to a commitment rather than a rule. | appears to support; extends the effect reading to commitments |
| `corrections-never-overwrite`, the supersede-never-overwrite half. Fable 3 (v1 and v2 as immutable versions, v2 pointing back), fable 5 (risk closed with reason, issue points back), fable 7 (the sponsor's overwrite is a loss to be restored). EIA-748 Guideline 30 says the same in its own domain. | appears to support |
| `corrections-never-overwrite`, the "only the author corrects" half. Fable 4 and fable 8: a re-baseline supersedes a baseline the project board approved, and the party with the right to do so is the programme board, not the author; it is neither a correction (nothing was wrong) nor a claim. Closest to ledger-lab's counter-instrument and I-7's outranking rule: a third neighbouring shape, a governed supersession by conferred authority. | superficially similar but semantically different; pressures (Q16) |
| `decision-judged-at-the-time` (decision, authority verdict, effect as three sentences). Fable 4 records the project board's approval as made and as outside its authority, with the authority that should have decided; fable 9 separates approval (9 February) from incorporation (never) from instruction (never); fable 5 judges the payment approval against the 4 June assessment. | appears to support |
| `authority-bounded-by-source-domain` (contextual standing; own and observe). Fable 6: Ana has standing over Lighthouse's need and none over Harbour's commitment; fable 7: each assessor is authoritative about their own judgement and none about "the status". But the pack runs almost entirely on conferred standing: a project board sets tolerances, a change authority approves, a named accepter accepts a deliverable the team built (fable 2), a programme directs a project's objective (fable 8). | supports the contextuality; pressures the two-source enumeration (Q16) |
| The word **authority**. In the core it is an epistemic licence attached to a value (what it lets you conclude). In the pack it is a governance mandate attached to a role (who may decide within which tolerance). Fable 4's "the board had no authority" is not an authority class. | superficially similar but semantically different |
| `authority-class-and-strength-order`, FORECAST. The core's FORECAST is a projector's output over recorded state. The pack's forecast (fable 2's 14 July, 28 July; fable 4's EAC) is a dated human expectation that EIA-748 says must include "estimates of future conditions", partly judgement. It is a claim by the project manager about the future, and Q15 says the vocabulary has no class for a claim. | superficially similar but semantically different; pressures Q15 |
| `projection-explains-itself` and R1. Fable 4: SPI 1.0 against v3 and five months late against v1 are two projections whose `restsOn` names different baseline versions; the pack insists the version be part of the explanation. It also shows a derivation whose inputs include a *commitment* (an authoritative act), so a variance can change with no fact about the world changing. | appears to support; pressures "a projector never chooses" via EAC |
| `several-facts-not-one-status` (a summary is derived; an owner's status word is a fact). Fable 2 refuses the dashboard's single "date" column; fable 1 keeps closure and benefit shortfall as two facts. Fable 7 keeps RAG, but as a dated judgement by a named assessor against criteria: neither a derived summary nor an owned lifecycle state. A third kind the precedent does not name. | supports the refusal of stored summaries; pressures the two-way split |
| `claim-vs-record-of-assertion`. Fable 6: the register entry that Ana asserted a need is indisputable; "Harbour will deliver by June" is the disputable proposition. Fable 10: two attribution claims with identities, both kept. | appears to support |
| `evidence-is-a-relation`, and its stance "disagreement beats weight of numbers". Fable 10 records competing attribution claims and an UNDETERMINED benefit closed only by a human rule or decision, never by counting supports. Fable 1: "project succeeded" and "benefit not realised" are not in contradiction because they are different propositions. | appears to support the relation; supports the stance in this pack's domain |
| `reference-resolution-and-causation` (correlation is not causation; CAUSED_BY needs a demonstrating method). Fable 10 is this rule in a benefits register: a 12 percent rise co-occurs with the project and attribution is refused without a rule. But fables 1 and 8 let a governing body *attribute* a consequence to a decision by judgement, which the core's guard would accept as MANUALLY_ENTERED, the known method-not-standing limitation. | supports the distinction; pressures the guard |
| `expectation-direction` (a WAITING names who and when). Fable 6: an asserted dependency names Harbour and a date, which satisfies the core's requirement, and the pack says it binds Harbour to nothing until acknowledged. Naming a party is not that party's commitment. | appears to pressure |
| `expectation-satisfaction-stored-vs-derived` (Q1). The pack has both shapes in one domain: a milestone is settled by one acceptance event (fable 2), a benefit by measured accumulation over a window (fables 1, 10). This is the third corpus Q1 asks for, in design only. | no evidence yet (design, not executed); relevant to Q1 |
| `accountability-register-and-nobody`. Fable 1 (who owned the benefit after November), fable 4 (who owned the re-baseline), fable 8 (the programme bears the unsupported laboratories) support an append-only register with no default owner. Management by exception, though, *is* a mandatory escalation path with tolerances per level. | supports the register; contradicts the attention pack's "no escalation" stance |
| `our-deed-is-not-their-receipt`. Fable 4 (notified is not approved), fable 6 (entered in the register is not told, told is not accepted), fable 8 (the programme manager telling Luka is not a change request reaching the board). The pack applies it between governance layers inside one organisation, where the core presupposes an outward boundary. | appears to support; pressures the first-person boundary (Q12) |
| Q12 (first person). The pack's "ours" shifts between project, programme and business within one fable (1, 8), and the record is often the PMO's, a third party to both. | appears to pressure |
| Q17 (time model). Milestones are civil dates (30 June), reports are periods (the August report), benefit windows are "within 24 months", and record times are instants. The pack cannot be executed on instants alone. | appears to pressure |
| The word **baseline** in `corpus/negative-space.md` ("a historical baseline: this customer usually responds within two hours") and in `option-set-is-a-question` ("a run remembers its baseline"). Both mean a reference state for comparison. The pack's baseline is an approved, dated, versioned commitment by an authority. | superficially similar but semantically different |
| `identity-across-vendor-migration` (a validity window read at two moments; no `currentBinding`). Baseline versions read the same way: v1 governs measurement until v2 is approved and remains true about what was committed; fable 3's auditor reads at two moments. A binding says what a source called a subject; a baseline version says what an authority committed to. | supports the shape; semantically different content |
| `received-assessment-before-produced` (a confidence says what it is a confidence of). Fable 7's assurance rating is a confidence *of successful delivery to the baseline* on a published ordinal scale, produced outside the project with a stated basis. The pack has no 0..1. | appears to support the `{ value, of }` shape; no evidence for the numeric range |
| `amount-says-what-it-is-an-amount-of`. Fable 4 quotes "minus 1.4 million" and fable 9 "180 thousand" without a currency, and nothing in the pack turned on it. | no evidence yet |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the governance-and-control tradition: PRINCE2 and MSP style tolerances, boards and benefit profiles, and EIA-748 style baseline discipline. It silences three live traditions: backlog-based agile delivery, in which the only commitments are goals and a Definition of Done and scope is a forecast; critical chain, which refuses intermediate milestone dates on purpose; and the principle-led PMBOK 7 reading, which treats baselines as one tailoring option among many. A team practising any of these would reject standpoint 1 outright.
- **Designed fables.** Every fable was written by an author who already held the distinction it illustrates, and ten of them are not ten pieces of evidence. Stronger natural evidence exists and was not used: an audit office report on a programme's re-baselining history, a government annual report that publishes assurance ratings beside departmental self-assessments, an earned value surveillance finding of retroactive changes, an arbitration over delay damages computed from a superseded baseline, a benefits review minute in which two directorates dispute attribution.
- **Jurisdiction and professional tradition.** The vocabulary is British public sector and United States defence contracting. Continental European construction and public procurement (extension of time, compensation events, phase-based fee structures) treat the baseline programme as a contractual instrument with its own rules, and are absent. "Change authority", "executive", "senior responsible owner" are one method's role names.
- **Implicit first person.** The record is implicitly the PMO's or the project manager's, yet fables 1 and 8 move the first person between project, programme and business without saying whose ledger the pack is. An extractor could inherit a boundary the pack never drew.
- **Hidden technology assumptions.** A planning tool with baseline fields, a portfolio dashboard, registers for risks, issues and dependencies, a cost system that books actuals monthly, and plans that exist as versionable artefacts. Earned value is meaningless without the last of these, and many projects have none of them.
- **Vocabulary that looks universal.** Baseline, milestone, sponsor, board and tolerance appear in almost every fable. Research projects, start-ups, product teams and small internal efforts often have none, and the pack gives no guidance on what its distinctions mean when the commitments are informal or absent.
- **Missing actors and institutions.** The users of the outputs (the cyclists, the laboratory staff) never speak. Regulators, works councils, subcontractors, insurers and the public are absent. Finance appears once and the audit office only as a questioner. The customer in fable 4 is a project manager, not a contracting authority with its own law.
- **Quantitative assumptions.** The pack quotes SPI 0.78, 12 percent and "within 24 months" as if measurement were unproblematic. It assumes benefits are measurable (the DOAM test), that actuals are booked reliably, that a RAG scale is ordinal, and that attribution can be settled by an agreed rule. Economists and evaluators would say a counterfactual is rarely available and a pre-agreed apportionment is a convention, not a measurement. The HM Treasury guidance on optimism bias implies the forecasts in fables 2 and 4 are systematically biased, and the pack treats them as neutral claims.
- **Hindsight.** Every fable is narrated from after the outcome, through an auditor's, councillor's or committee's question. The pack asserts that decisions are judged at their date, but its stories are told with knowledge the actors lacked, and an extractor could mistake narrative convenience for a rule about when things become knowable.
- **Domains not represented.** Continuous software delivery with no end date, disaster response, event management, construction claims, agile-at-scale programmes, policy programmes without projects, and projects inside a single person's authority where no board exists.
- **Formulations that are the pack's own.** "A dependency binds nobody until acknowledged" is not stated in that form by MSP or PRINCE2. "Three dates for a milestone" generalises the GAO guide's baseline-versus-forecast dates plus common practice. "Approved, incorporated, instructed, delivered" as four events extends EIA-748's timely-incorporation guideline. "Who owns the re-baseline is whoever set the tolerance it breaches" is the pack's inference from management by exception, not a quoted rule. "A stale baseline" as a finding, and UNDETERMINED as a typed answer about attribution, appear in no source.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- NDIA Integrated Program Management Division, *Earned Value Management Systems EIA-748-D Intent Guide*, August 2018. Fetched in-session (PDF, text extracted). Guideline 8 (performance measurement baseline, over-target baseline and schedule, "the new baseline becomes the basis for future performance measurement" once both project managers are satisfied), 27 (estimate at completion from performance to date and "estimates of future conditions"), 28 (incorporate authorised changes in a timely manner; "must not arbitrarily eliminate existing cost and schedule variances"), 29 (reconcile current to prior budgets), 30 (retroactive changes only for error correction, routine adjustments, directed changes or baseline integrity), 31 (prevent unauthorised revisions), 32 (document baseline changes). Influenced standpoints 1 and 6; rows baseline, baseline version, re-baseline, earned value, estimate at completion, variance; fables 3, 4, 9. EIA-748-E (2026, 27 guidelines) was noted in search results and not read.
- Scrum Guide, 2020 edition. Fetched in-session. Three commitments (Product Goal, Sprint Goal, Definition of Done); "Sprint forecasts"; an item not meeting the Definition of Done returns to the Product Backlog; the words baseline, milestone, benefit and change request do not occur. Influenced rows done (team sense) and backlog item; fable 2; the treatment of backlog-based projects in section I.
- PRINCE2, 7th edition (2023). Prior familiarity with the manual; in-session fetches of two secondary summaries (a community wiki's pages on the plans and issues practices, and a training provider's page on tolerances). Seven tolerance areas including sustainability; exception as a forecast to exceed tolerance; exception plan replacing the stage plan; issue types (request for change, off-specification, problem or concern); change authority; baseline as approved versions under change control, a new version per approved change; a risk is uncertain and an issue is not. Influenced standpoints 4 and 7; rows tolerance, exception, issue, change request, approved change, project board; fables 3, 5, 8.
- Managing Successful Programmes (MSP). 5th edition (2020) from prior familiarity and vendor summaries found in search; 2011 edition via a training provider's pre-course workbook fetched in-session (PDF, text extracted): programme definition, outputs and capability versus outcomes and benefits, the DOAM test on benefit profiles, the business change manager identifying, defining and tracking benefits, benefits "during and after the programme", programme closure conditions including "benefits are self sustainable and measurements are under way". Influenced standpoint 3; rows programme, outcome, benefit, dis-benefit, benefits owner, benefits review; fables 1, 8, 10.
- Association for Project Management, *APM Body of Knowledge*, 8th edition (2025), sample chapter, section 5.11.2 impact assessment. Fetched in-session (PDF, text extracted). Impact assessed against the baseline including objectives, success criteria and benefits; options presented so the sponsor can decide. Search summaries: the sponsor owns the business case and is accountable for benefits; benefits managed after closure. Influenced rows change request and approved change; fable 9.
- ISO 21502:2020, *Guidance on project management*. Clause structure via secondary summaries fetched in-session (benefit management 7.3, risk 7.8, issues 7.9, change control 7.10, post-project activities 6.9); the standard itself was not read. Influenced the placement of benefits after closure and the negative space.
- PMI, *PMBOK Guide*, 6th (2017) and 7th (2021) editions. Prior familiarity plus search summaries; baseline as "the approved version of a work product used as a basis for comparison to actual results". Recorded as a competing tradition (principles versus processes). Influenced the baseline definition only.
- United States Government Accountability Office, *Schedule Assessment Guide*, GAO-16-89G (2015). Search summaries only: baseline schedule under configuration control; forecast dates compared with baseline dates. Influenced row milestone and fable 2.
- Goldratt, *Critical Chain* (1997) and the critical chain literature. Prior familiarity and search summaries; the PMI library article was not retrievable. Milestones avoided, buffer penetration as status. Recorded as a competing tradition.
- Keil, Smith, Iacovou and Thompson, "The Pitfalls of Project Status Reporting", *MIT Sloan Management Review*, 2014. Fetched in-session. Two-stage model (perception error, then reporting bias), optimistic bias, executive climate. Snow and Keil (2002) via search summaries. Influenced standpoint 5 and fable 7.
- UK Infrastructure and Projects Authority delivery confidence assessment scale. Definitions via search summaries (Green through Red, five points); the review-team guide was not fetched. Influenced row assurance review and fable 7.
- HM Treasury, *Green Book* supplementary guidance on optimism bias. Search summary. Influenced section H only.

**Terminology on which sources disagree**

- *Commitment*: the Scrum Guide commits to goals and a Definition of Done and calls scope a forecast; the baseline tradition commits to scope, time and cost together.
- *Done*: a Definition of Done (team), acceptance by a named accepter (PRINCE2 quality review, contract practice), and a milestone reached are three different tests; sources use "done" for each.
- *Baseline*: an approved version of a work product (PMBOK), a time-phased budget for authorised work (EIA-748), the set of approved product versions under change control (PRINCE2), a schedule under configuration control (GAO), and in statistics a reference norm.
- *Who owns benefits*: the business change manager (MSP), the sponsor through the business case (APM), the senior user (PRINCE2), and in PMBOK 7 an unassigned "may be realised after the project".
- *Re-baseline*: a formal over-target baseline requiring customer notice (EIA-748), an exception plan replacing a stage plan (PRINCE2), or a concept with no referent (Scrum). Whether it is a new plan or a corrected one is not settled by any source; EIA-748 forbids it from erasing variances, which is the closest to a position.
- *Issue*: three typed kinds including a request for change (PRINCE2) versus a current condition with impact (PMBOK) versus a problem in ordinary use.
- *Exception*: a forecast breach of tolerance (PRINCE2) versus an actual breach in most organisations' usage.
- *Milestone*: a significant point (PMBOK), an object to be avoided (critical chain), a tranche end (MSP).

**Important traditions not represented**

Backlog-based agile delivery beyond the Scrum Guide's own words (the pack treats a backlog item as a forecast and a release milestone as reached only on acceptance, which a product team would call a category error); critical chain and buffer management; the principle-led PMBOK 7 reading and its value-delivery system; construction contract administration in which the baseline programme has contractual status (extension of time, compensation events); product management's outcome-over-output framing; portfolio management and prioritisation; reference-class forecasting and the academic project-studies literature on optimism and strategic misrepresentation; lean and flow-based delivery.

**Deliberate choices made by this pack**

- A baseline is an immutable version with approver, approval date and a pointer to what it supersedes; the earlier version stays true about its own date.
- A forecast is a dated human claim, never a commitment and never an actual.
- Benefits belong to a benefits owner in the business and are measured after closure; project closure does not close a benefit.
- The authority to re-baseline is whoever set the tolerance the re-baseline breaches; notification is not approval.
- A status rating is preserved as a judgement by a named assessor with criteria, never derived and never overwritten by a higher rank.
- A dependency binds nobody until the providing party acknowledges it.
- A risk that has materialised is closed with a reason and a new issue points back to it.
- An approved change not incorporated makes the baseline stale and the reports computed against it true computations against the wrong commitment.
- A backlog-based project has commitments only at the goal level; its milestones are reached by acceptance, not by the Definition of Done.

**Executable interpretations rather than statements made by a source**

- The typed non-answer UNDETERMINED for benefit attribution, with the closing conditions named (a pre-agreed attribution rule or a recorded decision to accept one claim).
- The baseline version triple (approver, approved date, supersedes) and the requirement that every variance and earned value figure name the version it was computed against, with the earlier variance reported alongside.
- The three-date milestone: one baseline date, a dated series of forecasts, one actual with occurrence and record dates, plus a named accepter.
- The four separate events for a change: approved, incorporated, instructed, delivered.
- The "stale baseline" finding when an approved change has not been incorporated.
- Asserted versus acknowledged as two states of a dependency, with the mismatch between need and commitment recorded as a programme-level issue.
- The status assessment triple (assessor, date, criteria) and the treatment of an overwrite as a second assessment plus a restorable loss.
- The record of a decision "made outside its authority" together with the authority that should have decided.
- The rule that a materialised risk closes with reason "materialised" and an issue is opened pointing back, so that the earlier assessment stays readable.
