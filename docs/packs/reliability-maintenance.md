# Pack draft: Reliability & Maintenance

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: reliability engineering and maintenance management for physical assets, as practised by reliability engineers and maintenance planners who decide when to inspect, maintain, repair or replace. Of the competing traditions the pack adopts Reliability-Centred Maintenance (Nowlan and Heap, SAE JA1011) for what "failed" means, and the IEC 60050-192 event/state vocabulary as carried into ISO 14224 for what gets recorded; mathematical repairable-systems theory, prognostics and health management, ISO 55000 asset management and functional safety are recorded in section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **Failure is defined by the owner or user, not by the physical object.** An asset is failed when it cannot do what its user requires of it, in its present operating context, to the stated standard of performance. The same physical condition is a failure in one context and serviceable in another. "Failed" is therefore a relation between a capability and a declared required function, and a record of failure that does not name the function is incomplete.

2. **Failure is an event, fault is a state, degradation is a process.** The failure event happens at an instant, usually unobserved. It leaves the item in a fault state that persists until restoration. Degradation is the change of physical condition over time or use that may or may not end in failure. The three are recorded as different kinds of thing with different times attached, and a system that stores only one of them has lost the other two.

3. **Nobody observes a failure; they observe effects, symptoms and findings.** The failure event is inferred from an operator's report, an alarm, an inspection finding, a test, or a demand that was not met. The time of failure and the time of detection are different, and for a hidden failure the gap is bounded only by the previous successful test. The record keeps the detection, the detection method and the inferred interval, not a single invented instant.

4. **The item's identity is a maintenance decision, drawn as a boundary.** An equipment unit persists across repair and component replacement because the organisation gives it a boundary and a tag, not because any material persists. Components within the boundary have their own identity, age and history. Age restarts for the part that was renewed, not for the unit that contains it.

5. **Every maintenance task is a bet on a failure model.** A predetermined task presupposes that the failure mode is age-related. An on-condition task presupposes a detectable potential failure and a P-F interval long enough to act in. A failure-finding task presupposes a hidden function. Run-to-failure is a decision with named consequences, not the absence of a decision. A task record that does not carry what the task presupposes cannot be judged by its outcome.

6. **A prediction is not evidence of degradation.** A remaining-useful-life estimate is a projection from a model, a set of assumed duties and a failure threshold, with a confidence figure that is about the estimate, not about the machine. A measured condition is an observation. A failure that was predicted and did not occur is evaluable only once the horizon has passed and the threshold is named. A failure with no observed degradation says something about the coverage of the monitoring, not about whether degradation existed.

7. **Repair does not restore the past.** After a repair the item is somewhere between as good as new and as bad as old, and the record must say which parts were renewed and to what. Recurrence is a claim about failure mode, mechanism and cause, not about the tag number. Two failures at the same tag with the same mode and different mechanisms are similar, not the same.

8. **Availability, reliability and maintainability are measures over declared populations, boundaries and periods.** An item is not "reliable" today; a population had a failure intensity over an interval under stated conditions and a stated failure definition. Availability depends on which states counted as down. Any figure without its population, boundary, period and failure criterion is a number, not a measure.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **item** | the subject being considered at any indenture level: a part, a component, an equipment unit, a system; always named with its boundary | the tag alone; the serial number alone |
| **equipment unit** | a specific item within an equipment class, defined by its boundary; the level at which failure and maintenance records are attached | the physical assembly that happens to be inside the boundary this year |
| **tag (functional location)** | the persistent name of a place in the plant that is expected to perform a function | the serialised physical asset currently installed there |
| **serialised asset** | a physical thing with its own history that can be moved between tags, repaired off site, or scrapped | the tag; the component parts inside it |
| **maintainable item** | the lowest level at which maintenance is planned and recorded; below it things are replaced, not repaired | the smallest physical part that exists |
| **required function** | what the owner or user needs the item to do, with a performance standard, in an operating context | design capability; what the item can do |
| **operating context** | the circumstances the item is expected to operate in (duty, environment, redundancy, consequences); changes to it change what counts as failure | the item's specification sheet |
| **functional failure** | the state of being unable to perform a required function to the desired standard; can be partial or total, per function | breakage; a component failure; "the machine is broken" |
| **failure (event)** | loss of ability to perform as required; an event at an instant, usually unobserved, that results in a fault | the fault state that follows it; the detection of it |
| **fault (state)** | inability to perform as required due to an internal state; persists from failure (or from a defect introduced earlier) until restoration | the everyday sense of "a fault" meaning a defect or an error; a symptom |
| **latent fault** | a fault that has not become apparent; exists before anyone knows | a hidden failure mode (a category of failure mode, not a particular undetected fault) |
| **degradation** | adverse change in physical condition with time, use or external cause; a process | a fault; a failure; a degraded failure |
| **degraded failure** | a failure that does not cease the fundamental function but compromises one or more functions; can progress to critical failure | degradation (the process); "still working, so not failed" |
| **failure mode** | in the RCM sense adopted here, the single event that causes a functional failure, described at a level of causation that permits a management policy; ISO 14224 uses the word for the manner in which failure is observed | failure mechanism; failure effect; failure cause |
| **failure mechanism** | the physical, chemical or logical process that leads to failure (corrosion, fatigue, wear) | the mode (what happened); the cause (why the mechanism was active) |
| **failure cause** | the set of circumstances that led to failure; may originate in specification, design, manufacture, installation, operation or maintenance | a "root cause" as a final absolute level; the mechanism |
| **failure effect** | what happens when a failure mode occurs, described as if nothing were done to prevent it | failure consequence (whether and how it matters) |
| **failure consequence** | the way the effects matter: hidden, safety, environmental, operational, non-operational; the basis for choosing tasks | severity of the effect on the item itself |
| **hidden failure** | a failure mode whose effects do not become apparent to the operating crew under normal circumstances if it occurs on its own; typically a protective function | a failure nobody has yet reported; a latent fault |
| **multiple failure** | the event that occurs when a protected function fails while its protection is in a failed state | the hidden failure of the protection alone |
| **potential failure** | an identifiable physical condition indicating that a functional failure is about to occur or is occurring; a defined point on a degradation curve | a prediction; any measured deviation |
| **P-F interval** | the interval between the point at which a potential failure becomes detectable and the point at which it becomes a functional failure; varies between occurrences | the remaining useful life estimate; the inspection interval |
| **symptom** | an observable manifestation (vibration, temperature, noise, product defect) that may indicate a fault or degradation | the fault; the failure mode |
| **inspection finding** | a recorded observation from a named method at a named location and time, with the method's uncertainty | the condition of the item; a decision about the item |
| **condition (assessed)** | a judgement about the item's state, made by an authorised person from findings against a criterion, with a validity period | the raw finding; the prognosis |
| **detection method** | how a failure or fault was discovered (periodic test, continuous monitoring, operator observation, on demand) | the failure mode; the cause |
| **failure criterion** | the stated threshold or rule against which "failed" is decided for a function or parameter; may differ between owner, vendor and regulator | the design limit; the alarm limit |
| **demand** | an activation of a function, including test activation; failures of hidden functions are revealed on demand | a request for maintenance |
| **prognosis / remaining useful life (RUL)** | an estimate of time until system health falls below a defined failure threshold, for named failure modes, under assumed future duty, with a confidence level | a measurement; a commitment; a deadline |
| **confidence level (prognostic)** | a figure of merit for the degree of certainty that a prognosis is correct; a property of the estimate | probability that the item fails; confidence in the person |
| **preventive maintenance** | maintenance intended to assess or mitigate degradation and reduce the probability of failure; predetermined (by age), condition-based (by assessed condition) or predictive (by forecast from monitored data) | any scheduled work; inspection alone |
| **corrective maintenance** | maintenance carried out after fault detection to effect restoration; immediate or deferred | repair of a degraded item that has not failed |
| **failure-finding task** | a scheduled task to determine whether a specific hidden failure has occurred | an on-condition task (which looks for a potential failure) |
| **run-to-failure** | a failure management policy permitting a failure mode to occur without any attempt to anticipate or prevent it; a recorded decision | absence of a plan; neglect |
| **repair / restoration** | actions that return an item from a fault state to a state in which it can perform as required; the record says what was renewed | replacement of the whole item; renewal to new |
| **as good as new / as bad as old** | the two limiting assumptions about the item's age after maintenance: renewal restarts age, minimal repair leaves age unchanged; reality is usually between | a statement about the item's appearance or the invoice |
| **age** | exposure to stress since entering service new or since a restoring task, in the unit relevant to the failure mode (hours, cycles, distance, output) | calendar time since purchase; the age of the tag |
| **recurrence** | a later failure at the same item with the same failure mode and mechanism; typed, not inferred from the tag | a second work order at the same tag |
| **deferral** | a recorded decision to postpone corrective maintenance, with the accepted consequences and the authority that accepted them | not yet having got round to it |
| **up state / down state** | states of being able / unable to perform as required; down state includes internal fault and preventive maintenance; the classification rule is part of the measure | "running" / "stopped" |
| **availability** | ability to be in a state to perform as required; as a measure, over a declared period, boundary and state classification | reliability; uptime as a percentage with nothing else stated |
| **reliability** | ability to perform as required, without failure, for a given interval under given conditions; as a measure, a probability for a population | "this unit is reliable"; availability |
| **maintainability** | ability to be retained in or restored to a state to perform as required, under given conditions of use and maintenance | how easy the maintainers say it is |
| **owner / user** | the person or organisation that may suffer or be held accountable for the consequences of a failure mode; the party that defines desired performance | the maintainer; the vendor |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The pump that delivered seven hundred litres

**Actors and things:** Water transfer pump P-204 at the Vrhnika bottling plant; Nataša Kovačič, shift supervisor in operations; Bojan Šuštar, maintenance planner; the maintenance record for P-204, which states the primary function as "transfer water from tank T-1 to T-2 at not less than 800 l/min"; a line upgrade completed in February that raised the required rate to 900 l/min.

**Story:** On 3 June Nataša reports P-204 as failed: the new filling line starves. Bojan sends a mechanic, who finds the pump running, no leaks, no unusual vibration, and delivering about 700 l/min. The mechanic writes "no fault found". Nataša insists it is failed; Bojan insists nothing is broken and closes the work order. In August, during a wear inspection, the impeller is found eroded, which explains the drop from about 850 l/min in January. Nobody had updated the function statement after the February line upgrade, so the record still says 800.

**Semantic question:** Is P-204 failed on 3 June? Against the recorded function (800 l/min) it is a functional failure; against the design curve it is degraded but working; against the current operating context (900 l/min) it has been failed since February regardless of the erosion. Who is entitled to restate the required function? The owner or user, and the restatement is itself an event with a date, after which the same physical condition changes status.

**Tempting collapse:** *runs → not failed*; *no fault found → no failure*; *required function → design capability*. The pack records the functional failure against a dated function statement, the finding "no fault found" as a finding by a method, and the change of operating context as a separate event that changes what counts as failure.

### 2. The standby diesel that had been dead since spring

**Actors and things:** Emergency generator G-1 at the Celje regional hospital; Marko Pirc, facilities engineer; the monthly failure-finding test log; the 12 March test (started, ran 30 minutes, passed); the 14 September test (failed to start: fuel solenoid seized); a mains supply that did not fail between March and September.

**Story:** Because of staff shortages the April to August tests were skipped. On 14 September G-1 fails to start. Marko asks the obvious question: since when has it been failed? The seizure is corrosion in the solenoid, which the workshop says takes weeks. The finance department wants an unavailability figure. The safety committee wants to know whether patients were at risk. The hospital's electricity supplier confirms there was no mains interruption in the period. A junior engineer enters "failure date 14 September" in the system because the field is mandatory.

**Semantic question:** When did G-1 fail? Unknown; the failure event lies in the interval (12 March, 14 September] and the fault state existed from that event until repair. Was there a multiple failure? No, because the protected function (mains) did not fail during the fault. Was G-1 unavailable? Yes, for an interval whose start is bounded, not known. Who declares it failed? The failure-finding test does, on 14 September, against the criterion "starts and takes load".

**Tempting collapse:** *detection time → failure time*; *no consequence → no failure*; *skipped test → no information*. The pack records the detection event with its method, the failure event as occurring within a bounded interval, and the skipped tests as absences that widen the interval.

### 3. Bearing 3B, third time this year

**Actors and things:** Fan F-31 at the Jesenice steel mill, drive-end bearing position 3B; Irena Zupan, vibration analyst; Damir Horvat, mechanical fitter; three bearing replacements on 9 January, 22 April and 30 August; the maintenance system's "repeat failure" flag; two bearing manufacturers.

**Story:** After the August replacement the planner flags F-31 as a repeat failure and calls a root cause review. Irena's spectra show outer-race defect frequencies before all three failures: same failure mode in the ISO 14224 sense (bearing damage, vibration). Damir disagrees that it is the same failure: the January bearing showed spalling from fatigue, the April one was blue from lubrication starvation after a grease line was crushed, and the August bearing was a different make fitted with the wrong internal clearance. The fitter's notes from April were never attached to the work order. The review must decide whether to redesign the fan.

**Semantic question:** Is this one recurring failure or three failures? Same tag, same position, same observed mode; three different mechanisms (fatigue, starvation, incorrect fit) and three different causes. Which of those is what "recurrence" is a claim about? The pack says mode and mechanism; therefore this is not a recurrence, it is three failures with a shared symptom. What did the "repeat failure" flag actually detect? Three work orders at one tag.

**Tempting collapse:** *same tag and same component → same failure*; *same symptom → same mechanism*; *repeat flag → root cause*. The pack records each failure with its own mode, mechanism and cause, and lets recurrence be derived only when those match.

### 4. Thirty days of remaining life, on a Friday

**Actors and things:** Main gearbox of paper machine PM-2 at Količevo; a condition monitoring contractor, Tomaž Rebernik; the plant's production manager, Ana Golob; a prognosis issued on Friday 5 May: "remaining useful life 30 days, 80 % confidence, failure threshold: bearing defect amplitude 12 mm/s"; the planned shutdown on 19 June, 45 days away.

**Story:** Ana decides to run to the shutdown rather than stop for an unplanned repair; the accepted risk is minuted. The amplitude climbs to 9.8 mm/s by 4 June, then plateaus. The gearbox reaches the shutdown on day 45 and runs a further 15 days while the new gearbox is delayed. At teardown on 4 July the bearing shows moderate spalling; the maintenance manager writes "prognosis wrong, contractor unreliable". Tomaž replies that nothing in his prognosis was falsified: the threshold was never reached, and 80 % confidence implies one in five such estimates overrun.

**Semantic question:** Was the prognosis wrong? It is evaluable only against its threshold, its horizon and its confidence, and against the failure mode it covered; by those terms it was not falsified, it was conservative. Was the decision to run right? It was judged on 5 May with the prognosis and the minuted risk; the outcome does not change that judgement. What is the teardown finding? Evidence of degradation, obtained late, which can now be compared with the prediction.

**Tempting collapse:** *prediction → evidence of degradation*; *survival past RUL → prediction wrong*; *prognosis → decision*; *80 % confidence → 80 % chance of failure*. The pack records the prognosis with threshold, horizon, covered modes and confidence; the decision with what it relied on; and the teardown finding as a separate observation.

### 5. The compressor that gave no warning

**Actors and things:** Screw compressor K-2 at a Maribor food plant; a vibration and oil analysis programme covering bearings and gears; an electrician, Sebastijan Krajnc; the motor winding that failed by insulation breakdown on 17 October; the FMEA from 2019 which lists "motor winding failure" with the policy "run-to-failure, redundant compressor available".

**Story:** K-2 trips on 17 October. The last vibration and oil reports, two weeks earlier, were normal. The plant manager tells the board that "the predictive maintenance failed". Sebastijan points out that winding insulation was never a monitored failure mode; the 2019 FMEA accepted running it to failure because K-3 provides redundancy. K-3, however, had been out for overhaul since 10 October, which the FMEA's operating context did not foresee. There was no observed degradation because nothing was looking at that mechanism.

**Semantic question:** Did the monitoring fail? No: it covered the modes it claimed to cover and none of them occurred. Was there degradation before failure? Almost certainly, but unobserved; absence of symptom is not absence of degradation. What actually failed? The assumption in the operating context (redundancy available), and the process that should have re-examined the run-to-failure decision when K-3 was taken out.

**Tempting collapse:** *monitored asset → all modes predicted*; *no symptom → no degradation*; *unexpected failure → monitoring failure*. The pack records which failure modes an on-condition task covers, and records the run-to-failure policy as a decision that depends on a named operating context.

### 6. Overhauled, rebuilt, or the same motor?

**Actors and things:** Traction motor serial TM-4471 from a regional railway depot in Ljubljana; the bogie position it normally occupies, tag L-12/B2; an overhaul in March in which the stator was rewound, the rotor exchanged with a pool rotor, and the frame and nameplate retained; the depot's asset register (age: 1998); the scheduled-restoration interval for the bearings (every 1.2 million km); the manufacturer's warranty desk; an insurer's questionnaire asking for "asset age".

**Story:** After the overhaul the planner must decide when the next scheduled restoration is due. The accountant answers "1998" to the insurer. The warranty desk treats the rewound stator as a new component with a new warranty and the frame as out of warranty. The pool rotor arrived with 600 000 km of its own history under another motor. The maintenance system has one age field per tag and it currently reads 3.1 million km because it was never reset.

**Semantic question:** What is the age of TM-4471? The question is ill-posed until the failure mode is named: for stator insulation, age restarts in March; for the rotor, 600 000 km; for the frame, since 1998. Is it the same motor? The serialised asset is the same by the depot's rule (frame and nameplate); the tag L-12/B2 is unchanged; several components are new or foreign. What was renewed is a list, not a flag.

**Tempting collapse:** *overhaul → as good as new*; *same nameplate → same age*; *tag age → component age*. The pack records the overhaul as a set of component-level renewals with their own ages, keeps the serialised asset and the tag distinct, and derives any "age" per failure mode.

### 7. The seal that was allowed to leak until October

**Actors and things:** Process pump P-118 at a Koper chemical terminal; a mechanical seal with a slow visible leak found on 6 June; Katja Vidmar, maintenance planner, who deferred corrective maintenance to the October outage; Peter Hribar, operations superintendent, who accepted the deferral; the site's environmental limit for hydrocarbon release; a sudden seal failure on 21 August with a release above the limit.

**Story:** In June the leak is a degraded failure: the pump still pumps, containment is compromised within tolerable limits. Katja proposes deferral; Peter accepts it, and the record notes "monitor weekly, repair at October outage". Weekly checks in July show no change. On 21 August the seal fails suddenly. The regulator asks when the failure occurred. The maintenance system shows a work order opened in June and a "breakdown" in August, and the incident investigator wants to count it as a second failure. Katja argues it is one fault that progressed.

**Semantic question:** How many failures? One failure event in June (loss of the containment function to the desired standard) leaving a fault that progressed from degraded to critical in August, or two events if the required function is defined with two thresholds. Was the deferral wrong? It was a decision judged with June evidence and July checks; what must be examined is whether the accepted consequence was the one that occurred. Who had authority to defer? The person accountable for the consequence, here Peter, not the planner alone.

**Tempting collapse:** *deferred → not failed*; *escalation → new failure*; *bad outcome → bad deferral*. The pack records the June failure with its degraded classification, the deferral as a decision with an accepting authority and a named accepted consequence, and the August event as the progression of the same fault unless a second function threshold is declared.

### 8. Six point one millimetres

**Actors and things:** Pipe elbow E-77 at the Lendava refinery; two ultrasonic thickness readings, 6.4 mm (April 2024, inspector Rok Jerman) and 6.1 mm (May 2026, inspector Sanja Perić); a minimum allowable thickness of 6.0 mm; a re-measurement of 6.3 mm a week later by Rok at a point 20 mm away; the method's stated uncertainty of plus or minus 0.2 mm; the integrity engineer, Matej Kos, who must sign a fitness-for-service statement.

**Story:** Sanja's 6.1 mm triggers an alert. The production planner reads it as "0.3 mm in two years, so below minimum by late 2026" and books a replacement. Rok's 6.3 mm a week later is read by the same planner as "the pipe got thicker". Matej explains that neither reading is the condition of the elbow: each is a finding at a location by a method with an uncertainty comparable to the difference, and the corrosion rate cannot be derived from two points at different locations. He assesses the condition as fit for service until the next inspection in six months, with a grid measurement ordered.

**Semantic question:** What is the condition of E-77? An assessed condition signed by Matej with a validity period, resting on findings. Are the two readings contradictory? No; they are different findings at different points, both within uncertainty. Is 6.1 mm a failure? Not against the criterion of 6.0 mm, and not a potential failure either until a rate is established.

**Tempting collapse:** *reading → condition*; *two readings → corrosion rate*; *alert → failure*. The pack records each finding with method, location, time and uncertainty, and the condition as a separate assessment by an authorised person with a validity period.

### 9. The valve that lifted at 10.6 bar

**Actors and things:** Pressure safety valve PSV-310 at a Trbovlje district heating plant; set pressure 10.0 bar; the plant's acceptance criterion, plus or minus 3 %; the test bench at an accredited contractor, whose calibration uncertainty is stated as plus or minus 2 %; a test on 2 September at which the valve lifted at 10.6 bar; the vendor's service manual, which permits one re-test after exercising; the pressure equipment inspector, whose regulation states a tolerance of plus or minus 5 % for this valve class; the plant's safety engineer, Vesna Ambrožič.

**Story:** By the plant's criterion 10.6 bar is outside tolerance and PSV-310 is failed on test. By the regulator's criterion it is within tolerance. The contractor notes that 10.6 bar with 2 % bench uncertainty could be anywhere from 10.4 to 10.8 bar. The vendor's re-test procedure yields 10.2 bar, within everyone's tolerance; the vendor's manual counts the re-test, the plant's procedure is silent on whether the first lift is the result. Vesna must record whether a failure occurred, because it determines whether the sister valves are recalled and whether the failure-finding interval is shortened.

**Semantic question:** Did PSV-310 fail? Three criteria, one measurement with uncertainty, and a re-test rule that only one party recognises. The discipline itself says that the owner or user sets the failure criterion within statutory bounds, but the plant's own procedure does not say how a re-test or bench uncertainty is treated. The pack records UNDETERMINED: failure of PSV-310 on 2 September cannot be stated until the plant names which criterion governs, whether the bench uncertainty is applied to the reading, and whether the re-test replaces or supplements the first lift. What would close it is a dated rule adopted by the owner, not a further measurement. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *out of tolerance on one criterion → failed*; *re-test passed → first result void*; *measurement → exact value*. The pack records the two lifts as findings with uncertainty, the three criteria as competing rules with their sources, and the failure status as a typed non-answer with the rule that would close it.

### 10. Ninety-eight per cent of what

**Actors and things:** The dryer section of paper machine PM-1 at Količevo; a management report stating 98.2 % availability for the first half-year; the maintenance department's figure of 94.0 % for the same section and period; the feed system upstream of the dryer, inside one boundary and outside the other; planned outages of 140 hours; a corporate reliability engineer, Luka Mlakar, asked to reconcile the two and to state PM-1's "expected life" from fleet data.

**Story:** Luka finds that the management figure excludes planned outages and counts idle time as available, while the maintenance figure counts all down time within a boundary that includes the feed system. Both are arithmetically correct. He is then asked to give the expected time to next failure of PM-1's dryer from a mean time between failures computed over eleven similar machines in the group, three of which run a different grade. He declines to state it as a property of PM-1.

**Semantic question:** Which availability is right? Both, for their declared boundary, period and state classification; neither without them. Does a fleet MTBF say how long PM-1 will run? It is a population measure over declared conditions; it becomes a statement about PM-1 only with an explicit assumption that PM-1 belongs to that population, which is a claim to be recorded, not a computation.

**Tempting collapse:** *availability → reliability*; *fleet MTBF → this unit's remaining life*; *percentage → measure*. The pack records each measure with population, boundary, period, state classification and failure criterion, and records the "belongs to this population" assumption as a claim.

## D. Three hero fables

- **2. The standby diesel that had been dead since spring** carries the event/state/detection triad under a hidden failure: the failure event has an unknown time inside a bounded interval, the fault state has a duration, the detection has a method, and skipped tests are absences that widen the interval. It also carries "no consequence is not no failure".
- **4. Thirty days of remaining life, on a Friday** carries prediction against evidence: a prognosis with threshold, horizon, covered modes and confidence; a decision judged with what it relied on; and a late teardown finding that is the first actual evidence. It separates the confidence of an estimate from the probability of an event.
- **9. The valve that lifted at 10.6 bar** is the ambiguous hero. It carries the question of who declares an asset failed when three criteria and a measurement uncertainty collide, and it shows that the discipline's own answer (the owner sets the criterion) is a pointer to a rule that may not exist yet.

Together the three cover different parts of the pack rather than one distinction three times: fable 2 is about time and states, fable 4 about the relation between projection, observation and decision, and fable 9 about authority over the failure criterion. None of them touches identity across repair, which is why the fourth to add would be **6. Overhauled, rebuilt, or the same motor?**, because it forces age to be per failure mode and per component and makes the tag, the serialised asset and the component three different things.

## E. Mutation ideas

Conceptual only; none is implemented.

**2. The standby diesel that had been dead since spring**
- `detection time → failure time`
- `fault interval with unknown start → fault interval starting at detection`
- `skipped test → test passed` (or `skipped test → nothing to record`)
- `no multiple failure → no failure`
- `failure-finding test → on-condition inspection`
- `last successful test → proof of no fault until detection`

**4. Thirty days of remaining life, on a Friday**
- `prognosis → measured condition`
- `80 % confidence in the estimate → 80 % probability of failure`
- `survival past RUL → prognosis falsified`
- `prognosis → decision to run`
- `RUL for covered modes → RUL for the gearbox`
- `teardown finding → retrospective failure`

**9. The valve that lifted at 10.6 bar**
- `UNDETERMINED → passed` (or `UNDETERMINED → failed`)
- `reading of 10.6 bar → exact lift pressure`
- `re-test result → the result`
- `regulator's tolerance → owner's criterion`
- `one criterion satisfied → failure criterion satisfied`
- `typed non-answer → missing field`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of reliability engineering and maintenance management.

- How an optimal replacement or inspection interval is computed (cost models, Weibull fitting, the six failure patterns as a rule). Fable 4 uses a prognosis and fable 6 an interval, but neither derives one.
- What a criticality ranking of assets is or how it is produced. Consequence categories appear in fable 7 only as the basis for a deferral.
- What a root cause analysis method is, or how deep causation should be pursued. Fable 3 stops at mechanism and cause and takes no position on method.
- Whether software failure or human error is a failure of the item. No fable has software as the item, and the crushed grease line in fable 3 is recorded as a cause, not typed as human error.
- What a safety integrity level, a dangerous undetected failure fraction or a proof-test coverage figure is. Fable 2 has a protective function and a failure-finding test and goes no further.
- How the P-F interval is estimated, or whether an inspection interval should be half of it. Fable 4 has a prognosis, not a P-F estimate.
- What the lifecycle states of a work order are, or when a work order is "closed". Fables 1 and 7 mention closing and deferring without defining either.
- Whether spare parts, logistic delay and maintenance support are part of down time or of maintainability. Fable 10 declares state classifications as a parameter and does not settle them.
- Who pays for a repair, whether a failure is a warranty event, and how the insurer's "asset age" should be answered. Fable 6 records the disagreement and stops.
- What "value" an asset delivers in the asset management sense, or how life-cycle cost is computed. No fable reaches beyond the maintenance function.
- Which condition monitoring technique is appropriate for which failure mode. Fable 5 records coverage as a property of the task and does not judge it.
- How measurement uncertainty should be combined with a tolerance to give a pass or fail rule. Fable 9 makes the absence of that rule the point, and does not supply one.
- Whether commissioning, first energisation or handover is the start of age. Fable 6 uses "entering service" without saying when that was.
- What obsolescence is, or when an item should be retired rather than repaired. Fable 6's overhaul is taken as given.
- How failures are aggregated across a fleet for benchmarking, and what makes two machines "similar". Fable 10 records the population assumption as a claim and does not say how to justify it.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `record-time-vs-occurrence-time`: fable 2 separates the failure event (occurrence), the failure-finding test (detection, a record time) and the repair (effect on state) exactly as the three readings do, and fable 1's restatement of the required function behaves like I-7's effective time: a dated rule that changes what earlier conditions count as. But the failure event's occurrence is known only as the interval (12 March, 14 September], and the kernel requires an exact `occurredAt`. | supports the distinction and the effect reading; contradicts the exact-instant shape (Q17) |
| Q17 (time model beyond instants): the pack's "age" is measured in kilometres, cycles or output as well as hours (fable 6, vocabulary row age), and its intervals are bounded by tests, not stamped by clocks (fable 2). Neither is an `Instant` or a millisecond `Duration`. | appears to contradict the one-time-type assumption |
| `authority-bounded-by-source-domain`: fable 1 has operations authoritative that the line starves and maintenance authoritative that nothing is broken, and neither is authoritative about "failed" until the required function is named; authority is contextual to the proposition. But the owner's standing to set the failure criterion is neither owning the physical state nor observing it; it is declaring the standard the state is judged against, which the two-source enumeration does not name. | supports the contextuality; appears to pressure the two-source enumeration |
| Q16 (conferred standing): fable 9's regulator sets a tolerance by law, fable 9's contractor's bench result counts because of accreditation, fable 8's integrity engineer signs fitness for service because a procedure authorises him. Every consequential judgement in the pack rests on conferred standing. | appears to support opening the third source |
| `authority-class-and-strength-order`: the prognosis in fable 4 is a FORECAST, the teardown finding an observation, the availability figures in fable 10 DERIVED_FACTs whose inputs are declared; R1 holds. But fable 8's assessed condition ("fit for service until March") is a professional judgement by an authorised person resting on findings: not reproducible arithmetic, not an owned state, not an interpretation by an agent. No class names it. | supports the three tiers; no class for a judgement with conferred standing (pressures, with Q15 and Q16) |
| Q9 (does EXTERNAL_OBSERVATION belong on the authority axis): the condition monitoring contractor (fable 4) and the test bench (fable 9) are outside the owner's boundary and observe the owner's asset. What gives their observations weight in the pack is method and accreditation, not which side of the boundary they stand on. | appears to support the review's reading that "outside our boundary" is a provenance fact, not an authority class |
| `provenance-source-and-method`: every finding in fable 8 carries method, location, time and the method's uncertainty; the prognosis in fable 4 carries model, threshold and version. The shape fits, except that measurement uncertainty and instrument calibration have no field, which the precedent's own limitation already names. | appears to support; pressures on instrument uncertainty |
| `received-assessment-before-produced`: the contractor's RUL is a received assessment with producer, version, basis and a confidence that says what it is a confidence of (the estimate being correct, not the machine failing). The pack adds that "of" must also name threshold, horizon and covered failure modes, or the estimate cannot be evaluated later (fable 4). The refusal list is pressured by fable 9: an accredited bench measurement of our valve is an observation with uncertainty, not an assessment, and the pack would not refuse it EXTERNAL_OBSERVATION. | supports the shape; pressures the refusal list (the accredited-laboratory case) |
| Q20 (what a confidence is a confidence of): the pack never uses a bare number; ISO 13381's confidence level is explicitly a figure of merit about the prognosis, and fable 4's dispute is what happens when it is read as a probability of failure. | appears to support the `{ value, of }` shape |
| `subject-reference` and Q13, Q14: fable 6 has three things with three identities at once, the tag (functional location), the serialised asset and the component, and the vendor's nameplate is a label. This is not several identifiers for one subject; it is three subjects with installation relations over time. "Label is not identity" is supported (the nameplate survives a rebuild that renews most of the motor). | supports the rules; superficially similar to Q14 but semantically different (three subjects, not three identifiers) |
| `identity-across-vendor-migration`: the pool rotor's 600 000 km under another motor and its installation into TM-4471 in March is a validity window read at two moments (what was this rotor part of then, and now). The shape transfers; the migration concept does not. | supports the validity-window relation; no evidence for the vendor migration itself |
| `decision-judged-at-the-time`: the deferral (fable 7) and the run-to-shutdown (fable 4) are decisions with who, what, when, under what authority, seeing what, and the outcome does not revise them. Fable 5 adds a case the precedent does not reach: a standing policy (run-to-failure) whose validity rested on an operating-context assumption (redundancy) that later stopped holding; the failure is not in the decision as taken but in nobody re-examining it when its assumption moved. | supports; pressures toward decisions that carry the assumptions they presuppose |
| `corrections-never-overwrite`: fable 1's "no fault found" in June is not corrected by August's erosion finding; both are findings by a method at a time, and the second points back. Fable 2's junior engineer typing the detection date into a mandatory "failure date" field is the overwrite the rule forbids, arrived at by a form rather than by malice. The pack has no correction by anyone, so the "only the author corrects" half is unwitnessed here. | supports the supersede-never-overwrite half; no evidence yet on author-only |
| `evidence-is-a-relation` and the "disagreement beats weight of numbers" stance: fable 9 leaves the valve's status UNDETERMINED with two lifts, three criteria and one uncertainty, which looks like DISPUTED. It is not: what closes it is a rule adopted by the owner, not another supporting artefact, and the pack never derives standing from counting supports and contradictions. | supports the relation; superficially similar to DISPUTED but semantically different (closed by a rule, not by evidence) |
| `reference-resolution-and-causation`: the pack's "failure cause" (fable 3) is a classified set of circumstances recorded at the level of causation that permits a management policy; JA1012 says "root cause" as a final level does not exist. That is a different thing from CAUSED_BY as a demonstrated link between two subjects. "Correlation is not causation" is supported twice: two thickness readings are not a corrosion rate (fable 8), and a normal vibration report is not absence of degradation (fable 5). | supports "correlation is not causation"; superficially similar but semantically different on "cause" |
| `kinds-of-absence`: the pack needs "not looked for" (fable 5: winding insulation was never monitored) to differ from "looked for and not found" (fable 1: no fault found) and from "the test that would have told us was skipped" (fable 2). None of MISSING, UNAVAILABLE, PURGED or NOT_YET_RECEIVED is the first of these, and the skipped tests widen an interval rather than merely being absent. | supports the distinction; pressures the vocabulary with an "unobserved because unmonitored" kind |
| `event-origin-taxonomy`: `MachineStopped` as INDEPENDENT_OBSERVATION fits the trip in fable 5, but the pack's central occurrence, the failure event, is never observed by anyone; it is posited from a detection and placed in an interval. It has no origin cell. Fable 5's automatic trip is also a protective device acting, one of the grid's recorded empty cells. | appears to pressure (an inferred occurrence with no observer; a device that acts) |
| `several-facts-not-one-status`: the "repeat failure" flag in fable 3 is a stored summary that turned out to summarise three work orders, and the two availability percentages in fable 10 are derived measures that must carry their inputs. Both are refused as the precedent refuses them. The functional-failure state, by contrast, is a status the owner declares against a criterion and the pack stores it as a fact. | supports, including the system-of-record exception |
| Negative space, "not the system of record": the maintenance record is the system of record for failure, fault, deferral and work orders in every fable; the pack is on the other side of this shared assumption from both corpora. | appears to contradict the shared assumption |
| `concern-identity-vs-evidence` and the absent REOPENED: fable 7's seal fault is one identity whose evidence moves from degraded to critical; fable 3's three failures are three identities that a tag-keyed concern would have merged. A recurrence after repair is a new failure that points back by mode and mechanism, never the old one reopened. | supports, including the absence of REOPENED |
| `accountability-register-and-nobody`: a deferral needs an accepting party accountable for the consequence (fable 7), and "who declares it failed" (fable 9) cannot be NOBODY. The pack does have escalation: which authority may accept a deferral depends on the consequence category, which is the hierarchy the attention pack's stance refuses. | supports the register; contradicts the no-escalation stance (already marked as a stance) |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage: this is RCM wearing IEC vocabulary.** The pack takes "failed" from Nowlan and Heap through SAE JA1011 (owner-defined, function-relative, context-dependent) and its record shapes from IEC 60050-192 and ISO 14224. That marriage is common in practice but not neutral. Mathematical reliability theory treats failure as a random variable's realisation, functional safety treats it as a dangerous-undetected fraction, and asset management treats it as a loss of value. Each would write different fables. The pack silences them.
- **Every fable was designed by an author who already held the distinction.** Ten designed stories are one author's ten illustrations, not ten observations. Natural evidence that would be stronger: an actual failure-reporting database with its "failure date" fields audited against test logs; a regulator's file on a disputed safety-valve test; a root-cause review's minutes in which the mechanism was contested; a court or insurance dispute over asset age after overhaul.
- **Jurisdiction and industry.** The names and sites are Slovene and central European; the standards are international. But the practice is described from process, utility and heavy industry with a plant maintenance department. Aviation (where RCM began and where the regulator's maintenance programme is binding), rail (EN 50126 RAMS), medical devices and building services each have their own rules on who may declare failure and what a record must hold.
- **Implicit first person.** Every fable is told from inside the owner or operator organisation; the maintainer is sometimes a contractor but the record is always the owner's. A maintenance service provider's record, an insurer's, a manufacturer's warranty database or a regulator's register would have a different "we", or none, and the owner-defines-failure proposition would read differently from each.
- **Hidden technology assumptions.** Tags, work orders, condition monitoring, ultrasonic thickness readings and a computerised maintenance record are assumed. A fleet of hand tools, a building's roof or a medieval bridge is maintained with none of these and the vocabulary of P-F intervals and detection methods barely applies.
- **Vocabulary that looks universal because every fable uses it.** "Item", "function", "failure mode" and "criterion" appear everywhere and will tempt an extractor to make them kernel nouns. They are the discipline's nouns. In particular the pack's "failure mode" is one of at least three current meanings (section I), and an extractor who takes it as settled will mis-read every ISO 14224 dataset.
- **Missing actors and institutions.** No manufacturer, no insurer beyond a questionnaire, no trade union, no regulator as an actor rather than a rule, no second-hand market, no end-of-life. No operator error as a first-class cause. No software.
- **Quantitative assumptions.** The pack speaks of failure rates, P-F intervals and confidence levels as though the populations that make them meaningful exist. In most plants they do not; single-unit assets with no failure history are the norm, and the pack's measures are then either borrowed from generic data (a claim, fable 10) or absent.
- **Hindsight.** Fables 4, 5 and 7 are written knowing the outcome, and the pack's insistence that the decision be judged with what it relied on is itself a stance with hindsight built into the choice of stories. A story in which the deferral was plainly reckless and the outcome was fine would test the stance harder, and none is included.
- **Domains not represented.** Software reliability, human reliability, structural integrity of civil assets, consumables and spares, and anything where "repair" is not meaningful (a fuse, a seal that is only ever replaced).
- **Formulations that are the pack's own.** The failure event with an interval occurrence; the coverage set on an on-condition task; the deferral as a decision with an accepted consequence; the operating-context change as a dated event; recurrence as a derivation over mode and mechanism; a measure carrying population, boundary, period, state classification and failure criterion; UNDETERMINED with its closing rule. No source states any of these as such (section I lists them). An extractor must not attribute them to IEC, ISO or SAE.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- IEC 60050-192:2015, International Electrotechnical Vocabulary, Part 192: Dependability. Not fetched directly (the IEV site refused the session's requests). Its definitions were obtained in-session from two secondary carriers: ISO 14224:2016 clause 3, which reproduces entries 192-01-01 (item), 192-01-23 (availability), 192-02-20 (down state), 192-03-01 (failure), 192-03-02 (error), 192-03-11 (failure cause), 192-03-12 (failure mechanism), 192-03-17 (failure mode), 192-04-01 (fault), 192-04-08 (latent fault), 192-06-06 (corrective maintenance) and 192-06-07 (condition-based maintenance) with their source lines; and a Czech bilingual terminology dictionary carrying the ČSN adoption of IEC 60050-192 (entries 192-03-01, 192-03-02, 192-03-17, disabled state, 192-06-06). Influenced A2, A3, A8 and the rows failure, fault, latent fault, failure mode, failure mechanism, failure cause, up/down state, availability, reliability, maintainability, corrective maintenance.
- ISO 14224:2016, Petroleum, petrochemical and natural gas industries: Collection and exchange of reliability and maintenance data for equipment. Preview sample fetched in-session and text-extracted; clause 3 read in full (definitions 3.1 to 3.45). Influenced the rows equipment unit, boundary, maintainable item (via indenture level), degraded failure, hidden failure, detection method, demand, failure on demand, and fables 2, 3 and 7. Its taxonomy annexes were not available in the sample.
- ISO 13381-1:2015, Condition monitoring and diagnostics of machines: Prognostics, Part 1: General guidelines. Preview sample fetched in-session; clauses 3, 4 and 5.1 read. Its definitions of prognosis, prognostics, confidence level, estimated time to failure, remaining useful life and predictive horizon, and its statements that "there can be no exactitude in the process" and that "a failure has to be defined in terms of the monitored parameters", shaped A6, the rows prognosis, confidence level and failure criterion, and fable 4. The 2025 edition exists and was not read.
- ISO 13372:2012, Condition monitoring and diagnostics of machines: Vocabulary. Not fetched directly; used through the entries ISO 13381-1 sources from it (prognosis 10.2, prognostics 1.15, root cause 8.9) and through secondary summaries.
- SAE JA1012:2002, A Guide to the Reliability-Centered Maintenance (RCM) Standard. Fetched in-session as a public PDF and text-extracted; the definitions clause (3.1 to 3.37), sections 6 to 8 and 13 read, including its quotations of SAE JA1011 sections 5.1 to 5.7. Influenced A1, A5, the rows required function, operating context, functional failure, failure mode, failure effect, failure consequence, hidden failure, multiple failure, potential failure, P-F interval, failure-finding task, run-to-failure, scheduled discard and restoration (folded into preventive maintenance), age, owner/user, and fables 1, 2, 5, 6. The passage on "root causes" (8.3.1) shaped the pack's refusal of a final level of causation.
- SAE JA1011:1999 (revised since), Evaluation Criteria for RCM Processes. Not fetched directly; its seven questions and section wording used as quoted in JA1012 and in a secondary encyclopaedia entry fetched in-session.
- Nowlan, F. S. and Heap, H. F., Reliability-Centered Maintenance, 1978. From prior familiarity only (the primary PDF was not fetched); the six conditional-probability patterns, the hidden-function concept and the on-condition idea. Influenced A5 and the negative-space refusal to derive intervals from patterns.
- Moubray, J., Reliability-centred Maintenance (RCM II), 2nd ed. 1997. From prior familiarity; the P-F interval presentation and the consequence categories, largely as JA1012 restates them.
- EN 13306:2017, Maintenance: Maintenance terminology. Not fetched directly; its definitions of preventive maintenance ("intended to assess and/or to mitigate degradation and reduce the probability of failure"), corrective, deferred and immediate corrective maintenance, improvement and modification, and its maintenance-type tree were taken from a maintenance manual quoting the standard (fetched in-session) and from secondary search summaries (degradation as "adverse change in physical condition, with time, use or due to an external cause"). Influenced the rows degradation, preventive maintenance, corrective maintenance, deferral, repair/restoration.
- NASA Reliability-Centered Maintenance Guide for Facilities and Collateral Equipment, 2008. Fetched in-session (glossary read). Used as evidence of terminological disagreement (its failure mode example) and for "potential failure: an identifiable condition that indicates a failure is imminent".
- ISO 55000:2024, Asset management: Vocabulary, overview and principles. Secondary summaries only; the definition of asset as anything with potential or actual value. Used only to bound negative space.
- Repairable-systems theory (Ascher and Feingold 1984; Brown and Proschan 1983 on imperfect repair; Kijima 1989 on virtual age). From prior familiarity; the as-good-as-new and as-bad-as-old limits, A7, the row of that name and fable 6. No source was fetched.

**Terminology on which sources disagree**

- Failure mode. IEC 60050-192 and ISO 14224: the manner in which failure occurs, an observed effect at the boundary (external leakage, fail to start). SAE JA1011/JA1012: a single event which causes a functional failure, described at a chosen level of causation (impeller nut comes adrift). NASA: the reason the item failed (bearing seized) as against the failure (motor stops). The pack adopts the RCM meaning for its fables and notes the ISO 14224 meaning in the vocabulary row; a dataset built to ISO 14224 would classify fable 3 as one mode.
- Failure and functional failure. IEC: failure is an event, the loss of ability; the state after it is a fault. RCM: "functional failure" is a failed state, and "failure mode" is the event. The two vocabularies map (RCM failure mode is close to IEC failure event plus cause; RCM functional failure is close to IEC fault), but not word for word.
- Fault. IEC: an internal state of inability, which "can exist without a failure" (ISO 14224 note citing ISO 20815). Everyday and software usage: a defect or an error. Functional safety (ISO 26262) adds latent and dual-point faults with their own definitions. The pack keeps the IEC sense.
- Hidden failure. ISO 14224: a failure "not immediately evident to operations and maintenance personnel", a fact about a particular failure. JA1011: a failure mode whose effects do not become apparent to the operating crew under normal circumstances, a property of the mode by design. Whether a hidden failure is "a failure" before detection is answered yes by both (the event occurred; the fault existed) and the pack follows them; some maintenance data practice records the detection date as the failure date, which the pack treats as the error in fable 2.
- Root cause. ISO 14224 makes root cause a synonym of failure cause. ISO 13372 defines it as conditions at the beginning of a sequence of events. JA1012 says the term "implies that it is possible to arrive at a final and absolute level of causation" and that this is usually neither possible nor necessary. The pack follows JA1012.
- Predictive versus condition-based maintenance. EN 13306 makes predictive a sub-type of condition-based (a forecast derived from analysis of degradation). IEC 60050-192 lists both under preventive maintenance. NASA equates condition monitoring with predictive maintenance. ISO 13381 speaks of prognostics and does not use "predictive maintenance" as a type.
- Remaining useful life. ISO 13381-1: remaining time before system health falls below a defined failure threshold. Secondary sources: time until the component no longer meets its design specification. The difference is whether the threshold is the user's or the designer's; the pack sides with ISO 13381 and with RCM (the user's).
- Corrective maintenance. IEC: after fault detection, to effect restoration. EN 13306: after fault recognition, to restore to a state in which it can perform a required function. Practice often labels repair of a degraded but not failed item corrective; the pack's fable 7 depends on that not being done silently.

**Important traditions not represented**

Mathematical reliability and survival analysis (Weibull fitting, renewal and non-homogeneous Poisson processes, optimal replacement models), the prognostics and health management community's data-driven RUL estimation, functional safety (IEC 61508's dangerous undetected failure fraction, proof-test coverage and probability of failure on demand), risk-based inspection for static equipment (API 580 and 581), rail RAMS (EN 50126), military FMECA (MIL-STD-1629A), total productive maintenance and OEE, ISO 55000 asset management's value language, and human reliability analysis. Each would accept parts of section B and dispute parts of section A, most sharply A1 (functional safety and mathematics define failure without an owner) and A6 (PHM would treat a validated prognosis as evidence).

**Deliberate choices made by this pack**

- Failure is owner-defined and function-relative (from JA1011), extended by the pack to say that restating the required function is a dated event after which earlier physical conditions change status.
- Failure is an event with an occurrence that may be known only as an interval; no source says this, though ISO 14224's note on hidden failures ("occurred at an earlier point of time, but were first observed at demand") is the seed.
- Recurrence is a claim about failure mode and mechanism, never about the tag; sources define neither recurrence nor repeat failure.
- Age is per component and per failure mode after maintenance (from JA1012's definition of age since a restoring task, combined with imperfect-repair theory); the sources do not combine the two.
- A prognosis is evaluable only against its threshold, horizon, covered modes and confidence; ISO 13381 supplies the parts and the pack supplies the rule that the estimate is not falsified until the horizon passes.
- The RCM meaning of failure mode is used in fables, with the ISO 14224 meaning recorded rather than reconciled.
- Fault is kept in the IEC sense (a persisting state), against everyday usage.

**Executable interpretations rather than statements made by a source**

- The typed non-answer UNDETERMINED for a failure status, carrying the rule that would close it (fable 9).
- A failure event whose occurrence is a bounded interval, widened by skipped tests (fable 2).
- A coverage set of failure modes attached to an on-condition task, against which "the monitoring failed" is evaluated (fable 5).
- A deferral as a decision record with an accepting authority and a named accepted consequence (fable 7).
- An operating-context change or function restatement as a dated event with an effective date (fable 1).
- Recurrence derived at read time from matching mode and mechanism, never stored as a flag (fable 3).
- A repair recorded as a list of renewed components, with age derived per component and per failure mode (fable 6).
- A finding as a tuple of method, location, time and uncertainty; an assessed condition as a separate record by an authorised person with a validity period (fable 8).
- A prognosis record carrying threshold, horizon, covered modes and a confidence that is of the estimate (fable 4).
- A measure (availability, failure rate) as a value that carries population, boundary, period, state classification and failure criterion, and "this unit belongs to that population" as a recorded claim (fable 10).
