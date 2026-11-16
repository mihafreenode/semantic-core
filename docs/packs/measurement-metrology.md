# Pack draft: Measurement & Metrology

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: physical measurement as practised in calibration and testing laboratories that report values with traceability and uncertainty and issue statements of conformity. The pack adopts the Uncertainty Approach of the International Vocabulary of Metrology (no single knowable true value; a result is a value with an uncertainty) and records the Error Approach, which industry and legal metrology still use, as a different live tradition. See section I.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A measurand is the quantity intended to be measured, and its definition is part of the measurement.** One does not measure "the temperature" but "the temperature of this fluid at this point at this time under these conditions". An insufficiently defined measurand carries an uncertainty of its own that no instrument reduces.
2. **Indication, measured value and measurement result are three records.** The indication is what the instrument produced. The measured quantity value is what the procedure attributes to the measurand after corrections. The measurement result is the measured value together with its uncertainty. A displayed number is only the first.
3. **There is no single knowable true value.** The pack replaces "the error from the true value" with "the dispersion of values that could reasonably be attributed to the measurand". A result is never right or wrong; it is more or less uncertain, and it is or is not compatible with another result.
4. **Calibration establishes a relation, at a time, under conditions.** It relates reference values with uncertainties to indications with uncertainties, and it lets a later indication be turned into a result. It does not adjust the instrument, it does not verify that the instrument meets a requirement, and it does not make later measurements correct. It makes them traceable.
5. **Traceability is a property of a result, not of an instrument.** It is an unbroken, documented chain of calibrations, each contributing uncertainty, to a stated reference. Two results are independent only to the extent their chains diverge; agreement between results on a shared chain says little about either.
6. **Uncertainty is a property of the result and it propagates.** It is evaluated by a stated method (statistical analysis of repeated indications, or other means such as certificates and specifications), and a deterministic calculation over uncertain inputs produces an uncertain output whose uncertainty may be larger than any input's.
7. **Tolerance belongs to the requirement; uncertainty belongs to the result; conformity is a decision that joins them under a stated rule with stated risks.** Without the rule, "does it conform?" has no answer.
8. **A later discovery about a reference does not change what was indicated or what was reported.** It changes what can be inferred from those records, and it produces new, corrected results with a documented reason, for every result whose chain runs through that reference and for no other.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **quantity** | a property of a phenomenon, body or substance that has a magnitude expressible as a number and a reference (a unit) | the number; the property in general (the quantity *kind*) |
| **quantity kind** | the aspect common to mutually comparable quantities (length, mass, thermodynamic temperature) | a particular quantity (the length of this rod); a unit |
| **unit** | a conventional reference quantity by which other quantities of the same kind are expressed | the quantity kind; the symbol in a database column |
| **measurand** | the quantity intended to be measured, defined by a description of the object, the quantity kind, the conditions and the time | the instrument's input; "what the instrument measures" |
| **definitional uncertainty** | the uncertainty arising from the finite detail in the measurand's definition | instrument uncertainty; something that can be calibrated away |
| **indication** | the quantity value provided by a measuring instrument or system | the measured value; the result; a reading someone wrote down (that is a record of an indication) |
| **measured quantity value** | the value attributed to the measurand by the measurement, after corrections, from the indication(s) | the indication; the true value; the result |
| **measurement result** | the measured quantity value together with its measurement uncertainty and the information needed to use it (unit, conditions, method) | the number; the certificate (which records it) |
| **measurement uncertainty** | a non-negative parameter characterising the dispersion of the values that could reasonably be attributed to the measurand | error; doubt about the laboratory; confidence in a person or an instrument |
| **standard uncertainty, expanded uncertainty, coverage factor** | the uncertainty as a standard deviation; the interval obtained by multiplying it by a factor (k) chosen for a coverage probability | a probability that the true value is inside; a tolerance |
| **Type A / Type B evaluation** | uncertainty evaluated by statistical analysis of repeated observations / by other means (certificates, specifications, experience) | good versus bad uncertainty; random versus systematic effects |
| **correction** | a compensation applied to an indication for a known systematic effect, with its own uncertainty | a change to the instrument; a change to past records |
| **systematic effect / random effect** | components of variability that in replicate measurements stay constant or vary in a predictable way / vary unpredictably | "error" in the everyday sense; things that can and cannot be corrected (a systematic effect that is known is corrected; one that is unknown is uncertainty) |
| **true value (Error Approach)** | the value that a perfect measurement would give, assumed unique and unknowable; used in the tradition the pack does not adopt | the measured value; a concept the pack's fables need |
| **measuring instrument / system** | the device or assembly used to obtain an indication | the measurement; its calibration |
| **measurement procedure (method)** | the specified description of how the measurement is performed, including model, corrections and uncertainty evaluation | the instrument; the certificate |
| **measurement standard (reference)** | a realisation of a quantity value with an uncertainty, used as a reference (an artefact, a reference material, a reference instrument) | a neutral input; it is the shared ancestor of every result calibrated against it |
| **calibration** | the operation that, under specified conditions, establishes a relation between reference values with uncertainties and indications with uncertainties, and then a relation for obtaining a result from an indication | adjustment; verification; "making the instrument right"; a permanent property |
| **calibration certificate** | the dated document reporting the calibration's relation, uncertainties and conditions | the calibration; proof the instrument is now correct |
| **adjustment** | an operation on the instrument so that it provides prescribed indications | calibration (which should precede and follow it) |
| **verification** | provision of objective evidence that an item fulfils specified requirements | calibration; conformity of a measured item |
| **as-found / as-left** | the instrument's relation to the reference before and after any adjustment at a calibration event | one value; a zero deviation after adjustment |
| **calibration hierarchy** | the sequence of calibrations from a reference to the instrument, with uncertainty increasing down the chain | the instrument's serial number; an organisational chart |
| **metrological traceability** | the property of a result whereby it can be related to a reference through a documented unbroken chain of calibrations, each contributing uncertainty | document traceability; supply-chain traceability; a property of the instrument |
| **independence (of results)** | the degree to which two results' calibration chains do not share a reference, instrument or procedure | the number of instruments used |
| **resolution** | the smallest change in the measured quantity that causes a perceptible change in the indication | uncertainty; accuracy; the number of displayed digits |
| **repeatability** | closeness of agreement between indications under the same procedure, operator, system, conditions and place over a short time | accuracy; reproducibility; uncertainty as a whole |
| **reproducibility** | closeness of agreement under changed conditions (different location, operator, system) | repeatability; correctness |
| **accuracy** | a qualitative concept: closeness of agreement between a measured value and a true value (the pack does not use it as a number) | a number; precision; resolution |
| **drift** | change in an instrument's indication over time under otherwise constant conditions | random effect; a reason to distrust old results by default |
| **calibration interval** | the time between calibrations, chosen from drift, use and risk | a guarantee that the calibration holds until then |
| **tolerance / specification limit** | the limits a requirement sets on a quantity of an item | a property of the measurement; the acceptance limit |
| **acceptance limit / guard band** | a limit, offset from the specification limit by an amount related to the uncertainty, used by a decision rule | a tighter specification |
| **decision rule** | a stated rule describing how uncertainty is accounted for when stating conformity, with the risks it accepts | the specification; the measurement; a default |
| **statement of conformity** | a dated statement that an item does or does not conform to a specification under a named decision rule, or that no decision is possible | the result; a property of the item |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. Two Scales, One Weight

**Actors and things:** platform scale A and platform scale B in a dispatch hall, both calibrated last spring against reference weight R-17 (certificate: 10.000 kg, uncertainty 0.010 kg, k = 2), a consignment item both scales indicate as 10.00 kg, a customer's specification of 10.00 kg ± 0.05 kg, a third scale C at a contract laboratory calibrated through a different national chain that reports 9.92 kg ± 0.03 kg (k = 2), the discovery that R-17 had been damaged in transport and now has a mass of 10.08 kg.

**Story:** Two instruments agree. A third disagrees. The customer asks which is right and whether the item conforms. Then the reference weight is found to have changed.

**Semantic question:** What did the agreement between A and B establish? That two instruments calibrated against the same reference indicate alike; nothing about the item beyond what the reference's value licenses. Were they independent? Their chains meet at R-17. What does C's result add? A result on a diverging chain, with a stated uncertainty, compatible with the item being about 9.92 kg. What does the discovery about R-17 change? Not A's and B's indications; the results derived from them, which must be recomputed with a corrected reference value and a larger uncertainty. Does the item conform? Under the corrected results and the customer's specification, that needs a decision rule.

**Tempting collapse:** *two agreeing instruments → confirmed*, *agreement → independence*, *displayed 10.00 → measured 10.00*, *certificate → correct*, and *conformity → read off the display*. The pack requires each result to carry its chain, computes independence from the chains, keeps indications separate from results, and refuses a conformity statement without a rule. This is the required fable and a hero.

### 2. The Display Said 10.00

**Actors and things:** a bench scale with a resolution of 0.01 kg, a repeatability of 0.03 kg established at its last calibration, a calibration interval of 12 months, a last calibration 14 months ago, an operator who records "10.00 kg", a quality record that carries the number with no uncertainty and no date of calibration.

**Story:** The display shows four significant figures. The instrument's repeatability is three times its resolution. Its calibration is overdue. The record shows a clean number.

**Semantic question:** What is 10.00? An indication. What is the measured value? Unknown until the calibration relation is applied, and the last known relation is fourteen months old. What is the uncertainty? At least the repeatability, plus the calibration's uncertainty, plus whatever drift fourteen months may have produced, which nobody has evaluated. Does the record state a result? It states an indication dressed as a result.

**Tempting collapse:** *display → value*, *resolution → uncertainty*, *four digits → four digits' worth of knowledge*, and *overdue calibration → results invalid* (its mirror: the calibration relation does not vanish at twelve months; it becomes less certain). The pack records the indication, the calibration state with its date, and a result only when an uncertainty has been evaluated.

### 3. Does It Conform?

**Actors and things:** a machined shaft with a diameter specification of 25.000 mm ± 0.010 mm, a measurement result of 25.008 mm ± 0.006 mm (k = 2), laboratory P (decision rule: simple acceptance, the measured value inside the limits passes), laboratory Q (decision rule: guard band equal to the expanded uncertainty; the measured value must be inside 25.000 ± 0.004 mm to pass), the customer who receives two certificates for one shaft.

**Story:** One shaft, one result, two laboratories, two rules, two statements: P says conforms; Q says conformity cannot be stated (the interval crosses the limit and the guard band excludes the value).

**Semantic question:** Is there a fact about whether the shaft conforms? There is a result and a specification. Joining them requires a rule about how much risk of a false accept or a false reject the customer will bear, and the two laboratories applied different rules the customer never chose. Which statement is right? Each is right under its rule. What did the customer want? Nobody asked.

**Tempting collapse:** *measured value inside limits → conforms*, *result → decision*, *decision rule → property of the measurement*, *guard band → tighter specification*, and *cannot be stated → fails*. The pack records the result, the specification, each rule with its risks, and each statement as the output of a rule, and refuses a statement with no rule. This is the pack's deliberately ambiguous fable: without a rule the discipline says the question has no answer.

### 4. The Reference That Was Recertified

**Actors and things:** a certified reference material for a pollutant, certified in 2023 at 50.0 ± 1.0 µg/L, a national institute's 2026 recertification at 52.4 ± 0.8 µg/L after an improved method, the 2026 statement that the material had not changed and the 2023 value had been biased, forty environmental laboratories whose calibrations trace to that material, three years of reported results, a regulatory limit of 50 µg/L, sites reported compliant at 49 µg/L.

**Story:** The material was the same all along. What changed is what is known about its value. Every result on the chain is affected in the same direction. Some sites reported as compliant would, on corrected results, be above the limit.

**Semantic question:** What do the laboratories' 2023 to 2026 indications now mean? The same indications, a corrected calibration relation, new results with a new uncertainty. Were the reported results wrong? They were correct results under the calibration state then known; they are now superseded. Are the compliance statements wrong? They were made under a rule on results that are now superseded; whether they are revisited is a question for the regulator. From when does the correction apply? From when the material's value was biased, which the institute says is "throughout", not from 2026.

**Tempting collapse:** *recertified → past results rewritten in place*, *correction → the laboratories erred*, *new value → applied to results on other chains*, and *discovered in 2026 → biased from 2026*. The pack keeps every reported result with its calibration state and date, issues corrected results naming the reason, scopes the correction to the chain, and dates the bias to when the institute says it existed.

### 5. "Calibrated" Means Adjusted?

**Actors and things:** a pressure transmitter on a process line, a technician who once a year "calibrates" it by adjusting its output until it agrees with a reference gauge, a calibration record that shows "deviation: 0.00 bar" every year, a process engineer investigating a batch that failed on pressure, the absence of any as-found value for the past six years.

**Story:** Each year the technician adjusts the instrument and records the after-adjustment agreement. The record says the transmitter has never deviated. The engineer wants to know what the transmitter was reading in March, between two annual events.

**Semantic question:** What did the annual operation establish? An adjustment, and a relation after adjustment (as-left). What is missing? The relation before adjustment (as-found), which is the only evidence of how the instrument drifted during the year and therefore the only basis for correcting the March indications. Can March be corrected? No; the information was destroyed by adjusting before measuring.

**Tempting collapse:** *calibration → adjustment* (one word for two operations), *zero deviation after adjustment → no deviation during the year*, and *annual record → continuous knowledge*. The pack requires a calibration event to record as-found and as-left separately and treats adjustment as an act with a time that breaks the relation before it.

### 6. The Deterministic Formula

**Actors and things:** a mass result 250.00 g ± 0.05 g (k = 2), a volume result 31.8 cm³ ± 0.6 cm³ (k = 2), a script computing density to nine significant figures, a report stating "7.86163522 g/cm³", a propagated uncertainty of ± 0.15 g/cm³ (about 1.9% relative, larger than either input's relative uncertainty of 0.02% and 1.9%), a second run on other hardware that prints 7.86163519.

**Story:** The arithmetic is exact. The inputs are results with uncertainties. The output is reported as if the arithmetic had removed them. Two runs differ in the ninth figure.

**Semantic question:** What is the density? A derived result with a propagated uncertainty dominated by the volume. Do nine figures mean anything? Seven of them are below the uncertainty. Did the second run reproduce the first? Within any tolerance a metrologist would state, yes.

**Tempting collapse:** *deterministic → exact*, *digits shown → knowledge*, *derived → more certain than measured*, and *differs in the ninth figure → not reproduced*. The pack requires derived results to carry propagated uncertainty and requires a comparison to state its tolerance.

### 7. Same Probe, Different Measurand

**Actors and things:** a stirred tank, a temperature probe mounted near the top wall, a process specification "product temperature 60 °C to 65 °C", an indication of 62.1 °C, a batch that fails a quality test consistent with under-heating, a survey with a second probe showing 56 °C at the bottom of the tank while the top reads 62 °C.

**Story:** The probe was calibrated, in tolerance, traceable, and reported 62.1 °C correctly. The specification referred to "product temperature". The product was stratified. The probe measured the temperature at one point.

**Semantic question:** What was the measurand? The temperature at the probe's position at that time. What did the specification name? A quantity of the product as a whole, which the measurement did not address. Was the measurement wrong? No. Was it a measurement of the specified quantity? No. Where does the mismatch live? In the measurand's definition, not in the instrument.

**Tempting collapse:** *instrument reading → the specified quantity*, *"temperature" → one property of the tank*, and *calibrated and traceable → fit for the specification*. The pack requires the measurand to be defined and compared with the specification's quantity before any conformity statement.

### 8. Repeatable, Not Reproducible

**Actors and things:** laboratory M, five successive indications on one sample within 0.01 units of one another, laboratory N with a different instrument and operator obtaining values 0.15 units away with similar tightness, M's claim that its result is "accurate to 0.01", an inter-laboratory comparison.

**Story:** Each laboratory is tightly repeatable. They disagree by fifteen times their repeatability. One claims accuracy from its repeatability.

**Semantic question:** What does M's spread show? Repeatability under M's conditions. What does the disagreement show? A reproducibility component, or a systematic effect in one or both chains, that repeatability cannot see. Is M's result accurate? The pack has no number for accuracy; it has uncertainty, and M's stated uncertainty omitted whatever separates M from N.

**Tempting collapse:** *repeatable → accurate*, *precision → trueness*, and *small spread → small uncertainty*. The pack keeps repeatability, reproducibility and systematic effects as different components and refuses accuracy as a number.

### 9. The Unit Was Lost in the Database

**Actors and things:** a column named `weight` in a logistics database holding the value 10, an upstream system where the field held pounds, a downstream report that sums the column with values entered in kilograms, an engineer who points out that a scale measures mass and the column's name is a force, an auditor asking what any row means.

**Story:** A number without a unit, a quantity kind, an uncertainty or a method was stored under a column name, merged with numbers of another unit, and summed.

**Semantic question:** What does 10 in that column assert? Nothing about any quantity until a unit, a quantity kind and a measurement are attached. Is the sum a quantity? Not of anything. What is "weight" here? A column name; the quantity kind, if any, is mass.

**Tempting collapse:** *number → quantity*, *column name → unit*, *column name → quantity kind*, and *sum of numbers → sum of quantities*. The pack refuses a quantity value without a unit and refuses arithmetic across units without a stated conversion with its own uncertainty.

### 10. Uncertainty Is Not Confidence

**Actors and things:** an accredited laboratory's certificate stating 10.04 kg ± 0.03 kg (k = 2, coverage probability approximately 95%), a quality manager who records "confidence 95% that the value is 10.04", a second manager who records "confidence: high" because the laboratory is accredited, a third who records "confidence: low" because the laboratory once lost a certificate.

**Story:** One statement of uncertainty. Three readings of it as confidence, in three different objects: the value, the laboratory's competence, the laboratory's reliability.

**Semantic question:** What does ± 0.03 (k = 2) say? That the interval 10.01 to 10.07 is believed to contain the values reasonably attributable to the measurand with about 95% coverage. Is that a probability that 10.04 is true? No; 10.04 is the measured value, not a hypothesis. Is it about the laboratory? No; accreditation is about the laboratory's competence and changes nothing in the interval.

**Tempting collapse:** *uncertainty → confidence*, *coverage probability → probability the value is true*, *accreditation → smaller uncertainty*, and *distrust of the laboratory → larger uncertainty*. The pack keeps uncertainty as a parameter of the result, and any confidence in a laboratory or a person as a different statement with a different object.

## D. Three hero fables

Selected: **1. Two Scales, One Weight**, **3. Does It Conform?**, **4. The Reference That Was Recertified**.

- **Fable 1** is the required fable and carries the pack's structural claim: agreement, independence, traceability, uncertainty and conformity are five things, and two identical displays collapse them into one. It forces chains onto results.
- **Fable 3** is the deliberately ambiguous one. The discipline's own standards say that a conformity statement requires a decision rule and that without one the question is unanswerable. Two laboratories with two rules both acted correctly and produced different statements for one shaft. It tests whether the model can hold a result, a specification and a rule apart and record CANNOT BE STATED.
- **Fable 4** carries time and correction at the scale of a national chain: a reference whose value was biased throughout, results correct under the calibration state then known, corrected results issued later, and compliance statements whose fate is somebody else's decision. It is where "correct the past in place" is most tempting and most damaging.

Together they cover evidential structure (1), the decision layer (3) and revision over time (4). **Fable 6** is the fourth to add: it is the pack's direct statement that derivation does not remove uncertainty and may increase it, and no hero carries it. Fable 5 supports fable 4 by showing what happens when the as-found relation is never recorded; fable 7 supports fable 3 by putting the measurand's definition before any conformity question; fable 10 supports all three by separating uncertainty from every kind of confidence.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 1**
- `two agreeing instruments → confirmed value`
- `agreement → independence`
- `displayed → measured`
- `certificate → reference correct`
- `conformity → read from the display`
- `reference found wrong → indications rewritten`

**Fable 3**
- `measured value inside limits → conforms`
- `result → decision`
- `decision rule → property of the measurement` (one rule silently applied to all)
- `guard band → tighter specification`
- `CANNOT BE STATED → fails` (or `→ passes`)
- `two statements → one wrong`

**Fable 4**
- `recertified → past results rewritten in place`
- `superseded result → laboratory error`
- `corrected reference → applied to results on unrelated chains`
- `discovered 2026 → biased from 2026`
- `compliance statement → automatically reversed` (a regulator's decision is made by the model)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general metrological practice.

- How a coverage factor or a distribution is chosen, and whether the Gaussian assumption behind k = 2 is warranted in any fable. The fables state k and do not defend it.
- How an uncertainty budget is built: which components, how combined. Fable 6 propagates two inputs; no fable builds a budget.
- How a calibration interval is set and what drift model justifies it. Fable 2 has an overdue instrument and says only that its uncertainty is unevaluated.
- Which decision rule is right for a purpose, and how the risks of false accept and false reject are weighed. Fable 3 shows two rules and ranks neither.
- Legal metrology: maximum permissible errors, accuracy classes, verification marks, and the Error Approach as a regulatory framework. Named as a tradition, not modelled.
- Conformity of a lot or a process from a sample, and acceptance sampling.
- Bayesian treatments of measurement and conformity.
- Who may issue a certificate, what accreditation confers, and what a certificate is evidence of beyond the result it reports. Fable 10 names accreditation and does not model it.
- Definitional uncertainty as a number. Fable 7 shows it as a mismatch and does not quantify it.
- Rounding, significant figures and reporting conventions beyond "digits below the uncertainty mean nothing".
- Measurement of nominal properties (colour names, blood groups), of counts, and of non-physical constructs (psychometric scales, software metrics). The pack is about physical quantities.
- Chemical and biological measurement specifics: matrix effects, commutability of reference materials, method-defined measurands. Fable 4 uses a reference material and does not enter these.
- Whether an indication can be "wrong". The pack treats an indication as what the instrument produced; a transcription error is an error in a record of an indication.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `authority-class-and-strength-order`'s DERIVED_FACT ("deterministically computed from other facts; reproducible") and R1 ("a derivation is never more authoritative than its weakest input"): fable 6 is a deterministic derivation whose *uncertainty* is larger than any input's, and the mean of ten repeated indications is a derivation whose uncertainty is *smaller* than any one of them. R1 speaks of epistemic commitment and is silent about uncertainty; an extractor reading R1 as "derived is never more certain" would be wrong here, and one reading it as "derived is at least as certain" would be wrong too. The two axes are different and the core has one. | appears to pressure |
| The same precedent's classes for an indication, a measured value, a result and a conformity statement: an indication is a fact about the instrument (established); a measured value is derived from it through a calibration relation; a result adds uncertainty; a statement of conformity is a decision under a rule. Four kinds of proposition; the core names two of them and has no place for "a decision under a stated rule with stated risks". | appears to pressure (Q9) |
| `received-assessment-before-produced` (confidence as `{ value, of }`) and Q20 (what is a confidence a confidence of?): fable 10 is the pack's refusal to let uncertainty be a confidence at all. Uncertainty is a parameter of a result; confidence in a laboratory or a person has a different object. The precedent's demand that confidence name its object is supported; the identification of uncertainty with confidence is contradicted. | supports the demand for an object; contradicts the equation of uncertainty with confidence |
| `provenance-source-and-method` (source, method, version; "an extractor has a version and an instrument has a calibration" in its known limitations): the pack's result carries procedure, instrument, calibration certificate and reference. The precedent's own note anticipated that an instrument's provenance is a calibration state with a date, not a version. | appears to support; pressures the version rule's shape |
| The same precedent's "provenance is one hop" limitation: a calibration hierarchy is multi-hop by definition (fable 1: item, scale A, R-17, the national chain), and fable 4 traces a correction through forty laboratories to one material. | appears to pressure (Q19) |
| `corrections-never-overwrite`: corrected results issued with a reason, originals kept with their calibration state (fables 1, 4). The author-only half is contradicted: a national institute's recertification corrects results reported by forty other laboratories, and it is neither their correction nor a claim. | supports the supersede half; appears to contradict the author-only half |
| `record-time-vs-occurrence-time` and the effect reading: fable 4's bias existed throughout (occurrence), was discovered in 2026 (record), and the correction applies to results from 2023 (effect, gated by record time: no one could apply it before 2026). The core's three readings fit and the pack adds a fourth time, the calibration event, which is neither. | appears to support; adds a time |
| `amount-says-what-it-is-an-amount-of` (a value carries its unit; refuses arithmetic across units without a rule): fable 9 is that precedent from an unrelated domain and extends it with quantity kind and uncertainty. Fable 6's conversion of mass and volume into density is arithmetic across units *with* a rule and its own uncertainty, which is the shape of the rule the precedent left unnamed. | appears to support; supplies the missing witness |
| `subject-reference` ("a subject is a role-qualified reference; every referent has an owning system"): a measurand is not an entity but a quantity of an object under conditions at a time (fable 7), and a reference weight or a reference material is a subject whose identity survives a change in its assigned value (fable 4). The triple can name the object; it cannot name the measurand. | appears to pressure |
| `several-facts-not-one-status`: "calibrated" as a status word (fable 5) hides as-found, as-left and adjustment; "conforms" (fable 3) hides result, specification and rule. Both are the collapse the precedent refuses. A statement of conformity, once issued under a rule, is an authoritative act the laboratory owns, consistent with the precedent's boundary on owned lifecycles. | appears to support |
| `evidence-is-a-relation` and the assurance stance "one contradiction makes DISPUTED": fable 1's scales A and B are two supports on one chain and scale C is one contradiction on another; counting them as two against one is the mistake the pack exists to prevent, and treating C as making the value DISPUTED misses that A and B were never independent. The relation shape holds; the counting stance is contradicted in both directions. | supports the relation; contradicts the stance |
| `decision-judged-at-the-time`: conformity statements made under the 2023 calibration state (fable 4) were correct decisions on the results then available; the pack keeps them and leaves their revisiting to the regulator. | appears to support |
| `kinds-of-absence`: "no uncertainty stated" (fable 2) is not zero uncertainty and is not a missing value; it is an unevaluated component. "Cannot be stated" (fable 3) is a decision outcome, not an absence of a decision. Neither is a library kind. | superficially similar but semantically different |
| Q17 (time beyond instants): a calibration is valid "from" an event and degrades; a bias existed "throughout"; a calibration interval is twelve months. Durations and periods with fuzzy ends rather than instants. | appears to pressure |
| Q12 (first person): a calibration chain has no first person; a national institute, forty laboratories and a regulator are all third parties to one another's results. | appears to pressure |
| Q16 (conferred standing): an accredited laboratory's authority to issue a statement of conformity and a national institute's authority over a reference value are conferred. The pack uses them and does not model them. | no evidence yet beyond naming |
| `reference-resolution-and-causation`: no fable states a cause. | no evidence yet |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Intellectual lineage.** The pack is the International Vocabulary of Metrology's Uncertainty Approach, with the Guide to the Expression of Uncertainty and the conformity-assessment supplement behind it. Industrial quality control, legal metrology and much of engineering practice still speak the Error Approach (true value, error, accuracy classes, maximum permissible error), and an instrument that "reads 0.2% high" is a sentence the pack cannot say. The pack's refusal of a numeric accuracy is one side of a live disagreement.
- **Transcribing the vocabulary into an ontology.** The pack's section B is close to the standard vocabulary because the fables needed those distinctions. An extractor could take the table as a ready-made ontology, which is exactly what the vocabulary's own introduction warns against and what this task forbade. Only the distinctions the fables force have been witnessed.
- **Designed fables.** Every fable was written by someone who already held the distinction. The damaged reference weight, the second probe at the bottom of the tank, the recertified material were all placed there. Naturally occurring evidence (real calibration certificates with as-found values, real inter-laboratory comparisons, real recertification notices) exists and would be stronger.
- **Physical quantities in laboratories.** Mass, length, temperature, pressure, concentration, in calibration and testing settings with certificates and accreditation. Field measurement, clinical measurement, software and psychometric "measurement", and nominal properties are absent; several would reject principle 3.
- **Quantitative assumptions.** k = 2, approximately 95%, Gaussian propagation, expanded uncertainty as the reporting form. The Monte Carlo and Bayesian treatments in the guide's supplements are not represented.
- **Hidden technology assumptions.** Digital indications, calibration certificates as documents, databases with columns (fable 9). Analogue instruments read by eye have a different indication concept.
- **"Independence as divergence of chains" is the pack's formulation.** It is coherent with the definition of traceability and with inter-laboratory practice, and no consulted source states it as a rule.
- **Vocabulary that looks universal because every fable uses it.** "Result", "chain", "rule" recur in all ten and would be over-counted as witnessed by a corpus built from these fables alone.
- **Missing institutions.** Accreditation bodies, national metrology institutes and regulators appear as sources of authority and are never modelled; what a certificate is evidence of beyond its result is unwitnessed.
- **Hindsight.** Fables 1, 4 and 5 are told from after the discovery. A natural precedent would show the dispatch hall on the day, with two scales agreeing and nobody suspecting the weight.
- **Time.** Calibration events, intervals and drift give this pack a temporal structure the fables only touch. An extractor could under-read the pack's time semantics because most fables are snapshots.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- JCGM 200:2012, *International vocabulary of metrology: Basic and general concepts and associated terms* (VIM, 3rd edition). Fetched in text. Definitions quoted or closely followed: 2.3 measurand ("quantity intended to be measured"); 2.9 measurement result (a measured quantity value together with its measurement uncertainty); 2.39 calibration (the two-step definition) with its note that calibration "should not be confused with adjustment of a measuring system, often mistakenly called 'self-calibration', nor with verification of calibration"; 2.41 metrological traceability ("property of a measurement result whereby the result can be related to a reference through a documented unbroken chain of calibrations, each contributing to the measurement uncertainty"); 2.44 verification ("provision of objective evidence that a given item fulfils specified requirements"); 4.1 indication; 4.14 resolution. The introduction's account of the Error Approach and the Uncertainty Approach, and of the reconsideration of "true value", influenced principle 3 and the vocabulary entry for true value. A fourth-edition committee draft (2021) exists and was not consulted.
- JCGM 100:2008, *Evaluation of measurement data: Guide to the expression of uncertainty in measurement* (GUM), from secondary summaries and prior familiarity: Type A and Type B evaluation (a classification by method of evaluation, not by nature or quality of the component); propagation of uncertainty through a measurement model; expanded uncertainty and coverage factor. Influenced principle 6, the vocabulary entries on uncertainty, and fables 6 and 10.
- JCGM 106:2012, *Evaluation of measurement data: The role of measurement uncertainty in conformity assessment*, from secondary summaries: decision rules based on simple acceptance and on guard bands; the risks of false acceptance and false rejection; the choice of rule as a matter for the parties. Influenced principle 7 and fable 3.
- ISO/IEC 17025:2017, *General requirements for the competence of testing and calibration laboratories*, from secondary summaries: clause 3.7 (a decision rule describes how measurement uncertainty is accounted for when stating conformity) and clause 7.8.6 (a laboratory that states conformity shall document and apply the decision rule and consider the level of risk). Influenced fable 3's "cannot be stated" outcome.
- ILAC-G8:09/2019, *Guidelines on Decision Rules and Statements of Conformity*, from secondary summaries: guard bands as one strategy; the need to agree the rule with the customer. Influenced fable 3.
- ISO 5725 (parts 1 to 6), *Accuracy (trueness and precision) of measurement methods and results*, from prior familiarity: the quantitative treatment of accuracy as trueness plus precision, which the VIM treats qualitatively. Recorded as a terminology disagreement; the pack follows the VIM.
- OIML documents on legal metrology (maximum permissible errors, verification), from prior familiarity: named as the Error Approach's regulatory home and not modelled.

**Terminology on which sources disagree**

- "Accuracy": qualitative in the VIM; quantitative (trueness and precision) in ISO 5725 and in industrial usage ("accurate to 0.01"). The pack refuses the number (fable 8).
- "Calibration": relation-establishing only in the VIM; commonly used in industry to include adjustment. Fable 5 exists because of this.
- "Error" and "uncertainty": the Error Approach and the Uncertainty Approach are two vocabularies for one activity, and the VIM's own introduction presents them as such. The pack adopts the second and records the first.
- "Precision", "resolution" and "repeatability" are used interchangeably in practice and are three concepts in the VIM. Fables 2 and 8 separate them.
- "Verification": objective evidence of fulfilment of requirements (VIM) versus confirmation of a calibration's validity (common laboratory usage) versus the quality-management sense in ISO 9000. The pack uses the VIM sense.
- "Traceability": metrological (a chain of calibrations) versus documentary or supply-chain traceability. The pack qualifies the word every time.

**Important traditions not represented**

Legal metrology and the Error Approach as a regulatory framework; Bayesian and Monte Carlo treatments of uncertainty and conformity; chemical and clinical metrology (reference-material commutability, method-defined measurands); nominal properties and ordinal scales; software, economic and psychometric "measurement"; field and process instrumentation practice outside laboratories; the history of unit definitions and realisation.

**Deliberate choices made by this pack**

- The Uncertainty Approach: no true value; a result is a value with an uncertainty.
- Indication, measured value and result are three records.
- Independence is measured on the calibration chain.
- Conformity requires a stated decision rule and may be unstatable.
- A calibration event records as-found and as-left, and adjustment is a distinct act.

**Executable interpretations rather than statements made by a source**

- "Independence is a property of the chain" (principle 5) is the pack's rule; the VIM defines traceability and does not speak of independence between results.
- Recording CANNOT BE STATED as a conformity outcome (fable 3) follows from ISO/IEC 17025's requirement for a rule and is the pack's device.
- Scoping a reference correction to results on the affected chain and dating it to when the bias existed (fable 4) follows from the definition of traceability and is the pack's arrangement.
- Treating a database number without unit and quantity kind as asserting nothing (fable 9) is the pack's application of the quantity concept to software, which no source addresses.
