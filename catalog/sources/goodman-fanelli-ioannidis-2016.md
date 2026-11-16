---
id: goodman-fanelli-ioannidis-2016
lineage: goodman-fanelli-ioannidis-reproducibility
title: What does research reproducibility mean?, 2016
issuer: Steven N. Goodman, Daniele Fanelli and John P. A. Ioannidis
identifier: DOI 10.1126/scitranslmed.aaf5027; PMID 27252173
edition: Science Translational Medicine, volume 8, issue 341, article 341ps12, 1 June 2016
status: current
status_checked: 2026-09-13
type: literature
type_confidence: clear
obligation_basis:
  - scholarly | in every use; it is a Perspective article and carries the authority of argument only
jurisdiction: [international, non-european]
text_availability: paywalled
url: https://doi.org/10.1126/scitranslmed.aaf5027
packs:
  - scientific-evidence-reproducibility | supplied the observation that the terminology is unsettled and the split into methods, results and inferential reproducibility; influenced the result against conclusion distinction in principle 4 and fable 5 | fetch status not stated by the pack
topics: [scientific-publication, reproducibility, replicability, research-integrity, statistical-inference]
applicability:
  - LIKELY RELEVANT | scientific-publication, research-organisation | the abstract states that the language and conceptual framework of research reproducibility are nonstandard and unsettled across the sciences, which is a claim about any field that uses the word
  - MAY APPLY | statistical-inference | the inferential category the article proposes is about whether two analysts draw the same conclusion from the same evidence, which is a question about inference rather than about computation
  - MAY APPLY | clinical-or-health | the article appeared in a translational medicine journal and its authors work in clinical and meta-research, so its examples are drawn from that setting
  - DOES NOT APPEAR RELEVANT | certification-sought, quality-management | the article is a Perspective and prescribes nothing that could be assessed. A journal or funder adopting its three-way split as policy would change this
  - REQUIRES SPECIALIST DETERMINATION | scientific-publication | which of the three senses a given field's use of reproducible carries is a question for someone who knows that field's literature, and the article's own point is that the answer varies
versions:
  - Science Translational Medicine 8(341), 341ps12 | current | 2016-06-01 | Perspective article
supersedes:
superseded_by:
related_sources: [nasem-reproducibility-2019, asa-statement-p-values-2016, greenland-et-al-2016]
researched: 2026-09-13
research_depth: partial
---

# What does research reproducibility mean?, 2016

## Source fact

SOURCE FACT. The article is by Steven N. Goodman, Daniele Fanelli and John P. A. Ioannidis, titled What
does research reproducibility mean?, published in Science Translational Medicine, volume 8, issue 341,
article number 341ps12, 2016. DOI 10.1126/scitranslmed.aaf5027, PMID 27252173, published by the American
Association for the Advancement of Science. These facts were taken from the Crossref registry record and
confirmed against the Europe PMC record.

SOURCE FACT. The article is a Perspective, which is why the page reference is an article number in the ps
series rather than a page range. It is not a research report and not a consensus document.

SOURCE FACT. The published text is behind the publisher's paywall. Both the publisher's page and the
publisher-hosted PDF refused retrieval in this session, and neither Europe PMC nor Semantic Scholar carries
the full text. The abstract is public and was read verbatim.

SOURCE FACT. The abstract states that the language and conceptual framework of research reproducibility are
nonstandard and unsettled across the sciences, and that the article reviews explicit and implicit
definitions of reproducibility and related terminology and discusses how to avoid misunderstanding when
these terms stand in for truth.

## Source summary

SOURCE SUMMARY. The article's contribution is a three-way split of a word that was being used for three
different things. Methods reproducibility is the ability to rerun the procedures, experimental and
computational, with the same data and tools, and get the same result. Results reproducibility is a
corroborating result from a new study that followed the same methods, which is what much of the literature
calls replication. Inferential reproducibility is reaching a knowledge claim of similar strength from a
replication or from a reanalysis, which can fail even when the first two succeed.

SOURCE SUMMARY. The third category is the one that does work the other two cannot. Two analysts can agree
on the computation, agree on the corroborating experiment, and still disagree about what has been shown.
The article's framing is that this is a normal feature of inference and not a defect in either analyst.

SOURCE SUMMARY. The article's other move is descriptive rather than prescriptive. It surveys how the word
is used and warns against treating any of the three as a proxy for truth. It does not stipulate a
convention and does not ask anyone to adopt one, which is what separates it from the National Academies
report three years later.

SOURCE SUMMARY. The summary above rests on the abstract, which was read at first hand, and on the three
category definitions, which were read only through secondary quotation. This is stated again in
`## Provenance`.

## Applicability hints

APPLICABILITY HINT. The article's own trigger is the use of the word reproducibility in a claim. Its
abstract asserts the instability across the sciences, so a project in any field that records whether a
result was reproduced is inside the problem the article describes, whether or not it has noticed.

APPLICABILITY HINT. The inferential category is the one a reader will not find in the computational
literature. It requires knowing what conclusion was drawn, by whom, from which evidence, which is knowledge
about people and claims rather than about data and code. A model that records only whether numbers matched
cannot represent an inferential failure.

APPLICABILITY HINT. Which sense a particular community means is a fact about that community's literature.
The article's whole point is that the word does not settle it, so a reader has to establish the local usage
before comparing two claims that both say reproducible.

## What it asks about

- **Obligation families.** None. The article argues for clarity in usage and prescribes nothing.
- **Distinctions it insists on.** Methods against results against inferential reproducibility. Rerunning a
  computation against running a new study. Agreement on a number against agreement on a conclusion. Any of
  the three against truth, which the abstract names as the misunderstanding to avoid.
- **Actors and responsibilities.** Authors and analysts, whose claims and whose reanalyses are the subject.
  The article addresses a scientific readership rather than an institution.
- **Decisions it expects.** Which sense of the word is meant in a given claim; whether a disagreement
  between two studies is about computation, about corroboration or about interpretation.
- **Evidence and records.** Implied rather than required: methods reproducibility presupposes that the
  data and tools still exist, and inferential reproducibility presupposes that the original conclusion is
  recorded well enough to be compared with a second one.
- **Lifecycle and time.** Not addressed directly. The three categories are ordered by how far each is from
  the original act of computation.
- **Review, correction and reassessment.** Reanalysis is named as one of the routes to inferential
  reproducibility, which makes reanalysis a first-class activity rather than an audit of the original.
- **External dependencies.** The article depends on the literature it surveys and engages with the
  statistical literature on evidence and inference, including work by one of its own authors.
- **Assurance implications.** None. There is nothing to check compliance with.

## Semantic reading

SEMANTIC READING. The useful thing this article gives a model is that reproducibility is not one relation.
Our reading is that it names three relations with different arities and different objects: one between a
result and its own derivation, one between two studies, and one between two conclusions. Collapsing them
into a boolean on a result destroys all three.

SEMANTIC READING. Inferential reproducibility makes a conclusion into an object that can be compared. That
is the distinction that most bears on a semantic model, because it means a claim is not the same thing as
the evidence for it, and two agents can share evidence and hold different claims without either being in
error. The scientific-evidence-reproducibility pack's result against conclusion distinction in its
principle 4 is this idea adopted.

SEMANTIC READING. The article is a warning about vocabulary drift rather than a fix for it. Where the
National Academies report tells a model which convention to use, this article tells it that the convention
has to be recorded alongside the value. Those are different requirements and a model can meet the first
without meeting the second.

SEMANTIC READING. The paper's refusal to make any of the three a proxy for truth is worth carrying. A
reproduced result is not thereby correct and a non-reproduced result is not thereby wrong. A model that
derives a confidence score from a reproduction count has taken a position this article argues against.

## Assurance questions

ASSURANCE QUESTION. When your records say a result was reproduced, which of the three senses is meant, and
is the sense recorded or inferred by the reader?

ASSURANCE QUESTION. Can your model represent two analysts reaching different conclusions from the same
data and the same computation, without treating one of them as an error?

ASSURANCE QUESTION. Does anything downstream treat a reproduction as evidence that a claim is true, and who
decided that it could?

## Specialist questions

SPECIALIST QUESTION. For a statistician or a methodologist in the relevant field: does the disagreement
between these two studies sit at the computation, at the experiment or at the interpretation? The article
gives the three categories and no test for assigning a case to one of them.

SPECIALIST QUESTION. For a subject specialist in the field whose literature is being read: which sense does
this field's use of reproducible carry, and has it changed? The article's core claim is that this varies,
which makes it a question for someone inside the field.

## Terminology

- **Reproducibility.** Split three ways. Methods reproducibility is rerunning the procedures with the same
  data and tools to obtain the same result. Results reproducibility is a corroborating result from a new
  study using the same methods. Inferential reproducibility is a knowledge claim of similar strength from a
  replication or a reanalysis. Note that results reproducibility here covers what the National Academies
  report, three years later, calls replicability. This entry does not reconcile them.
- **Replication.** Used as one of the two routes to inferential reproducibility, alongside reanalysis, and
  not fixed as a separate term with its own definition.
- **Evidence.** Treated as what a knowledge claim is made from, with the strength of the claim as the thing
  compared between the original and the reanalysis.
- **Confidence.** Not a formal term. Appears as the strength of a knowledge claim rather than as a property
  of an interval or a procedure.
- **Truth.** Named in the abstract as the thing these terms are wrongly used as a surrogate for.

## Pack relationships

The scientific-evidence-reproducibility pack is the only pack that cites the article, and it cites it for
two things: the observation that the terminology is unsettled, and the split into methods, results and
inferential reproducibility. Those fed the pack's result against conclusion distinction in principle 4 and
its fable 5.

Why this source rather than a neighbour: the pack took its definitions from the National Academies report
and took this article for something the report does not supply. The report stipulates two terms; this
article describes three senses and refuses to settle them. The pack needed both a convention to follow and
a record that the convention is contested, and it used a different source for each. That is a deliberate
pairing and it is visible in the pack's own text.

The pack did not state whether it fetched the article. Given that the full text is paywalled and was refused
from three directions in this session, a reading made from the abstract and from secondary quotation is the
likeliest case, and this entry is in the same position.

The library analysis places scientific-evidence-reproducibility in lineage family F2 with
measurement-metrology and statistical-inference. Neither of the other two cites this article, so nothing
here is double counted. But a reader who sees the result against conclusion distinction echoed in the
statistical-inference pack's own vocabulary should remember that the analysis counts that family once, and
that the echo is one author's design rather than two independent readings of this source.

## Provenance

Fetched in this session:

- https://api.crossref.org/works/10.1126/scitranslmed.aaf5027, the DOI registration agency's record, for
  the authors, title, journal, volume, issue, article number, year, publisher and ISSNs.
- https://www.ebi.ac.uk/europepmc/webservices/rest/search, the Europe PMC record for this DOI, for the PMID,
  the page reference 341ps12 and the abstract, which was read verbatim.
- https://api.semanticscholar.org/graph/v1/paper/DOI:10.1126/scitranslmed.aaf5027, which confirmed the
  identifiers and reported that no open access full text is indexed.

Read only as a secondary summary:

- A web search result carrying quoted definitions of methods reproducibility, results reproducibility and
  inferential reproducibility attributed to this article. The three category definitions in
  `## Source summary` and `## Terminology` rest on that quotation and not on the article. Their source is a
  search engine's synthesis of third-party pages, which is the weakest kind of authority this catalog
  admits, and it is labelled here for that reason.

Attempted and refused:

- https://www.science.org/doi/10.1126/scitranslmed.aaf5027 returned HTTP 403.
- https://stm.sciencemag.org/content/scitransmed/8/341/341ps12.full.pdf returned HTTP 403.
- https://pubmed.ncbi.nlm.nih.gov/27252173/ returned a cookie notice with no content.

Prior familiarity, unverified: none relied on.

The article text was not read. Only the abstract was read at first hand. Nothing in this entry is quoted
from the article body, and the three category definitions are paraphrased from a secondary quotation rather
than reproduced.

## Known gaps

The article's own wording of the three definitions was not read. The published Perspective would settle it,
and a library subscription or an interlibrary copy is what it would take. Until then, any use of the three
categories from this entry should carry the same secondary label.

The article's examples, its survey of existing definitions and its argument about why the terms stand in for
truth were not read at all. The abstract names all three and this entry can say nothing about their content.

Whether the article proposes any ordering or dependency among the three categories is unknown. That matters
for a model, because an inferential failure on top of a methods success is a different object from an
inferential failure that follows a methods failure.
