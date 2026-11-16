# Pack draft: Requirements & Verification

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: requirements engineering and verification and validation as practised in systems engineering, by the kind of practitioner who writes and baselines requirements, plans verification, signs verification conclusions and sits in front of a compliance matrix and a review board. The pack adopts the ISO/IEC/IEEE 15288 and 29148, INCOSE and NASA tradition with a certification flavour (DO-178C, ARP4754A) for traceability and independence; the behaviour-driven "the example is the requirement" lineage and the CMMI/IEEE 610 swapped-terms usage are recorded in section I, not adopted.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A need and a requirement are different things with different owners.** A need is what a stakeholder wants to be true in the world; a requirement is a statement somebody wrote to translate that need, with conditions and constraints, into something a supplier can be held to. The translation can be wrong, and the requirement can be met while the need is not. The pack never lets one stand in for the other.

2. **Verification and validation answer different questions to different audiences.** Verification asks whether the realised item conforms to its specified requirements; validation asks whether the item fulfils the need in its intended use. A fully verified system can fail validation, and the discipline treats that as an expected, budgeted outcome, not a paradox. The pack records both, separately, against different referents.

3. **A test produces an observation; a person produces a verification conclusion; a register holds a conformity status; an authority makes an acceptance decision.** These are four records with four authors, and each can be withdrawn without withdrawing the others. Collapsing them into one green cell is the single most common failure the practitioner sees.

4. **A verification conclusion is only ever about a specific configuration, by a specific method, against a specific version of a requirement, at a specific time.** Strip any of those four and the conclusion becomes a rumour. The pack does not carry "verified" as a bare property of a requirement.

5. **Traceability is a claim with a direction and an author.** A trace link says "this artefact was written to satisfy, cover, or derive from that one". It is asserted by somebody, it can be wrong, and it is not evidence that the target is satisfied. The pack stores who asserted each link and what relation it asserts.

6. **A requirement that cannot be verified is not yet a requirement.** It may be a valid statement of need, a design goal or a wish. Until a method exists that could in principle produce a conclusion, the discipline refuses to baseline it and the pack refuses to attach conformity to it.

7. **Not meeting a requirement and being released anyway are compatible, and the requirement survives.** A concession, deviation or waiver is a decision by an authority that a specific non-conforming item or lot may proceed. It changes the item's disposition, not the baseline. The next item is measured against the unchanged requirement.

8. **A baseline is a moment, not a quality.** Before it, a requirement is a draft that can be reworded freely; after it, every change is a controlled event with a version, and every verification record points at a version. "The requirement" without a version is a shorthand the pack will not honour.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **stakeholder need** | What a named stakeholder wants to be true, in their words, in the operational context. Owned by the stakeholder. | a requirement (the engineering translation of it); an expectation nobody wrote down |
| **requirement** | A statement, with an identifier and a version, that translates a need with its conditions and constraints into something a supplier can be held to. Has an author, a rationale and an assigned verification method. | the need; the acceptance criterion; the specification document containing it |
| **specification** | A controlled document that holds a set of requirements for an item at a level. | a single requirement; the design |
| **design constraint** | A requirement that restricts how the solution may be built, imposed from outside the item (regulation, interface, reuse). | a design decision made freely by the designer |
| **derived requirement** | A requirement that arises from a design or architecture decision rather than directly from a parent requirement. Its parent is a decision, not a requirement, and it must be shown to the safety or acceptance authority precisely because no parent vouches for it. | a child requirement allocated from a parent; an orphan to be deleted |
| **allocated requirement** | A parent requirement's demand apportioned to a lower-level item. Has a requirement parent. | a derived requirement |
| **acceptance criterion** | A condition an acquirer or product owner states must hold before they will accept a delivery. Owned by the acquirer. May be narrower, broader or orthogonal to the requirement set. | the requirement itself; the test that checks it |
| **baseline** | The event at which a requirement set was agreed and placed under change control, and the resulting versioned snapshot. | a quality of a requirement; the latest edit |
| **requirement version** | A specific wording of a requirement identifier, valid from a baseline or approved change. Verification records attach to versions. | the requirement identifier |
| **change request** | A controlled proposal to alter a baselined requirement, with a disposition by a board. Until approved it changes nothing. | the change itself; a deviation |
| **verifiable** | The property that a method exists which could, in principle, yield a conclusion about conformity. Decided at writing time. | "we have a test for it"; "it is testable by test only" |
| **verification** | Confirmation, through objective evidence, that a realised item conforms to a specified requirement version. Answers "did we build it right". | validation; testing (one method among four); acceptance |
| **validation** | Confirmation, through objective evidence, that the item fulfils the stakeholder need in its intended use and environment. Answers "did we build the right thing". | verification; "the customer signed" |
| **verification method** | One of test, analysis, inspection, demonstration, assigned to a requirement at writing time. Each licenses a conclusion of a different kind and strength. | the test procedure; the verification conclusion |
| **test** | Operating the item under controlled conditions to obtain measured data. Yields observations. | verification as a whole; demonstration (no detailed data) |
| **analysis** | Reasoning from models, calculation or similarity to a predicted result. Yields a prediction, licensed by the model's assumptions. | a measurement; a test that was skipped |
| **inspection** | Examination of the realised item or its documents against a stated characteristic. | review of a requirement's wording |
| **demonstration** | Showing that the item does the required thing, with observation but without detailed measurement. | a test with data; a sales demonstration |
| **verification by similarity** | Analysis that reuses evidence from a heritage item on the claim that the new item and environment are similar enough. The similarity claim has an author. | evidence about the new item |
| **configuration under test** | The exact build, hardware, software, fixtures and environment on which a verification action was performed. | the configuration that will be delivered; "the system" |
| **representative configuration** | A configuration under test that somebody has argued is close enough to the delivered one for the conclusion to transfer. The argument is a record. | the delivered configuration |
| **test result** | The observation a verification action produced: values, pass or fail against the procedure's own criteria, anomalies, date, operator, equipment. Authored by whoever ran it. | the verification conclusion; conformity |
| **verification conclusion** | A signed judgement by a verification engineer that specific evidence satisfies (or fails) a specific requirement version for a specific configuration. Can be withdrawn when the evidence is impeached. | the test result; "pass" |
| **conformity status** | The entry in the compliance or verification matrix for a requirement version: for example not started, in progress, conforming, non-conforming, conforming under concession. Derived from conclusions; never edited by hand. | the conclusion; acceptance |
| **non-conformance** | A recorded finding that an item does not meet a requirement version. Opens a disposition. | a failed test step (which may or may not become one); a defect in the requirement |
| **concession / deviation / waiver** | A decision by an authority with standing that a named non-conforming item, lot or period may proceed although the requirement is unmet. The requirement is unchanged. | a change to the requirement; conformity |
| **acceptance** | A decision by the acquirer, or whoever the contract names, to accept a delivery. Informed by verification and validation; not identical to either. | verification closure; use of the system |
| **trace link** | An asserted, authored, directed relation between two artefacts naming the relation type: satisfies, covers, derives-from, allocates-to. | evidence; coverage; a database join |
| **coverage** | The claim that every requirement version in a set has at least one trace link of a stated type to an artefact of a stated kind. Says nothing about satisfaction. | verification; completeness of the requirement set |
| **independence** | The person or organisation that produced the verification evidence or conclusion is not the author of the item verified. A property of the record, graded by the assurance level demanded. | objectivity in general; an external company |
| **anomaly** | Anything observed during a verification action that departs from expectation, before anybody has decided whether it is a test error, an item failure or a requirement defect. | a non-conformance; a bug |
| **verification closure** | The state in which every requirement version in the baseline has a conformity status other than open, and every anomaly has a disposition. | acceptance; validation |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The pump that passed at sea level

**Actors and things:** Vesna Kralj, test engineer at a supplier of coolant pumps; Tomaž Hren, verification lead at the integrator; requirement PMP-041 v2 ("the pump shall deliver 12 l/min at 2 400 m altitude"); test bench TB-3 in Ljubljana at 300 m; the delivered pump serial 0117; the compliance matrix.

**Story:** On 3 March Vesna runs PMP-041 on TB-3 with pump 0117 and an inlet pressure regulator set to simulate 2 400 m. The procedure passes, 12.4 l/min. Tomaž signs a verification conclusion and the matrix turns green. In June the integrator installs 0117 with a longer inlet hose than the bench had, and a field engineer at 2 100 m measures 10.9 l/min. Vesna's result is not wrong; the bench measurement stands as recorded. What Tomaž signed was a conclusion about configuration TB-3 plus regulator, and nobody had written the argument that this configuration represented the installed one.

**Semantic question:** Is the test result invalidated? No, it is a true observation about the bench. Is the verification conclusion invalidated? Yes, because its representativeness argument was missing, and it is withdrawn with a reason. Is PMP-041 non-conforming? Only once a new verification action on the installed configuration says so; until then its status reverts to open, not to failed.

**Tempting collapse:** *test passed → requirement verified*, *bench configuration → delivered configuration*. The pack records the conclusion as attached to a configuration under test plus an explicit, authored representativeness claim, and lets the conclusion fall when the claim does.

### 2. Sixty seconds that meant two things

**Actors and things:** Nurse Ana Bregar at a regional hospital; Dr Matej Oblak, clinical lead who stated the need; requirement ALM-207 v1 ("the monitor shall silence an audible alarm within 60 s of acknowledgement"); the product team's acceptance criterion written as a scenario ("Given an alarm is sounding, When the acknowledge control is pressed, Then the alarm is silent within 2 s"); the delivered monitor; the ward at night.

**Story:** The stated need, in Matej's words in the January workshop, was "a nurse alone at night can quiet a nuisance alarm without leaving the patient". The requirements analyst wrote ALM-207. The product team wrote the scenario, which is stricter on time and passes in 0.8 s on every build. Verification closes in April. In the ward in May Ana finds that acknowledgement requires pressing two controls on opposite sides of the housing, which needs two hands; when she is holding a patient she cannot do it. Every requirement is met, every acceptance criterion is met, and the need is not.

**Semantic question:** Did verification fail? No, ALM-207 v1 is conforming and the record stays. Did validation fail? Yes, against the need as Matej stated it, and the validation finding is a separate record. Is the acceptance criterion a requirement? No; it is the product team's condition, narrower in one respect (2 s) and silent on the respect that mattered.

**Tempting collapse:** *requirement satisfied → need met*, *acceptance criterion passed → requirement satisfied*, *stricter criterion → safer conclusion*. The pack records the need with its owner and words, the requirement as a translation with an author, and validation as a finding against the need, so that "verified and not validated" is a normal, expressible state.

### 3. The wall that was too thin and shipped anyway

**Actors and things:** Requirement HSG-113 v3 ("housing wall thickness shall be no less than 5.0 mm"); lot L-2026-07 of 200 housings measured at 4.7 mm; the Material Review Board chaired by Irena Potočnik; the supplier's quality manager Bojan Šuštar; the next lot, L-2026-09.

**Story:** Inspection on 15 July finds the whole of lot L-2026-07 at 4.6 to 4.8 mm. A non-conformance is opened. Bojan requests a deviation for this lot only, with a stress analysis showing margin at 4.5 mm. On 22 July the board grants it for the 200 units. In September lot L-2026-09 arrives at 4.7 mm again and Bojan's inspector marks it conforming "as per the July decision". Irena rejects the entry: the July decision named a lot, not a thickness.

**Semantic question:** What did the board change? The disposition of 200 named units, from non-conforming to released under concession. Did HSG-113 change? No, v3 stands at 5.0 mm. Is L-2026-09 conforming? No; it is non-conforming and needs its own disposition or a change request to the requirement.

**Tempting collapse:** *deviation granted → requirement relaxed*, *released → conforming*. The pack records the concession as a decision with an authority, a scope (units, lot or period) and a date, and leaves the requirement version untouched.

### 4. The number the model gave and the number the rig gave

**Actors and things:** Requirement THM-058 v1 ("electronics enclosure internal air temperature shall not exceed 50 °C at 40 °C ambient"); thermal analyst Peter Vidmar with a computational model; test engineer Nataša Kos with a climatic chamber; the verification plan assigning THM-058 the method "analysis"; a later qualification test.

**Story:** Peter's analysis predicts 46 °C and in February a verification conclusion by analysis is signed; the matrix says conforming. In August a qualification test run for another requirement happens to log 52 °C inside the enclosure at 40 °C ambient. Nataša raises an anomaly. Peter finds his model assumed a fan curve from an older supplier. Both records are kept: a prediction of 46 °C licensed by stated assumptions, one of which was false, and a measurement of 52 °C on a specific configuration.

**Semantic question:** Was THM-058 verified in February? A conclusion by analysis was validly signed; it is now withdrawn because an assumption failed, which is different from never having existed. Does the August measurement verify or fail THM-058? It is evidence; a new conclusion must be written, since the test was not planned against THM-058 and its configuration must be checked. Which method should THM-058 have had? That is a planning judgement, recorded as such.

**Tempting collapse:** *analysis conforming → measured conforming*, *any measurement → verification of every requirement it touches*. The pack records the method on every conclusion, and records the assumptions an analysis rests on so that a later observation can impeach them by name.

### 5. The requirement that moved after the test

**Actors and things:** Requirement COM-012, versions v2 and v3; the Configuration Control Board; test engineer Luka Zupan; the requirements tool's status column; auditor Helga Brandstätter.

**Story:** COM-012 v2 ("latency shall not exceed 200 ms") is verified by test on 10 April, and Luka's conclusion is signed. On 2 May a change request tightening it to 150 ms is approved and v3 is baselined. The tool keeps the identifier and shows "verified" beside COM-012. In July Helga asks for the evidence behind 150 ms and finds only the April test, whose measured value was 180 ms. Nobody lied; the tool displayed a conclusion about v2 beside the text of v3.

**Semantic question:** Is COM-012 verified? The question is malformed; v2 is, v3 is not. Did the change request invalidate the April conclusion? No, it is still true of v2; v3 simply has no conclusion yet. Can the April evidence be reused? The 180 ms observation can be cited in a new conclusion for v3, which would be a fail.

**Tempting collapse:** *verified once → verified now*, *same identifier → same requirement*. The pack attaches every conclusion to a requirement version and derives status per version, so that a new version is born open.

### 6. Who says this test covers that requirement

**Actors and things:** Developer Jure Klemenčič, who wrote function F, its unit test T-311 and the trace link T-311 covers SR-88; requirement SR-88 v1 (a level A software requirement); the traceability report; verification engineer Katarina Rus, assigned as independent verifier; the certification authority's reviewer.

**Story:** The traceability report shows 100 % of requirements with at least one test. The reviewer samples SR-88 and asks who asserted the link and what it asserts. It was Jure, linking his own test to a requirement his own code implements; the test exercises one of three conditions in SR-88. Katarina, when she finally reviews it, writes that T-311 covers SR-88 partially and that the link was not independent. The coverage figure was a count of links, not of satisfied requirements.

**Semantic question:** Is the trace link false? Not entirely; it asserted "covers", which was partially true. Was SR-88 verified? No conclusion by an independent verifier exists, so no. Does 100 % coverage mean anything? It means every requirement has at least one authored link of some type; nothing about strength, completeness or independence.

**Tempting collapse:** *link exists → requirement covered*, *covered → verified*, *author of code → acceptable author of its verification*. The pack stores each link with its author, its relation type and, where the assurance level demands, an independence attribute, and computes coverage only over links of the stated type.

### 7. Three signatures on one number

**Actors and things:** Technician Samo Gruden, who ran the test; verification engineer Maja Lesjak, who signed the conclusion; quality lead Andrej Petek, who maintains the compliance matrix; thermocouple TC-14 and its calibration certificate; requirement THM-061 v2 ("surface temperature shall not exceed 50 °C").

**Story:** On 4 June Samo records 47.3 °C with TC-14. On 6 June Maja signs "THM-061 v2 satisfied by test TR-2026-118". On 7 June Andrej's matrix shows conforming. On 30 June a calibration audit finds TC-14's certificate expired on 20 May, and an as-found check shows it reading 4 °C low. Samo's record is untouched; it is what he observed with that instrument. Maja withdraws her conclusion, citing the calibration finding. The matrix status reverts to open by derivation. Nobody edits a cell.

**Semantic question:** Which of the three records is wrong? None was wrong when made; one is now withdrawn. Is THM-061 non-conforming? Not yet; a corrected reading would be about 51 °C, but that is an inference, not a measurement, and a new verification action is due. Who may withdraw the conclusion? Its author or a verification authority above her, with a stated reason; the technician cannot, and the quality lead cannot by editing the matrix.

**Tempting collapse:** *test passed → requirement satisfied → matrix green*, *impeached instrument → the measurement never happened*, *withdrawn conclusion → non-conformance*. The pack keeps the observation, the conclusion and the derived status as three records with three authors, and lets impeachment travel from evidence to conclusion to status in that direction only.

### 8. The requirement with no parent

**Actors and things:** Designer Tine Vrhovec; the derived requirement LLR-402 ("the watchdog shall reset the processor within 50 ms of a missed heartbeat"); the requirements review board; safety assessor Dana Horvat; the design decision D-17 to use a single-processor architecture.

**Story:** A traceability check flags LLR-402 as an orphan: no parent requirement. The board's first instinct is to delete it or invent a parent. Tine explains that it exists because D-17 introduced a single point of failure that the architecture then had to guard. Dana insists it be kept, marked derived, its parent recorded as D-17, and routed to her, because a requirement no higher requirement asked for is exactly the kind that can introduce an unanalysed failure condition.

**Semantic question:** Is an orphan requirement a defect? An unexplained one is; a derived one with a recorded design parent is not. Who must see it? The safety assessment, because no parent vouches for it. Does it need verification like any other? Yes, and its method is assigned at writing.

**Tempting collapse:** *no parent requirement → not a requirement*, *derived → child of the nearest plausible parent*. The pack lets a requirement's parent be a design decision, and records the routing to the safety authority as a consequence of that parentage.

### 9. The interface shall be intuitive

**Actors and things:** Acquirer's programme manager Franc Jereb, who wrote UI-003 v0 ("the operator interface shall be intuitive"); supplier's requirements engineer Lea Marolt; the baseline review on 12 February; usability specialist Rok Ambrožič; a proposed rewrite.

**Story:** At the baseline review Lea objects that UI-003 has no method that could yield a conclusion. Franc says "demonstration". Lea asks what observation would make the demonstration fail. Rok proposes a rewrite: "a trained operator shall complete task set TS-1 with no more than one error in ten trials", method test. Franc accepts the rewrite reluctantly and says the original captured what he meant better. Lea agrees, and records the original wording as a stakeholder need with Franc as owner, and the rewrite as the requirement that translates it.

**Semantic question:** Was UI-003 v0 a requirement? It was a need in requirement clothing; it could not be baselined. Is the rewrite the same thing? No, it is a translation, and validation later must still ask whether meeting it makes the interface intuitive to Franc's operators. What did the review change? It moved a statement from one category to another and created a new artefact with a trace to the first.

**Tempting collapse:** *stated as "shall" → requirement*, *unverifiable → discard*, *rewrite → same statement*. The pack keeps the need as a first-class owned record and refuses conformity status to anything without a method.

### 10. Who accepted the sorting line

**Actors and things:** Supplier Mravlja Automation; the customer, a regional postal operator represented by operations director Milena Kastelic; the contract's acceptance clause ("acceptance upon successful completion of the acceptance test procedure ATP-1"); ATP-1 with 40 steps; the sorting line in daily use since 3 April; an unpaid final invoice.

**Story:** ATP-1 is run on 1 April with Milena present. Steps 17 and 33 fail (barcode misreads above a rate threshold). The supplier records a non-conformance and proposes a fix by June. The customer starts using the line the next day because the old line was decommissioned. In August the supplier claims acceptance by use and demands payment; the customer says ATP-1 never completed successfully and no acceptance certificate was signed. Both parties' verification records agree entirely: 38 steps passed, 2 failed, the fix was delivered in June and never re-tested because the line could not be taken offline.

**Semantic question:** Was the line verified against its requirements? Partly, and the records say exactly which. Was it validated? Four months of operation are validation evidence, but nobody has written the validation conclusion. Was it accepted? The discipline cannot say. Acceptance is a decision by the authority the contract names, under the conditions the contract states, and neither the verification records nor the operational use are that decision. Whether use constitutes acceptance is a question of contract and law, not of verification. The pack records acceptance status as OUTSIDE THE MANDATE, with verification status per requirement fully recorded and two named events that would close it: a signed acceptance act by Milena or her delegate, or a contractual or legal determination that use constituted acceptance. This is the pack's deliberately ambiguous fable.

**Tempting collapse:** *38 of 40 passed → substantially accepted*, *in operational use → validated → accepted*, *acceptance test → acceptance*. The pack records what verification can record and marks the acceptance question as outside its mandate rather than inferring an authority's decision from evidence.

## D. Three hero fables

- **7. Three signatures on one number** carries the pack's central distinction: observation, conclusion and derived status are three records with three authors, impeachment travels one way, and nobody edits a matrix cell. Without it the whole pack collapses into a pass/fail column.
- **2. Sixty seconds that meant two things** carries need versus requirement versus acceptance criterion, and verification versus validation, in one ward at night. It is the fable that makes "verified and not validated" a normal state rather than a scandal.
- **10. Who accepted the sorting line** is the ambiguous hero. It carries the boundary of the discipline: verification and validation records can be complete and acceptance still undetermined, because acceptance is an authority's act under a contract. It forces the typed non-answer OUTSIDE THE MANDATE.

Together the three cover different parts of the pack. Fable 7 is inside verification, about the anatomy of one conclusion. Fable 2 is about the referents on either side of verification, the need above it and the acceptance criterion beside it. Fable 10 is about where verification ends and another authority begins. None of them repeats the configuration, versioning or traceability distinctions, which live in fables 1, 5 and 6. If a fourth were added it would be **3. The wall that was too thin and shipped anyway**, because a concession is the one record in which "non-conforming" and "released" coexist by an authority's decision, and no other hero shows an authority acting on a verification outcome without changing the requirement.

## E. Mutation ideas

Conceptual only; none is implemented.

**7. Three signatures on one number**
- `test passed → requirement satisfied`
- `requirement satisfied → matrix conforming` (status stored, not derived)
- `impeached instrument → measurement deleted`
- `withdrawn conclusion → non-conformance recorded`
- `quality lead edits status → status changes`
- `conclusion withdrawn → observation withdrawn`

**2. Sixty seconds that meant two things**
- `requirement satisfied → need met`
- `acceptance criterion → requirement`
- `stricter criterion → stronger conclusion about the need`
- `need → requirement text` (the stakeholder's words replaced by the analyst's)
- `validation failed → verification record withdrawn`
- `all requirements conforming → validated`

**10. Who accepted the sorting line**
- `acceptance test completed → accepted`
- `38 of 40 passed → accepted with minor non-conformances`
- `in operational use → validated`
- `validated → accepted`
- `OUTSIDE THE MANDATE → not accepted` (the non-answer read as a negative answer)
- `supplier's assertion of acceptance → acceptance`

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of requirements engineering and verification.

- How to elicit needs from stakeholders in the first place (interviews, workshops, observation); the fables begin after a need has been stated.
- How to prioritise or rank requirements, or how to resolve conflicts between two stakeholders' needs.
- What the full set of quality characteristics of a requirement statement is beyond verifiable, and how to score a requirement set for completeness or consistency.
- How to write a requirement (syntax patterns, shall/should/may, units and tolerances); fable 9 shows one rewrite, not a grammar.
- Whether non-functional or quality requirements are a distinct kind with distinct verification; the pack's requirements happen to be quantitative and it does not generalise.
- How to select a verification method for a given requirement, or how much analysis is enough before test becomes mandatory; fable 4 records a planning judgement and does not rule on it.
- How structural coverage of code relates to requirements coverage, and what percentage means what at which assurance level.
- What forms of independence exist (technical, managerial, financial) and which assurance level demands which; fable 6 witnesses only "the author verified his own work".
- How a Configuration Control Board or Material Review Board is constituted, who sits on it and by what rule it decides; the fables show boards deciding, not how.
- How a requirement change propagates to derived and allocated children, and whether their verification is automatically reopened.
- What happens to verification records when an item is modified in service, repaired or upgraded.
- Whether validation can be performed by analysis or simulation before any item exists, and what such early validation licenses.
- How acceptance criteria written as scenarios should be automated, kept in step with requirements, or treated as documentation.
- What the legal effect of operational use, partial payment or silence is on acceptance; fable 10 names the question and leaves it outside the mandate.
- How regulatory certification (a type certificate, a conformity assessment) relates to acceptance by a customer; no fable has a regulator as an actor.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-bounded-by-source-domain`: the pack agrees that authority is contextual to the proposition (Samo is authoritative that TC-14 read 47.3 °C and has no standing over conformity, fable 7). But every consequential judgement in the pack (a verification engineer's conclusion, a Material Review Board's concession, an acquirer's acceptance) is made by someone who neither owns nor observes the subject; their standing is conferred by role, contract or plan (fables 3, 7, 10). The corpora's two sources of standing cannot say who may sign a conclusion. | supports the contextuality; appears to pressure the two-source enumeration (Q16) |
| Q16 (conferred standing): in this discipline conferred standing is not a third road but the main one. Independence (fable 6) is a further refinement the core has no place for: the author of an item is denied standing to verify it even though he observes it best. | appears to pressure |
| `authority-class-and-strength-order`: R1 holds in the pack in the direction the core states it, and further: a conformity status derived from a conclusion derived from an impeached measurement falls with it (fable 7). But a signed verification conclusion is none of the six classes: not owned or observed, not reproducible arithmetic, not a forecast. An analysis result (fable 4) is a prediction about a present property resting on stated assumptions, which the conjectural tier does not describe either. | supports R1; no class fits a professional judgement (neighbour of Q15) |
| `authority-class-and-strength-order`, the word "licenses": the pack's verification method (test, analysis, inspection, demonstration) also "licenses a conclusion of a different strength". That is a strength order over how evidence was produced, which is the core's provenance axis, not its authority axis. Same word, different axis. | superficially similar but semantically different |
| `provenance-source-and-method`: `{source, method, methodVersion, capturedAt, basis}` fits a test result well. The pack needs the instrument and its calibration status on the record (fable 7), which the precedent's own limitation names ("an instrument has a calibration") and does not carry; and the chain technician, engineer, matrix is three hops (fable 7), where provenance is one. | supports the shape; appears to pressure the version asymmetry and the one-hop limit (Q19) |
| `record-time-vs-occurrence-time`: fable 7 is the knowledge reading exactly (the certificate expired on 20 May in the world; the record learned it on 30 June; Maja's 6 June conclusion is judged against what she could know). The pack adds a referent the three readings do not name: which version of the requirement a conclusion was made against (fable 5), which behaves like the effect reading with a baseline as the rule. | appears to support; baselines resemble the effect reading |
| `subject-reference`, Q13 (`type` inside identity): UI-003 v0 is reclassified from requirement to stakeholder need without ceasing to be the same statement (fable 9), and COM-012 keeps its identifier across versions with different content (fable 5). The pack needs identity stable across reclassification and versioning; the fixed triple does not offer it. | supports the three rules; appears to pressure the fixed triple (Q13) |
| `corrections-never-overwrite`, the never-overwrite half: Samo's record is never edited, Maja's conclusion is superseded by a withdrawal that points at it, the matrix reverts by derivation (fable 7). | appears to support |
| `corrections-never-overwrite`, the "only the author corrects" half: a verification authority above Maja may withdraw her conclusion, and that is neither her act nor a claim by a second party; it is conferred (fable 7). A concession (fable 3) is a fourth neighbouring shape beside correction, credit note and terms amendment: the requirement stands, the item does not meet it, and an authority moves the disposition without touching either. | appears to contradict the author-only half; concession is a neighbouring shape, like the credit note |
| `decision-judged-at-the-time`: a concession is a decision in the precedent's sense (who, what, under what authority, seeing which stress analysis, for which lot; fable 3), and fable 10 refuses to infer an acceptance decision from verification evidence and operational use, which is the precedent's "never rewrite the outcome to agree with the verdict" read from the other side: never invent an outcome because the evidence would justify one. | appears to support |
| `claim-vs-record-of-assertion`: a trace link is the record that Jure asserted "T-311 covers SR-88"; whether it covers is a proposition evidence bears on (fable 6). The supplier's assertion of acceptance in fable 10 is a claim about the customer's act. | appears to support |
| `evidence-is-a-relation`: test reports, analyses and inspection records support or contradict "requirement version X satisfied on configuration Y", and the same test report bears on several requirements with different stances (fable 4). The pack's stance on disagreement differs: an analysis contradicted by a test is not DISPUTED indefinitely; a verification authority weighs method and assumptions and writes a new conclusion, which is the "court weighs evidence" case the precedent names as a rejection of its stance, not of its shape. | supports the relation; contradicts the "disagreement beats weight of numbers" stance |
| `several-facts-not-one-status`: the compliance matrix cell is a derived summary that nobody may edit (fable 7), which is the refusal; "conforming under concession", "baselined" and "accepted" are authoritative acts stored as facts (fables 3, 5, 10), which is the second half. | appears to support both halves |
| `expectation-satisfaction-stored-vs-derived` (Q1): whether a requirement is met is neither one event nor arithmetic over arrivals. It is a stored, signed human judgement (the conclusion) over evidence, with a derived aggregate above it (the status, the closure). A third shape for the question, from a domain where satisfaction is a judgement. | superficially similar but semantically different; offers a third shape for Q1 |
| `projection-explains-itself`: the conformity status is a projection whose `because` cites the conclusion, its evidence and the configuration; a status with no conclusion behind it is refused (fables 5, 7). The precedent's own limitation ("a domain whose derived values are judgements has no projector to run") is what the pack's conclusion is: the pack runs the projector one level up, over the judgements. | supports the mechanism; witnesses its stated limitation |
| `received-assessment-before-produced`: a supplier's test report on our requirement (fable 1), and any verification by similarity, arrive as somebody else's assessment of our subject with a producer, a version and a basis. The precedent's refusal list ("never AUTHORITATIVE_FACT or EXTERNAL_OBSERVATION") meets exactly the accredited-laboratory case it names: Vesna measured our pump on her bench. | appears to pressure the refusal list; supports the shape |
| `kinds-of-absence`: the pack has four ways a conformity status can be absent and they demand different actions: never attempted, withdrawn (fable 7), cannot be attempted for want of a method (fable 9), and outside the mandate (fable 10). None is MISSING, UNAVAILABLE, PURGED or NOT_YET_RECEIVED; the precedent says a domain should name its own kinds, and this one does. | supports the distinction; names different kinds |
| `concern-identity-vs-evidence`, the absence of REOPENED: COM-012 v3 is a new open item that points back at v2's conclusion (fable 5); lot L-2026-09 is a new non-conformance, not the July one reopened (fable 3). The pack never reopens; a new thing points back. | appears to support |
| `reference-resolution-and-causation`: the trace link is a typed, authored, directed relation from a small vocabulary (satisfies, covers, derives-from, allocates-to), and "satisfies" may be written only on the strength of an independent conclusion, as CAUSED_BY may be written only by a demonstrating method (fable 6). The core's DERIVED_FROM (a rearrangement of something already held) is not the pack's derived requirement (a child of a design decision with no requirement parent, fable 8). | supports the typed link; DERIVED_FROM superficially similar but semantically different |
| `our-deed-is-not-their-receipt`, Q12 (first person): the supplier delivering the fix is its deed and not the customer's acceptance (fable 10), which supports the rule. But the pack's record is not consistently first-person: a compliance matrix is the supplier's, an acceptance is the acquirer's, and a certification file belongs to neither. The pack can be written from either side or from a third party's file. | supports the rule; appears to pressure the first-person assumption (Q12) |
| Q17 (time model): the pack runs on civil dates (a calibration certificate expiring on 20 May, a baseline on 2 May, a lot period) and on versions, not on instants. Nothing in the fables needs a millisecond, and one needs "valid from a baseline", which is a version, not a time. | appears to pressure |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for the ISO/IEC/IEEE 15288 and 29148, INCOSE and NASA tradition with a DO-178C and ARP4754A flavour. It silences the behaviour-driven and specification-by-example lineage, in which a refined set of examples is at once the requirement, the acceptance test and the documentation, and in which the pack's central separation (acceptance criterion is not requirement) is precisely what that lineage set out to abolish. It also silences the CMMI and IEEE 610 usage in which "validation" means testing against specified requirements. A practitioner from either would reject standpoints 1 and 3 as bureaucratic.
- **Every fable was designed by an author who already held the distinction.** Ten designed fables are one author's opinion ten times, not ten observations. The natural evidence that would be stronger: a real compliance matrix with its change history, a Material Review Board's minutes with a lot number and a later rejected lot, a certification authority's finding that a coverage figure counted links, an arbitration award on whether use constituted acceptance. None was consulted.
- **Jurisdiction and sector.** The vocabulary of concession, deviation and waiver is US defence and aerospace configuration management (MIL-HDBK-61A, NASA) with ISO 9000 behind it; European product law, medical device regulation and construction contracts use different words and different authorities. Fable 10's contract question is written as if a single contract clause governs; in many jurisdictions statute and case law on acceptance by use would decide it regardless of the clause.
- **Implicit first person.** Most fables are told from inside the supplier or integrator that maintains the matrix. Fable 10 shows that the same records can be read from the acquirer's side, and a certification file has no side at all. An extractor should not conclude that verification records belong to the party that produced the item.
- **Hidden technology assumptions.** A requirements tool with identifiers, versions and a status column is assumed in fable 5, and a compliance matrix as a maintained artefact throughout. Where requirements live in prose contracts and letters, "requirement version" and "trace link" have no natural carrier and the pack's records may be unsayable rather than false.
- **Vocabulary that looks universal because every fable uses it.** "Requirement", "verification" and "conformity" occur in all ten. That is the author's discipline, not evidence that every domain has a requirement to verify against. Medicine has indications and outcomes; law has elements of an offence; neither is a requirement with a verification method.
- **Missing kinds of actor.** No regulator or certification authority appears as an actor, although the tradition is shaped by them. No end user other than a nurse. No automated verification agent. No insurer or financier whose acceptance is a payment event. The Material Review Board and Configuration Control Board appear as deciders without constitution.
- **Quantitative assumptions.** Nine of ten requirements are numeric with a threshold, which makes "test result versus conclusion" easy. The one qualitative requirement (fable 9) is resolved by rewriting it into a numeric one, which is the tradition's reflex and not a neutral move. Requirements whose satisfaction is inherently a matter of degree or of expert opinion are under-represented.
- **Hindsight.** Fables 1, 4 and 7 are constructed so that later evidence impeaches an earlier conclusion, and the reader knows the ending. In practice most withdrawn conclusions are never discovered, and the pack says nothing about how often the collapse it warns against goes unnoticed.
- **Domains the pack does not represent.** Software-only systems with continuous delivery, where a requirement may live for hours; scientific instruments whose "requirement" is a measurement uncertainty budget; services and processes rather than items; safety cases and assurance arguments, where the unit is an argument, not a requirement.
- **The pack's own formulations.** "Four records with four authors" (standpoint 3), "a baseline is a moment, not a quality" (standpoint 8), "a trace link is a claim with a direction and an author" (standpoint 5), the typed non-answer OUTSIDE THE MANDATE, and the four kinds of absent conformity status are the author's, not any standard's. The standards define verification, validation, deviation and baseline; they do not state that a matrix cell may never be edited by hand, and several real tools let it be.
- **Hero selection is an opinion.** The three heroes were chosen by the author for coverage of the pack's own distinctions. A reader from the acquirer's side would rank fable 10 first and fable 3 second; a certification engineer would rank fable 6 first.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- NASA Systems Engineering Handbook, NASA/SP-2016-6105 Rev 2, sections 5.3 Product Verification and 5.4 Product Validation (nasa.gov reference pages). Fetched in-session. Supplied the four verification methods and their definitions, "documented objective evidence of compliance with requirements or waiver" as the closure condition, the verification environment, verification by similarity, final testing "on the flight articles in the flight configuration if possible", and the statement that systems complete verification and then fail validation. Influenced standpoints 2 and 4, vocabulary rows for the four methods, configuration under test, representative configuration and verification closure, and fables 1, 2 and 4.
- NASA Systems Engineering Handbook, section 4.2 Technical Requirements Definition and section 6.5 Configuration Management. Fetched in-session. Supplied stakeholder expectations versus technical requirements as "shall" statements, "baselined and placed under configuration control" after validation and agreement, the four baselines, and "authorized waivers do not constitute a change to a baseline". Influenced standpoints 1, 7 and 8, the baseline and waiver rows, and fables 3 and 5.
- NASA Software Engineering Handbook, SWE-028 Verification Planning. Fetched in-session. Confirmed "you built it right" and the plan contents; minor influence on the verification row.
- MIL-HDBK-61A(SE), Configuration Management Guidance, 2001, section 6.3 Request for Deviation. Via a secondary summary in search results; the PDF fetched was unreadable. Supplied the definition of a deviation as written authorization to depart from a requirement for a number of units or a period, the note that "waiver" is retired because the processing is identical, the critical/major/minor classification, and the Material Review Board as approver of minor deviations during manufacture. Influenced the concession row and fable 3.
- ISO 9000:2015, Quality management systems, Fundamentals and vocabulary. From prior familiarity; the ISO browsing platform refused the fetch. Supplied the definitions of verification and validation as confirmation through objective evidence that specified requirements, respectively requirements for a specific intended use, have been fulfilled; objective evidence; conformity and nonconformity; concession and deviation permit. Influenced the verification, validation, non-conformance and concession rows.
- ISO/IEC/IEEE 15288:2015 and 2023, System life cycle processes, verification and validation processes. From prior familiarity and the SEBoK summary in search results; SEBoK pages refused the fetch. Supplied the process framing and the same ISO 9000 definitions. Influenced standpoint 2.
- ISO/IEC/IEEE 29148:2018, Requirements engineering. From prior familiarity plus search-result summaries and the NIST glossary entry quoting it. Supplied "requirement: statement which translates or expresses a need and its associated constraints and conditions", the characteristics of individual requirements (necessary, implementation free, unambiguous, consistent, complete, singular, feasible, traceable, verifiable), and the derived requirement as "deduced or inferred from the collection and organization of requirements into a particular system configuration and solution". Influenced standpoints 1 and 6, the need, requirement, verifiable and derived requirement rows, and fables 8 and 9.
- NIST CSRC glossary, "derived requirement". Fetched in-session. Gave two definitions (SP 800-37 Rev 2: "implied or transformed from a higher-level requirement"; SP 800-160 quoting 29148:2018 as above) that disagree with each other; see the disagreements below. Influenced fable 8.
- INCOSE Guide to Writing Requirements, v4, INCOSE-TP-2010-006-04, 2023, and the INCOSE Needs and Requirements Manual, 2022. From prior familiarity and search-result summaries; the INCOSE PDFs refused the fetch. Supplied the need versus requirement separation, the attribute set (rationale, verification method assigned at writing, owner, trace), and the rule that a verification method is assigned when the requirement is written. Influenced standpoints 1 and 6, the requirement row and fable 9.
- RTCA DO-178C, 2011, sections 6.3 and 6.4 and Annex A. From prior familiarity, with a vendor page and an encyclopaedia page fetched in-session for the independence and traceability statements. Supplied "with independence" as verification by someone other than the author, bidirectional traces among requirements, code, test cases and results, requirements-based coverage analysis as distinct from structural coverage, and derived requirements as those not traceable to higher-level requirements that must be provided to the system safety assessment process. Influenced the independence, trace link and coverage rows and fables 6 and 8.
- SAE ARP4754A, 2010. From prior familiarity plus a vendor summary fetched in-session. Supplied requirements validation (are these the right requirements) as a process separate from implementation verification, and the routing of derived requirements to safety assessment. Influenced fable 8 and the validation row.
- IEEE 1012-2016, System, Software, and Hardware Verification and Validation. From prior familiarity and a search-result summary; the PDF fetched was unreadable. Supplied technical, managerial and financial independence and anomaly reporting. Influenced the independence and anomaly rows; the three forms are left in negative space.
- Barry Boehm, "Verifying and Validating Software Requirements and Design Specifications", 1984 (the two questions are usually dated 1979). Via encyclopaedia and secondary pages fetched in-session. Supplied "are we building the product right" and "are we building the right product". Influenced standpoint 2.
- Gotel and Finkelstein, "An Analysis of the Requirements Traceability Problem", 1994, via the encyclopaedia page on requirements traceability fetched in-session. Supplied traceability as the ability to follow a requirement forwards and backwards. Influenced standpoint 5; the pack's addition (a link has an author and a relation type) is not theirs.
- Dan North, "Introducing BDD", 2006, fetched in-session; Gojko Adzic, Specification by Example, 2011, via the encyclopaedia page fetched in-session. Supplied "a story's behaviour is simply its acceptance criteria", Given-When-Then, and examples as specification, test and documentation at once. Influenced the acceptance criterion row and fable 2, as the counter-lineage the pack records and does not adopt.
- The V-model (German V-Modell, IABG, late 1980s; US NCOSE 1991) and ISTQB acceptance testing definition, both via encyclopaedia pages fetched in-session. Supplied the pairing of acceptance testing with requirements and the ISTQB definition of acceptance testing as enabling "the user, customers or other authorized entity to determine whether to accept the system". Influenced the acceptance row and fable 10.

**Terminology on which sources disagree**

- Verification and validation: ISO 9000, 15288, 29148, NASA and IEEE 1012 agree on "against specified requirements" versus "against intended use or need"; the IEEE 610 definitions quoted by CMMI make validation the check against specified requirements and verification the check of one phase's output against the previous phase's; PMBOK ties verification to regulation and specification. The pack adopts the ISO 9000 pair.
- "Requirements verification" and "requirements validation": INCOSE uses verification of a requirement to mean checking that the statement is well formed and validation to mean checking that it reflects the need; ARP4754A uses requirements validation for correctness and completeness of the requirements themselves; NASA uses validation of requirements for "clear, correct, complete, and achievable". The pack uses verification and validation only of the realised item, and calls the check of a statement's quality a review at baseline (fable 9).
- Waiver, deviation, concession: MIL-HDBK-61A retired "waiver" in favour of deviation for both before and after manufacture; NASA keeps both and some Centres split them by phase; ISO 9000 has concession (after) and deviation permit (before). The pack treats them as one concept with a scope and a timing attribute.
- Derived requirement: DO-178C and ARP4754A mean a requirement not traceable to a higher-level requirement; 29148 means one deduced from the solution configuration; NIST SP 800-37 means one implied or transformed from a higher-level requirement, which is closer to "allocated". The pack adopts the DO-178C and 29148 sense and names the other as allocated.
- Whether acceptance is verification, validation or neither: ISTQB defines acceptance testing against needs, requirements and business processes; the V-model pairs it with user requirements; NASA places acceptance under product transition; contract practice makes it a decision. The pack makes it a decision by the authority the contract names, informed by both, identical to neither.
- Whether "requirement" includes non-functional and quality constraints: 29148 and INCOSE include them as requirements with a verification method; agile practice often keeps them as separate constraints or "definition of done". The pack takes no position (negative space).
- Independence: DO-178C means a different person than the author; IEEE 1012 distinguishes technical, managerial and financial independence; some usage means a separate organisation. The pack uses the DO-178C minimum and leaves the rest in negative space.

**Important traditions not represented**

The behaviour-driven and specification-by-example lineage, in which the example is the requirement and the executable test is the specification. Formal methods, where verification is proof against a formal specification and "test" is a weak substitute. Quality management under ISO 9001 as a process discipline rather than an item discipline. Safety cases and assurance arguments (claims, arguments, evidence), where the unit of verification is an argument. Regulatory conformity assessment and type certification as an activity of an authority. Contract law on acceptance, defects and remedies. Agile "definition of done" and continuous verification in deployment pipelines.

**Deliberate choices made by this pack**

- Verification and validation are of the realised item only; checks of requirement statements are called review at baseline.
- A test result, a verification conclusion, a conformity status and an acceptance are four records with four authors; no source separates all four.
- A verification conclusion is bound to a configuration under test, a method, a requirement version and a date, and is withdrawable by its author or a verification authority with a stated reason.
- Waiver, deviation and concession are one concept with a scope (units, lot or period) and no effect on the baseline.
- A trace link has an author and a relation type, and coverage is computed only over links of a stated type.
- A derived requirement's parent may be a design decision, and its parentage routes it to the safety or acceptance authority.
- Acceptance is a decision by the authority the contract names, outside the mandate of verification and validation to infer.
- A stakeholder need is a first-class owned record in the stakeholder's words, kept beside the requirement that translates it.

**Executable interpretations rather than statements made by a source**

- The typed non-answer OUTSIDE THE MANDATE for acceptance (fable 10), with the two named events that would close it.
- The four kinds of absent conformity status: never attempted, withdrawn, cannot be attempted (no method), outside the mandate.
- The rule that a conformity status is derived from conclusions and never edited; the matrix cell as a projection.
- The one-way impeachment rule: evidence impeaches conclusion impeaches status, never the reverse.
- The authored representativeness claim attached to a conclusion made on a configuration other than the delivered one (fable 1).
- The recorded assumptions on an analysis, so a later observation can impeach one by name (fable 4).
- The requirement version born open on every approved change (fable 5).
- The trace link triple (author, relation type, independence attribute) and coverage over a stated relation type (fable 6).
- The concession record with authority, scope and date, leaving the requirement version untouched (fable 3).
- A design decision as a permitted parent of a requirement, with routing as a consequence (fable 8).
- The reclassification of a statement from requirement to need at baseline review, with a trace between the two (fable 9).
