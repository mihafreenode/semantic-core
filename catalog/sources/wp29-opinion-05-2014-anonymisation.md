---
id: wp29-opinion-05-2014-anonymisation
lineage: wp29-opinion-anonymisation
title: Article 29 Working Party Opinion 05/2014 on Anonymisation Techniques, WP 216
issuer: Article 29 Data Protection Working Party
identifier: WP 216; 0829/14/EN; Opinion 05/2014
edition: adopted 10 April 2014
status: evolving
status_checked: 2026-09-13
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | when read as one supervisory tradition's account of when an anonymisation claim holds
  - historical | when read for the lineage of the singling out, linkability and inference test that later guidance carries forward
jurisdiction: [eu-eea]
text_availability: public
url: https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_en.pdf
packs:
  - data-protection-purpose-limitation | supplied assumption A.7 and the anonymisation claim, pseudonymisation and re-identification rows, and fable 7, which runs on singling out, linkability and inference, on means reasonably likely, and on residual risk over time | fetched in-session
topics: [anonymisation, pseudonymisation, re-identification, identifiability, open-data, differential-privacy, k-anonymity]
applicability:
  - LIKELY RELEVANT | personal-data-processing, eu-eea | the opinion reads the identifiability test of Recital 26 of Directive 95/46/EC, whose means-reasonably-likely formula reappears in Recital 26 GDPR
  - LIKELY RELEVANT | research-organisation, statistical-inference | sections 3.1 and 3.2 assess randomization and generalization techniques against three criteria, which is the assessment a research release actually needs
  - MAY APPLY | archival-preservation, records-retention, personal-data-processing | the opinion treats anonymisation as being, in the state of technology, as permanent as erasure, which bears on whether an anonymised copy answers a retention or deletion obligation
  - MAY APPLY | software-development, product-with-digital-elements, personal-data-processing | section 4.3 addresses the shortcomings of pseudonymisation, which is the measure most often built into products and most often described as anonymisation
  - REQUIRES SPECIALIST DETERMINATION | personal-data-processing, research-organisation | whether a given dataset is anonymous is a judgement about means, parties and time that the opinion itself says must be made case by case
  - REQUIRES SPECIALIST DETERMINATION | eu-eea, personal-data-processing | what standing this opinion now has, given that the European Data Protection Board has a draft update open, is a question about the standing of the documents rather than about the techniques
versions:
  - WP 216 | evolving | 2014-04-10 | adopted 10 April 2014 under reference 0829/14/EN; the Working Party that adopted it ceased to exist on 25 May 2018
  - EDPB Endorsement 1/2018 | current | 2018-05-25 | endorses sixteen named Working Party documents; WP 216 is not among them
  - EDPB Guidelines 02/2026 on Anonymisation, Version 1.0 | in-development | 2026-07-07 | adopted for public consultation, open from 8 July to 30 October 2026; states that it provides an update of this opinion and that controllers who already assessed a dataset as anonymous under it are not expected to reassess
supersedes:
superseded_by:
related_sources: [gdpr-2016-679, wp29-opinion-03-2013-purpose-limitation]
researched: 2026-09-13
research_depth: full
---

# Article 29 Working Party Opinion 05/2014 on Anonymisation Techniques, WP 216

## Source fact

The document is Opinion 05/2014 on Anonymisation Techniques, adopted on 10 April 2014 by the Article
29 Data Protection Working Party, under the references 0829/14/EN and WP 216. Its cover records that
the Working Party was set up under Article 29 of Directive 95/46/EC and that its tasks are described in
Article 30 of that Directive and Article 15 of Directive 2002/58/EC. The full text was retrieved from
the European Commission's Article 29 documentation archive on 2026-09-13 and read.

The status question has the same shape as for the Working Party's purpose limitation opinion, and a
different answer, because here a successor document exists.

The body that adopted it no longer exists: Article 94 GDPR repeals Directive 95/46/EC with effect from
25 May 2018 and construes references to the Working Party as references to the European Data Protection
Board. The Board did not endorse this opinion: Endorsement 1/2018 of 25 May 2018 lists sixteen Working
Party documents and this is not one of them.

The Board has, however, published something that speaks directly to it. Guidelines 02/2026 on
Anonymisation, Version 1.0, were adopted on 7 July 2026 and put out for public consultation from 8
July to 30 October 2026. Paragraph 2 of that document records that Opinion 05/2014 provided three
criteria for assessing anonymity, that the legal, privacy, engineering and technological landscapes
have changed since, citing the case law of the Court of Justice, the establishment of EU-wide data
spaces and developments in artificial intelligence, and that this raised a need to update the opinion
and refine its criteria. It then states: "These guidelines provide that update, together with further
guidance on the topic."

Footnote 3 of the same document adds that a controller which assessed a dataset as anonymous in
accordance with Opinion 05/2014 before publication of the new guidelines is not expected to conduct a
new assessment, while recommending periodic reassessment of re-identification likelihood as good
practice.

The status recorded here is therefore `evolving`: a replacement is in draft and open for consultation,
and the earlier text still stands for assessments already made. Nothing in this entry treats the 2026
guidelines as if they were final, and nothing treats the 2014 opinion as if the Board had left it
alone.

## Source summary

The opinion analyses the effectiveness and the limits of anonymisation techniques and gives
recommendations for using them responsibly. It is in five numbered sections: an introduction; section
2, definitions and legal analysis, with subsections on the definitions in the EU legal context and on
the legal analysis; section 3, the techniques, with subsections 3.1 on randomization and 3.2 on
generalization; section 4, on guarantees, common mistakes and the shortcomings of pseudonymisation,
in subsections 4.1, 4.2 and 4.3; and section 5, conclusions and recommendations, in subsections 5.1
and 5.2.

Section 2.1 reads the identifiability test out of Recital 26 of Directive 95/46/EC, whose formula is
"all the means likely reasonably to be used" by the controller or by any other person. The opinion
draws from that a definition in which anonymisation results from processing that irreversibly prevents
identification, insists that the test is contextual and that what counts as reasonably likely changes
with computational power, and notes that the Directive prescribes no technique. It observes that under
the e-Privacy Directive the outcome of anonymisation is meant to be, in the state of technology, as
permanent as erasure.

Section 2.2 draws a legal consequence the pack that cites this opinion depends on: anonymisation is
itself a further processing of personal data and must therefore satisfy the compatibility requirement,
having regard to the legal grounds and circumstances of the further processing. The opinion also states
that anonymised data fall outside data protection legislation while data subjects may still be
protected by other provisions, such as those on confidentiality of communications.

The assessment framework is three questions, applied to every technique: is it still possible to single
out an individual; is it still possible to link records relating to an individual; and can information
be inferred concerning an individual. Section 5.2 states the criteria of effective anonymisation as
"no singling out of an individual; no linkability between records relating to an individual; and no
inference concerning an individual", and records that each technique described fails to meet all three
with certainty.

Section 3 works through noise addition, permutation, differential privacy, aggregation, k-anonymity,
l-diversity and t-closeness, describing principles, strengths, weaknesses and the common mistakes made
with each. Section 4.3 addresses pseudonymisation and states that "pseudonymisation is not a method of
anonymisation", describing it as reducing the linkability of a dataset to an original identity and as a
useful security measure.

Section 5.1 concludes that anonymised datasets can still present residual risk, that in most cases no
minimum parameters can be recommended, and that "each dataset needs to be considered on a case-by-case
basis". Section 5.2 recommends combining techniques with careful engineering and setting out the
context and objectives of the anonymisation process before applying it.

## Applicability hints

The opinion's own trigger is a claim. Whenever an organisation asserts that a dataset is anonymous, and
therefore that the instrument no longer applies to it, this opinion says what has to be true for the
assertion to hold and what has to be re-examined over time.

Its second trigger is less well known and is the one the pack picked up: because anonymisation is
itself processing of the personal data it starts from, the act of anonymising needs a basis and has to
be compatible with the purpose of collection. An organisation that anonymises in order to escape the
instrument is doing something the instrument still governs at the moment it does it.

What a reader would have to know that a software model cannot know: what auxiliary datasets exist and
who holds them; what a motivated party could reasonably obtain; what the release context is, whether
open publication or a controlled environment; and how those answers will have changed in two years.
The opinion's own conclusion that no minimum parameters can be recommended means that no configuration
value in a system settles the question.

A currency caution belongs in any use of this source today. The Board's draft update names case law,
data spaces and developments in artificial intelligence as reasons the criteria need refining. A reader
relying on the 2014 opinion in 2026 should expect its criteria to survive in substance and its
detailed treatment of particular techniques to be the part most likely to have aged.

## What it asks about

- **Obligation families.** Whether an anonymisation claim holds; the lawfulness and compatibility of the
  act of anonymising; the engineering of the anonymisation process against a stated context and
  objective; the handling of pseudonymised data as personal data; the reassessment of residual risk
  over time.
- **Distinctions it insists on.** Anonymisation against pseudonymisation, which the opinion says is not a
  method of anonymisation. Singling out against linkability against inference, as three separate
  failure modes that a technique can pass on one and fail on another. Randomization against
  generalization as two families with different weaknesses. Irreversibility as the target against
  difficulty as the achievement. The controller's own means against the means of any other party.
- **Actors and responsibilities.** The data controller performing the anonymisation, which has to
  engineer the process and set out its prerequisites and objectives; any third party holding auxiliary
  data, whose means count in the test; the data subject, who may still be affected by inference even
  when no record can be retrieved.
- **Decisions it expects.** What the anonymisation is for, stated before the technique is chosen. Which
  technique or combination to apply. What residual risk is accepted. Whether the dataset may be
  published openly or only released in a controlled way. When to reassess.
- **Evidence and records.** The stated context and objectives of the anonymisation process. The analysis
  behind the claim, technique by technique and criterion by criterion. The record of what auxiliary
  information was considered available at the time of the claim.
- **Lifecycle and time.** The opinion's whole treatment of residual risk is temporal: a claim that held
  when computational power and auxiliary data were at one level may not hold later. It expects the
  claim to be dated and revisited, and treats the intended permanence of anonymisation as comparable to
  erasure.
- **Review, correction and reassessment.** Reassessment is built into the conclusions through residual
  risk, and the Board's draft update makes periodic reassessment of re-identification likelihood an
  explicit good practice for datasets already assessed.
- **External dependencies.** Directive 95/46/EC Recital 26 and Directive 2002/58/EC Recitals and
  Articles 6 and 9. The state of published re-identification research, which the opinion cites and
  which continues to move. International privacy standards, which the opinion notes converge on
  irreversibility. National laws, which the opinion notes differ, with at least one national law
  refusing the reasonableness test altogether.
- **Assurance implications.** The opinion creates no certification and confers no presumption. It is
  advisory, and the check on an anonymisation claim in practice is a supervisory authority, a court or
  a researcher who re-identifies the dataset.

## Semantic reading

Our reading is that this opinion is where identifiability stops being a property and becomes a dated
claim under a threat model, which is a change a data model has to be built for rather than patched
into.

Anonymity is relative to party, means and time. The test is the means reasonably likely to be used by
the controller or by anybody else, and the conclusions say the residual risk persists. A model that
stores anonymised as a boolean on a dataset has thrown away the three things that decide it. The
data-protection-purpose-limitation pack takes exactly this position in its assumption 7 and adds the
piece the opinion leaves implicit: the pack keeps the exit from scope but dates the claim, so that a
later re-identification does not rewrite the earlier record, it adds a new one.

Three failure modes, not one. Singling out, linkability and inference fail independently, and the
opinion's own tables show techniques that pass one and fail another. A model that reduces this to a
privacy score cannot say which risk a release carries, and the pack's fable 7 depends on being able to
say exactly that.

Anonymising is an act with its own justification. Because the opinion treats anonymisation as further
processing, the model must be able to hold an operation whose purpose is to end the applicability of
the rules, and to ask whether that operation was itself justified. This is the same shape as the pack's
assumption 5 about derivation: the output being new does not make the producing act free.

Inference reaches people who are not in the record. The opinion notes indirect effects on a data
subject wrongly included in a target as a consequence of processing anonymised data. A model that
connects harm only to records about a person cannot express that, and a semantic core that treats
identity as the only route from data to person will miss it.

Absence of a name is not absence of a person. Pseudonymisation reduces linkability without cutting it,
and the opinion refuses to call it anonymisation. A model that treats a key removal as a state change
from personal to non-personal is making the mistake the opinion was written to stop.

## Assurance questions

- For each dataset the project calls anonymous, on what date was that claim made, by whom, and against
  which auxiliary datasets was it assessed?
- Does the analysis behind the claim address singling out, linkability and inference separately, and
  what does it say about the criterion the chosen technique is weakest on?
- What was the act of anonymising itself justified by, and was it compatible with the purpose for which
  the underlying data were collected?
- Where the project uses pseudonymisation, is the resulting data still treated as personal data in the
  system, in the records of processing and in the responses to data subject requests?
- What would cause the project to reassess an anonymity claim, who would notice that it had happened,
  and when was the last reassessment?
- If an anonymised dataset were published openly, what auxiliary data would a motivated party plausibly
  hold, and who inside the project is competent to answer that question?

## Specialist questions

- Whether a specific dataset is anonymous is for a **statistician** or a privacy engineer with
  re-identification expertise, working with the **data protection officer**, because the opinion
  requires a case-by-case judgement about means that no parameter setting decides.
- Whether the act of anonymising is compatible with the original purpose is for the **data protection
  officer**, and for a **lawyer** where the conclusion will be relied on to take data outside the
  instrument.
- Whether a release may be open or must be controlled is for the **data protection officer** together
  with the **research organisation** or business owner who knows what the release is for.
- Whether this opinion or the Board's draft update should be applied to an assessment being made now is
  for a **lawyer**, because the draft's own transitional note distinguishes assessments already made
  from assessments still to be made.
- Whether a national law departs from the reasonableness test, as the opinion records at least one
  doing, is for a **lawyer** in that member state.

## Terminology

- **anonymisation.** Processing of personal data that irreversibly prevents identification of the data
  subject, assessed against all the means likely reasonably to be used by the controller or any other
  person (section 2.1). The target is stated as being, in the state of technology, as permanent as
  erasure.
- **pseudonymisation.** A measure that reduces the linkability of a dataset with the original identity
  of a data subject. The opinion states that pseudonymisation is not a method of anonymisation and
  calls it a useful security measure (section 4.3).
- **identifiability.** Not a property of a dataset alone. It is the outcome of a contextual test about
  means, parties and the state of technology, and the opinion says explicitly that what counts as
  reasonably likely moves with computational power (section 2.1).
- **risk.** Used as residual risk of identification inherent in each technique, and as a risk that
  persists after a successful anonymisation rather than one that is eliminated by it (section 5.1).
- **inference.** One of the three criteria: whether information can be inferred concerning an
  individual. It is a separate failure from retrieving that individual's record, and the opinion treats
  it as capable of harming people who were not singled out at all.
- **uncertainty.** Handled as the impossibility of giving minimum parameters, so that each dataset shall
  be considered case by case (section 5.1). The opinion does not offer a threshold and says so.
- **irreversibility.** The aim of the process rather than a claim about mathematics. The opinion notes
  that international privacy standards converge on the same word, and that the practical question is
  what effort re-identification would take and who could make it.

## Pack relationships

One pack cites this opinion: `data-protection-purpose-limitation`. The inventory records that it
influenced assumption A.7, the anonymisation claim, pseudonymisation and re-identification rows of the
vocabulary table, and fable 7, and names the elements carried across as singling out, linkability and
inference, means reasonably likely, and residual risk over time. The pack claimed it fetched the
opinion in-session, which makes it one of the better-sourced items in that pack's list.

The inventory records no stated reason for choosing this source over a neighbour. The reason is visible
in the landscape rather than in the pack: at the time the pack was drafted there was no European Data
Protection Board document on anonymisation, and the only European supervisory treatment of the subject
with this depth was the 2014 opinion. That has changed since, and this entry records the change.

The pack also recorded the disagreement this source sits inside: whether anonymised data are out of
scope. The pack's summary is that this opinion says yes once the claim holds under means reasonably
likely, with residual risk, while critics argue the standard is unattainable and the exit illusory. The
pack's own resolution is to keep the exit but to date the claim. That is a position of the pack, not of
this source, and it is a better fit with the opinion's own conclusions about residual risk than either
side of the disagreement as the pack states it.

The pack did not adopt the vocabulary of the international privacy standard that this opinion cites in
its footnote, where the person is a PII principal. The pack uses data subject throughout and records
that choice explicitly as a disagreement between traditions. The opinion itself uses data subject and
notes the convergence of the standard's definition with the Directive's, without adopting its
vocabulary either.

## Provenance

Fetched in this session, 2026-09-13:

- The full opinion, `https://ec.europa.eu/justice/article-29/documentation/opinion-recommendation/files/2014/wp216_en.pdf`, retrieved from the European Commission's Article 29 documentation archive, converted to text locally and read. This gave the cover data, the adoption date, the reference numbers, the executive summary, sections 2.1 and 2.2, the section structure and section 5 in full. The normative text of the opinion was read.
- EDPB Guidelines 02/2026 on Anonymisation, Version 1.0, `https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202602_anonymisation_v1_en_0.pdf`, retrieved, converted to text locally and searched for its treatment of this opinion. This gave paragraph 2 and footnote 3, quoted above. Only those passages were read; the rest of the draft was not.
- The Board's public consultation page for Guidelines 02/2026, `https://www.edpb.europa.eu/public-consultations/guidelines-022026-on-anonymisation_en`, which gave the consultation period of 8 July to 30 October 2026 and the fact that the document is open for feedback.
- EDPB Endorsement 1/2018, `https://edpb.europa.eu/sites/default/files/files/news/endorsement_of_wp29_documents_en_0.pdf`, read in full, which established that this opinion is not among the sixteen endorsed documents.
- The full text of Regulation (EU) 2016/679 on EUR-Lex, read for Articles 4(5) and 94.

Read only as a secondary summary: a web search restricted to the Board's own domain was used to
discover that Guidelines 02/2026 exist. The search result was navigation only; every fact about those
guidelines above was then read from the Board's own document and page.

Prior familiarity, unverified: none relied on.

Attempted and refused or unavailable: nothing was refused.

## Known gaps

- Guidelines 02/2026 were read only for their treatment of this opinion. What they change in the three
  criteria, and what their new vocabulary of individual, given data and record does to the analysis, has
  not been established. Reading the draft in full would establish it, and the final version, when
  adopted, will need its own entry.
- Whether the Board adopts Guidelines 02/2026 in a form that replaces this opinion outright is not
  known and cannot be known before the consultation closes on 30 October 2026. That is the single fact
  most likely to change this entry.
- The Court of Justice case law that the Board names as a reason for updating the criteria has not been
  identified or read here. Those judgments are separate sources.
- The tables in sections 3 and 5 that rate each technique against the three criteria were seen in
  outline and not transcribed, deliberately, since reproducing them would be copying the substance of
  the document rather than caching a concern.
