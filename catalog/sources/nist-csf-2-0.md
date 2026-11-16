---
id: nist-csf-2-0
lineage: nist-csf
title: The NIST Cybersecurity Framework (CSF) 2.0
issuer: National Institute of Standards and Technology
identifier: NIST CSWP 29
edition: version 2.0, 26 February 2024
status: current
status_checked: 2026-09-13
type: framework
type_confidence: clear
obligation_basis:
  - voluntary-guidance | as the document's own Section 1 puts it, a resource that may be adopted voluntarily
  - conditionally-applicable | when a governmental policy or mandate adopts it, which Section 1 anticipates and does not itself do
  - contractual-or-certification | when a customer, a tender or a sector scheme names a Profile built on it
jurisdiction: [non-european, international]
text_availability: public
url: https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final
packs: []
topics: [cybersecurity, governance, risk-management, outcomes, profiles, tiers, supply-chain-risk, incident-response]
applicability:
  - MAY APPLY | voluntary-adoption, network-and-information-security | Section 1 states the framework is a foundational resource that may be adopted voluntarily and describes desirable outcomes rather than prescribing actions, so a decision to use it is the trigger
  - MAY APPLY | critical-or-essential-entity, operational-resilience | the Note to Readers records that the pre-2.0 title naming critical infrastructure is not used for CSF 2.0, so critical-infrastructure status is no longer the document's own selector and neither selects a reader in nor rules one out
  - REQUIRES SPECIALIST DETERMINATION | regulator-supervision, tender-or-public-funding | Section 1 says the framework may be adopted through governmental policies and mandates, so which mandate reaches a given reader is a question about that instrument and not about the framework
  - REQUIRES SPECIALIST DETERMINATION | supplier, ict-third-party-provider | the GOVERN Function carries cybersecurity supply chain risk management outcomes, but whether a particular supplier falls inside a customer's Organizational Profile is set by that Profile's scope, which the framework leaves to the organisation
versions:
  - NIST CSWP 29, CSF 2.0 | current | 2024-02-26 | final
  - NIST CSWP 6, Framework for Improving Critical Infrastructure Cybersecurity Version 1.1 | superseded | 2018-04-16 | five Functions, critical-infrastructure title
  - Framework for Improving Critical Infrastructure Cybersecurity Version 1.0 | superseded | 2014-02 | first version
supersedes: external:NIST CSWP 6, Cybersecurity Framework Version 1.1
superseded_by:
related_sources: [nist-sp-800-207-zero-trust, external:nist-sp-800-63-digital-identity, external:nist-ir-8286r1, external:nist-sp-1299, external:nist-sp-1300, external:nist-sp-1301]
researched: 2026-09-13
research_depth: full
---

# The NIST Cybersecurity Framework (CSF) 2.0

## Source fact

SOURCE FACT. The NIST Cybersecurity Framework (CSF) 2.0 is NIST Cybersecurity White Paper 29, dated 26
February 2024, DOI 10.6028/NIST.CSWP.29, status final. The full text is published free of charge by NIST
and was read in this session.

SOURCE FACT. The document supersedes NIST CSWP 6, Framework for Improving Critical Infrastructure
Cybersecurity Version 1.1, dated 16 April 2018, whose CSRC page carries a planning note dated 26
February 2024 announcing CSF 2.0. Version 1.0 was published in February 2014.

SOURCE FACT. The change of scope is recorded by the document itself, in the Note to Readers on page i:
before version 2.0 the framework was called the Framework for Improving Critical Infrastructure
Cybersecurity, and "This title is not used for CSF 2.0." The CSRC abstract states that the framework can
be used by any organisation "regardless of its size, sector, or maturity". Section 1 adds that it is
designed for organisations of all sizes and sectors, industry, government, academia and nonprofit
included, and that its taxonomy and referenced standards are not country-specific.

SOURCE FACT. CSF 2.0 defines six Functions, named in Section 2 with their abbreviations: GOVERN (GV),
IDENTIFY (ID), PROTECT (PR), DETECT (DE), RESPOND (RS) and RECOVER (RC). Version 1.1 defined five, named
in its Section 2.1 as Identify, Protect, Detect, Respond and Recover. GOVERN is therefore the addition.
The CSF 2.0 text does not itself carry a sentence labelling GOVERN as new; the comparison is ours, made
against the text of version 1.1 which was fetched and searched in this session.

SOURCE FACT. The document has five numbered sections and three appendices: Section 1 overview, Section 2
the CSF Core, Section 3 Profiles and Tiers, Section 4 the online resources, Section 5 risk communication
and integration, Appendix A the CSF Core, Appendix B a notional illustration of the Tiers, Appendix C a
glossary. It is a short document; the Core itself is the appendix.

SOURCE FACT. NIST lists SP 1299, SP 1300, SP 1301 and IR 8286 Rev. 1 as related publications. The
framework's own Section 4 names Informative References, Implementation Examples, Quick-Start Guides,
Community Profiles and Organizational Profile Templates as a suite of online resources that sit outside
the document and are revised on their own timeframes.

## Source summary

SOURCE SUMMARY. The framework publishes outcomes, not actions. Section 2 says of the Core that "These
outcomes are not a checklist of actions to perform" and that the specific actions taken to achieve an
outcome will vary by organisation and use case, as will the person responsible. Section 1 puts the same
point as a limit on the document: "It does not prescribe outcomes nor how they may be achieved."
Guidance on how to achieve them is deliberately pushed out to the online resources.

SOURCE SUMMARY. The Core is a three-level hierarchy: Function, then Category, then Subcategory, with the
whole set given in Appendix A. Section 2 states that the order and size of Functions, Categories and
Subcategories does not imply the sequence or importance of achieving them.

SOURCE SUMMARY. GOVERN is described in Section 2 as covering the establishment, communication and
monitoring of the organisation's cybersecurity risk management strategy, expectations and policy, and it
is given a distinctive role among the six: it "provides outcomes to inform what an organization may do
to achieve and prioritize the outcomes of the other five Functions". Section 2 lists what it addresses:
organisational context; cybersecurity strategy and cybersecurity supply chain risk management; roles,
responsibilities and authorities; policy; and oversight of cybersecurity strategy. Figure 2 places it at
the centre of a wheel, and the text explains why: "GOVERN is in the center of the wheel because it
informs how an organization will implement the other five Functions."

SOURCE SUMMARY. The other five, in the document's own one-line formulations, are about understanding the
organisation's current cybersecurity risks (IDENTIFY), using safeguards to manage them (PROTECT),
finding and analysing possible attacks and compromises (DETECT), taking action on a detected incident
(RESPOND) and restoring affected assets and operations (RECOVER). Section 2 adds a sequencing note:
GOVERN, IDENTIFY, PROTECT and DETECT should happen continuously, and RESPOND and RECOVER should be ready
at all times and happen when incidents occur.

SOURCE SUMMARY. Section 3.1 defines the Profile mechanism. An Organizational Profile describes an
organisation's current or target cybersecurity posture in terms of the Core's outcomes. Every
Organizational Profile includes a Current Profile, a Target Profile, or both. A Current Profile says
which outcomes the organisation is currently achieving or attempting, and characterises how or to what
extent. A Target Profile says which outcomes the organisation has selected and prioritised, taking
anticipated changes into account. A Community Profile is a published baseline of outcomes addressing
shared interests across a number of organisations, typically for a sector, subsector, technology or
threat type, and can be used as the basis for an organisation's own Target Profile. Section 3.1 then
gives five steps for creating and using an Organizational Profile, beginning with scoping it.

SOURCE SUMMARY. Section 3.2 defines four Tiers, "Partial (Tier 1), Risk Informed (Tier 2), Repeatable
(Tier 3), and Adaptive (Tier 4)", which characterise the rigour of an organisation's cybersecurity risk
governance and management practices. The section is careful about what they are for: Tiers complement a
risk management methodology rather than replace it, and progression to higher Tiers is encouraged when
risks or mandates are greater or when a cost-benefit analysis supports it. Appendix B gives a notional
illustration.

SOURCE SUMMARY. Section 5 connects the framework outward, to enterprise risk management and to the
relationship between cybersecurity risk and privacy risk. Section 1 names three uses for the whole
apparatus: understand and assess, prioritise, and communicate.

## Applicability hints

APPLICABILITY HINT. The framework has removed its own selector. Version 1.1 named critical
infrastructure in its title; CSF 2.0 says that title is not used. What replaced it is not a narrower
trigger but a wider statement that the framework is for organisations of any size, sector and maturity.
That means a reader cannot be selected in or out by this document at all, and the applicability line
above says so rather than pretending otherwise.

APPLICABILITY HINT. Where the framework acquires force, Section 1 names the mechanism without naming the
instrument: it may be adopted voluntarily and through governmental policies and mandates. A reader would
have to know which policy or mandate, if any, reaches them, and whether it names CSF 2.0, a Community
Profile built on it, or version 1.1. Nothing in the document answers that.

APPLICABILITY HINT. The unit that actually decides scope is the Organizational Profile, not the
framework. Section 3.1's first step is to scope the Profile and document the facts and assumptions
behind the scope, and it says an organisation can have as many Profiles as it wants. So the question is
never whether CSF 2.0 applies to an organisation; it is what a particular Profile covers and who agreed
to it.

APPLICABILITY HINT. A Community Profile is the place where a sector expectation can harden. It is a
published baseline that others adopt as the basis for a Target Profile. A reader whose sector has one
would be dealing with the Community Profile's content, which is not in this document and may be
maintained by somebody other than NIST.

## What it asks about

- **Obligation families.** There are no obligations. There are six Functions of outcomes: governance of
  cybersecurity risk, understanding risks and assets, safeguarding, detection, response and recovery.
  Under GOVERN specifically: organisational context, risk management strategy, roles, responsibilities
  and authorities, policy, oversight, and cybersecurity supply chain risk management.

- **Distinctions it insists on.** Outcome against action, which is the framework's defining move and is
  stated twice, in Section 1 and Section 2. Current Profile against Target Profile. Organizational
  Profile against Community Profile. Profile against Tier: a Profile says which outcomes, a Tier
  characterises the rigour of governance and management practice. Cybersecurity risk against enterprise
  risk, kept related but distinct in Section 5. Cybersecurity risk against privacy risk, with a figure of
  its own. Framework against the online resources, which are explicitly outside the document.

- **Actors and responsibilities.** The organisation throughout. Section 2 says the Core is meant to
  resonate with those charged with operationalising risk management, and that the outcomes are meant to
  be understood by executives, managers and practitioners alike. GOVERN makes roles, responsibilities
  and authorities an explicit outcome area, and oversight of cybersecurity strategy a separate one.
  Suppliers appear through cybersecurity supply chain risk management. NIST itself maintains the online
  resources.

- **Decisions it expects.** The scope of each Organizational Profile. Which outcomes go into a Target
  Profile and in what priority. Whether to adopt a Community Profile as a basis. Which Tier to select,
  and whether to progress. How cybersecurity risk information reaches enterprise risk management.
  Section 3.1's step list makes each of these an explicit, documented act rather than an implicit one.

- **Evidence and records.** The Organizational Profile is itself the record, and Section 3.1 says its
  scope, the facts and assumptions behind it, and how or to what extent each outcome is being achieved
  should be documented. Step 2 lists the inputs to gather, among them policies, risk management
  priorities, enterprise risk profiles, business impact analysis registers, and work roles. Individual
  Subcategories in Appendix A carry their own expectations, which were read only in outline.

- **Lifecycle and time.** Section 2 says GOVERN, IDENTIFY, PROTECT and DETECT should happen
  continuously, and RESPOND and RECOVER should be ready at all times. Target Profiles are to consider
  anticipated changes, including new requirements and new technology adoption. The Profile cycle in
  Section 3.1 is presented as continuous improvement rather than a project.

- **Review, correction and reassessment.** The gap between Current and Target Profile is the framework's
  own review instrument, and Section 1 names assessing progress toward addressing gaps as one of the
  three uses. Tiers provide a second axis for the same question. Nothing in the document sets a review
  interval.

- **External dependencies.** Informative References point outward to other standards, guidelines,
  frameworks, regulations and policies, and are maintained online rather than in the document. NIST IR
  8286 Rev. 1 for the enterprise risk management relationship. The NIST Privacy Framework for the privacy
  relationship. Community Profiles, which may be maintained by sectors rather than by NIST. The
  CSF 2.0 Reference Tool.

- **Assurance implications.** There is no certification against CSF 2.0 and the document contains
  nothing to certify against. Assessment happens through Profiles: an organisation characterises its own
  achievement of outcomes, and a third party may examine that characterisation. Who may do so, and on
  what basis, is outside the framework.

## Semantic reading

SEMANTIC READING. The Current Profile is the object here that most repays a semantic reading, because it
is not a status. Section 3.1 says it specifies outcomes the organisation is currently achieving or
attempting to achieve, and characterises how or to what extent. That is a dated, authored assessment
against a named scope, with an achievement that is not binary. Our reading is that a model storing a
Profile as a set of outcome flags will lose three things the framework put there deliberately: the
scope, the degree, and the fact that attempting is recorded alongside achieving. The risk-management
pack's insistence that a score is an authored judgement by a named assessor at a date applies to a
Current Profile without modification.

SEMANTIC READING. Tiers and Profiles are two different measurements of the same organisation and the
framework is careful not to let them collapse. A Profile names which outcomes; a Tier characterises the
rigour of governance and management practice. Our reading is that this is a distinction between what is
done and how reliably the doing is governed, and that a model with a single maturity attribute has
merged them. The framework itself warns that Tiers should complement a methodology rather than replace
it, which is a warning against exactly that merge.

SEMANTIC READING. On authority, GOVERN makes roles, responsibilities and authorities an outcome area and
oversight a separate one. That is close to what several packs in this repository need and it stops short
of what they need. The framework names authority as something to be established and communicated; it
does not say what an authority is bounded by, when it lapses, or what happens to an act taken outside
it. The zero-trust pack's bounded grant and the public-power pack's delegation instrument both go
further than the framework does, in different directions.

SEMANTIC READING. On derivation, a Target Profile derived from a Community Profile is a case a model
should carry rather than flatten. The Community Profile has its own maintainer, its own version and its
own scope; an organisation's Target Profile is a selection and prioritisation over it. A model that
records only the resulting Target Profile cannot answer which of its entries came from the community
baseline and which the organisation chose, and cannot notice when the baseline changes.

SEMANTIC READING. On absence, the framework has a gap that is worth recording as a gap. An outcome that
is not in a Target Profile might have been considered and deprioritised, considered and judged
inapplicable, or never considered. Section 3.1's step 1 asks for facts and assumptions to be documented,
which creates a place to say which, but the Profile structure itself does not require the distinction.
The statement of applicability in ISO/IEC 27001 does require it. That is a real difference between the
two documents and it is the kind a router should be able to surface.

## Assurance questions

ASSURANCE QUESTION. Which version of the framework are your Profiles built against, and if any were
built against version 1.1, have the GOVERN outcomes been added or are they absent by inheritance?

ASSURANCE QUESTION. What is the documented scope of each Organizational Profile you hold, and which
parts of the organisation, its systems and its suppliers fall outside every one of them?

ASSURANCE QUESTION. For each outcome your Current Profile records as achieved, who assessed it, when,
and what did they look at?

ASSURANCE QUESTION. Which outcomes are absent from your Target Profile, and for each can you say whether
it was considered and deprioritised, judged inapplicable, or never reached?

ASSURANCE QUESTION. If your Target Profile derives from a Community Profile, which one, at which
version, and what happens when that baseline is revised?

ASSURANCE QUESTION. Which Tier did you select, who selected it, and what evidence supported the
selection rather than the aspiration?

## Specialist questions

SPECIALIST QUESTION. For a security professional: given your Current Profile, which gaps against the
Target Profile represent actual exposure and which are documentation gaps? The framework records
outcomes and cannot tell the two apart, and only somebody with the technical picture can.

SPECIALIST QUESTION. For a lawyer or a compliance specialist: does any governmental policy, mandate,
contract or sector expectation binding your organisation adopt CSF 2.0, a Community Profile built on it,
or version 1.1? Section 1 anticipates that this happens and the framework does not do it, so the answer
lives entirely in the other instrument.

SPECIALIST QUESTION. For an auditor: when an organisation characterises an outcome as achieved in a
Current Profile, what evidence would satisfy you, given that the framework prescribes neither the action
nor the evidence?

## Terminology

- **outcome.** The framework's central unit. Section 2 makes an outcome a desirable state that an
  organisation can aspire to, expressed without prescribing the action that reaches it, and says
  explicitly that the outcomes are not a checklist. Several other traditions in this repository use
  `outcome` for a result that occurred. Here it is a target expressed as a state, and something can be
  partially achieved.

- **govern.** In CSF 2.0 GOVERN is a Function of the Core, covering strategy, expectations, policy,
  roles, responsibilities, authorities, oversight and supply chain risk. The corporate-governance
  tradition uses the word for the structure of accountability to owners. The two overlap and are not the
  same, and the framework's sense is bounded by what the Core expresses as outcomes.

- **profile.** A description of an organisation's current or target posture in terms of the Core's
  outcomes, in one of three kinds, Current, Target and Community. The word does not carry the
  data-protection sense of a profile of a person, which is a different object entirely. A model holding
  both senses in one field would be wrong in one of them.

- **tier.** A characterisation of the rigour of cybersecurity risk governance and management practice, in
  four steps from Partial to Adaptive. The framework states that Tiers are not a maturity model to
  replace a methodology. Capability-maturity traditions use tiers and levels to mean assessed process
  maturity with defined criteria. The senses are close enough to be confused and are recorded apart.

- **risk.** The framework treats cybersecurity risk as something to be understood, prioritised and
  communicated, and Section 5 keeps it distinct from enterprise risk and from privacy risk while
  relating them. Section 2 also notes that risk management activities may support taking advantage of
  positive opportunities, which puts upside inside the word. The risk-management pack in this repository
  records that no fable of its own has an upside risk and takes no position; the framework takes one.

- **authority.** GOVERN makes roles, responsibilities and authorities something to be established and
  communicated. The zero-trust pack uses `authority` for permission to act, bounded by a grant with a
  validity window. The semantic core uses it for what a source may assert. Three senses, recorded and
  left apart.

## Pack relationships

No pack cites this framework. No pack in `docs/packs/` names the NIST Cybersecurity Framework in any
version, and none of the five inventory files records a citation of it. One pack, the data-protection
pack, names the NIST Privacy Framework 1.0 of January 2020, and the batch 2 inventory records that it is
cited as a competing tradition the pack does not adopt, one that "would treat the pack's binary
'justified or not' as a missing likelihood-and-impact assessment". That is a sibling document, not this
one.

CSF 2.0 is in the catalog for three reasons. The first is the zero-trust pack, which is the repository's
security pack and which names no source at all. The batch 5 inventory records its allusions with issuer,
identifier and edition blank throughout, and `why_this_source: not stated` for each. A catalog holding
the field's most widely adopted organising framework next to a pack that adopted none of it makes that
choice visible.

The second is that CSF 2.0 is the natural neighbour of `nist-sp-800-207-zero-trust` and the two are
often reached for together, so a reader who arrives at one should see the other and understand why they
are different kinds of thing: one publishes tenets and an architecture, the other publishes outcomes and
a profile mechanism.

The third is the Current Profile, which is a record shape no pack currently holds: a dated, scoped,
authored assessment of partial achievement against a named baseline. The risk-management pack holds the
register and the authored score; the quality-management pack holds nonconformity. Neither holds partial
achievement against a target, and the gap is worth keeping visible.

## Provenance

Fetched in this session, 13 September 2026:

- `https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final`, the NIST
  publication detail page. Gave the title, the 26 February 2024 date, the DOI, final status, the abstract
  including the statement about any organisation regardless of size, sector or maturity, and the related
  publication list.
- `https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf`, the full framework. Converted to text
  locally and read directly. The Note to Readers, Section 1, Section 2 including all six Function
  descriptions, Section 3.1 and 3.2, and the section structure were read in full. Appendix A, the Core
  itself, and Appendix B were read in outline only.
- `https://csrc.nist.gov/pubs/cswp/6/cybersecurity-framework-v11/final`, the CSRC page for version 1.1.
  Gave the title, the 16 April 2018 date and the planning note recording the release of CSF 2.0.
- `https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.04162018.pdf`, version 1.1 in full. Converted to text
  locally and searched, to establish that version 1.1 defined five Functions and to confirm their names.
  This is the basis for the statement that GOVERN is the addition; CSF 2.0 does not say so itself.
- `https://www.nist.gov/cyberframework`, the NIST CSF site, for the list of supplementary resources.

Read only as a secondary summary: none.

Prior familiarity, unverified: none relied on. The claim that GOVERN is new is verified against the
version 1.1 text rather than asserted from memory.

Attempted and refused or unavailable: none for this entry. The normative text, so far as a framework
that states no requirements has one, was read.

## Known gaps

- Appendix A, the Core, was read only in outline. The Categories and Subcategories under each Function
  are the operative content for anyone building a Profile, and this entry does not describe them.
- The Informative References, Implementation Examples and Quick-Start Guides live online and are revised
  on their own timeframes. None was fetched. Which of them is current as at this date is not established.
- No Community Profile was examined. A sector reader's actual obligations, if any, would be in one.
- Which governmental policies or mandates adopt CSF 2.0 was not established, and is left to the
  specialist question above.
- NIST IR 8286 Rev. 1, SP 1299, SP 1300 and SP 1301 are recorded as related and were not researched.
