---
id: iso-iec-ieee-15288-2023
lineage: iso-iec-ieee-15288
title: ISO/IEC/IEEE 15288:2023, Systems and software engineering, System life cycle processes
issuer: ISO/IEC JTC 1/SC 7 with the Software and Systems Engineering Standards Committee of the IEEE Computer Society
identifier: ISO/IEC/IEEE 15288:2023
edition: second edition, May 2023
status: current
status_checked: 2026-09-13
type: technical-standard
type_confidence: ambiguous
obligation_basis:
  - voluntary-guidance | when an organisation adopts the process framework on its own initiative
  - contractual-or-certification | when an acquisition agreement names the standard as the agreed process basis
  - presumption-or-safe-harbour | when a process assessment or a customer audit uses it as the process reference model named in clause 5.11
jurisdiction: [international]
text_availability: paywalled
url: https://www.iso.org/standard/81702.html
packs:
  - requirements-verification | supplied the process framing and the same verification and validation definitions the pack takes from ISO 9000, behind standpoint 2 | prior familiarity plus a secondary summary; the pack reported that the body-of-knowledge pages refused the fetch
topics: [systems-engineering, life-cycle-processes, verification, validation, requirements, process-reference-model, acquisition-and-supply]
applicability:
  - LIKELY RELEVANT | systems-engineering, project-delivery | clause 1 applies the document to the full life cycle of systems and to organisations in their roles as both acquirers and suppliers
  - MAY APPLY | supplier, procurement, contractual-requirement | the introduction describes a mode in which acquirer and supplier select, negotiate and agree the processes through an agreement
  - MAY APPLY | software-development | the introduction directs a reader to ISO/IEC/IEEE 12207 where software is the predominant element of interest, so which of the two applies is a fact about the system, not about the project
  - REQUIRES SPECIALIST DETERMINATION | contractual-requirement, certification-sought | clause 4 separates full conformance from tailored conformance, and which one a conformance claim rests on is settled between the claimant and the party relying on it
versions:
  - ISO/IEC/IEEE 15288:2023 | current | 2023-05 | second edition, 116 pages, stage 60.60
  - ISO/IEC/IEEE 15288:2015 | withdrawn | 2015-05 | first edition, cancelled and replaced by the second edition
supersedes: external:ISO/IEC/IEEE 15288:2015
superseded_by:
related_sources:
  - external:iso-iec-ieee-29148-2018
  - external:incose-se-handbook-2023
  - external:nasa-se-handbook-2016
  - external:ieee-1012-2016
researched: 2026-09-13
research_depth: partial
---

# ISO/IEC/IEEE 15288:2023, Systems and software engineering, System life cycle processes

## Source fact

SOURCE FACT. The identifier is ISO/IEC/IEEE 15288:2023. ISO's own catalogue record gives edition 2, publication date 2023-05, stage 60.60 International Standard published, 116 pages, ICS 35.080, technical committee ISO/IEC JTC 1/SC 7. The IEEE Standards Association record for the same document gives board approval 2023-03-30 and publication 2023-05-16, sponsored by C/S2ESC, working group WG_LCP.

SOURCE FACT. The foreword, read on ISO's Online Browsing Platform, states that the document was prepared by ISO/IEC JTC 1/SC 7 in cooperation with the IEEE Computer Society under the Partner Standards Development Organization agreement, and that "This second edition cancels and replaces the first edition (ISO/IEC/IEEE 15288:2015), which has been technically revised." ISO's life-cycle panel shows the 2015 edition as withdrawn.

SOURCE FACT. The foreword lists the main changes: improvements to selected technical processes including business or mission analysis, system architecture definition, system analysis, implementation, integration, operations and maintenance; improvements to selected technical management processes including risk management and configuration management; updates to clause 5 on key concepts; new clause 5 content on concept and system definition; updated terms and definitions; and a new annex on model-based systems engineering.

SOURCE FACT. The table of contents shown on the Online Browsing Platform gives clause 4 Conformance (4.1 intended usage, 4.2 full conformance, 4.3 tailored conformance), clause 5 Key concepts and their application (including 5.10 assurance and quality characteristics and 5.11 process reference model), clause 6 System life cycle processes with four groups (6.1 agreement processes, 6.2 organizational project-enabling processes, 6.3 technical management processes, 6.4 technical processes) and Annex A Tailoring process.

SOURCE FACT. Clause 2 states that there are no normative references. The scope states that the document does not prescribe a life cycle model, development methodology, method, modelling approach or technique, and that information item content is addressed by ISO/IEC/IEEE 15289 rather than here.

Type classification note. The type is recorded as `technical-standard` with `type_confidence: ambiguous`. The first reading is technical-standard: the document is sold as an International Standard, carries a conformance clause and a process reference model, and is written in the requirements register of a standard. The second reading is framework: it describes processes to be selected, tailored and adapted rather than a pass or fail assessment, and no accredited certification scheme assesses an organisation against it in the way one exists for a management-system standard. What would settle the question is evidence of how conformance claims under clause 4 are actually relied on in practice, which we do not hold.

## Source summary

SOURCE SUMMARY. The standard sets out a common framework of process descriptions for the life cycle of human-made systems, with a vocabulary attached. It says what each process is for and what outcomes it produces, and it deliberately leaves out how any of it is done.

SOURCE SUMMARY. Processes sit in four groups: agreement processes, organizational project-enabling processes, technical management processes and technical processes. The technical process group is the one the requirements-verification tradition draws on. A secondary listing of the 2023 contents, from a standards reseller and labelled as such, names the technical processes as business or mission analysis, stakeholder needs and requirements definition, system requirements definition, system architecture definition, design definition, system analysis, implementation, integration, verification, transition, validation, operation, maintenance and disposal. ISO's own foreword independently names business or mission analysis, system architecture definition, system analysis, implementation, integration, operations and maintenance among the technical processes revised in this edition. We did not read clause 6 itself, so the subclause numbers of the individual technical processes are not recorded here.

SOURCE SUMMARY. Verification and validation are separate technical processes with separate referents, and the standard imports the ISO 9000 definitions for both. Clause 3.55 defines verification as "confirmation, through the provision of objective evidence, that specified requirements have been fulfilled", with a note adding that the system was built right. Clause 3.54 defines validation as "confirmation, through the provision of objective evidence, that the requirements for a specific intended use or application have been fulfilled", with a note adding that the right system was built. Both cite ISO 9000:2015 as the modified source.

SOURCE SUMMARY. Clause 4 offers two ways to claim conformance. Full conformance requires the declared set of processes to be achieved in full. Tailored conformance applies when the processes have been tailored using Annex A. The standard also describes itself as usable by process assessors as a process reference model.

## Applicability hints

APPLICABILITY HINT. The trigger is in clause 1 and in the introduction, not in the title. Clause 1 applies the document to the full life cycle of systems, to one-of-a-kind and mass-produced systems alike, to stand-alone and embedded systems, and to organisations acting as acquirer, supplier or both. An organisation that builds or buys engineered systems and has any agreement about how that work is organised is within the space the scope describes.

APPLICABILITY HINT. The introduction names the mode that matters most for a contract: acquirer and supplier use the document to develop an agreement, and the processes are then selected, negotiated, agreed and performed. Whether such an agreement exists, and what it names, is a document a reader has to go and find.

APPLICABILITY HINT. The introduction also draws a boundary a software model cannot draw for itself. Where software is the predominant system or element of interest, the introduction directs the reader to ISO/IEC/IEEE 12207 instead, noting that both documents share a process model and most activities. Deciding which document governs is a judgement about the system, and it changes which standard a verification argument should be written against.

APPLICABILITY HINT. Clause 4 is where a claim can go wrong quietly. Full conformance and tailored conformance are different claims about different things, and a project that says it follows the standard has said nothing until it says which. We do not have the text of clause 4, only its clause titles.

## What it asks about

- **Obligation families.** Establishing and agreeing a set of life cycle processes; running the agreement, organizational, technical management and technical process groups; tailoring, and declaring what was tailored; producing the outcomes each process is defined to produce.
- **Distinctions it insists on.** Verification against specified requirements versus validation against a specific intended use. Acquirer versus supplier, as roles rather than organisations. Process purpose versus process outcome, defined separately in clauses 3.29 and 3.30. Iteration, defined as repeating a process at the same level of system structure, versus recursion, defined as repeating it at successive levels. Full conformance versus tailored conformance.
- **Actors and responsibilities.** Acquirer, supplier, stakeholder, customer, user, operator and organization are all defined terms in clause 3. Obligations attach to the party that has agreed the process set, which the standard leaves the agreement to fix.
- **Decisions it expects.** Which processes apply; what to tailor and on what grounds; which conformance claim to make; whether this system is governed by 15288 or by 12207; when a baseline is set, given that clause 3.8 defines a baseline as a formally approved version fixed at a specific time.
- **Evidence and records.** Objective evidence is the hinge of both the verification and the validation definitions. The standard explicitly declines to specify information items, pointing at ISO/IEC/IEEE 15289 instead, so what has to exist afterwards is set by another document.
- **Lifecycle and time.** Conception, development, production, utilization, support and retirement. Clause 3.38 defines retirement for a system as withdrawal of active support, replacement, upgrade, or final decommissioning and disposal. Processes may be applied iteratively, concurrently and recursively, so sequence is not assumed.
- **Review, correction and reassessment.** Clause 3.7 defines audit as an independent examination of work products against specifications, standards, contractual agreements or other criteria. Configuration management and risk management are named in the foreword as technical management processes improved in this edition.
- **External dependencies.** ISO/IEC/IEEE 12207 for software-predominant systems; ISO/IEC/IEEE 15289 for information item content; ISO/IEC/IEEE 29148 for requirements engineering, from which clause 3.36 takes the definition of a requirement; ISO 9000:2015 for verification, validation, quality assurance, quality characteristic and product. The introduction states compatibility with ISO 9001, the ISO/IEC 20000 series, the ISO/IEC 19770 series and ISO/IEC 27000, without adopting them.
- **Assurance implications.** The standard offers itself as a process reference model for process assessment, and clause 4 gives two conformance claims. Checking is by assessment or audit against a declared process environment, not by certification of the system.

## Semantic reading

SEMANTIC READING. The distinction this source pushes hardest into a model is that verification and validation are not two strengths of the same check. They are two relations with different right-hand sides: one to a specified requirement, one to an intended use. A model that stores a single conformity flag against a requirement cannot express the case the requirements-verification pack builds its second standpoint on, where every requirement is met and the system still fails in use.

SEMANTIC READING. Objective evidence sits inside both definitions, which suggests that a conclusion is not the same object as the evidence that supports it. Our reading is that a model following this source records the evidence, the requirement version it was evaluated against, and the conclusion, as three things that can be withdrawn independently. The requirements-verification pack already holds that position in its third standpoint, and states it more sharply than this standard does.

SEMANTIC READING. Iteration and recursion are defined as different operations on the same process, one at the same level of structure and one at successive levels. This suggests that a model of process execution needs a level as well as a time, or it will be unable to tell a repeat from a descent.

SEMANTIC READING. Baseline is defined as a formally approved version fixed at a specific time, which makes it an event with an author rather than a property of a document. The requirements-verification pack takes the same view in its eighth standpoint and goes further, refusing to honour a requirement reference without a version.

SEMANTIC READING. Acquirer and supplier are roles, and the standard applies to an organisation in both at once. A model that attaches obligations to organisations rather than to roles will collapse a case the standard treats as ordinary.

SEMANTIC READING. The standard declines to name information items and points elsewhere. Our reading is that a catalog entry should therefore not be mined for a records model. What has to exist is set by ISO/IEC/IEEE 15289 and by whatever the agreement says, and treating this standard as the authority on records would be a mistake about where the obligation lives.

## Assurance questions

ASSURANCE QUESTION. Which conformance claim does this project make under clause 4, full or tailored, and if tailored, where is the record of what was tailored and who approved it?

ASSURANCE QUESTION. Is this system governed by ISO/IEC/IEEE 15288 or by ISO/IEC/IEEE 12207, who decided, and what changed as a result of that decision?

ASSURANCE QUESTION. For each verification conclusion the project holds, what specified requirement, at what version, was it a conclusion about, and where is the objective evidence?

ASSURANCE QUESTION. Where does the project record validation results separately from verification results, and can it show a case where the two disagreed?

ASSURANCE QUESTION. Which agreement names the process set for this work, who are the acquirer and the supplier under it, and does any party hold both roles?

ASSURANCE QUESTION. Where is the information item content for this project specified, given that this standard refers that question to ISO/IEC/IEEE 15289?

## Specialist questions

SPECIALIST QUESTION. Whether a conformance claim under clause 4 is sustainable for a given project is a question for a process assessor or a lead assessor competent in the ISO/IEC 33000 family, because it turns on assessing a declared and established process environment against the standard, which is an examination of the organisation rather than a reading of the text.

SPECIALIST QUESTION. Whether the acquisition agreement actually incorporates this standard, and with what consequence for breach, is a question for a lawyer or a contract manager, because the answer lies in the contract's incorporation clauses and not in the standard.

SPECIALIST QUESTION. Whether a quality manager can rely on this standard's compatibility statement with ISO 9001 for a given certified management system is a question for that quality manager and, where a certificate is in issue, for the certification body, because compatibility asserted in an introduction is not a scope decision by a certification body.

## Terminology

- **Verification.** Clause 3.55: confirmation, through objective evidence, that specified requirements have been fulfilled. The note adds that the system was built right. Taken from ISO 9000:2015, 3.8.12, modified.
- **Validation.** Clause 3.54: confirmation, through objective evidence, that the requirements for a specific intended use or application have been fulfilled. The note adds that the right system was built. Taken from ISO 9000:2015, 3.8.13, modified.
- **Requirement.** Clause 3.36: a statement which translates or expresses a need and its associated constraints and conditions. Taken from ISO/IEC/IEEE 29148:2018, 3.1.19, with the notes removed.
- **Evidence.** The word appears only inside the phrase objective evidence, in clauses 3.54 and 3.55. This source does not define evidence on its own.
- **Traceability.** Clause 3.52: a discernible association among two or more logical entities, such as requirements, system elements, verifications or tasks. Taken from ISO/IEC TR 29110-1:2016 with "discernible" added. Note that verifications are entities that can be traced to, which is not the same as a verification being a status.
- **Audit.** Clause 3.7: an independent examination of a work product or set of work products to assess compliance with specifications, standards, contractual agreements or other criteria.
- **Assurance.** Clause 3.34 defines quality assurance as the part of quality management focused on providing confidence that quality requirements will be fulfilled, taken from ISO 9000:2015. Clause 5.10 is titled assurance and quality characteristics. We did not read clause 5.10.
- **Risk.** Clause 3.39: the effect of uncertainty on objectives, taken from ISO Guide 73:2009, with notes stating that an effect is a deviation from the expected, positive or negative, and that a positive effect is also known as an opportunity.
- **Confidence.** Used in the quality assurance definition at clause 3.34 and in the validation note at clause 3.54, where gaining confidence that a system can accomplish its intended use is what validation activities are for. Not defined as a term in its own right.
- **Requirement, conformity.** Clause 4 uses conformance, not conformity, and applies it to a process environment or a project rather than to a product. This is a different object from the ISO 9000 sense of conformity as fulfilment of a requirement by a product.
- **Ownership.** Not a defined term. The standard defines acquirer, supplier, customer, user, operator and stakeholder instead, and leaves ownership of a requirement unaddressed.
- **Decision.** Decision management is named as a technical management process in secondary listings of clause 6.3. We did not read the clause and do not record a definition.

## Pack relationships

The requirements-verification pack cites this standard together with the 2015 edition. Its header states that the pack adopts the ISO/IEC/IEEE 15288 and 29148, INCOSE and NASA tradition with a certification flavour from DO-178C and ARP4754A. The inventory records the pack's use of it as supplying "the process framing and the same ISO 9000 definitions" behind standpoint 2, the standpoint that verification and validation answer different questions to different audiences.

This matters for how much weight the pack's reading carries. The pack itself recorded its fetch status for this source as prior familiarity plus a secondary summary, saying the body-of-knowledge pages refused the fetch. The pack therefore never read the clause it relies on either. What we can now add from the issuer is that the verification and validation definitions the pack attributes to this standard are in fact there, at clauses 3.55 and 3.54, and are imported from ISO 9000:2015 rather than invented here. The pack's statement that it adopts the ISO 9000 pair and that 15288 carries the same pair is confirmed at the level of the definitions.

Why this source rather than a neighbour. The pack could have taken its process framing from ISO/IEC/IEEE 12207, from the INCOSE handbook, or from a capability-maturity model. It named 15288 because its discipline is systems engineering rather than software engineering, and because the competing CMMI and IEEE 610 usage, in which validation means the check against specified requirements, is precisely the usage the pack records in section I and refuses to adopt. Choosing 15288 is choosing a side in that terminology collision.

## Provenance

Fetched in this session, 2026-09-13:

- `https://www.iso.org/standard/81702.html`, ISO's own catalogue record, retrieved through a browser after the plain fetch was refused with HTTP 403. Gave title, edition, publication date, stage, page count, ICS, committee, the abstract, and the life-cycle panel showing the 2015 edition withdrawn.
- `https://committee.iso.org/standard/81702.html`, the same record on ISO's committee host, which confirmed the catalogue facts.
- `https://www.iso.org/obp/ui#!iso:std:iso-iec-ieee:15288:ed-2:v1:en`, ISO's Online Browsing Platform preview. Gave the foreword in full, including the cancellation statement and the list of main changes, the introduction, clause 1 Scope in full, clause 2, the whole of clause 3 Terms, definitions and abbreviated terms, and the two-level table of contents. The definitions quoted in this entry come from that preview.
- `https://standards.ieee.org/ieee/15288/10424/`, the IEEE Standards Association record, which gave approval and publication dates, the sponsoring committee and working group, and the supersession of the 2015 edition.

Read only as a secondary summary:

- `https://standards.iteh.ai/catalog/standards/iso/4109ef6c-8070-4ebe-89d8-c45ae8413981/iso-iec-ieee-15288-2023`, a standards reseller's catalogue page. Used, and labelled at the point of use, for the enumeration of the fourteen technical processes in clause 6.4. The page carries an evidently machine-written overview section, so it is treated as weak support and is corroborated only where ISO's own foreword names the same processes.

Prior familiarity, unverified: none relied on in this entry.

Attempted and refused or unavailable:

- `https://www.iso.org/standard/81702.html` and the Online Browsing Platform both returned HTTP 403 to the plain fetch tool and were reached only through a browser.
- `https://blog.ansi.org/ansi/iso-iec-ieee-15288-2023-system-life-cycle-processes/` returned HTTP 403.
- `https://www.incose.org/about-systems-engineering/standards-policies/` returned HTTP 403.
- The ISO preview PDF at `https://cdn.standards.iteh.ai/samples/81702/...` downloaded but its contents page could not be extracted.

The normative text was not read. Clauses 4, 5 and 6, which contain the conformance provisions, the key concepts and every process description, are behind the paywall. Everything this entry says about those clauses is either a clause title, taken from the foreword's list of changes, or explicitly labelled as coming from a secondary listing.

## Known gaps

- The subclause numbers and exact titles of the individual technical processes in clause 6.4 were not established. Buying the standard, or reading a library copy, would establish them.
- The text of clause 4 on full and tailored conformance was not read, so we cannot say what a conformance claim requires. The same document would establish it.
- Clause 5.10, assurance and quality characteristics, was not read. It is the clause most likely to bear on how this source uses the word assurance, and our Terminology entry for assurance is therefore incomplete.
- Whether any certification or accreditation scheme assesses organisations against this standard, which is what would settle the `type_confidence: ambiguous` question, was not established. An accreditation body or a process assessor could answer it.
- A standards reseller's catalogue page carried a line referring to a 2026 national adoption of a 15288 edition. ISO's own record shows no later edition and no revision stage, so the line was disregarded. A check of ISO/IEC JTC 1/SC 7's work programme would confirm whether a revision is under way.
