---
id: gelman-loken-forking-paths-2013
lineage: gelman-loken-forking-paths
title: Andrew Gelman and Eric Loken, "The garden of forking paths: Why multiple comparisons can be a problem, even when there is no 'fishing expedition' or 'p-hacking' and the research hypothesis was posited ahead of time", 14 November 2013
issuer: Andrew Gelman, Department of Statistics, Columbia University, and Eric Loken, Department of Human Development and Family Studies, Penn State University; unpublished, posted by the first author's department
identifier: no DOI and no publisher; the working paper dated 14 November 2013, posted at stat.columbia.edu as `p_hacking.pdf`
edition: dated 14 November 2013 on its own title page; a related article by the same authors was published as "The Statistical Crisis in Science", American Scientist 102(6), 460 to 465, DOI 10.1511/2014.111.460, which was not obtained
status: unknown
status_checked: 2026-09-25
type: literature
type_confidence: clear
obligation_basis:
  - scholarly | in every use; it argues from a formal taxonomy of testing procedures and from three published psychology studies, and nothing follows from declining it
jurisdiction: [international]
text_availability: public
url: http://www.stat.columbia.edu/~gelman/research/unpublished/p_hacking.pdf
packs:
  - statistical-inference | supplied A.8, the analysis-path and family rows and fable 5 | the pack reported its PDF unreadable and used an encyclopaedia summary; the PDF is readable and the pack's reading is confirmed, with one term the pack uses that this source asks people to stop using
topics: [statistical-inference, multiple-comparisons, researcher-degrees-of-freedom, preregistration, analysis-path, selective-reporting, replication, exploratory-research]
applicability:
  - LIKELY RELEVANT | statistical-inference, scientific-publication | the paper is about what a published p-value licenses when the analysis that produced it was chosen after the data were seen, and its worked examples are published papers
  - LIKELY RELEVANT | research-organisation, scientific-publication | its closing recommendation is a protocol for how a research group should organise exploratory and confirmatory work
  - MAY APPLY | statistical-inference, clinical-or-health | the authors say they expect the same problems in medical research and give their reason for using psychology examples instead
  - MAY APPLY | software-development, statistical-inference | the argument is about a rule that is a function of its own inputs, which is a property of an analysis pipeline as much as of a person
  - DOES NOT APPEAR RELEVANT | measurement-activity, calibration-activity | it concerns the space of analyses that could have been run on a data set, not the uncertainty of a measured quantity
  - REQUIRES SPECIALIST DETERMINATION | statistical-inference, scientific-publication | whether a particular published analysis was contingent on its data is what the paper says cannot be settled from the published record, and its own method is to show that plausible alternatives existed
versions:
  - The garden of forking paths, working paper | current | 2013-11-14 | the document read in full, and the document this catalog's register names
  - The Statistical Crisis in Science, American Scientist 102(6) | amending | 2014-11 | a related published article by the same authors under a different title, **not obtained**; the journal answered 503 to every request on the day of research, and the erratum another entry in this catalog cites for it is on the first author's blog, which asks whether the reader is human
supersedes:
superseded_by:
related_sources: [greenland-et-al-2016, wasserstein-schirm-lazar-2019, nasem-reproducibility-2019, morey-et-al-2016]
researched: 2026-09-25
research_depth: full
---

# Gelman and Loken, the garden of forking paths

## Source fact

SOURCE FACT. **What was read.** The working paper dated 14 November 2013, in full, from the first author's
university department page. **It is unpublished and has no publisher**, so the department's copy is the
primary carrier and not a copy of anything sold. The file is named `p_hacking.pdf`, **which preserves the
term the paper was written to retract.**

SOURCE FACT. **The claim, from the abstract.** "Researcher degrees of freedom can lead to a multiple
comparisons problem, **even in settings where researchers perform only a single analysis on their data.**
The problem is there can be a large number of potential comparisons when the details of data analysis are
highly contingent on data, **without the researcher having to perform any conscious procedure of fishing or
examining multiple p-values.**"

SOURCE FACT. **A retraction of their own vocabulary.** "[W]e are starting to feel that the term 'fishing'
was unfortunate, in that it invokes an image of a researcher trying out comparison after comparison ... **We
have no reason to think that researchers regularly do that.** We think the real story is that researchers
can perform a reasonable analysis given their assumptions and their data, **but had the data turned out
differently, they could have done other analyses that were just as reasonable in those circumstances.**"
And: "**We regret the spread of the terms 'fishing' and 'p-hacking' (and even 'researcher degrees of
freedom')**" — first because they imply the researcher consciously tried many analyses, and second "because
it can lead researchers who know they did not try out many different analyses to mistakenly think they are
not so strongly subject to problems of researcher degrees of freedom."

SOURCE FACT. **The taxonomy, section 1.2, which is the paper's formal contribution.** Four testing
procedures:
1. "Simple classical test based on a unique test statistic, T, which when applied to the observed data
   yields T(y)."
2. "Classical test **pre-chosen** from a set of possible tests: thus, T(y; θ), with **preregistered** θ."
3. "**Researcher degrees of freedom without fishing**: computing a single test based on the data, but in an
   environment where a different test would have been performed given different data; thus T(y; θ(y))."
4. "'Fishing': computing T(y; θ_j) for j = 1, ..., J: that is, performing J tests and then reporting the
   best result given the data."

SOURCE FACT. **And the confusion the taxonomy exists to dissolve.** "**Our claim is that researchers are
doing #3, but the confusion is that, when we say this, researchers think we're accusing them of doing #4.
To put it another way, researchers assert that they are not doing #4 and the implication is that they are
doing #2.**"

SOURCE FACT. **Why the degrees of freedom are invisible to the person exercising them.** "**The researcher
degrees of freedom do not feel like degrees of freedom because, conditional on the data, each choice
appears to be deterministic.** But if we average over all possible data that could have occurred, we need to
look at the entire garden of forking paths and recognize how each path can lead to statistical significance
in its own way. **Averaging over all paths is the fundamental principle underlying p-values and statistical
significance**", with an analogy drawn to Feynman's path diagrams.

SOURCE FACT. **The consequence for the number, which is not a discount.** "Once we recognize that analysis
is contingent on data, **the p-value argument disappears** — one can no longer argue that, if nothing were
going on, that something as extreme as what was observed would occur less than 5% of the time."

SOURCE FACT. **What the authors do and do not claim about the studies they criticise.** "**We are not saying
the scientific claims in these papers are necessarily wrong.** ... What we are saying is that **the evidence
in these research papers is not as strong as stated.**" And: "we want to make clear that multiple
comparisons can be a big problem, **without any implication that the researchers in question are cheating or
stupid or trying to manipulate the system.** When we described these sorts of research as 'fishing
expeditions,' **we were making a mistake.**"

SOURCE FACT. **The result of the system, named.** "The result remains, as we have written elsewhere, **a
sort of machine for producing and publicizing random patterns.**"

SOURCE FACT. **Three possible reactions, and what each costs.** **Concession** — the evidence is weaker than
presumed, which is the response the authors hope for. **Insistence** — the same rules would have been used
whatever the data; found implausible for three reasons, the first being "if the data analysis protocol
really were decided ahead of time, why not preregister it?", the second that different exclusion rules and
cycle-day definitions appear in neighbouring studies on the same topic, the third "a gap between the stated
scientific hypotheses and the tested statistical hypotheses", where an overall effect, an effect in one
group only, or an interaction would each have been reportable as support. **Contingency** — "Yes, had the
data gone differently the published analysis would have been different, but that's exactly the point: we
found what we found ... a scientific paper should report what has been found, not merely what has been
expected." The authors say they are **sympathetic** to the third, and then state its price: the p-value
argument disappears.

SOURCE FACT. **A worked demonstration that a stated a-priori rule is not settled by being stated.** Beall
and Tracy defined peak fertility as days 6 to 14 and said this was "the standard practice in our field";
Durante et al., in the same journal in the same year on the same topic, compared days 7 to 14 with days 17
to 25 and excluded the rest. "**What is standard practice appears a bit flexible in practice.**"

SOURCE FACT. **Preregistration recommended by others, and declined by these authors for their own work.**
"For most of our own research projects this strategy hardly seems possible: **in our many applied research
projects, we have learned so much by looking at the data. Our most important hypotheses could never have
been formulated ahead of time.**" And: "we do not want demands of statistical purity to strait-jacket our
science. **The most valuable statistical analyses often arise only after an iterative process involving the
data.**"

SOURCE FACT. **The remedy they do propose.** "**One can follow up an open-ended analysis with
pre-publication replication** ... The idea is to perform two experiments, **the first being exploratory but
still theory-based, and the second being purely confirmatory with its own preregistered protocol.**" Their
worked case is a study whose authors did exactly that, found a large significant relationship, replicated it
with predetermined protocols at over 99 per cent power by their own estimate, "**Nonetheless, the attempted
replication was unsuccessful, with a p-value of .59.**"

SOURCE FACT. **The standing they claim for their own criticised papers' results.** "[W]e view these
papers — despite their statistically significant p-values — **as exploratory**, and when we look at
exploratory results we must be aware of their **uncertainty and fragility**."

## Source summary

Two statisticians argue that the multiple-comparisons problem does not require multiple comparisons to have
been made. It is enough that the single analysis performed was chosen in a way that depended on the data,
because the p-value's meaning is defined over the data sets that did not occur, and over those the choice
would have been different. They give a four-way taxonomy that separates a preregistered choice from a
data-dependent one and both from deliberate fishing, and their claim is that the great majority of
published work is in the third case while everyone argues about the fourth.

The paper is unusual in three ways. It retracts its own authors' earlier vocabulary, saying "fishing" and
"p-hacking" were mistakes because they imply an intent that is not needed and that most researchers
correctly know they lacked. It concedes that the accused studies' claims may be true and confines itself to
saying the evidence is weaker than stated. And it declines the obvious remedy for itself: preregistration is
said to be impossible for the authors' own applied work, because their most important hypotheses could not
have been formulated in advance. What they propose instead is a two-stage protocol — an exploratory study
that may go wherever the data lead, followed by a separate confirmatory study with its protocol fixed
beforehand.

The central sentence is about why the problem is invisible from inside: conditional on the data, each
choice appears deterministic. The person making the choices is not aware of making any.

## Applicability hints

- **Wherever a single analysis, reading or derivation was performed and reported**, the question this source
  raises is not whether others were tried but whether the rule that selected this one was itself a function
  of what was seen.
- **Wherever a procedure is described as having been fixed in advance**, the source's second reason applies:
  if it really was, the record of it should predate the data, and neighbouring work on the same question is
  a cheap check on whether the rule is as standard as claimed.
- **Wherever exploratory work is being reported**, its third reaction applies: the finding may be kept or
  the confidence language may be kept, not both.
- **Not a source about bad faith.** It is written specifically to remove intent from the diagnosis, and a
  reader who takes it as an accusation has taken the reading its authors spent the paper trying to prevent.

## What it asks about

- Would this analysis, reading or derivation have been the same had the inputs been different?
- Is there a record of the rule that predates the data it was applied to?
- Where a choice is described as standard practice, do neighbouring cases make the same choice?
- Is there a gap between the question that was asked and the quantity that was computed, wide enough that
  several different results would all have counted as an answer?
- Is a result being reported with the language of confirmation when the work that produced it was
  exploratory?
- Has anything been done to establish the result other than the analysis that produced it?

## Semantic reading

Our reading of this source for modelling purposes. The source does not say these things.

**A record of case 2 and a record of case 3 are identical, and this repository records neither.** The
paper's T(y; θ) with preregistered θ and its T(y; θ(y)) produce the same artefact: one analysis, one result,
one description of the method. **What separates them is a counterfactual about a data set that did not
occur.** Everything this repository keeps about a derivation — provenance as source, method and capture
time; `restsOn`; the digest of what can change a reading; the rule, version and explanation a derived value
names — describes **what happened**. None of it describes **what would have happened with different
inputs.** A derivation whose rule was chosen after its inputs were seen licenses less than one whose rule
was fixed, and nothing in the record distinguishes them.

**"The researcher degrees of freedom do not feel like degrees of freedom because, conditional on the data,
each choice appears to be deterministic."** This is the sentence that applies hardest to a corpus built by
agents reading sources. Every choice made while writing a catalog entry — which clause to quote, which
applicability verdict to give, which collision section to file a term under, which six of a hundred possible
assurance questions to write — **appears, conditional on the source, to be the only reasonable choice.** The
assurance experiment already found agents selecting a stance to control a standing, which is case 4 with
intent. **This source says the problem is present without any of that**, and it is the stronger claim: the
same sources read by a different agent on a different day would produce a different corpus, each version
looking inevitable from inside.

**This wave is a case-3 analysis and should say so.** No protocol for what an entry contains was fixed
before the sources were read; the eleven sections were, but not which terms collide, which packs get
corrected, or which of a source's claims becomes a finding. **That is not a defect to be confessed and left
alone** — the paper's own position is that open-ended analysis is where the value is — but it fixes what the
output may claim. **An entry here is a reading, and the entries say so in their own words**; the corpus is
right to have written "our reading of this source for modelling purposes, the source does not say these
things" at the head of every one.

**The remedy this source proposes is the one this repository already built.** Pre-publication replication —
an exploratory pass followed by a separate confirmatory pass with its protocol fixed beforehand — is the
shape of `docs/assurance-experiment-01-2026-09-20.md`, of the two blind derivations recorded there, and of
the blind review in `docs/normative-sources-stage-2-blind-review-2026-09-25.md` by a session with no part in
the build. **The repository reached the remedy from software practice and this source reaches it from
psychology.** What the repository has not done is apply it to the catalog: no entry here has ever been
derived twice.

**Four works, fifteen authors, one gap.** Lehmann calls it the frame of reference; Morey and colleagues call
it the reference class and demonstrate relevant subsets; Greenland and colleagues make the selection of
results a member of the statistical model; this one calls it the garden of forking paths and says that
averaging over the paths is what the number means. **The space of analyses that did not happen determines
what the one that did happen is worth, and it is recorded nowhere.** That is the strongest convergence this
catalog holds on any question, and it now has a name from each of four independent directions.

**A qualifier computed under a failed assumption is void, not discounted.** "Once we recognize that analysis
is contingent on data, **the p-value argument disappears**." `src/normative` contests a term when a leaf is
contradicted and returns a reading that names what it closed; it has no state for **the reading is void
because the rule that produced it was selected after the facts were seen.** The distinction matters because
a discounted value still participates in comparisons and a void one must not.

**A source that retracts its own coinage, and gives the second reason.** The first reason for regretting
"p-hacking" is the obvious one, that it imputes intent. **The second is the one worth keeping**: a name that
describes the worst case lets everyone who is not the worst case conclude the problem is not theirs.
`catalog/collisions.md` records what terms mean to different institutions. **It has no way to record that a
term's effect on its readers is the problem with it** — which is the same finding Morey and colleagues make
about "confidence", from the other end.

**"Standard practice in our field" is not a preregistration.** Two papers in the same journal in the same
year on the same question drew the boundary in two different places, each calling its own choice standard.
For this corpus the transposition is immediate: **a reading that cites a convention rather than a written
rule has cited something that varies**, and the cheap check is what the neighbouring cases actually did.

## Assurance questions

Questions this source makes it reasonable to ask of a system or an organisation. Ours, not its.

- For a rule, threshold or selection criterion in force, is there a record of it that predates the data it
  is applied to, or only a statement that it was always the rule?
- Would the same pipeline, given different inputs, have taken a different route to a different output, and
  does anything record the routes not taken?
- Where an analysis is described as following standard practice, has anyone checked what comparable cases
  actually do?
- Is exploratory work distinguishable in the record from confirmatory work, and does the reporting language
  differ between them?
- Where a result was obtained once, has anything been done to establish it other than the process that
  produced it?
- Is there a gap between the question the organisation asked and the quantity it measured, wide enough that
  several different outcomes would all have been reported as an answer?
- When an assumption behind a reported number turns out not to hold, is the number withdrawn or merely
  qualified?

## Specialist questions

Questions that need a statistician, not a model.

- Whether a particular published analysis was contingent on its data, which the paper says cannot be
  settled from the published record.
- How to model the space of analyses that could have been performed, which the paper describes and does not
  formalise beyond the notation.
- Whether a hierarchical model conditional on all the comparisons, which the paper says an appropriate
  Bayesian analysis would require, is feasible for a given study.
- What prior is defensible where a new effect is being claimed against a history of unsuccessful attempts.
- Whether preregistration is possible for a given research programme, which the authors say it is not for
  theirs.

## Terminology

- **Garden of forking paths.** The space of analyses that would have been performed had the data come out
  differently. The title's image is taken from Borges, quoted at the head of the paper, and the paper's own
  analogy for averaging over the paths is Feynman's path diagrams.
- **Researcher degrees of freedom.** The choices available in processing and analysing data. The authors
  regret the term's spread, because it suggests a freedom the researcher experienced as a choice, and their
  point is that "conditional on the data, each choice appears to be deterministic".
- **Fishing**, and **p-hacking**. Terms the authors coined or used and now retract, defined here as case 4:
  performing many tests and reporting the best. Regretted because they impute intent and because their
  absence is taken as absolution.
- **Multiple comparisons.** Redefined so that it does not require comparisons to have been made. The
  multiplicity is in the potential analyses, not in the performed ones.
- **Preregistration.** Fixing the whole data-collection and analysis protocol in advance. What separates
  case 2 from case 3, recommended by others, declined by the authors for their own work.
- **Pre-publication replication.** Their alternative: an exploratory study followed by a separate
  confirmatory study with a preregistered protocol, before publishing either.
- **Exploratory.** The standing the authors assign to the **findings** they criticise — not wrong, but to be
  read with awareness of "their uncertainty and fragility". A finding so classified is kept; what is
  withdrawn is the confidence language around it.
- **Evidence.** Used without definition and always as a quantity that admits of degree and can be
  overstated: "the **evidence** in these research papers is not as strong as stated", and "it is difficult to
  take p = 0.01 as **evidence** for much of anything" absent preregistration or its equivalent. Its strength
  here is fixed not by the data in hand but by the analyses that would have been run on data that did not
  arrive.
- **Contingent on data.** The property that makes a single analysis a multiple-comparisons problem. The
  paper's operative predicate, and the one thing a published record cannot show.

## Pack relationships

The `statistical-inference` pack records that its PDF of this paper was unreadable and that it used an
encyclopaedia summary, and that the source influenced A.8, the analysis-path and family rows and fable 5.
**The PDF is readable at the first author's department and the pack's reading is confirmed**: the paper is
about the space of analyses that could have been run, and about a family of comparisons defined by
potential rather than by performance.

**One thing the pack should change if it is ever revised.** Its own extraction-risk and vocabulary sections
use "p-hacking" as a term of art. **This source, which the pack cites for the concept, spends a paragraph
asking people to stop using that term**, and gives a reason the pack would accept: it imputes intent, and
its absence is read as absolution. The pack's fable 5 is about what a procedure includes; the source's point
is that the procedure includes choices the analyst did not know they were making.

**One thing the pack has no row for.** The pack's analysis-path row records the path that was taken. This
source's object is **the paths that were not taken**, which is not the same thing and is what the p-value's
meaning is defined over. That is the same absence item 107 records as the frame of reference and item 104 as
the reference class; three of the pack's own cited sources now name it, and the pack names none of them.

## Provenance

- Retrieved 2026-09-25 from `http://www.stat.columbia.edu/~gelman/research/unpublished/p_hacking.pdf`
  (200, application/pdf, about 220 KB) and extracted to text locally. **The paper is unpublished**; this is
  the authors' own department's copy and there is no publisher's carrier to prefer over it.
- **Read in full**: the abstract, sections 1 to 4 with the four-way taxonomy, the three worked examples, the
  discussion, the three possible reactions, the section on preregistration and pre-publication replication,
  the footnotes and the acknowledgments. The reference list was read; none of the references was followed.
- **The related published article was not obtained.** "The Statistical Crisis in Science", American
  Scientist 102(6), 460 to 465, DOI 10.1511/2014.111.460: the journal answered **503 to every request on the
  day of research**, both directly and through the registration agency's redirect. That is a service
  failure, not a policy, and it may succeed later.
- **The erratum is not attached to the document it corrects, and its cited address has moved.** Greenland et
  al., held in this catalog, cite that article with "Erratum at http://andrewgelman.com/2014/10/14/didnt-say-part-2/".
  That address now redirects to a different host, and the redirected page answers with a check asking
  whether the reader is human, which this catalog does not pass. **So the correction lives on a weblog, at
  an address that has changed, behind a check** — and a reader of the journal article has no route from the
  article to it at all.
- **The relationship between the two documents was not established**, which is why the status field says
  unknown. The working paper is the document this catalog's register names and is held in full; whether the
  2014 article restates it, shortens it or changes it is not known here, and **no verdict in this entry
  rests on which**.
- The file name at the department page is `p_hacking.pdf`, retaining the term the paper asks readers to
  abandon. Recorded because it is the kind of detail that makes a citation look like a different document.

## Known gaps

- **"The Statistical Crisis in Science", American Scientist 102(6), 2014**, and therefore whether it
  supersedes, restates or revises this working paper. **Obtaining it would settle the status field**, and it
  is the one thing that would.
- The erratum, and so what in the published version was wrong.
- Whether the working paper was revised after 14 November 2013 and whether the department page has since
  carried a later dated version.
- The three psychology studies criticised here, and their authors' published replies beyond the passage
  quoted in the paper.
- Whether any of the criticised results has since been subjected to the pre-publication replication the
  paper recommends.
- The reprint in The Best Writing on Mathematics 2015, which the registration agency records and which was
  not sought.
