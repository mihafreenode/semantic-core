---
id: nasa-se-handbook-2016
lineage: nasa-se-handbook
title: NASA Systems Engineering Handbook
issuer: National Aeronautics and Space Administration, Office of the Chief Engineer
identifier: NASA/SP-2016-6105 Rev 2
edition: Revision 2, 2016; it supersedes NASA/SP-2007-6105 Rev 1 of December 2007, which succeeded the first handbook of 1995. No Rev 3 was found on the publisher's own sites as at 2026-09-20
status: current
status_checked: 2026-09-20
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | it is a handbook, and the requirements it supports are in NPR 7123.1, the NASA Procedural Requirements document it repeatedly points to
  - conditionally-applicable | it is written for NASA programmes and projects and their contractors, and its process descriptions are the implementation guidance for NPR 7123.1
jurisdiction: [non-european]
text_availability: public
url: https://ntrs.nasa.gov/citations/20170001761
packs:
  - requirements-verification | cited for sections 4.2, 5.3, 5.4 and 6.5; the pack adopts the ISO, INCOSE and NASA tradition | the pack did not read it; all four cited sections were read here, with section 2.4 which the verification and validation sections point to
topics: [requirements-engineering, verification, validation, traceability, requirements-metadata, rationale, configuration-management, baseline, key-driving-requirement, concept-of-operations]
applicability:
  - LIKELY RELEVANT | systems-engineering, project-delivery | it is the systems engineering handbook of a major technical agency and describes seventeen common technical processes across a project life cycle
  - LIKELY RELEVANT | systems-engineering, software-development | the requirements definition, verification and validation processes it describes are the ones the requirements tradition in this catalog is built on
  - LIKELY RELEVANT | project-delivery, records-retention | clause 6.5 makes configuration management a life-cycle discipline over baselines, configuration items and their documentation
  - MAY APPLY | supplier, project-delivery | the configuration management plan is stated to have an external use, communicating the process to contractors and establishing consistent working relationships
  - MAY APPLY | safety-related-activity, systems-engineering | its stated objective is a system that accomplishes its purpose safely in the most cost-effective way considering performance, cost, schedule and risk
  - DOES NOT APPEAR RELEVANT | systems-engineering, certification-sought | it is a handbook and states no criteria to certify against; the requirements are in NPR 7123.1
  - REQUIRES SPECIALIST DETERMINATION | systems-engineering, project-delivery | it says the choice between a verification and a validation method "is based on engineering judgment as to which is the most effective way" to show conformance or intended operation
versions:
  - NASA/SP-6105 | superseded | 1995 | the first handbook
  - NASA/SP-2007-6105 Rev 1 | superseded | 2007-12 | the first revision
  - NASA/SP-2016-6105 Rev 2 | current | 2016 | the edition read
  - NASA/SP-2016-6105-SUPPL | current | 2017 | Expanded Guidance for NASA Systems Engineering, a companion in volumes, not held
supersedes: external:NASA/SP-2007-6105 Rev 1
superseded_by:
related_sources: [iso-iec-ieee-15288-2023, external:NPR 7123.1, external:SAE/EIA 649B, external:SAE/EIA-649-2]
researched: 2026-09-20
research_depth: partial
---

# NASA Systems Engineering Handbook, Rev 2

## Source fact

SOURCE FACT. **Free from the publisher.** The handbook is served by the NASA Technical Reports Server
without an account, as a 4 MB PDF, and also from NASA's own web pages. Downloaded and extracted on
2026-09-20.

SOURCE FACT. **Edition verified.** Revision 2 supersedes NASA/SP-2007-6105 Rev 1 of December 2007, which
succeeded the 1995 handbook. **No Revision 3 was found** on the publisher's own sites as at 2026-09-20.

SOURCE FACT. **What was read.** Section 2.4, Distinctions between Product Verification and Product
Validation; section 2.5 on cost effectiveness; **section 4.2 Technical Requirements Definition**, including
its inputs, its four process activities and its requirements metadata table; **section 5.3 Product
Verification** and **section 5.4 Product Validation**, their openings and process descriptions; and
**section 6.5 Configuration Management**, its description, its five elements and its account of baselines.
**All four sections the pack cites were read.** The rest of the handbook, which runs to seventeen
processes, thirteen appendices and a supplement, was not.

SOURCE FACT. **Verification and validation, defined against each other.** "**Verification** of a product
shows proof of compliance with requirements — that the product can meet each '**shall**' statement as
proven though performance of a test, analysis, inspection, or demonstration (or combination of these)."
"**Validation** of a product shows that the product accomplishes the intended purpose in the intended
environment — that it meets the expectations of the customer and other stakeholders".

SOURCE FACT. **Each relates back to a different document.** "Verification testing relates back to the
**approved requirements set** ... Validation relates back to the **ConOps document**."

SOURCE FACT. **The two questions, given twice in the handbook's own words.** "[T]he Product Verification
Process answers the critical question, '**Was the end product realized right?**' The Product Validation
Process addresses the equally critical question, '**Was the right end product realized?**'" And in 2.4:
"The question should be continually asked, '**Are we building the right product for our users and other
stakeholders?**'"

SOURCE FACT. **Validation is not confined to the end.** "Validation can be performed in each development
phase using **phase products (e.g., models)** and not only at delivery using end products", and "[i]t is
appropriate for verification and validation methods to differ between phases as designs advance."

SOURCE FACT. **The choice of method is judgement.** "The selection of the verification or validation method
is **based on engineering judgment** as to which is the most effective way to reliably show the product's
conformance to requirements or that it will operate as intended and described in the ConOps."

SOURCE FACT. **Verification testing is defined by its status, not only its content.** "Verification tests
are the **official 'for the record' testing** performed on a system or element to show that it meets its
allocated requirements or specifications including physical and functional interfaces", conducted "in a
**controlled environment to facilitate failure analysis**". Validation testing is "conducted under
**realistic conditions (or simulated conditions)** ... by typical users".

SOURCE FACT. **Requirements are validated too, in five steps.** "An important part of requirements
definition is the **validation of the requirements** against the stakeholder expectations, the mission
objectives and constraints, the concept of operations, and the mission success criteria." The five: "Are
the Requirements Written Correctly?"; "Are the Requirements Technically Correct?"; "Do the Requirements
Satisfy Stakeholders?"; "Are the Requirements Feasible?"; "**Are the Requirements Verifiable?** All
requirements should be stated in a fashion and with enough information that it will be possible to verify
the requirement after the end product is [built]".

SOURCE FACT. **Technical correctness is itself three tests.** Reviewers check that requirement statements
"(a) have **bidirectional traceability** to the baselined stakeholder expectations; (b) were formed using
**valid assumptions**; and (c) are **essential to and consistent with** designing and realizing the
appropriate product solution form".

SOURCE FACT. **A requirement is a sentence with one "shall".** "[T]he requirements should be defined in
acceptable 'shall' statements, which are **complete sentences with a single 'shall' per statement**."

SOURCE FACT. **Rationale is required and must be kept current.** "**Rationale** for the requirement should
also be captured to ensure the reason and context of the requirement is understood." It "should be kept up
to date" and include the **reason for the requirement** — "[o]ften the reason for the requirement is not
obvious, and it may be **lost if not recorded** as the requirement is being documented" — the
**assumptions** made, the **relationships** with expected operations, and the **design constraints**
imposed by decisions made as the design evolves, including why a stated method of implementation was
chosen.

SOURCE FACT. **A requirement record has seven named fields.** Table 4.2-2 lists as requirements metadata:
**Requirement ID**, giving "a unique numbering system for sorting and tracking"; **Rationale**; **Traced
from**, capturing "the bidirectional traceability between parent requirements and lower level (derived)
requirements and the relationships between requirements"; **Owner**, the "[p]erson or group responsible for
writing, managing, and/or approving changes"; **Verification method** — "test, inspection, analysis,
demonstration" — which "should be determined **as the requirements are developed**"; **Verification lead**;
and **Verification level**, "the level in the hierarchy at which the requirements will be verified (e.g.,
system, subsystem, element)."

SOURCE FACT. **A Key Driving Requirement is defined by impact, not by priority.** "Key Driving Requirements
(KDRs) ... are requirements that can have a **large impact on cost or schedule** when implemented. **A KDR
can have any priority or criticality.**"

SOURCE FACT. **The requirements received are not enough.** "[T]he team must **not rely solely on the
requirements received** to design and build the system. Communication and iteration with the relevant
stakeholders are essential to ensure a mutual understanding of each requirement. Otherwise, the designers
run the risk of misunderstanding and implementing an unwanted solution **to a different interpretation of
the requirements**."

SOURCE FACT. **The Systems Engineer's Dilemma, stated as four propositions.** "At each cost-effective
solution: To reduce cost at constant risk, performance must be reduced. To reduce risk at constant cost,
performance must be reduced. To reduce cost at constant performance, higher risks must be accepted. To
reduce risk at constant performance, higher costs must be accepted."

SOURCE FACT. **Configuration management, defined and justified.** "Configuration management is a management
discipline applied **over the product's life cycle** to provide visibility into and to control changes to
performance and functional and physical characteristics." It "ensures that the configuration of a product
is known and reflected in product information, that any product change is beneficial and is effected
without adverse consequences, and that changes are managed", and it "enables all stakeholders ... at any
given time in the life of a product, to **use identical data** for development activities and
decision-making."

SOURCE FACT. **Its five elements**, with NASA endorsing "the five configuration management functions and
the associated **37 underlying principles** defined within SAE/EIA-649-2": configuration management
planning, configuration identification, configuration change management, **Configuration Status Accounting
(CSA)**, and **configuration verification**.

SOURCE FACT. **A baseline is an agreed description at a point in time.** "The baseline identifies an
agreed-to description of attributes of a CI **at a point in time** and provides a known configuration to
which changes are addressed. Baselines are established by agreeing to (and documenting) the stated
definition of a CI's attributes. **The approved 'current' baseline defines the basis of the subsequent
change.**" NASA has **four baselines**, "each of which defines a distinct phase in the evolution of a
product design", the functional baseline being established at the System Design Review.

SOURCE FACT. **Configuration identification requires unique identifiers for both the item and its
documentation.** "Identification requires **unique identifiers for a product and its configuration
documentation**", and the activity includes selecting the Configuration Items, determining their associated
documentation, **determining the appropriate change control authority**, issuing the identifiers, releasing
the documentation and establishing the baselines.

SOURCE FACT. **The CM plan has an internal and an external use.** Internally "to guide, monitor, and
measure the overall CM process"; externally "to communicate the CM process to the contractors involved in
the program/project. It establishes consistent CM processes and working relationships."

SOURCE FACT. **Verification is tied to configuration control in both directions.** "Such specifications and
other design description documentation establish the configuration baseline of that product, which may
have to be modified at a later time. **Without a verified baseline and appropriate configuration controls,
such later modifications could be costly or cause major performance problems.**" The sentence appears in
both section 2.4 and section 5.3.

SOURCE FACT. Appendix C carries "guidance and a checklist on how to write good requirements" and appendix E
covers validating requirements; neither was read.

## Source summary

SOURCE SUMMARY. What it is. The systems engineering handbook of a technical agency, describing the
processes that implement NPR 7123.1 across a project life cycle, and the source of the verification and
validation vocabulary this catalog's requirements tradition uses.

SOURCE SUMMARY. **Verification is against the requirements set; validation is against the concept of
operations.** Two questions, two reference documents, two testing environments — controlled for the first,
realistic for the second.

SOURCE SUMMARY. **Requirements are themselves validated, in five steps**, one of which is whether they can
be verified at all.

SOURCE SUMMARY. **A requirement is a record with seven fields**, including the rationale, the bidirectional
trace, the owner, and the verification method, lead and level.

SOURCE SUMMARY. What is not established. Most of the handbook, including appendices C and E on writing and
validating requirements, and the multi-volume expanded guidance.

## Applicability hints

APPLICABILITY HINT. **Free, from the agency's own reports server.**

APPLICABILITY HINT. **It is a handbook, not the requirement.** The requirements are in NPR 7123.1, which it
points to throughout and which is not held here.

APPLICABILITY HINT. **Validation is not a delivery activity only.** It can be performed in each development
phase on phase products such as models.

APPLICABILITY HINT. **The verification method is fixed when the requirement is written**, not when the
test is planned: the metadata table says it "should be determined as the requirements are developed".

APPLICABILITY HINT. **A Key Driving Requirement is about cost and schedule impact and says nothing about
priority.**

APPLICABILITY HINT. **The five configuration management elements and thirty-seven principles are in
SAE/EIA-649-2**, which this handbook endorses and does not reproduce.

## What it asks about

- **Obligation families.** None imposed by the handbook. What it describes: define technical requirements
  as single-obligation statements with rationale; validate them; verify and validate the product; maintain
  baselines and control changes.
- **Distinctions it insists on.** Verification against validation, twice over — by reference document, by
  question asked, by testing environment. Requirements validation against product validation. Impact
  against priority, in the KDR. Functional, allocated, and the other baselines. Internal against external
  use of the CM plan.
- **Actors and responsibilities.** The requirement **owner**, the **verification lead**, the change control
  authority, the Center Configuration Management Organization, contractors, and "typical users" who conduct
  validation testing.
- **Decisions it expects.** Which verification or validation method — test, analysis, inspection,
  demonstration — by engineering judgement; at which level in the hierarchy a requirement is verified;
  which items are Configuration Items; where each baseline falls.
- **Evidence and records.** Requirements metadata with seven fields; configuration documentation with its
  own unique identifiers; Configuration Status Accounting; "official 'for the record'" verification tests.
- **Lifecycle and time.** Baselines mark "a distinct phase in the evolution of a product design"; rationale
  is to be kept up to date; verification and validation methods differ between phases.
- **Review, correction and reassessment.** Configuration change management and configuration verification
  are two of the five elements; the approved current baseline is the basis of the next change.
- **External dependencies.** NPR 7123.1 for the requirements; SAE/EIA 649B and SAE/EIA-649-2 for the
  configuration management principles; the expanded guidance supplement. None is held.
- **Assurance implications.** Whether a requirement's rationale was recorded when it was written; whether
  its verification method was chosen then; and whether the baseline a change was made against is known.

## Semantic reading

SEMANTIC READING. **A source that specifies the fields of a requirement record, and the catalog is a
requirement record.** Table 4.2-2 names seven: identifier, rationale, trace, owner, verification method,
verification lead, verification level. Our reading is that **three of them are about who will later have to
answer for the thing**, and that this is the handbook's distinctive contribution. A requirement here is not
a sentence; it is a sentence with an owner, a chosen method of proof, a named person to run the proof, and
a level of the hierarchy at which the proof will be taken. **The catalog's entry front matter has
identifier, provenance and a trace of sorts, and nothing corresponding to owner, method, lead or level** —
because a catalog entry is a description and a requirement is a commitment. **The difference is worth
naming: a corpus can record what a source says without anyone becoming answerable for it.**

SEMANTIC READING. **The verification method is chosen when the requirement is written, not when the test is
planned.** "[Verification method] should be determined **as the requirements are developed**." Our reading
is that this is the operational form of the fifth validation step — "Are the Requirements Verifiable?" —
and that the two together make **verifiability a property a requirement must have at birth**, not a problem
discovered at integration. It is the same move [Wachter and
Mittelstadt](wachter-mittelstadt-2019-reasonable-inferences.md) ask for in a different field, an **ex-ante
justification** rather than an ex-post challenge; and it is the opposite of what
[Solove](solove-2013-privacy-self-management.md) describes as the failure of consent regimes, where the
decision is taken at collection and the consequences arrive downstream. **Here the downstream test is named
upstream and by whom.**

SEMANTIC READING. **Rationale as the field that decays, and a source that says so.** "Often the reason for
the requirement is not obvious, and it may be **lost if not recorded as the requirement is being
documented**", and the rationale "should be kept up to date". Our reading is that this is the same
observation the wave has now made three times from outside: ISO 23081-1 attributing definitions to replaced
editions, ISO 22005 normatively citing a withdrawn one, and the diplomatics locator error. **Those are all
failures of a rationale nobody was keeping up to date.** NASA states the requirement to maintain it and
gives four categories of what it must contain — reason, assumptions, relationships, design constraints —
and the catalog's nearest equivalent is the `Provenance` and `Known gaps` sections, which record how a
thing was learned but not **why a choice in the entry was made**.

SEMANTIC READING. **Bidirectional traceability, and what the catalog has instead.** "Traced from ...
captures the bidirectional traceability between parent requirements and lower level (derived) requirements
and the relationships between requirements", and technical correctness requires "bidirectional traceability
to the baselined stakeholder expectations". Our reading is that **this is the typed, directed relation the
electrical cluster found missing nine ways** — a parent-child link that can be walked in both directions
and checked for completeness. The catalog's `related_sources` is a flat list with neither direction nor
type; `supersedes` and `superseded_by` are the one pair that is directed, and they were built for editions
rather than for derivation. **The requirements tradition has had the answer since before this catalog
existed, and it is a field pair plus a discipline of checking that both ends exist.**

SEMANTIC READING. **Two kinds of validation, and only one of them is in the catalog's collision on the
word.** Product validation asks whether the right product was built, against the ConOps. **Requirements
validation asks whether the requirements are correct, feasible and verifiable**, against stakeholder
expectations and mission success criteria, before anything is built. Our reading is that these are
different acts on different objects sharing a name inside one document, and the handbook does not remark on
it. **The second is much closer to what a corpus does**: reading a requirement and asking whether it is
well-formed, whether its assumptions hold and whether anyone could ever tell if it were met. **The
catalog's assurance questions are requirements validation performed on somebody else's requirements, after
the fact.**

SEMANTIC READING. **"Official 'for the record'" as a defining property of a test.** Verification tests are
"the official 'for the record' testing performed on a system or element", in a controlled environment;
validation testing is under realistic conditions by typical users. Our reading is that **the status of the
evidence, not the technique, is what distinguishes them** — the same test run twice can be a verification
test once and not the other time, depending on whether it was the one that counts. This is the
[records tradition's](duranti-guercio-1997-archival-bond.md) distinction between a document and a record
arriving in an engineering handbook: **an act becomes evidence by being designated as the one that will
stand.** The catalog's `## evidence` collision holds several senses and none of them is this one, where the
same activity is or is not evidence according to a prior decision about which run counts.

SEMANTIC READING. **A dilemma stated as four propositions, and it is a claim about a frontier.** "To reduce
cost at constant risk, performance must be reduced. To reduce risk at constant cost, performance must be
reduced. To reduce cost at constant performance, higher risks must be accepted. To reduce risk at constant
performance, higher costs must be accepted." Our reading is that the four are one proposition — **at a
cost-effective solution there is no free move** — and that the handbook is careful to say "**at each
cost-effective solution**", because away from the frontier "win-win" cases exist and it names them. **A
source that states its trade-off law and states the condition under which the law does not bind.** The
catalog's decision-analysis section holds instruments about choosing under uncertainty; this is the
compact statement of why choosing is necessary at all.

SEMANTIC READING. **The requirements received are not the requirements.** "[T]he team must not rely solely
on the requirements received ... Otherwise, the designers run the risk of misunderstanding and implementing
an unwanted solution **to a different interpretation of the requirements**." Our reading is that this is
the handbook's own admission that **a requirement document does not carry its meaning**, and that the
remedy it offers is not better writing but "[c]ommunication and iteration with the relevant stakeholders".
**That is the same conclusion the archival bond and the reasonable-inferences entries reach about records
and about assessments**: the artefact underdetermines the interpretation, and what closes the gap is a
relationship rather than a better artefact. **Three traditions, one finding, and this one is stated in a
box on page 63.**

## Assurance questions

- Does each requirement have a recorded rationale, and is it current? The handbook says the reason is often
  not obvious and is lost if not recorded when the requirement is written.
- Was the verification method chosen when the requirement was written, or when the test was planned?
- Who owns each requirement, who leads its verification, and at what level of the hierarchy is it verified?
  Those are three separate fields here.
- Can the trace be walked upward from a derived requirement to a stakeholder expectation, and downward
  again? The handbook asks for bidirectional traceability.
- Were the requirements themselves validated — written correctly, technically correct, accepted by
  stakeholders, feasible, and verifiable?
- Which baseline was a change made against, and who was the change control authority?
- Was a test the "official 'for the record'" one? That status, not the technique, is what makes it
  verification.

## Specialist questions

- **Most of the handbook was not read**, including appendix C's checklist for writing good requirements and
  appendix E on validating them, which sections 4.2 points to.
- NPR 7123.1, which carries the actual NASA requirements this handbook supports, is not held.
- SAE/EIA 649B and SAE/EIA-649-2, which carry the five configuration management functions and the
  thirty-seven principles NASA endorses, are not held.
- The Expanded Guidance supplement, NASA/SP-2016-6105-SUPPL, is a separate multi-volume document and is not
  held.
- The four baselines are named in a figure; only the functional baseline was read in text.

## Terminology

- **verification** proof of compliance with requirements — that the product can meet each "shall" statement
  — shown by test, analysis, inspection or demonstration; it relates back to the **approved requirements
  set** and asks "was the end product realized right?"
- **validation** proof that the product accomplishes the intended purpose in the intended environment; it
  relates back to the **ConOps** and asks "was the right end product realized?"
- **requirements validation** a separate act on the requirements themselves, in five steps ending with
  whether they are **verifiable**.
- **verification testing** the official "for the record" testing, in a controlled environment to facilitate
  failure analysis, against **validation testing** under realistic or simulated conditions by typical users.
- **rationale** the recorded reason, assumptions, relationships and design constraints behind a
  requirement, to be **kept up to date**.
- **requirements metadata** identifier, rationale, traced from, owner, verification method, verification
  lead, verification level.
- **Key Driving Requirement (KDR)** one with a large impact on cost or schedule; **it can have any priority
  or criticality**.
- **configuration management** a life-cycle discipline giving visibility into and control over changes to
  performance, functional and physical characteristics, in five elements: planning, identification, change
  management, **status accounting** and **configuration verification**.
- **baseline** an agreed-to description of a configuration item's attributes **at a point in time**, and the
  basis of the subsequent change.

## Pack relationships

`requirements-verification.md` cites sections **4.2, 5.3, 5.4 and 6.5**, and the register records that the
pack adopts the ISO, INCOSE and NASA tradition. **All four sections were read**, with section 2.4, which
5.3 and 5.4 both direct the reader to.

**What a reading adds.** The seven-field requirements metadata table, which names an **owner**, a
**verification lead** and a **verification level** alongside the method. The rule that the verification
method is determined **as the requirement is developed**. The five-step **validation of requirements**,
which is a different act from product validation and shares its name. The **KDR**, defined by cost and
schedule impact and explicitly independent of priority. And the box at section 4.2 saying the team must not
rely solely on the requirements received.

**Nothing in any pack was changed.**

## Provenance

Downloaded on 2026-09-20 from the NASA Technical Reports Server at
`https://ntrs.nasa.gov/api/citations/20170001761/downloads/20170001761.pdf`, a 4 MB PDF served without an
account, and converted to text locally. Every quotation above is from that text.

The edition was checked on the publisher's own sites before reading: Revision 2 supersedes Rev 1 of 2007,
and **no Revision 3 was found** as at 2026-09-20. The 2017 Expanded Guidance supplement is a companion
document rather than a revision.

The text is a clean digital PDF; a small number of table layouts extract with their column order disturbed,
and the requirements metadata table is one of them. **Its seven field names and their descriptions were
matched by reading the descriptions rather than by position**, and the entry states them in the order the
table gives.

## Known gaps

- Most of the handbook: the other thirteen common technical processes, the life-cycle chapter, and the
  appendices, including appendix C on writing good requirements and appendix E on validating them.
- NPR 7123.1.
- SAE/EIA 649B and SAE/EIA-649-2.
- NASA/SP-2016-6105-SUPPL, the Expanded Guidance.
- Three of the four baselines.
