---
id: mil-hdbk-61a-se-2001
lineage: mil-hdbk-61
title: MIL-HDBK-61A(SE), Military Handbook, Configuration Management Guidance
issuer: United States Department of Defense
identifier: MIL-HDBK-61A(SE), 7 February 2001, AMSC N/A, AREA CMAN
edition: revision A(SE) of 7 February 2001, superseding MIL-HDBK-61 of 30 September 1997; whether the Defense Logistics Agency's ASSIST register currently lists it active was not established
status: unknown
status_checked: 2026-09-20
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | the cover page carries the words "This handbook is for guidance only. Do not cite this document as a requirement"
  - contractual-or-certification | the practices it describes operate through a contract: requests for deviation are "prepared and submitted to the government in accordance with the configuration management requirements of the applicable contract"
jurisdiction: [non-european]
text_availability: public
url: https://quicksearch.dla.mil/
packs:
  - requirements-verification | cited for section 6.3; the pack's concession, deviation and waiver row, its seventh principle and one fable rest on it | the pack did not read it; section 6.3 was read in full here, with sections 6.1, 6.2 and 6.4 in outline
topics: [configuration-management, deviation, waiver, engineering-change-proposal, notice-of-revision, effectivity, configuration-baseline, change-classification, configuration-audit]
applicability:
  - LIKELY RELEVANT | project-delivery, systems-engineering | it is the United States defence configuration management handbook and describes the change control, deviation and audit practices of that acquisition system
  - LIKELY RELEVANT | supplier, project-delivery | requests for deviation are made by contractors to the government, under the configuration management requirements of the applicable contract
  - LIKELY RELEVANT | systems-engineering, records-retention | configuration status accounting and configuration verification and audit are two of its major sections
  - MAY APPLY | manufacturer, project-delivery | deviations are requested before, during or after manufacture, and every affected unit is identified by serial or lot number
  - MAY APPLY | quality-management, project-delivery | the deviation classification matches the classification of characteristics in MIL-STD-2101, and a deviant item must be suitable for use
  - DOES NOT APPEAR RELEVANT | systems-engineering, certification-sought | the handbook itself forbids citing it as a requirement
  - REQUIRES SPECIALIST DETERMINATION | supplier, project-delivery | whether a deviation is Minor, Major or Critical is classified by the originator unless the contract makes it a government technical representative's responsibility
versions:
  - MIL-HDBK-61 | superseded | 1997-09-30 | the first edition
  - MIL-HDBK-61A(SE) | unknown | 2001-02-07 | the edition read; its current standing in the publisher's register was not confirmed
supersedes: external:MIL-HDBK-61 (1997)
superseded_by:
related_sources: [nasa-se-handbook-2016, iso-iec-ieee-15288-2023, external:MIL-STD-2101, external:EIA Standard 836, external:SAE/EIA 649]
researched: 2026-09-20
research_depth: partial
---

# MIL-HDBK-61A(SE), Configuration Management Guidance

## Source fact

SOURCE FACT. **The handbook forbids its own citation as a requirement, on its cover.** "This handbook is
for guidance only. **Do not cite this document as a requirement.**"

SOURCE FACT. The identity. MIL-HDBK-61A(SE), 7 February 2001, superseding MIL-HDBK-61 of 30 September 1997;
"NOT MEASUREMENT SENSITIVE"; AMSC N/A, AREA CMAN.

SOURCE FACT. **What was read.** Section **6.3 Request for Deviation** in full, including 6.3.1 RFD Concepts
and Principles and its footnote; section 6.4 Notice of Revision; and the contents of section 6
Configuration Control and of sections 7, 8 and 9 in outline. **The rest of the handbook was not read**,
including configuration identification, engineering change proposals in detail, configuration status
accounting, and configuration verification and audit.

SOURCE FACT. **A deviation is an authorised departure that leaves the document alone.** "A deviation is a
specific written authorization to depart from a particular requirement(s) of an item's current approved
configuration documentation **for a specific number of units or a specified period of time**. It differs
from an engineering change since **a deviation does not effect a change to a configuration document**."

SOURCE FACT. **The deviant item must still be fit.** "To be tendered for delivery or to be installed in an
item to be tendered for delivery, **the deviant item must be suitable for use**."

SOURCE FACT. **The Department of Defense merged waiver into deviation, and said why.** Footnote 15: "A
deviation requested during or after manufacture was **formerly called a waiver**. However, the processing
rules for a request for waiver are **identical** to those for a deviation, and the terms deviation and
waiver **where often confused**. The DoD will no longer maintain the redundant processing, forms or data
fields, and instructions."

SOURCE FACT. **When a deviation is used.** An RFD is submitted "if during design and development, the
contractor determines that for a valid reason (such as long lead time) a Government required performance
attribute will not be met or verified before scheduled delivery of a limited number of production units",
and also when "prior to the beginning of the final assembly of the first affected serial-numbered unit of a
CI, the contractor finds it necessary to deliver one or more parts in a configuration other than that
described by the item's baselined documentation."

SOURCE FACT. **Deviations are about technical requirements only.** "RFDs must pertain **only to the
technical requirements** of a CI and not the bulk materials used in manufacture."

SOURCE FACT. **Three classifications, matched to another standard's classification of characteristics.**
"RFDs are classified by their originators as either **Minor, Major or Critical**, unless the contract
specifies that a government's technical representative is responsible for assigning the classification. The
classification designations ... match the corresponding classification of characteristics specified in
**MIL-STD-2101**." Critical covers a departure involving **safety**; Major, a departure involving
"Performance", "Interchangeability, reliability, survivability, maintainability, or durability of the item
or its repair parts", "Health", "Effective use or operation", "Weight and size", or "Appearance (when a
factor)"; Minor, one involving none of those.

SOURCE FACT. **Effectivity names the individual units.** "RFD effectivity is the means used by the
originator to specifically designate **each separate unit (or lot of units)** of the CIs that are known to
be, or that will be, impacted by a proposed RFD. **All units impacted by an RFD must be identified by
serial number, lot number, or similar identifier** that allows identification of affected units."

SOURCE FACT. **A deviation is decided on what was submitted.** "RFDs must be approved or disapproved
**based on the merits of the initial submittal**. However, changes to a previously submitted RFD not yet
approved, may be addressed as a revision to the initial RFD number."

SOURCE FACT. **A Notice of Revision exists because the party proposing a change may not own the
document.** "A Notice of Revision (NOR) is an ancillary document to the ECP, which conveys the specific
change to a specific document", required among other cases when "the party proposing the ECP is **not the
CDCA of the document being changed**". "ECP originators who do not control the configuration documentation
... must prepare and attach a NOR with each proposed ECP that impacts such documentation. **This is
imperative since they do not have the capability of revising the documentation** for documenting the
redesign."

SOURCE FACT. **A note arguing for paragraph-level control and archived versions.** "Requirements for SCNs
should be eliminated because of their administrative complexity and because **in the digital environment,
it is preferable to maintain the specification current at all times and to archive each proceeding
version**. Furthermore, **paragraph rather than page control of specifications is feasible and desired**."

SOURCE FACT. **Its data fields are defined elsewhere, in a data dictionary with an XML object.** "All RFD
fields of information are defined in the **EIA Standard 836 data dictionary and its related XML ECP
Business Object.**" The same sentence appears for Notices of Revision.

SOURCE FACT. The handbook's structure, from its contents: configuration management planning; configuration
identification; **configuration control** (6.1 general, 6.2 Engineering Change Proposal, 6.3 Request for
Deviation, 6.4 Notice of Revision), with 6.1.1 covering **Current Authority**, **Change Classification**,
the **Configuration Control Board** and **Effectivity**; **configuration status accounting**; **configuration
verification and audit**, including Functional and Physical Configuration Audits and "Auditing in the
Performance-based Acquisition Environment"; and data management.

## Source summary

SOURCE SUMMARY. What it is. The United States defence configuration management handbook, whose section 6.3
defines the instrument by which a contractor is authorised to deliver something that does not match the
approved documentation.

SOURCE SUMMARY. **A deviation changes the item's permission, not the document.** It is bounded to named
units or a stated period, classified by the severity of what it departs from, and decided on the initial
submittal.

SOURCE SUMMARY. **Waiver was merged into deviation by the publisher, deliberately**, because the processing
was identical and the terms were confused.

SOURCE SUMMARY. What is not established. Everything outside section 6.3 and its neighbours, and the
handbook's current standing in the publisher's register.

## Applicability hints

APPLICABILITY HINT. **The handbook says not to cite it as a requirement.** Its own cover does.

APPLICABILITY HINT. **A deviation does not change the configuration document.** An engineering change
does; that is the stated difference.

APPLICABILITY HINT. **Every unit covered by a deviation is named.** Serial number, lot number or similar.
A deviation without an effectivity is not one.

APPLICABILITY HINT. **Waiver is not a separate instrument in this vocabulary** and has not been since 2001.

APPLICABILITY HINT. **A deviant item must still be suitable for use.** The authorisation is to depart from
a requirement, not to deliver something unfit.

APPLICABILITY HINT. **Its current status is unknown to this entry.** The publisher's register could not be
queried; the entry records `status: unknown` rather than assuming.

## What it asks about

- **Obligation families.** None imposed. What it describes: prepare and submit a request for deviation;
  classify it; state its effectivity; obtain approval or disapproval; attach a Notice of Revision where the
  proposer does not control the document.
- **Distinctions it insists on.** A deviation against an engineering change — the second alters the
  document, the first does not. Minor, Major and Critical. Technical requirements against bulk materials.
  The originator's classification against a government representative's, where the contract so provides.
- **Actors and responsibilities.** The contractor who requests; the government which approves or
  disapproves; the Configuration Control Board; the **CDCA**, the authority that controls a document, whose
  absence is why a Notice of Revision exists.
- **Decisions it expects.** Whether to request a deviation rather than an engineering change; its
  classification; which units it covers; whether the deviant item is suitable for use.
- **Evidence and records.** The RFD itself, its effectivity list, and the data fields defined in the EIA
  836 data dictionary; the configuration documentation the deviation deliberately leaves unchanged.
- **Lifecycle and time.** A deviation is bounded by a number of units or a period; it may be requested
  before, during or after manufacture, and after submission for government inspection and acceptance.
- **Review, correction and reassessment.** An unapproved RFD may be revised under its original number; an
  approved one is decided on the merits of the initial submittal.
- **External dependencies.** MIL-STD-2101 for the classification of characteristics; EIA Standard 836 for
  the data fields; the applicable contract, its statement of work and DD Form 1423 for how anything is
  submitted. None is held.
- **Assurance implications.** Whether a non-conforming delivery was covered by a deviation, whose
  effectivity names the units in question, and whether anyone treated a past deviation as a standing
  relaxation.

## Semantic reading

SEMANTIC READING. **A recorded, bounded, authorised discrepancy between the specification and the thing —
and the catalog has no other source that names one.** "A deviation is a specific written authorization to
depart from a particular requirement(s) ... for a specific number of units or a specified period of time
... **a deviation does not effect a change to a configuration document**." Our reading is that this is a
genuinely distinct object: **not a nonconformity, which is a state; not a change, which moves the
requirement; not an acceptance, which takes the thing as it is.** It is a permission attached to named
individuals, leaving the rule standing for everything else. The catalog's `nonconformity` and `acceptance`
collisions both circle it and neither holds it, because the traditions on those pages either fix the thing,
change the rule, or take the thing anyway. **Here the rule, the thing and the permission are three separate
records and only the third is time-bounded.**

SEMANTIC READING. **A collision resolved by the publisher, with the reasoning printed.** Footnote 15: a
deviation requested during or after manufacture "was formerly called a waiver. However, the processing
rules for a request for waiver are **identical** to those for a deviation, and the terms deviation and
waiver **where often confused**. The DoD will no longer maintain the redundant processing, forms or data
fields, and instructions." Our reading is that this is **the only instance in this catalog of a body
merging two of its own terms and stating the test it applied** — identical processing, persistent
confusion, redundant machinery. `collisions.md` records disagreements and picks no winner; **this is what
it looks like when someone with authority over both senses does pick, and the record of the decision is a
footnote.** It also vindicates a pack: `requirements-verification.md` carries "concession / deviation /
waiver" as **one row**, and the publisher of one of the terms merged it into another for the same reason.

SEMANTIC READING. **Effectivity is what stops a decision becoming a rule, and a pack built a fable on
exactly this.** "All units impacted by an RFD must be identified by **serial number, lot number, or similar
identifier**." The pack's fable has an inspector marking a September lot conforming "as per the July
decision", and the requirements engineer rejecting it because "the July decision named a lot, not a
thickness". **The handbook's effectivity requirement is precisely the machinery that makes the rejection
correct**, and the pack reached it without the source. Our reading is that **effectivity is the general
form of a problem the catalog meets repeatedly**: a permission, a derogation or an exemption granted once
and then read as a standing state. The EU medicines Regulation solves it by a ten-day window on a
reversion; the FDA solves it by naming a recall's depth; **this solves it by enumerating the units.**

SEMANTIC READING. **A handbook that forbids being cited as a requirement, in a corpus where that is now a
pattern.** The cover: "This handbook is for guidance only. Do not cite this document as a requirement." The
[NASA handbook](nasa-se-handbook-2016.md) points to NPR 7123.1 for the requirements it supports.
[21 CFR Part 7](us-21-cfr-part-7-subpart-c.md) is codified regulation headed "Guidance". Our reading is that
**three technical publishers in two traditions have separated the document that explains from the document
that binds**, and that the catalog's `type` and `obligation_basis` fields treat that separation as a
property of a document when it is a property of a **pair**. A handbook is guidance *relative to* a
requirements document; alone it is nothing. **The register has no row for NPR 7123.1 and none for the
contract clauses this handbook operates through**, and in both cases the binding half of the pair is the
half that is missing.

SEMANTIC READING. **A Notice of Revision exists because the person proposing a change may not own the
document.** It is "imperative since they do not have the capability of revising the documentation for
documenting the redesign", and it is required where "the party proposing the ECP is not the CDCA of the
document being changed". Our reading is that this names a structural problem the catalog has in acute form:
**the party who knows a change is needed is often not the party who can make it.** The handbook's answer is
a second artefact travelling with the first, addressed to whoever does control the document. **The
catalog's entries record corrections to packs they cannot edit, and its `Pack relationships` sections say
"recorded for the pack's owner" and change nothing** — which is a Notice of Revision without the machinery
that makes one effective.

SEMANTIC READING. **A 2001 handbook arguing for paragraph-level version control and archived versions.**
"[I]n the digital environment, it is preferable to **maintain the specification current at all times and to
archive each proceeding version**. Furthermore, **paragraph rather than page control** of specifications is
feasible and desired." Our reading is that this is the same conclusion [MoReq2010](moreq2010-v1-1.md)
reaches ten years later when it tells implementers to cite its requirements by universally unique
identifier rather than by clause number, **and the same problem the wave has met three times as a locator
error.** Two publishers, a decade apart, in unrelated fields, both saying that the addressable unit should
be smaller than the page and that old versions should be kept rather than replaced. **The catalog cites
everything by clause number and holds one edition per lineage row.**

## Assurance questions

- Where a non-conforming item was delivered, is there a written deviation, and does its effectivity name
  the units in question?
- Was a past deviation read as covering a later lot? The effectivity requirement is what makes that wrong.
- Was the departure classified Minor, Major or Critical, and by whom — the originator or a government
  representative?
- Was the deviant item established to be suitable for use, separately from the authorisation to deviate?
- Did the change alter the configuration document or not? That is the line between an engineering change
  and a deviation.
- Where a change was proposed by a party that does not control the document, did a Notice of Revision
  accompany it?

## Specialist questions

- **Only section 6.3 and its neighbours were read.** Configuration identification, engineering change
  proposals in detail, configuration status accounting, and configuration verification and audit were not.
- **The handbook's current standing was not established.** The publisher's ASSIST register could not be
  queried successfully, and the entry records `status: unknown` rather than assuming the 2001 edition is
  still active.
- MIL-STD-2101, which supplies the classification of characteristics the deviation classes match, is not
  held.
- EIA Standard 836, which defines every RFD and NOR data field, is not held.
- NPR-style binding documents and the contract clauses through which this handbook operates are not held
  and have no register rows.

## Terminology

- **deviation** a specific written authorisation to depart from a requirement of an item's current approved
  configuration documentation, **for a specific number of units or a specified period**, which **does not
  change the configuration document**.
- **waiver** formerly, a deviation requested during or after manufacture; **merged into deviation** by the
  Department of Defense because the processing rules were identical and the terms were confused.
- **engineering change** the instrument that does alter a configuration document, proposed by an
  **Engineering Change Proposal**.
- **Notice of Revision (NOR)** an ancillary document conveying a specific change to a specific document,
  required where the proposer does not control that document.
- **effectivity** the designation of each separate unit or lot impacted, **by serial number, lot number or
  similar identifier**.
- **classification** Minor, Major or Critical, matched to the classification of characteristics in
  MIL-STD-2101; Critical involves safety.
- **CDCA** the authority that controls a configuration document; its absence in the proposing party is why
  a Notice of Revision is required.

## Pack relationships

`requirements-verification.md` cites section 6.3, and rests on it its **concession / deviation / waiver**
row, its seventh principle — "[n]ot meeting a requirement and being released anyway are compatible, and the
requirement survives" — and the fable of the July deviation read as covering a September lot.

**Three confirmations, one of them to the word.** The pack's row says a concession has "an authority, a
scope (units, lot or period) and a date"; the handbook says "for a specific number of units or a specified
period of time" and requires every affected unit to be "identified by serial number, lot number, or similar
identifier". The pack says "[i]t changes the item's disposition, not the baseline"; the handbook says "a
deviation does not effect a change to a configuration document". And the fable's rejection — "the July
decision named a lot, not a thickness" — **is the effectivity rule applied.**

**And one vindication the pack could not have known about.** It carries concession, deviation and waiver as
**one row**. Footnote 15 records that the Department of Defense **merged waiver into deviation** in 2001,
because the processing rules were identical and the terms were being confused. **A pack's simplification
matching a publisher's documented decision is rare enough to record.**

**Nothing in any pack was changed.**

## Provenance

**The publisher's own distribution could not be driven.** The Defense Logistics Agency's ASSIST Quick
Search at `quicksearch.dla.mil` was reached and its search form could not be submitted through this
session's browser across several attempts, so the handbook's current register status is unknown and the
entry says so.

The copy read was downloaded on 2026-09-20 from **everyspec.com**, a long-standing public mirror of United
States military specifications and handbooks, and each page of it carries the line "Downloaded from
https://www.everyspec.com". Every quotation above is from that text.

**This is a mirror, and the distinction from earlier refusals in this wave is deliberate.** Document-sharing
copies of standards that ISO, IEC and a commercial publisher **sell** were declined earlier, because using
them would take what a publisher charges for. A United States military handbook is **a work of the United
States Government, not sold and not subject to copyright**, and a mirror of it deprives no one. The entry
records the mirror, the reason, and the fact that the publisher's own route was tried first and failed.

## Known gaps

- Everything outside section 6.3 and its immediate neighbours.
- The handbook's current status in ASSIST.
- MIL-STD-2101 and EIA Standard 836.
- Whether a later revision exists.
