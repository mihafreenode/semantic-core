---
id: gs1-epcis-2-0
lineage: gs1-epcis
title: GS1 EPCIS Standard 2.0, with the Core Business Vocabulary Standard 2.0
issuer: GS1 AISBL
identifier: GS1 EPCIS 2.0; GS1 Core Business Vocabulary (CBV) 2.0
edition: Release 2.0, ratified, June 2022
status: current
status_checked: 2026-09-13
type: technical-standard
type_confidence: clear
obligation_basis:
  - voluntary-guidance | when adopted to structure and share event data with nothing external behind the choice
  - contractual-or-certification | when a trading partner, a sector scheme or a regulator's implementation guidance names EPCIS as the exchange format
jurisdiction: [international]
text_availability: public
url: https://ref.gs1.org/standards/epcis/
packs:
  - supply-chain-chain-of-custody | supplied event time against record time, the core event types, the transformation contribution wording and the error declaration | fetched in-session as plain text; the pack said the PDF could not be decoded and one sentence was confirmed only from a search excerpt
topics: [event-data, physical-material-traceability, visibility-events, transformation, error-declaration, record-time, linked-data]
applicability:
  - LIKELY RELEVANT | physical-material-traceability, records-retention | clause 2.3 defines visibility event data as details about physical or digital activity in the supply chain, shared across organisations and not only within one organisation's own walls
  - MAY APPLY | supplier, distributor, customer-requirement | clause 2.2 presents EPCIS as an interface between trading partners, so the standard reaches a party through a partner's demand rather than on its own
  - MAY APPLY | software-producer, software-development | clause 14 is a conformance clause addressed to documents, capture interfaces, query interfaces and servers, which are things a software producer builds
  - DOES NOT APPEAR RELEVANT | dispute-or-litigation | clause 14 states conformance only for data and interfaces and says nothing about evidential weight; a tribunal's own rules on the admissibility of business records would reverse this
  - REQUIRES SPECIALIST DETERMINATION | regulated-product | whether a regulator or a sector scheme has made EPCIS the mandated exchange format for a given product is decided outside the standard, which presents itself as a GS1 standard adopted by agreement
versions:
  - EPCIS Standard 2.0 | current | 2022-06 | ratified; 229 pages
  - Core Business Vocabulary (CBV) Standard 2.0 | current | 2022-06 | ratified companion standard, 124 pages
  - EPCIS Standard 1.2 | superseded | 2016-09 | introduced the error declaration and the optional eventID; fully backward compatible with 1.1 and 1.0.1
  - EPCIS Standard 1.1 | superseded | 2014-05 | introduced TransformationEvent and class-level quantity lists; deprecated QuantityEvent
supersedes: external:GS1 EPCIS 1.2 (September 2016)
superseded_by:
related_sources: [iso-22095-2020]
researched: 2026-09-13
research_depth: full
---

# GS1 EPCIS Standard 2.0, with the Core Business Vocabulary Standard 2.0

## Source fact

SOURCE FACT. The EPCIS Standard is at Release 2.0, marked Ratified, dated June 2022. The document
summary table on page 2 carries Document Version 2.0, Document Date Jun 2022 and Document Issue
Ratified, and the running footer of all 229 pages repeats "Release 2.0, Ratified, Jun 2022". The
copyright line is GS1 AISBL, 2021-2022.

SOURCE FACT. The Core Business Vocabulary (CBV) Standard is at Release 2.0, Ratified, June 2022, 124
pages, published by GS1 AISBL. Its own summary table describes it as specifying the structure of
vocabularies and values to be used in conjunction with the GS1 EPCIS standard. The two were ratified
together; the EPCIS change log entry for release 2.0 reads "Major release EPCIS 2.0 in conjunction with
CBV 2.0".

SOURCE FACT. Both documents are published without charge by GS1 and were retrieved in full in this
session from GS1's own reference site.

SOURCE FACT. The EPCIS change log on pages 13 and 14 records the lineage: 1.0 and 1.0.1, then 1.1
(May 2014), then 1.2 (September 2016), then 2.0 (June 2022). Release 1.1 added TransformationEvent and
class-level quantity lists and deprecated QuantityEvent. Release 1.2 added the errorDeclaration
structure and an optional eventID. Release 2.0 added JSON and JSON-LD syntax alongside XML, REST
bindings alongside SOAP and WSDL, the AssociationEvent, the "How" event dimension, a persistent
disposition, and a SensorElement for sensor data.

SOURCE FACT. EPCIS 2.0 defines six event types in the core event types module: the generic EPCISEvent
(7.4.1) and five subclasses, ObjectEvent (7.4.2), AggregationEvent (7.4.3), TransactionEvent (7.4.4),
TransformationEvent (7.4.5) and AssociationEvent (7.4.6). AssociationEvent is the one added in 2.0.

SOURCE FACT. Clause 7.2.2 says each core event type has fields representing five key dimensions,
"conveniently remembered as 'what, when, where, why and how'". The "how" dimension is new in 2.0 and is
populated from captured sensor data. The four dimensions named in the research brief are therefore the
1.x set; 2.0 has five.

SOURCE FACT. The CBV 2.0 introduction (clause 1) lists the standard vocabularies it defines: business
step identifiers, disposition identifiers, business transaction types, source and destination types,
error reason identifiers, sensor measurement types and sensor alert types. It lists the user
vocabularies for which it gives identifier syntax: objects, locations, business transactions, source
and destination identifiers, transformation identifiers, event identifiers, chemical substance
identifiers and microorganism identifiers. It also gives master data attributes for physical locations.

## Source summary

SOURCE SUMMARY. EPCIS is an interface standard for visibility event data. Clause 2.3 distinguishes
three kinds of shared data: master data, transaction data, and visibility event data, which it
describes as details about physical or digital activity in the supply chain, identified by keys,
detailing where objects are in time, and why, across organisations rather than within one.

SOURCE SUMMARY. Clause 2.2 places EPCIS above the data capture layer and says three things separate it
from that layer: it deals with historical data and not only real-time data; it carries business context
rather than raw carrier observations, so that an event need not correspond to any physical scan at all
and may be generated purely by software; and it exists to be shared between enterprises with different
systems.

SOURCE SUMMARY. The five event types carry the load. An ObjectEvent is an event that happened to one
or more physical or digital objects. An AggregationEvent is an event that happened to objects
physically aggregated together, the standard's example being cases on a pallet. A TransactionEvent is
an event in which objects become associated or disassociated with identified business transactions. A
TransformationEvent is one in which input objects are consumed and output objects produced "such that
any of the input objects may have contributed to all of the output objects" (clause 7.2). An
AssociationEvent, new in 2.0, is like an aggregation but allows association of objects with physical
locations and is suited to parent-child relationships that persist after more temporarily linked
children are disassociated.

SOURCE SUMMARY. Two time fields are kept apart in clause 7.4.1. eventTime is "the date and time at
which the EPCIS Capturing Applications asserts the event occurred". recordTime is optional, is the
date and time at which the event was recorded by a repository, is ignored on capture and present on
query, and the standard says it "does not describe anything about the real-world event" but is a
bookkeeping mechanism for standing queries. A third field, eventTimeZoneOffset, exists because the
offset in eventTime need not be the local offset where the event happened.

SOURCE SUMMARY. Clause 7.4.1.2 defines the ErrorDeclaration. An event carrying one asserts that the
prior assertions are in error as of a stated declarationTime. It must otherwise be identical to the
prior event, including the eventID, which is the sole case in which the same non-null eventID appears
in two events. The prior event is not modified in any way, and subsequent queries return both. An
optional reason comes from the CBV error reason vocabulary, and corrective event identifiers may point
at replacement events.

SOURCE SUMMARY. Clause 10 binds the data definitions to JSON and JSON-LD alongside XML, with JSON
schema and SHACL bindings and a JSON-LD context resource. Clause 12 adds REST bindings. Clause 1.1
notes that from version 2.0 EPCIS and CBV add support for Linked Data, including a JSON-LD
representation and formal Linked Data ontologies. Clause 14 is the conformance clause, with separate
subclauses for JSON and JSON-LD bindings and for the REST interface.

SOURCE SUMMARY. CBV 2.0 supplies the controlled values that make two parties' EPCIS events comparable.
Its clause 1 says the vocabulary identifiers and definitions exist so that parties exchanging EPCIS
data have a common understanding of the semantic meaning of that data, and that industry-specific or
user-specific vocabulary elements may be added on top. Its clause 5 sets out what makes a document
CBV-compliant.

## Applicability hints

APPLICABILITY HINT. The standard's own trigger is an intention to share. Clause 2.2 and clause 2.3
both frame EPCIS as the point where data crosses an organisational boundary. A project that captures
events and never shares them can use EPCIS and gains little from it that its own schema would not give;
a project whose partner already runs EPCIS has almost no choice of format.

APPLICABILITY HINT. Clause 14's conformance statements are about documents, capture interfaces, query
interfaces and servers. Nothing in the standard confers conformance on an organisation, and there is no
certification of a company against EPCIS in the document. A reader looking for the assurance hook will
find it in a sector scheme or a regulator's implementation guidance, not here.

APPLICABILITY HINT. The reason to look at EPCIS is often not the wire format at all but the data model.
The separation of eventTime from recordTime, the error declaration that leaves the erroneous event in
place, and the transformation wording that refuses proportion are modelling decisions a project can
adopt without adopting the bindings. Whether that is worth doing is a design question, not an
applicability question.

APPLICABILITY HINT. What a software model cannot know is whether the project's trading partners, its
regulator or its customers have settled on EPCIS. That is a commercial and regulatory fact about a
particular chain, and it is the fact that decides.

## What it asks about

- **Obligation families.** How to represent an event (clause 7); how to capture and query events
  (clause 8); how to bind the model to syntaxes and protocols (clauses 9 to 13); what conformance means
  (clause 14). CBV adds which values to use in the business context fields (clauses 7 and 8) and what
  makes a document compliant (clause 5).
- **Distinctions it insists on.** eventTime against recordTime against eventTimeZoneOffset (7.4.1).
  Aggregation against transformation against association (7.4.3, 7.4.5, 7.4.6). Retrospective against
  prospective aspects of the where and why dimensions (7.1.3, 7.2.2). Standard vocabulary against user
  vocabulary (CBV 3.3.1, 3.3.2). Master data against transaction data against visibility event data
  (2.3). An error declaration against a new event of the same kind (7.4.1.2).
- **Actors and responsibilities.** Capturing applications, which assert when an event occurred;
  repositories, which record; accessing applications and trading partners, which query. The standard
  makes the capturing application the author of the assertion and names it as such in the eventTime
  definition.
- **Decisions it expects.** Which event type fits an occurrence; what business step and disposition to
  assert from the CBV vocabularies; whether an object identifier is instance-level or class-level with
  a quantity; whether a correction is a new event or an error declaration; what an event's read point
  and business location are.
- **Evidence and records.** The event is the record. Clause 7.4.1.2 makes the record set append-only in
  effect: an error declaration leaves the prior event in place and queries return both. Clause 8.2.2
  covers authorisation and redaction on query, so what a partner may see is itself modelled.
- **Lifecycle and time.** Two timestamps per event by design, a declarationTime on an error
  declaration, startTime and endTime on sensor metadata constrained to be at or before eventTime
  (clause 7.3.7), and standing queries whose semantics depend on recordTime (8.2.5.2). Retention
  periods are not addressed.
- **Review, correction and reassessment.** The error declaration is the whole of it. There is no
  supersession, no versioning of an event and no deletion in the model read.
- **External dependencies.** CBV 2.0 for the business context values; GS1 identification keys and the
  EPC Tag Data Standard for identifier syntax; GS1 Digital Link; the Standard Business Document Header;
  JSON-LD, JSON Schema and SHACL for the 2.0 bindings.
- **Assurance implications.** Conformance is asserted of artefacts, not organisations (clause 14). Who
  checks it, and whether anybody does, is left to whoever adopts the standard.

## Semantic reading

SEMANTIC READING. EPCIS is the source that most directly supports the pack's third central position,
that a correction is a recorded event and not a missing or changed record, without supporting the
position the pack actually stated it for. The error declaration in 7.4.1.2 is the correction rule in
the strong form: the prior event is not modified in any way and queries return both. That is the
corrections-never-overwrite shape, stated by a source rather than by us. But the pack's third position
is about a break in custody, and EPCIS has no notion of custody, no notion of a party holding a thing
for an interval, and therefore no notion of a gap. An absence in EPCIS is simply a missing event, and
the standard says nothing about what may be inferred from it.

SEMANTIC READING. The transformation wording is the one place where a source states the pack's
contribution relation. Clause 7.2 says input objects are consumed and outputs produced such that any of
the inputs may have contributed to all of the outputs. Our reading is that this is a possibilistic link
asserted by the party that ran the process, and that it is neither a causal claim nor a proportion. The
pack said it could confirm this sentence only through a search excerpt; it is in the standard, in
clause 7.2, and the pack's reading of it is faithful. What is the pack's and not the standard's is the
rule that this is the only link permitted across a transformation.

SEMANTIC READING. On the pack's first central position, that custody, possession and title are three
separate facts, EPCIS is silent in an interesting way. Its TransactionEvent associates objects with a
business document, which is a third sense of the word transaction beside the ownership sense of the
United States serialisation statute and the pack's own custody-with-acceptance sense. A model that
took EPCIS as its ontology would have events, objects, locations and business documents, and would
have to invent every one of the pack's four relations itself.

SEMANTIC READING. On the pack's second central position, that a mass balance claim is about a book,
EPCIS has nothing to say. There is no claim, no model, no credit and no account in the vocabulary.
This matters for the catalog: a project that implements EPCIS faithfully has a defensible event record
and no way at all to say what a claim on a document means.

SEMANTIC READING. The eventTime definition names the asserter. It is not the time the event occurred;
it is the time the capturing application asserts it occurred. That distinction, plus a recordTime that
the standard says describes nothing about the world, is the assertion-versus-occurrence separation
written into a field definition rather than into a philosophy. A model that stored one timestamp would
be unable to represent a late correction, which is why 1.2 needed an error declaration and 2.0 kept it.

## Assurance questions

- ASSURANCE QUESTION. For every event your system stores, can you produce both the time the capturing
  application asserted the event occurred and the time your repository recorded it, and show that the
  two are stored separately rather than one derived from the other?
- ASSURANCE QUESTION. When your system learns that an earlier event was wrong, does it produce an error
  declaration in the sense of clause 7.4.1.2, leaving the prior event retrievable, or does it update or
  delete? Show a query result that returns both.
- ASSURANCE QUESTION. Across a transformation, what does your system record about the relation between
  inputs and outputs, and does it assert a proportion anywhere that clause 7.2 would only support as
  "any of the inputs may have contributed"?
- ASSURANCE QUESTION. Which CBV standard vocabulary values do your events use for business step and
  disposition, and where you have extended into a user vocabulary, who agreed the extension with the
  partners who read it?
- ASSURANCE QUESTION. Clause 8.2.2 covers authorisation and redaction on query. What does each trading
  partner actually see of your events, and who decided?
- ASSURANCE QUESTION. If your events carry sensor data under the "how" dimension, what relation do the
  sensor startTime and endTime bear to the eventTime, and does your reader know that the eventTime
  applies to the completion of a business step rather than to the sensor observation?

## Specialist questions

- SPECIALIST QUESTION. Whether an EPCIS event record would be received as evidence in a dispute, and on
  what foundation, is for a lawyer in the relevant forum. The standard's conformance clause speaks only
  to documents and interfaces, so nothing in it settles the question, and the answer differs by
  jurisdiction and by the rules on business records.
- SPECIALIST QUESTION. Whether a sector regulator or a customer has mandated EPCIS as the exchange
  format for a given product is for that regulator or customer. It is theirs because the obligation, if
  there is one, lives in their instrument and not in the GS1 standard.
- SPECIALIST QUESTION. Whether an organisation's use of GS1 identification keys is licensed and
  correctly allocated is for GS1 or the relevant GS1 member organisation. Identifier syntax conformance
  in CBV clause 8 presumes keys that were validly issued, which the standard does not check.

## Terminology

- **Verification.** Not a defined term in EPCIS. The standard has no operation that confirms a thing is
  genuine; a query returns events. This absence is itself the collision: the word carries three other
  senses in this pack's neighbouring sources.
- **Custody.** Absent. EPCIS models what happened to objects at read points and business locations and
  never models who was holding a thing during an interval.
- **Evidence.** Absent as a term. The nearest thing is the event itself, which clause 7.4.1 defines as
  an assertion by a capturing application rather than as proof of anything.
- **Correction.** Clause 7.4.1.2 does not use the word. It defines an error declaration, whose
  semantics are that all assertions implied by the prior event are erroneous as of the declarationTime,
  with the prior event unmodified. Correction in the ordinary sense of replacing a value has no
  representation.
- **Transaction.** Clause 7.4.4: an event in which objects become associated or disassociated with one
  or more identified business transactions. A business document, not a change of ownership and not a
  handover.
- **Record time.** Clause 7.4.1: the date and time at which an event was recorded by a repository,
  which "does not describe anything about the real-world event".
- **Fact.** Not used as a term. Everything in the model is an assertion attributed to a capturing
  application.
- **Ownership.** Absent from the event model.

## Pack relationships

`supply-chain-chain-of-custody` is the only pack that cites it, and it cites it more heavily than any
other source. The pack's section I says the event vocabulary supplied the definitions of eventTime and
recordTime, of the object, aggregation, transaction and transformation events, of the error declaration
and of the transformation identifier, and that it influenced the vocabulary rows for aggregation,
transformation, contribution relation, event time and error declaration, and fables 6 and 7. The pack's
closing list says the error declaration row "is taken from the event vocabulary and is not the pack's
invention", which this reading confirms.

Why this source rather than a neighbour: the pack's header names "event-based traceability records" as
the third leg of its adopted standpoint. EPCIS is the only freely published, widely implemented data
model in that space with a formal treatment of two timestamps and of erroneous prior assertions. A
scheme's record-keeping clause could not have supplied either.

The pack claimed a partial fetch: plain text succeeded, the PDF could not be decoded, and the
transformation sentence was confirmed only through a search excerpt of an implementation guideline and
prior familiarity. That sentence is in the standard at clause 7.2 and the pack's use of it is accurate,
so the weight of the pack's reading here is higher than its own caveat suggests.

Three things the pack goes beyond this source on, in its own direction. It makes the contribution
relation the only permitted link across a transformation; EPCIS permits it and permits much else. It
treats the error declaration as a rule about all records; the standard claims it only for EPCIS events,
and the pack says so in section I. And it reads the identity rule out of the event kinds, that identity
survives aggregation and ends at transformation; the standard distinguishes the kinds without drawing
that conclusion, which the pack also acknowledges.

## Provenance

Fetched in this session, 2026-09-13:

- `https://ref.gs1.org/standards/epcis/`, GS1's own reference site, served the EPCIS Standard as a
  4.6 MB PDF, 229 pages. Text was extracted locally and read. This is the normative text and it was
  read: clause 2 in full, clause 7.2, 7.2.2, 7.3 headings, 7.4.1, 7.4.1.2, the contents pages for
  clauses 8 to 14, and the change log on pages 13 and 14.
- `https://ref.gs1.org/standards/cbv/`, the same site, served the Core Business Vocabulary Standard as
  a 1.3 MB PDF, 124 pages. Clause 1 and the contents pages were read.

Attempted and refused: `https://www.gs1.org/standards/epcis` returned HTTP 403.

Read only as a secondary summary: a search result set reporting that an EPCIS 2.1 is in preparation for
publication at the end of 2026. The reporting page was an implementer's FAQ, not GS1. Nothing in this
entry's frontmatter rests on it and it is recorded as a gap rather than as a version.

Prior familiarity, unverified: none relied on.

The normative text of both standards was read directly from the issuer's own site. Where this entry
cites a clause it was read, except for clauses 8 to 14 of EPCIS, which are cited by title from the
contents pages and are marked as such.

## Known gaps

- Whether an EPCIS 2.1 exists or is in ballot. A search summary says it is planned for the end of 2026
  and GS1's own page refused the fetch. GS1's standards development work group page or a GSMP work
  request would establish it, and the answer would change `status` from `current` to `evolving`.
- Clauses 8 to 14 of EPCIS were not read beyond their headings. The capture and query service
  semantics, the standing query behaviour that recordTime exists to support (8.2.5.2), the redaction
  rules (8.2.2) and the conformance clause (14) are recorded here only by title.
- The CBV's standard vocabulary values themselves. Clause 7 of CBV runs to about 1 300 lines of
  business step, disposition and business transaction type values and was not read. Which disposition
  values exist matters for anyone trying to represent a suspect or quarantined status in EPCIS, and
  that question is open here.
- Whether any regulator or accredited scheme requires EPCIS. Only a named instrument or scheme rule
  would establish it, and none was found.
