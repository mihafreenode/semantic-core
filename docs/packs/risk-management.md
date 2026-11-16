# Pack draft: Risk Management

**Status:** design draft, 2026-09-12. Not begun as code. No TypeScript, tests, mutations, scenarios or skills exist for this pack, and nothing here changes a semantic-core rule, a precedent or a verdict. Sections A to F were drafted without consulting the semantic core; section G was written afterwards. Nothing in this document is CORE or EARNED_LIBRARY.

**Discipline this pack speaks for:** risk management as practised by people who keep a register, defend it to a board, and have been asked "you said this was low, so why did it happen" more than once. The author of this pack is assumed never to have seen the other four packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed CORE rules.

1. **A risk is a judgement, not a fact about the future.** It is somebody's dated assessment that a described event could occur and would matter, made under stated assumptions from the evidence then available. It is never an observation, and it is never falsified by what later happens.
2. **Likelihood and consequence are separate judgements with separate evidence.** A score that combines them is a way of talking about them, chosen by an organisation for its own comparisons. It measures nothing and it is not comparable to a score produced under a different scheme.
3. **Uncertainty is a property of the assessment, not a defect in it.** Confidence says how far the assessor trusts their own judgement, and it must say what it is confidence *in*: the likelihood, the consequence, the evidence, the assumption, or the control.
4. **A control changes exposure; it does not change the hazard and it does not change history.** Residual risk is a fresh judgement made *after* assuming the control operates as designed. Whether the control operates is a separate question with its own evidence, and the residual judgement is only as good as that assumption.
5. **Accepting a risk is a decision by an owner with authority to bear the consequence.** It changes who answers for the outcome. It changes neither the likelihood nor the consequence, and it has a term, stated or not.
6. **An indicator is an observation that an assumption may be failing.** It is not the risk event, and its movement does not by itself move the assessment; somebody reassesses, or nobody does, and either is a recordable fact.
7. **Assessments are dated and superseded, never corrected.** A later assessment says what is judged now. It does not say the earlier one was wrong; "we were wrong then" and "things have changed since" are different sentences, and the register must be able to say either.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **source of risk (hazard, threat)** | a condition or agent from which harm could arise | the risk itself; a flood plain is a source, "flooding of the warehouse causing three weeks' lost production" is a risk |
| **risk** | a described possible event, the consequence it would have, and the uncertainty attached, as judged by someone at a time | the event once it occurs (that is an *issue* or *realised event*), the score, the register row |
| **realised event (issue)** | the described event has occurred; it is now a matter of fact and response, not of likelihood | evidence that the assessment was wrong, or right |
| **likelihood** | a judgement about how plausible occurrence is over a stated horizon, on a stated scale | a measured frequency; a probability with a calibrated meaning, unless the pack's user has one and says so |
| **consequence** | a judgement about what would follow if the event occurred, in stated dimensions (money, safety, reputation, time) | the loss actually suffered when it occurs; the worst case unless stated |
| **exposure** | what the organisation stands to lose, given its current position, assumptions and controls | the score; the likelihood |
| **horizon** | the period over which the likelihood judgement is made | the review date of the register |
| **assumption** | a proposition the assessment rests on and did not test ("the backup site exists", "the supplier remains solvent") | a fact; a control |
| **evidence** | something observed, measured or reported that informs a judgement, with a source and a date | the judgement; an assumption |
| **scenario** | a described conditional chain ("if the supplier fails in Q3, then...") used to explore consequence | a forecast (what is expected to happen); an assessment (a judgement of likelihood and consequence) |
| **assessment** | the dated act by a named assessor of judging a risk's likelihood and consequence, with assumptions, evidence and confidence | the risk (which persists across assessments); the score |
| **confidence** | the assessor's stated trust in a specific component of their own judgement | likelihood; data quality; a second score |
| **score / rating** | the organisation's chosen encoding of an assessment for comparison | a measurement; a truth; something comparable across schemes |
| **control** | a measure intended to reduce likelihood or consequence | a claim that it operates; a claim that it is effective |
| **control effectiveness** | a separate judgement, with its own evidence, of whether a control operates as designed | the control's existence; the residual assessment |
| **inherent risk** | the assessment made assuming no controls operate | the risk "before anyone did anything"; a historical state |
| **residual risk** | the assessment made assuming the listed controls operate as judged effective | inherent minus a number |
| **appetite / tolerance** | what the owner's authority permits them to accept | a threshold that decides anything by itself |
| **acceptance** | a dated decision by an owner within their authority to bear a risk as assessed, for a term | agreement that the likelihood is low; permanence; transfer of the risk to nobody |
| **risk owner** | the person or role accountable for the risk's treatment and acceptance | the assessor; the control owner; whoever raised it |
| **control owner** | the person accountable for a control operating | the risk owner |
| **treatment** | a chosen response: avoid, reduce, share, accept | a control (one kind of reduce) |
| **indicator** | a monitored observation chosen because its movement suggests an assumption is failing | the event; the likelihood; a trigger for automatic reassessment |
| **emerging risk** | a described possibility that somebody has raised and nobody with authority has yet assessed or owned | a low risk; an assessed risk without treatment |
| **reassessment** | a new assessment superseding an earlier one for the same risk | a correction of the earlier one |
| **register** | the dated record of risks, assessments, treatments, ownership and acceptance | the truth about the organisation's exposure |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The Risk That Never Happened

**Actors and things:** a warehouse on a flood plain, a risk ("river flooding closes the warehouse for three weeks") assessed likelihood 3 of 5 in 2021, its owner (the operations director), five years of dry seasons, a 2026 review meeting.

**Story:** In 2021 an assessor rated the flood risk 3 of 5 over a five-year horizon, citing the flood authority's map. Nothing has flooded. In 2026 the director asks for the rating to be lowered "since it never happened".

**Semantic question:** Is five years of non-occurrence evidence about the likelihood? It is evidence about outcomes over five years. The flood map is unchanged. Was the 2021 assessment wrong? What would a new assessment cite?

**Tempting collapse:** *absence of the event → the likelihood was overstated*, and its cousin, *observation of a period → prediction about the next*. The pack lets the non-occurrence be recorded as evidence with a stated bearing and refuses to let it lower a rating by itself.

### 2. The Low Risk That Happened

**Actors and things:** a data-centre cooling failure risk assessed "likelihood 1 of 5, consequence 4" in March by Neža, the failure that occurs in July, the incident team, an internal auditor asking why the rating was 1, the risk owner.

**Story:** Neža rated it low, citing the maintenance record and redundancy. In July the cooling fails; the redundancy also fails because of a shared power feed nobody had listed. The auditor writes "the March assessment was incorrect and must be corrected". The owner asks whether to change the March row.

**Semantic question:** Was the March assessment wrong? It rested on an assumption (independent redundancy) that was false, on evidence that did not reveal it. Judged against what Neža could see, it was a defensible judgement; judged against what is now known, its assumption fails. Which of those sentences goes in the register, and where?

**Tempting collapse:** *realised event → the assessment was wrong* (a rating of 1 does not mean 0), and *reassessment → restate the earlier row*. The pack records a July reassessment with the new evidence and leaves March as what was judged in March, with the failed assumption named.

### 3. The Sprinkler That Never Worked

**Actors and things:** a fire risk, an inherent assessment (consequence 5), a sprinkler system installed in 2023, a residual assessment after installation (consequence 3), the control owner (facilities), a 2026 inspection finding the system had been isolated at the valve since commissioning.

**Story:** After installation the assessor lowered the residual consequence to 3, on the assumption that sprinklers operate. In 2026 an inspector finds the valve closed since 2023. No fire occurred.

**Semantic question:** What was the residual risk between 2023 and 2026? The register said 3. The control never operated. Was the exposure 5 all along? Was the 2023 residual assessment wrong, or was it correct under an assumption that a different evidence stream should have tested?

**Tempting collapse:** *control installed → control effective → residual reduced*, folding three propositions into one row; and *inspection finding → rewrite the 2023 residual*. The pack keeps the control's existence, its effectiveness judgement (with evidence), and the residual assessment (with its assumption) as three dated things, and adds a 2026 reassessment rather than editing 2023.

### 4. Two Assessors, Two Matrices

**Actors and things:** a supplier-concentration risk, Ana (assesses likelihood 4, consequence 3), Blaž (assesses likelihood 2, consequence 5), the register that stores one score per risk, the owner, a board pack that shows a heat map.

**Story:** Both are competent, both cite the same evidence, and they weigh it differently. The register has one cell. The board pack shows 12 for one department and 12 for another that uses a different scale.

**Semantic question:** Is there a fact of the matter about the score? Who decides what the register shows, and does the register have to show the disagreement? What does 12 mean beside another 12 produced under a different scheme?

**Tempting collapse:** *score → measurement* (so the two must be averaged or one must be wrong) and *same number → same risk*. The pack keeps both assessments, records the owner's choice as a decision, and refuses cross-scheme comparison.

### 5. Accepted, Then the Owner Left

**Actors and things:** a regulatory-fine risk, its owner Marko (a director), Marko's written acceptance in January within his appetite, Marko's departure in April, his successor Tina, a September audit asking who currently accepts the risk.

**Story:** Marko accepted the risk in January. He left in April. Nothing in the register changed. Tina was never asked. The auditor asks whether the risk is currently accepted.

**Semantic question:** Does an acceptance attach to the person or to the office? Does it survive the person's departure? If it has no stated term, what is its term? Two readings are defensible: acceptance is an office's decision and stands until revisited; acceptance is a personal exercise of authority that ends with the authority. The register is silent.

**Tempting collapse:** *acceptance → permanent state of the risk*, and *owner departed → acceptance void*. The pack records the January acceptance as a fact with its author and authority, the April departure, and an *open question* about current acceptance, rather than resolving it by construction. This is the pack's deliberately ambiguous fable.

### 6. The Indicator Turned Red

**Actors and things:** a production-stoppage risk, its indicator ("supplier late deliveries per month", threshold 5), a month with 7 late deliveries, an automated dashboard that colours the risk red, the risk owner who has not reassessed, a manager who reports "the risk has materialised".

**Story:** The indicator crosses its threshold. The dashboard reddens the risk. A manager reports to the board that the risk has occurred. Production has not stopped.

**Semantic question:** What did the indicator observe? That an assumption (supplier reliability) may be weakening. Did the likelihood change? Only if somebody reassesses. Did the event occur? No.

**Tempting collapse:** *indicator breached → event occurred*, and *indicator breached → likelihood rose* without an assessment act. The pack records the observation, records that no reassessment has been made, and lets the dashboard say exactly that.

### 7. The Risk Nobody Owns

**Actors and things:** an analyst who identifies a possible new regulation, a draft register entry, no owner, a consequence field the analyst fills in with "high", a compliance director who says it is not her area, an operations director who says the same.

**Story:** The analyst raises an emerging risk and, to get it onto the register, rates its consequence high. Nobody with authority over the affected business has assessed or accepted it. It sits on the register with a score.

**Semantic question:** Is it assessed? The analyst has evidence and no authority to judge the consequence for a business they do not run. Is it owned? Is a score entered by someone without standing to judge it an assessment or a flag?

**Tempting collapse:** *raised with a score → assessed*, and *on the register → owned*. The pack distinguishes the act of identification (anyone), assessment (someone with the competence and standing to judge), and ownership (someone with authority to treat and accept), and renders the risk as IDENTIFIED, UNASSESSED, UNOWNED.

### 8. The Scenario That Became a Forecast

**Actors and things:** a scenario workshop ("if our main supplier fails in Q3, we lose 2 million"), the workshop record, a finance report that carries "expected loss from supplier failure: 2 million", the board.

**Story:** The scenario is conditional and its likelihood was never judged. Finance copies the consequence figure into a report as an expected loss. The board provisions for it.

**Semantic question:** What kind of proposition is "2 million"? A consequence under a stated condition. What is "expected loss"? A different proposition requiring a likelihood. Which record is the board's provision based on?

**Tempting collapse:** *scenario consequence → forecast*, and *forecast → expected value*. The pack keeps scenario, assessment and forecast as three kinds of statement and refuses to derive one from another without the missing judgement.

### 9. The Breach Next Door

**Actors and things:** a competitor's publicly reported data breach, our own data-breach risk assessed likelihood 2, an assessor who raises it to 4 citing the news, the owner who asks what changed about *us*.

**Story:** A competitor with a similar stack is breached. The assessor reassesses our likelihood upward, citing the event. Nothing about our systems has changed.

**Semantic question:** Is another organisation's event evidence about our likelihood? It is evidence about the class of organisation and the class of threat; its bearing on our instance depends on assumptions about similarity that the reassessment must state. It is legitimate evidence and it is not an observation of us.

**Tempting collapse:** *event elsewhere → our likelihood changed* without a stated bridge, and its opposite, *not our event → not evidence*. The pack asks for the evidence's provenance and the similarity assumption to be recorded on the reassessment.

### 10. Confidence Meant Three Things

**Actors and things:** a cyber risk assessed likelihood 3 with "confidence: medium", the assessor Jure, a reviewer, a control (an intrusion detection system) whose operating effectiveness has not been tested, threat intelligence of unknown provenance.

**Story:** The reviewer asks what "medium" is a confidence in. Jure says he meant the likelihood judgement, given thin evidence; the register template meant data quality; the control owner reads it as confidence that the control works.

**Semantic question:** What is a confidence a confidence *of*? Without an object it is a mood. With one it is a statement that can be challenged with specific evidence.

**Tempting collapse:** *a single confidence field → a property of the risk*. The pack requires each confidence to name its object and permits several on one assessment.

## D. Three hero fables

Selected: **2. The Low Risk That Happened**, **3. The Sprinkler That Never Worked**, **5. Accepted, Then the Owner Left**.

- **Fable 2** carries hindsight in its sharpest form. It forces "the assessment was defensible on its evidence" and "its assumption was false" to be two sentences, and it forces the register to add a reassessment rather than repair the past. Fable 1 is its mirror (non-occurrence) and travels with it.
- **Fable 3** carries the control, the effectiveness judgement, the assumption and the residual assessment as four things, and shows a register that quietly said 3 for three years while the exposure was 5. It is where "control introduced → hazard reduced" is most seductive.
- **Fable 5** is the deliberately ambiguous one. Whether acceptance belongs to a person or an office, and what its term is when unstated, is not something the register can settle. It tests whether the model can hold an acceptance as a fact, a departure as a fact, and "currently accepted" as an open question.

Together they cover time and hindsight (2), the control and assumption structure (3), and authority and responsibility (5). Fable 10 supports all three by giving confidence an object; fable 7 supports fable 5 by separating identification, assessment and ownership. Fable 8 is the pack's bridge to any forecasting discipline and would be the fourth.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 2**
- `realised event → assessment was wrong` (a rating of 1 is read as a promise of 0)
- `reassessment → restatement of the earlier assessment` (March is edited)
- `false assumption → negligent assessor` (a judgement is graded by the outcome, not by its evidence)
- `later evidence → evidence available then` (the shared power feed is read as something March should have known)
- `likelihood 1 → impossible` (the scale's lowest cell is read as certainty)

**Fable 3**
- `control installed → control operating` (existence is read as effectiveness)
- `residual = inherent − control` (residual is derived instead of judged)
- `inspection finding → 2023 residual rewritten` (the register is repaired)
- `assumption → fact` (the assessment's premise loses its status as premise)
- `no fire occurred → the residual was right` (fable 1's trap, applied to a control)

**Fable 5**
- `acceptance → permanent property of the risk`
- `owner departed → acceptance void` (or its mirror, `acceptance survives any change`)
- `acceptance by a person → acceptance by the organisation`
- `acceptance → likelihood reduced` (a decision about responsibility is read as a change in exposure)
- `open question → default answer` (the register resolves current acceptance by construction)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general risk knowledge.

- How likelihood and consequence combine into a score, and whether a score is ordinal, cardinal or neither. The pack says the score is the organisation's encoding and says nothing about a good one.
- Whether a likelihood is a probability with a calibrated meaning. Quantitative traditions treat it as one; none of the fables does, and the pack does not take a side.
- How several risks aggregate into a portfolio figure, and whether correlation between risks is representable.
- What appetite and tolerance are, beyond "what the owner's authority permits". No fable tests a threshold.
- Whether the same risk can have two owners, or an owner who is a committee.
- Whether an opportunity (an upside uncertainty) is a risk in this pack. No fable has one.
- How confidences on different components combine, or whether they should.
- Whether a risk can be closed, and whether a closed risk can be reopened. Fable 2's realised event becomes an issue; what happens to the risk row afterwards is not witnessed.
- Whether an indicator can be a control, or a control an indicator.
- Anything about "three lines of defence", assurance mapping, or who may audit the register.
- How the register treats a risk whose consequence falls on people outside the organisation (a safety or societal consequence). Every fable's consequence is the organisation's.
- Whether a scenario needs a likelihood to be recorded, or whether unquantified scenarios are legitimate register content (fable 8 says only that a scenario is not a forecast).

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md` and `corpus/negative-space.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `authority-class-and-strength-order` has FORECAST ("a projection forward, may be wrong without anything being broken") and SIMULATION ("what would follow from an input that is not real"). An *assessment* is neither: it is not a projection of what will happen and not a counterfactual; it is a judgement of possibility with a likelihood and a consequence. A *scenario* (fable 8) is close to SIMULATION. The precedent's negative space, "no seventh class for estimates, costs, probabilities", was a Situation Room board conclusion nobody challenged outside operations (Q9). This pack is that challenge. | appears to pressure |
| R1 ("a derivation is never stronger than its weakest input"): every assessment here rests on evidence and assumptions and is *weaker* than its evidence in one sense (a judgement) and *stronger* in another (it commits to a consequence no single piece of evidence states). Fable 9 derives a reassessment from an event elsewhere plus a similarity assumption. R1's tiers do not describe that move. | appears to pressure (R1 is already recorded as a policy, not a law) |
| `record-time-vs-occurrence-time` and the knowledge reading: fables 1, 2 and 3 all need "what was judged in March, on what was visible in March" to remain answerable after July. | appears to support |
| `decision-judged-at-the-time`: fable 2 is the same principle applied to a judgement instead of a decision, and fable 5 applies it to an acceptance. The precedent's "authority verified against the grant as it then stood" is fable 5's question about Marko. | appears to support |
| `corrections-never-overwrite`: reassessment supersedes and March stays. The author-only half is pressured: in fables 2, 4 and 7 an owner, a reviewer or an auditor produces the superseding assessment, not the original assessor, and it is not a "claim" in the precedent's sense. | supports the supersede half; appears to pressure the author-only half |
| `received-assessment-before-produced` requires confidence as `{ value, of }`. Fable 10 is exactly this requirement arrived at independently, from a register template rather than from a received ETA. If this pack becomes a corpus it would be a second, unrelated witness for that low-confidence precedent, and for Q20. | appears to support |
| `concern-identity-vs-evidence` ("identity stable while evidence moves"): a risk persists across assessments; the assessments move. | appears to support |
| The Situation Room refusal "a severity, priority or urgency score stored as data" and `several-facts-not-one-status`: this pack *does* store ratings. But a rating here is an authored judgement by a named assessor at a date, not a derived summary of independent facts. The precedent refuses *derived* summaries stored as data; a rating is an act. The two are not in conflict once that is seen, but an extractor reading "score" will see one. | superficially similar but semantically different |
| `evidence-is-a-relation`: evidence bears on an assessment's components (likelihood, consequence, assumption, control effectiveness) rather than on one proposition; fable 9's evidence bears through a stated bridge. The relation shape holds; the assurance pack's stance "one contradiction makes DISPUTED" is not this pack's; assessors weigh. | supports the relation; contradicts the pack stance |
| `kinds-of-absence` and `silence-is-the-product`: fable 1's "no flood in five years" is an absence that is *evidence with a bearing*, not a kind of missing value. Fable 7's UNASSESSED and UNOWNED are absences of acts, not of values. The library's kinds do not name either. | superficially similar but semantically different |
| `authority-bounded-by-source-domain`: fable 7 asks who has standing to *judge* a consequence, which is a third thing beside owning and observing. The analyst observes the regulation and has no standing to assess the business consequence; the director has standing by role. | appears to pressure (Q16, in a non-legal form) |
| Q12 (first person): every fable is written from inside the organisation that bears the risk. The pack shares the corpora's assumption and adds no evidence about it. | no evidence yet |
| `subject-reference` (type inside identity): an emerging risk that becomes an assessed risk that becomes an issue is one thing changing kind (fable 6, fable 7). | appears to pressure (Q13) |
| `claim-vs-record-of-assertion`: fable 6's "the risk has materialised" is an assertion by a manager; the indicator observation is the record; the production stoppage is the proposition. | appears to support |

## H. Extraction risks

Ways this pack could mislead extraction if it is later turned into a corpus.

- **Numeric matrices pretending to be universal.** Every fable uses a 1 to 5 scale because that is what most registers do. The pack says the scale is an encoding, but an extractor who sees five fables with `likelihood: 3` will infer a type. The scale must be treated as domain data, not vocabulary.
- **One tradition.** This is qualitative enterprise risk management with a register, an owner and a board. Quantitative traditions (loss distributions, calibrated probabilities), project risk management (schedule risk), and safety risk assessment differ in what likelihood *is*. The pack's refusal to make likelihood a probability is a stance of one tradition and not a discovery.
- **Hindsight in the author.** Fables 2 and 3 were written knowing the outcome. A natural precedent would be an assessment written before its event by somebody who did not know how the story ended.
- **Every fable is designed.** Each was written to force a distinction the author already held, and under the corpus's own rule that makes it weak evidence for the concept it was built around.
- **An owner always exists.** Except in fable 7, ownership is assumed. Domains where accountability is diffuse would not share this.
- **The organisation as the only party that suffers consequences.** No fable has a consequence borne by the public, a customer or an employee, which is where risk management meets safety and administrative law and stops being self-contained.
- **Confidence as a word.** Fable 10 exists because "confidence" is used loosely; an extractor might read the pack's `{ value, of }` shape as settled when it is a demand the fable makes and the pack's own registers usually fail.
