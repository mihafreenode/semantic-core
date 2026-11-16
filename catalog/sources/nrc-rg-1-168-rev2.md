---
id: nrc-rg-1-168-rev2
lineage: nrc-rg-1-168
title: NRC Regulatory Guide 1.168 Revision 2, Verification, Validation, Reviews, and Audits for Digital Computer Software Used in Safety Systems of Nuclear Power Plants
issuer: United States Nuclear Regulatory Commission, Office of Nuclear Regulatory Research
identifier: RG 1.168, Revision 2; ADAMS Accession No. ML13073A210
edition: July 2013, Revision 2; the draft was issued as DG-1267 in August 2012. The NRC's own periodic review of December 2023 decided "Revise", and no Revision 3 had been issued when the register of guides was checked on 2026-09-24
status: current
status_checked: 2026-09-24
type: guidance
type_confidence: clear
obligation_basis:
  - voluntary-guidance | "RGs are not substitutes for regulations and compliance with them is not required", and a footnote defines voluntarily as the licensee "seeking the action of its own accord, without the force of a legally binding requirement"
  - presumption-or-safe-harbour | it "describes a method the staff of the U.S. Nuclear Regulatory Commission (NRC) considers acceptable for use in complying with NRC regulations" for verification, validation, reviews and audits of safety system software
jurisdiction: [non-european]
text_availability: public
url: https://www.nrc.gov/docs/ML1307/ML13073A210.pdf
packs:
topics: [software-verification-and-validation, independent-verification-and-validation, independence, software-integrity-level, endorsement-with-exceptions, nuclear-safety-systems, backfitting, anomaly-reporting, superseded-edition]
applicability:
  - LIKELY RELEVANT | software-development, safety-related-control-system, non-european | it is the NRC's accepted method for verification and validation of digital computer software used in the safety systems of nuclear power plants
  - LIKELY RELEVANT | regulator-supervision, safety-related-activity | the staff applies it in licensing reviews through the Standard Review Plan, and the guide states what the staff will and will not do with it
  - LIKELY RELEVANT | internal-control-system, quality-management | its positions are written against the quality assurance criteria of Appendix B to 10 CFR Part 50, criterion by criterion
  - MAY APPLY | software-producer, supplier, software-development | it reaches an external organisation performing the verification and validation work, while leaving the responsibility with the applicant or licensee
  - DOES NOT APPEAR RELEVANT | software-development, eu-eea | it is a United States instrument resting on 10 CFR Parts 50 and 52; its own periodic review records an industry committee exploring IEC standards instead
  - DOES NOT APPEAR RELEVANT | network-and-information-security, safety-related-control-system | it states that the two standards it endorses are not endorsed as appropriate for compliance with the cyber security regulation at 10 CFR 73.54
  - REQUIRES SPECIALIST DETERMINATION | software-development, safety-related-control-system | which edition of the endorsed standard governs a given licensing basis is a question about that basis, not about the guide
versions:
  - RG 1.168 Revision 0 | superseded | 1997-09 | the first issue; the draft was DG-1054
  - RG 1.168 Revision 1 | superseded | 2004-02 | the draft was DG-1123
  - RG 1.168 Revision 2 | current | 2013-07 | the edition read; the periodic review of December 2023 decided Revise and no revision had issued by 2026-09-24
supersedes: external:RG 1.168 Revision 1
superseded_by:
related_sources: [faa-ac-20-115d, faa-ac-20-174, iso-iec-ieee-15288-2023, external:IEEE Std 1012-2004, external:IEEE Std 1012-2016, external:IEEE Std 1012-2024, external:IEEE Std 1028-2008, external:IEEE Std 603-1991, external:IEEE Std 7-4.3.2-2003, external:NRC RG 1.152, external:ASME/NQA-1-2008]
researched: 2026-09-24
research_depth: full
---

# NRC RG 1.168 Rev. 2, Verification, Validation, Reviews and Audits for Safety System Software

## Source fact

SOURCE FACT. **Free from the regulator, and it is the reason this entry exists.** IEEE Std 1012, which the
register names at its 2016 edition, is sold by IEEE, as is the 2024 edition that replaced it. **This
regulatory guide is an instrument that gives IEEE Std 1012 standing in a regulated sector, and the NRC
publishes it at no charge.** Downloaded and read in full on 2026-09-24, fifteen pages.

SOURCE FACT. **What was read.** The whole guide: the introduction, the discussion, all eight staff
regulatory positions, the annex-by-annex endorsement list for both standards, and the implementation
section. Also read in full: the NRC's **periodic review memorandum of December 2023**, two pages,
ML23345A135, which decides the guide's fate and is quoted separately below.

SOURCE FACT. The identity. Regulatory Guide 1.168, Revision 2, "Verification, Validation, Reviews, and
Audits for Digital Computer Software Used in Safety Systems of Nuclear Power Plants", **July 2013**, Office
of Nuclear Regulatory Research, ADAMS Accession No. ML13073A210. The draft was DG-1267, August 2012.

SOURCE FACT. **Which edition it endorses.** "This RG endorses IEEE Std. 1012-2004, 'IEEE Standard for
Software Verification and Validation' ... and IEEE Std. 1028-2008, 'IEEE Standard for Software Reviews and
Audits'", the first "with the exceptions stated in the staff regulatory guidance of this RG".

SOURCE FACT. **Three editions have passed since.** IEEE Std 1012-2016 and IEEE Std 1012-2024 have both been
published, the second carrying an IEEE Xplore status of Active and the 2016 edition a status of
**Superseded**, both read from the publisher's free records on 2026-09-24.

SOURCE FACT. **The regulator has recorded that its own guide is out of date.** The periodic review of
December 2023 decides "Revise" and states: "**The staff would like to consider endorsing IEEE Std.
1012-2016, with potential exceptions and additions**", noting that "[t]he current scope of IEEE Std.
1012-2016 has expanded to include both system and hardware activities" while the endorsed edition "only
discusses software V&V activities". It concludes that "a revision to RG 1.168, Revision 2 is warranted",
estimates the work at "**Approximately .3 FTE**", expects a draft for public comment in nine to twelve
months from a start in fiscal year 2024, and adds that "[t]hese plans are tentative and subject to change".

SOURCE FACT. **A consequence the review records.** The committee for another nuclear standard "recently
voted to explore the use of International Electrotechnical Commission (IEC) Standards versus the use of
IEEE-1012", which the review gives as evidence of the inefficiency of the guide's own integrity-level
position.

SOURCE FACT. **The three forms of independence, named in the guide.** "IEEE Std. 1012-2004 provides
guidance for establishing financial, managerial, and technical independence for software V&V." The guide
says financial independence gives freedom over the verification organisation's budget, managerial
independence gives freedom over its schedules, and technical independence answers the requirement that
design verification be performed by people other than those who prepared the design.

SOURCE FACT. **And a fourth form it rejects.** "The new IEEE concept of **conditional independence** in
Annex C, Table C.1 is not acceptable to the NRC staff."

SOURCE FACT. **How far independence has to go.** A verifying organisation "should not be part of the design
organization's development effort", and "[t]he independent verifiers should be at least as proficient, and
preferably more proficient" than the designers. But the standard's own statement that the responsibility
"is vested in an organization that is separate from the development organization" is read down: the staff
position "is that this does not mean that a separate company should perform independent V&V".

SOURCE FACT. **Endorsement runs annex by annex.** Of the eight informative annexes of IEEE Std 1012-2004,
Annex B is endorsed with one exception, Annex F is endorsed with one exception, and Annexes A, C, D, E and
G are not endorsed, each with a stated reason: that it gives no implementation guidance, that it gives
inadequate guidance, or that "no consensus exists on measures for evaluating the quality and coverage of
the V&V tasks".

SOURCE FACT. **It adds obligations as well as subtracting them.** The staff "takes exception to the
'optional' status of some tasks" and treats audits, regression analysis and testing, secure analysis, test
evaluation and evaluation of user documentation as part of the minimum set for safety system software.

SOURCE FACT. **The most elaborate statement of non-bindingness the wave has met.** "[R]Gs are not
substitutes for regulations and compliance with them is not required." A footnote defines voluntary as the
licensee "seeking the action of its own accord, without the force of a legally binding requirement". The
staff "may not represent to the licensee that the licensee's failure to comply with the positions in this
RG constitutes a violation" unless the guide is part of the licensing basis. "The staff does not intend or
approve any imposition or backfitting of the guidance in this RG." And a licensee who believes the guide is
being applied as if it bound them "may file a backfit appeal with the NRC".

SOURCE FACT. **Its own account of its history does not match the regulator's register.** The guide states
that "[t]he original version of this RG endorsed IEEE Std. 1012-1998 and IEEE Std. 1028-1997". The NRC's
register of guides dates Revision 0 to September 1997 and Revision 1 to February 2004; IEEE Std 1012-1998
did not exist in September 1997, so the sentence most plausibly describes Revision 1.

## Source summary

SOURCE SUMMARY. What it is. Fifteen pages by which a regulator adopts two standards it does not publish,
clause by clause and annex by annex, subtracting what it will not accept and adding what the standards
leave optional.

SOURCE SUMMARY. **It endorses an edition three revisions old**, and the regulator's own periodic review
says so, names the successor it would like to endorse, and has not been acted on in the time since.

SOURCE SUMMARY. **It is the free document that names IEEE Std 1012's three forms of independence.** The
standard itself could not be obtained; this is a regulator's reading of it, at the 2004 edition.

SOURCE SUMMARY. **Non-bindingness here comes with a remedy.** A licensee who is treated as though the guide
bound them has a named procedure to complain through.

SOURCE SUMMARY. What is not established. IEEE Std 1012 at any edition, IEEE Std 1028-2008, the annexes
these positions accept and reject, and the Standard Review Plan and branch technical position the guide
sends its reader to.

## Applicability hints

APPLICABILITY HINT. **IEEE Std 1012 is not free; this guide is.** Anyone needing to know what the standard
covers, what its integrity levels do and what its three forms of independence are can read a regulator's
account at no cost.

APPLICABILITY HINT. **Ask which edition, and expect the answer to be old.** The guide endorses the 2004
edition; the publisher's current edition is the 2024 one; the regulator recorded in December 2023 that it
would like to move to the 2016 one.

APPLICABILITY HINT. **An endorsement is not a blanket.** Five of eight annexes are not endorsed, two are
endorsed with exceptions, and five tasks the standard makes optional are treated as mandatory.

APPLICABILITY HINT. **Integrity level 4 is the expected assignment** for nuclear power plant safety system
software, or a demonstrated mapping to it.

APPLICABILITY HINT. **Independence is organisational, not corporate.** The verifying organisation must sit
outside the development effort; it need not be a different company.

APPLICABILITY HINT. **Compliance is not required, and there is a route to say so.** A licensee may file a
backfit appeal if the guide is applied as if it were binding.

APPLICABILITY HINT. **It does not reach cyber security.** The guide says the two standards are not endorsed
for compliance with 10 CFR 73.54.

## What it asks about

- **Obligation families.** Assign integrity level 4 or demonstrate a mapping to it; place verification
  outside the development effort with financial, managerial and technical independence; perform the five
  tasks the standard leaves optional; keep verification materials as quality assurance records; describe
  in the verification plan any audits relied on.
- **Distinctions it insists on.** The endorsed against the not endorsed, annex by annex. Optional in the
  standard against necessary for safety system software. Organisational separation against corporate
  separation. Guidance against regulation, and voluntary use against a licensing basis. Accidental
  against malicious acts, the second belonging to another regime.
- **Actors and responsibilities.** The applicant or licensee, who keeps ultimate responsibility even when
  an outside organisation did the work; the verification organisation; the design organisation it must not
  belong to; the NRC staff, whose permitted and forbidden conduct the implementation section sets out.
- **Decisions it expects.** Whether to use the standard's integrity-level method or map another to it;
  which optional tasks sit inside the verification organisation and which elsewhere; whether to adopt the
  guide at all, and whether adopting it changes the licensing basis.
- **Evidence and records.** The software verification and validation plan; the verification materials kept
  as quality assurance records under criterion XVII; the organisational mapping demonstrating
  independence.
- **Lifecycle and time.** "[A]ll aspects of the software life cycle within the system life-cycle context",
  with regression analysis and testing after modification named as part of the minimum set.
- **Review, correction and reassessment.** Audits, inspections, walkthroughs and reviews through the second
  endorsed standard; and the guide's own periodic review, which is published and dated.
- **External dependencies.** Two IEEE standards endorsed, four more named, an ASME/NQA standard, an EPRI
  topical report, the Standard Review Plan, a branch technical position and two further regulatory guides.
  **None is held.**
- **Assurance implications.** Whether a verification conclusion rests on an organisation that was
  independent in all three senses; whether the tasks performed were the standard's minimum or the
  regulator's larger minimum; and which edition of the standard the claim is against.

## Semantic reading

SEMANTIC READING. **A third regulator endorsing a named edition its publisher has replaced, and this one
has recorded that it knows.** [AC 20-115D](faa-ac-20-115d.md) recognises the current edition;
[AC 20-174](faa-ac-20-174.md) names an edition retired in 2023 and has not been revised; this guide names
an edition retired in 2017 and again in 2025. **Three instruments, two regulators, two sectors.** The
convergence is not that regulators are careless. It is structural: **a recognition instrument names an
edition by date, because that is the only way to make the reference precise, and precision is exactly what
prevents it from following the standard.** `docs/reference-ancestry-analysis-2026-09-20.md` warns that
agreement between documents of one issuer must be discounted as a shared upstream; **the FAA and the NRC
share no upstream, so this is the kind of agreement that counts.**

SEMANTIC READING. **And here the regulator's own review is a readable, dated, quantified statement of the
gap.** The December 2023 memorandum names the successor edition, says what it would fix, estimates the work
at "[a]pproximately .3 FTE", predicts a draft in nine to twelve months from fiscal year 2024, and warns
that "[t]hese plans are tentative and subject to change". **Nearly three years later the guide stands
unrevised.** This is the first source in the wave that publishes, in advance and in its own words, **a
prediction about itself that can be checked against the outcome** — the assurance question here is not
whether an obligation was met but whether a stated intention was carried out, and the corpus has no way to
record an obligation whose subject is the issuer's own future conduct.

SEMANTIC READING. **Endorsement with exceptions is the typed provision-level relation, worked out in full.**
Five annexes not endorsed with three distinct reasons; two endorsed with named carve-outs; five optional
tasks promoted to a minimum set; one concept in one table of one annex rejected outright. **Item 90 found
the FAA ordering a circular above section 5.2 of a standard and called that gap three of
`docs/normative-sources-as-semantic-models-2026-09-24.md`. This is the same gap at full extent**: not one
relation but a table of them, each with a direction, a scope, a granularity and a reason. **A corpus that
recorded "RG 1.168 endorses IEEE Std 1012-2004" would be saying something materially false**, because more
of the standard's informative material is refused than accepted, and the obligations are both narrower and
wider than the standard's.

SEMANTIC READING. **Non-bindingness with a remedy, which is new.** The wave has recorded four framings of
optional obligation: voluntary with seizure as the alternative, compelling nothing but withholding the
claim, forbidding citation as a requirement, and optional to adopt but total once adopted. Item 90 added a
fifth, the issuer releasing itself. **This is a sixth and it is of a different order**: not a statement
about the force of the instrument but **a procedure the regulated party may invoke against the regulator
for treating it as binding**, with the prohibited staff conduct enumerated and a named appeal route.
**Everywhere else in this corpus non-bindingness is asserted; here it is enforced, and the enforcement runs
against the issuer.** Our reading is that this is what the other five would look like if anyone had to make
them work.

SEMANTIC READING. **Independence at last has a witness with three axes, and a fourth that was refused.**
The [independence collision](../collisions.md) already holds a state of mind and appearance, an attribute
of a function, a structural property of a body, a graded quantity, and a word demoted in favour of
impartiality. **This entry brings a decomposition**: financial as freedom over budget, managerial as
freedom over schedule, technical as separation of the verifier from the author. And it brings a
**disagreement about whether a form exists at all** — the standard's conditional independence is declared
unacceptable, so the same table both offers a form of independence and is told it may not. **No other
collision in the catalog contains a sense that a second source refuses to admit as a sense.**

SEMANTIC READING. **The attribution chain has to be stated, because we did not read the standard.** Every
statement here about what IEEE Std 1012 contains is the NRC's account of the 2004 edition, in a document
whose purpose is to depart from it. **That is a regulator's reading, published under its own name, which is
a better witness than a vendor summary and is still not the standard.** The pack's inventory records its
own IEEE 1012 reading as prior familiarity and a search-result summary, with a fetched file that would not
open. **This entry replaces that with something attributable and dated, and does not replace it with the
source.**

SEMANTIC READING. **A standard realigning to a process model, visible from outside the paywall.** The
publisher's free scope for the 2016 edition names "Agreement, Organizational Project-Enabling, Project,
Technical, Software Implementation, Software Support, and Software Reuse process groups"; for the 2024
edition, "Agreement, Organizational Project-Enabling, Technical Management, and Technical Process Groups".
**The catalog holds [ISO/IEC/IEEE 15288:2023](iso-iec-ieee-15288-2023.md), whose clause 6 has exactly those
four groups.** So the free metadata alone shows the verification standard moving onto the life cycle
standard's current structure, and the edition our register names sitting on the older one. **An abstract
is not a substitute for a text, but it is evidence about structure, and structure is what a reader of two
editions most needs.**

SEMANTIC READING. **A regulator's position driving an industry away from the standard it endorses.** The
periodic review gives as evidence of inefficiency that a committee "recently voted to explore the use of
International Electrotechnical Commission (IEC) Standards versus the use of IEEE-1012". **The chain runs:
the guide fixes an integrity level the standard meant to be chosen; the fixed level maximises the task
count; the task count grows with each edition; an industry body starts looking elsewhere.** Nothing in this
corpus's vocabulary connects an endorsement to the adoption of the endorsed document, and this is the first
source that reports the connection running backwards.

## Assurance questions

- Which edition of the verification standard does a claim rest on, and which edition does the endorsement
  the claim relies on actually name? Here the two are twenty years and three revisions apart.
- Was the verification organisation independent in all three senses, and which of the three was checked?
  Budget freedom, schedule freedom and separation from the author are different facts with different
  evidence.
- Was any conditional form of independence relied on? One regulator has declared that form unacceptable.
- Were the five tasks the standard leaves optional performed, and if they sat outside the verification
  organisation, is that recorded in the plan?
- Was an integrity level assigned, and if it was not level 4, is there a demonstrated mapping to level 4?
- Where an outside organisation performed the work, is anyone treating that as a transfer of
  responsibility? The guide says it is not.
- Where a regulator's guidance is being applied to a party, is it part of that party's licensing basis or
  is it being used as though it were? The two have different consequences and the guide names both.
- Has a published intention by an issuer to revise its own instrument been checked against what it did?

## Specialist questions

- **IEEE Std 1012 is not held at any edition**, and no free route to its text was found. The definitions,
  the integrity-level clause, the task tables and Annexes B, C, F and G were seen only through this guide
  and through the publisher's free abstracts.
- IEEE Std 1028-2008, on reviews and audits, is not held; the anomaly ranking and reporting at its clause
  6.8.3 is named here and was not read.
- Whether the NRC has since begun or abandoned the revision its December 2023 review decided on is a
  question for the docket, not for these documents.
- Branch Technical Position 7-14, the Standard Review Plan chapter 7, RG 1.152 and the EPRI topical report
  are all named as carrying the guidance this guide declines to give, and none was read.
- Whether the guide's statement about which revision endorsed IEEE Std 1012-1998 is an error or a loose
  use of "original version" was not resolved; the dates in the NRC's register are the reason for doubting
  it.

## Terminology

- **endorsement**, of a consensus standard by a regulatory guide: an acceptance of the standard as a method
  the staff considers acceptable, granted in part, subject to stated exceptions and additions, and refused
  for named annexes.
- **independence**, of software verification and validation, in three forms attributed to the endorsed
  standard: **financial**, freedom with respect to the verification organisation's budget; **managerial**,
  freedom with respect to its schedules and overall project cost and schedule considerations; and
  **technical**, verification performed by individuals or groups other than those who prepared the design.
  A fourth, **conditional independence**, appears in the standard's Annex C and is declared not acceptable.
- **independent verification and validation (IV&V)** verification carried out by an organisation outside
  the development effort; the guide states that this "does not mean that a separate company should perform
  independent V&V".
- **software integrity level** one of four levels, the fourth highest, which the standard uses to determine
  the minimum set of verification tasks; safety system software is to be assigned level 4 or a
  demonstrated equivalent.
- **voluntary**, of a licensee's use of the guide: "seeking the action of its own accord, without the force
  of a legally binding requirement or an NRC representation of further licensing or enforcement action".
- **backfitting** the imposition of new positions on an existing licensee, governed by 10 CFR 50.109, and
  the thing the implementation section is written to avoid; a licensee may file a **backfit appeal**.
- **licensing basis** what a facility is actually licensed against; whether the guide is part of it decides
  whether the staff may treat a departure from it as a violation.
- **secondary reference** a standard cited by an endorsed standard, which carries no force of its own
  unless separately incorporated or endorsed.

## Pack relationships

`requirements-verification.md` cites IEEE 1012-2016 for "technical, managerial and financial independence
and anomaly reporting", and records that it influenced the independence and anomaly rows while leaving the
three forms in negative space. Its inventory records the source of that reading as **prior familiarity and
a search-result summary, with a fetched file that was unreadable**.

**IEEE Std 1012 could not be obtained at any edition, so the pack's reading remains unverified against the
standard.** What this entry supplies instead is **a regulator's published account of the same three forms,
at the 2004 edition**, with each one given a content: budget, schedule, and separation of the verifier from
the author. That is enough to move the three forms out of pure negative space and into an attributed
reading, and **not enough to attribute any wording to IEEE.** The distinction is stated here and again in
the collisions page, where the sense is filed under this guide's name and not the standard's.

**Anomaly reporting is not supplied.** The guide points at clause 6.8.3 of IEEE Std 1028-2008 for anomaly
ranking and reporting and at IEEE Std 829-2008 for the documentation requirements. Neither is held, so the
pack's anomaly row is still unsupported by any read source.

**Nothing in any pack was changed.**

## Provenance

The guide was downloaded on 2026-09-24 from the NRC's document server at
`https://www.nrc.gov/docs/ML1307/ML13073A210.pdf` and converted to text locally. A bare request was refused
403 and the same request with ordinary browser headers succeeded; the attempt is recorded because it is
what makes a free government document look unavailable.

The **periodic review memorandum of December 2023**, ML23345A135, was downloaded the same day from the
NRC's own register of Division 1 regulatory guides and read in full. That register was also the source for
the revision history and for the fact that no Revision 3 exists; the page records itself as last reviewed
on 14 September 2026.

The publisher's free records for **IEEE Std 1012-2016** and **IEEE Std 1012-2024** were read on IEEE Xplore
on 2026-09-24: title, status, abstract, scope, purpose, publication date and identifiers. The 2016 edition
carries the status Superseded and a publication date of 29 September 2017; the 2024 edition carries Active
and a publication date of 22 August 2025. **The Definitions section of each is gated behind a sign-in and
was not opened; no account was created.** The full text of both editions is sold, **and no third-party copy
was sought or used**, on the same ground that declined document-sharing and course-server copies of sold
ISO, IEC, RTCA, SAE and INCOSE documents.

**Why this entry exists.** The register names IEEE 1012-2016, which IEEE sells, as it sells the edition that
replaced it. Under the instruction to work what is free and record the rest as not obtainable, the IEEE
1012-2016 row is marked accordingly and this neighbour is written. **It is a neighbour of a different
edition**, and that is said in the register row as well as here: the guide endorses the 2004 edition, and
what it reports about the standard is reported about that edition.

## Known gaps

- **IEEE Std 1012 at every edition**, including the 2004 edition this guide endorses, the 2016 edition the
  register names, and the 2024 edition now current.
- **IEEE Std 1028-2008** and its clause 6.8.3 anomaly ranking and reporting, and IEEE Std 829-2008.
- The annexes of both endorsed standards, which these positions accept and refuse without reproducing.
- Branch Technical Position 7-14, NUREG-0800 chapter 7 and appendix 7.0-A, RG 1.152, and EPRI TR-106439.
- IEEE Std 603-1991, IEEE Std 7-4.3.2-2003 and ASME/NQA-1-2008.
- Whether the revision decided in December 2023 has been started, and what became of the committee vote to
  explore IEC standards in place of IEEE 1012.
