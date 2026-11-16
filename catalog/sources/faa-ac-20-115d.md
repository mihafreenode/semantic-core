---
id: faa-ac-20-115d
lineage: faa-ac-20-115
title: FAA Advisory Circular 20-115D, Airborne Software Development Assurance Using EUROCAE ED-12( ) and RTCA DO-178( )
issuer: United States Federal Aviation Administration, Aircraft Certification Service, initiated by AIR-134
identifier: AC 20-115D
edition: dated 21 July 2017; it cancels AC 20-115C of 19 July 2013
status: current
status_checked: 2026-09-24
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | "[t]his AC is not mandatory and does not constitute a regulation", and it describes "an acceptable means, but not the only means" of showing compliance
  - presumption-or-safe-harbour | using the means it describes discharges the airworthiness regulations for the software aspects of certification, and the circular adds that "if you use the means described in the AC, you must follow it in all applicable respects"
jurisdiction: [non-european]
text_availability: public
url: https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_20-115D.pdf
packs:
topics: [airborne-software, means-of-compliance, software-level, objectives, life-cycle-data, tool-qualification, legacy-software, certification-liaison, equivalence]
applicability:
  - LIKELY RELEVANT | software-development, regulated-product, non-european | it is written for "applicants, design approval holders, and developers of airborne systems and equipment containing software" for type certificated aircraft, engines and propellers, or TSO articles
  - LIKELY RELEVANT | safety-related-activity, software-development | its subject is software development assurance, and the objectives a developer must satisfy vary with the software level assigned
  - LIKELY RELEVANT | regulator-supervision, software-development | it states what life cycle data the applicant submits, what must be made available on request, and what the certification office does
  - MAY APPLY | software-producer, systems-engineering | it governs the transition between editions of the recognised standard and the reuse of legacy software
  - MAY APPLY | manufacturer, regulated-product | it is one of a family of advisory circulars naming the airworthiness regulations of 14 CFR parts 21, 23, 25, 27, 29, 33 and 35
  - DOES NOT APPEAR RELEVANT | software-development, eu-eea | it is an FAA circular; its European counterpart is EASA AMC 20-115D, with which it is "as far as practicable harmonized"
  - REQUIRES SPECIALIST DETERMINATION | software-development, regulated-product | whether existing ED-12B/DO-178B processes may continue for new development turns on six stated criteria, several of which depend on what the FAA accepted on a previous certified project
versions:
  - AC 20-115C | superseded | 2013-07-19 | cancelled by this circular
  - AC 20-115D | current | 2017-07-21 | the edition read
supersedes: external:AC 20-115C
superseded_by:
related_sources: [iso-iec-ieee-29148-2018, nasa-se-handbook-2016, external:RTCA DO-178C, external:EUROCAE ED-12C, external:RTCA DO-330, external:RTCA DO-331, external:RTCA DO-332, external:RTCA DO-333, external:RTCA DO-248C, external:EASA AMC 20-115D]
researched: 2026-09-24
research_depth: partial
---

# FAA AC 20-115D, Airborne Software Development Assurance

## Source fact

SOURCE FACT. **Free from the regulator, and it is the reason this entry exists.** RTCA DO-178C, which the
register names, is sold by RTCA and no free route to it was found. **This advisory circular is the
instrument that gives DO-178C its standing in United States certification, and the FAA publishes it at no
charge.** Downloaded and read on 2026-09-24.

SOURCE FACT. **What was read.** Paragraphs 1 to 6 and 8 to 12 of the circular: purpose, the documents it
recognises, applicability, cancellation, background, using ED-12B/DO-178B for new development, using
ED-12C/DO-178C, guidance applicable to either, tool qualification, related material and where to find the
AC. Paragraph 9 on modifying and reusing legacy software was read in its opening and its flow chart was
not transcribed.

SOURCE FACT. The identity. AC 20-115D, "Airborne Software Development Assurance Using EUROCAE ED-12( ) and
RTCA DO-178( )", dated **21 July 2017**, initiated by AIR-134. "**This AC cancels AC 20-115C**, Airborne
Software Assurance, dated July 19, 2013."

SOURCE FACT. **An acceptable means, not the only means — and binding in all respects once chosen.** "This
AC describes **an acceptable means, but not the only means**, for showing compliance with the applicable
airworthiness regulations for the software aspects of airborne systems and equipment in type certification
or TSO authorization. **This AC is not mandatory and does not constitute a regulation. However, if you use
the means described in the AC, you must follow it in all applicable respects.**"

SOURCE FACT. **Five pairs of documents are recognised, and the pairs are declared equivalent.** EUROCAE
ED-12C with RTCA DO-178C; ED-215 with DO-330 on tool qualification; ED-218 with DO-331 on model-based
development; ED-217 with DO-332 on object-oriented technology; ED-216 with DO-333 on formal methods. "Note:
... Where the notation ED-XXX/DO-XXX appears in this document, **the referenced documents are recognized as
being equivalent.**"

SOURCE FACT. **And two supporting documents that are questions and answers.** "ED-94C ... and DO-248C ...
contains a collection of **frequently asked questions (FAQs) and discussion papers (DPs)** compiled and
approved by **the authors of ED-12C and DO-178C** to provide clarification of the guidance contained in
ED-12C/DO-178C."

SOURCE FACT. **The guidance is described as having three parts, in this order.** "The guidance provided in
these documents is in the form of: (1) **Objectives** for software life cycle processes; (2) **Activities**
that provide a means for satisfying the objectives; and (3) **Descriptions of the evidence** that indicate
that the objectives have been satisfied."

SOURCE FACT. **What using the standard requires, in the circular's own words.** "You should **satisfy all
of the objectives associated with the software level assigned to the software** and develop all of the
associated life cycle data demonstrating satisfaction of the applicable objectives, **as listed in the
ED-12C/DO-178C Annex A tables** and, where applicable, the [supplements'] Annex A tables. You should plan
and execute activities that will satisfy each objective."

SOURCE FACT. **Objectives may be treated as satisfied when the regulator stays out.** "**If the FAA chooses
not to be involved in the certification liaison process, you can consider the certification liaison process
objectives and activities to be satisfied after you have produced the life cycle data specified in Table(s)
A-10** of ED-12C/DO-178C, ED-215/DO-330, and supplements, as applicable."

SOURCE FACT. **The applicant bears the responsibility and the data obligation runs on request.** "It is
**your responsibility** to perform the planned activities and produce the life cycle data necessary to
satisfy all applicable objectives." And: "You should **make available to us, upon request**, any of the
data described in section 11 of ED-12C/DO-178C, applicable tool qualification data, data outputs from any
applicable supplements, and any other data needed to substantiate satisfaction of all applicable
objectives."

SOURCE FACT. **Required data varies by software level.** "[N]ot all of the specified data applies to all
software levels; specifically **Design Description and Source Code are not part of the type design data for
Level D**."

SOURCE FACT. **The regulator reserves precedence over a clause of the standard it recognises.** "The FAA
may publish an acceptable means of compliance for specific regulations, stating the required relationship
between the criticality of the software-based systems and the software levels as defined in
ED-12C/DO-178C. **Such acceptable means of compliance will take precedence over the application of section
2.3 of ED-12C/DO-178C.**"

SOURCE FACT. **Continuing with the superseded edition is permitted on six criteria, and the sixth is about
what you say.** An applicant may keep using ED-12B/DO-178B processes for new development provided the
processes have "**no known process deficiencies**"; were previously used at a software level at least as
high; had any model-based, object-oriented or formal-methods elements "evaluated and found to be acceptable
by the FAA on a previous certified project"; have accepted processes for configuration data; have "**no
significant changes** to the software processes described in the plans or to the software development
environment"; and — "**(6) You do not intend to declare the proposed software as having satisfied
ED-12C/DO-178C.**"

SOURCE FACT. **Otherwise, upgrade.** "If the criteria of subparagraph 5.a. are not met, you should upgrade
your processes and develop the new software using ED-12C/DO-178C". And "[a]pplicants or developers who are
**establishing new software life cycle processes should do so in accordance with ED-12C/DO-178C**."

SOURCE FACT. **Supplements are not stand-alone.** "You should apply the guidance of supplements ...
when incorporating the addressed software development techniques. If you intend to use multiple software
development techniques together, **more than one supplement applies. You cannot use supplements as
stand-**[alone documents]."

SOURCE FACT. **Harmonised with the European counterpart, as far as practicable.** "The technical content of
this AC is **as far as practicable harmonized** with European Aviation Safety Agency (EASA) AMC 20-115D,
equally based on ED-12C/DO-178C."

SOURCE FACT. **Legacy software has its own procedure and its own flow chart.** Paragraph 9 covers
"[m]odifying and [r]e-using [s]oftware [a]pproved using ED-12/DO-178, ED-12A/DO-178A, or ED-12B/DO-178B",
with Figure 1 a flow chart beginning at "Intent to use software previously shown to satisfy DO-178,
DO-178A, or DO-178B" and running through a **Change Impact Analysis**. "Although these procedures will
apply to the majority of projects, you should coordinate situations that do not follow this flow with the
certification office."

SOURCE FACT. **The airworthiness regulations it serves are named.** "14 CFR parts 21, 23, 25, 27, 29, 33,
and 35", with a list of related advisory circulars including AC 20-171, "Alternatives to RTCA/DO-178B for
Software in Airborne Systems and Equipment".

SOURCE FACT. **DO-178C's own summary of what changed is inside DO-178C.** "ED-12C/DO-178C, Appendix A,
section 3, provides a summary of the differences between ED-12C/DO-178C and ED-12B/DO-178B."

## Source summary

SOURCE SUMMARY. What it is. The FAA's recognition of DO-178C: what documents count, what using them
requires, how to transition from the previous edition, and how to reuse legacy software.

SOURCE SUMMARY. **It is optional to adopt and total once adopted.** Not mandatory, not a regulation, and
followed "in all applicable respects" by anyone who uses it.

SOURCE SUMMARY. **It describes the standard's guidance as objectives, activities and evidence** — in that
order, with the evidence defined as what indicates the objectives were satisfied.

SOURCE SUMMARY. **It is free, and the standard it recognises is not.** This entry holds the binding half of
a pair whose other half the catalog could not obtain.

SOURCE SUMMARY. What is not established. DO-178C itself, all five recognised documents, both supporting
documents, and the legacy-software flow chart.

## Applicability hints

APPLICABILITY HINT. **DO-178C is not free; this circular is.** Anyone needing to know what DO-178C is for,
which objectives matter and what happens if it is not used can read this at no cost.

APPLICABILITY HINT. **Using the AC binds you to all of it.** Not mandatory, and not partially adoptable.

APPLICABILITY HINT. **ED and DO documents are declared equivalent by the regulator**, pair by pair. That is
a declaration, not an inference from similar wording.

APPLICABILITY HINT. **Objectives are assigned by software level**, and so is the data: Design Description
and Source Code are not type design data at Level D.

APPLICABILITY HINT. **Continuing with DO-178B is allowed on six conditions**, the last being that you do
not claim to have satisfied DO-178C.

APPLICABILITY HINT. **A later FAA means of compliance can override section 2.3 of the standard.**

## What it asks about

- **Obligation families.** Satisfy every objective for the assigned software level; produce the life cycle
  data that demonstrates satisfaction; submit what section 9.3 specifies; make the rest available on
  request; follow the AC in all applicable respects if you use it at all.
- **Distinctions it insists on.** Objectives against activities against evidence. Acceptable means against
  the only means. New development against modification and reuse of legacy software. ED against DO, which
  it then declares equivalent. Supplements against stand-alone documents, which they are not.
- **Actors and responsibilities.** The applicant, design approval holder or developer, on whom the
  responsibility is placed in terms; the certification office; the FAA, which may or may not involve itself
  in the certification liaison process; EASA, whose counterpart is harmonised.
- **Decisions it expects.** Whether the six criteria for continuing with the old edition are met; what
  software level is assigned; whether a legacy-software situation follows the flow chart or needs
  coordination.
- **Evidence and records.** Life cycle data, specified by section 9.3, related to type design by section
  9.4, and made available on request under section 11; the Annex A tables are the objective list.
- **Lifecycle and time.** Software life cycle planning, development, verification, configuration
  management, quality assurance and certification liaison processes are the six the recognised documents
  cover.
- **Review, correction and reassessment.** A Change Impact Analysis governs reuse of legacy software;
  process deficiencies "discovered during internal or external audits or reviews, or identified in open
  problem report(s)" defeat the continuation criteria.
- **External dependencies.** DO-178C and its four companions, DO-248C, EASA AMC 20-115D, ten related
  advisory circulars and seven parts of 14 CFR. **None is held.**
- **Assurance implications.** Whether every objective for the assigned level has evidence; whether the
  certification liaison objectives were satisfied by production of data because the regulator stayed out;
  and whether a project using the old edition is careful never to claim the new one.

## Semantic reading

SEMANTIC READING. **A fourth shape of obligation, and the most precisely stated one the wave has met.**
"This AC is not mandatory and does not constitute a regulation. **However, if you use the means described
in the AC, you must follow it in all applicable respects.**" Our reading is that this is neither
`voluntary-guidance` nor `mandatory-by-law` but a third thing the catalog keeps meeting and cannot name:
**optional to adopt, total once adopted.** [21 CFR Part 7](us-21-cfr-part-7-subpart-c.md) is voluntary with
seizure as the alternative; [FSC](fsc-std-40-004-v3-1.md) compels nothing but withholds the claim;
[MIL-HDBK-61A](mil-hdbk-61a-se-2001.md) forbids being cited as a requirement while describing what a
contract will require. **Four instruments, four framings, one structure: a door you need not walk through,
and no way to walk halfway through it.** The distinguishing feature here is that the completeness is
stated — "in all applicable respects" — rather than left to be discovered.

SEMANTIC READING. **A regulator describing a standard as objectives, activities and evidence — which is the
shape this repository's own assessment says an assurance check would need.** "(1) Objectives for software
life cycle processes; (2) Activities that provide a means for satisfying the objectives; and (3)
**Descriptions of the evidence that indicate that the objectives have been satisfied**." Our reading is
that DO-178C is, on the FAA's own account, **already in the intermediate representation** that
`docs/standards-as-assurance-machinery-assessment-2026-09-20.md` identifies as implicit in three places of
three rigours: an objective is a proposition to be established, an activity is a procedure, and the
evidence description types what would settle it. **The catalog's assurance questions are objectives without
activities or evidence types**, and this entry names a family of documents that carries all three, level by
level, in tables. It is recorded and nothing is built from it: **the profiles rule is still binding, and a
source saying its guidance has this shape is evidence about the source, not a licence to construct
machinery.**

SEMANTIC READING. **Equivalence declared by an authority, where the wave has only met equivalence
inferred.** "Where the notation ED-XXX/DO-XXX appears in this document, the referenced documents are
**recognized as being equivalent**." Our reading is that this is the other side of the caution the
electrical insertion was given and repeatedly vindicated — do not infer normative equivalence merely from
similar wording. **Here the equivalence is not inferred from the text but conferred by the regulator that
will accept either**, which makes it a fact about the acceptance rather than about the documents. Two
documents can be word-identical and not equivalent for an authority that recognises one; these are
different documents from different bodies and equivalent because the FAA says so. **The catalog's
`related_sources` cannot express either kind, and this is the kind that actually decides a case.**

SEMANTIC READING. **Objectives satisfied by producing data when the regulator declines to look.** "If the
FAA chooses not to be involved in the certification liaison process, you can consider the certification
liaison process objectives and activities **to be satisfied** after you have produced the life cycle data
specified in Table(s) A-10." Our reading is that this is a close relative of two findings already recorded:
[the FDA terminating a recall](us-21-cfr-part-7-subpart-c.md) when it is "reasonable to assume" the product
has been removed, and [that same regulation's Level E](us-21-cfr-part-7-subpart-c.md), a named level of
effectiveness check meaning none. **In all three a regulator's non-participation is given a defined
effect** rather than left as an absence. The satisfaction here is real and its ground is production of the
artefacts plus the regulator's silence. **An assurance corpus asking "was this objective met?" must be able
to answer "it was deemed met, because nobody came".**

SEMANTIC READING. **A transition rule whose last condition is a speech act.** Five of the six criteria for
continuing with DO-178B are about processes, history and environment. The sixth is "**You do not intend to
declare the proposed software as having satisfied ED-12C/DO-178C.**" Our reading is that the regulator has
separated **what you did** from **what you may say you did**, and made the permission to keep the old
process conditional on the claim you will not make. **Nothing in the engineering changes at the boundary;
the boundary is the assertion.** It is the same structure as [FSC](fsc-std-40-004-v3-1.md), where
certification is required of those who *sell with a claim, label, or promote*, and not of those who merely
handle; and as [the DSCSA transaction statement](us-dscsa-21-usc-360eee.md), whose limbs are about what the
declarant knew rather than about the goods. **Three traditions locate the regulated act in the statement
rather than in the conduct.**

SEMANTIC READING. **The binding half is free and the guidance half is sold, which is the reverse of what
this wave kept finding.** Item 86 recorded that for the NASA handbook and MIL-HDBK-61A "the binding half of
the pair is the half that is missing" — NPR 7123.1 and the contract clauses have no register rows. **Here
the pair is inverted**: DO-178C, which states the objectives, is sold by RTCA; AC 20-115D, which makes
those objectives count for anything, is published free by the regulator. Our reading is that this is not
accidental. **A body that sells standards must sell the content; a regulator that binds the public must
publish the rule**, and the two halves therefore end up on opposite sides of a paywall by the nature of the
institutions rather than by anyone's choice. **The catalog can almost always obtain the half that says
whether something applies, and often not the half that says what it requires.**

SEMANTIC READING. **Clarification published as questions and answers, approved by the authors.** DO-248C
"contains a collection of **frequently asked questions (FAQs) and discussion papers (DPs) compiled and
approved by the authors of ED-12C and DO-178C** to provide clarification of the guidance". Our reading is
that this is a fourth form of authorised interpretation beside the ones the catalog holds — a note to an
entry, an amendment, an interpretation sheet, and now **a question-and-answer document standing beside the
standard with the drafters' authority.** It is the form closest to what an assurance corpus produces, and
it is a sold document that no entry here could read. **A standard whose official clarification is a list of
questions is a standard admitting that its text did not settle them.**

## Assurance questions

- For each objective at the assigned software level, is there life cycle data that demonstrates
  satisfaction? That is what the Annex A tables index.
- Were the certification liaison objectives satisfied by production of Table A-10 data because the FAA
  chose not to be involved? If so, say that rather than that they were assessed.
- Is a project using DO-178B processes careful never to declare the software as having satisfied DO-178C?
  That is the sixth criterion and it is about the claim.
- Where ED and DO documents are used interchangeably, is that on the strength of the regulator's
  declaration of equivalence, or on an inference from the text?
- At Level D, is anyone expecting Design Description and Source Code as type design data? They are not.
- Where supplements are used, is more than one in play, and is any being used as a stand-alone document?
- Has the FAA published a means of compliance that takes precedence over section 2.3?

## Specialist questions

- **RTCA DO-178C itself is not held**, and no free route to it was found. The Annex A objective tables, the
  sections 6.3 and 6.4 the pack cites, and section 2.3 which this circular may override, were all read only
  through this circular's description of them.
- DO-330, DO-331, DO-332, DO-333 and DO-248C are not held.
- EASA AMC 20-115D, with which this is harmonised "as far as practicable", is not held, and what the
  practicable limit is was not established.
- The legacy-software flow chart at Figure 1 was not transcribed.
- The ten related advisory circulars and the seven parts of 14 CFR were not read.

## Terminology

- **acceptable means of compliance** a way of showing compliance with the airworthiness regulations that
  the FAA will accept; **not the only means**, not mandatory, and to be followed "in all applicable
  respects" by anyone who uses it.
- **objectives, activities, evidence** the three forms the recognised guidance takes: objectives for life
  cycle processes, activities that provide a means of satisfying them, and descriptions of the evidence
  indicating satisfaction.
- **software level** the assignment that determines which objectives apply and which life cycle data is
  type design data.
- **life cycle data** the artefacts demonstrating satisfaction of objectives; specified by section 9.3 for
  submission, 9.4 for type design, section 11 for availability on request.
- **equivalent**, of ED and DO documents: recognised as such by the FAA wherever the ED-XXX/DO-XXX notation
  appears.
- **legacy software** previously approved software, or a component of it, used in legacy systems; its
  modification or reuse runs through a **Change Impact Analysis**.
- **supplement** a document addressing a development technique, which "cannot be used as stand-alone" and
  of which more than one may apply.

## Pack relationships

`requirements-verification.md` cites RTCA DO-178C for "[t]hree vocabulary rows and two fables", at sections
6.3, 6.4 and Annex A. **DO-178C could not be obtained and its row is recorded as not obtainable.** This
entry is its neighbour: the free instrument that gives the standard its effect.

**What it can tell the pack about a source the pack could not read.** That **Annex A is a set of tables
indexing objectives to software levels**, and that using the standard means satisfying every objective for
the assigned level and producing the data that demonstrates it. That the FAA describes DO-178C's guidance
as **objectives, activities and evidence**. And that **certification liaison objectives may be treated as
satisfied by producing Table A-10 data when the regulator does not involve itself** — which is the kind of
fact a pack about verification conclusions needs and could not have got from the standard's text alone.

**Nothing in any pack was changed.**

## Provenance

Downloaded on 2026-09-24 from the FAA's own document library at
`https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_20-115D.pdf` and converted to text locally.
Every quotation above is from that text.

**Why this entry exists.** The register names RTCA DO-178C, which RTCA sells; the publisher's own page
directs purchasers to its store, and **no free route to the standard was found.** Under the instruction to
work what is free and record the rest as not obtainable, the DO-178C row is marked accordingly and this
neighbour is written, because it is authoritative, free, and answers what the pack most needs about the
standard's standing. **No copy of DO-178C from any other source was sought or used.**

## Known gaps

- **RTCA DO-178C**, including sections 2.3, 6.3, 6.4, 9.3, 9.4, 11 and the Annex A tables, all of which
  this circular refers to and none of which was read.
- DO-330, DO-331, DO-332, DO-333, DO-248C and their European counterparts.
- EASA AMC 20-115D.
- Figure 1 and the detail of paragraph 9 on legacy software.
