# Pack draft: Scientific Evidence & Reproducibility

Status: design draft, 2026-09-12. Not begun as code.
Nothing here changes semantic-core.
Sections A to F were drafted without consulting semantic-core;
section G was written afterwards.
Nothing in this document is CORE or EARNED_LIBRARY.

Discipline this pack speaks for: empirical laboratory and data-driven science as practised by people who run experiments, publish, get replicated, and occasionally have to correct or retract. The pack takes the reproducible-research and research-integrity standpoint of the last fifteen years and states where that standpoint is one tradition among several.
The author of this pack is assumed never to have seen the other packs.

---

## A. Standpoint

These are the pack's assumptions. They are not proposed universal truths.

1. **A hypothesis is a commitment made before the data that could refute it.** The same sentence written after the result is seen is a description of the result, and presenting it as a prior hypothesis changes what the evidence is evidence of. When the hypothesis was recorded is therefore part of the hypothesis.
2. **An observation is a record, not the phenomenon.** It has an observer or instrument, conditions, a time and a means of recording, and it is evidence only relative to a question. Two observers with the same instrument produce two records that may disagree; the world did not disagree with itself.
3. **A measurement is a value with an uncertainty produced by a procedure.** It is not the quantity, and the number of digits shown is not the uncertainty. Everything downstream inherits the procedure and the uncertainty whether or not it says so.
4. **A result is a statement about a dataset produced by an analysis.** A conclusion is an inference from results to a claim about the world. Results are reproducible in principle; conclusions are only ever supported. A statistically significant result is a result, not a conclusion, not an effect size, and not a probability that the hypothesis is true.
5. **Reproduction tests the analysis; replication tests the finding.** Reproduction reruns the same data through the same procedure and can only show that the reported result follows from the reported inputs. Replication collects new data to ask the same question, and its failure is evidence about the finding, not a verdict on it. Neither establishes that the world is as claimed.
6. **Independence is a property of the evidential chain, not of the people.** Two results that share an instrument, a reference material, a protocol, a dataset or a preprocessing pipeline are correlated to that extent, however many institutions signed them. Agreement between correlated results is weaker evidence than it looks, and an error in the shared ancestor propagates to both.
7. **The scientific record is append-only.** A correction, an expression of concern or a retraction is a new record about an old one. A retracted paper remains something that was published on a date and cited by later work on later dates; what changes is its standing, and what later work relied on it must be re-examined rather than assumed void.
8. **Uncertainty survives determinism.** A deterministic analysis of uncertain inputs produces an uncertain output, and two runs of the same code that differ in the last digits may both be faithful reproductions. Exactness of computation is not certainty of result.

## B. Vocabulary under pressure

Not a final ontology. Each term says what it means in this pack and what it must not be confused with.

| concept | what it means here | must not be confused with |
| --- | --- | --- |
| **research question** | what the study is trying to find out, stated so that more than one answer is possible | the hypothesis (one candidate answer); the title of the paper |
| **hypothesis** | a candidate answer committed to before the data that could refute it, with a recording time | a description of a result written afterwards; a prediction (which is what the hypothesis implies should be observed) |
| **prediction** | what the hypothesis says the observations should look like under the protocol | the observation; the result |
| **preregistration** | a dated, immutable record of the question, hypotheses, protocol and analysis plan made before data collection | a promise; the study itself; proof the study was done that way |
| **exploratory versus confirmatory** | whether the analysis tested a pre-committed hypothesis or looked for patterns | a quality ranking; both are legitimate when labelled |
| **observation** | a dated record by an observer or instrument of something perceived under stated conditions | the phenomenon; a measurement (which attaches a value and an uncertainty); a fact about the world |
| **measurement** | a value with a stated uncertainty attributed to a quantity by a procedure using an instrument | the quantity; the indication on the instrument; an exact number |
| **specimen / sample** | the material or the set of units actually observed | the population the study is about |
| **population** | the set of units the conclusion is meant to cover | the sample; "everyone" |
| **condition** | the circumstances under which units were observed, including which units received the intervention and which were controls | the population; the protocol as a whole |
| **protocol** | the specified procedure for collecting observations, versioned | what was actually done (a deviation is a record) |
| **instrument** | the device or assay that produces indications, with a calibration state at a time | the observation; the measurement |
| **calibration state** | what was known, at a time, about how the instrument's indications relate to reference values | correctness of the instrument; a permanent property |
| **reference material / standard** | a material or artefact with an assigned value against which an instrument or assay is calibrated | a neutral input; it is a shared ancestor of every result calibrated against it |
| **dataset (version)** | a specific, identified state of collected records; a corrected dataset is a new version | "the data"; the latest version; the phenomenon |
| **preprocessing** | transformations applied between raw records and the analysed dataset (cleaning, exclusion, normalisation), with code and parameters | neutral tidying; part of the analysis that can be omitted from the report |
| **analysis** | a specified procedure, with code, version and parameters, applied to a dataset version | the result; an objective operation with no choices in it |
| **model (statistical)** | the assumptions under which the analysis computes its statistics | the world; the hypothesis |
| **result** | the output of an analysis on a dataset version: estimates, intervals, test statistics | a conclusion; a fact about the world; a finding |
| **statistical significance** | a property of a test statistic under a model and a threshold | a conclusion; an effect size; the probability that the hypothesis is true; importance |
| **effect size** | the estimated magnitude of the difference or association | significance; the true effect |
| **uncertainty** | the stated dispersion or interval attached to a result from statistical variation and known systematic sources | doubt about the conclusion; the absence of a claim |
| **conclusion / claim** | an inference from results to a proposition about the world, made by the authors | the result; the paper; truth |
| **finding** | a claim that a community treats as supported, at a time | a result; a permanent status |
| **reproduction** | rerunning the same analysis on the same dataset version to obtain the same result | replication; verification of the finding |
| **replication (direct)** | a new study collecting new data under the same protocol to ask the same question | reproduction; a conceptual replication (different protocol, same question) |
| **replication (conceptual)** | a new study asking the same question by a different route | a direct replication; a different question |
| **independence (of results)** | the degree to which two results' evidential chains share no instrument, reference, protocol, dataset or code | the number of laboratories or authors involved |
| **anomaly** | an observation that the current model does not account for, recorded as such | an error; noise; a discovery |
| **falsification** | a result that, under the protocol, is inconsistent with the prediction | a failed replication (which is one such result among others); refutation of the theory as a whole |
| **correction (erratum)** | a published record that part of a paper was wrong and what the right version is; the paper remains | a silent edit; a retraction |
| **expression of concern** | a published record that a paper's reliability is in question and not yet resolved | a retraction; an accusation |
| **retraction** | a published record that a paper should no longer be relied on, with a reason; the paper remains accessible and marked | deletion; a finding of misconduct; a finding that every claim in it is false |
| **dependence (citation)** | a later work's reliance on a specific claim, method, dataset or figure of an earlier one | the citation itself (which may be for context) |

## C. Ten candidate fables

Each is a candidate for an executable story. Each has a trap.

### 1. The Hypothesis That Was Written on Thursday

**Actors and things:** Dr Lena Vrhovec's lab, a preregistration filed on Monday (hypothesis: compound K reduces marker M), the Tuesday data (no effect on M, a strong unexpected effect on marker N), the Thursday manuscript draft whose introduction hypothesises that K affects N, the journal, a reviewer who checks the preregistration.

**Story:** The lab finds nothing on M and something striking on N. The draft presents "K affects N" as the hypothesis the study was designed to test. The preregistration says otherwise. The N effect may be real.

**Semantic question:** What kind of evidence is the N result? Under a hypothesis committed before the data it would be confirmatory; found afterwards it is exploratory, and the same p-value means something different. Does the recording time of a hypothesis change what the data are evidence of?

**Tempting collapse:** *hypothesis written after → hypothesis held before* (the manuscript's tense erases the timeline), and *surprising and significant → confirmed*. The pack records the preregistered hypothesis with Monday's time, the N effect as an exploratory result, and the manuscript's sentence as an assertion whose timing is checkable.

### 2. Same Data, Same Code, Same Number

**Actors and things:** a published effect (a 12% reduction in error rate), the authors' public dataset v1.0 and analysis code v2.3, a reproducibility team that reruns both and obtains 12.0%, a press release saying "independently confirmed", a later direct replication with new participants that finds 1% with a wide interval.

**Story:** The reproduction succeeds exactly. The replication fails. The press release, written between the two, said the finding was confirmed.

**Semantic question:** What did the reproduction establish? That the reported result follows from the reported data and code. Did it say anything about the world? No. What does the replication establish? A new result inconsistent with the first, under the same protocol, which is evidence about the finding and not a verdict on it.

**Tempting collapse:** *reproduced → replicated → true*, and its mirror, *replication failed → original was wrong or dishonest*. The pack keeps reproduction (about the analysis) and replication (about the finding) as different acts with different objects, and lets the finding's standing be a judgement over both results.

### 3. Two Labs, One Bottle

**Actors and things:** a dose-response finding from a lab in Graz, a direct replication in Lyon with concordant results, a calibrant lot 4471 both labs bought from the same supplier, a supplier recall notice eighteen months later stating lot 4471 was 12% below its certified concentration, a meta-analysis that counted the two as independent confirmations.

**Story:** Two laboratories in two countries with different staff and instruments obtain the same curve. The meta-analysis records k = 2. Then the recall arrives.

**Semantic question:** Were the two results independent? Their evidential chains share a reference material. Their agreement was partly a shared bias. What does the recall change? Not the indications each lab recorded; the values assigned to them, in both labs at once. Is the finding refuted? Not yet: both curves shift together, and whether the corrected curves still show the effect is a new analysis.

**Tempting collapse:** *two labs → two independent witnesses*, *agreement → truth*, and *recalled calibrant → both results false*. The pack requires each result to name its chain (instrument, calibrant lot, protocol version, code version) so that independence is computed from the chains, and records the recall as new evidence about a shared ancestor.

### 4. The Thermometer Found Wrong in 2027

**Actors and things:** a 2024 field study of stream temperature and insect emergence, a logger whose 2027 recalibration shows it read 0.4 °C high since a 2023 firmware update, the raw indication files, the published dataset v1.0, the published analysis, a correction notice, a second team that used dataset v1.0 in 2026.

**Story:** The raw indications are intact. The 2024 measured values were computed from them with the calibration then believed. The 2027 finding changes the calibration state for the period. The 2024 paper's conclusion depended on a threshold that the corrected values may or may not cross.

**Semantic question:** What changes? The indications: nothing. The measured values: a new version, computed with the corrected calibration. The dataset: v1.1, with v1.0 preserved and marked. The result: recomputed. The conclusion: re-examined, and possibly unchanged. The paper: still published as it was, with a correction notice. The 2026 team: analysed v1.0 and must be told.

**Tempting collapse:** *instrument wrong → conclusion wrong* (before recomputation), *correction → dataset edited in place*, and *calibration discovered in 2027 → error began in 2027*. The pack distinguishes indication, calibration state (with its own validity period), measured value, dataset version and conclusion, and forbids the in-place edit.

### 5. p = 0.03

**Actors and things:** a study of 24 participants reporting that a training app improves recall (p = 0.03, effect estimate large, interval wide), a news article ("app boosts memory"), a replication of 400 participants (estimate near zero, narrow interval), the original authors, a methodologist.

**Story:** The original result is significant. The replication's estimate is compatible with no effect and incompatible with an effect as large as the original's point estimate. The original authors say their result stands. The methodologist says the original result is compatible with the replication once the original's interval is read.

**Semantic question:** What was the original result? A test statistic under a model with a wide interval. What was the news article's claim? A conclusion the result did not license. Is the original result wrong? It was a correct report of its data. Is the finding supported? On both results together, weakly at most.

**Tempting collapse:** *significant → true*, *significant → large*, and *failed replication → original result false*. The pack keeps result, interval, claim and finding apart, and lets a correct result support a weak finding.

### 6. The Retraction and the Forty Citations

**Actors and things:** a 2019 paper retracted in 2025 for a manipulated image in one figure, its forty citing papers, a citing paper that relied on the manipulated figure's claim, a citing paper that used only the 2019 paper's sample-preparation method (unaffected), a citing paper that cited it in passing, the retraction notice, a database that hides retracted papers from search.

**Story:** The retraction is issued with a reason naming figure 3. The database removes the paper from results. Three of the forty citing papers are asked what they relied on.

**Semantic question:** What did the retraction change? The 2019 paper's standing: it should no longer be relied on. What did it not change? That the paper was published in 2019, that forty papers cited it on their dates, and what each of them relied on. Is the sample-preparation method now unreliable? Nothing in the notice says so. Is the paper gone? It must remain accessible and marked.

**Tempting collapse:** *retracted → deleted*, *retracted → every claim in it false*, *cited → relied upon*, and *retraction date → publication date* (rewriting when the paper existed). The pack keeps the paper, the notice, the reason's scope, and each citing paper's specific dependence as separate records.

### 7. The Outliers That Were the Phenomenon

**Actors and things:** a shared sensor dataset, a preprocessing pipeline (v3) used by three groups that drops readings beyond three standard deviations, three concordant published results, a fourth group working from the raw files that finds a real burst signal in the dropped readings, the pipeline's changelog.

**Story:** Three groups agree. All three analysed the same processed dataset produced by the same exclusion rule. The fourth group's raw analysis shows that the rule removed the thing worth finding.

**Semantic question:** What did the three groups observe? A dataset from which a decision had already removed part of the world. Were their results independent? They shared a dataset and a preprocessing ancestor. Is the exclusion rule wrong? It was a choice with consequences that its documentation did not state.

**Tempting collapse:** *concordant results → independent confirmation*, *cleaned dataset → what was observed*, and *preprocessing → not part of the analysis*. The pack requires the chain from raw records through each transformation to be part of every result's provenance, and treats a shared pipeline like a shared instrument.

### 8. Is It a Replication?

**Actors and things:** an original finding in a mouse strain, a replication attempt in a different strain because the original strain was unavailable, a null result, the original authors ("not a replication; different strain"), the replicators ("a conceptual replication; the claim was about mammals"), a registry that must record the attempt as a replication or not.

**Story:** Everyone agrees on what was done and what was found. They disagree on whether the second study asked the same question as the first, because they disagree on what the first study's claim was.

**Semantic question:** What makes two studies replications of one question? The pack says: a shared research question and a protocol close enough that a difference in results is evidence about the finding. Whether "close enough" holds here depends on the scope of the original claim, which the original paper stated loosely. Without an agreed scope, the discipline cannot say whether this is a failed direct replication, a failed conceptual replication, or a different study, and each classification changes what the null result is evidence of.

**Tempting collapse:** picking a default. *Different strain → not a replication* absolves the finding by construction; *same question in the title → same question* condemns it by construction. The pack records the attempt, both parties' characterisations, the original claim's stated scope, and a classification of UNSETTLED with the reason. This is the pack's deliberately ambiguous fable.

### 9. The Deterministic Pipeline

**Actors and things:** a mass measurement 12.40 ± 0.05 g, a volume measurement 1.58 ± 0.04 cm³, a script computing density to eight decimal places, a report stating "density: 7.84810127 g/cm³", a reproduction on different hardware that prints 7.84810131, a reviewer who says the reproduction failed.

**Story:** The arithmetic is exact and deterministic. The inputs carry uncertainty. Propagated, the density is 7.85 ± 0.20 g/cm³, an uncertainty larger in relative terms than either input's because the volume is poorly known. The two runs differ in the eighth decimal from floating-point order.

**Semantic question:** Can a deterministic calculation carry uncertainty? It must. Does the eighth-decimal difference mean the reproduction failed? Only under a tolerance no one stated. What is the result: eight decimals, or a value with an interval?

**Tempting collapse:** *deterministic → exact*, *digits shown → precision*, and *bitwise different → not reproduced*. The pack requires results to carry propagated uncertainty and requires a reproduction to state its tolerance.

### 10. The Dataset That Was Corrected Underneath Everyone

**Actors and things:** a public repository, dataset v1.2, twelve papers that analysed it, a transcription error found in 300 rows, the curator who overwrites v1.2 in place with the corrected rows and keeps the label "v1.2", a thirteenth paper that reproduces one of the twelve and gets a different number.

**Story:** The correction is right. The version label did not change. The twelve papers cite "v1.2", which now names different data. The thirteenth paper's reproduction fails for a reason nobody can see.

**Semantic question:** What did the twelve papers analyse? A dataset state that no longer exists under any name. Is the correction a new dataset? It must be, with a new identifier and a record of what changed and why. What is the thirteenth paper's failure evidence of? The overwrite, not the analysis.

**Tempting collapse:** *dataset corrected → published analyses corrected*, *latest version → the version used*, and *same label → same data*. The pack makes a dataset version an identified, immutable thing and a correction a new version that names its predecessor.

## D. Three hero fables

Selected: **3. Two Labs, One Bottle**, **6. The Retraction and the Forty Citations**, **8. Is It a Replication?**

- **Fable 3** carries the pack's most distinctive claim: independence is a property of the chain. It makes a shared reference material visible as a shared ancestor, shows agreement between correlated results being over-counted, and shows a later discovery about the ancestor changing both results without touching either's indications. It is the required "two apparently independent results with a hidden methodological ancestor".
- **Fable 6** carries the append-only record and the difference between standing and history. The retracted paper was published, was cited, and is still there; what changed is what may be relied on and what each dependent work must now re-examine. It is the required "result correctly reported as a historical result after its standing changes".
- **Fable 8** is the deliberately ambiguous one. Whether a study replicates another depends on the scope of the original claim, and when that scope was stated loosely the discipline has no rule to decide. The pack's position is that a registry which classifies it by default has decided a scientific question administratively.

Together they cover evidential structure (3), the record over time (6), and the limits of the pack's own central concept (8). Fable 1 is the fourth: it puts time into the hypothesis itself and is the sharpest form of "when it was recorded is part of what it is". Fables 4, 7 and 10 support fable 3 by making other shared ancestors (calibration state, preprocessing, dataset version) visible; fable 5 supports fable 6 by separating result from claim; fable 9 supports fable 4 by carrying uncertainty through computation.

## E. Mutation ideas

Conceptual only; none is implemented.

**Fable 3**
- `two laboratories → two independent results` (independence counted by institution)
- `agreement → truth`
- `calibrant lot → irrelevant detail` (the chain loses its reference material)
- `shared ancestor recalled → both results false` (the correction is skipped and a verdict issued)
- `k = 2 → k = 2 after the recall` (the meta-analysis is not re-examined)

**Fable 6**
- `retracted → deleted` (the paper disappears from the record)
- `retracted → every claim in it false`
- `cited → relied upon` (every citing paper is tainted equally)
- `reason scoped to figure 3 → reason unscoped`
- `retraction date → publication date` (the paper is treated as never having been available)

**Fable 8**
- `different strain → not a replication` by default
- `same title → same question` by default
- `null result → falsification`
- `original authors' objection → verdict`
- `UNSETTLED → one of the two` (the registry legislates the scope of the claim)

## F. Negative space

Questions the pack deliberately does not answer, because none of its fables witnesses them. They are not to be filled from general knowledge of scientific practice.

- What makes two research questions "the same". Fable 8 shows the question is undecidable without a stated scope and does not supply a rule for stating one.
- Any significance threshold, and whether thresholds should exist. Fable 5 uses 0.03 as a number a study reported, not as a line.
- Whether inference should be frequentist or Bayesian. The pack's results are intervals and test statistics because its fables are; it takes no side.
- How many replications, of what kind, make a finding established. The vocabulary says "a community treats as supported, at a time" and no fable tests a count.
- Meta-analysis method, beyond the observation in fable 3 that correlated results were over-counted.
- Peer review, authorship, credit, and who may retract (authors, editors, institutions). Fable 6 has a retraction issued and does not say by whom.
- Whether preprints, theses and datasets are part of "the record" in the same sense as journal papers.
- What counts as misconduct, and the difference between error and fraud. Fable 6's manipulated image is stated as the notice's reason and not adjudicated by the pack.
- Data ownership, consent and access. Fable 10's repository is public by assumption.
- Qualitative research, theoretical work, and observational sciences that cannot replicate (an eclipse, a supernova, a historical record). Every fable collects data under a protocol that could in principle be repeated.
- Simulation-based science, where the "data" are generated by code. Fable 9 touches computation and not simulation.
- Whether an anomaly is a quantitative notion (how far from the model) or a judgement. Fable 7 records anomalies as readings a rule removed and does not define the rule's legitimacy.
- What a laboratory's or journal's authority is. The pack has authors, replicators, reviewers, curators and a supplier, and never says who may declare anything.

## G. Likely pressure on existing semantic core

Written after sections A to F, against `src/kernel`, `src/library`, `corpus/precedents`, `corpus/open-questions.md`, `corpus/negative-space.md` and `docs/reconciliation-2026-09-12.md` as they stand on 2026-09-12. One pack disagreeing proposes nothing.

| observation | classification |
| --- | --- |
| `record-time-vs-occurrence-time` and its refusal "nothing recorded before it happened": fable 1 is this rule applied to a hypothesis. A preregistration is a record-time proof; the manuscript's tense is a claim about record time that can be checked. The knowledge reading ("what was committed before the data") is the core's, in a domain with no timestamped systems and no first person. | appears to support |
| `provenance-source-and-method` and the version rule ("a derived value names the rule and version that produced it"): every result here names dataset version, code version and parameters, and fable 10 shows the harm when a version label is reused. | appears to support |
| The same precedent's known limitation "provenance is one hop": fables 3, 4 and 7 need instrument, calibration state, reference lot, raw records, each preprocessing step, dataset version, analysis version, result. The chain is the concept; one `source` and one `method` cannot carry it. | appears to pressure (Q19) |
| `corrections-never-overwrite`: erratum, expression of concern, retraction and dataset versioning are all new records naming the old (fables 4, 6, 10), and fable 10's silent overwrite is the precedent's forbidden move observed in the wild. | appears to support |
| The author-only half of that precedent ("only the author corrects; others make claims"): a journal retracts without the authors' consent; a curator corrects a contributor's dataset; a supplier recalls a lot that changes other people's results. None is the author and none is a claim in the precedent's sense. | appears to contradict the author-only half |
| `authority-class-and-strength-order`: a *result* is DERIVED in the core's sense (reproducible from inputs by a stated procedure) and fable 2 confirms that reproducibility establishes nothing about the world. A *conclusion* is none of the six classes: not derived, not a forecast, not a simulation, not an external observation, not an AI interpretation, and not an established fact. The core's "no seventh class" was concluded in operations. | appears to pressure (Q9, Q15) |
| R1 ("a derivation is never more authoritative than its weakest input"): a replication programme or a meta-analysis produces a finding more supported than any single result. R1 is already recorded as a policy rather than a law; this pack is a domain where the policy is not how support is formed. Fable 3 also shows the reverse failure: correlated inputs make the aggregate *weaker* than the count suggests, which R1 cannot see either. | appears to pressure |
| `evidence-is-a-relation`: results support or contradict claims, the relation shape holds. The assurance pack's stance "one contradiction makes DISPUTED" is contradicted: a single failed replication (fable 5) does not by itself dispute a finding; the discipline weighs and reads intervals. The precedent already marks the stance as one pack's. | supports the relation; contradicts the stance |
| `claim-vs-record-of-assertion`: the manuscript's hypothesis sentence (fable 1) and the press release's claim (fable 2) are assertions with records; the result is a different thing. | appears to support |
| `reference-resolution-and-causation` ("correlation is not causation; CAUSED_BY only by a demonstrating method"): fable 5's news claim and the pack's result-versus-conclusion split are the same discipline from a second domain. The pack adds that even a demonstrating method (a controlled experiment) yields a supported claim, not a CAUSED_BY fact. | appears to support; pressures the fact-shaped link |
| `received-assessment-before-produced` (confidence as `{ value, of }`) and Q20: uncertainty in this pack is a property of a result and is not a confidence in anything; fable 9 propagates it through arithmetic. The word "confidence interval" appears in the discipline and is not the precedent's confidence. | superficially similar but semantically different |
| `subject-reference` and Q14 (several canonical identities): a paper has a DOI and a PubMed identifier and a preprint identifier; a dataset version is a distinct subject from the dataset (fable 10), which the fixed triple cannot say without a versioning convention the core does not have. | appears to pressure |
| `decision-judged-at-the-time`: the 2026 team that analysed dataset v1.0 (fable 4) and the citing papers of fable 6 acted on what was then the record; the pack keeps their work as work done on that record. | appears to support |
| `kinds-of-absence` and Q8 ("whether a science domain's unmeasured is MISSING at all"): fable 7 has readings that were *removed by a rule*, which is neither missing nor unavailable nor purged nor not yet received. The precedent's own open question anticipated this domain. | appears to pressure |
| Q12 (first person): the scientific record has no first person. A result belongs to a chain, a claim to authors, a finding to a community; nothing is "ours" or "theirs". The precedents that say "ours" are unsayable here rather than false, which is what the negative space predicted for such a domain. | appears to pressure |
| Q16 (conferred standing): a journal's power to retract and a curator's power to version another's dataset are conferred by role. Not the pack's central concern, and a near-witness only. | no evidence yet beyond a near-witness |
| `several-facts-not-one-status`: "reproduced", "replicated", "significant", "retracted" are four facts from four acts; a single "status: confirmed" on a finding is the collapse fables 2 and 6 refuse. | appears to support |
| `amount-says-what-it-is-an-amount-of` (a value carries its unit): fable 9's density with propagated uncertainty is a value that must carry unit and uncertainty together. | appears to support; extends |

## H. Extraction risks

Written from the standpoint of somebody worried that a future extractor will over-generalise from this pack.

- **Intellectual lineage.** The pack speaks the reproducible-research and research-integrity idiom of roughly 2012 to 2020 (preregistration, replication crisis, retraction as literature correction). That idiom is strongest in psychology, biomedicine and computational science and weaker or absent elsewhere. Principle 1 (a hypothesis is a prior commitment) is a norm of that movement, not a description of how most science has been done; an extractor could read it as a semantic law.
- **Designed fables.** Every fable was written by someone who already believed the distinction it forces. The second lab in fable 3 buys the same calibrant because the author needed it to. Naturally occurring evidence (real retraction notices, real replication registries, real dataset changelogs) is abundant in this discipline and would be stronger.
- **Quantitative, frequentist, laboratory bias.** Results are intervals and test statistics; data come from protocols that can be repeated; uncertainty is numeric. Observational and historical sciences, qualitative research, theory and simulation are unrepresented, and in some of them "replication" has no meaning. An extractor should not infer that every empirical claim has a replication semantics.
- **Terminology is contested in the discipline itself.** "Reproducibility" and "replicability" were used with opposite meanings by different communities until recently (see the provenance section). The pack adopts one convention. A corpus extracted from it would inherit that convention as if it were settled.
- **No first person could be read as universal.** The pack's record is communal. That is a feature of this domain and not evidence that first-person models are wrong elsewhere.
- **Hidden technology assumptions.** Versioned datasets, code, repositories with changelogs, digital identifiers. A field notebook from 1950 has none, and the pack's provenance chain presupposes the tooling.
- **Missing institutions.** Journals, funders, ethics boards, institutions and regulators appear barely or not at all. Who may retract, who may correct a dataset and who may declare a finding are all in negative space, and an extractor might read the absence as "authority is not a concept here" rather than "not witnessed".
- **Hindsight.** Fables 4, 6 and 7 are narrated from after the discovery. A natural precedent would show the record as it stood when the 2026 team downloaded v1.0.
- **"Independence as a property of the chain" is the pack's formulation.** It is coherent with metrological traceability and with the meta-analytic concern about correlated studies, but no source states it in that form. It should be treated as an executable interpretation, not a citation.
- **Vocabulary that looks universal because every fable uses it.** "Result", "claim", "finding" and "dataset version" recur in all ten. They are the pack's operational distinctions and would be over-counted as witnessed by a corpus built from these fables alone.

## I. References and provenance

Sources consulted for this draft, what they influenced, and where the pack goes beyond them.

**Sources consulted**

- National Academies of Sciences, Engineering, and Medicine, *Reproducibility and Replicability in Science* (2019): the definitions adopted here (reproducibility: consistent results from the same data, code and conditions; replicability: consistent results from new data on the same question), and the account of terminology divergence including the ACM badging system's earlier, opposite usage and its 2020 alignment. Influenced principle 5, the vocabulary entries for reproduction and replication, and fable 2.
- S. N. Goodman, D. Fanelli, J. P. A. Ioannidis, "What does research reproducibility mean?", *Science Translational Medicine* 8(341), 2016: the observation that the terminology is unsettled and the split into methods, results and inferential reproducibility. Influenced the result-versus-conclusion distinction (principle 4) and fable 5.
- American Statistical Association, *Statement on Statistical Significance and P-Values* (2016): the principles that a p-value does not measure the probability that the hypothesis is true, does not measure effect size, and is not by itself a conclusion. Influenced principle 4, the vocabulary entries for significance and effect size, and fable 5.
- N. L. Kerr, "HARKing: Hypothesizing After the Results are Known", *Personality and Social Psychology Review* 2(3), 1998: the practice and its cost. Influenced principle 1 and fable 1.
- Committee on Publication Ethics, *Retraction Guidelines* (version 2, 2019; a 2025 update exists and was not consulted in detail): retraction's purpose is to correct the literature and not to punish; retracted articles remain accessible and are clearly marked as retracted; corrections and expressions of concern are distinct instruments. Influenced principle 7, the vocabulary entries for correction, expression of concern and retraction, and fable 6. The guideline text itself could not be fetched during this session; the positions are taken from the guideline as summarised in secondary sources and from prior familiarity.
- The reproducible-research tradition in computational science (Claerbout and Karrenbach, 1992; Buckheit and Donoho, 1995) for the idea that a published analysis is the advertisement and the code and data are the scholarship. Consulted from prior familiarity only; influenced fables 9 and 10.
- Popper's falsificationism, from prior familiarity, for the vocabulary entry on falsification and its limitation (a single inconsistent result is not a refutation of a theory).
- JCGM 200:2012 (the International Vocabulary of Metrology) for the notion of a measurement as a value with uncertainty and calibration as a dated state, used lightly in principle 3 and fable 4 and otherwise left to a measurement discipline.

**Terminology on which sources disagree**

- Reproducibility versus replicability: the National Academies and the (post-2020) ACM use them as above; earlier ACM badges, and some computational-science and statistics authors, used them the other way round. The pack adopts the National Academies' convention and flags every use.
- "Replication" alone: direct versus conceptual is a distinction some communities treat as fundamental and others as a matter of degree. Fable 8 exists because of that.
- "Significance": the ASA statement treats the word as a source of misunderstanding; much of the literature still uses it as a verdict.

**Important traditions not represented**

Bayesian inference; qualitative and interpretive research; observational, historical and field sciences that cannot repeat observations; theoretical work; simulation-based science; disciplines where preregistration is unknown or inapplicable; research-integrity procedures (misconduct investigation) as a legal or institutional process.

**Deliberate choices made by this pack**

- Hypotheses carry a recording time and the pack treats that time as part of the hypothesis.
- Results and conclusions are different kinds of proposition; the pack never lets a result be a claim about the world.
- The record is append-only; a dataset correction is a new version.
- Independence is measured on the evidential chain.

**Executable interpretations rather than statements made by a source**

- "Independence is a property of the chain" (principle 6) is the pack's synthesis of metrological traceability and meta-analytic concern about correlated studies; no consulted source states it in that form.
- The classification UNSETTLED for a replication attempt whose status depends on an unstated claim scope (fable 8) is the pack's device.
- Treating a preprocessing pipeline as a shared instrument (fable 7) is the pack's extension of the shared-ancestor idea.
- The requirement that a reproduction state its tolerance (fable 9) is a practice in computational reproducibility and is here made a rule of the pack.
