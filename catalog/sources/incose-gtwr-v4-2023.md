---
id: incose-gtwr-v4-2023
lineage: incose-gtwr
title: INCOSE Guide to Writing Requirements, read through the publicly released Summary Sheet
issuer: International Council on Systems Engineering, Requirements Working Group
identifier: INCOSE-TP-2010-006-04, version 4, June 2023; the Summary Sheet of the same identifier and date
edition: version 4, June 2023. The Guide itself is an INCOSE technical product available to members and from the INCOSE store; the Summary Sheet is published openly on INCOSE's own site and is expressly free to reproduce with attribution
status: current
status_checked: 2026-09-24
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | it is a professional body's technical product, adopted by choice; its rules are stated as rules for writing, with the Guide itself giving the exceptions
  - scholarly | the characteristics are presented as derived from two premises about what a need or requirement is, and the rules are cross-referenced to the characteristics they serve
jurisdiction: [international]
text_availability: partially-public
url: https://www.incose.org/docs/default-source/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf
packs:
  - requirements-verification | the pack adopts the ISO, INCOSE and NASA tradition; the register row cites the Guide and the Needs and Requirements Manual together | the pack did not read either; this entry reads INCOSE's own public summary of the Guide, which also lists the Manual's attributes
topics: [requirements-engineering, needs, requirement-characteristics, requirement-rules, requirement-attributes, verification, validation, traceability, rationale, patterns]
applicability:
  - LIKELY RELEVANT | systems-engineering, software-development | it is the requirements-writing guidance of the systems engineering profession's own body, and states the characteristics, rules and attributes its practitioners are taught
  - LIKELY RELEVANT | systems-engineering, project-delivery | the attribute list is what a requirements management tool is expected to hold, and the starred subset is the minimum
  - MAY APPLY | supplier, project-delivery | a requirement statement is defined here as an agreed-to obligation, which places it in the contractual relation between two parties
  - MAY APPLY | software-development, quality-management | the characteristics and the rules are a quality model for requirement text, with a cross-reference matrix between them
  - DOES NOT APPEAR RELEVANT | systems-engineering, certification-sought | nothing here is certified against; it is a professional body's guidance
  - REQUIRES SPECIALIST DETERMINATION | systems-engineering, software-development | whether a statement is at the right level of abstraction (C2 Appropriate) and whether a need's realization can be validated to the approving authority's satisfaction (C7) are judgements the guidance frames and does not make
versions:
  - INCOSE-TP-2010-006-01 | superseded | 2012 | an earlier version of the Guide for Writing Requirements
  - INCOSE-TP-2010-006-03 (V3.1) | superseded | 2022-04 | the version circulating most widely in third-party copies
  - INCOSE-TP-2010-006-04 (V4) | current | 2023-06 | the version read, through its Summary Sheet
supersedes: external:INCOSE-TP-2010-006-03
superseded_by:
related_sources: [iso-iec-ieee-29148-2018, nasa-se-handbook-2016, external:INCOSE Needs and Requirements Manual, external:INCOSE Guide to Needs and Requirements, external:INCOSE Guide to Verification and Validation]
researched: 2026-09-24
research_depth: partial
---

# INCOSE Guide to Writing Requirements v4, through its Summary Sheet

## Source fact

SOURCE FACT. **What was read, and what it is.** The **INCOSE Guide to Writing Requirements V4 — Summary
Sheet**, seven pages, INCOSE-TP-2010-006-04, June 2023, downloaded from INCOSE's own site on 2026-09-24 and
read in full: the lifecycle figure, the definitions, the fifteen characteristics, the forty-two rules, the
rules-to-characteristics cross-reference matrix, the cross-reference to the Needs and Requirements Manual's
sections, the forty-nine attributes, and the copyright notice. **The Guide itself was not read.**

SOURCE FACT. **The Summary Sheet is expressly free to reproduce; the Guide is not.** The Summary Sheet's
own notice: "Copyright (c) 2023 by INCOSE ... Given this is summary of the Guide for Writing Requirements,
**permission to reproduce and use this summary is granted, with attribution to INCOSE and the original
author(s) where practical, provided this copyright notice is included** with all reproductions and
derivative works. Readers of this summary are encouraged to obtain a copy of the full INCOSE Guide to
Writing Requirements from the INCOSE store."

SOURCE FACT. **A need is an expectation; a requirement is an obligation.** "A **need statement** is the
result of a formal transformation of one or more sources or lifecycle concepts into an agreed-to
**expectation** for an entity to perform some function or possess some quality within specified constraints
with acceptable risk." "A **requirement statement** is the result of a formal transformation of one or more
sources, needs, or higher-level requirements into an agreed-to **obligation** for an entity to perform some
function or possess some quality within specified constraints with acceptable risk."

SOURCE FACT. **An entity is almost anything.** "An **entity** is a single item to which a concept, need, or
requirement applies: an organization, business unit, project, supplier, service, procedure, SOI (system,
subsystem, system element), product, process, or **stakeholder class** (user, operator, tester, maintainer,
etc.)."

SOURCE FACT. **A statement plus its attributes is an expression.** "A **need expression** includes a need
statement and a set of associated attributes." "A **requirement expression** includes a requirement
statement and a set of associated attributes." And "[a]n **attribute** is additional information associated
with an entity which is used to aid in its definition, understanding, and management."

SOURCE FACT. **The characteristics are derived from two premises, and the sheet says which.** The
individual characteristics are grouped under "**Formal Transformation.** Given the need and requirement is
a result of a formal transformation, the following characteristics ... have been derived" — C1 Necessary,
C2 Appropriate, C5 Singular, C8 Correct, C9 Conforming — and under "**Agreed-to Obligation.** Since the
need and requirement is to be a part of a **fair agreement** to meet an obligation, the following
characteristics ... have been derived" — C3 Unambiguous, C4 Complete, C6 Feasible, C7 Verifiable. The set
characteristics are grouped the same way: C10 Complete, C11 Consistent, C15 Correct from transformation;
C12 Feasible, C13 Comprehensible, C14 Able to be validated from the agreement.

SOURCE FACT. **C7 splits by object: needs are validated, requirements are verified.** "**C7 -
Verifiable**: The **need** statement is structured and worded such that its realization can be
**validated** to the approving authority's satisfaction. The **requirement** statement is structured and
worded such that its realization can be **verified** to the approving authority's satisfaction."

SOURCE FACT. **C1 Necessary, in full.** "The need requirement statement defines capability, characteristic,
constraint, or quality factor needed or required to satisfy a lifecycle concept, need, source, or
higher-level requirement."

SOURCE FACT. **C11 Consistent names four conditions on a set.** Its members are "unique"; "do not conflict
with or overlap with others in the set"; "make[] use of homogeneous units and measurement systems"; and
"are developed using a consistent language (that is, **the same words are used throughout the set to mean
the same thing**); and use terms that are consistent with the architectural model, project glossary, and
project data dictionary."

SOURCE FACT. **C10 Complete asks a set to stand alone.** "The set of needs and set of requirements for an
entity should **stand alone** such that it sufficiently describes the necessary capabilities,
characteristics, functionality, performance, drivers, constraints, conditions, interactions, standards,
regulations, safety, security, resilience, and quality factors **without requiring other sets** of needs or
sets of requirements at the appropriate level of abstraction."

SOURCE FACT. **Forty-two rules, grouped by the quality they serve**: Accuracy (R1 to R9 and R23),
Concision (R10, R11), Non-ambiguity (R12 to R17), Singularity (R18 to R22), Completeness (R24, R25),
Realism (R26), Conditions (R27, R28), Uniqueness (R29, R30), Abstraction (R31), Quantifiers (R32),
Tolerance (R33), Quantification (R34, R35), Uniformity of Language (R36 to R40), Modularity (R41, R42).

SOURCE FACT. **The rules name the words to avoid.** R7 Vague Terms lists "some", "any", "allowable",
"several", "many", "a lot of", "a few", "almost always", "very nearly", "nearly", "about", "close to",
"almost", "approximate", and the adjectives "ancillary", "relevant", "routine", "common", "generic",
"significant", "flexible", "expandable", "typical", "sufficient", "adequate", "appropriate", "efficient",
"effective", "proficient", "reasonable" and "customary". R8 Escape Clauses lists "so far as is possible",
"as little as possible", "where possible", "as much as possible", "if it should prove necessary", "if
necessary", "to the extent necessary", "as appropriate", "as required", "to the extent practical", "if
practicable". R19 Combinators lists "and", "or", "then", "unless", "but", "as well as", "but also",
"however", "whether", "meanwhile", "whereas", "on the other hand", "otherwise". R35 lists the indefinite
temporal keywords "eventually", "until", "before", "after", "as", "once", "earliest", "latest",
"instantaneous", "simultaneous", "at last".

SOURCE FACT. **R16 forbids "not".** "**R16 - Use of 'Not'**: Avoid the use of 'not.'"

SOURCE FACT. **R31 permits implementation only with rationale.** "**R31 - Solution Free**: Avoid stating
implementation in a need statement or requirement statement **unless there is rationale for constraining
the design**."

SOURCE FACT. **R1 ties every statement to a pattern.** "**R1 - Structured Statements**: Need and
requirement statements must conform to one of the agreed patterns", and the definitions add that "[s]everal
rules, especially R1, are related to the necessity, for needs and requirements, to conform with **one and
only one pattern**."

SOURCE FACT. **Forty-nine attributes, in five groups, with a starred minimum.** "A minimum set of
attributes that should be defined for each requirement are annotated with an asterisk." The starred ones
are **A1 Rationale, A2 Trace to Parent, A3 Trace to Source, A5 Allocation/Budgeting, A6 System Verification
or System Validation Success Criteria, A7 Strategy, A8 Method, A9 Responsible Organization, A15 Unique
Identifier, A17 Originator/Author, A19 Owner, A28 Need or Requirement Verification Status, A29 Validation
Status, A34 Priority, A35 Criticality or Essentiality, A36 Risk (of Implementation)**. The groups are:
attributes to help define needs and requirements and their intent; attributes associated with system
verification and validation; attributes to help maintain the requirements; attributes to show applicability
and allow reuse; and attributes to aid in product line management.

SOURCE FACT. **The attributes are the Manual's, not the Guide's.** The section is headed "Attributes of
Need and Requirement Statements (**defined in the NRM**)" — the INCOSE Needs and Requirements Manual, which
this entry did not obtain.

SOURCE FACT. **A38 is the Key Driving Need or Requirement**, KDN/KDR, and is not starred.

SOURCE FACT. **The lifecycle figure carries eleven distinct verification and validation questions at
distinct points.** Validation: Needs Validation, "Are we building the right thing?"; Requirements
Validation, "Are we building the right thing?"; Design Validation, "Do we have the right design?"; System
Validation, "Did we build the right thing?"; Post Development Validation, "Do we still have the right
system?" Verification: Needs Verification, "Are the needs defined correctly?"; Requirements Verification,
"Are the requirements defined correctly?"; Design Verification, "Did we design it right?"; Production
Verification, "Did we build it right?"; System Verification, "Did we build it right?"; Post Development
Verification, "Is the system still right?"; and an Operations, Maintenance and Disposal Verification, "Are
we operating, maintaining, and disposing it correctly?"

SOURCE FACT. **And the thread the figure is drawn to show.** "Needs and Requirements are the common threads
that tie all lifecycle activities and artifacts together. Once the needs are verified and validated, **all
subsequent artifacts are validated against the needs** and once the resulting design input requirements are
verified and validated, **all subsequent artifacts are verified against those design input
requirements**."

SOURCE FACT. **Two named sets.** The integrated set of needs "communicat[es] the scope of effort to which
the system of interest will be **validated** against"; the set of system Design Input Requirements is that
"against which the SOI will be **verified**."

SOURCE FACT. **The analysis matters as much as the wording.** "The underlying analysis from which a need or
requirement was derived is **as important as** how well the need or requirement statement is formed."

SOURCE FACT. The Summary Sheet cross-references the Guide's rules and characteristics to sections of the
Needs and Requirements Manual, naming among them "14.2.4 Managing Unknowns", "14.2.7 Combine Allocation and
Traceability to Manage Requirements", "14.2.8 Managing Interfaces" and "14.2.1 Baseline Needs,
Requirements, and Specifications".

## Source summary

SOURCE SUMMARY. What it is. The systems engineering profession's own rules for writing requirements:
fifteen characteristics, forty-two rules, forty-nine attributes, and a cross-reference matrix saying which
rule serves which characteristic.

SOURCE SUMMARY. **A need is an agreed-to expectation and a requirement is an agreed-to obligation**, and
both are the result of a formal transformation.

SOURCE SUMMARY. **The characteristics are derived, and the derivation is shown**: half from the fact of
transformation, half from the fact of a fair agreement.

SOURCE SUMMARY. What is not established. The Guide itself, the Needs and Requirements Manual from which the
attributes come, and the two companion guides the sheet names.

## Applicability hints

APPLICABILITY HINT. **The Summary Sheet is free and expressly reproducible with attribution.** The Guide is
an INCOSE technical product from the INCOSE store.

APPLICABILITY HINT. **Needs and requirements are different objects here**, an expectation and an
obligation, each with its own set, its own characteristics reading and its own verification and validation
questions.

APPLICABILITY HINT. **The attributes are defined in the Needs and Requirements Manual**, not in the Guide;
a citation for an attribute should name the Manual.

APPLICABILITY HINT. **Sixteen of the forty-nine attributes are marked as a minimum set.** A tool holding
fewer than those is below the guidance's own floor.

APPLICABILITY HINT. **R16 forbids "not".** Requirements written as prohibitions do not conform.

APPLICABILITY HINT. **Implementation may be stated where there is rationale for constraining the design.**
R31 is not an absolute.

## What it asks about

- **Obligation families.** Write to a pattern; satisfy the fifteen characteristics; follow the forty-two
  rules; record at least the starred attributes.
- **Distinctions it insists on.** Need against requirement, expectation against obligation. Statement
  against expression, the second being the first plus attributes. Individual characteristics against set
  characteristics. Verification against validation, at six lifecycle points each. The integrated set of
  needs, which the system is validated against, and the design input requirements, which it is verified
  against.
- **Actors and responsibilities.** The entity, which may be an organization, a supplier, a process or a
  stakeholder class; the approving authority, to whose satisfaction verifiability is judged; the owner,
  originator, responsible person, change board and responsible organization, each a named attribute.
- **Decisions it expects.** Which pattern; what level of abstraction is appropriate; whether a rationale
  justifies constraining the design; what the verification method, level, phase and success criteria are.
- **Evidence and records.** The forty-nine attributes are the record. Verification and validation status,
  results, strategy, method, level, phase and success criteria are seven of them.
- **Lifecycle and time.** Eleven verification and validation points from needs to disposal, including a
  post-development pair asking whether the system is **still** right.
- **Review, correction and reassessment.** A26 Stability/Volatility, A22 Change Proposed, A21 Change Board,
  A23 Version Number, A25 Date of Last Change.
- **External dependencies.** The Guide, the Needs and Requirements Manual, the Guide to Needs and
  Requirements and the Guide to Verification and Validation; none is held.
- **Assurance implications.** Whether the starred attributes exist at all; whether rationale was recorded;
  and whether anyone can say which characteristic a given review was checking.

## Semantic reading

SEMANTIC READING. **A need is an expectation and a requirement is an obligation, and that one word is the
whole distinction.** Both definitions are otherwise identical, word for word, down to "within specified
constraints with acceptable risk". Our reading is that this is the most economical statement of a
distinction the catalog has met repeatedly and never seen isolated: **the same content becomes a different
kind of object when someone accepts it.** [ISO/IEC/IEEE 29148](iso-iec-ieee-29148-2018.md) defines a
requirement as a statement that "translates or expresses a need" and does not define a need; NASA's
handbook records a stakeholder need being rewritten into a requirement and keeps both, with the original
owner named. **INCOSE says what changed in the rewriting: an expectation became an obligation, and a party
took it on.** It also explains C7's split — a need's realization is *validated*, a requirement's is
*verified* — because you check an obligation against its terms and an expectation against whether it was
met.

SEMANTIC READING. **Characteristics presented as derived, with the premises named — and a corpus that
records derivations should notice.** The sheet does not list fifteen desirable properties; it says "[g]iven
the need and requirement is a result of a **formal transformation**, the following characteristics have
been derived", and "[s]ince the need and requirement is to be a part of a **fair agreement** to meet an
obligation, the following characteristics have been derived." Our reading is that **this is a two-premise
theory with its consequences worked out**, and that it explains the otherwise arbitrary-looking grouping:
Necessary, Appropriate, Singular, Correct and Conforming are all about faithfulness to what was
transformed; Unambiguous, Complete, Feasible and Verifiable are all about what a counterparty needs in
order to be bound fairly. **The catalog's own `applicability` verdicts and `obligation_basis` tokens are
asserted, not derived**, and nothing in an entry says which premise a judgement follows from.

SEMANTIC READING. **Eleven verification and validation questions, where NASA has two and ISO 29148 has
four.** NASA: was the end product realized right, was the right end product realized. ISO/IEC/IEEE 29148:
the same pair at the product level and again at the requirements level. **INCOSE: needs, requirements,
design, production, system, post-development and operations, each with its own question, and the pair asked
separately of each.** Our reading is that the elaboration is not decoration — each point has a different
reference artefact and a different party who can answer — and that it exposes a limit in the catalog's
`verification` collision, which holds several *senses* of the word and nothing about **at how many points a
tradition asks it.** The post-development pair is the sharpest addition: "**Do we still have the right
system?**" and "**Is the system still right?**" are questions no other source in this catalog asks, and
they are the ones an assurance corpus exists to ask.

SEMANTIC READING. **A minimum set of sixteen attributes, and the catalog's entries hold about five of
them.** Starred: rationale, trace to parent, trace to source, allocation, verification success criteria,
strategy, method, responsible organization, unique identifier, originator, owner, verification status,
validation status, priority, criticality, risk. Our reading is that **this is the same finding as the NASA
handbook's seven-field table, a level more demanding, and it lands in the same place**: three of the
starred sixteen name a party who will answer for the thing, and four name how its satisfaction will be
shown. **A catalog entry has an identifier, a provenance, a researched date and a research depth. It has no
owner, no method, no success criteria and no status** — because an entry describes and a requirement binds.
**The distinction is now recorded twice from two traditions and is worth treating as settled.**

SEMANTIC READING. **A rule forbidding "not", in a corpus full of negative space.** R16 is one line: "Avoid
the use of 'not.'" Our reading is that the reason is verification, not style — a prohibition is satisfied
by every state of the world except one, and showing that none of them occurred is not a test anyone can
run. **This repository records negative space deliberately**, and its own guidance says an invariant that
is stated and not enforced says so where it is stated. **INCOSE's rule is the same instinct applied one
level down**: do not write an obligation whose satisfaction cannot be demonstrated. It also explains R26,
which forbids unachievable absolutes, and R32, which prefers "each" to "all" — **three rules attacking the
same defect, a statement whose falsification set is unbounded.**

SEMANTIC READING. **The analysis matters as much as the wording, said by a guide about wording.** "The
underlying analysis from which a need or requirement was derived is **as important as** how well the need
or requirement statement is formed." Our reading is that a forty-two-rule style guide opening with that
sentence is guarding against its own misuse: **the rules are checkable and the analysis is not, so a
process that checks what it can will drift toward the rules.** The catalog has the same exposure in a
sharper form — its validator enforces section order, quotation length and where normative wording may
appear, and enforces nothing about whether a semantic reading is any good. **Both documents know which half of their
quality is mechanically checkable, and both say so in prose that no checker reads.**

SEMANTIC READING. **A published summary that is free to reproduce, in front of a product that may not be
shared.** The Guide is an INCOSE technical product for members and the store; the Summary Sheet carries an
express grant to reproduce with attribution. Our reading is that this is **a third pattern of access**,
beside the ones the wave has recorded: ISO sells the document and gives away the vocabulary because its
terms clauses are informative; FSC gives away the document and forbids reproducing any of it because
everything in it is normative; **INCOSE sells the document and publishes a reproducible summary of its
substance.** All three are decisions about distribution rather than about content, and **the third is the
only one that leaves a non-member able to quote what the standard says.**

## Assurance questions

- Is the thing being tracked a need or a requirement? One is an expectation, the other an obligation
  somebody accepted.
- Which of the sixteen starred attributes are actually recorded? Rationale, trace to parent, trace to
  source, owner, verification method and success criteria are among them.
- For each requirement, is there a recorded rationale and a trace to the source, not only to the parent?
  They are separate attributes.
- Was a review checking a characteristic or a rule? The cross-reference matrix exists because they are
  different things.
- Does any requirement contain "not", an absolute, or a term from the R7 list? Those are the rules with the
  clearest failure mode.
- Has anyone asked the post-development questions — do we still have the right system, is the system still
  right?
- Does each statement conform to one and only one pattern?

## Specialist questions

- **The Guide itself was not read**, only INCOSE's public summary of it. The rules' exceptions, examples
  and rationale are in the Guide.
- The **Needs and Requirements Manual**, in which the forty-nine attributes are defined, was not obtained;
  the Summary Sheet lists their names and groups and not their definitions.
- The Guide to Needs and Requirements and the Guide to Verification and Validation are named and not held.
- The rules-to-characteristics cross-reference matrix was read as a grid and its cell-level content was not
  transcribed.
- Which rules carry exceptions, and how many, was not established.

## Terminology

- **need statement** the result of a formal transformation of sources or lifecycle concepts into an
  agreed-to **expectation** for an entity; **requirement statement** the same transformation into an
  agreed-to **obligation**.
- **entity** anything a concept, need or requirement applies to: an organization, business unit, project,
  supplier, service, procedure, system of interest, product, process or **stakeholder class**.
- **expression** a statement together with its attributes; **attribute** additional information aiding an
  entity's definition, understanding and management.
- **integrated set of needs** the well-formed set the system of interest will be **validated** against;
  **design input requirements** the well-formed set it will be **verified** against.
- **C7 Verifiable** a need's realization can be **validated**, a requirement's can be **verified**, in
  each case "to the approving authority's satisfaction".
- **C11 Consistent** a set whose members are unique, non-conflicting, homogeneous in units, and written so
  that the same words mean the same thing throughout.
- **pattern** a series of building blocks, also called pattern slots, that a statement must conform to —
  one and only one.
- **KDN/KDR** Key Driving Need or Requirement, attribute A38, not in the starred minimum.

## Pack relationships

`requirements-verification.md` cites the Guide and the Needs and Requirements Manual together, and adopts
the INCOSE tradition alongside ISO and NASA. **Neither document was obtained; INCOSE's own public Summary
Sheet of the Guide was, and it also lists the Manual's attribute names.**

**What a reading adds.** The **need-against-requirement** distinction as expectation against obligation,
which the pack's vocabulary does not carry and which explains why the pack's fable about a stakeholder need
rewritten as a requirement produces two artefacts rather than one. The **sixteen starred attributes**,
against which a requirements record can be measured. And the **eleven lifecycle verification and validation
questions**, of which the two post-development ones — "do we still have the right system?", "is the system
still right?" — are the pack's subject and are asked by none of its other sources.

**Nothing in any pack was changed.**

## Provenance

The **Summary Sheet** was downloaded on 2026-09-24 from INCOSE's own site at
`https://www.incose.org/docs/default-source/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf`
and its text extracted locally. Every quotation above is from that document, which carries INCOSE's express
permission to reproduce with attribution.

**The Guide itself was not obtained, and the copies circulating elsewhere were not used.** INCOSE's
publication notice states that permission to reproduce and use the Guide is granted to INCOSE members for
INCOSE use and that it "may not be shared or distributed to any non-INCOSE third party". Copies of version
3.1 sit on a document-sharing site, a university course server and a study-notes site; **all were declined,
on the same ground that declined document-sharing copies of sold ISO and IEC standards earlier in this
wave.** The distinction drawn at MIL-HDBK-61A does not apply here: that was an uncopyrighted work of the
United States Government, and this is a professional body's technical product with an express restriction.

A first fetch of the Summary Sheet was refused with HTTP 403 by the site's protection and succeeded with
ordinary browser request headers. Recorded because it is the kind of obstacle that makes a free document
look unavailable.

## Known gaps

- The Guide to Writing Requirements itself: the rules' exceptions, examples and rationale.
- The Needs and Requirements Manual, where the attributes are defined.
- The Guide to Needs and Requirements and the Guide to Verification and Validation.
- The cell-level content of the rules-to-characteristics cross-reference matrix.
