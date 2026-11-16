# Pack draft: Safety & Incident Learning

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: learning from accidents, incidents, near misses and unsafe conditions in organisations that operate hazardous processes, as practised by investigators whose reports are meant to change conditions rather than to find a culprit. The pack adopts the systems standpoint (an event arises from many interacting conditions and no unique root exists) and records the single-probable-cause tradition as a different, live tradition. See section I.
The author of this pack is assumed never to have seen the other packs.

**Note on lineage inside this repository.** A first-wave draft, [Safety & Incident Investigation](safety-incident-investigation.md), was written earlier on the same day by the same author before the research recorded in section I was done. This draft was not written independently of it and the two count as one family for any evidence purpose. Which of the two to keep is a decision for the maintainers; this one follows the second-wave specification.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **The purpose of learning from an incident is to change future conditions.** Allocating blame or liability is a different process with different standards of evidence and different consequences. This pack records that such processes exist and act on the same events; it does not perform them, and nothing it produces is a finding of fault.
2. **An unsafe condition is a state; an incident is an occurrence; harm is an outcome.** A hazard exists before, during and after any event. Whether an occurrence produced harm depends on circumstances the occurrence did not control, so a near miss and an injury can be the same occurrence with different exposure on the day.
3. **The last human action before harm is where an investigation starts, not where it ends.** "Human error" names a point in the story; it explains nothing. The question is why the action made sense to the person at the time, given what they saw, knew and were expected to do.
4. **Causation in an incident is a set of conditions that were together sufficient.** No single condition is "the" cause except by a choice the investigation makes and should state. A rule violation is a fact; it becomes part of an explanation only when the investigation shows how it entered the sequence and why the rule was not holding.
5. **A barrier is an expectation about how harm is prevented.** Whether it was present, whether it functioned on the day, and whether it was adequate are three findings with three different corrective consequences.
6. **Responsibility and causation are different questions.** A deliberate act is a fact that no systemic explanation erases; a systemic condition is a fact that no deliberate act erases. The pack records both and lets a different process decide culpability.
7. **A recommendation is a hypothesis about the future.** A corrective action is verified by evidence about the condition it was meant to change, not by the absence of recurrence, which is evidence about outcomes over a period and about reporting.
8. **The first account of an incident is almost always partly wrong, and its wrongness is recorded, not repaired.** Reports are dated and superseded; actions taken on an earlier report were taken on it and stay linked to it.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **occurrence (event)** | something that happened at a place and time, whether or not anyone saw or reported it | the report; the incident record; the harm |
| **incident** | an occurrence arising out of work that resulted in, or could have resulted in, injury or ill health (following ISO 45001's usage) | the harm; "a minor event"; an accident (which is an incident in which harm occurred) |
| **accident** | an incident in which injury or ill health actually occurred | an unforeseeable event; an incident with no harm |
| **near miss** | an incident in which no injury or ill health occurred though it could have | a lesser kind of event; evidence that conditions are safe |
| **harm** | injury, ill health, damage or loss actually suffered | the incident; the hazard; the potential consequence |
| **hazard** | a source with the potential to cause harm | the incident; the risk assessment of it; the date somebody noticed it |
| **unsafe condition** | a state of the workplace, equipment, procedure or organisation in which a hazard is not adequately controlled | an unsafe act; a violation |
| **exposure** | who or what was within reach of the hazard when the occurrence happened | the hazard; the harm |
| **barrier (safeguard)** | a physical, procedural or organisational measure intended to prevent an occurrence or limit harm | proof that it worked; proof that it was present on the day |
| **barrier state (on the day)** | present or absent; functioned, failed or was defeated; adequate or inadequate for the occurrence | a single pass/fail; the barrier's design intent |
| **human action** | what a person did or did not do at a point in the sequence, described without evaluation | "error"; "the cause"; a violation |
| **error** | an action that did not go as the person intended (a slip or lapse) or an intended action based on a mistaken understanding (a mistake) | a violation; a character trait; an explanation |
| **violation** | a deliberate departure from a rule or procedure | recklessness; sabotage; an explanation of why harm resulted; proof the rule was adequate |
| **deliberate act** | an action the person chose to take knowing it departed from what was expected | culpability (which needs a standard the investigation does not hold) |
| **local rationality** | the reasons the action made sense to the person at the time, on what they saw, knew and were expected to do | an excuse; hindsight's "they should have known" |
| **system condition** | a feature of design, staffing, procedures, goals, supervision, maintenance or organisation that shaped the action or the barrier state | background; a cause by itself |
| **latent condition** | a system condition present before the occurrence, often for a long time, that became consequential on the day | something created by the occurrence; a hidden defect nobody could have found |
| **contributing factor** | a condition the investigation finds to have made the occurrence more likely or more severe | a sufficient cause; a blame assignment; a root cause |
| **causal hypothesis** | a proposed account of how the conditions combined, held by someone, awaiting evidence | a finding; the investigator's preference |
| **causal finding** | the investigation's stated account, under its method, of which conditions combined and how, with the evidence and the confidence for each | the truth; the only possible account |
| **causal model** | the structured form the account takes (a barrier diagram, a control-structure analysis, a timeline with designated causes), which shapes which findings can be expressed | the event; the truth about the event |
| **root cause** | the condition at which an investigation, under its method, chose to stop asking why | a property of the world; the deepest or only cause |
| **investigation** | a bounded inquiry with a mandate, scope, method and closure | the truth; the report document; a disciplinary inquiry |
| **mandate** | who commissioned the investigation, what it may examine, and who may close it | the investigators' competence; authority to discipline |
| **evidence** | physical items, instrument records, documents and testimony admitted by the investigation, each with who produced it and when | a hypothesis; a finding; the report |
| **report (initial, interim, final)** | a dated account issued by the investigation at a stage; each is kept | the truth; a replacement of earlier reports |
| **recommendation** | the investigation's proposal for a change, addressed to somebody with authority to make it | a corrective action; evidence that a cause was established |
| **corrective action** | a change made to remove or control a condition the investigation found | proof of the finding; proof of effectiveness |
| **preventive action** | a change made to a condition found elsewhere before it produces an occurrence | a corrective action |
| **verification of effectiveness** | a later, separate check that the action changed the condition it targeted | completion of the action; absence of recurrence |
| **recurrence** | a later occurrence with the same conditions | proof the action failed (it may be); a different occurrence with a similar outcome |
| **learning** | a change in what the organisation knows, expects or does, traceable to an investigation | the report being filed |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. Two Identical Buttons

**Actors and things:** Sanja (a process operator), a control panel with a DRAIN button and a VENT button of the same shape, colour and size, positioned next to each other, a solvent spill on 4 February, an investigation that concludes "operator error: pressed DRAIN instead of VENT" and retrains Sanja, Damir (a different operator, different shift) who presses DRAIN instead of VENT on 19 March, the panel's design drawing from 2009.

**Story:** The first investigation identifies the action, names the person, retrains her and closes. Six weeks later a second operator makes the same action. The panel is unchanged. The second investigator finds that the two buttons cannot be told apart without reading the label, and that the label is above the operator's eye line.

**Semantic question:** What did the first investigation find? A human action (correct), described as a cause (a choice), explained as an error (a label), and treated with retraining (an action addressed to the person, not to the condition). What condition produced the action? Two indistinguishable controls. Did the retraining remove it? It did not touch it. What is the second occurrence evidence of? The condition, not of Damir.

**Tempting collapse:** *last human action → the cause*, *retraining → condition removed*, *"operator error" → an explanation*, and *second occurrence → second operator's error*. The pack records the action, the condition, the finding's stopping point, and the corrective action's target, and shows the action targeted a person while the condition was in the panel.

### 2. The Board Wants a Name

**Actors and things:** a racking collapse in a distribution warehouse that kills a picker, Boštjan (a forklift driver who clipped an upright at walking speed minutes before), the warehouse-management system that had allocated 40% more load than the rack's rated capacity for eight months, three damaged uprights reported in the maintenance system and not repaired, no column guards, a board that asks the investigator "who is responsible", the investigation.

**Story:** The board wants an accountable person. The evidence shows the rack was loaded beyond its rating by a planning rule, had known damage, and had no protection; a contact at walking speed was a normal event that on this day was the last one. Boštjan's contact is a fact in the sequence.

**Semantic question:** What does the evidence support? A set of conditions (overload, unrepaired damage, absent protection, routine contacts) that were together sufficient. Is Boštjan's contact a contributing action? Yes. Is it the cause? Only if the investigation chooses to stop there, against the evidence that identical contacts had occurred without collapse. What does the board's question ask for? A different process.

**Tempting collapse:** *the organisation needs an accountable person → the last actor becomes the cause*, and *system explanation → nobody did anything*. The pack records the board's request as a request, the contact as an action with its local rationality, and the conditions as findings, and refuses to let the investigation's output be a name.

### 3. The Bypass Was Deliberate

**Actors and things:** Marko (a maintenance technician), a light curtain on a packaging line, a jumper wire Marko fitted to defeat it on 2 May so the line would run without stopping, a production target raised 20% in April, a supervisor who told the crew "I do not want to see the line stopped again", Ana (a packer) whose hand is crushed on 9 May, the investigation.

**Story:** Marko deliberately defeated the barrier. He did it under a target that could not be met with the curtain functioning, after a supervisor's instruction whose meaning everyone understood, on a line where stoppages had been penalised. The barrier was present, was defeated, and would have been adequate.

**Semantic question:** Is the production pressure a finding? Yes, with evidence. Is the deliberate act a finding? Yes, with evidence, and it was deliberate. Does either cancel the other? No. What does the barrier state say? Present, defeated on 2 May by a named person, adequate. What does the investigation say about culpability? Nothing; that is another process with its own standard.

**Tempting collapse:** *systemic pressure → no deliberate act* (the individual disappears into the system) and *deliberate act → the sole cause* (the system disappears into the individual), plus *deliberate → reckless* (the investigation assigns a culpability category it has no standard for). The pack records both facts, dates the defeat as an event with an actor, and leaves culpability to whoever holds the standard.

### 4. Zero Harm, Same Occurrence

**Actors and things:** a mobile crane lifting steel sections over a walkway, a load that swings across the walkway on Monday when nobody is on it, the same lift plan and the same swing on Friday when Tomaž is on the walkway and suffers a fractured shoulder, the Monday near-miss report (filed, low priority), the Friday accident report (high priority), the site manager.

**Story:** The conditions on Monday and Friday were identical: the same exclusion zone that did not cover the walkway, the same lift plan, the same wind. The difference is who was standing there.

**Semantic question:** What distinguishes the two occurrences? Exposure and outcome. What distinguishes the two unsafe conditions? Nothing. Was Monday's event less serious? Its outcome was; its condition was not. What should Monday's report have changed?

**Tempting collapse:** *severity of outcome → severity of condition*, *near miss → lesser event*, and *no harm → conditions were adequate*. The pack records the condition once, the two occurrences with their exposure, and the outcomes separately, and lets the Monday report carry the same condition as the Friday one.

### 5. The Rule Was Violated

**Actors and things:** a confined-space entry into a mixing tank without a permit, Jure (overcome by fumes, rescued), the permit-to-work procedure (a permit takes three hours to obtain), the supervisor who routinely waived permits for "quick jobs", the entry log (60% of entries in the past year had no permit), the investigation's first draft: "cause: failure to follow permit procedure".

**Story:** The violation is a fact. The draft names it as the cause. Interviews show the rule was not holding for most entries, that the people who managed the rule knew, and that following it made the job impossible in the time allowed.

**Semantic question:** Does the violation explain the occurrence? It says that a rule existed and was not followed on the day. It does not say why the rule was not holding, and the evidence says the rule had not been holding for a year. What is the procedural barrier's state? Present, not functioning as a matter of routine, and, as designed, inadequate to the work. What would "follow the procedure" as a corrective action change?

**Tempting collapse:** *rule violated → explained*, *violation → the person's cause*, and *reinforce the rule → condition addressed*. The pack records the violation as a fact, the routine non-compliance as a system condition with evidence, and the rule's design as a barrier finding, and keeps them apart.

### 6. No Recurrence in Two Years

**Actors and things:** a scaffold collapse in 2024, a corrective action (a new pre-use inspection checklist), two years without a scaffold collapse, a management review that records the action as "verified effective", the checklist completion rate (31% of erections), the project that used most of the site's scaffolding and ended in 2025.

**Story:** The action was completed. No collapse followed. The review verifies effectiveness on that basis. The checklist is rarely completed, and the scaffolding exposure fell by two thirds when the large project ended.

**Semantic question:** What is two years without a collapse evidence of? Outcomes over a period, with reduced exposure, and reporting. Is it evidence that the checklist changed the condition (scaffolds erected without inspection)? The completion rate says the condition largely persists. What would verify the action? Evidence about erections and inspections, not about collapses.

**Tempting collapse:** *no recurrence → action effective*, *action completed → condition changed*, and *outcome data → condition data*. The pack requires verification to name the condition it examined and the evidence about that condition.

### 7. Three Causal Models

**Actors and things:** a runaway reaction in a batch reactor (no injuries, a vessel lost), a barrier analysis (cooling failed, high-temperature interlock set too high, relief undersized), a control-structure analysis (the interlock setpoint had been raised to reduce nuisance trips after a recipe change, and nobody had authority to check the setpoint against the new recipe), a sequence timeline with a designated probable cause (the cooling-water valve stuck), three reports, the plant manager who must choose actions.

**Story:** All three analyses use the same evidence and none contradicts it. Each is a legitimate method. Each yields different recommendations: replace the valve; resize relief and reset the interlock; create an authority for setpoint changes.

**Semantic question:** Is there one true causal account? There is one occurrence and there are three coherent models of it, each shaped by its method. Are they competing hypotheses? Not about the facts; about which conditions to make salient. Can the organisation act on all three? Yes, and it should know that "the cause" in the third report is a designation made by that report's method.

**Tempting collapse:** *one causal model → the truth*, *models differ → one is wrong*, and *probable cause designated → other conditions are not causes*. The pack records the models as models, each with its method, and the findings as findings of a model.

### 8. The First Report Was Wrong

**Actors and things:** an initial report filed within 24 hours ("worker fell from a stepladder"), the regulator (notified on that basis), a corrective action started the same week (ladder training for the crew), CCTV footage recovered on day 9 showing a bracket falling from a mezzanine and striking the worker, who then fell, the final report on day 40, the training that has already been delivered.

**Story:** The initial account was the best available on day 1 and it was wrong about the mechanism. The regulator, the training programme and the site briefing all ran on it. The footage changes the sequence and the conditions.

**Semantic question:** What is the initial report now? A dated account, superseded, on which specific actions were taken. What happens to the ladder training? It was delivered on a superseded account; whether it was useful is a separate question; it is not undone by the footage. What does the regulator hold? Two notifications, dated.

**Tempting collapse:** *new evidence → overwrite the first report*, *first report wrong → actions on it never happened*, and *day-9 evidence → the mechanism was unknown until day 9* (it was unrecorded, not unknowable). The pack keeps the initial report with its date and its dependants, and adds the final report beside it.

### 9. The Barrier That Existed on Paper

**Actors and things:** an isolation procedure (lock-out, tag-out) for a conveyor, a permit that was issued and signed, an electrician injured when the conveyor started, the procedure text (which requires locking the isolator but not verifying that the circuit is dead), a second feed the drawing did not show, the investigation.

**Story:** The barrier was present. It functioned as written: the permit was issued, the isolator was locked. It was inadequate: the procedure did not require a verification step that would have found the second feed.

**Semantic question:** What is the barrier's state? Present, functioned, inadequate. What would "present" alone have said? That a procedure existed. What would "failed" have said? That someone did not follow it, which is false. Which corrective action follows from "inadequate" rather than from either of the others?

**Tempting collapse:** *barrier present → barrier adequate* and *harm occurred → barrier failed* (in the sense of not being followed). The pack requires the three-part barrier state and derives the corrective action's target from it.

### 10. Contributing, and Culpable?

**Actors and things:** Petra (a supervisor) who signed a risk assessment two years ago that omitted a fall-from-height hazard on a platform, a contractor injured in a fall from that platform, the investigation (which finds the omission to be a contributing condition among five), the organisation's disciplinary process (which asks the investigation whether Petra "caused" the injury), a just-culture policy that distinguishes error, at-risk behaviour and reckless behaviour and requires a standard the investigation does not apply.

**Story:** The omission is real and contributed. So did an unguarded edge, a missing permit, a contractor induction that did not cover the platform, and a target that put the work at night. The disciplinary process wants a yes or no about Petra.

**Semantic question:** Can the investigation say the omission was a contributing condition? Yes, with evidence. Can it say the omission was a cause? Only by a stopping rule it would have to choose and state. Can it say whether Petra was culpable? No: that requires a standard about what she knew, what a competent supervisor would have done, and what the organisation expected, applied by a process with that mandate. Two years upstream, was the omission too remote to count? The pack has no rule for remoteness and does not invent one.

**Tempting collapse:** *contributing → culpable*, *contributing → cause*, *investigation finding → disciplinary finding*, and *two years earlier → too remote by default* (or its mirror, *signed → responsible for everything omitted*). The pack records the contributing condition with its evidence, the disciplinary process's question as a question addressed to a different process, and culpability as OUTSIDE THE MANDATE rather than as yes or no. This is the pack's deliberately ambiguous fable.

## D. Three hero fables

Selected: **1. Two Identical Buttons**, **3. The Bypass Was Deliberate**, **10. Contributing, and Culpable?**

- **Fable 1** carries the pack's central move from action to condition. It shows a correct identification of the action, a finding that stopped at it, an action that targeted the person, and a second occurrence that exposes the untouched condition. It is the required example and the most common shape of failed learning.
- **Fable 3** carries principle 6 in the form most likely to be flattened: a deliberate act inside a system that made the act likely. Both are findings, both have evidence, neither cancels the other, and the pack refuses the culpability category while recording the deliberateness. It is the required case where a systemic explanation must not erase an individual's deliberate action.
- **Fable 10** is the deliberately ambiguous one. The investigation can say "contributing" and cannot say "culpable" or, without a stated stopping rule, "cause"; the organisation's question belongs to a process with a standard the investigation does not hold. It tests whether the model can record a contributing condition, a question from another process, and OUTSIDE THE MANDATE without resolving it.

Together they cover action versus condition (1), the coexistence of individual and system findings (3), and the boundary between causation and responsibility (10). Fable 2 (the board wants a name) is the required case of a system explanation against a demand for a person and is the natural companion to fable 3; it is not a hero only because fable 3 carries the harder version. **Fable 6** is the fourth to add: verification of effectiveness against the seduction of no recurrence is the pack's temporal claim and no hero carries it. Fable 8 supports fable 6 by dating reports and the actions taken on them; fable 9 supports fable 1 by giving barriers their three-part state; fable 7 is the pack's admission that its own causal accounts are models.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `last human action → cause`
- `retraining → condition removed`
- `"operator error" → explanation`
- `second occurrence → second operator's error`
- `identical controls → not a finding` (the condition is recorded nowhere)
- `finding closed → condition closed`

**Fable 3**
- `production pressure → no deliberate act`
- `deliberate act → sole cause`
- `deliberate → reckless` (the investigation assigns a culpability category)
- `barrier defeated → barrier absent` (who, when and why are lost)
- `supervisor's instruction → not evidence` (an organisational condition is dropped as hearsay)

**Fable 10**
- `contributing → culpable`
- `contributing → cause`
- `investigation finding → disciplinary finding`
- `two years upstream → too remote` by default, or `signed → responsible for all omissions` by default
- `OUTSIDE THE MANDATE → no` (the model answers the disciplinary question by silence)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general safety knowledge.

- Any culpability standard: what makes an act an error, at-risk behaviour or recklessness; when discipline is appropriate. Fable 10 names a just-culture policy as existing and applies none of it.
- Legal duties, liability, and what regulators require. Fable 8 has a regulator notified and says nothing about the notification's rules.
- Severity classification of incidents or of hazards.
- Whether a near miss and an accident are one concept with an outcome field or two. The vocabulary follows ISO 45001 in treating both as incidents, and no fable tests the boundary case (a near miss with property damage, an ill-health case with no occurrence).
- Any ratio between near misses and accidents, or any statistical use of counts. Fable 6 uses a count only to say what it does not show.
- Which causal method is right. Fable 7 shows three and ranks none.
- Who may close an investigation, and how a mandate is established.
- What makes a barrier "adequate" before an occurrence. Fable 9 finds inadequacy after the fact only.
- How many contributing conditions an investigation should find, and whether remoteness in time or organisation limits them. Fable 10 raises remoteness and refuses a rule.
- Learning from success (what usually goes right). Every fable starts from an occurrence; the pack does not claim that is the only way to learn.
- Whether learning transfers across sites, and what a preventive action elsewhere is evidence of.
- Human-factors taxonomies beyond the error/violation split needed by fables 3 and 5.
- Incentives for and barriers to reporting. Fable 4 has a low-priority near-miss report and does not ask why it was low priority.
- Whether an occurrence with exposure only to property or environment is an incident in this pack's sense.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `reference-resolution-and-causation` ("correlation is not causation; CAUSED_BY only by a demonstrating method with a basis"): principles 3 and 4 and fables 1, 2 and 5 are the same refusal from a second, unrelated discipline. | appears to support the refusal |
| The same precedent models a cause as a link with a method and a basis. Here a causal finding is the output of an investigation under a method (fable 7), with a stopping rule (fable 10) and a barrier state (fable 9), and can be one of several legitimate models of one occurrence. A link that says A CAUSED_BY B with a basis cannot say "under a barrier model" or "the third report's designated probable cause". | appears to pressure |
| The same precedent accepts MANUALLY_ENTERED as a method that may state CAUSED_BY. In this pack an investigator writing "cause: operator error" (fables 1, 5) is exactly the collapse the pack exists to refuse, and the precedent's own limitation ("the guard checks method, not standing") names the gap. | appears to contradict, for this domain |
| The Situation Room sentence "observation, claim and diagnosis are three things" and `claim-vs-record-of-assertion`: fable 8's initial report is a claim about mechanism with a record; the footage is an observation; the final report a finding. | appears to support; adds stages |
| The library's concern lifecycle refuses every transition out of RESOLVED and `negative-space.md` defers a REOPENED state because no scenario produced one. Fable 8's superseded report and any recurrence (fables 1, 6) are that scenario. | appears to pressure |
| `corrections-never-overwrite`: fable 8 keeps the initial report with its dependants; a later report supersedes. The author-only half is contradicted: the final report is issued by an investigation that may not be the author of the initial one, and a second investigation under another mandate (fable 7) supersedes nothing and stands beside. | supports the supersede half; appears to contradict the author-only half |
| `decision-judged-at-the-time`: the ladder training (fable 8) and the retraining (fable 1) were decided on what was then found; the pack keeps them linked to the report they rested on and does not void them. | appears to support |
| `several-facts-not-one-status`: the barrier state (present / functioned / adequate) in fable 9 is three facts that a single "barrier failed" collapses, and the precedent's refusal of a stored summary word is exactly this. | appears to support |
| `record-time-vs-occurrence-time`: fable 8's mechanism was unrecorded until day 9 and not unknown in the world; fable 4's condition existed on Monday and was recorded as low priority. The knowledge reading is the core's. | appears to support |
| Q17 (exact occurrence only) and Q5 (activity and observation on one spine): an unsafe condition (fables 4, 5, 9) is a *state* with a start that may be "since 2009" (fable 1's panel) or "for eight months" (fable 2's overload); the kernel's `Instant`-stamped event spine cannot hold a condition. | appears to pressure |
| Q19 (provenance is one hop): a supervisor's instruction reported by the crew (fable 3), a maintenance record of unrepaired damage entered by someone else (fable 2). The evidential chain is a chain. | appears to pressure |
| R1 ("a derivation is never stronger than its weakest input"): a causal finding built from testimony, logs and drawings is more supported than any one of them; three causal models (fable 7) over the same evidence are each as strong as their method allows and R1 has no way to say so. Already recorded as a policy, not a law. | appears to pressure |
| `authority-class-and-strength-order`: a causal finding, a barrier state and a recommendation are none of the six classes. A recommendation in particular is a hypothesis about the future that is neither FORECAST (what will happen) nor SIMULATION (what would happen under an unreal input). | appears to pressure (Q9, Q15) |
| `evidence-is-a-relation`: testimony, footage and logs bear on hypotheses, the relation shape holds. The assurance pack's stance "one contradiction makes DISPUTED" is contradicted: the footage in fable 8 does not dispute the initial report; it supersedes it after weighing. Already recorded as a stance. | supports the relation; contradicts the stance |
| `authority-bounded-by-source-domain` and Q16: an investigation's findings about people it neither owns nor observed rest on a mandate, and Boštjan is authoritative that he clipped the upright and a claimant about why the rack fell. The two-source enumeration does not reach the mandate. | appears to pressure (Q16) |
| `event-origin-taxonomy` and the shared assumption "humans are named": principle 1 and fable 2 sit exactly where a reporting system must record a human action without naming a culprit, and where a confidential near-miss report has an actor who must not be recorded. The grid's `requiresActor` cell is that pressure. | appears to pressure |
| `kinds-of-absence` and `silence-is-the-product`: fable 6's "no recurrence" and fable 4's low-priority report are silences that mean "no outcome with reduced exposure and thin reporting", which none of the library's kinds names. | superficially similar but semantically different |
| `accountability-register-and-nobody`: the board's demand for a name (fable 2) is a demand that the register never answer NOBODY. The pack's answer is that the register is the wrong instrument for the question. | superficially similar but semantically different |
| Q12 (first person): the pack is written from inside the operating organisation, but an investigation under an independent mandate (fable 7's external analyses, and the tradition in section I) is a third party to the organisation whose conditions it finds. Partly first-person. | no evidence yet |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Intellectual lineage.** The pack takes the systems standpoint (Reason's latent conditions, Dekker's "new view" and local rationality, Leveson's inadequate-control view, Hollnagel's Safety-II as an unrepresented neighbour). The single-probable-cause tradition, which is how a major transport-safety board still writes its findings, is recorded and not adopted. An extractor who reads the pack as "how safety works" will inherit one side of a live disagreement.
- **Designed fables.** Every fable was written by someone who already held the distinction it forces and who planted the second operator, the recall of the target, the CCTV footage. Naturally occurring evidence (published investigation reports read before their conclusions, real near-miss registers) would be stronger, and this discipline publishes a great deal of it.
- **Hindsight.** The genre is narrated from after the outcome. Fable 8 is explicitly about that and every other fable quietly benefits from it: the author knows the buttons are identical before the second operator presses one.
- **Industrial-plant setting.** Presses, tanks, cranes, racks, conveyors, reactors. Healthcare, aviation, rail, maritime and software incident review share the semantics and differ in evidence types, mandates and vocabulary. Aviation, in particular, has an international convention on the purpose and independence of investigations that no fable here uses.
- **A formal investigation with a mandate is assumed.** Small organisations, and most software incidents, are reviewed informally; "mandate", "closure" and "supersession" may not exist there as acts.
- **Blame-free framing imported as semantics.** The pack refuses culpability categories. That is a stance about the investigation's role, not a claim that culpability is not a semantic concept; fable 10's disciplinary process shows it is. An extractor might read "the pack has no blame" as "blame is not modelled anywhere".
- **Barrier vocabulary is bow-tie lineage.** "Barrier", "present/functioned/adequate" and "defeated" come from one family of methods. Fable 7 shows that a control-structure method would not describe the same occurrence in those terms.
- **Vocabulary that looks universal because every fable uses it.** "Condition", "contributing factor" and "corrective action" recur in all ten and would be over-counted as witnessed by a corpus built from these fables alone.
- **Missing kinds of actor and institution.** No regulator with rules, no insurer, no court, no trade union, no injured party as a participant in the investigation, no manufacturer of the equipment. All of them shape real investigations.
- **Quantitative absence.** No rates, no ratios, no thresholds. Safety management systems run on them and the pack says only what counts do not show.
- **"Recommendation is a hypothesis about the future" is the pack's formulation.** It is consistent with the sources' insistence on verifying effectiveness and is not stated by any of them in that form.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- ISO 45001:2018, *Occupational health and safety management systems*, clause 3 definitions as reported in secondary summaries (the standard's text is not freely available): an incident is an occurrence arising out of or in the course of work that could or does result in injury and ill health; an accident is an incident in which injury or ill health occurs; an incident without injury or ill health may be called a near miss. Influenced the vocabulary entries for incident, accident and near miss, and fable 4.
- ICAO Annex 13, *Aircraft Accident and Incident Investigation*: the sole objective of an investigation is the prevention of accidents and incidents; it is not the purpose of the activity to apportion blame or liability. Influenced principle 1 and the mandate concept. The aviation setting itself is not used in any fable.
- The United States National Transportation Safety Board's practice of adopting a *probable cause* with separately listed *contributing factors*, as described in secondary analyses; and the practice of other boards (the Canadian board's "findings as to causes and contributing factors", from prior familiarity) that do not designate a single probable cause. This is the disagreement fable 7's third model represents. Recorded as a tradition, not adopted.
- J. Reason, *Human Error* (1990) and *Managing the Risks of Organizational Accidents* (1997), from prior familiarity and secondary summaries: active failures and latent conditions; the error/violation distinction (slips, lapses, mistakes; routine, situational and exceptional violations). Influenced the vocabulary entries for error, violation and latent condition, and fables 3 and 5.
- S. Dekker, *The Field Guide to Understanding Human Error* (3rd ed., 2014), from secondary summaries and prior familiarity: hindsight bias, the "old view" versus "new view" of human error, local rationality, and the warning against counterfactual "should have" reasoning. Influenced principles 3 and 8 and fables 1, 2 and 8.
- N. G. Leveson, *CAST Handbook: How to Learn More from Incidents and Accidents* (2019) and *Engineering a Safer World* (2011): accidents as the result of inadequate control rather than a chain of events; the rejection of a unique root cause; the control-structure analysis that appears as fable 7's second model. Influenced principle 4, the vocabulary entry for causal model, and fable 7.
- E. Hollnagel, *Safety-I and Safety-II* (2014): learning from what goes right as well as what goes wrong. Recorded in negative space as an unrepresented neighbour; no fable adopts it.
- D. Marx, *Patient Safety and the "Just Culture"* (2001), from prior familiarity: the human error / at-risk behaviour / reckless behaviour distinction that fable 10's disciplinary process would apply. The pack names the standard and does not apply it.
- H. W. Heinrich's accident triangle (1931) and its critiques (F. Manuele, 2011), from prior familiarity: the claim of a fixed ratio between near misses and injuries. Deliberately excluded and recorded in negative space.

**Terminology on which sources disagree**

- "Root cause": root-cause-analysis traditions treat it as discoverable; systems traditions treat it as a stopping rule or reject it. The pack adopts the stopping-rule reading.
- "Probable cause" (one designated cause plus contributing factors) versus "findings as to causes and contributing factors" (no designation). Fable 7 represents both.
- "Incident" and "accident": ISO 45001 makes accident a kind of incident; older usage makes "accident" the unforeseeable one and some regulators use "incident" only for events without injury. The pack follows ISO 45001.
- "Near miss", "near hit", "close call" are synonyms in ISO 45001's note and are distinguished by some organisations by property damage or by proximity. The pack uses one term and does not test the boundary.
- "Barrier", "safeguard", "control", "defence", "layer of protection": near-synonyms from different method families. The pack uses "barrier" and notes the lineage in section H.

**Important traditions not represented**

Aviation safety management as an operating system; healthcare incident review (root cause analysis and action, patient-safety reporting); rail and maritime investigation bodies; software incident review and blameless post-mortems; Safety-II and resilience engineering as a learning practice; criminal and regulatory investigation of the same events; the injured party's and the workforce's participation in investigations.

**Deliberate choices made by this pack**

- The systems standpoint: many conditions, no unique root, "root cause" as a stopping rule.
- Deliberate acts are recorded as facts with actors and dates and are never assigned a culpability category.
- Barrier state is three findings (present, functioned, adequate).
- Verification of effectiveness requires evidence about the targeted condition.
- Reports are dated and superseded; actions stay linked to the report they rested on.

**Executable interpretations rather than statements made by a source**

- The three-part barrier state is the pack's operationalisation of barrier analysis; the sources speak of barriers failing or being absent and do not fix a triple.
- "A recommendation is a hypothesis about the future" is the pack's phrasing.
- OUTSIDE THE MANDATE as a recorded answer to a culpability question (fable 10) is the pack's device for keeping the investigation's output separate from a disciplinary process; the sources say the purposes differ and do not prescribe a record.
- Treating a near miss and an accident as one condition with two occurrences differing in exposure (fable 4) follows from ISO 45001's definitions and is the pack's arrangement of them.
