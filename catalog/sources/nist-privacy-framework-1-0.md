---
id: nist-privacy-framework-1-0
lineage: nist-privacy-framework
title: NIST Privacy Framework, A Tool for Improving Privacy through Enterprise Risk Management
issuer: National Institute of Standards and Technology, United States Department of Commerce
identifier: NIST Privacy Framework Version 1.0, DOI 10.6028/NIST.CSWP.01162020
edition: Version 1.0, 16 January 2020, 41 pages; Version 1.1 exists only as an initial public draft, NIST CSWP 40 ipd, whose comment period closed 13 June 2025 and whose final text had not been published as at 2026-09-20
status: current
status_checked: 2026-09-20
type: framework
type_confidence: clear
obligation_basis:
  - voluntary-guidance | it states on its cover that its contents "do not have the force and effect of law and are not meant to bind the public in any way", and it calls itself a voluntary tool throughout
  - contractual-or-certification | a Profile is offered as a way to express privacy requirements to a service provider, to compare against acquisition requirements and to be enacted through formal agreement
jurisdiction: [international, non-european]
text_availability: public
url: https://doi.org/10.6028/NIST.CSWP.01162020
packs:
  - data-protection-purpose-limitation | two vocabulary rows rest on it, and it carries the risk-based tradition the pack records | the pack reached it without reading it; this entry reads the whole publication
topics: [privacy, privacy-risk, risk-management, problematic-data-action, data-processing, privacy-by-design, framework-profiles-and-tiers, procurement, voluntary-framework]
applicability:
  - LIKELY RELEVANT | personal-data-processing, software-development | its stated purpose is to help organizations take privacy into account as they design and deploy systems, products and services that affect individuals
  - LIKELY RELEVANT | personal-data-processing, voluntary-adoption | it is explicitly voluntary, agnostic to any particular technology, sector, law or jurisdiction, and usable by organizations of all sizes
  - LIKELY RELEVANT | procurement, personal-data-processing | it devotes a section to informing buying decisions and proposes a Profile as the instrument for comparing suppliers
  - MAY APPLY | service-provider, personal-data-processing | a service provider is offered a Profile as the way to demonstrate the measures it has adopted to process data in line with contractual obligations
  - MAY APPLY | systems-engineering, personal-data-processing | it aligns its Target Profile with the phases of a system development life cycle and with the data life cycle
  - MAY APPLY | manufacturer, personal-data-processing | a manufacturer is named as an ecosystem role that may use a Target Profile to decide what capabilities to build into products
  - DOES NOT APPEAR RELEVANT | personal-data-processing, implementing-union-law | it is not law, it is not addressed to any jurisdiction, and it says so on its cover
  - REQUIRES SPECIALIST DETERMINATION | controller, personal-data-processing | it deliberately does not classify ecosystem roles and says an entity's role may instead be legally codified, so mapping it onto a legal role is work it hands back to the reader
versions:
  - Version 1.0 | current | 2020-01-16 | NIST CSWP, DOI 10.6028/NIST.CSWP.01162020, 41 pages
  - Version 1.1 initial public draft | in-development | 2025 | NIST CSWP 40 ipd; comments closed 2025-06-13; realigns with Cybersecurity Framework 2.0; **not published as final as at 2026-09-20**
supersedes:
superseded_by:
related_sources: [iso-iec-29100-2024, iso-31000-2018, external:NIST Cybersecurity Framework Version 1.1, external:NIST IR 8062, external:NIST SP 800-37 Rev. 2, external:NIST SP 800-39, external:OMB M-17-12, external:OECD Privacy Guidelines 2013]
researched: 2026-09-20
research_depth: full
---

# NIST Privacy Framework Version 1.0

## Source fact

SOURCE FACT. **The whole publication was read.** The PDF was obtained from the publisher at
`nvlpubs.nist.gov`, the full text extracted locally, and every section read: the Executive Summary,
clauses 1 to 3, the References, Appendix A with the Core in tabular form, Appendix B the Glossary,
Appendix C, Appendix D and Appendix E. Read on 2026-09-20.

SOURCE FACT. The identity. *NIST Privacy Framework: A Tool for Improving Privacy through Enterprise Risk
Management, Version 1.0*, dated 16 January 2020, published free of charge, DOI
10.6028/NIST.CSWP.01162020.

SOURCE FACT. **It disclaims legal force on its own cover page.** "The contents of this document do not have
the force and effect of law and are not meant to bind the public in any way."

SOURCE FACT. **Version 1.1 is a draft and not a publication.** NIST CSWP 40, initial public draft, comment
period closed 13 June 2025, described by the publisher as realigning the framework with Cybersecurity
Framework 2.0. As at 2026-09-20 the publisher's page says the final version is still to come. **Version 1.0
is therefore the current published text and no different document was substituted for it.**

SOURCE FACT. The three parts. Core, Profiles and Implementation Tiers. The Core is "a set of privacy
protection activities and outcomes", divided into Functions, Categories and Subcategories. A Profile is "a
selection of specific Functions, Categories, and Subcategories from the Core that an organization has
prioritized". Tiers "provide a point of reference on how an organization views privacy risk and whether it
has sufficient processes and resources in place to manage that risk."

SOURCE FACT. **The five Functions and their names.** Identify-P, Govern-P, Control-P, Communicate-P,
Protect-P. The suffix is explained in a footnote: the "-P" indicates the Function is from the Privacy
Framework, "in order to avoid confusion with Cybersecurity Framework Functions."

SOURCE FACT. **Their definitions.** Identify-P, "Develop the organizational understanding to manage privacy
risk for individuals arising from data processing." Govern-P, "Develop and implement the organizational
governance structure to enable an ongoing understanding of the organization's risk management priorities
that are informed by privacy risk." Control-P, "Develop and implement appropriate activities to enable
organizations or individuals to manage data with sufficient granularity to manage privacy risks."
Communicate-P, "Develop and implement appropriate activities to enable organizations and individuals to
have a reliable understanding and engage in a dialogue about how data are processed". Protect-P, "Develop
and implement appropriate data processing safeguards."

SOURCE FACT. **Three of the Core's identifiers carry no -P at all.** Table 1 lists DE, RS and RC with the
categories DE.AE, DE.CM, DE.DP, RS.RP, RS.CO, RS.AN, RS.MI, RS.IM, RC.RP, RC.IM and RC.CO. These are the
Cybersecurity Framework's Detect, Respond and Recover, taken into this table unchanged.

SOURCE FACT. **The Core marks the type of each borrowing with a glyph.** A legend distinguishes an element
that "aligns with the Cybersecurity Framework, but the text has been adapted" from one that "is identical
to the Cybersecurity Framework", and a complete crosswalk is held separately in the publisher's resource
repository.

SOURCE FACT. **Privacy risk is defined as likelihood and impact, borne by individuals.** "**Privacy Risk**
The likelihood that individuals will experience problems resulting from data processing, and the impact
should they occur."

SOURCE FACT. **Privacy risk assessment excludes responding, and privacy risk management includes it.**
"**Privacy Risk Assessment** A privacy risk management sub-process for identifying and evaluating specific
privacy risks." "**Privacy Risk Management** A cross-organizational set of processes for identifying,
assessing, and responding to privacy risks."

SOURCE FACT. **A privacy breach is defined in security terms, adapted from OMB M-17-12.** "**Privacy
Breach** The loss of control, compromise, unauthorized disclosure, unauthorized acquisition, or any similar
occurrence where (1) a person other than an authorized user accesses or potentially accesses data or (2) an
authorized user accesses data for an other than authorized purpose."

SOURCE FACT. **A privacy event may not have occurred.** "**Privacy Event** The occurrence **or potential
occurrence** of problematic data actions."

SOURCE FACT. The data vocabulary. "**Data Action** A system/product/service data life cycle operation,
including, but not limited to collection, retention, logging, generation, transformation, use, disclosure,
sharing, transmission, and disposal." "**Data Processing** The collective set of data actions."
"**Problematic Data Action** A data action that could cause an adverse effect for individuals." "**Data** A
representation of information, including digital and non-digital formats."

SOURCE FACT. **An individual can be a group.** "**Individual** A single person or a group of persons,
including at a societal level."

SOURCE FACT. The three privacy engineering objectives, adapted from NIST IR 8062. **Predictability**,
"Enabling reliable assumptions by individuals, owners, and operators about data and their processing by a
system"; **Manageability**, "Providing the capability for granular administration of data, including
alteration, deletion, and selective disclosure"; **Disassociability**, "Enabling the processing of data or
events without association to individuals or devices beyond the operational requirements of the system."
They sit in one table beside confidentiality, integrity and availability, which are labelled Security
Objectives.

SOURCE FACT. **Privacy risk is distinguished from compliance risk explicitly.** "Privacy risk assessments
help organizations distinguish between privacy risk and compliance risk. Identifying if data processing
could create problems for individuals, **even when an organization may be fully compliant with applicable
laws or regulations**, can help with ethical decision-making".

SOURCE FACT. **Ethics is invoked and then bounded, twice, in the same words.** "There is no objective
standard for ethical decision-making; it is grounded in the norms, values, and legal expectations in a
given society." The sentence appears as a footnote to the Executive Summary and again in clause 1.2.2.

SOURCE FACT. **The Core declares itself not a checklist.** "The Core is not a checklist of actions to
perform." "It is not obligatory to achieve an outcome in its entirety." A Profile may express partial
achievement, and the Core "is extensible", so an organization may add Functions, Categories and
Subcategories of its own.

SOURCE FACT. **It declares some of its own wording deliberately ambiguous.** Under the heading Scalability:
"Certain aspects of outcomes may be ambiguously worded. For example, outcomes may include terms like
'communicated' or 'disclosed' without stating to whom ... **The ambiguity is intentional** to allow for a
wide range of organizations with different use cases to determine what is appropriate or required in a
given context."

SOURCE FACT. **It declines to classify the roles it depicts.** "Although the Privacy Framework does not
classify ecosystem roles, an organization should review the Core from its standpoint in the ecosystem. An
organization's role(s) may be legally codified — for example, some laws classify organizations as data
controllers or data processors". Figure 8's entities are "intended to be notional classifications."

SOURCE FACT. The four Tiers are Partial (Tier 1), Risk Informed (Tier 2), Repeatable (Tier 3) and Adaptive
(Tier 4). **They are declared not to be the measure of success**: "successful implementation of the Privacy
Framework is based upon achieving the outcomes described in an organization's Target Profile(s) and not
upon Tier determination." Progression is "albeit not a compulsory one".

SOURCE FACT. Four risk responses are named: mitigating, transferring or sharing, avoiding, and accepting.
**Consent is classified as risk sharing**: "privacy notices and consent mechanisms are a means of sharing
risk with individuals".

SOURCE FACT. Five practices are named for the data processing ecosystem: determining privacy requirements;
enacting them through formal agreement; **communicating how those requirements will be verified and
validated**; verifying that they are met "through a variety of assessment methodologies"; and governing and
managing the above.

SOURCE FACT. **It cites ISO/IEC 29100:2011 and gives a free full-text address for it**, a
`standards.iso.org/ittf/PubliclyAvailableStandards` archive, in the same footnote as the OECD Privacy
Guidelines of 2013.

## Source summary

SOURCE SUMMARY. What the document is. A voluntary, jurisdiction-neutral tool for managing privacy risk as
part of enterprise risk, built to the shape of the Cybersecurity Framework so that the two can be used
together.

SOURCE SUMMARY. **Its subject is the problem an individual experiences, not the rule an organization
breaks.** Privacy risk is the likelihood of such problems and their impact; the thing that causes them is a
data action that could cause an adverse effect.

SOURCE SUMMARY. **It repeatedly refuses to be a compliance instrument.** No legal force, no checklist, no
required outcome, no obligatory Tier progression, no classification of roles, and an explicit statement
that privacy risk and compliance risk are different things.

SOURCE SUMMARY. What is not established here. The Subcategory-level text of the Core was read in the
publication; the crosswalk to the Cybersecurity Framework, the Privacy Risk Assessment Methodology and NIST
IR 8062 are separate documents and are not held.

## Applicability hints

APPLICABILITY HINT. **This document is free and was read in full.** Anything said about it here can be
checked against the publisher's own PDF at no cost.

APPLICABILITY HINT. **Version 1.1 is a draft.** A reader meeting a citation to "the NIST Privacy Framework"
dated after 2025 should check whether it means Version 1.0 or the CSWP 40 initial public draft; as at
2026-09-20 only Version 1.0 is published.

APPLICABILITY HINT. **A privacy breach here is a security-style occurrence.** Loss of control, compromise,
unauthorized disclosure or acquisition, unauthorized access, or authorized access for an unauthorized
purpose. **The same term in ISO/IEC 29100 means processing in violation of a requirement.** This is
recorded on the collisions page.

APPLICABILITY HINT. **A privacy event includes a potential occurrence.** A report of "privacy events" under
this vocabulary need not be a report of things that happened.

APPLICABILITY HINT. **Tier is not a score and the Core is not a checklist.** Both are stated in the
document. An assessment that ranks an organization by Tier, or counts achieved Subcategories, is using the
document against its own instructions.

APPLICABILITY HINT. **Compliance does not discharge it.** The document says problems for individuals can
arise while an organization is fully compliant with applicable law.

APPLICABILITY HINT. **It does not tell an entity which role it has.** Roles are notional here and may be
legally codified elsewhere.

## What it asks about

- **Obligation families.** None imposed. What the document asks for instead is a pair of Profiles, a
  prioritized action plan between them, and a Tier selected with reference to the Target Profile.
- **Distinctions it insists on.** Privacy risk against cybersecurity risk, with a named overlap.
  Privacy risk against compliance risk. Data action against problematic data action. Privacy risk
  assessment against privacy risk management. Current Profile against Target Profile. Privacy engineering
  objectives against security objectives.
- **Actors and responsibilities.** An ecosystem of notional roles — manufacturer, supplier or service
  provider, developer, business associates, public or government services, research and education,
  individuals, civil society — with the document declining to assign Core elements to any of them.
  Internally it names three levels: senior executive, business or process manager,
  implementation and operations.
- **Decisions it expects.** Which outcomes to prioritize; which Tier the organization's processes and
  resources support; which of four responses to make to an assessed risk; and, in procurement, which
  supplier's gaps against the Profile are acceptable.
- **Evidence and records.** Profiles are the artefact. A Current Profile is offered as a way "to report
  results or to compare with acquisition requirements", and the ecosystem practices include communicating
  how privacy requirements will be verified and validated, and verifying them by assessment.
- **Lifecycle and time.** Two lifecycles, deliberately aligned: the system development life cycle of plan,
  design, build or buy, deploy, operate and decommission, and the data life cycle of creation or
  collection, processing, dissemination, use, storage and disposition.
- **Review, correction and reassessment.** The Functions "should be performed concurrently and
  continuously" and "are not intended to form a serial path or lead to a static desired end state"; the
  Ready–Set–Go phases may be repeated non-sequentially.
- **External dependencies.** The Cybersecurity Framework, structurally and by direct inclusion of eleven of
  its Categories; NIST IR 8062 for the engineering objectives and the data vocabulary; OMB M-17-12 for the
  breach definition; NIST SP 800-37 and 800-39 for risk response and tolerance.
- **Assurance implications.** Whether an organization's privacy reporting is about problems individuals
  could experience or about rules the organization might have broken; and whether a supplier's privacy
  claims were expressed as a Profile that can be compared with the buyer's.

## Semantic reading

SEMANTIC READING. **A document that types its own borrowings at clause granularity, with a glyph.** The
Core marks each element either as aligned with the Cybersecurity Framework but adapted, or as identical to
it, and publishes a full crosswalk separately. Our reading is that **this is the wave's dominant structural
finding appearing inside a single document instead of between two.** The electrical cluster established,
nine independent ways, that relations between documents are typed and dated while this catalog's
`related_sources` is a flat, undated, untyped list. NIST does at the Subcategory level exactly what Annex
ZA does at the document level, and what a `[SOURCE: ...]` attribution does at the definition level. **Three
publishing traditions have now independently invented a notation for the type of a relation, and the
catalog has none.** The contrast with ISO 13381-1, which altered a definition it attributed to ISO 13372
and marked nothing, is sharp: NIST would have had a symbol for that.

SEMANTIC READING. **Privacy breach: a collision with both sides read, and it is now on the collisions
page.** NIST's definition is a security occurrence — loss of control, compromise, unauthorized disclosure
or acquisition, unauthorized access. [iso-iec-29100-2024](iso-iec-29100-2024.md) 3.11 makes it processing
in violation of a privacy safeguarding requirement, with no attacker, no loss and no disclosure required.
**Neither is a loose usage; each is defined, in a glossary, by a standards body, for the same two words.**
Our reading is that the divergence is a divergence of parent discipline and shows in the provenance: NIST's
is adapted from a federal security memorandum, ISO's sits in a clause built on privacy safeguarding
requirements. The previous item recorded this and did not add it to the page, because the page requires the
term to be treated in the Terminology of each entry cited and only one side had been read. **One item later
both sides are read and the bullet is written.** That is the discipline working as intended rather than a
delay.

SEMANTIC READING. **Three definitions of privacy risk, and only one says whose problem it is.** ISO 31000:
effect of uncertainty on objectives. ISO/IEC 29100: effect of uncertainty on privacy. NIST: "the likelihood
that **individuals** will experience problems resulting from data processing, and the impact should they
occur." Our reading is that NIST alone completes the substitution the ISO privacy committee began. ISO
29100 replaced *objectives* with *privacy*, which removes the organization from the definition without
putting anyone in its place; NIST names the bearer, names the form of the harm as a problem, and then makes
the organization's own exposure a **second, downstream** risk — the document's Figure 3 runs problem, to
individual impact, to organizational impact. **That ordering is the substance of the framework**, and it is
what "bringing privacy risk into parity with the enterprise risk portfolio" means here: not translating
privacy into organizational terms, but connecting the two while keeping them distinct.

SEMANTIC READING. **A third witness that assessment excludes deciding, and this one draws the line inside
its own glossary.** Privacy risk assessment is "a privacy risk management **sub-process** for identifying
and evaluating"; privacy risk management is "identifying, assessing, and **responding**". The risk
tradition and ISO 29100's privacy impact assessment agree. [iso-13372-2012](iso-13372-2012.md) stands
alone, defining risk assessment as balancing risk against cost and schedule and extending it to determining
a course of action. Our reading is that **the count is now three to one and the outlier is the one that
does not cite the risk tradition** — which supports the wave's earlier caution that shared ancestry, not
convergence, is what agreement among these documents usually shows.

SEMANTIC READING. **An event defined to include what has not happened.** "Privacy event: the occurrence or
potential occurrence of problematic data actions." Our reading is that this is not sloppiness but a
consequence of the framework's subject: the thing being managed is a possibility, and a vocabulary that
reserved *event* for actual occurrences would have no word for the object of the work. It is nevertheless
**a term that will be misread by anyone bringing an incident-management sense to it**, and the catalog has
that sense in its security section. It is the second term in two items where this document and the privacy
tradition around it use an incident word for something that need not have occurred.

SEMANTIC READING. **A source that declares its own ambiguity intentional, and says what the ambiguity
buys.** "Outcomes may include terms like 'communicated' or 'disclosed' without stating to whom ... The
ambiguity is intentional to allow for a wide range of organizations ... to determine what is appropriate
or required in a given context." Our reading is that this is the most direct challenge a source has put to
this catalog's working assumption. **The catalog's method treats unstated scope as a gap to record.** NIST
treats it as a design decision with a stated purpose, and the purpose is portability across contexts the
drafters cannot enumerate. It pairs with [iso-55000-2024](iso-55000-2024.md), which flags a homonym inside
its own vocabulary and declines to resolve it. **Two sources in three items have told the reader that a
looseness is deliberate** — which means a catalog that records every such looseness as a defect is
recording the wrong thing, and the distinction worth carrying is between an ambiguity a document knows
about and one it does not.

SEMANTIC READING. **Three postures on roles, in three documents this tradition holds.** GDPR assigns
obligations by role and the role determines what is owed. ISO/IEC 29100 defines four roles and assigns
nothing. NIST depicts eight roles, calls them notional, **assigns no Core element to any of them**, and
says roles "may be legally codified" elsewhere. Our reading is that these are three positions on the same
question — whether a role is a fact about an entity or a conclusion about an entity — and that the
catalog's `applicability` tokens quietly take the first position by naming `controller` and `processor` as
conditions a reader can check. **NIST's refusal is the case that shows the token is doing more work than it
admits.**

SEMANTIC READING. **Consent classified as a means of sharing risk with individuals.** It appears in a list
beside contracts, under the heading of transferring or sharing risk. Our reading is that this is a strong
claim stated in passing: in the European legal tradition consent is a lawful basis, a permission that makes
processing lawful; here it is a mechanism that moves risk onto the person who gives it. **The pack's own
literature is about precisely this** — Solove on privacy self-management and the consent dilemma is one of
the remaining rows of this tradition, and this framework states the position his argument attacks, without
argument and without noticing it is contested.

SEMANTIC READING. **A route to the previous item's unread clauses, found in this item's footnotes.** NIST
cites ISO/IEC 29100:2011 with a `standards.iso.org/ittf/PubliclyAvailableStandards` address — ISO's own
free archive of publicly available standards, which serves the complete text, not the browsing platform's
informative extract. The gap recorded one item ago was clause 5 of ISO/IEC 29100, the eleven privacy
principles, **not readable although the standard costs nothing**. Our reading is that the browsing platform
is not the only free route a publisher offers, and that **a missing text should be looked for in the
footnotes of the documents that cite it** before it is recorded as unobtainable. This is recorded as
method; acting on it belongs to the ISO/IEC 29100 entry and not to this one.

**Correction, 2026-09-20, entered the same day the paragraph above was written.** The route was tried and
**it does not work.** The address answers with the site's index page rather than the archive, and that page
states that the deliverables previously available there are now available at no charge on the ISO and IEC
webstores. **ISO retired its publicly-available-standards site and moved the free deliverables into the
store**, where obtaining one means accepting a licence agreement. The paragraph above is left standing
because its method is still right — the footnote was worth following, and following it established
something true — but **its conclusion was wrong within the hour, and the reason is instructive**: a
citation records the route that existed when the citing document was written. NIST's footnote is from
January 2020 and has not aged well, exactly as the withdrawn IEC `preview/info_*.pdf` addresses this wave
met earlier have not. **A dead free-access address in a live document is not an error in that document; it
is the ordinary decay of a reference**, and a catalog that follows citations must expect it and date what
it finds.

## Assurance questions

- When your organisation reports a privacy breach, does it mean an unauthorized access or a processing
  that violated a requirement? Two published vocabularies give the two different answers.
- Does your privacy reporting describe problems individuals could experience, or rules the organisation
  might have broken? This framework says those are different things and that compliance does not settle the
  first.
- Where a privacy event is logged, did it occur, or could it have occurred? The definition covers both.
- Is a Tier being used as a score? The document says success is measured by the Target Profile and not by
  Tier determination.
- Is the Core being used as a checklist? The document says it is not one and that partial achievement of an
  outcome is expressible.
- Where privacy requirements were placed on a supplier, was it agreed how they would be verified and
  validated, and by what method?
- Where consent was obtained, was it treated as a permission or as a way of moving risk onto the person who
  gave it? This framework lists it under sharing risk.
- Which version is cited? Version 1.1 is an initial public draft and was not final as at 2026-09-20.

## Specialist questions

- The crosswalk between this framework and the Cybersecurity Framework is a separate resource and is not
  held, so which Subcategories are identical and which are adapted was read only from the glyphs in the
  publication.
- NIST IR 8062 and the Privacy Risk Assessment Methodology, which carry the illustrative catalog of
  problems, are cited and not held.
- What Version 1.1 changes, beyond the publisher's statement that it realigns with Cybersecurity Framework
  2.0, was not established.
- Whether the eleven Categories taken from the Cybersecurity Framework without a -P suffix are intended to
  be read in their cybersecurity sense unchanged was not stated in anything read.
- How the four Tier descriptions in Appendix E differ from the Cybersecurity Framework's Tiers was not
  compared.

## Terminology

- **privacy risk** the likelihood that individuals will experience problems resulting from data processing,
  and the impact should they occur.
- **privacy risk assessment** a sub-process of privacy risk management, for identifying and evaluating
  specific privacy risks; **privacy risk management** is identifying, assessing and responding.
- **privacy breach** the loss of control, compromise, unauthorized disclosure or acquisition, or a similar
  occurrence of unauthorized access, or access by an authorized user for an unauthorized purpose. **In
  ISO/IEC 29100 the same term means processing in violation of a privacy safeguarding requirement.**
- **privacy event** the occurrence or potential occurrence of problematic data actions.
- **data action** a system, product or service data life cycle operation, from collection to disposal;
  **data processing** the collective set of data actions; **problematic data action** a data action that
  could cause an adverse effect for individuals.
- **individual** a single person or a group of persons, including at a societal level.
- **privacy requirement** a specification for system, product or service functionality to meet
  stakeholders' desired privacy outcomes; **privacy control** the administrative, technical and physical
  safeguards employed to satisfy privacy requirements.
- **predictability**, **manageability**, **disassociability** the three privacy engineering objectives,
  placed beside confidentiality, integrity and availability as security objectives.
- **Core**, **Profile**, **Implementation Tier** the three parts; a Profile is a prioritized selection from
  the Core, Current or Target; the Tiers are Partial, Risk Informed, Repeatable and Adaptive.
- **lineage** in this glossary, the history of processing of a data element, including point-to-point data
  flows and the data actions performed on it. **This catalog uses the same word for a document's chain of
  editions.**

## Pack relationships

`data-protection-purpose-limitation.md` cites this source and its register row records that two vocabulary
rows rest on it and that it carries the risk-based tradition the pack notes. The pack's own account of the
US usage — "individual (NIST, US usage)" — is confirmed: *individual* is the glossary term, and its
definition extends to a group of persons at a societal level, which is a wider reading than the word alone
suggests.

**Three positions this entry puts to the pack**, none of them acted on here. That the framework treats
consent as a means of sharing risk with individuals, which the pack's Solove row is about. That privacy
risk and compliance risk are stated to be different, with problems arising under full legal compliance —
a claim about the limits of the instrument the pack is built on. That the framework declines to classify
roles, where the pack's vocabulary rows assume them.

**Nothing in any pack was changed.**

## Provenance

The publication was downloaded from the publisher at
`https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.01162020.pdf` on 2026-09-20, its text extracted locally,
and read in full. Every quotation above is from that text.

The status of Version 1.1 was taken from the publisher's own pages, `www.nist.gov/privacy-framework` and
the CSRC record for NIST CSWP 40, on the same day: an initial public draft with a comment period that
closed on 13 June 2025 and no final publication.

**A note on method, recorded because it changed how this item was worked.** The first attempt to read the
document was a fetch-and-summarize call, which returned a confident and wrong answer: it gave the title and
date as August 2023, the series as an SP 1800 number, and the five Functions as Govern-P, Map-P, Protect-P,
Detect-P and Respond-P. **None of those is in the document.** The correct Functions are Identify-P,
Govern-P, Control-P, Communicate-P and Protect-P, and the names the summarizer produced are the
Cybersecurity Framework 2.0 Functions with a suffix added. The error was caught because the same call saved
the PDF, which was then read directly. **A summarizing layer over a document is a secondary description and
is recorded as one**; this entry rests on the extracted text alone.

## Known gaps

- The crosswalk to the Cybersecurity Framework, published separately, is not held.
- NIST IR 8062 and the Privacy Risk Assessment Methodology are cited and not held.
- Version 1.1's changes are not established; only that it is a draft.
- The Appendix E Tier descriptions were located but not compared clause by clause with the Cybersecurity
  Framework's.
