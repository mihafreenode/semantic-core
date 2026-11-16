# Pack draft: Statistical Inference

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: applied statistical inference, the practice of drawing conclusions about populations, parameters or models from data, as practised by a working applied statistician who must say, in writing, what an estimate and an interval mean and who is answerable when they are misread. The pack adopts a frequentist, error-statistical standpoint (probability as the long-run frequency of outcomes of a repeatable procedure under a stated model, evidence assessed by the error properties of the procedure that produced it); the Bayesian and likelihoodist traditions are recorded in section I, including where they would call this pack's sentences wrong.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **Probability attaches to procedures, not to parameters.** In this pack a probability is the long-run relative frequency of an outcome when a specified procedure is applied repeatedly under a specified model. A parameter is an unknown constant; no probability is ever attached to it. A Bayesian would reject this sentence outright, and the pack records that rejection rather than hiding it.

2. **An estimate is a triple, not a number.** Every reported value is the value of a named estimator, applied to named data, under a named model, aimed at a named estimand. Change any component and you have a different estimate, even if the digits coincide. The pack never stores "the mean" without the other three.

3. **A model is not the data-generating process.** The model is the analyst's idealisation; the process that produced the data is something else, unobserved and usually more complicated. Every inference in this pack is conditional on the model, and the pack says so on every output. When the model changes and the data do not, the earlier estimate was not wrong, it was conditional on something the analyst no longer asserts.

4. **Evidence is a property of what the procedure would have done, not only of what it did.** Whether a result counts as evidence for a claim depends on how probable it was that the procedure would have found the claim flawed if it were flawed. The same digits, produced by a procedure that peeked at the data or searched forty comparisons, carry a different error rate and therefore a different evidential weight. Likelihoodists and Bayesians hold that evidence depends only on the likelihood of the observed data; the pack does not, and this is its sharpest departure.

5. **A rejection licenses a statement of incompatibility, not a statement of truth.** A small p-value says the data would be unusual if every assumption of the model, including the tested hypothesis, held. It does not say the alternative is true, that the effect is large, that it matters, or that a repeat would reject again. A non-rejection says even less unless the test had a high probability of detecting a discrepancy worth caring about.

6. **Assumptions that the data cannot check carry the analysis.** Whether missing values are missing at random, whether units were independent, whether the sampling frame was the population, none of this is visible in the observed data. The pack records such assumptions as owned assertions by a named person, separate from the data, and treats an analysis as resting on them.

7. **The inference and the decision are separate acts with separate owners.** The statistician reports what the data are and are not compatible with, under stated error rates. Whether to approve, ship, recall or publish is a decision that requires a loss function and an authority the statistician usually does not hold. The pack refuses to let an interval become a verdict by itself.

8. **Selection is part of the procedure.** Which comparison is reported, which subgroup is shown, when the study stopped, and which model survived the reviewer are all parts of the procedure whose error rate is being claimed. A result stored without its analysis path is a result whose error rate is unknown.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
|---|---|---|
| **observation** | one recorded value of a variable on one sampling unit, with the time and instrument of recording | the unit itself; the true value the instrument was pointed at |
| **sampling unit** | the thing selected and measured (a household, a batch, a patient-visit) | the unit of analysis, which may be an aggregate or a person across visits |
| **sample** | the set of units actually selected and measured, with the selection mechanism recorded | any convenient collection of data; the population it is meant to stand for |
| **sampling frame** | the list or device from which units were actually drawn | the target population; the frame can omit or duplicate members of the population |
| **target population** | the set of units the estimand is about, fixed by the question, not by the data | the frame population; whatever the data happen to cover |
| **estimand** | the quantity being asked about, stated so that it exists independently of any data or method | the estimate; the estimator; the hypothesis |
| **estimator** | a rule mapping data to a value, with a sampling distribution under a model | the value it produced on one occasion |
| **estimate** | the value produced by a named estimator on named data under a named model, aimed at a named estimand | a fact about the population; a value that can be stored without its four components |
| **parameter** | an unknown constant of the model that indexes the distributions it allows | a random variable; a quantity with a probability of lying somewhere |
| **statistic** | any function of the data alone, computable without knowing parameters | an estimate (a statistic becomes one only when aimed at an estimand) |
| **statistical model** | the set of probability distributions the analyst is willing to entertain, plus every assumption about how the data arose and were selected for presentation | the data-generating process; the software that fits it |
| **data-generating process** | whatever in the world actually produced the observations; unobserved | the model; the best-fitting model |
| **assumption** | an assertion about the process that the data cannot refute, owned by a named person, on which an analysis rests | a modelling convenience with no owner; a fact |
| **probability** | long-run relative frequency of an outcome of a repeatable procedure under a stated model | degree of belief; plausibility of a hypothesis; the p-value |
| **uncertainty** | the spread of an estimator's sampling distribution under the model, plus what the model does not capture | the probability that the estimate is wrong; a single number |
| **confidence procedure** | a rule producing intervals such that, under the model, a stated fraction of intervals produced in repeated sampling contain the parameter | the realised interval; a statement about one interval |
| **realised confidence interval** | the interval the procedure produced on this data; it either contains the parameter or does not, and nobody knows which | an interval that contains the parameter with 95 per cent probability; the set of plausible values |
| **coverage** | the long-run fraction of intervals from a procedure that contain the parameter, under the model | the credibility of a realised interval; precision |
| **credible interval** | an interval carrying a stated posterior probability for a parameter treated as random, given data, model and prior | a confidence interval; something this pack produces without a stated prior and owner |
| **test hypothesis** | the specific claim, embedded in the full model, whose compatibility with the data the test assesses | the research question; the thing the analyst hopes is false |
| **p-value** | the probability, under the whole model including the test hypothesis, of a test statistic at least as extreme as observed | the probability the hypothesis is true; the probability the result is due to chance; the error rate of the decision |
| **significance level** | an error rate chosen before the data for a rejection rule | the p-value observed; a measure of evidence |
| **rejection** | the outcome of a pre-specified rule at a stated level; it licenses "the data are incompatible with the model at this level" | proof of the alternative; a large or important effect |
| **non-rejection** | absence of rejection; licenses nothing about the test hypothesis unless the test's power against relevant discrepancies is stated | acceptance; evidence of no effect |
| **power** | the probability, under the model and a named alternative, that the rule rejects | the probability the finding is correct; a property of the data |
| **severity** | the probability that the procedure would have produced a result less in accord with a claim if the claim were false, assessed after the data for that claim | the p-value; the posterior probability of the claim |
| **evidence** | data plus the procedure that produced them, weighed by the procedure's error rates for the claim at issue | the likelihood ratio alone; the data alone; the conclusion |
| **analysis path** | the sequence of data-dependent choices (exclusions, subgroups, models, stopping) that led from raw data to a reported result | the script that ran; the pre-registered plan, unless they coincide |
| **family** | the set of comparisons over which an error rate is claimed | the set of comparisons that were printed |
| **missingness mechanism** | the assumed relation between whether a value is missing and the values themselves, observed and unobserved | a fact recoverable from the observed data; the cause of the missingness |
| **sensitivity analysis** | re-running the inference under alternative untestable assumptions to show how the conclusion moves | a second opinion; a robustness check of the software |
| **revision** | a new estimate of the same estimand from the same estimator because more or corrected data arrived | a re-analysis under a different model; an admission the earlier estimate was wrong |
| **re-analysis** | a new estimate from the same data under a different model or estimator | a revision; a correction of the data |
| **decision** | an act chosen by an authority under a loss function, informed by but distinct from an inference | the inference; the rejection; the statistician's report |
| **finding** | a sentence a statistician is willing to sign: estimand, estimate, uncertainty, model, analysis path, and what the result does and does not license | a headline; a rejection; a fact about the world |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The frame that was not the population

**Actors and things:** Katarina Oblak, contract statistician; the municipality of Vransko's environment office; the water utility's billing list; a hydrologist, Tomaž Pirc; 412 completed questionnaires about drinking-water source.

**Story:** In March the environment office asks Katarina to estimate the share of households in the municipality using private wells. She draws a stratified sample from the utility's billing list, obtains 412 responses by May, and reports 9 per cent with a standard error of 1.4 points. In June Tomaž points out that households not connected to mains are not billed and therefore never appeared on the list. Nobody disputes the arithmetic. The office asks whether the report is wrong.

**Semantic question:** What population did the estimate target? The frame population (billed households), not the target population (all households). Is the estimate wrong? No; it is a valid estimate of a different estimand. What is the new statement? The estimand must be restated, or the frame supplemented with a second list, before any number can be said to describe the municipality.

**Tempting collapse:** *frame → population*, *valid arithmetic → answer to the question asked*. The pack records the estimand as stated, the frame as used, and a typed gap between them (FRAME UNDERCOVERS TARGET) that no re-computation closes.

### 2. Ninety-five per cent of what?

**Actors and things:** an accredited environmental laboratory; its statistician, Marjeta Kos; a regional inspector, Bojan Hrovat; a Bayesian consultant retained by the site owner, Dr Ines Ferlin; twelve soil samples from one parcel; a regulatory limit of 50 mg/kg.

**Story:** Marjeta reports the parcel's mean lead concentration as 41 mg/kg with a 95 per cent confidence interval of 31 to 51. Bojan writes back: "So there is a 95 per cent chance the true mean is under 51, and roughly a 90 per cent chance it is under the limit, correct?" Marjeta says no: the procedure that produced the interval covers the true mean in 95 per cent of repeated applications; this interval either contains it or does not, and the number 95 is not a probability about this parcel. Ines, using a stated prior from regional surveys, reports a posterior probability of 0.93 that the mean is below 50. Bojan now has two numbers that look alike and asks which is right.

**Semantic question:** Do the two intervals answer the same question? No. The confidence interval answers "what would this procedure do in repetition under the model"; the credible interval answers "given this prior, model and data, how is belief distributed". Can both be recorded? Yes, each with its question and, for the credible interval, its prior and the person who owns it. Which does the inspector use? That is a decision about which question the regulation asks, not a statistical fact.

**Tempting collapse:** *coverage of the procedure → probability for this interval*, *credible interval → confidence interval with a nicer reading*. The pack stores a confidence interval as (procedure, coverage, realised bounds) and refuses to attach a probability to the realised bounds; a credible interval is a separate object carrying its prior.

### 3. Same data, new model, new estimate

**Actors and things:** a dose-response study across seven clinics; the analysis lead, Dr Andrej Vidmar; a journal reviewer; the data set frozen on 2 February; model M1 (independent observations); model M2 (clinic random effects).

**Story:** Andrej submits an estimated slope of 0.38 (interval 0.21 to 0.55) under M1. In April the reviewer notes that observations within a clinic are plainly correlated. Andrej fits M2 to the identical frozen data and obtains 0.31 (interval 0.06 to 0.56). The journal asks which is the finding. The sponsor's monitor asks whether the February report must be retracted. Andrej says neither estimate is an error: each is a correct estimate under its model, and he now asserts M2 and no longer asserts M1.

**Semantic question:** Did the data change? No. Did the estimate change? Yes, because the model component of the estimate changed. What is the status of the February estimate? Superseded by a re-analysis, not corrected, not retracted. Who decided that M2 supersedes M1? Andrej, on grounds (clustering) that are a modelling judgement, and the pack records that judgement and its author.

**Tempting collapse:** *new model → old estimate was wrong*, *re-analysis → data correction*. The pack keeps both estimates, each with its model, and a supersession link with a stated reason and a signatory.

### 4. The p-value in the press release

**Actors and things:** a school-meals intervention trial; the trial statistician, Nina Rozman; the ministry's communications officer, Gregor Jelen; a replication team in another region led by Dr Petra Sever; p = 0.03 in the first trial; p = 0.20 in the replication.

**Story:** Nina reports a mean gain of 2.1 points (interval 0.2 to 4.0), p = 0.03. Gregor drafts: "The programme works; the result is statistically significant." Nina strikes the sentence and writes: "The data are not well compatible with a zero effect under the trial's model; the estimated gain is small and the interval includes gains too small to matter." Eight months later Petra's replication finds 1.4 points (interval minus 0.7 to 3.5), p = 0.20. Gregor now drafts: "Second study contradicts first." Nina strikes that too: the two intervals overlap widely and are compatible with each other.

**Semantic question:** What does p = 0.03 license? A statement of incompatibility with the null model at that level, nothing about size, importance or truth. Do a rejection and a non-rejection conflict? Not by themselves; conflict is judged by comparing the estimates and their uncertainty, not their positions relative to 0.05. What may the non-statistician be told? A finding in the pack's sense: estimand, estimate, uncertainty, and what is not licensed.

**Tempting collapse:** *p < 0.05 → the effect is real*, *p > 0.05 → no effect*, *opposite sides of 0.05 → conflicting studies*. The pack stores a rejection as a typed outcome of a rule and forbids deriving "works" or "contradicts" from it.

### 5. Forty comparisons and one star

**Actors and things:** a machining plant; the quality engineer, Matej Zupan; forty candidate settings compared with the baseline; a statistical adviser, Dr Hana Lipovšek; the plant manager who wants a decision by Friday.

**Story:** Matej runs one trial per setting and finds that setting 27 beats the baseline with p = 0.02; the other thirty-nine do not. He reports setting 27 as an improvement. Hana asks how many settings were tested; Matej says he only reported the one that mattered. Hana notes that with forty independent tests at the 5 per cent level, about two rejections are expected when nothing differs. The manager asks whether setting 27 works or not. Hana says the question is unanswerable from this run: the reported p-value was computed as if one comparison had been planned, but the procedure that actually produced it selected the best of forty.

**Semantic question:** What is the error rate of "report the smallest p-value of forty"? Far higher than 5 per cent. Is the p-value for setting 27 wrong? Its arithmetic is right; its meaning as an error rate depends on the family, which was forty, not one. What would license a claim? A pre-specified confirmation run on setting 27 alone, or an adjustment for the family.

**Tempting collapse:** *the comparison printed → the family tested*, *smallest p of forty → p of one*. The pack records the family and the selection step as part of the procedure and marks a result whose family is unknown as UNCONTROLLED ERROR RATE.

### 6. The missing third shift

**Actors and things:** a workplace solvent-exposure survey; personal samplers on three shifts; the night-shift samplers, which failed for two weeks; the occupational hygienist, Simona Krajnc; the statistician, Luka Bevc; the works council; the employer's safety manager.

**Story:** Luka has complete data for day and afternoon shifts and almost none for nights. He fits a model assuming exposures are missing at random given shift and task, and estimates the plant-wide mean below the action level. Simona objects: ventilation is reduced at night to save energy, so the missing values are probably higher than anything observed, which is missingness that depends on the missing values themselves. Luka agrees the observed data cannot distinguish her assumption from his. He runs a sensitivity analysis: under Simona's assumption the mean crosses the action level; under his, it does not. The works council asks for the number. The safety manager asks for the number. There are two numbers, and the data will never say which assumption holds.

**Semantic question:** Can the missingness mechanism be inferred from the observed data? No. On what does the plant-wide estimate rest? On an assumption owned by whoever asserts it. Is there a statistical answer to "is the plant below the action level"? Not without either an external assumption someone signs, or new night-shift data.

**Tempting collapse:** *missing at random → a default that needs no owner*, *sensitivity analysis → a range that can be averaged into one number*. The pack records the estimate as CANNOT BE STATED FROM THE DATA, with two conditional estimates each tagged by its assumption and assumption-owner, and states what would close it: re-sampling the night shift, or a signed assumption by a named authority. This is the pack's deliberately ambiguous fable.

### 7. The interval and the verdict

**Actors and things:** a medicines committee chaired by Dr Vesna Golob; the sponsor's statistician; the agency's assessor statistician, Rok Šinkovec; a primary estimate of relative risk reduction 18 per cent (interval 2 to 32); a pre-agreed decision rule requiring the lower bound to exceed 5 per cent.

**Story:** Rok confirms the estimate, the model and the analysis path. The interval's lower bound is 2 per cent, below the rule's threshold. The sponsor argues the point estimate is clinically meaningful and the committee should approve. A committee member asks Rok whether the drug works. Rok answers that the data are compatible with effects from trivial to substantial under the model, and that whether that is enough to approve is the committee's decision under its own rule and its own view of the harms of both errors. The committee declines. Two years later a larger trial estimates 20 per cent (interval 12 to 28). A journalist writes that the committee got it wrong.

**Semantic question:** Who made the inference and who made the decision? Rok made the inference; the committee made the decision under a rule it owned. Was the decision wrong because the later trial was favourable? No; a decision is judged by the rule and the information at the time, not by an outcome learned later. Does the later trial change the earlier inference? It adds data; the earlier interval remains a correct statement about the earlier data.

**Tempting collapse:** *interval → verdict*, *later favourable data → earlier decision was an error*. The pack separates the inference record (owned by the statistician) from the decision record (owned by the committee, citing its rule) and never lets one be derived from the other.

### 8. The rate that was revised and the rate that was redefined

**Actors and things:** a national labour-force survey; the survey methodologist, Alenka Perko; the first-release estimate of 6.2 per cent unemployment; late responses arriving over three weeks; a parliamentarian, Jure Mlakar; a second series that includes discouraged workers.

**Story:** Alenka publishes 6.2 per cent in April with a stated revision policy. Late responses raise it to 6.4 in May; the estimand, estimator and model are unchanged. Jure says in a debate that "real unemployment" is 9 per cent because the official figure excludes people who have given up searching. Alenka replies that 9 per cent is a correct estimate of a different estimand that the office also publishes, and that neither number is more real than the other. A journalist asks whether 6.2 was an error.

**Semantic question:** Was 6.2 corrected? No; it was revised, same estimand and estimator, more data, under a policy declared in advance. Is 9 per cent a rival to 6.4? No; it answers a differently defined question. What must every published figure carry? Its estimand, its data cut-off and its revision status.

**Tempting collapse:** *revision → correction of an error*, *different estimand → the same thing measured better*. The pack records revisions as a chain of estimates of one estimand with data cut-offs, and a redefinition as a new estimand with its own chain.

### 9. The test that could not have failed

**Actors and things:** a component supplier; its quality report by Damir Horvat; six tensile-strength specimens; the buyer's incoming-inspection statistician, Eva Brglez; a specification minimum; a difference that would matter to the buyer of 5 per cent.

**Story:** Damir tests six specimens, finds no significant difference from the specification value (p = 0.41), and writes "conformance demonstrated". Eva computes that with six specimens the test had roughly a one-in-four chance of rejecting even if the true mean were 5 per cent below specification. The test could hardly have found the flaw had it been there. She declines to accept the lot on that report and asks either for a larger sample or for an equivalence test with a stated margin.

**Semantic question:** What does non-rejection license here? Nothing about conformance, because the test lacked the power to detect the discrepancy that matters. Is Damir's p-value wrong? No. Is his conclusion licensed by it? No. What converts silence into evidence? A procedure that would probably have rejected had the flaw been present.

**Tempting collapse:** *not rejected → conforms*, *absence of evidence → evidence of absence*. The pack records a non-rejection together with the power or severity against the discrepancy of interest, and marks a non-rejection without that as UNINFORMATIVE.

### 10. The experiment that stopped when it liked the answer

**Actors and things:** a product team's checkout experiment; the product manager, Tadej Kavčič; weekly dashboard peeks; the analytics statistician, Maja Šuštar; a likelihoodist colleague, Dr Oskar Lindqvist; a planned duration of eight weeks, stopped in week three at p = 0.04.

**Story:** Tadej stops the experiment in week three when the dashboard first shows p below 0.05 and asks to ship. Maja says the procedure "test every week and stop at the first p < 0.05" has a type I error rate well above 5 per cent over eight weeks, so the reported p-value does not mean what it would have meant under the plan. Oskar disagrees: the observed data are what they are; the likelihood ratio between the two hypotheses does not depend on Tadej's intentions or on what he would have done in week four. Maja replies that the pack she works under counts the stopping rule as part of the procedure whose error rate is claimed. Both are competent. They do not agree, and the disagreement is about what evidence is.

**Semantic question:** Is the stopping rule part of the evidence? Under this pack, yes: the error rate of the actual procedure is the quantity claimed. Under the likelihoodist reading, no. Can the pack record the other reading? It must, as a rival standpoint, not as an error. What does the pack store? The plan, the actual stopping rule, the error rate of the actual procedure, and the fact that a rival tradition would weigh the same data differently.

**Tempting collapse:** *p at the moment of stopping → p under the plan*, *data → evidence, with no procedure attached*. The pack records the actual procedure's error rate and marks the week-three p-value as computed under a plan that was not followed.

## D. Three hero fables

- **2. Ninety-five per cent of what?** It carries the pack's interpretation of probability and its central refusal: a realised confidence interval has no probability, and a credible interval is a different object answering a different question. It is the fable that most directly makes the standpoint testable.
- **5. Forty comparisons and one star.** It carries the claim that selection is part of the procedure and that an error rate belongs to a family, not to a printed line. It makes the analysis path a first-class record rather than a footnote.
- **6. The missing third shift.** It is the ambiguous fable. It carries the claim that untestable assumptions have owners and that the discipline can honestly output CANNOT BE STATED FROM THE DATA together with what would close it.

Together they cover three different parts of the pack: what a probability statement is about (fable 2), what a procedure includes (fable 5), and what an analysis rests on when the data run out (fable 6). None repeats another's distinction; a system that passed fable 2 could still fail 5 by ignoring families, and could pass both while silently defaulting to missing-at-random in 6. The fourth to add would be **7. The interval and the verdict**, because the separation between the inference record and the decision record, and the rule that a decision is judged at its time, are needed before any of the other three can be used by an authority without collapsing into it.

## E. Mutation ideas

Conceptual only; none is implemented.

**2. Ninety-five per cent of what?**
- `coverage of the procedure → probability of this interval`
- `credible interval → confidence interval` (dropping the prior and its owner)
- `interval bounds → set of plausible values`
- `narrower interval → more precise knowledge` (regardless of procedure)
- `two intervals with similar bounds → same question answered`
- `parameter → random variable` (silently, without a prior)

**5. Forty comparisons and one star**
- `comparisons printed → family tested`
- `smallest p of many → p of one`
- `analysis path → the script that ran`
- `pre-registered plan → what was done` (assumed identical)
- `adjusted p-value → the raw p-value` (storing one field for both)
- `exploratory finding → confirmed finding` (no confirmation run required)

**6. The missing third shift**
- `missing at random → default requiring no owner`
- `sensitivity range → single averaged estimate`
- `assumption → fact` (once the analysis has run)
- `CANNOT BE STATED → estimate under the analyst's preferred assumption`
- `absent night-shift data → zero exposure` or `→ mean of the other shifts`
- `two conditional estimates → disagreement between two people` (rather than dependence on two assumptions)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of statistical inference.

- How a prior distribution is elicited, justified or audited. Fable 2 records that a prior has an owner; it does not say how a prior should be chosen.
- How a significance level or a decision threshold should be chosen. Fable 7 uses a pre-agreed rule; the pack does not say what makes a rule good.
- Which multiplicity adjustment (family-wise, false discovery rate, hierarchical modelling) is appropriate. Fable 5 requires the family to be recorded; it does not choose a method.
- How to design an experiment: randomisation, blocking, sample-size calculation. Fable 9 mentions power; no fable designs a study.
- Causal inference: confounding, exchangeability, identification of effects from observational data. No fable distinguishes association from effect.
- Survey weighting, non-response adjustment and calibration. Fable 1 finds a frame gap; the pack does not say how to weight around it.
- Model selection and comparison criteria. Fable 3 records that one model superseded another on a stated reason; the pack has no theory of which reason suffices.
- Prediction intervals and tolerance intervals for future observations or population proportions. All intervals in the fables are for parameters.
- Measurement uncertainty of the instrument itself, and calibration. The observations arrive with an instrument named and nothing more.
- Meta-analysis and formal combination of studies. Fable 4 compares two estimates by overlap; it does not pool them.
- Equivalence and non-inferiority testing as formal procedures. Fable 9 asks for one; the pack does not define it.
- Outlier handling and data cleaning. No fable has a suspicious value.
- Reproducibility of computation: seeds, software versions, numerical tolerance. The analysis path is a sequence of choices, not a build.
- Who is qualified to practise, and what professional accreditation of a statistician consists of. Every statistician in the fables is competent by stipulation.
- Predictive modelling and machine learning, where the estimand is a prediction rule rather than a parameter.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
|---|---|
| `authority-class-and-strength-order` refuses "a seventh class for estimates, costs, probabilities" and Q9 notes nobody has challenged that outside operations. The pack's estimate (fables 2, 3) is none of the six: not established, not DERIVED_FACT (it rests on a model assumption no record holds), not FORECAST (the parameter is a fixed present constant), not SIMULATION. | appears to contradict |
| R1 ("a derivation is never stronger than its weakest input") and the precedent's own limitation that aggregation over many weak inputs can be stronger. The pack's whole trade is inference from many noisy observations to a statement with a stated error rate (fables 2, 9). | supports R1 as a policy over established records; contradicts it as a law about knowing |
| `received-assessment-before-produced` requires a confidence to say what it is a confidence *of*. The pack agrees a bare 0.95 is inexpressible, but its "of" names a procedure's coverage, never the realised interval (fable 2); attaching 0.95 to the interval is the fundamental confidence fallacy. | superficially similar but semantically different |
| `reference-resolution-and-causation` carries a bare `confidence` 0..1 (Q20). Under the pack it is either a posterior without a prior and owner or a coverage without a procedure; the pack would refuse it as constructed (fable 2). | appears to support the refusal in Q20 |
| `provenance-source-and-method`: the version rule (DERIVED and INFERRED need `methodVersion`) matches the pack's estimate as (estimator, data, model, estimand); Q19 already names "imputed values" as a missing method. Fables 3 and 6 need "estimated under model M2" and "imputed under assumption A, owned by S". | supports the shape and the version rule; appears to pressure the closed method vocabulary |
| `record-time-vs-occurrence-time`: fable 8's revision is the same estimand and estimator at a later data cut-off, which is record time; the first release stays true for its cut-off. | appears to support |
| The same precedent's three readings (world, knowledge, effect) have no reading for fable 3: same data, same knowledge, different model. The pack needs a fourth index on a reading, the model asserted, that is neither a time nor a rule. | appears to pressure |
| `corrections-never-overwrite`: a re-analysis supersedes and never retracts (fable 3); the reviewer who prompted it is not the corrector; a revision chain (fable 8) is not a correction at all. The pack's superseded estimate is not "should never have been said" and not simply "restated"; it is "conditional on something no longer asserted". | supports supersede-never-overwrite; pressures the RETRACTED/SUPERSEDED kind vocabulary |
| `decision-judged-at-the-time`: fable 7's committee is judged by its pre-agreed rule and the interval it saw, not by the later trial; the inference record and the decision record are two subjects with two owners. The precedent's decision has no place for the loss function or decision rule the committee owned. | appears to support; pressures the shape by adding the rule |
| `evidence-is-a-relation`, library half: evidence bears on a proposition, standing derived. The pack's evidence bears on a claim about a parameter (fables 4, 9). | appears to support |
| `evidence-is-a-relation`, stance half ("one CONTRADICTS makes DISPUTED"; negative space "no evidence weighting"): fable 4 shows two results on opposite sides of 0.05 that do not conflict, and weighing evidence by the error rates of the procedures that produced it is the pack's whole method. | appears to contradict the stance |
| `claim-vs-record-of-assertion`: the pack's finding is a proposition with identity (estimand, estimate, uncertainty, model, path) and the record that a statistician signed it is a separate fact (fable 4). But the pack's proposition is a structured numeric statement, not a code from a vocabulary. | supports the distinction; superficially similar in shape |
| `authority-bounded-by-source-domain` and Q16: who has standing to assert a missingness mechanism (fable 6) or to restate an estimand (fable 1)? The hygienist observes the ventilation, the statistician owns the model, the client owns the question. An assumption's owner is neither owning nor observing the state it is about. | appears to pressure the two-source enumeration |
| `kinds-of-absence` and Q8 ("is a science domain's unmeasured MISSING at all"): fable 6's night-shift values are UNAVAILABLE in the library's terms, but the fact the analysis turns on is not why they are absent; it is whether absence depends on the value (MAR versus MNAR). The kinds classify the absence; the pack needs a relation between absence and value. | superficially similar but semantically different |
| `several-facts-not-one-status`: a "significant" star (fables 4, 5) is a stored summary of estimate, interval, p-value and family, and the pack refuses it; a rejection at a pre-specified level is nonetheless an owned outcome of a rule and is stored as one. | appears to support both halves |
| `projection-explains-itself`: an estimator is a pure function over data that explains itself, which supports the mechanism; but "a projector never chooses" collides with fable 5, where the analysis path (choices) is part of what determines the output's error rate and must be recorded on the output. | supports the mechanism; pressures the "never chooses" stance |
| `no-bare-predicates` and Q15: "ninety-five per cent of what" (fable 2) and "works" derived from p < 0.05 (fable 4) are bare predicates in the precedent's sense; the pack's finding is an attributed value with what it licenses. | appears to support |
| Q12 (first person): the pack has none. The statistician is a third party to the data, the trial database and the survey office are the very examples Q12 lists, and no fable says "ours" or "theirs" except fable 7's committee owning its own rule. | appears to support the question; the pack is a candidate third-person corpus |
| Negative space: "no probabilistic or AI correlation; a stupid deterministic rule is preferred because only it can be wrong in a testable way." The pack holds that a statistical procedure is wrong in exactly a testable way, through its stated error rates (fables 5, 9), and that a deterministic rule with no error rate is the one that cannot be tested. | appears to contradict the reasoning, not the refusal of learned correlation |
| Q17 (time beyond instants): the pack needs data cut-offs, study periods and calendar weeks (fables 8, 10) but no fable has an approximate occurrence or a clock skew. | no evidence yet |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Lineage.** The pack speaks for a frequentist, error-statistical tradition in the line of Neyman, Pearson, Fisher (uneasily), Cox, and Mayo, with the ASA statements and the Greenland guide as its house rules. It silences the Bayesian tradition, for which the parameter is random, the posterior is the answer, and fable 2's refusal is a defect; and the likelihoodist tradition, for which fable 10's stopping rule is irrelevant to evidence. Extracting "probability attaches to procedures" as a universal would be extracting one side of a live dispute.
- **Designed fables are not evidence.** Every fable was written by an author who already held the distinction it illustrates, and ten of them are not more independent than one. Stronger evidence would be naturally occurring records: a regulator's assessment report and the sponsor's rebuttal, a journal's correction notice after a re-analysis, a statistics office's revision log, a court transcript of an expert cross-examined on an interval. None was consulted.
- **Professional tradition.** The fables assume a setting where statisticians sign findings and are answerable for them (regulatory statistics, official statistics, accredited laboratories). In much of science and industry nobody signs anything and the analyst is the investigator; the pack's separation of inference owner and decision owner (fable 7) may then have no actor to occupy the second role.
- **Implicit standpoint.** The pack is written from the analyst's chair. It treats the client's question as given and the analyst's model as chosen. A subject-matter expert would say the model is theirs and the statistician's severity calculations are the footnote.
- **Technology assumptions.** The fables assume frozen data sets, reproducible fits and a recorded analysis path. Streaming data, models retrained continuously, and analyses done interactively without a record violate these silently; fable 5 would then be unrecordable rather than refused.
- **Vocabulary that looks universal.** "Estimand", "estimator", "estimate" appear in every fable and read as neutral. The triple (with "estimand" as a term of art) is a clinical-trials formalisation of the last decade (ICH E9(R1)) grafted onto older survey and laboratory practice; official statisticians say "target" and laboratories say "measurand", and the pack's use of one word hides that.
- **Missing actors and institutions.** No journal editor, no ethics committee, no data provider with rights over the data, no machine-learning engineer, no court. No fable has a data subject who objects to how their data were used, so the pack has nothing to say about consent constraining the estimand.
- **Quantitative assumptions.** Every fable has enough data to compute a standard error and a coverage; no fable is a single observation, a census, or a qualitative judgement. The pack cannot say what a probability statement means when there is no repeatable procedure, which is where the Bayesian account is at its strongest.
- **Hindsight.** Fable 7 stipulates a later trial that vindicated the committee's caution and fable 5 stipulates that setting 27 was noise. Real cases do not tell you; an extractor should not infer that caution is generally rewarded.
- **Domains not represented.** Causal inference from observational data, forecasting, prediction and machine learning, measurement uncertainty and calibration, official statistics disclosure control, and every Bayesian workflow are absent or present only as a rival voice.
- **Pack's own formulations.** "An estimate is a triple" (section A.2, actually four components), the typed non-answers, "analysis path" as a record, and "finding" as a signed sentence are the pack's devices for executability; no source states them in that form. ISO 3534-1 and ICH E9(R1) distinguish estimand, estimator and estimate; neither makes the model a component of the estimate's identity.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- Wasserstein and Lazar, "The ASA Statement on Statistical Significance and P-Values", The American Statistician 70(2), 2016. Fetch attempted in-session (publisher 403; PDF unreadable); the six principles were used from prior familiarity, with a partial check against an encyclopaedia summary fetched in-session. Influenced A.5, the p-value, rejection and significance-level rows, fable 4.
- Wasserstein, Schirm and Lazar, "Moving to a World Beyond p < 0.05", The American Statistician 73(sup1), 2019. Publisher fetch failed; the ATOM summary and the "do not say statistically significant" advice were confirmed through an IMS president's column (Meng, 2019) fetched in-session. Influenced fable 4 and the finding row.
- Greenland, Senn, Rothman, Carlin, Poole, Goodman and Altman, "Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations", European Journal of Epidemiology 31, 2016. Fetched in-session (open-access copy). Influenced the p-value and statistical-model rows ("the entire model, including how results were selected for presentation"), fable 4's compatibility reading of two studies, fable 9, and A.5.
- Morey, Hoekstra, Rouder, Lee and Wagenmakers, "The fallacy of placing confidence in confidence intervals", Psychonomic Bulletin and Review 23, 2016. Fetched in-session (open-access copy). Influenced A.1, the confidence-procedure, realised-interval and coverage rows, fable 2 and its mutations (the fundamental confidence, precision and likelihood fallacies).
- Neyman, "Outline of a theory of statistical estimation based on the classical theory of probability", 1937. Not fetched; used from prior familiarity and as quoted by Morey et al. Influenced the parameter-as-constant standpoint.
- Mayo, Statistical Inference as Severe Testing, Cambridge University Press, 2018. Not fetched; the severity requirement, the position on stopping rules and the "discrepancy indicated" reading of a rejection were confirmed through a Notre Dame Philosophical Reviews review (Bandyopadhyay) fetched in-session. Influenced A.4, the severity and evidence rows, fables 9 and 10.
- Lehmann, "The Fisher, Neyman-Pearson theories of testing hypotheses: one theory or two?", JASA 88, 1993. PDF fetched but unreadable; an excerpt on a philosophy-of-statistics blog and a Cambridge statistics laboratory teaching page were fetched in-session. Influenced the significance-level versus p-value rows and the inference/decision separation in A.7 and fable 7.
- Royall, Statistical Evidence: A Likelihood Paradigm, Chapman and Hall, 1997. Not fetched; the law of likelihood, the three questions and the universal bound were confirmed through a practitioner site devoted to the likelihood paradigm, fetched in-session. Influenced the rival voice in fable 10 and the evidence row's "must not be confused with".
- Gelman, Vehtari, Simpson, Margossian, Carpenter, Yao, Kennedy, Gabry, Bürkner and Modrák, "Bayesian Workflow", arXiv 2011.01808, 2020. Abstract fetched in-session; the body used from prior familiarity. Influenced A.3 (inference conditional on the model; iterating over models) and fable 3, and the credible-interval row.
- Gelman and Loken, "The garden of forking paths", 2013. PDF fetched but unreadable; an encyclopaedia summary fetched in-session. Influenced A.8, the analysis-path and family rows, fable 5.
- ICH E9(R1), "Addendum on estimands and sensitivity analysis in clinical trials", Step 4, 2019. Fetched in-session. Influenced the estimand, estimator, estimate, sensitivity-analysis rows and fables 1, 6 and 8; the pack borrows the estimand/estimator/estimate triad and not the intercurrent-event strategies.
- Rubin, "Inference and missing data", Biometrika 63, 1976, and Lee et al., "Assumptions and analysis planning in studies with missing data in multiple variables", International Journal of Epidemiology 52, 2023. Rubin from prior familiarity and secondary summaries; Lee et al. fetched in-session. Influenced A.6, the missingness-mechanism row, fable 6.
- Box, "Science and statistics", JASA 71, 1976, and Cox, Principles of Statistical Inference, 2006. Prior familiarity, confirmed by search snippets only. Influenced A.3 and the model versus data-generating-process rows.
- ISO 3534-1:2006, Statistics, Vocabulary and symbols, Part 1. Fetch attempted (403); used from prior familiarity as a neighbour. Influenced the ordering of the observation, sampling-unit, sample, population, estimator, estimate and statistic rows. Its glossary was not turned into the vocabulary; the rows were written from the fables' needs.
- JCGM 100 (GUM) and JCGM 101/102. Not fetched; named only as a neighbour in H and F (measurement uncertainty, coverage intervals for measurands).

**Terminology on which sources disagree**

- "Confidence": ISO 3534-1 and Neyman define it as a property of the interval procedure; common usage, which Morey et al. and Greenland et al. document, treats it as a property of the realised interval. The pack sides with the procedure.
- "Evidence": Mayo (error rates of the procedure), Royall (the likelihood ratio alone), and Bayesians (posterior change) formalise it incompatibly. The pack adopts Mayo's and records the others.
- "Significance": Fisher's p-value as a graded measure versus Neyman and Pearson's fixed-level rule; the 2019 editorial asks that the phrase not be used at all. The pack keeps a typed rejection at a stated level and forbids the word as a summary.
- "Estimand": ICH E9(R1) gives it five attributes tied to trials; the pack uses the general sense (the quantity asked about) and drops the attributes.
- "Uncertainty": the GUM's standard uncertainty of a measurand versus the sampling-distribution spread of an estimator. The pack uses the second and names the first as a neighbour.

**Important traditions not represented**

The Bayesian tradition (subjective, objective and pragmatic) is present only as Ines Ferlin's rival number in fable 2 and the credible-interval row; a Bayesian pack would make the posterior the primary object, treat the prior as an owned assumption with the same status as fable 6's missingness assumption, and call A.1 wrong. The likelihoodist tradition is present only as Oskar Lindqvist in fable 10 and would call A.4 wrong. Fiducial and structural inference, decision-theoretic (Wald) formulations, randomisation-based inference, robust and nonparametric traditions, and the causal-inference school are not represented at all.

**Deliberate choices made by this pack**

- Probability is long-run frequency under a model; parameters are constants; no probability is attached to a hypothesis.
- The stopping rule and the selection step are part of the procedure whose error rate is claimed (against the likelihood principle).
- A confidence interval and a credible interval are two objects answering two questions, both recordable, neither convertible into the other.
- An estimate changes when its model changes, without the earlier estimate becoming an error.
- The inference and the decision are separate records with separate owners.
- Untestable assumptions have named owners and are stored beside, not inside, the data.
- Non-rejection without a stated power or severity is uninformative.

**Executable interpretations rather than statements made by a source**

- The estimate as a four-component record (estimator, data, model, estimand); sources distinguish the three nouns and do not make the model part of the estimate's identity.
- The typed non-answers FRAME UNDERCOVERS TARGET (fable 1), UNCONTROLLED ERROR RATE (fable 5), CANNOT BE STATED FROM THE DATA (fable 6) and UNINFORMATIVE (fable 9), each with what would close it.
- The "analysis path" as a stored sequence of data-dependent choices attached to a result.
- The "family" as a recorded attribute of a reported p-value.
- The supersession link with reason and signatory between a re-analysis and the estimate it replaces (fable 3), and the revision chain with data cut-offs (fable 8).
- The "finding" as a signed sentence carrying estimand, estimate, uncertainty, model, analysis path and what is not licensed.
- The separate inference record and decision record, with the decision record carrying the rule it was made under (fable 7).
- The rule that a credible interval must carry its prior and the prior's owner to be recorded at all.
