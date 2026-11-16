# Pack draft: Safety & Incident Investigation

**Status:** design draft, 2026-09-12. Not begun as code. No TypeScript, tests, mutations, scenarios or skills exist for this pack, and nothing here changes a semantic-core rule, a precedent or a verdict. Sections A to F were drafted without consulting the semantic core; section G was written afterwards. Nothing in this document is CORE or EARNED_LIBRARY.

**Discipline this pack speaks for:** occupational and process safety investigation, as practised by people who have written "root cause" on a form under time pressure and later wished they had not. The author of this pack is assumed never to have seen the other four packs. No particular causal model (Swiss cheese, bow-tie, systems-theoretic) is assumed.

**Note on lineage inside this repository.** A second-wave draft, [Safety & Incident Learning](safety-incident-learning.md), was written later on the same day by the same author, to a more specific brief and after external research recorded in its provenance section. The two drafts are not independent of each other and count as one family for any evidence purpose. This first-wave draft has no provenance section and was written from prior familiarity with the discipline. Which of the two to keep is a decision for the maintainers.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed CORE rules.

1. **What happened, what was seen, and what was reported are three records, each with its own author and time.** A sensor log, an eyewitness account and a supervisor's form filled in the next morning are not the same kind of thing even when they agree. An event's time is not the time of any record of it.
2. **A hazard is a condition that can cause harm; it exists whether or not harm has occurred.** An incident is an occurrence. Harm is a consequence. A near miss is an incident without the harm. None of these implies any of the others, and the date a hazard was recognised is not the date it began.
3. **Sequence is not cause.** That one thing preceded another is a fact of the timeline. That it caused the other is a finding of an investigation: a conclusion supported by named evidence, held at a stated confidence, reached under a stated method, and open to competing hypotheses until the investigation closes. Closure is a decision by someone with a mandate, not a discovery.
4. **Contributing conditions are many; "root cause" is a stopping rule.** Where an investigation stops asking why is chosen, for reasons of mandate, scope and usefulness. It is not a property of the world. Two investigations with different mandates may stop in different places and both be sound.
5. **A control is a claim about how harm is prevented; a control failure is a finding that the claim did not hold on the occasion.** A control that was absent, a control that was present and defeated, and a control that was present and inadequate are three findings with three different corrective actions. Introducing a control after an incident changes future exposure; it does not confirm the causal theory that motivated it.
6. **Absence of incidents is evidence about outcomes over a period, and about reporting.** It is not evidence that no hazard exists or that controls are adequate, and a long incident-free record can be produced by a safe workplace or by an unreported one.
7. **Investigations reopen when evidence arrives; a reopened finding does not erase the closed one.** Both are dated. The corrective actions taken on the earlier finding were taken; whether they remain useful is a fresh question.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **event (occurrence)** | something that happened in the world at a time, whether or not anyone saw it | the observation of it; the report of it; the incident record |
| **observation** | a record by a person or instrument of something perceived, with the observer, the time of perception and the means | the event; the report made later from the observation |
| **report** | a communication about an event, by a named reporter, at a time, based on stated sources (own observation, another's account, a record) | verified fact; the event; the observation the reporter relies on |
| **verified fact** | a proposition about the event that the investigation has accepted on evidence it names | a report; a finding of cause |
| **hazard** | a condition with the potential to cause harm | the incident; the risk (a judgement about the hazard); the date it was noticed |
| **incident** | an occurrence in which harm resulted or could have resulted | the hazard; the harm; the report |
| **near miss** | an incident in which no harm resulted | a non-event; a safe outcome |
| **harm** | injury, damage or loss actually suffered | the incident; the consequence that was possible |
| **timeline** | the ordered set of events and observations with their times and sources | a causal chain |
| **correlation** | two things observed together or in sequence more than chance would suggest | causation; a hypothesis |
| **causal hypothesis** | a proposed explanation of how an event came about, held by someone, awaiting evidence | a finding; a fact; the investigator's preference |
| **competing hypotheses** | two or more hypotheses not yet excluded by the evidence | disagreement about facts; a closed question |
| **contributing factor (condition)** | a condition the investigation finds to have made the event more likely or more severe | a cause sufficient by itself; the root cause |
| **causal finding** | the investigation's conclusion that a factor caused or contributed to the event, with evidence, method and confidence | a hypothesis; a fact of the timeline; a universal truth about that factor |
| **root cause** | the factor at which the investigation chose to stop asking why | the deepest cause; the only cause; a property of the world |
| **confidence** | the investigation's stated trust in a specific finding | the strength of any single piece of evidence; a probability |
| **control (barrier)** | a measure that was intended to prevent the event or limit the harm | evidence that it worked; evidence that it existed on the day |
| **control failure** | a finding that a control did not perform on the occasion, stated as absent, defeated (bypassed, disabled) or inadequate | absence; the cause |
| **latent condition** | a hazard or weakened control that existed before the incident, unrecognised or tolerated | something created by the incident |
| **corrective action** | a change made to remove or mitigate a factor the investigation found | proof that the factor was the cause; proof that exposure fell |
| **action effectiveness** | a later, separate judgement on whether the corrective action did what it was meant to do | the action's completion |
| **investigation** | a bounded inquiry with a mandate, scope, investigator(s), method and a closure | the truth about the incident; the report document |
| **mandate** | who commissioned the investigation, what it may examine, and who may close it | the investigator's competence |
| **evidence** | physical items, instrument records, documents, and testimony admitted by the investigation, each with provenance | a hypothesis; a finding; hearsay presented as observation |
| **provenance (chain)** | who observed, who told whom, who recorded, and when, for each piece of evidence | a single source field |
| **testimony** | a person's account, at a time, possibly revised later; every version is kept | the event; a verified fact |
| **closure** | the mandated decision that the investigation's findings are final for its purpose | the truth being known; the end of the matter |
| **reopening** | a mandated decision to resume a closed investigation on new evidence | the earlier closure having been wrong; the earlier findings being erased |
| **recommendation** | the investigation's advice to those with authority to act | a corrective action (which needs a decision by someone with authority) |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The Guard That Was Fitted Afterwards

**Actors and things:** a press machine, an operator injured on 3 March, an investigation that finds "missing guard" as root cause, a guard fitted on 20 March, a production slowdown that begins on 15 March, a six-month injury rate that falls to zero, the safety manager's report to the board.

**Story:** After the injury, a guard is fitted. Injuries on that press stop. The safety manager reports that the corrective action confirmed the finding. In the same period, throughput on the press halved because of a lost order.

**Semantic question:** What does the zero injury rate show? That no injuries occurred, in a period with a guard and half the exposure. Does it confirm that the missing guard caused the March injury? It cannot; the causal finding rests on the March evidence, not on the later rate. Was the guard a good action? Probably, and that is a separate sentence.

**Tempting collapse:** *corrective action worked → causal theory confirmed*, *control introduced → hazard eliminated*, and *rate fell → the control did it*. The pack keeps the causal finding (dated, with its evidence), the action, and the later outcome as three records and forbids the third from being written as evidence for the first.

### 2. Three Hundred Days Without an Incident

**Actors and things:** a plant with a sign reading "312 days without a lost-time incident", an external auditor, an unguarded conveyor transfer point present for three years, two operators who mention "the odd scrape", the incident reporting system with no entries for the conveyor.

**Story:** The auditor finds the transfer point. The operators describe minor injuries nobody reported. The sign is accurate: no lost-time incident was recorded.

**Semantic question:** What does 312 days show? That nothing was recorded that met the definition. Does it show the plant is safe? It shows nothing about the transfer point, which is a hazard whether or not it has hurt anyone. Are the unreported scrapes incidents? They are events without reports.

**Tempting collapse:** *no recorded incidents → no hazards*, and *no reports → no events*. The pack records the hazard with a recognised-on date and an existed-since estimate, records the operators' accounts as reports of unrecorded events, and leaves the sign true and uninformative.

### 3. The Sequence

**Actors and things:** a pressure vessel, an operator who silences a high-pressure alarm at 14:02, a pressure rise beginning 14:05, a relief valve, a rupture at 14:09, an alarm log showing 41 alarms from that sensor in the preceding week, an investigation team.

**Story:** The timeline is not disputed: alarm silenced, pressure rose, vessel ruptured. The first draft finding reads "operator silenced alarm, causing rupture". A second hypothesis: the alarm was chronically false and silencing it changed nothing; the pressure rose because the relief valve was stuck, and the rupture would have occurred with the alarm sounding. The valve was destroyed in the rupture and cannot be examined.

**Semantic question:** What does the sequence establish? Order. What would each hypothesis need? The first needs evidence that the silencing removed a response that would have prevented the rupture; the second needs evidence about the valve, which is gone. Can the investigation close with a finding? It can close with two hypotheses, each with its confidence and its missing evidence, or it can choose one and say why.

**Tempting collapse:** *preceded → caused*, *human act in the sequence → human cause*, and *the hypothesis that cannot be tested → the hypothesis that is refuted*. The pack's position is that this investigation may legitimately close UNRESOLVED between two hypotheses, with corrective actions addressing both, and that writing a single cause here would be an invention. This is the pack's deliberately ambiguous fable.

### 4. The Report and the Event

**Actors and things:** a forklift near miss in a warehouse aisle on Tuesday, the driver Aleš (who tells nobody that day), his colleague Matej (who hears about it Thursday), Matej's report filed Friday with "time of event: 14:05 Tuesday", the warehouse camera (which recorded only until 13:50 Tuesday because of a fault), the incident register.

**Story:** Matej's report is entered as an incident record with the stated time. The register displays it beside camera-derived events with equal standing. Nobody notes that Matej did not see it or that 14:05 is Aleš's recollection two days later.

**Semantic question:** What is the register's "14:05"? A time reported by a person who did not observe, from the memory of a person who did, two days on. What is the event? Something that happened Tuesday, at a time known approximately. What is the provenance chain? Aleš observed; Aleš told Matej; Matej recorded.

**Tempting collapse:** *report → verified fact*, *report time → event time*, and *one source field → one link in a chain*. The pack requires the chain and the approximate time, and displays the record's standing as REPORTED, SECOND-HAND, not as an observation.

### 5. Two Investigators, Two Roots

**Actors and things:** a fall from a mezzanine, an internal investigation (mandated by the site manager, scope: the site), an external investigation (mandated by the insurer, scope: the company), an agreed timeline, internal finding "root cause: inadequate training", external finding "root cause: staffing levels set by head office made the shortcut routine", the site manager who must choose corrective actions.

**Story:** Both investigations use the same evidence and agree on every fact of the timeline. They stop asking why in different places, because their mandates differ. Each calls its stopping point the root cause.

**Semantic question:** Is one of them wrong? Not on the facts. Is there a root cause? There are two stopping rules. Which corrective actions follow? Different ones, and the site manager has authority over one set and not the other. Who may close what?

**Tempting collapse:** *root cause → unique property of the incident*, and *two findings → one is mistaken*. The pack records two investigations, two mandates, two findings, one timeline, and lets both stand.

### 6. Closed, Then the Sensor Log Arrived

**Actors and things:** a crane incident in January, an investigation closed in March with finding "operator exceeded rated load", corrective actions (retraining, load indicator recalibration), the crane vendor, a firmware log released in September showing the load indicator had been reading 15% low since November, a reopened investigation, a new finding in November.

**Story:** The March closure was proper on its evidence. The September log shows the operator's display was wrong. The investigation reopens and finds that the operator acted correctly on the information shown and that the indicator fault was the contributing condition. The operator had been retrained in April.

**Semantic question:** What is true about March? A finding was made and closed on the evidence then available. What is true now? A different finding supersedes it. Was the retraining wrong? It was an action taken on a finding that is now superseded; whether it was useful is a separate judgement. Was the operator at fault? The March record said so, and the record of that saying must remain, with what superseded it.

**Tempting collapse:** *reopened → the closure never happened*, *new finding → old finding deleted*, *late evidence → the March investigators were negligent*, and *evidence arrived in September → the fault began in September*. The pack dates the closure, the reopening, both findings, and the evidence's own occurrence (November of the previous year) versus its arrival (September).

### 7. The Hazard Nobody Had Named

**Actors and things:** a walkway without a railing, installed ten years ago, a fall on 8 May, an investigation, a hazard register entry created 9 May, an auditor asking when the hazard "arose".

**Story:** The investigation registers the missing railing as a hazard on 9 May. The register's "since" field defaults to the entry date. The walkway has been like that since installation.

**Semantic question:** When did the hazard exist? Since installation, approximately. When was it recognised? 9 May. Are these the same field? What does the register say about the ten years during which the hazard was present and unnamed? What does that imply for earlier audits that passed the walkway?

**Tempting collapse:** *recognised → came into existence*, and *not on the register → not a hazard*. The pack gives a hazard an existed-since (possibly approximate, possibly unknown) distinct from a recognised-on, and lets the earlier audits be read against what was recognised then.

### 8. Bypassed, Not Absent

**Actors and things:** a machine interlock, a maintenance technician who bridged it during a repair two weeks earlier and did not restore it, an operator injured when the machine ran with the door open, an investigation draft reading "no interlock fitted", the maintenance log, the corrective action "fit interlock".

**Story:** The draft says the control was absent. The maintenance log shows it existed and was defeated. The proposed corrective action would install what is already there.

**Semantic question:** What kind of control failure was this? Defeated, not absent. Who defeated it, when, under what procedure? What corrective action follows from "defeated" rather than "absent"? What does the change in finding do to responsibility?

**Tempting collapse:** *did not perform → did not exist*, and *bypass in the timeline → the technician caused the injury* (fable 3's trap, one step earlier). The pack requires the failure mode to be stated and traces the defeat as an event with its own actor, time and procedure.

### 9. The Witness Who Changed Their Statement

**Actors and things:** a chemical splash, the injured worker, a witness Klara who states on the day that the worker "was on his phone", a disciplinary decision against the worker taken on that statement a week later, Klara's revised statement three weeks later that she "is not sure it was a phone", the investigation.

**Story:** The first statement is on file. The disciplinary decision cites it. Klara revises. The investigation must decide what it now holds, and the disciplinary record already exists.

**Semantic question:** Which statement is evidence? Both, each dated. Did Klara lie, or remember differently, or yield to pressure? Unknown, and the record says so. Was the disciplinary decision sound? It was taken on the evidence available at the time; whether it should be revisited is a decision for whoever holds that authority. What is the causal finding's confidence now?

**Tempting collapse:** *revised → the earlier statement never existed*, *revised → the revision is the truth*, and *decision rested on a revised statement → the decision is void*. The pack keeps every version of testimony with its date, keeps the decision with what it saw, and lowers a confidence rather than flipping a finding.

### 10. Contributing, Not Causing

**Actors and things:** a vehicle collision in a yard, a driver on a double shift, a defective brake light on the other vehicle, an investigation that lists fatigue as a contributing factor and the brake light as a contributing factor, a management action plan that changes shift rules only, the fleet manager who does not learn of the brake light.

**Story:** The investigation finds two contributing factors and no single cause. Management reads "fatigue" as the cause, acts on it, and closes the action plan. The brake light is not repaired.

**Semantic question:** What is a contributing factor? A condition found to have made the event more likely. Is fatigue the cause? The investigation did not say so. Is the action plan complete? It addresses one of two findings. What does "closed" mean for the plan when a finding has no action?

**Tempting collapse:** *contributing → sufficient cause*, *one action → all findings addressed*, and *human factor → the factor to act on*. The pack links each corrective action to the finding it addresses and renders a finding with no action as such.

## D. Three hero fables

Selected: **1. The Guard That Was Fitted Afterwards**, **3. The Sequence**, **6. Closed, Then the Sensor Log Arrived**.

- **Fable 1** carries the pack's central prohibition: a corrective action's apparent success is not evidence for the causal theory behind it, and a control's introduction is not the hazard's removal. It is the trap most safety programmes fall into in their reporting rather than in their investigating.
- **Fable 3** is the deliberately ambiguous one. The sequence is certain, the cause is not, one hypothesis is untestable, and the pack's position is that an investigation may close with two hypotheses and act on both. It tests whether the model can hold competing hypotheses with confidence and missing evidence without forcing a finding.
- **Fable 6** carries time, closure and reopening: a finding closed properly, superseded by later evidence about an earlier fault, with a corrective action already taken on the old finding and a person already blamed. It forces evidence occurrence, evidence arrival, closure, reopening and both findings to be separate dated facts.

Together they cover the causal prohibition (1), causal uncertainty (3) and causal revision over time (6). Fable 4 supports all three by making the provenance chain explicit; fable 7 supports fable 6 by giving conditions an existence date separate from their recognition; fable 9 is fable 6's shape for testimony instead of instruments. Fable 5 is the bridge to any pack that cares about mandates and would be the fourth.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `control introduced → hazard eliminated`
- `injury rate fell → corrective action effective` (exposure change ignored)
- `corrective action effective → causal finding confirmed`
- `corrective action taken → finding upgraded to fact`
- `outcome after → evidence about before` (later data written as evidence for the earlier finding)

**Fable 3**
- `preceded → caused`
- `human act in sequence → operator error → root cause`
- `untestable hypothesis → refuted hypothesis`
- `investigator's preferred hypothesis → finding`
- `UNRESOLVED closure → single-cause closure` (the model demands one cause to close)
- `41 false alarms → alarm was false on the day` (a base rate written as an observation)

**Fable 6**
- `reopened → March closure void`
- `new finding → old finding deleted`
- `evidence arrived September → fault began September`
- `superseded finding → corrective action undone or wasted`
- `late evidence → earlier investigators negligent`
- `operator retrained → operator was at fault` (an action read as a finding)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general safety knowledge.

- Blame, culpability and discipline. Fable 9 has a disciplinary decision as a fact the investigation must live with; the pack does not say when discipline is appropriate or what "just culture" requires.
- Legal liability, regulator notification thresholds, and reportable-incident definitions. Fable 2's "lost-time incident" is a local definition and the pack does not define it.
- Any severity classification for incidents or hazards.
- Whether a near miss and an incident are one concept with a harm field or two concepts. The vocabulary treats a near miss as an incident without harm and no fable tests the boundary.
- Any statistical treatment of rates, base rates or significance. Fable 1's rate is a count over a period and the pack says only what it does not show.
- Any particular causal model or method (five whys, fault tree, bow-tie, systems-theoretic). Fables 3 and 5 say a method must be named; none is prescribed.
- Who may close an investigation, beyond "someone with a mandate". Fable 5 has two mandates and does not rank them.
- What makes a control "adequate", or how control effectiveness is assessed before an incident.
- Human-factors taxonomies (fatigue, distraction, violation). Fable 10 uses fatigue as a factor and does not classify it.
- Chain-of-custody rules for physical evidence. Fable 4 has a provenance chain for testimony only.
- Whether an automated analysis (a model reading sensor data) is evidence, a hypothesis, or neither.
- Whether a hazard can be closed, and what closes it. Fable 7 opens one; nothing closes one.
- Whether the earlier audits in fable 7 were defective. The pack says only that they can be read against what was recognised then.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md` and `corpus/negative-space.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `reference-resolution-and-causation`: "correlation is not causation; CAUSED_BY only by a demonstrating method with a basis". Fables 1, 3, 8 and 10 are this principle from an unrelated discipline and would be the second corpus it lacks. | appears to support the principle |
| The same precedent models causation as a *link* with a method and a basis. In this pack a causal finding is a subject: it has an investigation, a mandate, a method, named evidence, a confidence, competing alternatives, a closure date, and it can be superseded (fable 6). A link cannot carry that, and the precedent's known limitation ("the guard checks method, not standing") is exactly fable 5's problem: which investigation may state CAUSED_BY. | appears to pressure |
| The precedent accepts MANUALLY_ENTERED as a demonstrating method for CAUSED_BY. In this pack an investigator typing a cause is a hypothesis (fable 3's first draft) until the investigation adopts it under its mandate. | appears to contradict, for this domain |
| The library's concern lifecycle refuses every transition out of RESOLVED, and `negative-space.md` lists a REOPENED state as deferred because "no scenario in either corpus has produced one". Fable 6 produces one, and fable 9 nearly does. | appears to pressure |
| `claim-vs-record-of-assertion` and the Situation Room sentence "observation, claim and diagnosis are three things": fable 4 (report versus event) and fable 3 (timeline versus hypothesis versus finding) are the same split with a fourth stage, the finding, and a fifth, closure. | appears to support; adds stages |
| `evidence-is-a-relation`: the relation shape holds (a log, a statement and a maintenance record bear on hypotheses). The assurance pack's stance "one contradiction makes DISPUTED" is contradicted: fable 9's revised statement lowers a confidence and does not flip the finding; investigations weigh. | supports the relation; contradicts the stance |
| `record-time-vs-occurrence-time`: fables 4, 6 and 7 need occurrence, observation, report, record and (for evidence) arrival times, and fable 6's evidence *occurred* ten months before it *arrived*. The knowledge reading ("what did the March investigation have") is the core's. | appears to support |
| Q17 (exact occurrence only): fable 4's "14:05 Tuesday" is a recollection; fable 7's hazard existed "since installation, approximately"; fable 2's scrapes have no time at all. A hazard is a *condition* with a start, not an event, and the kernel's `Instant` cannot say any of these. | appears to pressure |
| Q5 (activity and observation on one event spine): a hazard is neither an activity nor an observation; it is a standing condition with an existed-since and a recognised-on. Fable 7 is the forcing case the open question asks for, from outside operations. | appears to pressure |
| Q19 (provenance is one hop): fable 4 is the precedent's own example ("patient tells nurse, nurse types") made executable: Aleš observed, told Matej, Matej recorded. | appears to pressure |
| R1 ("a derivation is never stronger than its weakest input"): a causal finding in fable 3 or 6 is *stronger* than any single piece of evidence when the investigation weighs several, and *weaker* than the alarm log when the method is poor. The precedent already records R1 as a policy; this pack is a domain where the policy is not how conclusions are formed. | appears to pressure |
| `authority-class-and-strength-order`: a causal finding is none of the six classes. It is not AUTHORITATIVE_FACT (it is a conclusion), not DERIVED_FACT (not reproducible arithmetic), not FORECAST or SIMULATION, not EXTERNAL_OBSERVATION, not AI_INTERPRETATION. A report is not a class either (Q15). | appears to pressure (Q9, Q15) |
| `received-assessment-before-produced` and Q20: fable 9 lowers a confidence *of a finding*; fable 3 attaches a confidence to each hypothesis. Confidence with an object, from a second discipline. | appears to support |
| `decision-judged-at-the-time`: fable 9's disciplinary decision and fable 6's retraining were taken on what was visible; the pack keeps them as decisions with their evidence and does not void them. | appears to support |
| `corrections-never-overwrite`: fable 6's superseding finding and fable 9's revised statement never edit their predecessors. The author-only half is contradicted: the reopened investigation (fable 6) and the external investigation (fable 5) supersede findings they did not author. | supports the supersede half; appears to contradict the author-only half |
| `silence-is-the-product` and `kinds-of-absence`: fable 2's "no incident recorded" versus "no incident occurred" versus "occurred and unreported" is a distinction among silences that the library's kinds (MISSING, UNAVAILABLE, PURGED, NOT_YET_RECEIVED) do not name. | superficially similar but semantically different |
| `concern-identity-vs-evidence`: an investigation keeps its identity while its hypotheses, evidence and findings move (fable 6). | appears to support |
| Q12 (first person): the pack is written from inside the organisation that operates the plant, but the external investigation (fable 5) and the vendor's log (fable 6) come from outside, and the investigation's findings are about the organisation's own people and equipment with a mandate that is conferred. Partly first-person, partly not. | no evidence yet |
| `event-origin-taxonomy`'s "devices sense, third parties report, humans are named": fable 4's report is a human reporting another human's observation; fable 6's vendor is a third party whose device sensed. The grid has cells for each but not for the chain between them. | appears to pressure |

## H. Extraction risks

Ways this pack could mislead extraction if it is later turned into a corpus.

- **Hindsight bias is built into the genre.** Every fable is narrated by someone who knows what happened next. In fable 3 the author knows the valve might have been stuck; a real investigator on the day does not. A corpus built from these fables would over-represent the "second hypothesis" because the author planted it. Natural precedents (published investigation reports, read before their conclusions) would be stronger.
- **Root cause as a stopping rule is one school's stance.** Systems-safety traditions say this; other traditions hold that a root cause is discoverable. Principle 4 is the pack's standpoint and an extractor should not read it as a finding about causation in general.
- **Industrial plant setting.** Presses, vessels, forklifts, cranes. Healthcare incident investigation, aviation, and software incident review share the semantics and differ in vocabulary, evidence types (patient records, flight recorders, logs) and mandates. The pack's evidence is sensor-rich and would under-represent domains where testimony dominates.
- **A formal investigation function is assumed.** Small organisations investigate informally, and the concepts of mandate, closure and reopening may not exist there as acts.
- **Every fable is designed.** Each was written to force a distinction the author already held. Under the corpus's own rule that makes it weak evidence for that distinction; the strongest signal would be a designed fable that broke the pack's own standpoint, and none here does.
- **Blame-free framing imported as semantics.** The pack deliberately avoids culpability. That is a stance of modern safety culture; an extractor could read "the pack has no blame concept" as "blame is not a semantic concept", which fable 9's disciplinary decision shows is false.
- **Causal vocabulary could be over-generalised.** "Contributing factor", "control failure" and "latent condition" are useful here and an extractor might treat them as a universal causal ontology. They are what one discipline needs to write a report.
- **Fable 3's UNRESOLVED closure may be read as a defect.** An implementer under pressure to make the story "pass" will pick a cause. The unresolved closure is the finding.
