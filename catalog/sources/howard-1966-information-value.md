---
id: howard-1966-information-value
lineage: howard-information-value-theory
title: Ronald A. Howard, Information Value Theory, IEEE Transactions on Systems Science and Cybernetics, 1966
issuer: Ronald A. Howard; Institute of Electrical and Electronics Engineers
identifier: DOI 10.1109/TSSC.1966.300074
edition: volume 2, issue 1, pages 22 to 26, 1966
status: current
status_checked: 2026-09-13
type: historical-intellectual-source
type_confidence: clear
obligation_basis:
  - historical | the value-of-information literature dates itself to this paper and cites it for lineage
  - scholarly | it derives a quantity from stated assumptions, and nothing follows from declining to accept them
jurisdiction: [international]
text_availability: paywalled
url: https://doi.org/10.1109/TSSC.1966.300074
packs:
  - decision-analysis-choice | supplied the value-of-clairvoyance and value-of-information rows and the standpoint that information has worth only relative to a decision (A.6), and stands behind fables 1, 4 and 9 | prior familiarity, confirmed in-session only through secondary pages
topics: [value-of-information, value-of-clairvoyance, decision-under-uncertainty, subjective-probability, experimental-design]
applicability:
  - MAY APPLY | intellectual-lineage-only, statistical-inference | the paper's subject is the worth of an experiment to a person facing a specific choice, so any system that decides whether to gather more evidence before committing is working in its frame
  - MAY APPLY | project-delivery, procurement | the paper's quantity is bounded by a deadline and an alternative set, which are the objects a project or a tender already has
  - DOES NOT APPEAR RELEVANT | scientific-publication | the paper measures worth to a decision, not scientific worth, and explicitly separates them; a study commissioned to support a particular commitment rather than to publish would change this
  - REQUIRES SPECIALIST DETERMINATION | statistical-inference | whether a given evidence-gathering programme can be valued at all depends on whether its possible results can be enumerated with probabilities, which is a modelling judgement and not a property of the data
versions:
  - IEEE Transactions on Systems Science and Cybernetics, volume 2, issue 1, pages 22 to 26 | current | 1966 | the paper as published; no revision or erratum was found
supersedes:
superseded_by:
related_sources: [howard-1968-foundations, savage-1954, external:keeney-raiffa-1976, external:spetzler-decision-quality-2016]
researched: 2026-09-13
research_depth: partial
---

# Ronald A. Howard, Information Value Theory, IEEE Transactions on Systems Science and Cybernetics, 1966

## Source fact

SOURCE FACT. Author Ronald Howard; title "Information Value Theory"; published in IEEE Transactions on
Systems Science and Cybernetics, volume 2, issue 1, pages 22 to 26, 1966; publisher the Institute of
Electrical and Electronics Engineers; DOI 10.1109/TSSC.1966.300074. Established from the Crossref record
for that DOI.

SOURCE FACT. The paper is indexed in DBLP as `journals/tssc/Howard66` and in Semantic Scholar under
Corpus ID 206799032. Semantic Scholar reports the abstract as elided by the publisher, so no abstract was
obtained from a scholarly index.

SOURCE FACT. No revision, correction or erratum was found. `status: current` is used here in the only
sense the catalog vocabulary allows for a journal article: it stands as published and nothing retracts it.

SOURCE FACT. The type is `historical-intellectual-source`. The paper is the first statement of a quantity
that later practice names after this tradition, and the pack that cites it cites it for the standpoint
rather than for a formula it applies.

SOURCE FACT. The paper is behind the IEEE paywall. A direct fetch of IEEE Xplore returned no content. The
text of the paper was not read in this session.

## Source summary

SOURCE SUMMARY. Paraphrase built from secondary material, not from the paper.

The paper carries the idea of the worth of information out of Shannon's communication setting and into
decision. The complaint it starts from is that a measure of information which depends only on the
probabilistic structure of a communication process says nothing about what the information is worth to
somebody who has to act. Worth, in this paper, is a quantity defined against a specific decision.

SOURCE SUMMARY. A prior probability distribution encodes what the decision-maker already believes about
the uncertain quantity. The expected value of clairvoyance, the gain from learning the quantity's true
value before committing, is then computed and serves as an upper bound on what any experimental programme
about that quantity could be worth. This description follows the paper's abstract as reproduced in search
result summaries; the abstract itself could not be retrieved from the publisher.

SOURCE SUMMARY. Two consequences are the ones the citing pack carries forward: information whose every
possible result leads to the same choice is worth nothing, and no evidence about a quantity can be worth
more than certainty about that quantity. Both are recorded here as the pack's reading and as this entry's
paraphrase, not as sentences read in the paper.

## Applicability hints

APPLICABILITY HINT. The trigger is a decision with a deadline and an alternative set, not an information
system. A project that is deciding whether to commission a test, a survey, an inspection, a pilot or a
second opinion is inside this paper's frame. A project that is deciding what to store is not.

APPLICABILITY HINT. A reader has to know something a software model cannot know: when the commitment is
actually forced. The paper's quantity collapses to zero when a result cannot arrive before the decision
has to be taken, and whether it can arrive is a fact about a laboratory's queue, a supplier's schedule or
a statutory deadline, none of which is in the model.

APPLICABILITY HINT. Nothing here says the paper applies to anyone. It imposes nothing and no body assesses
anything against it.

## What it asks about

- **Obligation families** the source does not address obligation. Nobody is required to do anything.
- **Distinctions it insists on** the worth of information to a decision and the informativeness of a
  message are different quantities; clairvoyance about a quantity and an imperfect experiment about the
  same quantity are different objects, and the first bounds the second; a quantity's scientific interest
  and its decision worth are separate.
- **Actors and responsibilities** the decision-maker whose prior distribution and whose decision fix the
  quantity. There is no institution and nothing is anybody's duty.
- **Decisions it expects** two, and their order matters: whether to gather more information before
  committing, and then what to commit to. The first is the paper's subject.
- **Evidence and records** the source does not address records. It treats evidence as something that
  arrives and changes a distribution, not as something that has to be kept or produced later.
- **Lifecycle and time** one temporal object, the moment at which commitment is forced. Everything the
  paper values is valued relative to whether a result can arrive before it.
- **Review, correction and reassessment** not addressed.
- **External dependencies** Shannon's information theory as the thing being departed from, and a
  subjective-probability foundation of the kind Savage 1954 supplies.
- **Assurance implications** the source does not address assurance.

## Semantic reading

SEMANTIC READING. Ours, not the paper's.

This source makes the worth of a piece of evidence a relation rather than a property. In a model, that is
the difference between an attribute on a document and an edge between a document and a decision. A system
that records "this report is important" has stored something this tradition would say is not well formed:
important to which decision, held open until when, against which alternative set.

SEMANTIC READING. It also gives absence a shape the repository's existing `kinds-of-absence` position does
not have. A report that is NOT_YET_RECEIVED from a named laboratory and a report that cannot arrive before
the deadline are, on this source's account, completely different situations: the first still has value and
the second has none. The difference is not in the absence but in a date comparison, which means the model
has to hold the expected arrival of information as a first-class thing. The citing pack found the same gap
against the repository's time model and recorded it as pressure.

SEMANTIC READING. A caution on our side. The quantity this paper defines is computed, and the repository's
`projection-explains-itself` position says a projector never interprets. A value of information is an
arithmetic consequence of an owned prior, an owned deadline and an authored alternative set, so it is
derivable, but only once all three are recorded with their owners. Storing it as a bare number would put
an unattributed judgement where a derivation should be.

## Assurance questions

ASSURANCE QUESTION. For each study, test or review your project commissions, which specific decision was
it meant to inform, and was that decision recorded before the study was commissioned?

ASSURANCE QUESTION. For each of those, can the result arrive before the commitment is forced, and where is
the date that settles it?

ASSURANCE QUESTION. Is there any information your project gathers whose every possible result would lead to
the same course of action, and what justifies gathering it?

ASSURANCE QUESTION. When a report arrives after a decision was taken, does your system record it as
evidence about the decision's quality or as evidence that arrived too late to bear on it?

## Specialist questions

SPECIALIST QUESTION. For a statistician: can the possible results of the evidence-gathering this project
plans be enumerated with probabilities the decision-maker would own, and if they cannot, what does that
say about valuing the study at all? This is theirs because the enumeration is a modelling act requiring
judgement about the experiment, not a lookup.

SPECIALIST QUESTION. For a decision analyst: for this project's decision, what is the value of clairvoyance
on the quantity in dispute, and does it exceed the cost of the study being proposed? This is theirs because
the computation needs an elicited prior and an elicited value scale, both of which come from people.

## Terminology

- **information**: in this source, something whose worth is defined only against a named decision, an
  alternative set and a deadline. Not the Shannon sense of a reduction in entropy, which the paper takes as
  the thing it is departing from, and not the records tradition's sense of recorded content.
- **evidence**: used for a report that changes a probability distribution before a commitment. No sense of
  admissibility, provenance, custody or weight before a tribunal, which are the senses the legal and
  records traditions in this catalog give the word.
- **value**: an amount a decision-maker should be willing to pay, derived from their own preferences and
  probabilities. Not worth in a market sense and not scientific merit, which the paper separates
  explicitly.
- **uncertainty**: a quantity the decision-maker does not know, fully carried by a prior distribution. This
  is Savage's sense and it is the sense the citing pack adopts, against the Knightian split that Ellsberg
  1961 defends.

## Pack relationships

`decision-analysis-choice` cites this paper in a bullet with Howard's 1968 and 1988 papers, recording that
the group "Influenced A.2, A.3, A.6, the clairvoyant, clarity test and value-of-clairvoyance rows, and
fables 1, 4 and 9." Standpoint A.6 is the one this paper is doing the work in: information has value for a
decision only if it could change that decision, is bounded above by the value of clairvoyance on the same
quantity, and is zero when the result cannot arrive in time.

The pack chose this tradition over its neighbours deliberately and said so in its header, which "adopts the
expected-utility, decision-quality tradition of Howard, Raiffa and Keeney" and records multi-criteria
methods, the European constructivist school, real options and behavioural research in its own section I
without adopting them. For value of information specifically, the nearby alternative is the statistical
design-of-experiments literature, which measures the informativeness of a design rather than its worth to a
commitment; the pack's row takes the second and names the first as a different quantity.

The pack recorded its own fetch status as prior familiarity, confirmed in-session only through secondary
pages, naming Wikipedia articles on decision analysis, value of information and the clarity test. It did
not read this paper. Neither did this entry. Both readings therefore rest on the same kind of material and
should not be treated as independent confirmations of each other.

## Provenance

Fetched in this session:

- `https://api.crossref.org/works/10.1109/TSSC.1966.300074`, which gave author, title, journal, volume,
  issue, pages, year, publisher and DOI.
- `https://api.semanticscholar.org/graph/v1/paper/DOI:10.1109/TSSC.1966.300074`, which confirmed the
  indexing identifiers and reported the abstract as elided by the publisher.
- A web search whose result summaries carried what is presented as the paper's abstract, including the
  encoding of prior knowledge in a subjective probability distribution and the expected value of
  clairvoyance as an upper bound on the value of any experimental programme. That wording reached this
  entry through an aggregator and is used as a secondary source.

Attempted and refused or unavailable:

- `https://ieeexplore.ieee.org/document/4082064` returned no readable content.
- `https://scispace.com/papers/information-value-theory-1hz7dq8m1k` returned no readable content.

Prior familiarity, unverified: the two consequences stated in the third summary paragraph are what the
author of this entry already believed about the paper, and they agree with the citing pack's reading. They
are labelled as paraphrase and are not attributed to any sentence of the paper.

The text of the paper was not read. No sentence of it is quoted anywhere in this entry.

## Known gaps

- The paper's abstract was not obtained from the publisher, and the wording used here came through a search
  aggregator. IEEE Xplore, or a library subscription, would close this.
- The paper's own notation and the exact conditions under which it derives the bound are not held. That
  matters if anyone later wants to say what the quantity assumes, rather than what it is for.
- Whether the paper itself uses the word clairvoyance, or whether that term entered Howard's vocabulary in
  a later paper, is not established. Reading the paper would settle it, and the question is worth asking
  because the pack's vocabulary row depends on the term.
- Whether the paper addresses sequential information gathering, where a second study is commissioned after
  a first result, was not established.
