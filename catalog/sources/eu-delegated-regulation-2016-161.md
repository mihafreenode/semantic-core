---
id: eu-delegated-regulation-2016-161
lineage: eu-delegated-regulation-2016-161
title: Commission Delegated Regulation (EU) 2016/161 supplementing Directive 2001/83/EC by laying down detailed rules for the safety features appearing on the packaging of medicinal products for human use
issuer: European Commission, as a delegated act under Directive 2001/83/EC
identifier: Commission Delegated Regulation (EU) 2016/161 of 2 October 2015, OJ L 32, 9.2.2016, p. 1
edition: the consolidated text 02016R0161 — EN — 01.01.2022 — 003.001, incorporating Delegated Regulations (EU) 2021/457, 2021/1686 and 2022/315
status: current
status_checked: 2026-09-20
type: law-or-regulation
type_confidence: clear
obligation_basis:
  - mandatory-by-law | it is a Commission delegated regulation, directly applicable in the Member States, supplementing Directive 2001/83/EC on safety features for medicinal products for human use
  - conditionally-applicable | Article 2 limits it to prescription medicinal products bearing safety features unless listed in Annex I, non-prescription products listed in Annex II, and products to which a Member State has extended the scope
jurisdiction: [eu-eea, eu-member-state]
text_availability: public
url: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02016R0161-20220101
packs:
  - supply-chain-chain-of-custody | four vocabulary rows and one fable rest on it; the pack cites Articles 4, 10, 11, 12, 25 and 36(b) | the pack did not read it; all six cited provisions were read here from the consolidated text
topics: [serialisation, unique-identifier, anti-tampering-device, decommissioning, repositories-system, verification, falsified-medicines, alerts, wholesale-distribution, pharmacy]
applicability:
  - LIKELY RELEVANT | manufacturer, regulated-product, eu-eea | Articles 4 to 9 place the unique identifier and the anti-tampering device on the packaging and specify their composition, carrier, printing and placement
  - LIKELY RELEVANT | distributor, regulated-product, eu-eea | Chapter III and the wholesaler articles set when a wholesaler must verify and decommission, and the repositories system carries a list of wholesalers for that purpose
  - LIKELY RELEVANT | regulated-product, personal-data-processing | the repositories system records every verification and decommissioning event and must produce reports allowing competent authorities to check compliance and investigate potential falsification
  - MAY APPLY | clinical-or-health, regulated-product | Article 25(2) lets a healthcare institution verify and decommission at any time the product is in its physical possession, provided no sale intervenes
  - MAY APPLY | regulator-supervision, regulated-product | Article 36 requires immediate provision of information to national competent authorities and the European Medicines Agency on request
  - DOES NOT APPEAR RELEVANT | regulated-product, non-european | it is Union law; the United States serialisation regime is a separate instrument and a separate register row
  - REQUIRES SPECIALIST DETERMINATION | manufacturer, regulated-product, eu-eea | whether a given product bears safety features turns on Article 54a of Directive 2001/83/EC read with Annexes I and II and any national extension, which this Regulation states and does not settle
versions:
  - Regulation (EU) 2016/161 | original | 2015-10-02 | OJ L 32, 9.2.2016, p. 1
  - Delegated Regulation (EU) 2021/457 | amending | 2021-01-13 | OJ L 91, 17.3.2021
  - Delegated Regulation (EU) 2021/1686 | amending | 2021-07-07 | OJ L 332, 21.9.2021
  - Delegated Regulation (EU) 2022/315 | amending | 2021-12-17 | OJ L 55, 28.2.2022
  - Consolidated text 02016R0161 — EN — 01.01.2022 — 003.001 | consolidated | 2022-01-01 | the version read; EUR-Lex states that a consolidated text "is meant purely as a documentation tool and has no legal effect"
supersedes:
superseded_by:
related_sources: [gs1-epcis-2-0, iso-22095-2020, iso-22005-2007, fsc-std-40-004-v3-1, external:Directive 2001/83/EC, external:ISO/IEC 16022:2006, external:ISO/IEC 15418:2009, external:ISO/IEC 15459-3:2014, external:ISO/IEC 15434:2006]
researched: 2026-09-20
research_depth: partial
---

# Commission Delegated Regulation (EU) 2016/161, safety features on medicinal products

## Source fact

SOURCE FACT. **What was read.** The consolidated text `02016R0161 — EN — 01.01.2022 — 003.001` from
EUR-Lex on 2026-09-20: the amendment table, Chapter I Articles 1 to 3, Chapter II Articles 4 to 9, Chapter
III Articles 10 to 13, Article 25 and its context, and Article 36 in full. **All six provisions the pack
cites — Articles 4, 10, 11, 12, 25 and 36(b) — were read.** The remaining chapters, on manufacturers'
obligations, wholesalers' obligations, the establishment and governance of the repositories system, and
the Annexes, were read only as far as the cited articles refer to them.

SOURCE FACT. **The version read is a documentation tool and not the law.** EUR-Lex prints on it: "This text
is meant purely as a documentation tool and **has no legal effect** ... The authentic versions of the
relevant acts, including their preambles, are those published in the Official Journal".

SOURCE FACT. **Three amendments are consolidated into it**: Delegated Regulation (EU) 2021/457 of 13
January 2021, (EU) 2021/1686 of 7 July 2021, and (EU) 2022/315 of 17 December 2021.

SOURCE FACT. **Two safety features, and they answer two different questions.** Article 3(2)(a): "'unique
identifier' means the safety feature enabling the **verification of the authenticity and the
identification** of an individual pack of a medicinal product". Article 3(2)(b): "'anti-tampering device'
means the safety feature allowing the verification of **whether the packaging of a medicinal product has
been tampered with**."

SOURCE FACT. **Article 10 splits verification in two.** "When verifying the safety features, manufacturers,
wholesalers and persons authorised or entitled to supply medicinal products to the public shall verify the
following: (a) **the authenticity of the unique identifier**; (b) **the integrity of the anti-tampering
device**."

SOURCE FACT. **Authenticity is established by a database lookup.** Article 11: "[M]anufacturers,
wholesalers and persons authorised or entitled to supply ... shall check the unique identifier against the
unique identifiers stored in the repositories system ... **A unique identifier shall be considered
authentic when the repositories system contains an active unique identifier with the product code and
serial number that are identical to those of the unique identifier being verified.**"

SOURCE FACT. **The unique identifier's composition, in five elements plus two constraints.** Article 4: a
sequence unique to a given pack, consisting of a **product code** identifying at least name, common name,
pharmaceutical form, strength, pack size and pack type; a **serial number** of at most 20 characters
"generated by a deterministic or a non-deterministic randomisation algorithm"; a national reimbursement
number where required; the **batch number**; and the **expiry date**. "**The probability that the serial
number can be guessed shall be negligible and in any case lower than one in ten thousand.**" And the
combination of product code and serial number must stay unique "until at least one year after the expiry
date of the pack or five years after the pack has been released for sale or distribution ..., **whichever
is the longer period**."

SOURCE FACT. **Decommissioning, defined as a status change that forecloses verification.** Article 3(2)(c):
"the operation changing the active status of a unique identifier stored in the repositories system ... to a
**status impeding any further successful verification** of the authenticity of that unique identifier."

SOURCE FACT. **A decommissioned pack may not move, with four exceptions.** Article 12: "A medicinal product
bearing a unique identifier which has been decommissioned **shall not be further distributed or supplied to
the public** except" where it was decommissioned for export outside the Union, or earlier than supply under
named articles, or for disposal, or for provision to national competent authorities.

SOURCE FACT. **And decommissioning is reversible, under conditions and within ten days.** Article 13
permits reverting to active status only if "the person performing the reverting operation is covered by the
same authorisation or entitlement and **operates in the same premises** as the person that decommissioned
the unique identifier" and "the reverting of the status takes place **not more than 10 days** after the
unique identifier was decommissioned".

SOURCE FACT. **Physical possession is a legal trigger here.** Article 25(2): persons supplying to the
public "operating within a **healthcare institution** may carry out that verification and decommissioning
**at any time the medicinal product is in the physical possession of the healthcare institution**, provided
that **no sale of the medicinal product takes place** between the delivery of the product to the healthcare
institution and the supplying of it to the public."

SOURCE FACT. Article 25(1) sets the default: verify the safety features and decommission the unique
identifier "**at the time of supplying it to the public**". Article 25(4) extends the duty to products in
physical possession that cannot be returned, products requested as samples by competent authorities, and
products supplied for use as authorised investigational or auxiliary medicinal products.

SOURCE FACT. **A failed verification is classified, by default, as a potential falsification.** Article
36(b): the repositories system shall provide for "the triggering of an alert in the system and in the
terminal where the verification ... is taking place when such verification fails to confirm that the unique
identifier is authentic ... **Such an event shall be flagged in the system as a potential incident of
falsification except where the product is indicated in the system as recalled, withdrawn or intended for
destruction.**"

SOURCE FACT. **And a way to look without triggering the alert.** Article 36(f): "the reading of the
information contained in the two-dimensional barcode ..., the identification of the medicinal product ...
and the verification of the status of the unique identifier, **without triggering the alert** referred to
in point (b)".

SOURCE FACT. **Sixteen operations the repositories system must provide**, from (a) to (p), including
decommissioning; combined identification, verification and decommissioning; cross-border verification;
manual querying by data element; **immediate provision of information to national competent authorities and
the European Medicines Agency on request**; report creation "that allow[s] competent authorities to verify
compliance of individual marketing authorisation holders, manufacturers, wholesalers and persons authorised
... or to investigate potential incidents of falsification"; status reversion; indications that a product
has been "recalled, withdrawn, stolen, exported, requested as a sample ..., indicated as a free sample ...,
or is intended for destruction"; and synchronisation of status between national or supranational
repositories.

SOURCE FACT. **A jurisdictional alert added by amendment.** Article 36(p), inserted by the 2022 amendment,
triggers an alert flagged as a "**non-Union pack**" where the product is manufactured and labelled for the
United Kingdom market, or for the UK together with Cyprus, Ireland or Malta, and the verification does not
take place in Northern Ireland, Cyprus, Ireland or Malta.

SOURCE FACT. **The barcode is exclusive.** Article 9: products bearing safety features "**shall not bear on
their packaging, for the purpose of their identification and verification of their authenticity, any other
visible two-dimensional barcode**" than the one carrying the unique identifier.

SOURCE FACT. **Conformity with named ISO/IEC standards raises a presumption.** Article 5 states four times
that barcodes, coding schemes, product codes and multi-scheme identifiers conforming to ISO/IEC 16022:2006,
ISO/IEC 15418:2009, ISO/IEC 15459-3:2014 and 15459-4:2014, and ISO/IEC 15434:2006 respectively "**shall be
presumed to fulfil the requirements**".

SOURCE FACT. Article 3(2)(d), as amended, defines an "**active unique identifier**" as one "which has not
been decommissioned or which is no longer decommissioned, and which has not been identified as a 'non-Union
pack'".

## Source summary

SOURCE SUMMARY. What it is. The Union's medicines serialisation law: every prescription pack carries a
randomised serial number in a Data Matrix, everyone in the chain checks it against a central repository,
and the last person to hold it switches it off.

SOURCE SUMMARY. **Authenticity here is a property of a database record**, not of the pack: a unique
identifier is authentic when an active one with the same product code and serial number is in the
repositories system.

SOURCE SUMMARY. **Decommissioning is a one-way status change with a ten-day undo**, restricted to the same
person's authorisation and premises.

SOURCE SUMMARY. **A failed check is presumptively a falsification**, and the system says so unless it
already knows the product was recalled, withdrawn or destined for destruction.

SOURCE SUMMARY. What is not established. Most of the Regulation: the manufacturers' and wholesalers'
chapters, the establishment and governance of the repositories system, the transitional provisions and the
Annexes.

## Applicability hints

APPLICABILITY HINT. **The text read is a consolidation and has no legal effect.** The authentic versions
are in the Official Journal.

APPLICABILITY HINT. **Authenticity is a lookup result.** A pack whose identifier is absent from the
repository is not authentic under this Regulation whatever its physical condition, and a pack whose
identifier is present is authentic whatever its physical condition.

APPLICABILITY HINT. **A scan that fails is recorded as a potential falsification incident** unless the
system already carries a recalled, withdrawn or for-destruction indication.

APPLICABILITY HINT. **There is a read-only operation.** Article 36(f) allows checking status without
raising the alert.

APPLICABILITY HINT. **Physical possession matters here.** Article 25(2) hangs the timing of verification
on possession by a healthcare institution and on no sale intervening.

APPLICABILITY HINT. **Only one two-dimensional barcode may be visible** for identification and
authenticity verification.

## What it asks about

- **Obligation families.** Place a compliant unique identifier and an anti-tampering device; encode and
  print them; verify authenticity and integrity; decommission at the right moment; not distribute
  decommissioned packs; connect to the national repository; operate a repositories system providing sixteen
  named operations.
- **Distinctions it insists on.** Authenticity of the identifier against integrity of the anti-tampering
  device. Active against decommissioned status. Verification that triggers an alert against reading that
  does not. Supply to the public against sale. Recalled, withdrawn, stolen, exported, sampled, free sample
  and intended-for-destruction as distinct indications.
- **Actors and responsibilities.** Manufacturers, wholesalers, persons authorised or entitled to supply to
  the public, healthcare institutions, marketing authorisation holders, national competent authorities and
  the European Medicines Agency; the repositories system itself carries duties.
- **Decisions it expects.** When to decommission; whether a reversion is within ten days and by the same
  authorisation in the same premises; whether a product is in scope under Article 54a and the Annexes.
- **Evidence and records.** The repositories system is the record: it holds every identifier's status, must
  produce compliance reports for competent authorities, and must supply information on request immediately.
- **Lifecycle and time.** Uniqueness must outlast the pack — one year past expiry or five years past
  release, whichever is longer. Decommissioning has a ten-day reversal window.
- **Review, correction and reassessment.** Article 13's reversion is the correction mechanism, bounded by
  person, premises and time.
- **External dependencies.** Directive 2001/83/EC for scope and for definitions; five ISO/IEC standards for
  the presumptions in Article 5, none of which this catalog holds.
- **Assurance implications.** Whether an alert was raised, and whether it was investigated as a
  falsification or explained away; and whether the repository's status is what anyone is relying on.

## Semantic reading

SEMANTIC READING. **Authenticity as the result of a database lookup, in a corpus where it has meant a
property of an object.** Article 11 treats a unique identifier as authentic **when the repositories system
contains an active unique identifier** with an identical product code and serial number. Our reading is that this is a genuinely different concept, not a loose usage. For
[InterPARES](interpares-project.md) and for [Duranti and Stanfield](mason-seng-electronic-evidence-5th-ch6.md),
authenticity is identity plus integrity maintained over time, presumed on evidence about creation and
custody. **Here it is a matching condition between a string on a box and a row in a repository, evaluated
at the moment of the scan**, and it can change without the pack changing: decommission the identifier and
the same physical pack fails the same test. **The section is written on the collisions page.** The
consequence for an assurance corpus is direct: *authentic* in this tradition is not a claim about a thing,
it is a claim about a system's state, and the thing that can be falsified is the database.

SEMANTIC READING. **The Regulation splits what the archival tradition fuses, and maps the halves onto two
pieces of packaging.** Article 10: verify "(a) the authenticity of the unique identifier; (b) the integrity
of the anti-tampering device." Our reading is that this is **identity and integrity given separate physical
carriers** — the archival tradition's two components of authenticity, one answered by a serial number and a
lookup, the other by a seal. It is the cleanest operationalisation of that pair the catalog holds, and it
is also where it breaks: **the pack's identity is verified against a database and its integrity against a
glued flap**, and neither test knows anything about the other's subject.

SEMANTIC READING. **A system that classifies its own failures, by default, as crimes.** Article 36(b): a
a failed verification is to be flagged in the system as a **potential incident of falsification**, except
where the product is indicated in the system as recalled, withdrawn or intended for destruction. Our
reading is that the default is doing real work: most alerts in such systems are data errors, duplicate
scans and upload timing, and the law nevertheless requires the event to be recorded as a potential
falsification unless one of three specific indications is already present. **The register carries a row
for a national medicines verification organisation's alert-handling guideline, marked as a secondary
carrier; this is why such guidelines exist.** The catalog's `failure` and `finding` collisions both turn on
who characterises an event; **here the characterisation is automatic, pre-assigned and adverse**, and the
only escape is a state the system already holds.

SEMANTIC READING. **Physical possession is decisive here and irrelevant one item earlier.**
[FSC-STD-40-004](fsc-std-40-004-v3-1.md) excludes from its chain of custody every party that holds the
material without owning it. Article 25(2) of this Regulation hangs the timing of a legal duty on the
product being "**in the physical possession of the healthcare institution**", with the condition that no
sale intervenes. Our reading is that **the two instruments are cutting the same supply chain on opposite
axes**: FSC follows title because what it assures is a claim, which only an owner can make; the medicines
regime follows possession because what it prevents is a falsified pack reaching a patient, and the last
holder is the last chance. **Two traditions in one register section, two answers to what a supply chain
is, and the catalog's `custody` collision now holds both.**

SEMANTIC READING. **A one-way operation with a ten-day undo, bounded by premises.** Decommissioning changes
status to one "impeding any further successful verification", and Article 13 allows reversion only by
someone under the same authorisation, in the same premises, within ten days. Our reading is that this is a
**deliberately weak irreversibility**, engineered around a known operational reality — a pack scanned at
the counter and then not sold — and that it is a more honest design than an absolute rule would be.
[MoReq2010](moreq2010-v1-1.md)'s destructibility principle requires content to be genuinely erasable;
this Regulation requires a status to be genuinely unusable **and then supplies a documented exception with
three conditions**. **The catalog has no way to record that an irreversible act has a bounded reversal**,
and this is the clearest instance it has met.

SEMANTIC READING. **Uniqueness required to outlast the object it identifies.** Article 4(d): the
combination of product code and serial number must be unique "until at least one year after the expiry date
of the pack or five years after the pack has been released ..., whichever is the longer period." Our
reading is that **an identifier's lifetime is set by the investigation that might follow the pack, not by
the pack** — the same reasoning as a retention schedule, arrived at inside a technical specification, and
expressed as a constraint on a namespace rather than on a record. It sits beside Article 4(c), which makes
the serial number's guessability a probability constraint, "lower than one in ten thousand". **A regulation
that states a cryptographic-style property and a retention-style property in consecutive subparagraphs**,
and the catalog's condition tokens can express neither.

SEMANTIC READING. **Conformity with five ISO/IEC standards raises a presumption, and none of them is
held.** Article 5 says four times that conforming barcodes, coding schemes and product codes are presumed
to fulfil the requirements. Our reading is that this is the `presumption-or-safe-harbour`
obligation basis operating inside a delegated act, and that the catalog's coverage of it is the usual
shape: **the law is free and the standards it makes presumptively sufficient are sold.** The same structure
the electrical cluster documented thirty times for harmonised standards under Union product law appears
here in a medicines instrument, and the register has no row for any of the five.

## Assurance questions

- When a verification fails, is the event recorded as a potential falsification incident? The system is
  required to flag it as one unless the product is already marked recalled, withdrawn or for destruction.
- Is anyone reading a pack's status with the alert-free operation of Article 36(f), and is that the right
  operation for what they are doing?
- Where a decommissioned identifier was reverted, was it within ten days, by the same authorisation, in the
  same premises?
- Where a healthcare institution verified early, can it show that no sale took place between delivery and
  supply?
- Does the organisation treat "authentic" as a statement about the pack or about the repository? Under this
  Regulation it is the second.
- Is more than one two-dimensional barcode visible on the packaging? Article 9 forbids it for this purpose.

## Specialist questions

- **Most of the Regulation was not read**: the manufacturers' and wholesalers' chapters, the establishment,
  governance and funding of the repositories system, the transitional provisions and the Annexes.
- The preamble was not read; the consolidated text's own notice says the authentic versions include the
  preambles.
- Directive 2001/83/EC, which supplies the scope trigger in Article 54a and the definitions Article 3(1)
  imports, is not held.
- The five ISO/IEC standards that carry Article 5's presumptions are not held and have no register rows.
- What each of the three amendments changed, beyond the Northern Ireland provisions visible as M3, was not
  established.

## Terminology

- **unique identifier** the safety feature enabling verification of the authenticity and identification of
  an individual pack; a product code, a randomised serial number of at most 20 characters, a national
  reimbursement number where required, the batch number and the expiry date.
- **anti-tampering device** the safety feature allowing verification of whether the packaging has been
  tampered with.
- **authentic**, of a unique identifier: the condition that the repositories system contains an **active**
  unique identifier with an identical product code and serial number. **A property of the repository's
  state at the moment of the check.**
- **decommissioning** changing the active status of a stored unique identifier to a status impeding any
  further successful verification; reversible within ten days by the same authorisation in the same
  premises.
- **active unique identifier** one not decommissioned or no longer decommissioned, and not identified as a
  non-Union pack.
- **healthcare institution** a hospital, in- or outpatient clinic or health centre.
- **potential incident of falsification** the default classification of a verification that fails to
  confirm authenticity.
- **repositories system** the set of national and supranational repositories that must provide sixteen
  named operations, from alerting to report creation to status synchronisation.

## Pack relationships

`supply-chain-chain-of-custody.md` rests four vocabulary rows and one fable on this Regulation and cites
Articles 4, 10, 11, 12, 25 and 36(b). **All six were read.**

**What a reading adds.** That Article 11 makes authenticity a database condition rather than a property of
the pack. That Article 36(b) assigns a default legal characterisation to a failed scan, with three named
escapes. That Article 36(f) provides a read that does not raise the alert. That Article 13 gives
decommissioning a bounded reversal — ten days, same authorisation, same premises. And that Article 25(2)
makes **physical possession** the hinge of the timing rule, which is the opposite of the FSC scheme the
pack also holds.

**The register's neighbouring row** for a national medicines verification organisation's alert-handling
guideline, marked a secondary carrier, is explained by Article 36(b): a system required to flag failures as
potential falsifications generates a body of practice about what to do with the flags.

**Nothing in any pack was changed.**

## Provenance

Read on 2026-09-20 from EUR-Lex, the consolidated text `02016R0161 — EN — 01.01.2022 — 003.001` at
`https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A02016R0161-20220101`, converted to text
locally. Every quotation above is from that text.

**The consolidation is not the law and says so.** EUR-Lex prints on it that the text "is meant purely as a
documentation tool and has no legal effect" and that the authentic versions are those in the Official
Journal. It is used here because it shows the three amendments in place and marks each amended passage with
its amending act; **a citation intended to bind should go to the Official Journal texts.**

An address for a later consolidation was tried first and returned "The requested document does not exist",
so the 1 January 2022 consolidation is the most recent one this reading located.

## Known gaps

- The preamble and most of the Articles.
- Annexes I and II, which determine scope together with Article 54a of Directive 2001/83/EC.
- Directive 2001/83/EC itself.
- ISO/IEC 16022:2006, 15418:2009, 15459-3:2014, 15459-4:2014 and 15434:2006, which carry Article 5's
  presumptions.
- Whether a consolidation later than 1 January 2022 exists.
