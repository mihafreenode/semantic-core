# Assurance corpus wave, 2026-09-18

A sequential research wave over the unfinished traditions in `catalog/`. One source at a time, each one
finished, validated and recorded before the next begins. This page is the checkpoint: it is rewritten
after every completed unit and never in advance of one, so that whatever it says is true of the
repository as it stands.

**Nothing on this page is a plan that has been half executed.** An item is listed as done only when its
entry exists, its register row links to it, `npm run catalog` passes and the tests pass.

## Where the wave stopped

| | |
| --- | --- |
| last fully completed item | ISA 230, **and with it the audit and assurance cluster, the leftover backlog, and the wave's named work are all finished**. `not researched: interrupted` holds **zero rows** |
| validations run after it | `npm run catalog` green and `tests/catalog.test.ts` green at 24 of 24 after every item. **`npm test` is intermittently red in `tests/normative/` only**, the concurrent session's module, which this wave has not touched. That suite has grown from 515 tests at item 99 to **589 at items 124 and 125**, and the failures come and go with its work in progress: one at item 124, **none at item 125, where the whole suite is green at 589 of 589** |
| entries held | **203 in the catalog**, of which 200 are this wave's. **Three — OWASP ASVS 5.0.0, NIST SP 800-53 Rev. 5 and NIST SP 800-218 — belong to the concurrent session's track and are not the wave's** |
| register rows | **381** — one row split at item 74, a second at item 121a, neighbours added at items 89, 90, 91 and 122, three rows added by the concurrent session — of which 203 researched and **178 gaps**: **interrupted 64 → 0**, not obtainable 20, low value 87, secondary carrier 23, out of scope 48 |
| next exact item | **none is named, and that is the state rather than a pause.** Every row the first wave planned is discharged. What the wave has recorded as worth doing next, in the order it recommended them: **derive one catalog entry twice, blind**, which is the experiment the repository already knows how to run and has never run on the catalog; **upgrade `sources/howard-1968-foundations.md`**, whose own Known gaps names the question a whole cluster failed to answer; and **read `iso-21502-2020`'s text if a licence or a national adoption ever permits it.** None of these is a register row |
| backlog state | the insertion is exhausted and the backlog has been running since item 64. **Traditions 3, 4, 5, 6, 7 and 8 are all closed. The named order is finished.** What remains is the interrupted rows that never had a place in it, and they are now the whole of the work: **statistics and scientific evidence closed**, **decision analysis closed**, **project and programme closed**, **safety and incident investigation closed**, **risk closed**, **metrology closed**, **contract and commercial closed**, **audit and assurance closed** — **0 rows, which is exactly the interrupted count.** Largest cluster first, and a cluster is finished before the next is begun |

## Priority insertion, 2026-09-19

**The order below was interrupted by a request, not replaced by one.** A cluster of electrical standards
was inserted ahead of the remaining traditions. The wave was told explicitly not to replace, truncate,
reorder or forget the existing backlog, so the backlog is left exactly as it was written and this section
sits in front of it. **When the insertion is exhausted the wave resumes at tradition 3, item ISO 13381-1**,
which is where it stood when the insertion arrived.

The insertion is itself sequential and is worked in the order given. Identifiers were given as starting
points: each item's current edition, amendments, corrigenda, supersession status and EN or HD adoption are
to be verified before acquisition, and no different document may be quietly substituted for the one named.

**P1** IEC/HD 60364-4-41 (done) · **P2** IEC/HD 60364-5-52 (done) · **P3** IEC/HD 60364-6 (done) · **P4** the IEC/HD
60364-7 parts that materially define measurement or verification concepts used later in this cluster: **P4.1**
7-710 (done), **P4.2** 7-722 (done) — P4 complete ·
**P5** IEC/EN 61557: all twelve requested parts done — P5 complete · **P6** EN 50678 (done) · **P7**
EN 50699 (done) · then, where needed to establish equipment-side concepts, **P8** IEC 60335-1 (done) · **P9** IEC
60598-1 (done) · **P10** IEC 62368-1 (done) · **P11** IEC 60974-4 (done) · **P12** IEC 62353 (done) · **P13** IEC 60601-1 (done) · **P14**
IEC 61000-4-30 (done) · **P15** IEC 61000-4-15 (done) · **P16** IEC 62586-1 (done) · **P17** IEC 62586-2 (done) · **P18** EN 50160 (done) ·
**P19** IEEE 1459 (done) · **P20** IEEE 519 (done) · **P21** IEC/HD 60364-7-712 (done) · **P22** IEC 62446-1 (done) · **P23** IEC
62446-2 (done) · **P24** IEC 61829 (done) · **P25** IEC 60891 (done) · **P26** the IEC 61851 family, beginning with the parts
relevant to conductive charging and verification: **61851-1 (done)**, selection recorded in the entry · **P27** IEC 62752 (done) · **P28** IEC 62955 (done) · **P29** IEC
60204-1 (done) · **P30** the IEC 62305 family, prioritising the parts relevant to protection measures,
inspection, testing and verification: **62305-3 (done)**, selection recorded in the entry. **P1–P30 complete.**

**Duplication was checked before the first fetch.** The register was searched for every number in the
list and returned nothing: the catalog held no part of IEC 60364, no part of IEC 61557, and none of the
equipment, power quality, photovoltaic, EV charging, machinery or lightning protection standards named.
The only neighbouring things it holds are EN 13306, IEC 31010, IEC 60050-192 and IEC 61508, none of which
overlaps. The cluster opens a nineteenth register section, **Electrical installations and measurement**,
in which no row is cited by any pack.

**What this cluster is expected to be, and what it is not.** Almost every document in it is sold, most by
both the IEC and a CENELEC member, and the entries will therefore be records of identity, edition, status
and structure rather than readings of requirements. That is a weaker kind of entry than tradition 1
produced and the entries say so in their own words. It is still worth holding, because the question these
documents most often get wrong in practice is which document actually governs, and that question is
answerable from the publisher records alone.

## Order of work, the pre-existing backlog

The order is the one the wave was given. Reconciled against the register before starting; the
reconciliation notes are below.

1. **Audit and assurance.** ISA 240 (done), 260 (done), 265 (done), 320 (done), 450 (done), 505 (done), 570 (done), 580 (done), 600 (done), 700 (done), 705 (done), 706 (done); then
   Directive 2006/43/EC (done) and ISSAI 200 (done). **Complete.**
2. **Quality and conformity.** ISO/IEC 17021-1 (done), IATF 16949 (done), AS9100D (done). **Complete.**
3. **Reliability and RCM.** SAE JA1011 (done), SAE JA1012 (done), Nowlan and Heap (done), EN 13306 (done), ISO 13381-1 (done), ISO 13372 (done),
   ISO 55000 (done). **Complete.** Not started anywhere in the catalog; the wave was told not to import assumptions into it
   from audit or quality.
4. **Data protection and privacy.** ISO/IEC 29100, NIST Privacy Framework, OECD privacy guidelines, the
   1973 HEW report.
5. **Records and recordkeeping.** ISO 23081-1, MoReq2010, ISO 16175, SAA terminology material.
6. **Supply-chain traceability.** ISO 22005, FSC-STD-40-004, the EU Falsified Medicines delegated
   regulation, the US Drug Supply Chain Security Act.
7. **Requirements engineering.** ISO/IEC/IEEE 29148, SAE ARP4754A.
8. **Legal evidence.** Thirteen sources, no entries. The intended list was recovered from the register
   rather than from memory and is reproduced below.

## Reconciliation done before any research began

**The coverage statement was stale and is now recounted.** It said 317 sources and 79 entries. The
directory held 86 entries and the register 324 rows. The four gap counts were unchanged, because every
one of the seven entries added since that paragraph was written arrived as a new row rather than by
filling a gap. `catalog/register.md` and `docs/standards-catalog-2026-09-13.md` were both corrected, and
both now say when they were recounted.

**One entry disagreed with the register about who cites it.** `iso-31000-2018` carried `packs: []` while
the register recorded `decision-analysis-choice.md` as citing it, and the pack does cite it, in its
references section, recording that it influenced one observation and that its vocabulary was deliberately
not imported. The entry's frontmatter and its pack-relationships section were corrected. The derived
count of entries cited by no pack moved from 34 to 33 and now agrees with the register.

**The ISA list in the wave's order is twelve standards; the register's unfinished ISA cluster is
thirteen.** The register counts ISA 230, Audit Documentation, which the wave's order does not name. ISA
230 has been given its own register row and left unresearched with its reason intact. It is not being
silently added to the order and it is not being silently dropped from the register.

**A gap count went up.** The pack cites ISA 240, 260, 265, 570, 600 and 230 in one bullet, and the
register carried the six as a single row with a single gap reason. Researching ISA 240 required splitting
that row into six. One interrupted row became five interrupted rows and one researched row, so the
interrupted count rose from 80 to 84. Nothing became less known; the register stopped hiding four gaps
behind the one it named.

## Legal evidence: the intended source list, recovered from the register

Recovered, not reconstructed. These are the thirteen rows the register already carries against
`legal-evidence-adjudication.md`, none of which has an entry.

1. United States Federal Rules of Evidence, rules 104, 201, 301, 401, 403, 702 as amended 2023, 801, 803, 901
2. Rome Statute of the International Criminal Court, Articles 66, 69, 74, 81, 84
3. ICC Rules of Procedure and Evidence, Rules 63, 64, 68, 69
4. IBA Rules on the Taking of Evidence in International Arbitration, 2020, Article 9
5. German Code of Civil Procedure (ZPO), sections 138, 286, 288, 292, 322, 415 to 418, 529, 545, 546, 580
6. French Code of Criminal Procedure, Article 353
7. Civil Procedure Rules (England and Wales), rule 52.21
8. Ladd v Marshall [1954] EWCA Civ 1
9. In re H (Minors) [1996] AC 563
10. In re B (Children) [2008] UKHL 35
11. Thayer, on relevance as logic and admissibility as law; no work identified
12. Wigmore, on the hearsay dangers; no work identified
13. Damaška, on adversarial and inquisitorial procedure; no work identified

The last three are marked `low value` in the register because the pack named them from prior familiarity
without identifying a work. They are members of the list of thirteen and they are not research items
until a work is identified.

## Completed items

### 1. ISA 240 (2026-09-18)

`catalog/sources/isa-240.md`, research depth `full`, both texts read from the normative source.

- The extant standard, effective for periods beginning on or after 15 December 2009, read in Volume 1 of
  the 2025 IAASB Handbook.
- ISA 240 (Revised), the final pronouncement of July 2025, effective for periods beginning on or after
  15 December 2026, read as the standalone pronouncement.

**Corrections it forced.** The ISA 500 entry states that ISA 240 (Revised) was approved in 2024. The
pronouncement is dated July 2025 and no source read here gives a board approval date at all; two
secondary summaries disagree with each other. The effective date in the ISA 500 entry is right. The
approval year should not be relied on from either entry, and the ISA 240 entry says so rather than
asserting a replacement year.

**Facts the rest of the wave depends on.** ISA 240 (Revised) is published with conforming and
consequential amendments to seventeen other IAASB standards, effective at the same time. Nine of the
seventeen are on this wave's own list: ISA 260, 265, 500, 505, 570, 580, 600, 700, 705. Every one of
those entries will have to say which text it describes and whether the conforming amendment changes it.
ISA 570 carries a 2024 revision and is cited in the revised ISA 240 as ISA 570 (Revised 2024).

### 2. ISA 260 (Revised) (2026-09-18)

`catalog/sources/isa-260.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook. Status `amended` rather than `evolving`: the IAASB projects page read the same day shows no
project on ISA 260, and the two amendments on record are an IESBA footnote update at A29 and the ISA 240
(Revised) change to the Appendix 1 cross-reference list.

**Facts the rest of the wave depends on.** Appendix 1 of ISA 260 (Revised) indexes the paragraphs of ISQM
1 and seventeen other ISAs that require communication with those charged with governance, and ten of them
are on this wave list. It also names ISA 706 (Revised), which is evidence that the revised designation is
the live one; the pack had recorded that it read the 2009 text because the 2016 revision was not
retrievable. The effective-date trigger differs across the cluster: ISA 260 keys to periods **ending** on
or after a date, ISA 240 and ISA 570 to periods **beginning** on or after one. Do not treat the two as
interchangeable in any later entry.

**A second witness for one shape, and a first for three others.** Paragraph 13 confirms the
role-per-capacity requirement that ISA 500 A3 and A4 reached from the other direction, and paragraph 6
confirms the incidental-discovery shape that ISA 240 A35 states. Both are now two-source shapes inside one
tradition, which is not yet convergence across traditions but is enough to name them.

### 3. ISA 265 (2026-09-18)

`catalog/sources/isa-265.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook. Status `amended`: no project on it, and the printing read carries the ISA 315 (Revised 2019)
conforming amendments, evidenced by a 2009 standard whose footnotes cite a 2019 revision.

**A tension inside one standard-setter, recorded rather than resolved.** ISA 260 paragraph 5 says in both
directions that communication by one party does not relieve the other. ISA 265 A24 says the auditor need
not repeat information about other deficiencies previously communicated to management by internal audit or
by regulators. The two reconcile only if the discharge rule is a property of the individual duty rather
than of the vocabulary, and neither text says so. This is the first genuine conflict the wave has found,
and it is inside one tradition.

**A standard-setter legislating the position this catalog takes on collisions.** A9 to A11 make the auditor
use a jurisdiction statutory terms for the statutory communication while the ISA requirements remain
applicable, and A10 goes only as far as generally equivalent. That is run both, translate neither, which is
what `catalog/collisions.md` does. First source read that mandates the behaviour rather than merely
exhibiting it.

Added to the collisions page under `significance` and under `finding`.

### 4. ISA 320 (2026-09-18)

`catalog/sources/isa-320.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook, application material A1 to A14 in full.

**The finding that matters most.** ISA 320 is the standard that governs the application of materiality and
it does not define materiality. Paragraph 9 defines performance materiality and aggregation risk only;
paragraphs 2 and 3 take the concept from the applicable financial reporting framework and give a fallback
frame of reference where the framework is silent. Added to the collisions page as a fourth position rather
than a fourth definition.

**A second witness inside the tradition for the threshold-that-is-not-a-threshold.** Paragraph 6 states
that planning materiality does not establish an amount below which uncorrected misstatements will always
be evaluated as immaterial. ISA 240 A11 reaches the same place from the qualitative side. The two together
are as close to convergence as one standard-setter can get.

**Coverage observation about the pack, not a defect.** Performance materiality and aggregation risk appear
nowhere in the audit-assurance pack vocabulary. They are the part of the tradition about the auditor own
fallibility rather than about the reported information. The pack did not read the standard and says so.

### 5. ISA 450 (2026-09-18)

`catalog/sources/isa-450.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook. This standard carries the definition of misstatement for the whole tradition: paragraph 4(a) is
expressed for the purposes of the ISAs, so ISA 240 and ISA 320 both borrow it.

**The pack was right about this one.** Everything `audit-assurance` asserted about ISA 450 from prior
familiarity, including the three kinds of misstatement and the standing of a projected misstatement, turns
out to match A6 and A9. That matters because the same pack prior-familiarity claim about ISA 500 was wrong.
A blanket discount of unfetched citations would have been the wrong lesson to draw from that one error.

**Added to the collisions page** under `correction`, where ISA 450 supplies a sense in which the act
belongs to a party other than the finder and does not close the matter, and under `materiality`, where it
supplies the evaluation side and the longest list of ways a small amount can be material.

### 6. ISA 505 (2026-09-18)

`catalog/sources/isa-505.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook. Status `evolving`, not `amended`: the IAASB project page for the ISA 500 Series, read the same
day, records a project proposal approved March 2026 covering ISA 501 on inventory and ISA 505, with
exposure draft development in progress. No draft exists yet, so there is nothing to read.

**A date this entry does not settle.** The ISA 500 entry, written 2026-09-13, records the ISA 500 Series
project as at first-full-draft stage with an exposure draft targeted for December 2026. The project page
read five days later gives the March 2026 proposal approval and June and September 2026 board papers and no
December target. Not necessarily inconsistent, since a timeline can be summarised at different levels.
Neither entry should be relied on for when a draft will appear, and both say so.

**The strongest within-tradition convergence so far.** ISA 505 A13 decomposes the reliability of a response
into whether it came from the proper source, whether the respondent was authorised to respond, and whether
the integrity of the transmission was preserved. ISA 240 A34 decomposes the authenticity of a document into
whether the source generated or provided the information, whether it was authorised to do so, and whether
the information was inappropriately altered. Two standards, two different objects, the same three parts,
arrived at independently. This is the finding most worth carrying into records and legal evidence.

**A fable improved by the reading.** The audit-assurance pack fable 10 turns on fabricated return
confirmations from an address a colluding party controlled. ISA 505 A11 to A14 describe that failure
exactly, and A11 states that all responses carry some risk of interception, alteration or fraud regardless
of medium. The pack point, that the procedure was performed correctly and the evidence was still false, is
what the standard itself says.

### 7. ISA 570 (2026-09-18)

`catalog/sources/isa-570.md`, research depth `full`, both texts read in Volume 1 of the 2025 IAASB Handbook,
which prints ISA 570 (Revised 2024) among the standards not yet effective. Status `evolving`, as ISA 240.

**What the 2024 revision adds, checkable against the two printings.** A definition of material uncertainty,
where the extant text has no definitions section at all. An unbiased-procedure-design requirement at
paragraph 18. A method, significant assumptions and data anatomy at paragraph 19. A bias evaluation over
management judgments that are individually reasonable, at paragraph 30(a). A standalone written
representations requirement, where the extant text had it only as one item in a list of possible additional
procedures. A reporting-to-an-outside-authority requirement. And a mandatory Going Concern section in every
report where the basis is appropriate and no material uncertainty exists, which changes what every audit
report says from the 2026 effective date.

**A date correction that firms up the ISA 240 finding.** The 2024 revision year in this family belongs to
going concern, not to fraud. ISA 240 (Revised) is a July 2025 pronouncement that cites this standard as ISA
570 (Revised 2024) by name. The ISA 500 entry attribution of a 2024 approval to ISA 240 (Revised) is
unsupported and the likely source of the confusion is visible here.

### 8. ISA 580 (2026-09-18)

`catalog/sources/isa-580.md`, research depth `full`, normative text read in Volume 1 of the 2025 IAASB
Handbook. Taken next out of order of the register listing because three entries already completed in this
wave (ISA 240, ISA 450, ISA 570) each require a written representation and are governed by it. The pack
recorded its edition as the conformed edition referencing ISA 705 (Revised), which matches the printing
read.

**The severest consequence in the cluster.** Paragraph 20 requires a disclaimer of opinion on the whole
financial statements where the two required representations are not provided or are concluded unreliable
for doubt about management integrity. A26 derives the pervasiveness: the auditor cannot judge from other
evidence whether management fulfilled those responsibilities, so the inability is not confined to any
element.

**The evidence economy has an exception written into it.** Paragraph 4 makes written representations
evidence that is never sufficient on its own about any matter, and whose reliability does not reduce the
other evidence obtained. ISA 500 paragraph 5(f) makes quantity depend on quality, which implies
substitution; ISA 580 declares one class exempt from that relation in both directions.

### 9. ISA 600 (Revised) (2026-09-18)

`catalog/sources/isa-600.md`, research depth `full` on the requirements; the application material was read
only where a requirement pointed at it, and that is recorded as a gap. Effective for periods beginning on or
after 15 December 2023, the youngest in-force text in the cluster.

**The observer carving of the world becomes a first-class object.** Paragraph 14(b) makes a component an
entity, business unit, function or business activity, or some combination, determined by the group auditor
for a stated purpose. Not the legal structure, not the management structure, not the consolidation
structure, although it may coincide with any. This is the first place in the wave where the partition of
the subject matter is itself a decision with an author.

**Decomposition has a named cost.** Aggregation risk is defined at 14(a) and addressed at 35(a) by
requiring component performance materiality to be lower than group performance materiality. Splitting a
whole and evaluating the parts introduces an error that belongs to the split and to no part.

**Materiality now has four amounts across two standards.** Group materiality and group performance
materiality from ISA 320, component performance materiality and the upward communication threshold from ISA
600 paragraph 35. The last is anchored to what is clearly trivial to the **group**, not to the component,
which stops each part suppressing what is small relative to itself.

Added to the collisions page under `responsibility`.

### 10. ISA 700 (Revised) (2026-09-18)

`catalog/sources/isa-700.md`, research depth `full` on the requirements; application material read only
where a requirement pointed at it, recorded as a gap. The pack effective date for this one was right.

**The tradition never asserts that anything is true.** Paragraph 10 makes the opinion a statement about
whether the statements are prepared, in all material respects, in accordance with the applicable financial
reporting framework. ISA 450 paragraph 4(a) makes a misstatement a difference from what that framework
requires. Conformity to a chosen norm, all the way down, which is why paragraph 15 requires the statements
to describe the framework and paragraph 27 requires its jurisdiction of origin.

**A source resolved a collision, for the first time in this wave.** Paragraph 25 declares present fairly, in
all material respects and give a true and fair view to be regarded as equivalent. That is precisely the move
`catalog/collisions.md` refuses to make. Both positions are defensible because they answer different
questions: a standard-setter with authority over both phrases can stipulate; a catalog with authority over
none of its sources would be inventing agreement. Recorded as a fact about ISA 700, not adopted.

### 11. ISA 705 (Revised) (2026-09-18)

`catalog/sources/isa-705.md`, research depth `full` on the requirements and the A1 table. Paragraphs 15 to
19 were not read closely and that is recorded as a gap.

**Error and ignorance graded on one axis.** The four-cell matrix at paragraph 2 and A1 has one row for the
statements being materially misstated and one for the auditor being unable to obtain sufficient appropriate
evidence, both graded by the same pervasiveness judgment, and in the not-pervasive column producing the same
verdict. A defect in the subject matter and a defect in the enquiry are two kinds of one thing. A model
keeping findings and coverage gaps in separate registers cannot produce the verdict without joining them.

**Third witness for set-level properties, and enough to name the shape.** Paragraph 10: multiple
uncertainties, each adequately evidenced, can together make an opinion impossible. With ISA 450 A5 and ISA
570 (Revised 2024) paragraph 30(a) this is now three. **Named: a set-level evaluation whose outcome is not a
function of the member outcomes.**

Added to the collisions page under `uncertainty`, where ISA 705 supplies a sense distinct from the going
concern material uncertainty defined in the same family.

### 12. ISA 706 (Revised) (2026-09-18)

`catalog/sources/isa-706.md`, research depth `full`. **This completes the twelve ISA standards the wave was
given.** ISA 230, which the register counts as the thirteenth member of the interrupted cluster and which
the wave order did not name, remains unresearched with its reason intact.

**A gap the pack recorded about itself is now closed as a matter of fact.** The pack read the 2009 Revised
and Redrafted edition and noted that the 2016 revision was not retrievable. The 2016 revision has been read.
The edition matters more here than anywhere else in the cluster: the revision inserted a whole routing layer
at paragraphs 8(b) and 10(b), because key audit matters arrived between the two editions. A pack resting on
the 2009 text has a correct account of a standard that no longer describes what happens to a matter in a
listed entity report.

**Two notions of importance, held apart on purpose.** A1 to A3: a key audit matter is one that required
significant auditor attention; an Emphasis of Matter is for a matter fundamental to users understanding. A3
gives a matter that is the second and not the first. What was hard to check and what matters to a reader are
independent dimensions. Added to the collisions page under `significance`.

**ISA 701 is now named by five entries written in this wave** (240, 260, 700, 705, 706) and is not held, not
in the register as a pack citation, and not on the wave order. It is the strongest case the wave has
produced for adding a source nobody planned. **Recorded as a recommendation, not acted on.**

### 13. Directive 2006/43/EC (2026-09-18)

`catalog/sources/eu-statutory-audit-directive-2006-43.md`, research depth **`partial`** and marked so. The
named articles were established (1, 2, 21, 22, 22a, 22b, 23, 24b, 26, 27, 28) through a retrieval that
returned answers rather than the text, so every wording above is a paraphrase of a retrieval, and the entry
says so. The chapters on approval, quality assurance, oversight and third countries were not read at all.

**Article 26 is the hinge between the professional and the legal.** Statutory audits must comply with
international auditing standards adopted by the Commission, and Member States may apply national standards
as long as the Commission has not adopted one covering the same subject matter. The set of applicable rules
is assembled subject by subject from two sources by reference to a third party acts. **Whether the
Commission has adopted any is not established and the entry records it as open**, because it decides which
limb governs and a widely repeated negative is not evidence.

**The obligation-basis taxonomy is validated rather than challenged.** The catalog already separates
`mandatory-by-law` from `professional-obligation`. Article 26 is the mechanism that converts the second into
the first for a particular text, which means normative force is a relation between a text, an addressee and
a source of authority at a time, not a property of the text.

**A real tension between law and standard, recorded not reconciled.** Article 27 and ISA 600 (Revised)
paragraph 11 agree that the group auditor bears undivided responsibility. Article 27 then requires the group
auditor to review the work of other auditors; ISA 600 (Revised) paragraph 47 makes that a determination on
three stated factors. The same relationship, two instruments, one making an act obligatory and the other
discretionary on stated grounds.

### 14. ISSAI 200 (2026-09-18)

`catalog/sources/intosai-issai-200.md`, research depth `full`, normative text read from the INTOSAI PDF.
The pack identification of the 2020 reformulation was right; the 2013 title, Fundamental Principles of
Financial Auditing, is the one most external references still use.

**The first source in the wave whose conformity test is applied to another document.** Paragraph 6 makes the
principles the minimum requirements for public auditing standards set at national level or by a SAI. It does
not state an auditor obligation; it states what a document stating auditor obligations has to contain. The
catalog taxonomy has no token for a normative document addressed to a standard-setter, and did not need one
until now. **Recorded as an observation about the taxonomy, not as a proposed change.**

**Legitimacy by process.** Paragraph 16 states that no objective and authoritative basis for judging the
acceptability of a general purpose reporting framework is recognised globally, and then presumes
acceptability from how the framework was made: an authorised or recognised standard-setter following an
established transparent process with wide stakeholder deliberation. The acceptability of a normative
document inferred, defeasibly, from the procedure that produced it.

**A second standard-setter requiring gross before net.** Paragraph 38 assesses inherent risk without taking
controls into account. With ISA 570 (Revised 2024) paragraph 11 that is two bodies. The independence is
only partial, because paragraph 4 makes the INTOSAI financial audit standards a layer over the IAASB ones,
and the entry says so rather than claiming convergence.

**The validator earned its keep.** It rejected the entry for the word shall in the semantic reading, where
the sentence was about what a standard-setting document must contain. The rule is that normative grammar
belongs only in the sections that quote a source, and it was right.

## Completed items, tradition 2: quality and conformity

### 15. ISO/IEC 17021-1:2015 (2026-09-18)

`catalog/sources/iso-iec-17021-1-2015.md`, research depth **`partial`**, text availability
**`partially-public`**. The Foreword, Introduction, Clause 1, Clause 2, the whole of Clause 3 terms and
definitions and the Bibliography were read in the authentic text on the ISO Online Browsing Platform.
**Clauses 4 to 10, which carry the principles and every requirement, are paywalled and were not read.**
Both ISO pages refused a plain fetch with HTTP 403 and were reached with a browser.

**Two accreditation-body documents were downloaded and deliberately rejected.** An IAS training deck on
Clause 9 and a ninety-two page SADCAS assessor checklist both paraphrase the requirements clause by clause.
Neither is quoted or relied on anywhere in the entry: they are secondary carriers under the register own
vocabulary, and an entry taking its account of the requirements from them would present somebody else
reading as the standard text. The rejection is recorded in the entry provenance so a later reader knows
they exist and knows why they were not used.

**A gap two places in this repository had left open is closed.** The audit pack recorded that major and
minor nonconformity are certification-body practice and not ISO 19011; the collisions page said the
certification-body standard adds the severity ISO 9000 does not. Both were right and neither could cite
anything. The definitions are at 3.12 and 3.13, and the collisions page now cites them.

**The register provisional type was wrong and the entry corrects it.** The row guessed
`technical-standard`; the taxonomy makes that a specification of method, structure or interface rather than
organisational process, and this document is organisational process throughout. Recorded as
`certifiable-management-system-standard` with **ambiguous** confidence, with the reason stated.

**The first cross-tradition confirmation of the whole wave.** See the convergence note below.

### 16. IATF 16949:2016 (2026-09-19)

`catalog/sources/iatf-16949-2016.md`, research depth **`partial`**, status **`evolving`**.

**The standard was not obtained and is not obtainable free.** It is sold through the IATF national trade
associations. What was read, in the issuing body authentic text, is the amendment stream: the consolidated
Sanctioned Interpretations of November 2025, the Frequently Asked Questions of June 2026, and two
stakeholder communiqués. Those documents reproduce the clauses they alter, so **the current text of clause
10.2.3 was read in full** and most of the standard was not.

**One of the two clauses the pack cites could not be reached.** Clause 10.2.6, Customer complaints and field
failure test analysis, is touched by no Sanctioned Interpretation and no FAQ. The entry says so in its first
Source fact rather than burying it.

**A source whose operative text is in no single document.** The 2016 first edition is paid and static;
thirty Sanctioned Interpretations alter it, several reissued, each with its own issue and effective date;
thirty-one FAQs explain without altering, two deleted. The IATF states the difference: SIs *alter the
existing published requirements*, FAQs *clarify an existing requirement*, and an SI *becomes the basis for a
nonconformity*. **The catalog version model amends at document level and this source amends at clause level**
— an observation about the version model, not a defect in it.

**The pack was right and this entry says why.** `quality-management-nonconformity` built fable 9 on
verification of corrective action effectiveness. Clause 10.2.3(e) requires that verification and supplies no
method, no threshold and no provision for insufficient exposure. The pack third outcome, *effectiveness not
demonstrated*, is the pack own construction filling a hole the source really has.

### 17. AS9100D with AS9110C (2026-09-19)

`catalog/sources/as9100d.md`, research depth **`partial`**. One entry covers both standards because the
register row and the pack citation are joint and the two are a tightly coupled unit.

**Neither standard was obtained.** Both are sold by SAE. What was read: the publisher's catalogue pages,
which reproduce the **scope clause** and give edition facts, DOIs, page counts and version history; the IAQG
published-standards listing; and the **public IAQG Dictionary**, which gave six definitions attributed to
numbered family documents with their clause numbers. **Clause 8.7, the clause the pack cites, was not
reached.**

**The pack's generalisation survives and its citation does not.** The pack wrote that scrap is a decision and
its execution a separate fact, citing AS9100/AS9110 for rendering scrap unusable. The IAQG defines
*scrapping* as action to **mutilate, dispose with traceability, reclassify, or reject to external provider**
an unsalvageable item **to preclude its originally intended use** — four acts, only one of which destroys
anything. That supports the pack's generalisation better than the pack knew. But the definition is attributed
to **9147, Unsalvageable Items Management**, a separate standard the pack did not know existed.

**The unit of standardisation differs by tradition, and citing a clause can miss the governing document.**
Where IATF puts problem solving in clause 10.2.3 of one standard, the IAQG has 9136 as a whole standard for
it; nonconformance data has 9131, certificates of conformity have 9163, scrap has 9147. The quality pack's
subject is covered by four IAQG standards it never cites. Recorded as a caution about the catalog's own unit
of record, not as a proposed change.

**A body that maintains a public register of its own terminology divergences.** The IAQG Dictionary gives
*critical items* three ways and *key characteristic* two, each attributed to its source document, and states
that it is not the absolute authority of definition. That is what `catalog/collisions.md` does, done inside
one family by its own publisher.

**Status left at `current` deliberately.** Secondary sources report a 9100-series revision for late 2026 and
a rename to IA9100. The SAE page marks AS9100D CURRENT and the IAQG news listing carries nothing. The status
follows the publisher; the report is recorded as reported. The ISO 9001 lesson from yesterday is cited in
the entry so that a reader checks rather than trusts the field.

## Convergence review, tradition 2: quality and conformity (2026-09-19)

Bounded, performed after the tradition closed. Three units: ISO/IEC 17021-1:2015, IATF 16949:2016, AS9100D
with AS9110C. The catalog already held ISO 9000:2015, ISO 9001:2015, ISO 19011:2018 and the machinery
regulation, so the tradition is now reasonably covered.

**The honest headline: all three new units are `partial`, and that is a finding as much as anything in
them.** Every one is sold and none could be read in full. What each publisher puts in the open differs
sharply, and the difference is itself informative: ISO publishes the terms clause free on a browsing
platform; IATF publishes no text but publishes the **amendments** to it, which reproduce the clauses they
alter; SAE publishes the scope on a catalogue page and the IAQG publishes a **dictionary** of definitions
attributed across the family. Three bodies, three different slices of a paid standard given away, and in
each case the slice shapes what a reader outside the paywall can know.

**What was independently rediscovered.** One thing, and it is the wave's strongest result so far. ISO/IEC
17021-1 Note 1 to 3.12 lets a number of minor nonconformities on the same requirement constitute a major
one. That is the **set-level evaluation whose outcome is not a function of the member outcomes** which the
audit tradition showed four times from one board. ISO/CASCO is a different body writing for a different
activity. **Two traditions.** Still not enough to touch the core.

**Concepts that only look equivalent.**

- **Severity.** Three traditions, three incommensurable bases: capability (ISO/IEC 17021-1 3.12), reach
  (ISA 705 5(a)), audience (ISA 265 6(b)).
- **Independence.** ISO/IEC 17021-1 demotes it to one of ten near-synonyms of impartiality and requires it
  against the parties who **rely on** the certificate as well as against the client. Seven positions now on
  the collisions page.
- **Requirement.** IATF makes customer-specific requirements **part of** the fundamental requirements;
  AS9100D makes a customer requirement **override** the standard in a conflict. Two customer-driven schemes
  in one tradition, opposite resolutions of the same relation. Both now on the collisions page.
- **Composition with a base standard.** AS9100D **embeds** ISO 9001:2015; IATF 16949 **references** it and
  cannot be read alone. The two fail differently when the base is replaced, as it was on 16 September 2026.

**Does the tradition reveal a missing distinction.** Four candidates, all *representational*, none acted on:
a normative text assembled from a paid base plus a free dated amendment stream amending at clause level;
criteria written by a fourth party, private and per-organisation, binding a certification decision; a
conclusion that is partly a prediction, since certification asserts **capability**, which is why
surveillance audits exist; and an ethical boundary drawn around the **specificity of an utterance** rather
than around an activity.

**Does anything challenge an invariant or pack assumption.** No invariant. Two pack citations were located
rather than corrected: the audit pack was right that major and minor nonconformity are certification-body
practice, and the quality pack was right that scrap is a decision distinct from its execution. One pack
citation was **mislocated**: scrapping belongs to 9147, not to AS9100 clause 8.7.

**Is there enough convergence to change or introduce a pack.** **No.** One genuine cross-tradition result
with two witnesses, and three sources none of which could be read in full. The wave's own rule applies.

**What the next tradition should be asked.** RCM is next and the wave was told not to import assumptions
into it from audit or quality. Three things to look for there without looking with them: gross before net,
which now has two standard-setters; a finding whose class is a function of the response over time; and
set-level properties, where combined failure modes are the whole subject.

## Currency finding, discovered as a by-product (2026-09-19)

The IATF July 2026 communiqué ties the second-edition transition to *the end of the ISO 9001 transition*,
which implied ISO 9001:2015 was being replaced. Checked against the ISO catalogue, and the result is worth
recording because it cuts both ways.

**The first wave was right and its entry aged out on schedule.** The `iso-9001-2015` entry, written
2026-09-13, recorded the sixth edition at stage 60.00 with ISO stating it would replace the fifth on **16
September 2026**, and wrote that anything cached about clause numbering *had three days of guaranteed life*.
The ISO page now shows ISO 9001:2015 **Withdrawn**, stage 95.99, revised by **ISO 9001:2026**, Published. The
prediction held exactly.

**Fixed:** `iso-9001-2015` status `evolving` → `superseded`, `status_checked` to 2026-09-19,
`still_relevant_for` added (IATF 16949 keeps the fifth edition alive by name until the automotive transition
ends), versions and source facts updated, and a Known gap added that ISO 9001:2026 has not been read. **The
status changed and nothing else was re-researched.**

**Not a systemic problem.** All 23 ISO/IEC-issued entries were checked for recorded status. ISO 9000:2015 and
ISO 19011:2018 were already `superseded` in the catalog before today, so the first wave had caught those.
Only ISO 9001 had moved since it was checked. **No sweep is proposed and none was done.**

**Left for whoever wants it:** ISO 9000:2026 and ISO 19011:2026 are now published and unread, and the
catalog holds the withdrawn editions of both. Those are the vocabulary and the auditing guidance that four
quality entries rest on. Recorded, not acted on.

## Completed items, tradition 3: reliability and RCM

### 18. SAE JA1011 (2026-09-19)

`catalog/sources/sae-ja1011.md`, research depth **`partial`**, text availability **`paywalled`**.

**The standard was not read.** Twelve pages, sold by SAE, and nothing of its text is free beyond a single
scope sentence on the catalogue page. What was read: the catalogue pages for the current and the 2009
revisions, giving edition history, page count, committee, DOI, the scope sentence and the publisher's
rationale for each revision. The rationale is publisher commentary, not standard text, and it is unusually
substantive, so most of this entry rests on it. **The criteria themselves — the content of the standard —
were not reached.** SAE returned a human verification page when the preview was opened and no attempt was
made to get past it.

**A copy of JA1012:2002 circulating on a third-party site was deliberately not fetched.** The citing pack
used one. It is a sold standard hosted without evident authorisation, it is the 2002 guide to the 1999
edition, and the same material is reachable through the guide's current revision as the next item of this
wave. The decision and the reason are recorded in the entry's provenance.

**Three editions, and the pack knows the oldest at second hand.** JA1011_199908, JA1011_200908 and the
current JA1011_202411 of 2024-11-05. The pack read the standard only as quoted in JA1012:2002, which guides
the **1999** text. The 2009 rationale says the overall technical process remains unchanged, which is
reassuring for the pack's substantive claims; the 2024 rationale says it **corrects several inconsistencies
with SAE JA1012**, which is less so, because JA1012 is exactly the document the pack read it through.

**A standard whose subject is the correct use of a word.** The publisher states that it describes the
minimum criteria that any process must comply with **to be called RCM**, and that it does not define a
specific RCM process. Conformity produces the right to use a term, not a maintained asset. The object it
governs is a claim rather than an activity.

**The tradition met this repository's problem and chose the opposite remedy.** The rationale narrates
semantic drift in as many words: RCM spread beyond aerospace, what users called RCM deviated from the
original Nowlan and Heap process, and the divergence led to disagreements about what constitutes an RCM
analysis. `catalog/collisions.md` records competing senses side by side and refuses to pick one, because the
disagreement is information. SAE picked one and made every other sense wrong by definition. **Both are
defensible and they are incompatible.** Recorded as a tension; no conclusion drawn about which suits this
repository.

**One shape held for the next entry.** The rationale describes the method as the review and categorization
of **all** failures, directing each to an appropriate maintenance action based on the nature and
characteristics of that failure. That is a total classification followed by a mapping, not an evaluation
reaching a verdict — a different output shape from anything in traditions 1 and 2. Whether the enumeration
is genuinely total, and what becomes of a failure that fits no category, are the first questions to put to
the criteria when JA1012 reaches them. **Recorded as questions to ask, not as an assumption to carry in.**

**Correction, 2026-09-19:** the expectation in the paragraph above, that the criteria gap would close at
JA1012, was wrong. JA1012 is sold on the same terms and was not read either. The questions above are still
the right ones and they are still unanswered.

### 19. SAE JA1012 (2026-09-19)

`catalog/sources/sae-ja1012.md`, research depth **`partial`**, text availability **`paywalled`**, status
**`evolving`**. Entered as `sae-ja1012`, not the register's planned `sae-ja1012-2002`, because the entry
describes the lineage rather than the edition the pack read.

**A prediction in this checkpoint was wrong and is corrected here.** Yesterday's JA1011 record said the
criteria gap "is expected to close immediately" at this item, because the publisher calls JA1012 the
companion guide that amplifies each criterion. **It did not close.** JA1012 is sold on the same terms, 62
pages, nothing free. **The criteria of JA1011 remain unread by this catalog.** The third-party copy of
JA1012:2002 was again not fetched, for the same reason: a sold document hosted without evident
authorisation, and a superseded edition.

**Two consecutive entries that could not reach their source.** That is now a fact about this tradition
rather than about either item. The RCM substance sits behind two paywalls, and the pack that speaks for the
tradition rests on a 2002 edition it obtained by a route this wave declines to use.

**A revision is in progress — publisher's own record.** The version history lists JA1012_201108 (Current),
JA1012_200201 (Historical), and a third entry with status **WIP** and no date. That is why the status is
`evolving`.

**The pair drifts and re-converges, and the correction has run both ways.** The 2011 guide was revised "to
maintain consistency with the most recent revisions to SAE JA1011" (2009); the 2024 standard "corrects
several inconsistencies with SAE JA1012" (2011); and a guide revision is now under way. **The unit that
carries the meaning of RCM is the pair, and the pair is rarely in step.** This catalog's version model
records editions per document and cannot express a pair whose mutual consistency is itself maintained —
the second version-model observation of the wave, after IATF amending at clause level.

**Conformity separated from efficacy, in one scope sentence.** The guide "amplifies and clarifies each of
the key criteria" **and** "summarizes additional issues that must be addressed in order to apply RCM
successfully". The first set decides whether a process may be called RCM; the second decides whether it
works. Failing the second carries no verdict, only a worse outcome. A model with conformity as the only
relation cannot hold the second set at all.

**Where the meaning lives is not where the authority lives.** Twelve pages of criteria, sixty-two pages of
amplification with no normative force of its own. The same arrangement the IATF scheme reaches by another
route; the opposite of the ISA arrangement, where requirements and application material sit in one document
with the application material marked.

**Pack evidence and catalog evidence have come fully apart, and the entry says so.** The pack read
JA1012:2002 and its vocabulary rows rest on it; the catalog has read nothing of any edition. Neither
corrects the other. The pack's contribution from this source is almost entirely terminological and the
publisher's stated reason for the 2011 revision is that terminology was updated — the two sit badly
together, and nothing here establishes that any particular row is stale or current.

### 20. Nowlan and Heap 1978 (2026-09-19)

`catalog/sources/nowlan-heap-1978.md`, research depth **`full`**, text availability **`public`**. The first
source in this tradition that could be read, and the best-sourced entry since tradition 1.

**Why this one could be read when the two before it could not.** It is a United States Government work,
AD-A066579, prepared by United Airlines for the Office of the Assistant Secretary of Defense, approved for
public release with unlimited distribution. DTIC was serving a maintenance page and a direct download
returned 403, so it was read from a mirror — **a different act from the one declined twice for the SAE
documents**, because a public-domain government work carries the same text from any host while the SAE
standards are copyrighted commercial products. The contrast is stated in the entry so the earlier refusals
read as principled rather than arbitrary.

**The tradition's definition of failure is incompatible with the one the catalog already held.** IEC
60050-192 and ISO 14224 make failure an **event**, the loss of ability to perform as required, with fault as
the state that follows. Nowlan and Heap: **"A failure is an unsatisfactory condition"** — a condition, and a
relation to a *particular user*, with the determination depending on consequences in the operating context
and **varying from one operating organization to another**. The same physical condition is a failure at one
operator and not at another with nothing about the item different. **A new `## failure` section was added to
the collisions page** carrying all three sides; the reliability pack marries the RCM sense of *failed* to IEC
record shapes, and this is the evidence that the two halves are different objects.

**The failure space is generated by an authored list of functions.** The braking example shows the
mechanism: one stated function yields one functional failure; the real function list (modulated stopping,
differential braking, antiskid) yields several. The number of things that can go wrong is an output of an
enumeration somebody performed. Same shape as ISA 600's component — a partition constructed for a purpose —
reached in a tradition with no contact with auditing.

**The founding text states this repository's own discipline as a practical necessity.** "We must not only
define the failure; we must also specify the precise evidence by which it can be recognized."

**Two mechanisms for deciding under ignorance that no earlier tradition had.** The **default answer**: "in a
binary decision process, the answer to be chosen in case of uncertainty", adopted so an initial programme
can reach a course of action without complete information. And **age exploration**: the information needed
for intervals and age limits "can be obtained only from age exploration after the equipment enters service."
Together: choose a conservative default, act, and design the action so that operating it produces the
evidence that was missing. **Audit qualifies the conclusion; quality requires a verification that may be
impossible; this tradition decides anyway and instruments the decision.** That is the concept the wave asked
tradition 3 to look for. Added to the collisions page under `uncertainty` and `evidence`.

**Consequences belong to the design, and redesign is the remedy.** Consequences are "established by the
design characteristics of the equipment and can be altered only by basic changes in the design"; safety
consequences reduce to economic ones by redundancy; hidden functions are made evident by instrumentation;
and where no task reduces a safety risk enough, "the item must be redesigned to alter its failure
consequences." **No tradition in this wave has answered an unacceptable verdict by redesigning the subject
so the verdict changes class.**

**A tradition founded on a measured refutation of its own prior practice.** 89 percent of items had no
wearout zone; only 4 percent matched the bathtub curve the field assumed typical. The prevailing policy,
scheduled overhaul at an age limit, presupposed a wearout region most items do not have.

**Two things held back on purpose.** The per-curve percentages on the age-reliability exhibit were not
legible in the scan and are not reported; only the aggregates the report states in prose. And the decision
diagram, the operational core, is a figure that did not extract.

### 21. EN 13306:2017 (2026-09-19)

`catalog/sources/en-13306-2017.md`, research depth **`partial`**, text availability **`paywalled`**.

**No definition was read, and the standard is nothing but definitions.** Sold by the national standards
bodies of the CEN members. A publisher preview from an authorised reseller returned 403 and then a download
dialog; the CEN and CENELEC catalogue returned internal server errors at two entry points. The status here
rests on a CEN member's own shop rather than on CEN.

**What the catalogue record did give: the structure, which turned out to carry the finding.** Eleven clauses
and six annexes. **Clause 5 is "Failures and events"; clause 6 is "Faults and states".** The distinction IEC
60050-192 makes in two definitions and a note, and ISO 14224 imports in a note to an entry, is here built
into the architecture of the document — a reader cannot look up a failure term without being in a clause
whose title says it is about events. **Placement inside a structure is a semantic commitment, and a stronger
one than a note, because it cannot be read past.**

**And it is exactly the distinction the tradition next door does not have.** Nowlan and Heap, read
yesterday, define a failure as an unsatisfactory condition — a state, and a relation to a user — with no
fault concept at all. So the `failure` collision added yesterday gains a dimension: not only do the
definitions differ, one tradition organises its whole vocabulary on a distinction the other lacks. **Left
out of the collisions page on purpose**, because no definition from this standard was read and that page's
entries must rest on read text.

**Five of six annexes are pictures of relationships** — overall views, states of an item, production-based
availability, times, criticality matrix. A vocabulary whose meaning is partly carried by figures is really a
model, and the figures are where the model is. Harvesting definitions and leaving the figures behind takes
the labels and drops the structure.

**A fourth answer to "how does a body tell you what changed".** Annex F identifies the significant technical
changes from EN 13306:2010 — **inside the standard**. IATF publishes free Sanctioned Interpretations that
alter a paid text; SAE writes a prose rationale on the catalogue page; ISO sells redlines and states a
stage. Only the first of the four puts the diff where a reader who already has the document will find it.

**One text, eight national numbers, three years.** I.S./BS/NS EN 13306:2017, DIN EN 13306:2018-02, NF/PN/UNE
2018, NEN 2019 — all recorded as identical. A model keyed on a designation holds the same text eight times
and does not recognise it; the catalog's `lineage` field is the place that already does this work.

**Three responses to terminological drift, now all met.** JA1011 fixes what may be *called* RCM by a
compliance test; EN 13306 fixes what a field's words *mean* by stipulation; `catalog/collisions.md` records
the competing senses and refuses to choose. Same underlying problem, three instruments.

### 22. IEC/HD 60364-4-41, priority insertion item P1 (2026-09-19)

`catalog/sources/iec-60364-4-41.md`, research depth **`partial`**, text availability **`paywalled`**.
The first item of the inserted electrical cluster and the first entry in the register's nineteenth
section.

**No requirement was read.** The IEC text is CHF 580 for 152 pages, the European text about 115 euro for
87, and neither publisher gives the normative content away. Two publisher preview pages returned 403 to a
direct fetch and no attempt was made to work around either. What was read is the IEC webstore publication
record with its lifecycle panel, and a standards distributor's catalogue record for the harmonization
document with its lifecycle and relations panels.

**The finding that justifies the entry: the two documents with this number are not the same text and are
not on the same base.** The CENELEC record states the relation outright, adopted from IEC 60364-4-41:2005
**modified**. Since that 2005 base the IEC has consolidated amendment 1 of 2017 and a corrigendum of
February 2018 into edition 5.1, while CENELEC has issued two European common modifications of its own,
A11:2017 and A12:2019, which have no IEC counterpart. **A reader who cites IEC 60364-4-41 for a European
installation has cited a document that does not govern it.** This is the concrete case the insertion's own
instruction anticipated: do not infer normative equivalence from similar wording, or, here, from an
identical number.

**The catalog met the opposite case four items ago and the contrast is the point.** EN 13306 is recorded
in eight national adoptions all marked identical, which is what the `lineage` field exists to collapse.
Here the record says modified, and a model that treats an international standard and its regional adoption
as one document with two designations would be wrong about the content, not merely about the label.
Identical and modified are both facts a publisher states, and a catalog that does not store which one it
was cannot tell the two situations apart.

**A third distinct shape for how a body delivers the operative text.** On the IEC side an amendment is
folded into a consolidated version and a corrigendum is silently included in the copy, so the buyer holds
one document. On the CENELEC side A11 and A12 stay separate published items the holder must assemble. The
operative text is a set in both cases, but one publisher performs the assembly and the other leaves it to
the reader, so a cache keyed on a base designation is complete for one and silently incomplete for the
other. With IATF's free Sanctioned Interpretations against a paid base, SAE's catalogue-page rationale and
ISO's sold redlines, that is now five arrangements recorded in this wave.

**Both texts are being revised at once.** IEC edition 6.0 is under development at stage code CDM with a
forecast publication date of 2027-04-03, and a `prHD 60364-4-41` is in development on the European side.
Status `evolving`, and anything cached about clause numbering or limit values would have had a defined
shelf life, which is one more reason the entry caches none of it.

**A terminological history preserved inside a published scope.** The scope glosses basic protection as
protection against direct contact and fault protection as protection against indirect contact. The newer
pair names what the protection does, the older pair names the contact it guards against, and the standard
keeps both because an installed base of drawings and national rules uses the older one. Recorded in the
entry's Terminology as a gloss and **not** added to `catalog/collisions.md`, because no definition was
read and that page's entries must rest on read text.

**A relation between normative documents the catalog has not held before.** Both publishers give this
document the status of a group safety publication under IEC Guide 104: a document other committees are
expected to draw requirements from, by a published rule about how the drawing is done. That is neither
the embedding of ISO 9001 in AS9100D nor the referencing of it by IATF 16949. IEC Guide 104 itself is
named by both records and is not held.

**The applicability model stretched to a new domain without modification.** `safety-related-activity`,
defined as an activity whose failure can injure people, `occupational-health-and-safety` and
`measurement-activity` were enough to write six applicability lines, and no new condition token was
needed. The model was built for audit, privacy, records and metrology; that it reaches electrical
installation work unchanged is evidence about the model and is recorded in the entry.

### 23. IEC/HD 60364-5-52, priority insertion item P2, and the CENELEC referencing rule (2026-09-19)

`catalog/sources/iec-60364-5-52.md`, research depth **`partial`**, text availability **`paywalled`**, and
`catalog/sources/cenelec-frankfurt-referencing-2018.md`, research depth **`full`**, text availability
**`public`**. Two entries, one unit of work: the second was acquired because the first could not be written
honestly without it.

**No requirement of the standard was read.** CHF 680 for 177 pages on the IEC side, about 134 euro for 109
pages on the European side before three separately sold amendments. The webstore's lifecycle,
normative-reference and referenced-by panels are rendered from data the page carries rather than as text,
and were read out of the page's own component state; nothing was modified and no request was made that the
page does not make itself.

**The publisher's free description of the current document describes a revision made fifteen years earlier.**
The abstract attached to IEC 60364-5-52:2009+AMD1:2024 CSV opens by saying the third edition cancels and
replaces the second edition of 2001, and then lists seven clause-level changes. Every one of them is a 2009
change. **What amendment 1 of 2024 does is not stated anywhere reachable**: its own webstore record, sixteen
pages and CHF 20, carries no abstract at all, and the European distributor pastes the 2009 abstract onto a
seven-page amendment of 2017 and a twenty-two-page one of 2022. The only public trace of the amendment's
content found was its normative references panel, which names one document, IEC 60364-4-43:2023.

**Two independent publishers failing the same way makes it a property of the practice.** The free layer of a
paid standard is built to describe *editions*; amendments fall through it. So the part of a document most
likely to be missed by a holder of the previous version is the part hardest to learn anything about without
buying it. EN 13306's Annex F, which puts the change list inside the document, now looks less like a
courtesy and more like the only place that information reliably survives.

**A representational lesson that cost nothing.** A change description is a claim about a *pair* of versions.
A catalogue field storing it against a single version has lost what is needed to tell whether it is still
true, and this catalog's own versions lines have the same weakness. The defence used here was to say in the
entry which pair the description is about.

**The amendment numbering turned out to be a published typed relation, and the rule was obtainable.** Rather
than infer it from the pattern, which is exactly the equivalence-by-resemblance the insertion forbids, the
rule itself was fetched: CENELEC's *Referencing of CENELEC Standards under the Frankfurt Agreement*, four
pages, approved through decision D159/013 of 2018-05-30, free on CENELEC BOSS, **read in full**. It states
that final amendments to European standards based on an IEC publication are numbered "A1, A2 as an
endorsement of the corresponding IEC amendment" and "A11, A12 when drafted by CENELEC", and gives the
reason: to keep IEC-based amendments on the same number in both bodies. **This is the first source in the
cluster whose normative text could be read**, and it is readable because it is a body's procedural rule
about its own work rather than a standard it sells.

**So a version designation is a typed edge, and the catalog cannot express it.** `A1:2025` on the European
document asserts a correspondence to `AMD1:2024`; `A11:2017` asserts that no such correspondence exists.
The catalog's versions lines carry a status token and a free-text note per version and no relation between
versions across issuing bodies, so the distinction survives only as prose. **Two entries now depend on it.
Recorded as a gap identified, not a change proposed** — a third independent witness would be needed before
touching the version model.

**The same symbol means different things by the identity of what it is attached to.** A1 on an EN 6XXXX is
an endorsement of an IEC amendment; A1 on an EN 50XXX, CENELEC's own work, is simply the first amendment.
Context-dependent meaning is familiar to this catalog from `catalog/collisions.md`, but always across
traditions; here it is inside one body's own naming scheme, and it matters directly for later items P6, P7
and P18, which are EN 50XXX documents.

**A boundary drawn by declaration with a cited basis.** Annexes ZA and ZZ are declared not to be common
modifications, on the ground that they are minimal editorial changes under ISO/IEC Guide 21-1. A reader who
counts them as modifications over-reports divergence between the European and international texts, and the
correction is a published rule rather than a judgement.

**P1's finding is now better founded and P2's is honestly weaker.** The rule shows that modified adoption is
the declared exception since 2018, which sharpens what the 4-41 record meant by "adopted from IEC
60364-4-41:2005 MODIFIED". For 5-52 the same distributor's record carries **no relations line at all**, so
whether the European base text is identical or modified **was not established and was not inferred**. The
European scope text being the IEC abstract word for word evidences the base edition and nothing else.

**Dependency direction, recorded by the publisher rather than guessed.** Thirty-nine publications reference
IEC 60364-5-52, across photovoltaic, machinery, nuclear, cabling, UPS and assembly committees, while the
amendment's own normative reference list names one. Three of the thirty-nine — IEC 60364-6:2016, IEC
60204-1:2016 and IEC 60364-7-712:2025 — are later items in this same insertion, which confirms the
insertion's own ordering instinct and means those entries can link rather than restate.

### 24. IEC/HD 60364-6, priority insertion item P3 (2026-09-19)

`catalog/sources/iec-60364-6.md`, research depth **`partial`**, text availability **`paywalled`**. The
verification part, and structurally the centre of this cluster.

**No requirement was read.** CHF 295 for 100 bilingual pages, about 79 euro for 54 pages of English on the
European side, plus three supplementary documents sold separately. The IEC's former free preview file, which
used to carry a publication's foreword, contents and scope, returns an HTML page at its old address and the
current product page offers no preview. A document-sharing site holds what it calls a codified copy of the
European document; **it was not opened**, on the ground that declined a mirror of a sold SAE standard earlier
in this wave.

**Both texts are weeks from replacement, and one deadline has already slipped.** IEC edition 3.0 is at stage
PRVC with a forecast publication date of **2026-09-04** — fifteen days before this entry was written — and a
webstore search returns only the 2016 edition, so it has not appeared. The European replacement, **FprHD IEC
60364-6:2026**, is at stage **50.60, close of voting with the proof returned by the secretariat, 2026-08-28**.
A later reader should check for both before relying on anything here.

**The rule acquired at P2 paid for itself immediately.** The coming European document is designated `FprHD
**IEC** 60364-6:2026` where the current one is `HD 60364-6:2016`. Under the CENELEC referencing rule the
`EN IEC`/`HD IEC` form is reserved for main standards identically adopting a new IEC edition from
2018-01-01, so the change of form says something about the coming adoption. **Recorded as an inference from
the published rule, explicitly not as a statement by CENELEC.**

**The finding of this item: a dated normative reference is a deliberate freeze, and it defeats "use the
latest edition".** Of fifteen normative references, eleven name dated editions of other parts of the same
series, and several of those editions have since been replaced — part 4-42 named at 2010 and now 2024, part
4-44 at 2007 and now 2024, part 5-53 at 2001 and now 2019 with a 2020 amendment, **part 5-52 at 2009 while
the item completed immediately before this one is that edition as amended in 2024**. So part 5-52 is
simultaneously current in the catalogue and frozen at 2009 when reached through part 6.

**Which exposes a representational limit.** "Current" is not a property of a document but of a document *as
reached by a path*. The catalog's `status` field records the first and cannot express the second, and
`related_sources` carries no edition at all. One witness; recorded as an observation, not a proposal.

**The list mixes dated and undated references, and the mixture is a choice made reference by reference.**
IEC 61557 (all parts) and IEC 60364-5-54 are undated while eleven neighbours carry years — under the
drafting convention, tracking against freezing. **The convention is stated from general knowledge and
flagged in the entry as unverified**: the ISO/IEC Directives Part 2 are not held.

**A document that defines checking attracts a different dependant population than one that defines the thing
checked.** Part 5-52, how wiring is selected and erected, is referenced by thirty-nine publications, mostly
electrical. This part, how an installation is verified, is referenced by twenty-three drawn from further
away: photovoltaic, machinery, energy storage, wind, marine and explosive-atmosphere committees. They are
importing not how to build but how to check. This is the closest thing in the cluster so far to something a
pack would care about, and it is one witness.

**A mutual normative reference, a shape the catalog has not recorded.** IEC 60079-17 is both a normative
reference of this part and a document referencing it. Two standards can each require conformity with the
other, so neither is prior, and a model expecting an acyclic dependency graph will break or silently drop an
edge. Whether the two point at corresponding editions was not established, and different editions would
resolve the cycle in time without resolving it in identity.

**The instrument chain is now evidenced rather than assumed.** IEC 61557, all parts, and IEC 61557-6
specifically are normative references of this part. Item P5 of this insertion no longer needs to be
justified by subject matter.

**A small correction that applies backwards.** Page counts do not compare across these publishers: the IEC
sells bilingually in English and French, the European bodies in one language. The 100 against 54 here, and
the 152 against 87 at P1 and 177 against 109 at P2, are largely a language difference and were not treated
as a content difference in any of the three entries.

### 25. IEC/HD 60364-7-710, priority insertion item P4.1 (2026-09-19)

`catalog/sources/iec-60364-7-710.md`, research depth **`partial`**, text availability
**`partially-public`** — the first in this cluster that is not wholly paywalled.

**P4 required a selection, so the selection is recorded before the entry.** The acquisition asked for the
part-7 documents that *materially define measurement or verification concepts used by the later clusters*.
Twenty-three part-7 documents were listed from the publisher's catalogue: 7-701, 7-702, 7-703, 7-704, 7-705,
7-706, 7-708, 7-709, 7-710, 7-711, 7-712, 7-713, 7-714, 7-715, 7-716, 7-717, 7-718, 7-721, 7-722, 7-725,
7-729, 7-753 and the technical specification 7-725. **Two were selected**: **7-710 medical locations**, which
has its own verification clause 710.6, normatively references IEC 60364-6 and two parts of IEC 61557, and
draws the boundary with the medical equipment cluster at P12 and P13; and **7-722 supplies for electric
vehicles**, the installation-side counterpart of the EV cluster at P26 to P28. **7-712 was excluded because
it is item P21 of the same acquisition.** The remaining twenty were judged to state location-specific
requirements without defining measurement or verification concepts the later clusters use. That judgement is
recorded here so a later reader can disagree with it precisely.

**The first authorised free text in the cluster, and it was worth having.** A national standards body's
distributor publishes a free page sample of the superseded European document, I.S. HD 60364-7-710:2012. It
carried the cover page in three languages, the foreword, the endorsement notice, the membership list and
**the complete 2013 corrigendum**. A document-sharing site holding an apparent copy of the current document
was **not opened**.

**The modification status is printed on the harmonization document's own cover: "(IEC 60364-7-710:2002,
modified)", in English, French and German.** So the catalogue metadata this cluster has been leaning on is a
*secondary carrier* of a fact the document states about itself — which explains cleanly why the relationship
was recorded for part 4-41 and absent for parts 5-52 and 6. A field that is sometimes populated is not the
source of the fact, and the two open questions stay open rather than being resolved by its absence.

**A transition has two dates and an interval between them.** The foreword fixes **dop 2013-01-09**, the
latest date by which the document has to be implemented nationally, and **dow 2015-01-09**, the latest date
by which conflicting national standards have to be withdrawn. For two years two incompatible texts are both
legitimately in force somewhere. **Supersession is an interval here, not an instant**, and the catalog's
version model has status tokens and a `status_checked` date and no way to say so. One witness; observation,
not proposal.

**Divergence happens at three levels and all three live inside the one European document.** The
international text modified on adoption (cover page); common modifications prepared by the European
committee (foreword); and **special national conditions** for named members (Annex ZA, and a corrigendum can
add to it). The 2013 corrigendum adds three for Slovakia — replacing a maximum protective-conductor
resistance at 710.415.2.2, replacing a separation distance from medical gas outlets at 710.512.2.1, and
reclassifying haemodialysis rooms into group 2. **A model with one text per identifier represents the root
and loses every leaf, and the leaves are where the numbers a technician measures against live.**

**Adoption lag, measured: nineteen years.** The European document carried the 2002 international edition
from 2012 until 2025-10-31, while the IEC replaced it in 2021. The international standard and its regional
adoption are not a pair of editions but two lifecycles that occasionally touch. **The `lineage` field that
usefully collapses eight identical national adoptions of EN 13306 would, applied here, have collapsed two
texts twenty-three years apart.**

**The mutual-reference cycle from P3 recurs, and this time the editions are visibly different.** This part
normatively references IEC 61557-9:2014 and is referenced by IEC 61557-9:2023. That is the case P3 left
open: the cycle resolves in time without resolving in identity.

**The scope defines its class by an assessment and then gives a list it says is not exhaustive.** Membership
is decided under clause 710.30, not by the building types listed. That is independently the same design as
this catalog's own `REQUIRES SPECIALIST DETERMINATION` verdict, reached by a technical standard with no
contact with the assurance traditions. Noted, not built on.

**A boundary stated in the scope rather than left to be worked out**: "The requirements of this document do
not apply to ME equipment or ME systems", with notes handing those to IEC 60601 (all parts) and, for the
United States, to NFPA 70 article 517. The installation stops at the socket.

**An observation about the acquisition list, not an addition to it.** This part normatively depends on IEC
61557-8 and 61557-9, which the requested list does not name; it names parts 1 to 7, 10, 11, 12, 14 and 16.
Recorded in the entry as what this document needs. **The list is the requester's to set and has not been
changed.**

**First `current` status in the cluster.** IEC edition 2.0 of 2021 with no later edition in development,
and a European document published in October 2025.

### 26. IEC/HD 60364-7-722, priority insertion item P4.2, completing P4 (2026-09-19)

`catalog/sources/iec-60364-7-722.md`, research depth **`partial`**, text availability
**`partially-public`**. **The best-evidenced item of the cluster so far**, because a national standards
body's distribution partner publishes a preview sample that contains the entire European layer: cover page
in three languages, European foreword, endorsement notice, **all the common modifications**, and **all of
Annex ZA**. The international base text — the part that is sold — is not in it.

**The finding: the most damaging divergence between two versions of a standard is not a different
requirement but a different address for the same requirement.** The European common modifications are
overwhelmingly renumberings and retitlings. Residual current protective devices move from **722.531.2 to
722.531.3**; an insulation monitoring device moves from **722.531.3 to 722.538.1**. So `722.531.3` names one
provision internationally and a different one in Europe, **both valid addresses**, so a mistranslated
citation resolves silently to the wrong text. This is the sharpest instance yet of the acquisition's warning
against inferring equivalence from similar wording — here the wording that matches is a number.

**Annex ZA is the typed edge the version model was said to lack, published by the body itself.** It maps
each international reference to its European counterpart, carries the year of each side, marks with
`(mod)` those where the European version is modified, and states the substitution rule. It is the
`A1 endorses AMD1` relation generalised to normative references. **Three entries in this cluster now depend
on this relation and cannot express it**, which moves it from observation toward something worth proposing —
but it is still one body and one tradition, and the change would be to the version model, not the core.
Left for the convergence review.

**A question left open at P3 is now settled from a primary source.** Annex ZA states in its own words that
for dated references only the edition cited applies, and for undated references the latest edition including
any amendments applies. `iec-60364-6.md` had flagged that convention as stated from general knowledge and
unverified; **both the semantic reading and the known-gaps bullet there were corrected the same day**, and
the correction is marked as a later confirmation rather than written back into the original text. The
ISO/IEC Directives themselves remain unread.

**European additions are marked inside the text, not in metadata.** "Clauses, subclauses, notes, tables,
figures and annexes which are additional to those in IEC 60364-7-722:2018 are prefixed 'Z'." Provenance
carried by the identifier survives copying, quotation and translation — the same idea as this repository's
own `SOURCE FACT` and `SEMANTIC READING` prefixes, reached independently for the same reason. A parallel of
form, recorded as such.

**Adoption is not one relation but a family of them.** Here CENELEC approved the FDIS on **2018-08-27** and
the IEC published on **2018-09-21** — the regional approval *preceded* the international publication, so the
two are siblings born of one draft under the parallel vote. At 7-710 the European document carried a
nineteen-year-old international edition. The same word, adoption, covers both ends of that range.

**Second witness for the dop/dow interval, and the gap is two years again**: dop 2019-08-27, dow 2021-08-27.

**The national layer, evidenced for the first time.** SIST HD 60364-7-722:2019 states that it is identical
with HD 60364-7-722:2018 and replaces the 2016 national edition. So the full chain is visible with each link
typed on a cover page: IEC 2018 → HD 2018 **modified** → national 2019 **identical**.

**Third instance of the mutual-reference shape**, after IEC 60079-17 at P3 and IEC 61557-9 at P4.1: this
part references IEC 61851 (all parts) and three IEC 61851 technical specifications reference it. All three
instances are inside one body's output, so they evidence **a habit of the IEC, not a convergence across
traditions**, and are recorded that way.

**A fifth arrangement for telling a reader what changed**: the IEC sells a redline version, IEC
60364-7-722:2018 RLV, published the same day as the edition and marked Valid in its own right.

**One boundary explicitly disclaimed rather than decided**: the document does not cover the assessment of
the risk of explosion from hydrogen or other flammable gases during recharging, and does not say to whom
that falls.

**An observation for later items, not a change to the list.** IEC 62955 and IEC 61851 (all parts) are
normative references of this part; **IEC 62752, also on the acquisition list, is not**.

### 27. IEC/EN 61557-1, priority insertion item P5.1 of twelve (2026-09-19)

`catalog/sources/iec-61557-1.md`, research depth **`partial`**, text availability **`paywalled`**. The
general part of the measuring-equipment series, and **the first item of this cluster that touches something
the catalog already holds**.

**A different committee.** TC 85 and CLC/TC 85X, measuring equipment, where every IEC 60364 part held here
belongs to TC 64. The ICS codes change with it: 17.220.20, measurement of electrical and magnetic
quantities, alongside 29.080.01 and 29.240.01.

**The connection to an existing pack, and it is a normative reference rather than an analogy.** The third
edition of 2019 revised measurement uncertainty **"according to the equations in 4.2 of ISO/IEC Guide
98-3:2008 (GUM)"** and added an annex explaining the GUM. That is the ISO/IEC publication of JCGM 100:2008,
which the catalog holds as `jcgm-100-2008-gum` and which `measurement-metrology.md` rests on. **Not yet a
convergence finding** — it is one committee adopting a document the pack already holds, which is influence,
not independent rediscovery. But it is the first real link between the requested cluster and the packs, and
it is dated: made in 2019 and not before.

**The finding of this item: a standard can be current and not be the one that confers the legal benefit.**
CENELEC withdrew EN 61557-1:2007 and published EN IEC 61557-1:2021. **The European Commission's own summary
of harmonised standards under Directive 2014/35/EU, dated 4 November 2024, cites EN 61557-1:2007 — the
withdrawn one — and does not cite EN IEC 61557-1:2021.** Parts 2 to 8 are cited at their 2007 editions too;
the only post-2019 edition of the series in the list is EN IEC 61557-12:2022. So a manufacturer choosing a
standard for the presumption and a laboratory testing to the current standard can both be right and be
working to different documents.

**And the authoritative consolidated view of that is currently not maintained.** The Commission's own page
states that from April 2025 summary lists are not updated because of database maintenance, while naming
implementing decisions issued since: amendments of 16 and 22 July 2025 and Decision (EU) 2025/1464 of 17
July 2025. **Whether any of those cites the 2021 edition was not established, and that is recorded as the
single most consequential open question in the entry** rather than guessed at. The honest position for a
catalog when a derived artefact and its primary instruments come apart is to record the derived one with its
date and say the primary ones after that date were not checked.

**Which is one field short in the model.** `status` answers the standardisation question;
`obligation_basis: presumption-or-safe-harbour` asserts a legal benefit exists without saying which version
carries it. The entry had to put the edition inside the obligation_basis *reason* to be truthful. Two
answers to "which version applies", maintained by different bodies on different clocks.

**A base part later parts may deviate from is weaker than inheritance**, and the scope says so outright:
other parts "can specify additional requirements or deviations". Not a tree with shared requirements at the
root but a set with a common default. Distinct from AS9100D embedding ISO 9001, and worth keeping separate
from it.

**An exclusion by name is information.** Functional safety and cybersecurity are declined explicitly, which
converts a question a reader would otherwise research into a settled boundary — well matched to the
catalog's `DOES NOT APPEAR RELEVANT` verdict, whose reason here is a sentence in the scope.

**Chains confirmed rather than assumed.** This part is referenced by every other part of its own series and
by **IEC 62353:2014**, item P12 of this acquisition. The CENELEC referencing rule holds again end to end:
`EN IEC` form for the identical adoption, `A1:2024` for the endorsement of the IEC amendment.

### 28. IEC/EN 61557-2, priority insertion item P5.2 of twelve (2026-09-19)

`catalog/sources/iec-61557-2.md`, research depth **`partial`**, text availability **`paywalled`**.
Deliberately a leaner entry than P5.1: the presumption problem, the acquisition route and the pack link are
stated once at part 1 and referred to rather than restated, which is what the insertion asked for where a
later item depends on an earlier one.

**A measured quantity does not identify an activity.** Insulation resistance is measured by the equipment
this part governs **with the circuit dead**, and by the insulation monitoring devices other parts of the
same series govern **with the circuit live**. Same quantity, same unit, different instruments, different
standards, different requirements. A model keying a measurement to its quantity merges two activities that
share nothing but a unit; what individuates them is the state of the system measured. The catalog's
`measurement-activity` token asks whether quantities are measured and used, not what state the thing
measured is in.

**A finding about acquisition method, worth keeping.** Part 1's change list says references for safety and
EMC requirements were updated and does not name them. **Part 2's reference list names them**: IEC 61010-1
with its 2016 amendment, IEC 61010-031 for probes, and IEC 61010-2-034, the particular safety standard for
measurement equipment of exactly this kind. The free layer of a paid standard is systematically weakest
where a document points outside itself, and **the practical route to a series' external dependencies is the
smallest and cheapest part, not the governing one** — part 2 is CHF 40 against part 1's CHF 300.

**A series restructured in one edition is a version event with no place in the model.** The change list
records "alignment of the structure with that of the whole IEC 61557 series", and the European adoptions of
parts 1 and 2 were both published on **2021-12-10**. The unit that changed is the series; every identifier
and status the catalog can attach belongs to a part. `lineage` groups versions of one document; nothing
groups documents changed together. One witness, noted, not proposed.

**Chain confirmed:** this part is referenced by **IEC 60974-4:2025**, item P11 of this acquisition, and by
parts 10, 14 and 16 of its own series, which are items P5.7, P5.11 and P5.12.

**Same presumption problem, same dates.** The Commission's list of 4 November 2024 cites EN 61557-2:2007,
withdrawn by CENELEC; EN IEC 61557-2:2021 does not appear.

**A validator catch worth recording as method.** A markdown link written inside an assurance question broke
the generated `QUESTIONS.md`, because that section is harvested into a page at a different depth. Assurance
and specialist questions are harvested; **cross-entry links belong in the prose sections, not in them**. The
link was replaced with plain wording and the suite is green again.

### 29. IEC/EN 61557-3, priority insertion item P5.3 of twelve (2026-09-19)

`catalog/sources/iec-61557-3.md`, research depth **`partial`**, text availability **`paywalled`**.

**This item falsified a sentence written in the previous one, and the previous entry was corrected rather
than left standing.** `iec-61557-2.md` said "the European adoptions of the series were all published on
2021-12-10". Parts 1 and 2 were; **EN IEC 61557-3:2022 was published on 2022-05-20**, five months later,
although all three adopt IEC editions published on the same day in 2019. A dated correction was inserted
into that entry's semantic reading, in the style used for the JA1012 prediction, and it strengthens the
point it was attached to rather than undoing it.

**So adoption is performed per document even when the change was made per series.** There are periods in
which a European reader holds a new general part and an old specific part, or the reverse. `lineage` tracks
one document through time; `related_sources` is untyped and undated. A state in which two parts of one
series sit at different international editions in the same jurisdiction **cannot be represented at all**.
That is the **third** distinct observation in this cluster pointing at the same missing structure, after the
dated-reference freeze at P3 and Annex ZA at P4.2.

**A measurement method inside a scope makes the standard about a technique, not only a quantity.** The scope
is equipment for measuring loop impedance **"by using the voltage drop when the circuit under test is
loaded"**. A different technique yielding the same quantity would fall outside it. With part 2, whose scope
fixes the *state* of the system (de-energized) rather than the procedure, the series shows two different
ways of narrowing a quantity into an activity — and neither is visible if only the quantity is recorded.

**The particular safety standard is chosen per measurement kind**: IEC 61010-2-030 here, IEC 61010-2-034 at
part 2, with IEC 61010-1 shared. A reader checking instrument safety has to follow the reference for the
part, not for the series.

**A short referenced-by list is information.** Part 2 is referenced by fourteen publications across
photovoltaic, welding, switchgear and printing committees; this part by six, four of them inside its own
series. Insulation resistance is a quantity many equipment standards need; loop impedance belongs almost
entirely to the installation world. **The citation counts record which measurements travel** — an
observation only visible once several entries in one series exist.

**Same presumption gap, wider**: the Commission's list of 4 November 2024 cites EN 61557-3:2007 and the
current European edition is from 2022.

### 30. IEC/EN 61557-4, priority insertion item P5.4 of twelve (2026-09-19)

`catalog/sources/iec-61557-4.md`, research depth **`partial`**, text availability **`paywalled`**.

**A published change list can record that the previous edition was wrong, and this one does.** The 2019
change list reads **"correction of the equation for operating uncertainty"** — the equation for the series'
central performance concept was defective in an edition that stood for **twelve years** and which is still
the edition cited in the European Union's own list of harmonised standards. A corpus recording only that a
version was superseded loses the difference between **an edition that was overtaken and an edition that was
wrong**, and the second is what a reader needs before relying on an old instrument or an old result. The
status tokens `superseded` and `withdrawn` cannot carry it; the note on a versions line can, and does here.

**An instrument may be permitted to report a verdict instead of a measurement.** The scope covers equipment
that measures conductor resistance "with an indication of the measured value **or** an indication of the
limits". A judgement compiled into a device: the limit is applied inside the instrument and what leaves it
is a conclusion. **The catalog already holds the tradition that worries about exactly this** — JCGM 106:2012
and ILAC-G8:09/2019, both cited by `measurement-metrology.md`, are about when a measurement result may be
turned into a statement of conformity and what decision rule must govern it. **Here it is settled by
permission, and no decision rule is visible in anything read.** That is a *subject-matter adjacency, not a
citation* — neither document names the other — and it is the **second** point of contact between this
cluster and the metrology pack, after part 1's adoption of the GUM equations. Recorded for the convergence
review; nothing was changed.

**The staggering found at P5.3 is narrower than it looked.** Parts 1, 2 and 4 were adopted in Europe on
2021-12-10; only part 3 lagged, to 2022-05-20. Three of four on one day.

**Measurement requirements travel further than the measurement does.** This part is referenced by IEC
62305-3:2010 (lightning, item P30), by IEC 60974-4 in both its 2016 and 2025 editions (welding, item P11),
by IEC TS 61851-26:2026 (EV charging, item P26) and by ISO/IEC 30129 on bonding and earthing in
telecommunications. Continuity of a protective conductor arises wherever anything is bonded, so the
instrument standard becomes a shared dependency of committees with nothing else in common. Widest reach of
the four parts so far; part 3 the narrowest.

**A small anomaly recorded rather than smoothed over**: IEC 61010-1 is absent from this part's normative
reference list while parts 2 and 3 both carry it. Whether that is an omission in the publisher's list or in
the document was not established.

### 31. IEC/EN 61557-5, priority insertion item P5.5 of twelve (2026-09-19)

`catalog/sources/iec-61557-5.md`, research depth **`partial`**, text availability **`paywalled`**. The
richest publisher change list in the cluster: **nine items with clause numbers**.

**Two adjacent parts of one series govern two different quantities whose names differ by one preposition.**
Part 4 is the resistance **of** an earth connection — the continuity of conductors and terminations. Part 5
is the resistance **to** earth — an electrode's coupling to the ground. Different instruments, different
measurements, confusable titles. This is a genuine terminological hazard of the kind
`catalog/collisions.md` exists for, and **unusual among the cases that page holds**: those are collisions
between traditions that never agreed on a word; this is a distinction one committee drew deliberately and
then expressed in titles a reader can misread. **No collisions entry was added** — that page's entries must
rest on definitions read in the text, and neither definition was read. Recorded in the entry instead, where
it can be corrected when a definition is obtained.

**A term can be renamed without the concept changing, and two kinds of change arrived together.** "The term
'percentage operating uncertainty' replaced by 'operating uncertainty' in Clause 6" **and** "equation for
uncertainty corrected in Table 1". A corpus recording only "Clause 6 changed" conflates them: one alters
what the quantity is *called*, and therefore how a reader finds it across editions; the other alters what it
*evaluates to*. Index by term and you lose the pre-2019 literature; index by clause and you mix the old
equation with the new name.

**Second part in a row whose 2019 edition corrects an uncertainty equation**, after part 4. Two of the five
parts read so far shipped a defective equation for the series' central performance concept, and the
defective editions are the ones the Official Journal still cites.

**A removed requirement is harder to find than an added one and matters as much.** "Limits for reduced
voltages 25 V RMS or 35 V peak removed from 4.5." An instrument may now legitimately do what the previous
edition constrained, and a reader comparing editions by reading the current one sees no trace of it. **Of
the five arrangements this wave has recorded for telling a reader what changed, a prose change list is the
only one that reports deletions in a form a non-purchaser can read.**

**The mutual reference is now between two entries this catalog holds.** IEC 60364-6:2016 names IEC 61557,
all parts; **IEC 61557-5:2019 names IEC 60364-6:2016**. Fourth instance of the shape, first one checkable
without leaving the catalog. All four are inside the IEC's own output, so it stays evidence about that
body's drafting, not convergence across traditions.

**New in this edition and outside what the old one addressed:** clamp requirements and an Annex A on test
measurements with loop clamps, with IEC 61010-2-032 among the normative references. A clamp-based earth
measurement made under the 2007 edition was made outside it.

### 32. IEC/EN 61557-6, priority insertion item P5.6 of twelve (2026-09-19)

`catalog/sources/iec-61557-6.md`, research depth **`partial`**, text availability **`paywalled`**. **The
part of the series with the strongest individual claim to be held**: `iec-60364-6` names it by number, not
merely as part of the series, and the referenced-by panel confirms the citation from the other side.

**The same object governed by two standards in two capacities, and the boundary stated rather than
inferred.** The scope adds a sentence of its own: **"It is not the purpose of this document to verify the
RCD according to their product standards."** As a product, a residual current device is verified against its
product standard by whoever makes it; as part of an installation, its effectiveness is tested with the
equipment governed here. **Conformity is a relation between a thing, a role and a document, not a property
of the thing** — a corpus recording "this device conforms to IEC 61008-1" has recorded one of the two
relations it stands in. The catalog's applicability model already separates `manufacturer` and
`product-placed-on-eu-market` from the activity tokens; this is a source drawing the same line for itself.

**Annex B means two unrelated things in two editions of one document.** The 2019 change list reads
"addition of requirements for type B RCDs (**former Annex B**)" and "addition of **new Annex B** on
recommended tripping times". One Annex B was promoted into the requirements; a different one took its
place. **A citation to "Annex B of IEC 61557-6" resolves to unrelated content depending on edition** — the
clause-renumbering problem of P4.2, appearing across editions of one document rather than across an adoption
pair. Where a provision sits is part of what it means, which is the EN 13306 point again.

**A decision rule migrating into the measuring instrument's standard — second witness.** Annex B recommends
tripping times, though what tripping time is *required* belongs to the installation standards. At part 4 an
instrument may indicate limits instead of a value; here the limits themselves are supplied, as
recommendations. Both witnesses are inside this series, so it is a habit of TC 85 rather than a convergence.

**Evidence that the mutual-reference habit is not a rule.** IEC 60364-6:2016 names IEC 61557-6; **IEC
61557-6:2019 does not name IEC 60364-6**, although IEC 61557-5:2019 does. The four mutual instances recorded
so far were evidence of a habit; this is evidence against reading it as a convention, and against inferring
a reciprocal edge from a single observed one.

### 33. IEC/EN 61557-7, priority insertion item P5.7 of twelve (2026-09-19)

`catalog/sources/iec-61557-7.md`, research depth **`partial`**, text availability **`paywalled`**.

**A series called "measuring equipment" contains a part whose result is not a measurement.** Phase sequence
is an ordering, not a magnitude; the instrument indicates which of two orderings holds, and the scope allows
that indication to be **"mechanical, visual and/or audible"**. The series' central performance concept,
operating uncertainty, has no obvious application to a categorical result. **The uniform frame the general
part imposes — a quantity, an uncertainty, a limit — fits six of the seven parts read and not this one.** A
model assuming every member of a family shares the family's structure will either force this part into a
shape it lacks or read its missing uncertainty requirement as an omission. This is the clearest case yet of
the licence part 1 grants its siblings to specify **deviations** rather than only additions.

**A result whose only form is its presentation.** There is nothing to record except what the instrument
showed, and if the indication was audible, nothing survives the test unless someone wrote it down. The
assurance question it generates is not "what was the value" but "what was recorded".

**Two exclusions doing different work.** "Does not apply to additional measurements for other quantities"
partitions an instrument **by function** — one device inside this standard for part of what it does and
outside for the rest. "Does not apply to monitoring relays" partitions **by kind of device** — wholly in or
wholly out. The catalog's applicability model handles the second cleanly through conditions on the thing and
**handles the first badly**, because its verdicts attach to a source and a situation, not to a function of
an object. A tester that measures loop impedance and indicates phase sequence is governed by part 3 for one
function and part 7 for the other, and **no single applicability verdict for the device is correct**.

**The European adoptions of this series came in two waves.** Parts 1, 2, 4, 5 and 6 on **2021-12-10**; parts
3 and 7 on **2022-05-20**. Both adopt IEC editions published 2019-07-26. The staggering noted at P5.3 and
narrowed at P5.4 now has its shape: two waves, five months apart.

**This part has moved since 2019 while its siblings have not**: IEC AMD1:2023 and consolidated edition 3.1
of 2023-08-25, matched by EN IEC 61557-7:2022/A1:2023. Its stability date is 2028 where every sibling reads
2027.

**Weakest connection to the rest of the cluster**: three referencing publications, all inside its own
series, and the subject furthest from measurement uncertainty. Recorded because a series is not uniform and
the entries should not pretend it is.

### 34. IEC/EN 61557-10, priority insertion item P5.8 of twelve (2026-09-19)

`catalog/sources/iec-61557-10.md`, research depth **`partial`**, text availability **`paywalled`**. **It
answers the question the previous item raised**, and `iec-61557-7.md` was qualified the same day rather than
left standing.

**A family of standards partitioned by measured quantity needs an explicit composition member, and this
series has one.** Part 10 governs equipment combining several functions of the series into one apparatus —
**and also equipment combining covered functions with functions the series does not cover**. P5.7's
observation that no single applicability verdict is correct for a multi-function device stands as a fact
about *this catalog's* model; the implication that the series had not noticed the problem does not. **The
catalog has no analogue**: no way to say two verdicts about one object are each true of a different function
of it, and no source in it that governs the combination. A structural gap identified by a source rather than
by us, recorded without a proposal.

**Dated against undated is a choice about who bears the cost of a revision.** IEC 60364-6:2016 freezes most
of what it depends on, so a verification under it is measured against 2009 and 2010 texts. **Part 10 names
its six sibling parts with no year**, so a combined instrument's obligations move when a sibling moves. A
dated reference protects the citing document and leaves its readers reading old requirements; an undated one
keeps the citing document current and makes its readers track someone else's publication schedule. Both are
here, in documents whose families reference each other, and neither is marked as policy anywhere read.

**Two editions of one external standard are normatively in force inside a single series, and inside a single
instrument.** Parts 2 to 7 name IEC 61010-2-030:**2017**; part 10 names the **2023** edition. A combined
tester's insulation resistance function reaches 2017 through part 2 and the device as a whole reaches 2023
through part 10. `related_sources` cannot carry an edition at all, so both would be recorded as the same
edge. **Fourth observation in this cluster pointing at the same missing structure.**

**The free layer is thinnest exactly where the document is most needed.** Part 10's record carries **no
prose change list**, unlike every sibling. Instead the IEC sells a **commented version** — a redline in
which an expert explains the main changes. Where a publisher has something valuable to say about what
changed, it becomes a product. That is the **sixth** arrangement this wave has recorded: prose change list,
internal annex (EN 13306), free sanctioned interpretations against a paid base (IATF 16949), sold redline,
catalogue-page rationale, sold expert commentary — differing mainly in what they cost the reader.

**Two live instances of conventions documented earlier.** `EN IEC 61557-10:2024/prAA` is in development —
the alphabetical draft-amendment designation described in the CENELEC referencing rule acquired at P2. And
**EN 61557-10:2013 is recorded as PUBLISHED, not WITHDRAWN**, where parts 1 to 7 all read WITHDRAWN: two
editions standing at once, which is what the dop/dow interval found at P4.1 looks like in a catalogue record.

**A presumption question that is certain rather than merely open**: the Commission's last summary list is
dated 4 November 2024 and the current European edition was published 2024-12-20, seven weeks later, so the
list could not have cited it.

### 35. IEC/EN 61557-11, priority insertion item P5.9 of twelve (2026-09-19)

`catalog/sources/iec-61557-11.md`, research depth **`partial`**, text availability **`paywalled`**.
Effectiveness of residual current **monitors**, which is not part 6's subject.

**A second pair of near-identical names inside one series, and worse than the first.** Parts 4 and 5 differ
by a preposition. Parts 6 and 11 differ by a noun — residual current **device** against residual current
**monitor** — and the initialisms, **RCD** and **RCM**, differ by one character. A device disconnects; a
monitor signals. **Abbreviation is where the risk concentrates**: the full titles are distinguishable, the
initialisms are not, and it is the initialism that a record, a specification or a test result carries.
`collisions.md` holds terms whose senses differ across traditions; this is an **orthographic hazard inside a
single tradition** and that page has no shape for it. Recorded in the entry, as at P5.5, because no
definition was read.

**One policy decision executed across a series, part by part, and a corpus holding the parts separately sees
two unrelated edits.** Part 6's 2019 edition moved type B **devices** from its Annex B into the body; part
11's 2020 edition moved type B **monitors** from its Annex A into the body. Same category, same promotion,
different annex letters, one year apart. **The unit of decision was the series; the unit of publication was
the part** — the P5.2 mismatch again, now with substantive rather than structural content.

**A title can be the limit of a scope, and widening it is the change.** The first change-list item is that
the document title was modified to include all types of monitor. **A standard's title is part of its
normative reach, not a label on its content**, which is why a committee spends a revision on it — and this
catalog's `title` field, treated as descriptive, is carrying something load-bearing in cases like this.

**The same boundary sentence as part 6, verbatim in structure**: "It is not the purpose of this document to
verify the RCM according to their product standards." Second witness inside the series for conformity as a
relation between a thing, a role and a document.

**Distributor records contain errors, and this cluster has leaned on them.** The European record for this
part gives ICS **17.200.20, temperature-measuring instruments**, where the IEC and every sibling give
17.220.20. **The provenance discipline is what makes that correctable rather than absorbed**: every entry in
this cluster says which facts came from the publisher and which from a distributor, so a reader who
distrusts the second can see exactly what rests on it.

**Note on validation, for a later reader.** A concurrent session is working in this repository on unrelated
material under `tests/inquiry/`. A test run during this item reported one failure against a file that
session was mid-write on; a rerun a minute later was green. **The suite is now 402 tests over 37 files, up
from 382 over 35**, and that growth is not this wave's doing. `npm run catalog` is the validation this wave
owns and it has been green after every item.

### 36. IEC/EN 61557-12, priority insertion item P5.10 of twelve (2026-09-19)

`catalog/sources/iec-61557-12.md`, research depth **`partial`**, text availability **`paywalled`**. Title
established rather than assumed: **Power** metering and monitoring devices (PMD). **CHF 1 050** for the
consolidated IEC text, three times anything else in the cluster; 108 pages in Europe.

**The exception to the presumption finding.** This is **the one part of the series whose current European
edition the Commission's list cites**: EN IEC 61557-12:2022, with OJ L 8 of 2023-01-11 and a date of
2024-07-11, where parts 1 to 11 are cited at 2007, 2008, 2009 or 2013 editions. **The column headings of
that PDF did not survive text extraction**, so the entry asserts which dates and references the row carries,
not what each governs — and says so.

**A scope defined mostly by subtraction.** Four clauses say what it is not for, each naming a different
family: billing meters (IEC 62053), its own siblings' parameters (IEC 61557-2 to -9, -13, IEC 62020), power
quality instruments (**IEC 62586**, items P16 and P17 of this acquisition), and analogue indicating
instruments (IEC 60051). **An exclusion that names a destination is worth more than one that does not, and
the two look identical in this catalog's model.** `DOES NOT APPEAR RELEVANT` records the exclusion and
cannot record that the excluded reader has somewhere to go.

**An exclusion can be partial: out of scope for the requirements, in scope for the numbers.** "Nevertheless,
uncertainties defined in this document for active and reactive energy measurement are derived from those
defined in IEC 62053 (all parts)." **"Applies to" and "draws from" are different relations held in one scope
sentence**, and a corpus recording only that A excludes B has lost that A's numbers come from B.

**A device class can migrate between standards, and the migration is the change.** "PMD-A has been withdrawn
due the fact these devices are now mainly covered by the IEC 62586 series." **The unit that moved is neither
a requirement nor a document but a class of thing.** A reader holding the 2007 edition and such a device
finds its governing standard has changed publisher-family while the device did not change at all.
`supersedes`/`superseded_by` exist for documents and there is nothing for this. **Fifth observation in this
cluster pointing at the same gap in the version model.**

**The least well-fitting member of the family.** The series governs equipment for testing, measuring or
monitoring of **protective measures**; a power metering device measures things that are not protective
measures. Fourteen documents reference it and **none is in its own series** — energy efficiency parts of IEC
60364, photovoltaic monitoring, wind, substation communication, indicating instruments. Its scope's own
account of why it belongs, that these devices give safety information aiding verification, reads as a
justification rather than a description.

**A question deliberately not answered**: whether the one part whose current edition is OJ-cited is also the
part most nearly about products rather than testing activities is a pattern a single case cannot establish.
Recorded as a question.

### 37. IEC/EN 61557-14, priority insertion item P5.11 of twelve (2026-09-19)

`catalog/sources/iec-61557-14.md`, research depth **`partial`**, text availability **`paywalled`**.

**The instrument is the hazard, and the standard turns to protect the operator from the measurement.** The
2023 edition adds a requirement for maximum output current, a tripping time where switching is by two-hand
operation, and **"additional time limiting capability for the protection against electric shock for test
persons and bystanders"**. Everywhere else in this series the instrument measures a hazard; a voltage test
applies one. **The catalog's `measurement-activity` token — quantities are measured and the values are used
— describes the epistemic side of measurement and carries nothing about measurement as an intervention in
the world.** That distinction is what decides whether the people around a measurement need protecting from
it, and it is not in the model.

**A second composition part, composing on a different axis.** Part 10 composes **by device** — several
functions in one apparatus. Part 14 composes **by task** — the electrical safety of machinery needs
insulation resistance, continuity, loop impedance and residual current testing, so it names parts 2, 3, 4,
6, 10, 13 and 16, plus IEC 60204-1 which defines the task. A family partitioned by measured quantity needs
**both** kinds of composition member, and this series has both. The applicability model has an analogue of
neither: a verdict attaches to a source and a situation, and there is no way to say a situation requires a
set of sources **jointly**.

**Second terminological substitution in this series in four years**: "replaced 'dielectric strength' by
'voltage test'", after percentage operating uncertainty became operating uncertainty at part 5. The
publisher's prose change list is the only free record of either. **A catalog that does not capture renamings
produces false negatives when searching older material.**

**Scope defined by another committee's document, undated.** This part serves determinations made "in
accordance with IEC 60204-1", named with no year, so its reach moves with that standard's revisions — the
mirror image of the dated-reference freeze at P3, and equally invisible in `related_sources`.

**An observation about the acquisition list, not a change to it**: this part depends on **IEC 61557-13**,
which the list does not name and the catalog does not hold.

**Note on validation, and it is not good news.** `npm run catalog` is green after this item, as after every
item of this wave. **`npm test` is currently red: 5 failures across 3 files**, all in
`tests/reconnaissance/` — propagation, example, and the 2026-09-13 review. They are **not** this wave's
doing: `src/reconnaissance/propagation.ts`, `model.ts` and `work.ts` were modified at 10:26 today by a
**concurrent session** working on unrelated material, and this wave touches only `catalog/`, `docs/` and
memory. The suite has also grown from 382 tests over 35 files to 414 over 38 in the course of this
afternoon, which is that session's work. **A later reader should not treat the red suite as evidence about
the corpus wave**, and should re-run once the other work settles. The validation this wave owns is
`npm run catalog`.

### 38. IEC/EN 61557-16, priority insertion item P5.12, completing P5 (2026-09-19)

`catalog/sources/iec-61557-16.md`, research depth **`partial`**, text availability **`paywalled`**. **The
twelfth and last requested part of IEC 61557. P5 is complete.**

**The strongest finding of the series: uncertainty requirements indexed by the consequence of being wrong,
not by the quantity measured.** The 2023 edition splits the uncertainty requirements between medical and
non-medical electrical equipment, and limits the maximum intrinsic uncertainty for **leakage current in
medical applications**. Same quantity, different permitted uncertainty, because a patient is connected to
the thing measured.

**That is the measurement-uncertainty tradition's own logic arriving from the other direction.** JCGM 106
and ILAC-G8, both held and both cited by `measurement-metrology.md`, ask how uncertainty should bear on a
statement of conformity and how a decision rule should reflect the cost of a wrong decision. **Here a
committee has done that arithmetic once, in advance, and published the answer as a requirement on the
instrument.** Third point of contact between this cluster and that pack: part 1 adopts the GUM's equations,
part 4 permits a verdict in place of a value, part 16 sets the uncertainty budget from the consequence.
**Three witnesses — but one tradition.** Whether that is convergence or influence is a question for the
convergence review, and nothing has been changed on the strength of it.

**A third composition part, on a third axis.** Part 10 composes **by device**, part 14 **by task**, part 16
**by population of tested object** — one instrument, two sets of requirements for electrical and medical
electrical equipment. A family partitioned by measured quantity needs composition members for every way its
members get used together, and **three axes is not obviously the end**. The applicability model can express
none of the three.

**A renaming unlike the other two.** 4.2.3 changed from "test sockets" to "sockets for service purposes".
Percentage operating uncertainty → operating uncertainty (part 5) and dielectric strength → voltage test
(part 14) substituted a name for the same concept; this one appears to re-describe what the socket is *for*.
**Whether a requirement changed with the name is exactly what a free change list does not say and a redline
would resolve.**

**The acquisition's own ordering vindicated by the citation graph rather than by intuition.** This part's
scope is defined by **IEC 62353** (item P12); **IEC 60601-1** (P13) is among its normative references; and
it is referenced by **IEC 60974-4:2025** (P11). The requested items turn out to cite each other in the
requested order's neighbourhood.

**Validation.** `npm run catalog` green, 125 entries. `npm test` still red — now 2 failures in
`tests/reconnaissance/draft.test.ts` and `tests/tools/check-pin.test.ts`, different files from the previous
item's failures, because the concurrent session's work in `src/` is still in flux. **Not this wave's doing
and not this wave's to fix.**

---

## P5 closed: what the twelve parts gave

**Recurring shapes, recorded across the series.** Six ways publishers communicate change, of which only a
prose change list reports deletions to a non-purchaser. Two near-name collisions inside one series — part 4
against part 5 by a preposition, part 6 against part 11 by a noun with one-character initialisms. Three
terminological substitutions in four years, each recoverable only from a change list. Two parts whose 2019
editions **corrected a defective uncertainty equation** carried for twelve years, in editions the Official
Journal still cites.

**One finding that reaches the catalog's own model repeatedly.** Five separate observations in this cluster
point at the same missing structure: relations between documents are **typed and dated** — endorses,
supersedes, adopts-modified, draws-numbers-from, transfers-a-device-class-to — and `related_sources` carries
neither type nor date. Annex ZA publishes exactly that table; the catalog cannot hold it.

**And one that reaches the packs.** Three distinct points of contact with `measurement-metrology.md`, all
inside TC 85's output. **Left for the convergence review; nothing in `src/` or the packs was touched.**

### 39. EN 50678, priority insertion item P6 (2026-09-19)

`catalog/sources/en-50678-2020.md`, research depth **`partial`**, text availability **`paywalled`**. **The
first CENELEC-origin document in this cluster** — no IEC text behind it — and it functions as the control
case for everything the cluster has found so far.

**Applicability stated as a history, not as a property.** The scope "assumes that the current-using
equipment or appliances under consideration complies with its related product standard, has been introduced
on the market, has been in use, **has failed, and has then been repaired**." Two identical appliances on a
bench, one repaired and one not, fall on opposite sides of this scope. **The catalog's condition tokens
describe states of affairs — an activity is performed, a product is placed on a market — and this describes
a sequence of events that must have happened to a particular object.** Adjacent to Nowlan and Heap's failure
as a condition relative to a user rather than a property of the item; the same lesson from the other side.
**What a thing has been through can determine which standard governs it.**

**Its scope is a routing table, and four of its destinations are items of this same acquisition.** Eleven
exclusions, five of which name where to go instead: recurrent tests → **EN 50699** (P7); fixed installations
→ **HD 60364-6** (P3); medical equipment → **EN 62353** (P12); arc welding → **EN 60974-4** (P11); machinery
→ **EN 60204-1** (P29). The exclusion-that-names-a-destination first recorded at P5.10 in its stronger form.
**`DOES NOT APPEAR RELEVANT` records that a source does not apply and has no field for where the reader
should go**; here that field would carry five entries.

**Conformity as a relation to a moment as well as to a document — third witness.** Type, routine and
acceptance tests belong to the product standard; this document does not replace them. The same object is
governed by two families that do not overlap because they attach to **different moments** in its life. After
the installed-device/product-standard boundaries at parts 6 and 11, this states it for whole equipment.

**The control case.** A CENELEC-origin standard has no adoption relation, no modification status, no dop and
dow against an international publication, and its amendments revert to A1, A2 numbering. **And it confers no
presumption of conformity** — it is absent from the Commission's list, where every IEC 61557 part appears —
because the Low Voltage Directive's machinery is for products and this is a procedure for an activity.
**Most of this cluster's findings so far have been findings about adoption**, and this item is what shows
that.

**First contact with a pack other than `measurement-metrology.md`.** Its subject is an activity performed
on equipment in service, which is `reliability-maintenance.md`'s subject matter. **Nothing in either names
the other**; recorded as adjacency for the convergence review.

**Weaker evidence than the IEC items, and the entry says so.** No publisher record was obtained — CENELEC's
own catalogue was not reached — so a distributor's record is the sole carrier of every fact, and a
distributor record was found carrying a wrong ICS code at P5.9.

### 40. EN 50699, priority insertion item P7 (2026-09-19)

`catalog/sources/en-50699-2020.md`, research depth **`partial`**, text availability **`paywalled`**. The
other half of a pair with P6, and the pair is the finding.

**Two standards individuated by a suffix of the same event sequence.** Both assume equipment that complies
with its product standard, has been placed on the market, and is in use. **EN 50678 adds two further events
— it has failed, and it has been repaired — and that addition is the whole difference between the two
scopes.** Applicability here is a predicate over an object's **history**, and the two standards partition
that history rather than a class of objects. A model asking "what kind of thing is this?" cannot separate
them; a model asking "what has happened to it?" separates them exactly. **The catalog's applicability model
asks the first question.**

**And the routing tables have already drifted.** P6's scope was praised as a routing table; here is its
weakness. **Information technology equipment** is excluded from EN 50678 and is **not named** in EN 50699's
exclusions. **Photovoltaic inverters and power converters** are excluded from EN 50699 and not named in EN
50678's. One says "power supplies", the other "stationary power supplies (generators)". Two sibling
standards, one committee, adjacent occasions, non-identical exclusion lists, and nothing explaining the
difference. **An absence from an exclusion list is not an inclusion** — the positive scope governs — but a
reader who has internalised one list will misapply it to the other. **The catalog has no representation of
an exclusion list, let alone of two that ought to agree.**

**A division of labour the cluster has been assembling without meaning to.** The installation standards say
what protection must be achieved (P1); the verification part says it must be checked (P3); the instrument
standards say what the checking equipment must be (P5); **and this document says what the number must be**,
because its scope covers the test procedures *and the permissible limits*. Four kinds of statement, and only
the last two were co-located by the request rather than by anyone's design.

**The first case in this cluster where `presumption-or-safe-harbour` is definitely absent and
`professional-obligation` is the operative basis.** Both of this pair are missing from the Commission's
harmonised list while every measuring-instrument standard in the cluster is in it. **The presumption
machinery attaches to things placed on the market; a procedure performed on equipment already in use has
nothing for it to attach to.** The duty, if any, comes from occupational safety law — a different
instrument, a different addressee, a different enforcement.

**The single most consequential gap in this entry is stated as such**: a recurrent test standard's most-used
content is the **interval**, and nothing about intervals was read.

**Second instance of the `reliability-maintenance.md` adjacency**, after P6. Periodically re-establishing
that equipment in service still works is a maintenance regime in everything but name. Nothing in either
names the other.

### 41. IEC 60335-1, priority insertion item P8 (2026-09-19)

`catalog/sources/iec-60335-1.md`, research depth **`partial`**, text availability **`paywalled`**. **CHF
1 280** for the consolidated text; 216 pages in the current European adoption. **The deepest version history
in this catalog: forty-three lifecycle entries across six editions, 1970 to 2025.**

**A safety standard that states which people it does not protect.** It covers "the reasonably foreseeable
hazards presented by appliances that are encountered by all persons", and then in general **does not take
into account** persons whose capabilities or inexperience prevent safe use without supervision, or children
playing with the appliance. **A conformity claim under it is a claim relative to a modelled population**,
and the exclusion is a property of the claim rather than of the appliance. The applicability model asks who
a source applies *to*; this is who a source's conclusion is *about* — a different axis, and the catalog has
nothing that holds it. Nearest parallel in the corpus: the audit tradition's modelled user of financial
statements. Recorded, not built on.

**Normative weight moves independently of content, and one edition moved it both ways.** The sixth edition
"deleted some notes and converted many other notes, in whole or in part, to normative text" **and** "changed
some Annex designations from normative to informative", replacing a normative Annex S with an informative
one of the same letter. **The same words can be a requirement in one edition and guidance in the next
without being rewritten**, so a corpus storing provisions without their normative status records no change
where the most consequential kind has occurred. Third and finest instance of the shape, after type B devices
(P5.6) and monitors (P5.9).

**The interpretation sheet — a seventh channel, and the closest thing to a real convergence in this
cluster.** IEC 60335-1:2020/ISH1:2021 and ISH2:2025 state how existing provisions are to be read **without
amending them**. The catalog met this at **IATF 16949**, whose Sanctioned Interpretations do the same for a
paid text. **Two different bodies in different fields have both found it necessary to publish authoritative
readings of an unchanged text, and neither treats them as amendments.** The version model has no status for
a document that changes meaning without changing text; `ongoing` was used as the least wrong available.
**Recorded for the convergence review; nothing acted on.**

**The maintenance cost of dated references, as a line item.** The sixth edition's first listed change is
that the text was "updated to align with the most recent editions of the dated normative references". **That
is the bill for the choice recorded at P3 and P5.8**: freeze your dependencies and you must periodically be
revised for no reason except that they moved. Dated or undated is a choice between **paying continuously and
paying periodically**.

**A third way routing tables fail: the destination itself is superseded while the pointer stays.** The scope
sends audio/video to **IEC 60065** and IT equipment to **IEC 60950-1**, both replaced by **IEC 62368-1** —
which the same list also names, two lines down.

**The referencing rule confirmed in both directions on one lineage.** EN 60335-1:2012 — plain `EN`,
"Adopted from IEC 60335-1:2010 **MODIFIED**", with A1/A2 endorsing IEC amendments interleaved with A11, A13,
A14, A15, A16 European. EN IEC 60335-1:2023 — `EN IEC`, "Adopted from IEC 60335-1:2020 **IDENTICAL**", with
a single A11:2023. **The strongest justification this cluster has produced for acquiring a procedural
document rather than only the standards themselves.**

**Two new facts about amendment sets.** The Commission cites a **set** whose membership it enumerates — base
plus seven documents — which is the P2 finding confirmed in Union law. And **A12:2017 is withdrawn
independently of the standard it amends**, so a stack assembled from amendment numbers without checking each
one's status can include a document that no longer exists.

**And the presumption gap at its widest yet**: EN 60335-1:2012 is **withdrawn**, and the Commission's list
of 4 November 2024 still cites a set built on it, while the current European text adopts an IEC edition ten
years newer.

**First complete triple in the cluster**: product standard (P8), post-repair procedure (P6) and
recurrent-test procedure (P7) for one class of object — and both procedures assume "complies with its
related product standard", which for a household appliance is this.

### 42. IEC 60598-1, priority insertion item P9 (2026-09-19)

`catalog/sources/iec-60598-1.md`, research depth **`partial`**, text availability **`paywalled`**. A third
committee in this cluster — **TC 34/SC 34D, Lighting** — after TC 64 and TC 85.

**A standard restructured to comply with the rules for writing standards, listed as its first technical
change.** "New structure to comply with the ISO/IEC Directives, Part 2." **This cluster has now met the
drafting rules three times without holding them**: relied on from general knowledge at P3, confirmed
indirectly through Annex ZA at P4.2, and here as the cause of a wholesale renumbering. A corpus of standards
that does not hold the rules by which standards are written cannot explain why its members are shaped as
they are. **Recorded as a gap, not added to the acquisition list — the list is the requester's.**

**The finest-grained normative change the cluster has seen: the deletion of one word.** "Revision of 9.2.1
(Earthing) with the deletion of the word 'permanently'", listed among twenty significant technical changes.
**The unit of normative meaning can be a single word**, so a diff at the level of clauses, editions or
documents will not see it. Versions lines record that an edition superseded another; a change this size is
invisible at that resolution and recoverable only from the publisher's prose or a redline.

**Second instance of a change record kept inside the standard, and the first across publishers.** "Addition
of a new Annex V for comparison with the previous edition" — after EN 13306's Annex F, and this one from the
IEC rather than CEN. Of the seven arrangements recorded for communicating change, **the internal annex is
the only one that reaches every holder automatically and survives copying, quotation and translation.** Two
witnesses, two bodies; still a practice about publication rather than meaning, so nothing follows for the
core.

**A vocabulary part the catalog needs and does not hold.** "Live part" and "active part" were aligned with
IEC **60050-195**; the catalog holds 60050-**192**, acquired for the reliability tradition. A collisions
entry for *live part* could not be written from anything held.

**Chain**: it normatively references **IEC 60335-1:2020** — the previous item — dated, so a luminaire's
compliance reaches that standard at the 2020 edition and not at its 2025 consolidation.

**One check deliberately not carried over.** The Commission's summary list was searched for the 61557 series
and for IEC 60335-1; **it was not searched for this standard**, and the entry records that as not done
rather than assuming the same answer.

### 43. IEC 62368-1, priority insertion item P10 (2026-09-19)

`catalog/sources/iec-62368-1.md`, research depth **`partial`**, text availability **`paywalled`**. **823
pages** in the IEC printing, 395 in the European. A fourth committee, TC 108.

**The first source in this cluster that differs from its neighbours in *method* rather than in subject.** IEC
60335-1 and IEC 60598-1 prescribe constructions and tests for a class of product. This one **"classifies
energy sources, prescribes safeguards against those energy sources"**. The first method individuates by what
the thing is; the second by what could hurt someone — **and the second survives the invention of new product
categories in a way the first does not**. The catalog's `topics` field and its type vocabulary both describe
what a source is *about*; **neither describes how a source reasons**, and two documents with identical
topics could differ exactly here.

**A standard that publishes its own rationale and forbids reasoning from it.** The introduction explains the
underlying principles of safety so designers understand them, and the scope states that those principles
**"are informative and not an alternative to the detailed requirements of this document"**. A deliberate
separation of *why* from *what is required*, made because the rationale would otherwise be argued with.
**That is precisely this repository's own discipline** — `SOURCE FACT` against `SEMANTIC READING`, neither
substitutable for the other. Two documents in unrelated fields arriving at the same device. A convention
about how to write, not a claim about the world; nothing follows for the core.

**Pain named as a harm distinct from injury.** Safeguards reduce the likelihood of "pain, injury and, in the
case of fire, property damage". Finer than anything else in the cluster — P1 protects against electric
shock, P8 against reasonably foreseeable hazards, and neither separates a harm that hurts from one that
damages. **A standard that classifies energy sources needs the distinction**, because that boundary is
exactly where a safeguard requirement changes.

**The referencing rule's hardest case, observed in use.** `prA1` and `prAB` are in development
simultaneously: the first will endorse an IEC amendment that **does not yet exist** (forecast 2027-12-31),
the second is a European draft that will take some A1x number when approved. **The alphabetical designation
exists for exactly this** — the publication order is not yet known and the European draft must not claim a
number the endorsement will need.

**Two things deliberately left undone and recorded as such**: the normative-references panel was not read
for this item, so the dependencies of an 823-page standard are entirely unknown here; and **whether this
standard replaced IEC 60065 and IEC 60950-1 was not established from any record read**, though all three sit
in IEC 60335-1's exclusion list. Widely believed is not evidenced.

### 44. IEC 60974-4, priority insertion item P11 (2026-09-19)

`catalog/sources/iec-60974-4.md`, research depth **`partial`**, text availability **`paywalled`**. A fifth
committee, **TC 26 Electric welding**. **The item at which this cluster's chains close.**

**Two bodies partitioned the same subject matter differently, and the catalog now holds both partitions.**
CENELEC wrote **two** standards — recurrent tests (EN 50699) and verification after repair (EN 50678), each
excluding the other by name. The IEC wrote **one**: this document covers "periodic inspection and, after
repair", adding that the procedures "are also applicable for maintenance". **The occasions are the same in
both; the document boundary is a drafting choice, not a fact about the world.** A corpus indexed by document
represents one field once in one tradition and twice in the other, and the register's rows are per document.
**Clearest case in the cluster of the unit of publication diverging from the unit of subject matter.**

**`superseded` is a statement about production, not about the population.** The fourth edition adds "more
determinations of no-load voltage for welding equipment built according to IEC 60974-1:1998 and
IEC 60974-1:1998/AMD1:2000 **or earlier**". A design standard governs what is made now; **a test standard
must govern everything still running**, so its scope grows backwards as the population ages. The version
model treats a superseded edition as something a reader no longer needs; here a 1998 edition is a live input
to a 2025 document.

**Maintenance driven by neighbours rather than by the subject — second instance.** Two of the four listed
changes are alignments with other families by name: "examples for the measurements **in respect of EN
50699**" and "consideration of **measuring equipment in respect of IEC 61557 series**". A document at the
intersection of three families must be revised whenever any of them moves. Same phenomenon as IEC 60335-1's
first listed change.

**The first closed, doubly evidenced loop in the catalog.** This document names **IEC 61557-2:2019,
61557-4:2019 and 61557-16:2023** normatively — at exactly the editions catalogued here — and those three
entries record *it* among the publications referencing them. With EN 50678 and EN 50699 routing welding
equipment to it, that is **five held entries in a closed loop with evidence from both directions**, and the
first relationship in the catalog checkable without leaving it.

**Also**: designation moved from plain `EN` (2016) to `EN IEC` (2025); European text **confirmed** at stage
90.93 on 2026-01-05, the second confirmed standard in the cluster.

### 45. IEC 62353, priority insertion item P12 (2026-09-19)

`catalog/sources/iec-62353-2014.md`, research depth **`partial`**, text availability **`paywalled`**. A
sixth committee on the European side, CLC/TC 62. **The most static document in the cluster**: twelve years,
no amendment, no corrigendum, nothing in development.

**A caution that nearly became a false finding.** The IEC webstore's own search for `62353` returned **no
products** under its default "valid publications only" filter; the publication record marks the standard
**Valid**. **The search index and the publication record disagree.** Had the search been treated as the
source, this entry would have recorded a supersession that has not happened, and nothing in the catalog
would have caught it later. **The provenance discipline — name the carrier, not only the fact — is what
caught it**, because "which page said so" has an answer.

**The acceptance criterion is indexed by the object's provenance while the measurement is not.** "This
standard contains tables with allowable values relating to different editions of IEC 60601-1", and "the
application of measuring methods is independent of the edition according to which the ME equipment or ME
system is designed". **One method, several tables, selected by how old the device is.** This separates two
things a corpus usually conflates: *how a quantity is obtained*, a property of the activity, and *what
counts as acceptable*, a property of the thing and its history. The cluster has circled this at P5.4 (a
verdict instead of a value), P5.12 (uncertainty by application) and P7 (limits in the procedure standard).
**A model that stores a measurement and a pass or fail has lost the table.**

**Conformity as a continuing state, with the act that preserves it named.** "All maintenance, inspection,
servicing, and repair done in accordance with the manufacturer's instructions maintain the conformity to the
standard used for the design of the equipment. Otherwise conformity to applicable requirements should be
assessed and verified, **before** the tests of this standard are performed." The most explicit statement in
the cluster that conformity can be broken by an act — and it says when the design question must be reopened
before testing can even begin.

**The same occasions, partitioned three ways by three committees — third witness.** CENELEC: two standards
(recurrent / after repair). IEC TC 26: one (periodic + after repair + maintenance). IEC TC 62: one, adding
**before putting into service**, an occasion neither of the others has. **The occasion is the durable unit;
the document is not.** Three witnesses, three committees, two bodies — the most substantial structural
regularity the cluster has produced, and it is about how standards are *packaged*, not what they say.

**Second closed loop**: IEC 61557-16's scope names this standard as the one whose tests its instruments
serve; this standard is recorded as referenced by both editions of that part and names IEC 61557-1
normatively. EN 50678 and EN 50699 both exclude medical equipment and route it here.

### 46. IEC 60601-1, priority insertion item P13 (2026-09-19)

`catalog/sources/iec-60601-1.md`, research depth **`partial`**, text availability **`paywalled`**. **CHF
2 060 for 842 pages** — the most expensive document in the cluster. Completes the medical thread.

**An interpretation sheet becomes part of the text it interprets, and the distinction collapses on
consolidation.** The current consolidated version "includes the contents of the corrigenda 1 (2006), 2
(2007) and 3 (2022) ... as well as **the interpretation sheets 1 (2008), 2 (2009), 3 (2013) and
interpretation sheet to amendment 1 (2021)**". At IEC 60335-1 the ISHs stand as separate valid documents;
here they are absorbed. **A statement about how to read a provision, once incorporated, is
indistinguishable from the provision.** The catalog met the same device from the other direction at IATF
16949, where Sanctioned Interpretations stay outside a paid text. Two bodies, two treatments; the difference
is whether the reading stays outside or is absorbed. **A corpus storing only the consolidated text cannot
recover which of its sentences were once interpretations — and neither can a reader.**

**Consolidation and splitting are alternating movements, and this lineage shows both.** The 2006 European
edition **absorbed two collateral standards** — EN 60601-1-1:2001 and EN 60601-1-4:1996 appear as withdrawn
predecessors. Edition 4.0 is under development at a stage code the publisher calls **SPLIT**, forecast
2029-04-06. Neither direction changes content. **`supersedes`/`superseded_by` describe one-to-one
replacement; absorbing two documents and being split into several are many-to-one and one-to-many relations
the version model cannot express.** Sixth observation in this cluster pointing at that gap, and the first
naming both directions.

**Third witness for a standard stating its own insufficiency.** "Where particular standards exist, this
standard should not be used alone" — after IEC 61557-1's licence for siblings to specify *deviations* and
IEC 61557-14's "to be used in conjunction with". In each case the statement sits in the **scope**, not the
requirements, so **it cannot be met or failed — only understood or not.**

**Two objectives, and the second is not a safety property.** Basic safety **and essential performance** —
performance whose loss would itself create risk, a functional requirement carried inside a safety standard.
IEC 60335-1 and IEC 60598-1 address hazards only; IEC 62368-1 classifies energy sources. **A device that
works badly is a safety problem here and nowhere else in the cluster**, and the distinction between being
dangerous and failing to do its job is one the catalog's vocabulary does not draw.

**Second instance of supplementary documents withdrawn independently**: EN 60601-1:2006/A11:2011 and
AC:2014 are withdrawn while five others stand, after IEC 60335-1's A12:2017.

**Second complete chain assembled.** Installation (7-710), instrument (61557-16), in-service test (62353)
and design standard (60601-1) for medical equipment are all now held — after the household appliance chain
at P8.

**One check honestly not done and flagged as the entry's most consequential gap**: under which Union
instrument the European adoption is cited. The Commission list used throughout this cluster covers the Low
Voltage Directive; medical devices fall under a different instrument that was not consulted.

### 47. IEC 61000-4-30, priority insertion item P14 (2026-09-20)

`catalog/sources/iec-61000-4-30.md`, research depth **`partial`**, text availability **`paywalled`**. A
seventh committee, **TC 77/SC 77A**, and an eighth on the European side, CLC/TC 210. **The first measurement
*methods* standard in the cluster** — not a product standard, not a procedure standard.

**A standard whose stated goal is that the answer must not depend on the instrument.** Methods are described
"in terms that give reliable and repeatable results, **regardless of the method's implementation**". That is
a reproducibility standard, and the catalog already holds that tradition:
`scientific-evidence-reproducibility.md` is built around results holding independently of who produced
them. **Fourth point of contact with the packs, and the first touching one other than
`measurement-metrology.md`.** The EMC committee arrived at it for a commercial reason — power quality
measurements are evidence in disputes between network operators and customers, so two instruments must agree
or the evidence is worthless. A shared *goal*, not a shared concept; nothing changed on the strength of it.

**Rigour as a class, selected by purpose rather than by quantity.** **Class A** (advanced) and **Class S**
(surveys), both conformant, same parameters. The **purpose** of the measurement selects the method class —
purpose as a first-class input, not context around one. Neighbouring idea at P5.12, where application
selects an uncertainty *limit*; here it selects a whole *method class*. **A result that does not record its
class is not interpretable**, and `measurement-activity` carries neither purpose nor class.

**A measurement class can be abolished with no destination.** "Annex E (**Class B**) was removed."
Instruments built to Class B and contracts naming it still exist; the standard no longer contains the thing
they name. Unlike P5.10's PMD-A, which *migrated* to another series, this one simply ceases. **`superseded`
describes documents; nothing in the model says a concept a document defined has been abolished** while the
document continues under the same number.

**Annex-letter reuse, within a single revision, visible in two adjacent lines of one change list.** "Annex C
was divided into 2 parts ... a new Annex D for 9 kHz to 150 kHz" **and** "Annex D (underdeviation and
overdeviation parameters) was removed". As clear a demonstration as the cluster will get that **an annex
letter is a position, not an identity** — the P5.6 finding, now in one edition transition.

**Four levels now held.** The thing required (P1), the check that it holds (P3), the instrument that performs
the check (P5), **and the test that the instrument performs it correctly** — this standard names IEC 62586-2
(item P17) for verifying conformity *with itself*. The method/verification separation applied reflexively.

**Both texts corrected within a month of each other this year**: IEC COR1 2026-07-17, EN AC 2026-08. The
European adoption was **confirmed** at stage 90.93 on 2026-01-19.

### 48. IEC 61000-4-15, priority insertion item P15 (2026-09-20)

`catalog/sources/iec-61000-4-15.md`, research depth **`partial`**, text availability **`paywalled`**.
**The most interesting measurand in the cluster.**

**Two standards from the same subcommittee, adjacent in the same series, take opposite stances on whether
the implementation may vary.** P14 specifies methods "regardless of the method's implementation". **This one
presents "information ... to enable such an instrument to be constructed"** and is titled a *functional and
design* specification. **The difference is forced by the measurand**: where the quantity is electrical, the
method can be specified and the implementation left free; where the quantity is a **perception**, there is
no independent definition of the right answer, so the construction must be prescribed **because the
instrument is the definition**. A standard can be the **operational definition** of the thing it measures,
and the catalog cannot record that a measurand is *constituted* by its procedure rather than described by
it.

**The reference is a lamp technology legislated out of general use.** Tables 1 and 2 are **incandescent
lamp** characteristics; the correction factors for other voltages derive from them. Flicker severity is
still what an incandescent lamp at 230 V would have made a person see. **The sharpest instance in the corpus
of a standard whose definition outlives its referent** — and a different phenomenon from a superseded
edition: nothing about the standard is out of date, but the thing it points at is.

**Where the acceptance criterion lives is an independent editorial choice, made differently by every
committee — four ways now.** Here: "it does not give tolerance limit values of flicker severity". At P7 the
procedure standard carries the limits; at P5.6 an instrument standard supplies *recommended* tripping times
in an annex; at P12 the limits are tabulated by the equipment's design edition. **A corpus assuming a
measurement standard carries its acceptance criterion will be wrong about half the time**, and the catalog
has no field recording whether a source supplies one. Four entries now turn on the answer.

**Second publication status conferred by a Guide, from a different guide.** This is a **basic EMC
publication under IEC Guide 107**; P1 is a **group safety publication under IEC Guide 104**. **Two witnesses
make this a system rather than a quirk.** The IEC maintains a small set of horizontal statuses, each defined
in its own guide, governing how other committees draw on a document — and **the guides are the cheapest
acquisition that would explain a structural feature of several held entries.** Neither is held.

**A revision whose stated purpose was to prevent diverging interpretations was followed seven years later by
an interpretation sheet.** Third document in the cluster carrying one — and here they stand *separately*, as
at IEC 60335-1, not absorbed as at IEC 60601-1. **The practice divides by committee, not by body.**

**An incompleteness admitted in 2010 and still open**: "Detailed specifications for voltages and frequencies
other than those given above, remain under consideration."

**Fifth point of contact with the packs, and the most interesting.** `measurement-metrology.md` rests on the
VIM's apparatus of measurand, true value and uncertainty, which assumes a quantity existing independently of
its measurement. **A perceptual measurand anchored to a lamp's behaviour does not obviously satisfy that.**
Nothing in either names the other; no claim that they conflict. Recorded for the convergence review.

### 49. IEC 62586-1, priority insertion item P16 (2026-09-20)

`catalog/sources/iec-62586-1.md`, research depth **`partial`**, text availability **`paywalled`**. Back to
**TC 85** — the committee that owns the IEC 61557 series as well.

**A three-part division of labour, each part in its own document, each naming the next.** Methods in IEC
61000-4-30; **product and performance requirements here**, and this scope names that standard in its first
sentence; conformity test methods in part 2, which the methods standard names. **The cluster now holds two
independent realisations of the same four-level layering** — requirement / verification / instrument /
instrument test across the 60364 and 61557 families, and methods / product / conformity-test inside the
power quality families. A structural regularity, not a coincidence of drafting.

**The boundary between two families was drawn by the committee that owns both — and it moved a device class
across.** TC 85 owns IEC 61557 *and* IEC 62586. Part 12 of IEC 61557 excludes power quality instruments
under IEC 62586 and withdrew **PMD-A** because those devices are "now mainly covered by" this series. **A
scope boundary between families is not a fact about the subject but a decision by whoever owns both sides,
and it can be redrawn by moving things across it.** A corpus treating family membership as a property of a
document records the boundary and misses that it moved — and the register's sections have exactly that
weakness.

**Third Guide-conferred status, second under the same guide.** Basic EMC publication under **IEC Guide
107**, as at P15; P1 is a group safety publication under **IEC Guide 104**. **Three held entries now depend
on rules in two guides the catalog does not hold.** That has moved from an observation to **the most
concretely justified acquisition gap this cluster has produced.**

**Accuracy is inherited; robustness is this document's own subject.** Its normative references are almost
entirely about the world rather than about electricity — ten parts of IEC 60068 (shock, vibration, damp
heat, salt mist), IEC 60529 ingress, IEC 60664-1 pollution degree, IEC 60721-3 climatic and mechanical
conditions. **The division is visible in the reference list alone.**

**Environment classes G and H were redefined in this edition.** An instrument specified against the 2013
edition is specified against different definitions under the same names.

### 50. IEC 62586-2, priority insertion item P17 (2026-09-20)

`catalog/sources/iec-62586-2.md`, research depth **`partial`**, text availability **`paywalled`**.
**617 pages, CHF 1 050.** Completes the power quality trio.

**The clearest quantitative fact the cluster has produced about the cost of assurance.** Stating the
measurement methods takes **95 pages** (P14). Stating what the instrument must be takes **71** (P16).
**Establishing that a given instrument actually does it takes 617.** The ratio is visible only because the
three documents are separate and separately priced — **a corpus treating a requirement and its verification
as one object cannot see it at all.** The catalog's entries happen to be per document, which preserves it;
but nothing in the model records that one source exists to *verify* another, and that relation is what makes
the comparison meaningful.

**A test suite written to be detached from its product family is a portable conformity module.** The scope
offers this document to the product standards for **digital fault recorders, revenue meters, MV or HV
protection relays** — for the class A or class S function those devices *embed*. **The unit being certified
is a function, not a device**, and the same tests attach wherever that function appears. This is P5.8's
composition problem seen from the verification side: there a device combining functions needed a composition
standard; here a function appearing inside many devices needs a detachable test suite. **Applicability
verdicts attach to a source and a situation and in neither case to a function of an object** — the P5.7 gap,
now with a second independent illustration.

**Third closed citation loop, and this one is an architecture.** Methods → instrument → verification, each
naming the next, cycle closed. After the welding and medical loops. **All three were found by reading
referenced-by panels, not by reasoning about subject matter.**

**"Mistakes have been fixed" — the bluntest change description in the cluster.** A test standard can afford
the admission in a way a requirement standard cannot: a defective test yields a wrong verdict about one
instrument, which is discoverable; a defective requirement yields conforming products that are unsafe, which
is not. **Four admissions of error in this cluster** — uncertainty equations at P5.4 and P5.5, a measurement
method at P14, unnamed mistakes here — **all in measurement and test documents, none in a product safety
standard.**

**One question deliberately left open and named as decisive**: whether the uncertainty requirements here are
expressed in the GUM's terms. That would settle whether this is a sixth point of contact with
`measurement-metrology.md` or only an apparent one, and it cannot be answered without the text.

### 51. EN 50160, priority insertion item P18 (2026-09-20)

`catalog/sources/en-50160-2022.md`, research depth **`partial`**, text availability **`paywalled`**. A
ninth committee, **CLC/TC 8X**. **The criterion document of the power quality group — and it holds its
criteria very loosely.**

**A document full of numbers that refuses almost every obvious use of them.** The values are what
characteristics "**can be expected to remain**" within, not what anyone must achieve. They are "**not
intended to be used as electromagnetic compatibility (EMC) levels or product emission limits**". Cost-sharing
for complaints is out of scope. What is left is guidance for other committees and a shared description for
two parties. **The hedging is the content**: the document says what a supply is usually like, and its
authors took pains to stop that being read as what a supply must be. `voluntary-guidance` is true and
understates it — **there is no token for a source that states values and expressly disclaims their use as
criteria.**

**A standard that declares itself defeasible by private agreement.** Note 4: "This document **can be
superseded in total or in part by the terms of a contract** between the individual network user and the
network operator." The catalog's `contractual-requirement` token means a contract has **adopted** a source;
there is no way to express that a contract can **displace** one. **Both directions are live here at once** —
it is commonly incorporated into connection agreements, and those agreements may override it. **Adoption and
displacement are the same relation with opposite signs, and the model carries only one.**

**The four roles of a conformity regime are now all held, from three committees in two bodies.** EN 50160
supplies the **values**; IEC 61000-4-30 the **methods** (and EN 50160 names it); IEC 62586-1 the
**instrument**; IEC 62586-2 the **verification**. **No single document in it could be understood from its
own text** — the numbers are meaningless without the methods, the methods produce nothing judgeable without
the numbers, and the instrument's conformity is established in a fourth place. A corpus holding one of the
four holds a fragment, **and the register's rows give no indication of which fragments are which.**

**A third kind of applicability condition: a negative existential over circumstances.** Not a state of
affairs (the model's tokens), not a **history** (P6/P7), but **the absence of any member of an enumerated
set of disturbances** — faults, maintenance, weather, natural disasters, third party interference, acts of
public authorities, industrial action, force majeure, external power shortages. The model asks what is true
of the situation; this asks **what was not happening at the time.**

**And one exclusion does unusual work**: the document does not apply where the *network user's own*
installation fails to comply with its connection requirements. **Compliance by one party is a precondition
of the other party's description applying** — the document's scope is contingent on the reader's own
conduct, which is rare in this catalog.

### 52. IEEE 1459, priority insertion item P19 (2026-09-20)

`catalog/sources/ieee-1459-2025.md`, research depth **`partial`**, text availability
**`partially-public`**. **A third publisher, and the most open free layer in the cluster.** The IEEE record
gives the abstract, the annex list, the committee, **the working group chair by name**, the project
authorisation date, the board approval date and a link to a **free errata**. No IEC or CENELEC record read
in this cluster carried a working group chair or a project authorisation date.

**A correction sheet that specifies its own patch language** — downloaded and **read in full**. "Four
editing instructions are used: **change, delete, insert, and replace**", each with stated semantics, a
strikethrough/underscore markup convention, and a rule for renumbering after insertion. **This is an edit
script over a document with a declared operation vocabulary**, machine-readable in principle in a way that
"the contents of the corrigendum of February 2018 have been included in this copy" is not. The IEC's
consolidated versions absorb corrections and interpretation sheets leaving no trace of which sentences
moved; **this publisher states the operations and makes the diff recoverable.** The catalog has no
representation of a change as a set of typed operations, and this is the first source it holds offering one.

**The patch declares its own impermanence — the honest version of what IEC 60601-1 does silently.** "Editing
instructions, change markings, and this NOTE will not be carried over into future editions because the
changes will be incorporated into the base standard." At P13 the absorption had to be inferred from a
webstore sentence; here the document that will be absorbed announces it. **A corpus needs to know whether a
supplementary document will survive as a distinguishable thing, and only one publisher here tells it.**

**A redistribution licence the base standard does not have, with the reason given.** The sheet "may be
freely reproduced and distributed **in order to maintain the utility and currency of the underlying
Standard**", may not be sold, may not be modified. **The commercial value of the text is retained; the
public interest in nobody working from a known-wrong copy is released.** Fifth arrangement for
communicating change and **the only one with an explicit licence**, beside IATF's free Sanctioned
Interpretations as the second case of giving away the correction and selling the thing corrected.

**An informative annex was formally corrected**, using the same editing instructions as anything else. The
cluster has watched provisions move between normative and informative at P8 and P9; this shows the
distinction governs **force, not care**.

**A fifth layer, and it is the bottom one.** EN 50160 states values, IEC 61000-4-30 methods, IEC 62586-1
instrument requirements, IEC 62586-2 tests — **all four presuppose that the quantities have settled
meanings, and this is where they are settled.** It is also the only layer supplied by a different body, so
the European power quality regime rests at its base on a document from outside the European system.
**Whether those four actually adopt these definitions was not established and is not assumed.**

**The cluster's most interesting unread passage, named as such**: informative **Annex E, "a Trust Metric and
a No-trust Metric"**. Closest thing in the whole electrical cluster to the assurance corpus's own subject —
**and the name alone is not enough to claim a connection.** "Trust" in a measurement standard most plausibly
concerns confidence in a computed quantity given the data, an uncertainty notion rather than warranted
reliance on another party's assertion. **Recorded as a candidate for targeted acquisition, not as a
finding.**

### 53. IEEE 519, priority insertion item P20, completing the power quality cluster (2026-09-20)

`catalog/sources/ieee-519-2022.md`, research depth **`partial`**, text availability
**`partially-public`**.

**A document changed its own class between editions without changing its number.** IEEE Std 519-**2014** is
titled *IEEE **Recommended Practice and Requirements** for Harmonic Control*; IEEE Std 519-**2022** is
*IEEE **Standard** for Harmonic Control*. The working group's registered name still preserves the old
designation. **The normative weight of the whole document moved while its identity, subject and number
stayed put.** The IEEE's classes — standard, recommended practice, guide — are a vocabulary of force a
corpus holding only titles and numbers will not notice changed. **The coarsest grain of a movement the
cluster has now seen at three**: notes→normative and annexes→informative within one edition (P8); a subject
annex→body (P5.6); and here the class of the entire document. `type` is not versioned — **a document whose
class changed is recorded under one type with no trace of the other.**

**The same values are called goals in one sentence and limits that apply in another, by the same publisher
on the same page.** The abstract establishes "waveform distortion **goals** for the system designer", then
says the document "**sets the quality of power that is to be provided**"; the active revision project says
the "**limits** ... **apply** at the user PCC". **The drift is the residue of the class change** — a
recommended practice establishes goals, a standard sets limits, and the abstract carries sentences from both
eras. **A corpus deriving obligation basis from a source's own language gets a different answer depending on
which sentence it reads.** All three were recorded rather than choosing.

**Two criterion documents for the same subject, differing in locus and in direction.** EN 50160 attaches
values to the **supply terminal** and describes only what the network delivers, as an expectation. IEEE 519
attaches values to the **point of common coupling** — an interface between two parties — and applies current
distortion limits to the **user's** side. **The European document is unidirectional; this one is
bidirectional.** The locus of a criterion encodes **who is answerable**, and a corpus recording only the
values would represent the two as variants of one thing.

**An exclusion with a carve-out**, a form not seen before here: radio-frequency interference is out of
scope, "however, guidance is offered for wired telephone systems". P5.1 excludes functional safety and
cybersecurity outright; P18 refuses three uses flatly. **A small thing that makes an exclusion list hard to
model as a set.**

---

## Power quality cluster closed (P14–P20)

**Five layers, seven documents, five committees, three bodies.** Definitions (IEEE 1459) → methods (IEC
61000-4-30) → instrument (IEC 62586-1) → verification (IEC 62586-2) → values (EN 50160, IEEE 519), with the
flickermeter (IEC 61000-4-15) as the operational definition of one measurand. **No document in it can be
understood from its own text.** The European regime rests at its definitional base on an IEEE document, and
**whether the European documents actually adopt those definitions was not established.**

**Where the acceptance criterion lives is an independent editorial choice** — now traced across the whole
cluster in five variants: in the procedure standard (P7), in an instrument standard's annex as a
*recommendation* (P5.6), tabulated by the equipment's design edition (P12), refused outright (P15), and in a
separate criterion document that hedges (P18) or shifts register (P20).

### 54. IEC/HD 60364-7-712, priority insertion item P21 (2026-09-20)

`catalog/sources/iec-60364-7-712.md`, research depth **`partial`**, text availability **`paywalled`**.
Opens the photovoltaic cluster.

**Four named interfaces have now appeared, each the place where an obligation changes hands, and no two
documents call it the same thing.** The **connecting point** (P4.2, installation stops / vehicle begins);
the **supply terminal** (P18, where the network's description of itself applies); the **point of common
coupling** (P20, interface between sources and loads, where harmonic limits bite); and the **point of
connection** here, where the PV installation meets the rest. **The same kind of object — a boundary in a
physical system used to divide responsibility — under four names.** The catalog has no way to record that
four sources each define an interface, still less that a reader must know which one a requirement attaches
to. **The most repeated structure the cluster has found, and the one its model comes closest to holding and
does not.**

**A regional adoption published *before* the international edition it corresponds to, then left behind by
two of them.** HD 60364-7-712:**2016** predates IEC 60364-7-712:**2017** by a year and the current **2025**
third edition by nine. The parallel-vote mechanism seen at P4.2 explains the first year — CENELEC adopts a
final draft — but **nothing explains the nine**, and the distributor's record carries **no relations panel at
all**, so even what the 2016 document adopts is unestablished. **The weakest European identification
anywhere in this cluster, and the entry says so rather than inferring.**

**A dated reference does not only freeze — it propagates.** IEC 60364-6:**2016** and IEC 60364-7-712:**2025**
*both* name IEC 60364-5-52:**2009**, which has carried an amendment since 2024. A document drafted in 2025
**inherited** a dated reference from the practice of its series rather than choosing it afresh. P3's finding
was that "current" depends on the path; this adds that **the path can be old even when the document is
new.**

**A special-installations part is where a series records that the world has changed.** A generating
installation breaks the assumption that current flows one way and that isolation is possible; the third
edition's additions — PV power generation plants, direct battery connection, DC bus circuits, DCUs — are a
technology outgrowing its special-case treatment. **Revised twice in eight years internationally while its
European counterpart has not been touched in ten.**

### 55. IEC 62446-1, priority insertion item P22 (2026-09-20)

`catalog/sources/iec-62446-1.md`, research depth **`partial`**, text availability **`paywalled`**. A tenth
committee, **TC 82**.

**The first source in the electrical cluster whose primary obligation is to hand evidence to a named party
— and so the closest thing here to the assurance traditions' own subject.** Its scope "defines the
information and documentation **required to be handed over to a customer**" after installation, and
describes the commissioning tests and inspection criteria that produce it. **The shapes rhyme without being
the same**: the audit tradition's report is an *opinion* supported by evidence the **practitioner** retains;
this document's deliverable is the **evidence itself**, handed over and retained by the **recipient**. The
difference is who ends up holding the record — real, not terminological. **Sixth point of contact with the
packs, and the first touching the audit tradition rather than the metrology one.**

**A standard can be a template, and this one says so** — "as a template to provide effective documentation
to a customer". A document offered as a template does something `type` does not distinguish: it supplies
the **form** in which a statement is made, not only what must be true. Adjacent to P17's detachable test
suite; **a template is the same idea applied to the output rather than the procedure.** Nothing in the
catalog records that a source is meant to be **copied** rather than complied with.

**Second lapsed forecast, and the pattern is now worth naming.** IEC 62446-1 edition 2.0 was forecast for
**2026-07-11**; IEC 60364-6 edition 3.0 for **2026-09-04**. Neither has appeared. **A forecast publication
date is a projection the publisher maintains, not a commitment**, and recording it as a date invites a
reader to treat it as one. **Two lapses out of the handful seen is enough to stop treating the field as
predictive** — its honest use is as evidence that a revision is under way, not of when it will land. Both
entries state the forecast and that it passed.

**Confirmed and being revised on the same day.** The European text is at stage **90.93, standard confirmed,
2026-01-05**, with **prEN IEC 62446-1:2025** in development. **Confirmation and revision answer different
questions** — fit to stand until replaced, versus a replacement being prepared — **and a version model with
one status per version cannot hold both.**

**Chain**: referenced by *both* editions of IEC 60364-7-712 (P21), and by IEC 62446-2 (P23).

### 56. IEC 62446-2, priority insertion item P23 (2026-09-20)

`catalog/sources/iec-62446-2.md`, research depth **`partial`**, text availability **`paywalled`**. Its
publisher category is **Quality Assurance** — unique in this cluster, where everything else is Safety, EMC,
Group Safety or Horizontal standard.

**The strongest link the electrical cluster has to a pack, and it is a shared taxonomy rather than a
citation.** The document divides maintenance into **preventive, corrective and performance related**.
`en-13306-2017` — the European maintenance terminology standard this catalog holds — organises its
vocabulary on that kind of division, and `reliability-maintenance.md` rests on it with IEC 60050-192 and
the RCM sources. **But the qualification matters**: neither names the other, and the classification is old
and general enough that both may have inherited it. **A shared taxonomy is weak evidence of independent
rediscovery precisely because taxonomies travel.** Seventh point of contact with the packs, and the first
touching the reliability tradition by *content* rather than by adjacency.

**A third kind of maintenance that is not about failure at all.** Preventive forestalls failure, corrective
answers it — **performance related maintenance addresses a system that is working and producing less than it
could** (module cleaning, vegetation management). An **economic** rather than a dependability category, and
the reliability tradition held here has no obvious place for it: its taxonomies are organised around
failure, this one around **yield**. **A generating asset makes degradation a commercial fact before it is a
dependability fact.**

**Versioning by delta at the level of front matter.** "This clause of IEC 62446-1:2016 **is applicable, with
the following exception:**" — part 2's dependency list is not stated but **computed from part 1's**. The
cluster has watched dated references *freeze* content (P3) and *propagate* (P21); this is a third behaviour,
where what is inherited is **a list of dependencies**. What the exception is could not be read — the
publisher's panel returned fragments.

**Second instance of a document protecting the person doing the work rather than the person the work is
for.** **Worker safety** is one of three named coverage areas, after P5.11's time-limiting capability for
test persons and bystanders. **Maintenance and testing are the two activities in this cluster where the
worker is exposed by the activity itself**, and both committees put the worker in the scope.

**Confirmation and revision run on independent cycles — now a practice, not an accident.** European text
**confirmed 2026-07-20**, prEN in development, international text unchanged since 2020. Second instance
within one series, after P22.

### 57. IEC 61829, priority insertion item P24 (2026-09-20)

`catalog/sources/iec-61829-2015.md`, research depth **`partial`**, text availability **`paywalled`**.
Second **Quality Assurance** category in the cluster.

**The measurand is counterfactual: what is reported is what the array would have produced under conditions
that did not obtain.** The procedure measures the characteristic **and the weather**, then translates to
standard test conditions. P5.3 measures loop impedance and reports it; P14 measures power quality parameters
and reports them; **here the quantity reported never existed.** `measurement-activity` — quantities are
measured and the values are used — describes the first two and not this. The metrology tradition has the
apparatus (a measurand defined by stated conditions), but **nothing in the catalog records that a source's
output is a computed counterfactual rather than an observation.**

**A revision can shrink a document by delegating its procedures.** The 2015 edition "**removes and replaces
procedures with references to other updated and pertinent standards**". **The exact inverse of the
absorption at P13**, where the 2006 European edition took two collateral standards into itself. **Absorption
and delegation are the same movement in opposite directions** — and with P13 stage code SPLIT that is
three movements a one-to-one supersession model represents none of. Seventh observation pointing at that
gap.

**Three positions on the relation between a measurement standard and the instruments that exist, all in one
cluster.** P15 **prescribes** how the flickermeter is built. P14 **abstracts** from implementation entirely.
This one **follows**: "it accommodates commonly used commercial I-V curve tracers" — the committee chose to
follow the instruments the market sells rather than require them to change.

**A fifth kind of admission: not wrong, but obsolete.** "It addresses many **outdated** procedures." The
cluster has collected four admissions of *error* (P5.4, P5.5, P14, P17); this is an admission about
**currency**, which is what happens to a procedure standard left for twenty years. **`status` distinguishes
current from superseded and cannot say that a current document had gone stale before it was replaced.**

**Chain**: it names **IEC 60891** — item P25, the next and last photovoltaic item — normatively, and the
translation method lives there rather than here.

### 58. IEC 60891, priority insertion item P25, completing the photovoltaic cluster (2026-09-20)

`catalog/sources/iec-60891-2021.md`, research depth **`partial`**, text availability **`paywalled`**.
Third **Quality Assurance** category in the cluster.

**A standard that supplies a procedure for the case where the input to its own procedure is unknown.**
"Introduces **translation procedure 4** applicable to c-Si technologies with **unknown temperature
coefficients**." **This is the same shape as Nowlan and Heap's *default answer*** — "in a binary decision
process, the answer to be chosen in case of uncertainty" — recorded in this wave at tradition 3. A body that
must produce a number, facing missing information, **supplies a route rather than refusing**.

**The mechanisms are not the same and the entry says so.** Nowlan and Heap's default is a *conservative
choice* whose consequences are then instrumented by age exploration; procedure 4 is an *alternative
computation* presumably carrying more uncertainty. But the shape — **an explicit provision for deciding
under a named ignorance, rather than a silence** — is shared. **The first time in this cluster an electrical
standard and an assurance tradition have met on something other than measurement.** Eighth point of contact
and the most interesting; recorded for the convergence review, nothing acted on.

**A third distinct basis for choosing among alternatives inside one standard.** Class A / Class S selected
by **purpose** (P14); allowable-value tables selected by the equipment's **design edition** (P12); and here
correction procedures selected by **application** — guidance the committee took two editions to write. **A
standard offering alternatives without a selection rule has delegated a decision it did not mark as one**,
and two conforming applications could then differ without either being wrong. **The catalog records that a
source applies and cannot record that it applies in more than one way.**

**Both texts corrected within a month of each other** — IEC COR1 2024-10-17, EN AC 2024-11 — as at P14 two
years later. **Two instances: a practice, not a coincidence.**

---

## Photovoltaic cluster closed (P21–P25)

**A four-deep stack, each layer naming the next**: handover documentation (P22) → on-site measurement (P24)
→ correction to reference conditions (P25) → the measurement requirements themselves (IEC 60904-1, **not
held**). Plus the installation part (P21) and the maintenance part (P23) alongside. **The same layering the
power quality and installation clusters showed, now a fourth instance** — and in every case **the layer
boundaries fall where a different committee's competence begins, not where a reader's question ends.** A
reader asking "is this array performing?" crosses all four.

### 59. IEC 61851-1, priority insertion item P26 (2026-09-20)

`catalog/sources/iec-61851-1.md`, research depth **`partial`**, text availability **`paywalled`**. An
eleventh committee on the European side, **CLC/TC 69X**. **P26 required a selection**, as P4 did: the
publisher's catalogue returns this part plus IEC TS 61851-3-1 to 3-7 (light electric vehicles) and IEC
61851-21-1/-21-2 (EMC). **Part 1 is the one whose subject is conductive charging in general**, and the one
the rest of the family and two later items of this acquisition reference. The others are recorded and not
selected.

**Requirements migrated in both directions across one edition boundary, for different reasons.** Content came
**in** from **IEC 61851-22 "as work on IEC 61851-22 has ceased"** — a rescue. Content went **out**: "any
requirements that concern EMC have been removed from the text and are **expected** to be part of the future
version of 61851-21-2" — a tidying. **A corpus recording only that the text changed size conflates them.**
With absorption at P13, delegation at P24 and the SPLIT stage code, **that is four movements a one-to-one
supersession model expresses none of.** Eighth observation pointing at the gap.

**Requirements removed to a document that did not yet exist — and the word is "expected".** Between this
edition and that future version there was a period in which those requirements were in **neither** document,
and "expected" is the committee acknowledging it cannot bind another committee's timetable. **A corpus
modelling a requirement as always being somewhere has no state for this.** Whether IEC 61851-21-2:2018 in
fact took them up **was not established**.

**A change list that maps old clauses to new ones does a redline's work, free.** The third edition reordered
the document and the abstract traces clause by clause where content went — **it lets a reader translate a
citation**, not merely learn that something changed. The renumbering hazard of P4.2 (across an adoption) and
P5.6 (across editions) **here comes with its own remedy.**

**The first of the cluster's four named interfaces to be evidenced from both sides.** P4.2 governs the
installation up to the **connecting point** and hands the supply equipment to IEC 61851; this governs the
supply equipment and the connection to the vehicle. **The path from distribution board to vehicle inlet is
continuous; the documents are not**, and nothing in the catalog records that two sources abut.

**Third corrigendum pair a month apart** (IEC 2023-11-29, EN 2023-12), after P14 and P25.

**Live**: edition 4.0 at stage PRVC, **forecast 2026-10-16** — less than a month away.

### 60. IEC 62752, priority insertion item P27 (2026-09-20)

`catalog/sources/iec-62752-2024.md`, research depth **`partial`**, text availability **`paywalled`**. A
twelfth committee, **TC 23/SC 23E**. **323 pages** for a device described in one sentence.

**A requirement added because the world supplied a hazard the previous edition had not anticipated.** The
second edition makes mandatory "a control device that detects the **temperature of the current carrying
parts in the household plug**", with its own new test subclause. **The clearest instance in the cluster of a
standard responding to a failure mode of the *arrangement* rather than of the *product*** — the device
works, the socket works, and charging a car through a domestic plug for hours is what neither was designed
for. **The reliability tradition has the vocabulary**: Nowlan and Heap's failure as an unsatisfactory
condition relative to a user and a context, not a property of the item. **First time in this cluster a
standard has visibly changed because of a context-dependent failure.** The parallel is in the shape of the
reasoning, not in shared text.

**A standard's scope can be fixed entirely by a classification another committee owns.** This document is
about **mode 2**, defined in clause 6 of IEC 61851-1 — a different technical committee's standard, itself
weeks from a fourth edition. **The boundary of this document moves whenever that clause moves.** A corpus
recording a scope as a property of a document will not see that this one is held hostage to another;
`related_sources` records the dependency without saying it is **constitutive** rather than supporting.

**P26's open question partly answered from an unexpected direction.** IEC 61851-1 removed its EMC
requirements, "expected to be part of the future version of 61851-21-2"; **this standard harmonises its EMC
requirements "with new edition of IEC 61543 and IEC 61851-21-2"**. That is **evidence of the destination, not
of the delivery.** Methodologically worth keeping: in a corpus assembled from catalogue records, **questions
left open by one entry are sometimes closed by an unrelated later one**, and the provenance discipline is
what lets us say exactly how far the closure goes.

**Second instance of the assurance-cost ratio, and this one is invisible from outside.** 323 pages for a
one-sentence function, as 617 pages of tests served 95 pages of methods at P17. **Stating what a thing must
do is cheap; establishing that a particular specimen does it is not.** Here requirement and tests are in the
**same** document, so the ratio is internal — **a corpus recording page counts per document can see the
first case and not the second.**

**Mutual reference evidenced from both sides** with IEC 61851-1, and the P4.2 observation that IEC 62752 was
*not* among IEC 60364-7-722's normative references is **now explained**: the connection runs through IEC
61851-1, which part 7-722 does reference.

### 61. IEC 62955, priority insertion item P28, completing the EV charging cluster (2026-09-20)

`catalog/sources/iec-62955-2018.md`, research depth **`partial`**, text availability **`paywalled`**.
**315 pages**, and again mostly tests.

**A scope constituted jointly by two documents, and this catalog holds both.** Mode 3 is defined "according
to **IEC 61851-1 and IEC 60364-7-722**" — an equipment standard and an installation standard, from two
committees, named together as the source of the classification the scope turns on. **The class of thing
regulated here is defined by the intersection of two other standards' vocabularies**, so the scope moves if
either moves — and **both have revisions in progress.** `related_sources` is a flat list and **cannot
distinguish a reference that supports a requirement from one that constitutes the scope**, still less that
two act jointly. Ninth observation on the untyped-relations gap and the most specific.

**The monitor-against-protector distinction, third instance — and here both live in one standard.** P5.6
governs test equipment for residual current **devices** (which disconnect); P5.9 for residual current
**monitors** (which signal) — two standards, initialisms differing by one character. Here **RDC-MD** and
**RDC-PD** are two variants of one product in one document, again one character apart. **Committees keep
encoding this distinction in near-identical initialisms**, and **the catalog cannot record that two things a
source covers differ in what they do with a finding.** For an assurance corpus that is not incidental: it is
the difference between a monitor and a controller, **and between a report and an intervention.**

**A standard created because an existing safeguard is blind to a new kind of fault.** Residual **direct**
current is what an AC residual current device cannot see, and electric vehicles produce it. **Not a new
hazard — electric shock is the oldest in the cluster — but a new failure mode of an old protective
measure.** P27's arrangement failed; **here the safeguard itself is what the world outgrew.**

**Eight years with no amendment and no corrigendum**, in a cluster where almost everything has both.
Recorded as an observation about the corpus, not the document: the entries with the most supplementary
documents are the oldest and most widely used. **Stability in a version history is at least as much a fact
about how many people read a document as about how well it was written** — and a catalog reporting version
counts without that caveat invites the opposite inference.

**Honest gap**: no European record was obtained. Three address patterns returned 404; the designation EN
62955:2018 rests on a national adoption's title (BS EN 62955:2018). **Everything else about the European
adoption is unknown**, and the entry says so.

---

## EV charging cluster closed (P26–P28)

**Four documents, three committees, one continuous path**: installation up to the connecting point (P4.2) →
supply equipment and the connection to the vehicle (P26) → the in-cable protective device for mode 2 (P27) →
the residual DC detecting device for mode 3 (P28). **The mode classification is shared between all four and
defined jointly in two of them.** The path is continuous; **the documents are not**, and nothing in the
catalog records that sources abut.

### 62. IEC 60204-1, priority insertion item P29 (2026-09-20)

`catalog/sources/iec-60204-1.md`, research depth **`partial`**, text availability **`paywalled`**. **563
pages**, CHF 790. A thirteenth committee, **TC 44**. **The most pointed-at document in the cluster that the
acquisition placed late** — four held entries reference it.

**A fifth named interface, and the cluster can now say what the object is.** The **connecting point**
(P4.2), the **supply terminal** (P18), the **point of common coupling** (P20), the **point of connection**
(P21), and here **"the point of connection of the supply to the electrical equipment of the machine"**.
**They are not synonyms** — they sit at different places in different systems — **but they are five
instances of one relation: a boundary of responsibility inside a continuous physical path**, each named
locally by the document that needs it. **The catalog can record that a source applies to an activity and
cannot record that a source's coverage *ends* somewhere, still less that another's begins there.** The most
repeated structure in the cluster and the clearest candidate for something the model is missing.

**A correction to an impression this wave left earlier: special national conditions are an IEC device too.**
P4.1 recorded them in Annex ZA of a harmonization document, added by a European corrigendum — the natural
inference being that they are a European mechanism for accommodating members. **They are not.** This
international standard lists "general updating to current **special national conditions**" among its own
technical changes. **An international standard has the same problem — members whose law or practice differs
— and the same solution.** The catalog's picture of where national variation lives was formed from one
European instance and was too narrow. Recorded as a correction to the earlier entry's *implication*, not to
any statement in it.

**A subject that can be an aggregate, defined by behaviour rather than boundaries.** "A group of machines
working together in a co-ordinated manner" is one subject. **The same shape ISA 600 reaches for** when it
treats a group as a subject whose components are determined for a purpose. **Two traditions with nothing in
common both needing a rule for when several things count as one, and both making it about function rather
than about boundaries given in advance.** Tenth point of contact with the packs.

**A fourth arrangement for where verification lives.** EN 50678 and EN 50699 exclude machinery and say *this
standard applies* — not that some other document covers the testing. Welding and medical each get a
dedicated in-service testing document; **machinery is sent back to its own design standard, which carries
its own verification rather than delegating it.**

**European text an edition behind and modified**: EN 60204-1:2018 "Adopted from IEC 60204-1:2016
**MODIFIED**", with A1:2025 endorsing the IEC's AMD1:2021.

### 63. IEC 62305-3, priority insertion item P30 — the last item (2026-09-20)

`catalog/sources/iec-62305-3.md`, research depth **`partial`**, text availability **`paywalled`**. A
fourteenth committee, **CLC/TC 81X**. **P30 required a selection**, as P4 and P26 did: four parts, all 2024
— general principles, risk management, physical damage and life hazard, electrical and electronic systems.
**Part 3 is the one whose stated application includes design, installation, inspection and maintenance**;
part 4 would be the second selection and is recorded, not taken.

**A fifth arrangement for where verification lives, and the most compact.** Installation series: a separate
part. Welding and medical: separate in-service documents. Power quality: a separate test standard.
Machinery: inside the design standard. **Here: design, installation, inspection and maintenance are four
items in one scope sentence.** Like the placement of the acceptance criterion at P18, **this is an editorial
choice made differently by every committee** — and **five arrangements in one cluster is enough to say it is
not a convention.** A corpus expecting verification requirements in a predictable place relative to what they
verify will be wrong most of the time.

**A collision resolved by the committee that owns both senses.** "A new definition of **'electrically
insulated LPS'** has been introduced **to distinguish it from** an LPS both electrically and physically
isolated from the structure." That is the work `collisions.md` does — performed inside a standard by a body
with the authority to pick a winner, which `collisions.md` deliberately lacks. **Nothing was added to that
page**: no definition was read, and a resolved distinction is not what it is for. Recorded as evidence that
the phenomenon occurs **inside** a tradition too, where it can be settled.

**Fourth member of the position-and-weight family.** Main text simplified, **Annex A deleted**, detail moved
to **Annex D**, which gained green roofs and tall-facade protrusions. After notes→normative and
annexes→informative (P8), annex→body (P5.6), and annex-letter reuse (P14): **simplification by relegation.**
In every case the words may be unchanged and their standing is not.

**The one change list in the cluster that records who asked.** "Annex C is revised to address comments from
**IEC subcommittee 31J**." Every other change list states what changed without saying why or at whose
instance. **The single case where the why is given makes the absence elsewhere visible.**

**A caution that applies backwards to several chains recorded in this wave.** `iec-61557-4` records IEC
62305-3:**2010** among its dependants; **the 2024 edition's normative reference list as read does not include
IEC 61557-4.** A referenced-by panel is a **union over editions** unless it says otherwise, so **a
relationship recorded from one direction may already have lapsed**, and only reading the citing document's
current list catches it. Recorded with the caveat that the list may have been truncated.

---

## The priority insertion is exhausted: P1–P30 complete

**Thirty requested items, thirty-seven entries** (three items required a documented selection among family
members; one procedural document was acquired mid-stream because two entries could not be written honestly
without it). Catalog **107 → 150 entries**; register **329 → 372 rows**. `npm run catalog` green after
every single item.

**Fourteen committees across three standards bodies.** IEC TC 64, 85, 34/SC 34D, 108, 26, 62/SC 62A, 77/SC
77A, 82, 69, 23/SC 23E, 44, 81; CENELEC's mirrors plus CLC/TC 210, 8X; and IEEE PE/PSIM and PE/T&D.

**Not one normative requirement was read.** Every item is paywalled except three: the CENELEC referencing
rule (read in full), two national preview samples carrying the whole European layer of an HD, and the IEEE
1459 errata (read in full). **Every entry says so in its own Source fact**, and the derived count "67 whose
normative text we could not read" is now the catalog's largest honest gap.

### What the cluster established that the catalog cannot represent

**One finding dominates, reached nine separate times from nine directions**: relations between documents are
**typed and dated** — endorses, adopts-identically, adopts-modified, supersedes, absorbs, delegates-to,
splits-into, constitutes-the-scope-of, draws-numbers-from, transfers-a-class-to — and `related_sources` is a
flat, undated, untyped list. **Annex ZA publishes exactly that table and the catalog cannot hold it.**

**Second**: five documents name **five different interfaces** — connecting point, supply terminal, point of
common coupling, point of connection, point of connection of the supply to a machine — each a **boundary of
responsibility inside a continuous physical path**. The catalog can say a source applies to an activity and
**cannot say where its coverage ends, or that another's begins there.**

**Third**: **where the acceptance criterion lives, and where verification lives, are independent editorial
choices** — five arrangements each, in one cluster. A corpus assuming either has a canonical home is wrong
about half the time.

### Points of contact with the packs — ten, none of them citations

GUM equations adopted by IEC 61557-1 (**influence, not convergence**); a verdict permitted in place of a
value (P5.4); uncertainty indexed by consequence (P5.12); reproducibility as a stated design goal (P14); a
perceptual measurand that the VIM's apparatus may not fit (P15); handover of evidence to a named party
(P22); a maintenance taxonomy shared with EN 13306 (**but taxonomies travel** — weak evidence); a **default
answer under named ignorance** echoing Nowlan and Heap (P25, **the most interesting**); an aggregate subject
defined by function, as ISA 600 does (P29); and interpretation sheets against an unchanged text, as IATF
16949 publishes (P8/P13, **two bodies, two treatments — the closest thing to genuine convergence**).

**Nothing in `src/` or in any pack was changed on the strength of any of them.** That is the wave's
standing instruction and it held for all thirty items.

## Backlog resumed, tradition 3

The priority insertion is exhausted and the pre-existing backlog resumes exactly where it stood, at
**ISO 13381-1**. The user also asked that rows marked `not researched: interrupted` be worked; **those
rows are largely the backlog itself**, and the overlap is recorded per item as each is converted.
**Sixty-three interrupted rows remain**, concentrated in Records (16), Statistics and scientific evidence
(9), Decision analysis (8), Systems engineering (7) and Data protection (7) — the last three of those and
Records are traditions 4, 5 and 7 of the order; **Statistics and Decision analysis are not in the order at
all** and will need their own place when the named traditions are done.

### 64. ISO 13381-1:2025 (2026-09-20)

`catalog/sources/iso-13381-1-2025.md`, research depth **`partial`**, text availability
**`partially-public`**. **The first entry in a long while written from real normative text.** ISO's Online
Browsing Platform serves the informative sections free, and for this document that is the Foreword,
Introduction, Scope, Normative references **and the whole of clause 3, Terms and definitions** — nine
definitions, read in full. Clauses 4 onward, which carry the requirements, were not read.

**A standard that argues from the nature of its subject to the kind of normativity it may have.** "There can
be no exactitude in the process. Instead, prognosis requires **statistical or testimonial** approaches to be
adopted. Standardization in machine health prognosis **therefore** embodies guidelines, approaches, and
concepts rather than strict procedures or standard methodologies." **The most explicit statement in the
catalog of a body reasoning about what form a standard on its subject can take** — and the argument has the
shape the assurance traditions use about audit judgement. The catalog has met the conclusion many times;
**this is the first source that argues for it.**

**And the third edition undercuts the argument in its own title.** 2015: *machines — Prognostics — General
guidelines*. 2025: *machine **systems** — Prognostics — General guidelines **and requirements***. The
introduction's argument for guidelines-not-procedures survives unchanged. **Same drift as IEEE 519** at P20,
where a Recommended Practice became a Standard and the abstract kept speaking of goals. **Two traditions,
two documents, a guidance document acquiring requirements while its own text still explains why it is
guidance.** `type` is not versioned and would record neither.

**A pack row that a source contradicts — the first this wave has found.** `reliability-maintenance.md` reads
**"prognosis / remaining useful life (RUL)"** as one row. The standard defines them **separately and
differently**: prognosis is "estimation of time to failure **and risk** for one or more incipient failure
modes"; RUL is "remaining time before system health falls below a **defined failure threshold**"; and ETTF,
a third, is the time to where the machine **will fail**. **The threshold is not the failure.** Recorded for
the pack's owner; **nothing in the pack was changed.**

**"Statistical or testimonial approaches" puts testimony into a machine standard** — a surprising contact
with tradition 8 (legal evidence, entirely unresearched) and with the reconnaissance machinery's own
`TESTIMONY` marker. Whether the standard treats the two differently after clause 3 is **the question worth
buying the document to answer.**

**Direct evidence for a pack position the pack argued without it.** "Predictive horizon: threshold for the
prediction of time to failure **as desired by the user**." The pack sides with the user over the designer on
the threshold question and records the disagreement with secondary sources; **this definition is the
standard's own words, in an edition the pack has not read.**

**A collision the catalog is now in a position to record.** Confidence level is "a figure of merit ... that
the **diagnosis and/or** prognosis is correct", representing the cumulative effect of error sources, and may
be arrived at "**by a weighted assessment system**". The metrology tradition held here treats uncertainty as
a property of a measurement result propagated through a computation. **A weighted assessment of whether a
prediction will turn out right is a different object under the same word, and both sides are now held.**

**Method note.** The entry was first written with `packs: []` while the register row records
`reliability-maintenance.md` as citing it — **exactly the inconsistency this wave caught at step zero on
`iso-31000-2018`**. The validator's derived "cited by no pack" count is what exposed it. Fixed before the
item was marked complete.

### 65. ISO 13372:2012 (2026-09-20)

`catalog/sources/iso-13372-2012.md`, research depth **`full`**, text availability **`public`**. **The
first entry in this wave marked full and public.** ISO's browsing platform serves the Foreword,
Introduction, Scope, **all ten term clauses** and the bibliography of a fifteen-page vocabulary — and for a
vocabulary standard **the terms are the document**. Confirmed current: reviewed and confirmed in 2023, stage
90.93.

**A citing standard altered a definition it attributed to this one.** ISO 13381-1:2025 clause 3.5 gives
FMECA as "FMEA with a **criticality** classification process based on the severity of the faults" under
`[SOURCE: ISO 13372:2012, 8.3]`. **Clause 8.3 reads "FMEA with a classification process"** — criticality
appears only in its note about thresholds. **Both documents read in full from the same platform on the same
day**, so this is not an artefact of edition or carrier. The other three attributions (prognosis 10.2,
prognostics 1.15, root cause 8.9) match word for word. **The most concrete demonstration the catalog has of
why a `[SOURCE: ...]` attribution is not a substitute for reading the source**: the citing document silently
folded a note into the definition, and a reader of it has no reason to look further.

**A fourth witness on the `failure` collision, and it was added to the page.** ISO/TC 108/SC 5 joins the
event side, with a note in the same words ISO 14224 uses. **Three independent committees now back the event
reading against one founding text for the condition reading** — which strengthens the collision rather than
settling it, since the pack adopts Nowlan and Heap deliberately and for a stated reason.

**And the same entry supplies the other side's evidence.** Note 3 to 1.7: "A complete failure of the main
capability of a machine is a catastrophic failure **(as defined by the end user)**." **The event definition
and the user-relative one are closer than three witnesses suggested**: this vocabulary makes failure an event
by definition and hands the severity of the worst case to the end user in a parenthesis. Nowlan and Heap put
the user in the definition; ISO 13372 puts the user in a note. **A difference of placement and reach, not of
whether the user matters.**

**A position the pack's own disagreement section does not have.** Its section I canvasses predictive versus
condition-based maintenance across four sources. **ISO 13372 goes further than any of them: `DEPRECATED:
predictive maintenance`** as a name for condition-based maintenance. An active position, not a silence.

**A fourth data point on terminological drift, and it falls on EN 13306's side.** ISO 13372 defines RCM in
one sentence; **SAE JA1011 exists because the term could not be fixed by definition** and uses a
seven-question compliance test instead. A vocabulary committee stipulating, in a field where another body had
already decided stipulation was not enough.

**A collision recorded but deliberately not added to the page.** "Risk assessment: process of **balancing
risk with cost, schedule and other management considerations**", extended by note to determining a course of
action and tracking it — against the risk tradition, where assessment is identification, analysis and
evaluation and **deciding is a separate step that follows**. Not added, because the collisions page requires
the term to be treated in the Terminology of **each** entry cited, and the risk-side definition was not read
this session.

**A subject-object split a condition monitoring vocabulary found necessary.** `sign` is "characteristic
parameter of **a signal**"; `symptom` is "**perception**, made by means of human observations and
measurements". The same line this repository draws between `SOURCE FACT` and `SEMANTIC READING` — and in
both cases the marking is structural rather than a matter of wording.

### 66. ISO 55000:2024 (2026-09-20)

`catalog/sources/iso-55000-2024.md`, research depth **`full`**, text availability **`public`**. Foreword,
Introduction, Scope, **clause 3 in all three groups** and the bibliography, from ISO's browsing platform.
**No normative references at all** — clause 2 reads "There are no normative references in this document."

**An action defined as producing knowledge rather than changing the world, and it has a name.** "3.3.21
**predictive action**: action that predicts future behaviour of a parameter required to support
decision-making. **Note 2 to entry: Predictive actions do not alter the state of assets.**" A category the
harmonised management-system vocabulary lacks, beside corrective and preventive action. **The electrical
cluster met this distinction three times without a name** — a monitor that signals against a device that
disconnects (P5.9, P28); a prognosis that informs a decision against the decision (ISO 13381-1). **ISO 55000
supplies the name.** For an assurance corpus it is the difference between **a report and an intervention.**

**End of life defined by the extinction of obligations, not by condition.** "End-of-life is when the asset
can no longer cause any **residual obligations**", and the example life cycle ends with "**extinguishment of
liabilities**". The reliability tradition ends an item's life at a physical condition. **The same object has
two end points that need not coincide** — a decommissioned asset with a residual environmental liability is
dead to the maintenance engineer and alive to the asset manager. **The sharpest instance yet of the finding
that a lifecycle is relative to the question asked**, and the reason `reliability-maintenance.md` keeps this
tradition in section I.

**A nonconformity that can be a physical failure — added to the collisions page.** 3.3.18 gives the
harmonised wording and then a note lets the term reach the machine: "**or any failure of an asset to meet or
perform to specification**". A finding that a pump is off-spec is **a nonconformity here and a failure in
ISO 13372's vocabulary**, carrying an audit finding in one and a maintenance event in the other.

**The counterpoint to the previous item, exact.** ISO 55000 3.2.4 carries `[SOURCE: ISO 9000:2015, 3.3.3,
**modified** — "strategies" added to Note 1 to entry. Note 2 to entry shortened and renumbered as Note 4 to
entry. Notes 2, 3 and 5 to entry added.]` **The convention has a notation for declaring a modification,
clause by clause.** ISO 13381-1 altered a word in a definition it attributed to ISO 13372 and said nothing.
**The silence is therefore a defect, not an absence of machinery** — and two documents read within an hour
show the same publisher's convention used well and used badly.

**A standard that flags a homonym inside itself.** "In this definition a 'value' refers to a **numerical
value**, which is different than value in the context of stakeholder's value or asset management value."
That is what `collisions.md` does, performed by a committee on its **own** vocabulary — and unlike
IEC 62305-3, which introduced a definition to *resolve* a neighbouring ambiguity, **ISO 55000 does not
resolve it, it declares it**: both senses stay and the reader is warned. **The nearest thing this wave has
found to a source adopting this repository's own method.**

**Balancing as the unstated core operation — two witnesses.** Asset management "normally involves a
**balancing** of costs, risks, opportunities and performance benefits"; ISO 13372's risk assessment is
"process of **balancing** risk with cost, schedule and other management considerations". **Two ISO
committees reach for the same word for the central act, and neither says who balances or against what
weights.** The risk tradition both documents touch keeps assessment and decision apart precisely to avoid
that.

---

## Tradition 3 closed: reliability and RCM

**Seven sources**: SAE JA1011, SAE JA1012, Nowlan and Heap 1978, EN 13306:2017, ISO 13381-1:2025, ISO
13372:2012, ISO 55000:2024. The last three were the `interrupted` rows and all three are now converted.

**Three of the seven were read in substance, and all three in this session.** ISO's browsing platform serves
whole terms clauses free, and for two vocabulary standards **that is the document**. After a cluster of
thirty entries in which no requirement could be read, the contrast is worth recording as an acquisition
fact: **ISO is the most open of the five publishers this wave has dealt with, and its openness is
structural** — terms and definitions are informative by ISO's own rule, so any ISO standard's vocabulary is
public.

> **Correction, 2026-09-20 (item 73).** The last clause is too strong and is now falsified. The same
> browsing platform served all twenty-four terms of ISO/IEC 29100:2024 and **cut ISO 23081-1:2017's terms
> clause in the middle, after 3.10.** So "terms and definitions are informative, therefore public" is a
> rule this wave inferred and **not one the publisher applies uniformly**. What is public is whatever the
> platform is configured to serve for a given document on a given day. The first two sentences stand; the
> generalisation does not, and `text_availability: partially-public` has to be read as "this is what was
> served on the date the entry names".

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **No.** The failure-as-event reading now has three committees behind it (IEC
60050-192, ISO 14224, ISO 13372) but they are not independent: ISO 13372's bibliography cites IEC 60050-191
and its note repeats ISO 14224's words. **Shared ancestry, not convergence.**

*Only look equivalent?* **Yes, in three places.** `critical` means impact on organizational objectives in
ISO 55000 and contribution to a process in ISO 13372. `risk assessment` includes the decision in ISO 13372
and excludes it in the risk tradition. `nonconformity` covers asset failure in ISO 55000 and management
system deviation in the quality tradition.

*A missing distinction revealed?* **Yes, one, and it is the tradition's real contribution to this wave**:
the distinction between an action that changes the world and an action that only produces knowledge.
Recorded three times in the electrical cluster without a name; named here as **predictive action**.

*Representational, vocabulary-only, or domain-specific?* **The end-of-life divergence is representational**
— two traditions genuinely end a lifecycle at different points, and a corpus must hold both. The rest is
vocabulary.

*Challenges an invariant or a pack assumption?* **One pack row is contradicted, not merely unsupported**:
`reliability-maintenance.md` merges "prognosis / remaining useful life" where ISO 13381-1 defines prognosis,
RUL and ETTF as three different quantities. Recorded for the pack's owner.

*Enough to change or introduce a pack?* **No.** One contradicted row and one named distinction do not
justify a new pack, and the named distinction is a candidate for the core's vocabulary rather than for a
pack. **Nothing in `src/` or in any pack was changed.**

## Backlog resumed, tradition 4: data protection

**The order** is the register's own: the 1973 HEW code, the OECD guidelines, Convention 108+ (held), the two
Working Party opinions (held), the EDPB guidelines (held), the NIST Privacy Framework, ISO/IEC 29100, then
the three literature rows Cate 2006, Solove 2013 and Wachter and Mittelstadt 2019. **Five of the eleven
sources this pack rests on were already held**, so the tradition is being finished rather than opened, and
every remaining row is marked `interrupted`.

### 67. ISO/IEC 29100:2024 (2026-09-20)

`catalog/sources/iso-iec-29100-2024.md`, research depth **`partial`**, text availability **`public`**.
Second edition, 2024-02, 22 pages, ISO/IEC JTC 1/SC 27, stage 60.60, a minor revision; the 2011 edition and
its Amd 1:2018 both withdrawn. **No normative references** — the second document in two items of which that
is true, after ISO 55000:2024.

**A standard that is free and is still not readable in full, at the same publisher on the same day.** The
store prices ISO/IEC 29100:2024 at **CHF 0**. The browsing platform served the Foreword, Introduction,
Scope, clause 2 and **the whole of clause 3, all twenty-four terms**, then displayed its notice that only
informative sections are public. **Clauses 4 and 5 were not read, and clause 5 carries the eleven privacy
principles this document is chiefly cited for.** So "freely available" and "publicly browsable" are two
different policies sharing a word: the first a price on a document, the second a rule about which parts of
any document may be displayed. **The wave has now met the reverse case as well** — ISO 13372:2012 costs
CHF 100 and its whole substance is browsable, because for a vocabulary standard the terms are the document.
A corpus that infers `text_availability` from a price will be wrong in both directions.

**A breach defined as non-compliance rather than as an event.** "3.11 privacy breach: situation where PII is
processed **in violation of one or more relevant privacy safeguarding requirements**." No attacker, no loss,
no disclosure is required — only processing that should not have happened. The European legal tradition uses
*personal data breach* for something much closer to a security event. **The same word names a failure of
authority in one tradition and a failure of confidentiality in another.** Recorded in the entry and
**deliberately not added to `collisions.md`**: the page requires the term to be treated in the Terminology
of each entry cited, and the competing definition was not read this session.

**Risk redefined by substituting a value for objectives, with the working shown.** "3.17 privacy risk:
effect of uncertainty on **privacy**", under a note saying risk is "effect of uncertainty on objectives" in
ISO Guide 73 and ISO 31000. The risk tradition's risk is relative to whoever holds the objectives, which in
an organization is the organization; **privacy is not the organization's objective but the principal's
interest**. The form of the definition is preserved and **the thing at risk is moved outside the
organization**. A documented case of a committee borrowing the risk frame and changing whose stake it bears
on.

**Two ISO committees took opposite positions on whether assessment includes deciding, in the same week of
this wave.** Here the privacy impact assessment is "identifying, analysing, evaluating, consulting,
communicating and **planning** the treatment" — the risk tradition's order, treatment planned and not
decided. ISO 13372:2012 defines risk assessment as "balancing risk with cost, schedule and other management
considerations" and extends it to determining a course of action. **The committee that cites ISO 31000 kept
them apart; the committee that does not merged them.**

**A principle defined as a shared value.** "3.16 privacy principle: **shared value** governing the privacy
protection of PII." Consistent with a framework that states no obligation — and it means a principle can be
shared without being complied with, **which is the gap the pack's own literature is about**. Cate on the
failure of fair information practice principles and Solove on privacy self-management are two of the
remaining interrupted rows of this very tradition.

**A pack claim checked against read text, and corrected in its framing.** The pack records its fetches of
this source as having **failed in-session**, says the actor vocabulary was taken "from search summaries and
prior familiarity", and lists "data subject (Convention 108, the EU tradition), PII principal (ISO/IEC
29100), individual (NIST, US usage)" as three traditions' terms. The four roles are as the pack has them.
But **entry 3.9 carries `PII principal` and `data subject` as two designations of one concept**, so the
pack's chosen term is a selection *within* this standard, not a departure from it. A correction to the
framing, not to the decision. **The pack's other unchecked claim — that "secondary use" became "secondary
purpose" between the 2011 and 2024 editions — could not be tested**, because it would live in the clauses
the platform does not serve.

**What a later pass should obtain, and what it costs.** Clause 5. The eleven principles. **Nothing.**

### 68. NIST Privacy Framework Version 1.0 (2026-09-20)

`catalog/sources/nist-privacy-framework-1-0.md`, research depth **`full`**, text availability
**`public`**. **The whole publication read**, from the Executive Summary through Appendix E. Version 1.0,
16 January 2020, free. **Edition verified before acquisition**: Version 1.1 exists only as NIST CSWP 40
initial public draft, comments closed 2025-06-13, still not final as at 2026-09-20 — so Version 1.0 is the
current published text and no different document was substituted.

**A summarising layer fabricated the document, and the entry says so.** The first read was a
fetch-and-summarise call. It returned the title as dated August 2023, the series as an SP 1800 number, and
the five Functions as Govern-P, Map-P, Protect-P, Detect-P, Respond-P. **None of that is in the document**;
the Functions are Identify-P, Govern-P, Control-P, Communicate-P, Protect-P, and the names returned were
Cybersecurity Framework 2.0's with a suffix bolted on. It was caught only because the same call had saved
the PDF, which was then extracted and read. **Recorded in the entry's Provenance as a method note.** The
wave's standing rule against substituting summaries for normative text has now been broken by a tool rather
than by a decision, and the defence that worked was having the primary text in hand.

**The wave's dominant structural finding, now inside a single document.** The Core marks every element it
takes from the Cybersecurity Framework with one of two glyphs — *aligns but adapted* or *identical to* —
and publishes a full crosswalk separately. **NIST types its borrowings at Subcategory granularity.** Annex
ZA types them at document level; a `[SOURCE: ...]` tag types them at definition level. **Three publishing
traditions have independently invented a notation for the type of a relation, and `related_sources` is
still a flat, undated, untyped list.** The contrast with ISO 13381-1, which altered a definition it
attributed to ISO 13372 and marked nothing, is exact: NIST would have had a symbol for that.

**The privacy breach collision, both sides read, now on the collisions page.** NIST, from OMB M-17-12: "the
loss of control, compromise, unauthorized disclosure, unauthorized acquisition, or any similar occurrence"
of unauthorised access, or authorised access for an unauthorised purpose. ISO/IEC 29100 3.11: processing in
violation of a privacy safeguarding requirement, no attacker required. **Item 67 recorded this and
deliberately did not add it**, because the page requires the term in the Terminology of each entry cited
and only one side had been read. **One item later both sides are read and the bullet is written.** The
discipline working, not a delay. A new `## privacy breach` section; GDPR is named in it and given no
sense, because its definition was not read.

**Three definitions of privacy risk, and only NIST says whose problem it is.** ISO 31000: effect of
uncertainty on objectives. ISO/IEC 29100: effect of uncertainty on privacy. NIST: "the likelihood that
**individuals** will experience problems resulting from data processing, and the impact should they occur."
ISO 29100 removed the organization from the definition without putting anyone in its place; **NIST names
the bearer and then makes the organization's own exposure a second, downstream risk** — problem, individual
impact, organizational impact. That ordering is the framework's substance.

**Third witness that assessment excludes deciding.** Privacy risk assessment is a "**sub-process** for
identifying and evaluating"; privacy risk management is "identifying, assessing, and **responding**".
**Three to one now, and the outlier is ISO 13372, the one that does not cite the risk tradition** — which
supports the wave's earlier caution that agreement among these documents usually shows shared ancestry
rather than convergence.

**A second source in three items telling the reader that a looseness is deliberate.** "Outcomes may include
terms like 'communicated' or 'disclosed' without stating to whom ... **The ambiguity is intentional** to
allow for a wide range of organizations ... to determine what is appropriate or required in a given
context." Beside ISO 55000 flagging a homonym inside its own vocabulary and declining to resolve it.
**The catalog's method treats unstated scope as a gap; two publishers have now said it is a design
decision with a purpose.** The distinction worth carrying is between an ambiguity a document knows about
and one it does not.

**Three postures on roles, in three documents of this one tradition.** GDPR assigns obligations by role.
ISO/IEC 29100 defines four roles and assigns nothing. NIST depicts eight, calls them notional, **assigns no
Core element to any of them**, and says roles "may be legally codified" elsewhere. The catalog's
`applicability` tokens quietly take the first position by offering `controller` and `processor` as
conditions a reader can check. **NIST's refusal is the case that shows the token doing more work than it
admits.**

**And a free route to the previous item's unread clauses, found in this item's footnotes.** NIST cites
ISO/IEC 29100:2011 with a `standards.iso.org/ittf/PubliclyAvailableStandards` address — ISO's own archive,
which serves complete texts and not the browsing platform's informative extract. **The gap recorded one
item ago was clause 5, the eleven privacy principles, unreadable although the standard costs nothing.**
Method, recorded in both entries: **a missing text should be looked for in the footnotes of the documents
that cite it before it is called unobtainable.** Acting on it is the next unit of work, and it belongs to
the ISO/IEC 29100 entry, not to a new source.

### 68b. ISO/IEC 29100, gap not closed, reason changed (2026-09-20)

**Not a new item.** A revision to a held entry, worked before starting the next source because the lead
came out of the previous item and would have gone stale.

**The route was tried and it is dead.** NIST's footnote 13 cites ISO/IEC 29100:2011 at a
`standards.iso.org/ittf/PubliclyAvailableStandards` address. It answers with the site's index page, not the
archive. **That page states that the deliverables previously available there are now available at no charge
on the ISO and IEC webstores.** ISO retired its publicly-available-standards site and moved the free
deliverables into the store.

**So the gap stays open and its reason changes.** What stands between this catalog and clause 5 of ISO/IEC
29100 — the eleven privacy principles — is no longer a price and no longer a display rule. **It is a
licence acceptance in a store account, which is the repository owner's act to perform and not an agent's.**
Both entries now say so, dated.

**A dated Correction was inserted into the NIST entry rather than editing the paragraph away**, as was done
for IEC 61557-2 when this wave falsified its own claim about European adoption dates. The paragraph's
method was right — the footnote was worth following, and following it established something true. Its
conclusion was wrong within the hour. **A citation records the route that existed when the citing document
was written**; NIST's is from January 2020, and it has aged the way the withdrawn IEC `preview/info_*.pdf`
addresses this wave met earlier have aged. **A dead free-access address in a live document is not an error
in that document, it is the ordinary decay of a reference** — which is one more argument for relations
between documents being dated, the finding this wave keeps arriving at from new directions.

**No counts changed**: 155 entries, 217 gaps, 59 interrupted. `npm run catalog` green, `npm test` 414
passed over 38 files.

### 69. OECD Privacy Guidelines, OECD/LEGAL/0188 (2026-09-20)

`catalog/sources/oecd-privacy-guidelines-2013.md`, research depth **`full`**, text availability
**`public`**. The whole instrument read from the publisher's compendium: preamble, Part One's definitions
and scope, the eight principles, Part Three on accountability, Parts Four to Six, and the taxonomy of
instrument types printed at the back. **Free and explicitly redistributable** — "may be reproduced and
distributed free of charge ... as long as it is not altered", which is the most permissive licence this
wave has met. Adopted 1980, revised 2013; the 2021 report concluded no revision is needed; **next Council
reporting is scheduled for 2026** and is recorded as a standing-status risk.

**A publisher that prints its own `obligation_basis` in the back of every instrument.** Five categories,
with Decisions "legally binding" and Recommendations "not legally binding", representing "a political
commitment" and an expectation that Adherents "will do their best to implement them". **That is the field
this catalog infers for every entry, supplied by the issuing body for its whole corpus.** It is also a
basis the catalog's vocabulary does not have: a political commitment with a best-efforts expectation is
neither `voluntary-guidance`, which implies a free choice to adopt, nor `mandatory-by-law`. The entry
records the nearest token and quotes the real wording rather than letting the token stand for it. **Second
time in this tradition that a source's own account of its force is finer than the field carrying it.**

**Four positions on what a role is, and this completes the set.** GDPR: whoever in fact determines purposes
and means — a conclusion from conduct. ISO/IEC 29100: the stakeholder that determines them — defined,
unassigned. NIST: notional, no Core element assigned to any role. OECD: **a party who, according to
national law, is competent to decide** — a role **conferred by law**, not occupied by conduct. Not four
variants of a definition but four answers to a prior question: *is a role a fact, a conclusion, a notion,
or a conferral?* **The catalog's `controller` condition token asks a reader to check themselves against a
role. On the OECD's definition that check cannot be made without knowing which national law applies** —
which is where the token's apparent simplicity misleads.

**The ancestor of the compatibility test, carrying a duty its descendants dropped.** Paragraph 9: use
limited to the specified purposes "or such others **as are not incompatible** with those purposes **and as
are specified on each occasion of change of purpose**." The not-incompatible test travelled into Directive
95/46/EC, WP 203 and GDPR Article 6(4), all held here. **The duty to specify afresh at every change of
purpose travelled less well.** The pack's row renders this as compatible further processing against
incompatible reuse; the founding text also asks for a specification on the occasion, which is a timing and
records duty, not a compatibility judgement. **Recorded for the pack's owner; no pack changed.**

**A named non-interface, after thirty items spent looking for interfaces.** The electrical cluster found
five documents naming five different points where responsibility changes hands, and concluded the model
cannot say where a source's coverage ends. Paragraph 16 makes the opposite move a rule: "A data controller
remains accountable for personal data under its control **without regard to the location of the data**."
**A document declaring that a boundary which looks like an interface is not one** — and it had to, because
the instrument is about flows across exactly that boundary. A corpus that can record where responsibility
transfers should be able to record where a source denies that it transfers; this one can do neither.

**Three self-descriptions of what a principle is, in three consecutive items.** ISO/IEC 29100, a "shared
value". NIST, an outcome that is not a checklist and may be partially achieved. OECD, "minimum standards"
that are "complementary and should be read as a whole". **A shared value can be held and not met; an
outcome can be partially achieved; a minimum standard is met or it is not** — and the OECD's non-severability
instruction means its eight cannot be met eight times separately. The catalog harvests assurance questions
one at a time into a generated file. **The OECD is the first source in this catalog to disclaim that
reading of itself in its own words.**

**A management system in six lines, and an assurance verb the catalog does not have.** Part Three's privacy
management programme is tailored to structure, scale, volume and sensitivity; based on privacy risk
assessment; integrated into governance with internal oversight; covers inquiries and incidents; updated by
ongoing monitoring and periodic assessment. Its distinctive addition is the duty to be **prepared to
demonstrate** it on request. **Not a record requirement and not an audit requirement but a readiness one** —
the catalog's assurance sections ask what evidence exists; this asks whether it could be produced on
demand.

**A third noun phrase for the breach, added to the collisions page as a neighbour rather than a third
sense.** OECD says "significant security breach affecting personal data", with notice to the individual
gated separately on likely adverse effect. Against NIST's privacy breach (an unauthorised occurrence) and
ISO/IEC 29100's (processing in violation of requirements). **Three instruments, three noun phrases, and
only the two that share a phrase actually disagree** — which is the more useful thing to record than a
third sense would have been.

**And a second witness for a correction made one item earlier.** The pack attributes "data subject" to
Convention 108 and the EU tradition. ISO/IEC 29100 carries it as an admitted designation; **the OECD, which
is neither, uses it inside its own definition of personal data.** Two independent witnesses now say the
pack's three-traditions framing of that term is too narrow, while its choice of the term stands.

**Method held.** After item 68's fabricated summary, this item was worked from extracted text only, and the
entry's Provenance says so.

### 70. Records, Computers and the Rights of Citizens, 1973 (2026-09-20)

`catalog/sources/hew-1973-fair-information-practice.md`, research depth **`full`**, text availability
**`public`**. DHEW Publication No. (OS)73-94, July 1973. **Read from the United States Department of
Justice scan** — a government reproduction of a government report, chosen over an advocacy organisation's
HTML and a university course PDF as the least mediated copy. It is optically recognised and its recognition
errors are recorded as a known gap: **not a text to cite at clause level**, and every quotation was taken
from a passage read in context rather than from a keyword hit.

**The tradition kept the five principles and dropped the theory that produced them.** The report derives
them from **mutuality**: records mediate a relationship in which both parties have an interest, so neither
may decide unilaterally what a record contains or how it is used, and the individual's due is a right to
**participate in the decision**. People dealing with record-keeping organizations "must expect to **share
rather than monopolize control**". **No descendant in this catalog is built on a claim that the record is
jointly the subject's.** A tradition of rights can say what an individual may demand; this theory can also
say what an individual may **not** demand, and that sentence is one none of its descendants could have
written.

**A founding text that states what its own principle cannot settle.** "This formulation does not provide
the basis for determining **a priori which data should or may be recorded and used, or why, and when**."
The pack's standpoint rows rest on Cate and on Solove, both arguing that the fair information practice
apparatus cannot bear the weight put on it. **Its authors said so in 1973.** The next two items of this
tradition are those two criticisms, and they will now arrive with their target already held and the
concession already quoted.

**A term whose adjective carries no meaning.** "Fair information practice" was to be defined as **adherence
to specified safeguard requirements**, and violation of any of them named an "unfair information practice"
with civil and criminal penalties. The same construction as `nonconformity` in the quality tradition — a
word for not matching a stated requirement, its content borrowed entirely from the requirement — but **at
the centre of the concept rather than at its edge**, which is why the later argument about whether the
principles are *enough* could not be conducted in the tradition's own vocabulary.

**The audience of a transparency duty moved, and the catalog holds both ends.** Here: public notice of
every system annually, in nine specified items, and notice of a new or enlarged system "long enough in
advance ... to assure individuals who may be affected ... a **reasonable opportunity to comment**". By 2013
the OECD's descendant of it is a readiness to **demonstrate to an enforcement authority**. **Published to
the affected public in advance, against produced for a supervisor on request.** The same move shows in the
whistleblower clause, which protects reporting to "appropriate authorities, **the press**, or any member of
the public" and does **not** tier the channels the way later instruments do.

**The founder examined and refused both routes its tradition then took.** "A general right of privacy is
not a reliable approach to achieving effective protection" — Europe built one. Licensing or regulating
automated personal data systems would be "extremely complicated, costly, and might uselessly impede
desirable applications" — the OECD requires its Adherents to maintain privacy enforcement authorities.
**The catalog usually holds a founding text for continuity; here the finding is discontinuity**, and the
refusals were argued positions occupying several pages, not oversights.

**An accountability more specific than anything downstream.** One person immediately responsible per
system, whose "title, name, and address" is the ninth item of the published notice. Against the OECD's
programme integrated into a governance structure, ISO 29100's controller which may be an organization, and
the European tradition's data protection officer as a function with tasks. **A named individual published
beside the system's description is an assurance artefact this catalog does not otherwise hold.**

**And a fourth thing 1973 already had**: no onward transfer without "determining that the conditions of the
transfer provide **substantial assurance**" that the security requirements and access limits will be
observed — a determination, not a stipulation.

**Third witness on one pack correction.** The pack attributes "data subject" to Convention 108 and the EU
tradition; ISO/IEC 29100, the OECD Guidelines and now this 1973 report all use it. The pack's **choice** of
the term stands; its account of where the term comes from does not. **No pack was changed.**

### 71a. Cate 2006: identified, not held, and a new gap reason (2026-09-20)

**No entry was written.** The source is *The Failure of Fair Information Practice Principles*, a chapter in
*Consumer Protection in the Age of the "Information Economy"*, ed. Winn, Routledge 2006, pages 343 to 375,
SSRN 1156972. **Identity confirmed; text not obtained.**

**Four routes, all refused.** The publisher sells the chapter. The copy hosted by the author's affiliated
law firm answers 403 to every client tried, including a real browser. The preprint server sits behind a
bot check, **and bypassing bot detection is not something this work does** — the same line that declined
document-sharing copies of sold standards earlier in this wave. The two metadata services that would name
an open-access location rate-limited. **A summary was available and was not used**, because the standing
rule of this wave is that summaries are not substituted for text.

**The register gained a fifth gap reason: `not researched: not obtainable`.** Until today a gap was either
unvisited, judged marginal, a retrieval route, or not a document. **None of those describes a source that
was gone after and could not be had.** Marking it interrupted would have claimed the work was never
started; marking it low value would have said something false about the source. The research brief asks
for four states — source inspected, secondary description inspected, source identified but not held,
source unavailable — and **the register could express neither of the middle two.** Now it expresses the
third. The table's note says when and why, in the register itself.

**One consequence worth stating plainly.** The pack rests a standpoint and a negative-space bullet on this
chapter, and the catalog now holds its target (the 1973 report) and not the criticism. **That asymmetry is
recorded rather than papered over**, and it is the honest reading of the corpus as it stands: the tradition
is represented by its founders and by its instruments, and not yet by its critics.

### 71. Solove, Privacy Self-Management and the Consent Dilemma (2026-09-20)

`catalog/sources/solove-2013-privacy-self-management.md`, research depth **`full`**, text availability
**`public`**. 126 Harv. L. Rev. 1880 (2013), 24 pages, read in full with footnotes **from the journal's own
free PDF, on the first attempt** — worth recording immediately after Cate 2006, which could not be had at
all. A fact about publishers, not about the two authors.

**The critic's restatement of the founding text has already lost the founding theory.** Solove renders the
1973 principles as five items about transparency, notice, consent, correction and holder responsibilities,
and calls the tradition's origin *privacy self-management*. The report those pages come from derives its
principles from **mutuality**, and says it would be "inconsistent with this essential characteristic of
mutuality to assign the individual record subject a **unilateral role**". **Privacy self-management is
exactly the unilateral role the founding text refused to assign.** What the article demolishes is not what
the report proposed but what implementation made of it. **The clearest case this wave has produced of why a
lineage is worth holding at both ends**: the leading critic's summary of the founder is accurate about the
descendants and wrong about the ancestor, and only holding both texts shows it.

**And the central charge is the founder's own stated limitation, returned as a verdict.** Solove: "Nearly
all instantiations of the FIPPs fail to specify **what data may be collected or how it may be used**."
HEW 1973: "This formulation does not provide the basis for determining **a priori which data should or may
be recorded and used, or why, and when**." The same proposition forty years apart — once as a design limit
**disclosed by its author**, once as a failure **discovered by a critic**. What changed in between is that
the limit stopped being disclosed: the OECD, ISO and NIST instruments all carry the apparatus and none
repeats the caveat. **A field recording what each source says about its own limits would have made this
visible without archaeology**; `Known gaps` is that field for our claims and not for the sources'.

**The scale argument is about corpora and it applies to this one.** "Even if every entity provided people
with an easy and clear way to manage their privacy, there are simply too many entities"; the beleaguered
student whose professors each assign a reasonable evening's reading; $781 billion to read one year of
privacy policies. **The structure is general: an obligation reasonable per source becomes unmeetable across
sources, and no improvement in per-source clarity fixes it.** This catalog is an instance — 158 entries
against 372 rows, each defensible alone — and it answers the problem the one way Solove does not consider,
by generating routers and condition indexes so the reader is not asked to assess relevance one source at a
time. **First time in seventy-one items that a source's argument has borne on the machinery reading it.**

**Three positions on whether an institution should review new uses, all three held.** Solove: "Perhaps an
agency should review proposals for new uses as they arise." OECD: Adherents shall establish and maintain
privacy enforcement authorities. HEW 1973: examined licensing or regulating such systems and **rejected**
it as "extremely complicated, costly, and might uselessly impede desirable applications". **The critic's
proposal is nearer the founder's rejected option than the founder's chosen one.**

**A disclosure requirement whose real work is done on the discloser.** "Perhaps the greatest practical
impact of privacy self-management is **not in informing individuals** ... but **in informing the
companies**. The process of creating privacy notices forces internal changes within a company." **That is
what an assurance question does**: asking an organisation to describe what it does is itself the
intervention, and the answer's audience is often incidental to its effect. The 1973 report required a
public notice listing "all classes of users and the organizational relationships among them" — something
most organisations would have had to discover in order to write. **Forty years later the discovery is
named as the requirement's principal benefit, by a critic explaining why its stated purpose failed.**

**Consent added to the collisions page's watched list, not given a section.** Four sources treat it four
ways and only one is a definition: ISO/IEC 29100 a state (freely given, specific, informed); OECD one of
two gates on unspecified use, the other the authority of law; **NIST a means of transferring or sharing
risk onto the person who consents**; Solove a binary the law imposes on something that is not one. A
permission, a gate and a risk transfer do different work. **Watched rather than collided, because the NIST
reading is an aside in a risk-response list and the page requires two entries whose Terminology both treat
the term.**

**And an agreement rarer than a collision.** Solove: identifiability "is not static: the identifiability of
data depends upon context", and aggregation can make unidentifiable data identified. ISO/IEC 29100:
identifiability turns on all means reasonably usable by the holder "**or by any other party**", and
anonymization must be irreversible even "in collaboration with any other party". **A standards body and a
legal scholar saying the same thing against the instruments both traditions produced.**

### 72. Wachter and Mittelstadt, A Right to Reasonable Inferences (2026-09-20)

`catalog/sources/wachter-mittelstadt-2019-reasonable-inferences.md`, research depth **`partial`**, text
availability **`public`**. 2019 Colum. Bus. L. Rev. 494, from the **authors' institutional repository** at
Oxford. Abstract, contents, Part III and the whole Conclusion and Recommendations read; **Parts IV to VII
were not** — the two Court judgments, the article-by-article reading of the Regulation, the intellectual
property analysis — and those carry the evidence for the diagnosis. **The conclusion restates the
diagnosis, and a restatement by the same authors is still their summary of the argument rather than the
argument.** Hence `partial`.

**Mutuality, rediscovered forty-six years later by another route.** The proposed ex-post right "aims to
establish a **dialogue** between data controllers and subjects in which the former share details and
justifications ... **open to comments and interrogation** by the latter", and the authors say plainly it is
not a right to compel a different answer. The 1973 report's mutuality gives the individual "a right to
**participate in deciding** what the content of the record will be" and refuses a unilateral role to either
party. **The same shape: a right to be heard about an assessment, not a right to control it.** And the
citation lists do not touch — searching the full extracted text finds no 1973 report, no OECD Guidelines,
and not the phrase *fair information practice*. **This is the convergence the wave is told to look for**:
one structure reached twice from unshared premises, once from a theory of record-keeping relationships and
once from a diagnosis of what analytics does that rights over input data cannot reach. **It is not grounds
for a new abstraction** — two witnesses either side of a tradition that lost the idea in between is exactly
the thin case the brief warns against. It is grounds for saying the idea is recoverable.

**The strongest statement in this catalog that a category fixed at collection cannot carry protection.**
"The categories of personal, sensitive, anonymous and non-personal data reflect characteristics of data
**when it is collected** ... The damage that can be done by data does not depend on any of these
categories, but rather on **how it is used**." **The catalog's own front matter is full of such
categories** — `topics`, `type`, `jurisdiction`, the `applicability` verdicts — all assigned when an entry
is written, from what a source is, and all read later by someone asking what it is for. The generated
router is the nearest thing this repository has to grading by use.

**Identifiability as an incentive rather than a threshold, completing a set of three.** ISO/IEC 29100
defines anonymization as irreversible even in collaboration with any other party — a technical test. Solove
says identifiability is contextual and aggregation can undo it — an unstable fact. **This article says the
threshold is also a door marked exit**: de-identification "could create an incentive to de-identify data in
order to avoid compliance with individual rights, which has happened in the past." **The catalog has no
field for what a requirement makes people do.**

**Personal data that need not be true.** The account relied on makes an opinion, a prediction or an
assessment personal data about its subject, which "does not need to be 'true or proven'". **That puts this
half of the catalog at right angles to the measurement and reliability half**, where a datum's value is the
thing at issue and accuracy is the governing property. Here a false assessment is fully protected **because**
it is about someone. The same word carries a truth-apt reading in one half of the corpus and a relational
reading in the other, and nothing marks the difference.

**And a barrier named that the catalog cannot record.** A quarter of the article is about copyright and
trade secrets standing between a subject and a justification — **a duty that fails not because it is
unclear but because another body of law holds the evidence.** The catalog holds those other bodies of law
and `related_sources` would list them side by side without saying which one wins.

---

## Tradition 4 closed: data protection

**Twenty rows in the register's data-protection section.** Eight were converted in this wave — ISO/IEC
29100, the NIST Privacy Framework, the OECD Guidelines, the 1973 HEW report, Solove 2013, Wachter and
Mittelstadt 2019, and, before it, the ISO/IEC 29100 revision — against six already held by the first wave
(Convention 108+, WP 203, WP 216, EDPB 07/2020, the GDPR, Directive 95/46, and the two horizontal
instruments beside them). **One row could not be had: Cate 2006.** The rest were judged low value or
secondary carriers by the first wave and were left as they were.

**The acquisition profile is the exact inverse of the electrical cluster's.** There, thirty items and no
normative text read. Here, **five of the six sources newly researched were free and five were read in
substance**, four of them in full. ISO, IEC, NIST, the OECD, the U.S. Department of Justice and the Harvard
Law Review all served their texts at no charge and without an account. **The one refusal in the tradition
came from a law firm's web server and a preprint site's bot check**, for a chapter a commercial publisher
sells — which says the obstacle is not subject matter or publisher type but the individual arrangement of
each document.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, and for the first time in this wave it is a real one.** Mutuality, in
1973 and in 2019, with disjoint citation lists. A weaker second case: identifiability as contextual and
unstable, reached by an ISO committee and by a legal scholar who do not cite each other.

*Only look equivalent?* **Yes, in three places, and all three are recorded.** `privacy breach` — an
unauthorised occurrence (NIST), processing in violation of a requirement (ISO/IEC 29100), a significant
security breach (OECD, which does not use the phrase). **On the collisions page.** `consent` — a defined
state (ISO), a gate beside the authority of law (OECD), a means of sharing risk with the individual (NIST),
a binary the law imposes on something that is not one (Solove). **On the watched list, not collided,
because the NIST reading is an aside and not a definition.** `controller` — whoever in fact determines
purposes and means (GDPR), the stakeholder that determines them (ISO), notional and unassigned (NIST),
**competent under national law** (OECD). Four answers to a prior question: is a role a fact, a conclusion,
a notion, or a conferral?

*A missing distinction revealed?* **Yes, one, and it is the tradition's contribution to this wave**:
protection graded by **use and impact** rather than by the category assigned at collection. Named by
Wachter and Mittelstadt, foreshadowed by Solove's aggregation argument, and **already true of this
repository's own front matter**, which assigns categories at writing time and is read at use time.

*Representational, vocabulary-only, or domain-specific?* **The `controller` divergence is
representational** — four theories of what a role is, and a corpus must hold all four to be honest about
any of them. **The use-against-collection point is representational and not confined to privacy.** The
breach divergence is vocabulary.

*Challenges an invariant or a pack assumption?* **Three pack corrections, none acted on.** The pack
attributes *data subject* to Convention 108 and the EU tradition; ISO/IEC 29100, the OECD and the 1973
report all use it — **three independent witnesses, and the pack's choice of the term still stands.** The
OECD's purpose clause carries a second limb the pack's compatibility row does not: a further purpose must
be **specified on each occasion of change of purpose**. And Wachter and Mittelstadt's remedy is a
justification duty and a channel, **not** a right to a corrected assessment, so a row reading it as asking
for accuracy would overstate it.

*Enough to change or introduce a pack?* **No.** Three corrections to one pack's framing, none to its
decisions, and one named distinction that belongs to the core's vocabulary rather than to a pack.
**Nothing in `src/` or in any pack was changed.**

## Backlog resumed, tradition 5: records and archives

**The register's records section holds forty-one rows and sixteen marked interrupted, but only six of the
sixteen belong to this tradition**: ISO 23081-1, Duranti on diplomatics, Duranti on the archival bond, the
Society of American Archivists dictionary, Mason and Seng on electronic evidence, and MoReq2010 with ISO
16175. **The other ten belong to `legal-evidence-adjudication.md`, which is tradition 8**, and are left
where they are. The section's shared heading had hidden that split until the rows were counted.

### 73. ISO 23081-1:2017 (2026-09-20)

`catalog/sources/iso-23081-1-2017.md`, research depth **`partial`**, text availability
**`partially-public`**. Second edition, 2017-10, 21 pages, ISO/TC 46/SC 11, CHF 135, stage 90.93, reviewed
and confirmed 2023. **Exactly one normative reference: ISO 15489-1:2016**, which this catalog holds.

**A method claim this wave made two traditions ago is now falsified, and the correction is dated in
place.** Tradition 3's review concluded that ISO's openness is structural because terms and definitions are
informative by ISO's own rule, "so any ISO standard's vocabulary is public". **The same platform served
ISO/IEC 29100's twenty-four terms whole and cut this standard's terms clause after 3.10.** The
generalisation is withdrawn; the observation that ISO is the most open publisher this wave has met stands.
**What is public is whatever the platform is configured to serve for a given document**, which is why this
entry names the day and the stopping point, and why `partially-public` now has to be read as a statement
about a reading rather than about a document.

**A standard named for a term it does not define.** 3.9 gives *metadata for records* under
`[SOURCE: ISO 15489-1:2016, 3.12]`, and ISO 15489-1 names the ISO 23081 parts among the standards that
build on it. **Not circularity but a division of ownership**: 15489 owns the vocabulary of records, 23081
owns the principles of their metadata, and the family avoids two definitions of one term by pointing. The
catalog's `related_sources` would record the two as related and say nothing about which owns which term —
**the electrical cluster's finding in its mildest and clearest form: a standard whose central term is on
loan, and which says so in a bracket.** Seven of the ten definitions served carry attributions and three
are marked modified.

**A software application can be an agent, settled in a note in 2017.** "Technological tools such as
software applications can be considered agents **if they routinely perform records processes**." The AI Act
builds an apparatus of providers and deployers precisely to keep responsibility with persons. **ISO 23081-1
lets the tool into the role and conditions it on routine performance rather than on autonomy or
capability** — a different cut, and an older one.

**Fixity spans two failures the rest of the catalog keeps apart**: "protected against unauthorised
**alteration or disposition**". Changing a record and destroying it are one injury to a series' evidential
value in the archival tradition, and integrity against availability in the security tradition this catalog
also holds. Recorded in the entry and **not put on the collisions page**: *fixity* has one sense so far and
nothing to collide with.

**And a source taking a position this repository takes implicitly.** 3.10 makes a metadata schema a plan
establishing rules for "the semantics, the syntax and the **optionality (obligation level)** of values" —
**obligation level belongs in the schema**, not in a policy about the schema. Which is where this
repository has put it, in front matter validated by a tool, without ever having argued for it.

### 74. ISO 16175-1:2020, and a row split (2026-09-20)

`catalog/sources/iso-16175-1-2020.md`, research depth **`partial`**, text availability
**`partially-public`**. Second edition, 2020-07, 37 pages, CHF 181, ISO/TC 46/SC 11, **stage 90.60, close
of review** — recorded as a status worth re-checking. Contents, Foreword with its change list, the whole
Introduction including the audience table, clauses 1 to 3 and the bibliography read; **clauses 4 to 7, the
requirements themselves, were not.**

**A source that ships its own applicability table.** Clause 0.3 names six roles — solution architect,
records professional, IT procurement decision-maker, applications developer, business analyst, applications
tester, business owner — and states for each the purpose it comes to the document for. **That is the
`applicability` field, written by the committee, for its own document.** Better than the catalog's version
in one way: the roles come with purposes, not as bare tokens. Worse in another: it states no conditions and
no negative verdict, so a reader who is none of the six learns nothing. **First source in 161 entries met
that ships a reader model.**

**A borrowed definition outliving the document it was borrowed from, inside one family.** ISO 23081-1:2017,
**reviewed and confirmed current in 2023**, attributes four of its ten readable definitions to ISO
16175-2:2011 and ISO 16175-3:2010. ISO 16175's second edition cancelled and replaced the first in 2020 and
merged the parts, and **the current part 1 defines no terms at all** — clause 3 is one sentence adopting
ISO 30300. So following ISO 23081-1's own brackets to their stated sources lands on superseded text, and a
confirmation review three years after the replacement did not catch it. **The dated-relations finding with
a casualty rather than a diagnosis**: `[SOURCE: ...]` records what was borrowed and from where, and carries
no date and no liveness. `related_sources` is worse, being neither typed nor dated, and the two entries now
sit beside each other as the clearest demonstration of what that costs.

**And the register's own claim about this source was wrong.** The row read "MoReq2010 and ISO 16175,
**rendition and component vocabulary**". The current edition has no vocabulary. **The row is split**: ISO
16175-1 is now its own researched row naming the edition it is about, and MoReq2010 is its own interrupted
row. **Total rows 372 → 373; one gap filled and one created; the gap count did not fall.** The same shape
as the first wave's six ISA standards carried as one row, and the register's coverage section now records
both instances.

**A committee removing a distinction, with a reason — rarer than making one.** "The distinction between
dedicated records management applications and business applications has been **dispensed with**", because
the standard's own assumption is now that "**almost all business applications**" need to create, store and
manage records. **The catalog records distinctions a source insists on and has nowhere to record one a
source has retired**, although a retirement dates the moment a way of carving the world stopped working.

**Two committees in one family putting obligation level inside the artefact.** ISO 23081-1's 3.10 makes a
metadata schema establish "the semantics, the syntax and the **optionality (obligation level)**" of values;
ISO 16175-1's clause 6.2 is "**Obligation levels** and extensibility of requirements". **The catalog's
`obligation_basis` says a whole document is voluntary guidance; neither of these standards would accept
that as a sufficient answer about any one of its requirements.**

**Third source in this wave to state a policy about its own language.** "[T]he use of records jargon
eliminated where possible ... in acknowledgement of the primary audience for the standard being IT
professionals." Beside NIST declaring certain outcomes **intentionally ambiguous**, and ISO 55000 flagging
a homonym inside its own vocabulary. **Three directions: remove the specialist words, leave a scope open on
purpose, warn that a word has two senses here.** A corpus about vocabularies should be able to record that
a source has a language policy; this one records it in prose.

### 75. MoReq2010 Volume 1, version 1.1 (2026-09-20)

`catalog/sources/moreq2010-v1-1.md`, research depth **`partial`**, text availability **`public`**. DLM
Forum Foundation, 2011, free and **reproducible non-commercially with acknowledgement**. Over 520 pages;
full text downloaded and extracted. **Read in substance**: the contents and figure list entire, clause 1
Fundamentals, and clauses 6.2.8 to 6.2.10 on atomicity, duplication, components and the principles of
managing component content. **Not read**: all eleven services' requirements, the fifteen non-functional
aspects, the glossary at page 195, the information model at page 241, and the plug-in modules from page 463.

**The register said this source carries a rendition vocabulary. The word does not occur in it.** Checked
across the whole extracted text: five hits for "render", all about web pages, HTML, list ordering and
rendering something unalterable or untestable. **None is the records term.** And ISO 16175-1:2020, the
other half of the row split at item 74, defines no terms at all. **The pack had flagged exactly this
exposure** — "Not fetched; prior familiarity only. Influenced: the rendition row" — and this is what the
flag was for. The term's likely home is the withdrawn ISO 16175 parts or the Society of American Archivists
dictionary, separate rows, neither held. **Two consecutive items have shown a jointly-cited row hiding
which source supplies what, and in both the reading that exposed it was the first anyone had done.**

**A specification that forbids citation by its own clause numbers.** Requirement numbers "are for document
lookup purposes only, are **relative to a specific minor version** ... Records systems ... should always use
the **universally unique identifiers** provided by the information model." **The wave's dominant finding,
answered rather than exhibited.** Thirty electrical entries established that document relations are typed
and dated while `related_sources` is neither; ISO 23081-1 was caught attributing definitions to editions
its own committee had replaced; **here is a 2011 specification that saw the problem and gave every
requirement an identity independent of where it sits in the text.** The catalog cites everything by clause
number because that is what its sources offer. **MoReq2010 is the one source in 162 that offers something
better.**

**A source that publishes a rule about which copies of itself are authentic — in a specification about
authentic records.** "The latest updated version of this document is only available online
(moreq2010.eu or dlmforum.eu). The DLM Forum Foundation does not update, support or endorse the ...
specification on any other websites." It performs its own subject, distinguishing the authoritative
instance exactly as its record service distinguishes an original from a copy that "loses part of its event
history and does not have parity with the original". **And it has dated badly**: both addresses are from
2011 and the copy read came from the Foundation's current third address. **A rule about authenticity that
names locations rather than properties cannot survive the locations moving** — the same failure mode as a
`[SOURCE: ...]` naming a replaced edition. Recorded in the entry's Provenance rather than glossed over.

**Destructibility as a requirement, in a corpus whose other traditions ask how to keep things.** A record
cannot be destroyed unless its components' content is deleted from the content stores first or
simultaneously, extending in secure environments to shredding, incineration and overwriting media. **A
records system that cannot destroy is non-compliant.** ISO 16175-1 names **over-retention** as a risk beside
unlawful loss; the data protection tradition just closed arrives at the same place through erasure and
storage limitation. **Three traditions, one conclusion: the ability to destroy is a property of a well-made
system**, and the catalog's `records-retention` token is named for only half of it.

**Completeness forbids external dependencies, and the catalog does not satisfy it.** "[T]aken together, the
content referred to by the components of a record make up the entire record and there is no dependency on
any other resource." An entry's `related_sources`, its collisions bullets and its cross-entry links are
external dependencies **on purpose**. The two artefacts look alike — metadata about something else,
carrying provenance — and are built to incompatible rules, because **a record must stand alone as evidence
and a catalog entry must point.**

**Copy, duplicate, rendition: three things on two axes.** A copy loses part of the event history and lacks
parity; a duplicate yields **two originals** sharing a history to that moment; the pack's rendition is the
same record in a different form, inheriting identity, with no archival bond. **Copy and duplicate are cut
on event history, rendition on form.** A vocabulary holding all three has to say which axis it is cutting.

**Second source in two items to publish its own audience by purpose.** Businesses, experts, industry,
users — with procurement, audit, certification by accredited test centres, and use "as a reference
glossary". **The records tradition routinely writes the `applicability` field the catalog has been filling
in on sources' behalf for 162 entries**, though neither this nor ISO 16175-1 states conditions or a
negative case.

### 76. SAA Dictionary of Archives Terminology (2026-09-20)

`catalog/sources/saa-dictionary-archives-terminology.md`, research depth **`partial`**, text availability
**`public`**. Free, no account, each entry at its own stable address. **The twenty-four entries the pack
names were fetched and read in full, notes and citations included** — the list is the pack's own, so that
what it claims to have used could be checked against what the dictionary says. The rest of the dictionary
was not read; the `record` entry alone lists about ninety narrower terms.

**A dictionary built the way `collisions.md` is built, by a professional association, for its own
discipline.** Definition, then the discipline each sense belongs to, then cross-references including a
**Distinguish From** list, then dated quotations from the literature — several of which contradict the
definition printed above them. **More honest than this catalog in one respect and less useful in another**:
it dates its evidence and lets the disagreement stand in one entry, and it never says which sense governs
where. `collisions.md` makes the same choice deliberately, and **this dictionary is the strongest available
argument that picking no winner is a normal thing for a discipline to do rather than an evasion.**

**The watched term `provenance` became a collision, and this source supplied the side that was missing.**
The watched bullet asked for "an archival-science source that uses provenance for the creating body". **SAA
gives provenance as "the origin or source of something" and puts the custodial succession in a separate
entry, `custodial history`**, with `chain of custody` as a third. OAIS merges them: Provenance Information
documents origin, changes since, and who has had custody. **The divergence is structural** — OAIS needs one
field a preserving system can fill; archival science needs two concepts because **a record can have a known
creator and a broken custodial chain, or an unknown creator and an unbroken one**, and those fail and are
repaired differently. Section written; the watched bullet removed.

**A sixth sense of `record`, and the widest this catalog holds.** "[I]nformation or data stored on a
medium and used as an extension of human memory **or to support accountability**" — **no transaction, no
act of setting aside**. The width is load-bearing: a dictionary covering personal papers and manuscripts
cannot require a business transaction without excluding half its subject. Added to the page. **And the same
entry quotes, inside itself, a warning that archival conceptualizations of records "are only one possible
way of understanding recorded information" — a source cautioning against its own authority, in the entry
for its central term.**

**Authentication as verification against authentication as declaration.** SAA: "the process of **verifying**
that a thing is what it purports to be." The pack, from Mason and Seng: "a **declaration** by a person
entrusted with authority, at a date ... A record in its own right." **Two acts, one name, and the
difference is who bears the risk**: a verification is epistemic and can be wrong; a declaration is a speech
act that creates a record and locates responsibility. The pack's "not to be confused with" column names the
computing sense as the trap — **and the dictionary carries exactly that sense in the same entry.** Not
added to the page: the entries that would carry the declaration sense are tradition 8 and not yet held.

**Four pack rows check out exactly, two are the pack sharpening other sources, one is wider than its
source.** Exact: integrity against completeness (loss after creation against presence at creation);
reliability as a property of the making, with the dictionary's own note that it "does not ensure the
accuracy of the content"; the two senses of chain of custody; the copy family. Sharpened: authentication,
redaction — **both attributed by the pack to other sources, and its own summary already warns a future
extractor not to attribute its sentences to ISO or InterPARES.** Wider: **`appraisal`**, which in the
dictionary is "the process of identifying materials **offered to an archives** that have sufficient value
to be accessioned" and in the pack is a retention judgement made inside an organisation. **Two professions,
one word.**

**Two homonyms the dictionary prints without comment.** `disposition` is the final destruction or transfer
of materials **and** "that portion of a record that expresses the will or judgment of the author".
`redaction` is concealing information before release **and** editing for publication. The residue of
diplomatics, three centuries older, sharing a vocabulary with records management. **ISO 55000 flagged a
homonym and warned the reader; SAA prints both and labels their disciplines** — two answers to one problem,
and the dictionary's is cheaper: label the sense, do not adjudicate.

**And a note where quantity substitutes for authority.** "[T]he presence of multiple, identical copies
suggests that the record has not been altered." **A distributed-evidence argument inside a discipline built
on custody**, sitting beside the same dictionary's citations describing Jenkinson's unbroken chain as the
archivist's most important task. The second is how a ledger argues, and this catalog holds instruments that
argue that way.

### 77. Duranti and Guercio, Research Issues in Archival Bond, 1997 (2026-09-20)

`catalog/sources/duranti-guercio-1997-archival-bond.md`, research depth **`full`**, text availability
**`public`**. The whole statement and all ten notes, from **Archives and Museum Informatics' own free
posting** of the 1997 Electronic Records Meeting materials.

**A different document from the one the register names, and the entry says so in its first paragraph.**
The row names Duranti's single-authored article "The Archival Bond", *Archives and Museum Informatics* 11
(1997), 213 to 218, which is behind a commercial publisher and was not obtained; the two academic social
networks offering copies require accounts and were not used. **What was read is the Duranti and Guercio
Session I statement**: same year, same publisher, same subject, two authors, free. It carries the doctrine
entire. **Recorded in `versions` as a different and unheld document rather than substituted** — the rule
the electrical insertion set, applied to a journal article.

**The sharpest statement in this catalog against defining a record as evidence, from the tradition that
most cares about evidence.** "[E]vidence is not an entity, but a relationship ... the expression '**create
evidence' is an oxymoron**." ISO 15489-1 defines a record as information maintained **as evidence**; SAA
defines it by memory or accountability. **The disagreement is about tense.** A record is made before anyone
knows what it will have to prove, and a definition mentioning evidence describes it by a relationship it
may never enter. The `record` collision now holds the strongest version of each side, and **this entry
supplies the argument the other side never states.**

**"Records are recorded transactions" rejected in terms, with the reason in a footnote.** Take *transaction*
diplomatically and you keep only records that are "by definition complete and reliable"; take it in the
computer-science sense and you admit "anything that crosses electronic boundaries". **"Archival theory ...
does not require completeness and reliability for a record to exist, neither does it require that it be
made in the course of business. Rather it requires that it be 'created' in the course of business, and
creation occurs at the arising of the archival bond."** The cleanest separation in the corpus between
**existence conditions and quality conditions** — and most of the corpus runs them together.

**Identity as a relation that keeps growing after the object is finished.** "[S]everal identical documents
become as many distinct records after they acquire the archival bond", and the bond is **incremental**,
growing until the activity producing the aggregation is complete. MoReq2010 gives each entity a UUID at
creation and treats a duplicate as two originals. **Duranti's identity is conferred from outside the object,
by the objects around it.** A system that fixes identity at creation has a different concept, and the two
will disagree about whether two things are the same record.

**A doctrine that forbids exactly what the records-systems standards are built to do.** "[S]election at item
level has always been considered unacceptable: it would destroy the archival bond and, consequently, the
remaining records as records." **MoReq2010 applies disposal record by record, requires each record to be
destructible, and by its completeness principle requires each to have no external dependencies.** Not
reconcilable by wording: one says a record's meaning is constituted by its neighbours, the other requires
independence. **Both are held, and the same pack cites both.**

**Migration makes a new record — stronger than the pack's rendition row.** "[A]ny migration, by changing
such form, generates a new record, **unless** the reproduction is designated as a 'conformed copy'", and
the statement adds that **who may so designate it is unsettled**. The pack makes inheritance the default
and documentation the condition; **the statement makes a new record the default and the conformed copy the
exception.** The pack's fable about two preserved renditions of one contract, where the auditor cannot say
which is authoritative, is exactly the case this turns on — on the statement's account there may be **two
new records** rather than two renditions of one.

**The bond is carried by what a migration routinely discards.** "The archival bond can be revealed by
either the physical order of the records, their classification code or their registration number." Operational
and fragile in one sentence, and the statement's closing demand — "each migration must be capable of
recreating that bond and **such re-creation must be authenticated**" — names a duty **no records standard in
this catalog imposes.** ISO 23081-1 makes metadata part of the record and asks about sustainability across
system boundaries; it does not ask for the re-creation of relationships to be authenticated.

**And a source whose two consecutive paragraphs cannot both be taken at face value.** Context is listed
among the record's "necessary and sufficient components", and the next paragraph says "context is by
definition outside the record ... while the archival bond is essential part of the record." Note 8 shows the
seam being worked, reassigning technological context from context to component. **The seam between
diplomatics and archival science, recorded and not resolved** — the kind of thing this catalog exists to
notice.

### 78. Duranti, Diplomatics: New Uses for an Old Science (2026-09-20)

`catalog/sources/duranti-diplomatics-1989-1992.md`, research depth **`partial`**, text availability
**`public`**. **Part V read in full**, Part I in the pages on originality and copies, Part IV sampled;
Parts II, III and VI not read. From Archivaria's own site, no account.

**Two corrections to the pack's own note about this source, and the first is that the source is
readable.** The pack records "PDF fetched in-session but image-only; content from prior familiarity."
**All three files downloaded here carry a text layer** — 80,000 characters for Part I, 61,000 for Part IV,
59,000 for Part V — and were extracted directly.

**And the locator is wrong.** The row said "Part V on copies". **Part V is the extrinsic and intrinsic
elements of documentary form** — medium, script, language, special signs, seals, annotations — and mentions
copies only as one line of an analysis template, "status (original, draft, or copy)". **Its own note 4 says
where to look**: "Compare with the concept of originality as explained in Duranti, 'Diplomatics,' Part I,
p. 19." The five kinds of copy are in **Part I, Archivaria 28 (1989), pages 19 to 21.** **Third locator
error this tradition has produced in four items**, after a rendition vocabulary attributed to sources not
containing the word and definitions attributed to replaced editions. **Not carelessness but the cost of
citing from familiarity**: one remembers the doctrine, not the page. The check is cheap and nobody had run
it.

**Originality is primitiveness plus perfection, and perfection is conferred by form.** "[C]omplete,
finished, without defect, and enforceable." A startlingly **functional** test for a discipline read as
formalist: **the original is the instance that can do what the author wanted done.** Hence the photographic
negative "lacks perfection" and the first print is the original; hence the lithographic stone is "the final
draft" and the numbered prints are all originals.

**The electronic-records question, asked in 1989 and answered by refusing a rule.** "Is the original the
magnetic coding of the floppy disk or the printout? ... **it can be either of them** ... one has to decide
case by case", on whether the instance is enforceable in that form. **A discipline that declined to
generalise where thirty years of its successors did** — and the catalog holds the successors.

**Authentication conveys effects, not authenticity, without hedging.** "The authentication provides the
copy with the validity and the effects of the original, not with its forms, and it does not influence
diplomatic, legal, or historical genuineness ... **if the original was inauthentic or false in whatever
sense, the copy would remain authentic**, being an authenticated copy of an inauthentic or false document."
**The pack's row is confirmed to the word.** And the sharpest separation in the catalog between a
procedural act and an epistemic one — which the SAA dictionary loses, making authentication "the process of
**verifying** that a thing is what it purports to be". **Both are in the pack's sources list.**

**An imitative copy is required to betray itself.** It "always includes elements that make the real nature
of the document recognizable", and a reproduction made to be indistinguishable is a **pseudo-original**,
which is false. **The taxonomy is cut on intention, not fidelity**: a photocopy and a forgery may be
physically identical. **A category the preservation sources cannot express** — OAIS Fixity Information asks
whether the bits changed, and no checksum distinguishes a preservation copy from a pseudo-original, because
the difference is in the maker's purpose and leaves no trace in the object.

**And the term that settles the pack's hardest fable.** "[T]he most recent copy is not always transcribed
from the one that chronologically precedes it. Some later copies may be **apographs** (direct transcripts)
of the original and have thus more value ... than previous ones which were derived from copies." The pack's
deliberately ambiguous fable holds a 2019 and a 2024 rendition disagreeing about an annex number with the
2009 source destroyed, and lists "earlier rendition → closer to the original" among its tempting collapses.
**Duranti supplies the reason that collapse is wrong and the word for what would settle it. The pack
reached the right answer without the term.**

### 79. Duranti and Stanfield, Authenticating electronic evidence (2026-09-20)

`catalog/sources/mason-seng-electronic-evidence-5th-ch6.md`, research depth **`partial`**, text
availability **`public`**. The whole 422-page volume downloaded from University of London Press, **open
access under CC BY-NC-ND 4.0**, no account. Edition verified: the title resolves to the 2021 fifth edition
and no sixth was found. **Chapter 6 is by Luciana Duranti and Allison Stanfield, not by the volume's
editors**, whom the row and the pack name. Opening sections, the admissibility sections and the identity,
integrity, reliability and accuracy sections read; **about half the chapter was not** — the best evidence
rule, seven methods of authentication, archival systems, technological authentication.

**The definition the pack quotes is one layer further back than the pack thinks, and the chain matters.**
"[A] declaration of a record's authenticity at a specific point in time by a juridical person entrusted
with the authority to make such a declaration" is the **InterPARES terminology database's** definition,
quoted in footnote 2 to section 6.1, in a chapter by Duranti, in a book edited by Mason and Seng. **The
pack's most independent-looking sources are substantially one author**: this chapter, the diplomatics
series, the archival bond and InterPARES. Not a criticism — the pack names its sources accurately — but a
fact a corpus should record: **the English-language vocabulary of documentary authenticity has one dominant
author, and a reader counting sources will overcount the independent witnesses.** The SAA dictionary is the
genuine second voice, **and it disagrees**, making authentication a process of verifying.

**A chapter that dates the conflation and names its mechanism.** "[T]he concepts of originality,
authenticity and reliability **were conflated** and the 'best evidence' idea came into being" — because
authenticity was attributed by default to the original as the most authoritative status of transmission,
and reliability of content was then implied. **A collision with a known origin and a known mechanism**,
which is rarer than a collision.

**Three historical locations for trust, and the catalog holds instruments built on each.** Classical: trust
the **custodian** — the Roman Tabularium, users given access only to scribes' copies. Medieval: trust the
**record**, which had to be "creditworthy on their own". 1681: trust the **method**, diplomatics. **And the
SAA dictionary supplies a fourth this chapter does not list** — trust in **redundancy**, "the presence of
multiple, identical copies suggests that the record has not been altered" — which is how a ledger argues.

**Authenticity settled by silence.** Under CPR 32.19 a party is "deemed to admit the authenticity" of a
disclosed document unless notice is served, and the chapter says such notice is not generally given early.
**The most common way a digital record becomes authentic in an English civil proceeding is that nobody
objected in time.** The pack's row says weight is assessed by the tribunal and never declared by the
custodian; **this adds that authenticity may be established by neither.** An assurance corpus asking "was
it authenticated?" must be ready for "the question was never raised", which is neither yes nor no.

**"We have never been fussy about it."** The chapter says so of integrity, instancing holes, burning and
ink bleeding through. **Integrity was always a judgement about essential respects, and bitwise integrity is
a different and newly measurable property that is easy to mistake for the old one.** The tradition admitting
its old concept was never precise is why the new one cannot simply replace it.

**Reliability presumed by class, on a process argument.** "[A]ll public documents are considered reliable
and so are all business records ... because of why they are generated and the process through which they
are generated." **The same inference the quality tradition makes for a controlled process and metrology for
a calibrated instrument** — the output is trusted because the production is trusted. **One of the few
places in this catalog where the word does not collide.**

---

## Tradition 5 closed: records, archives and documentary evidence

**Six interrupted rows, seven entries** — one jointly-cited row was split at item 74. ISO 23081-1:2017, ISO
16175-1:2020, MoReq2010 v1.1, the SAA Dictionary, the Duranti and Guercio archival bond statement, the
Duranti diplomatics series, and Duranti and Stanfield's chapter 6. The section's other ten interrupted rows
belong to `legal-evidence-adjudication.md` and are **tradition 8**; the shared heading had hidden that
split until the rows were counted.

**The most open tradition of the wave.** Archivaria open with a text layer; University of London Press under
Creative Commons; the DLM Forum free and reproducible non-commercially; the SAA dictionary free per entry;
Archives and Museum Informatics' own free posting of a 1997 conference. **Only ISO charged**, and its two
entries are the only `partially-public` ones. After a cluster of thirty electrical items in which no
normative text could be read, **five of seven sources here were read in substance and three in full.**

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **No, and the negative result is the tradition's main lesson.** Four of the
seven sources trace to one author. **What looked like five witnesses is closer to two**, and the catalog's
convergence test would have been fooled by a source count. The one real second voice, the SAA dictionary,
**diverges rather than converging**.

*Only look equivalent?* **Yes, in four places.** `provenance` — origin (SAA) against origin-and-custody
(OAIS); **now a section on the collisions page**, promoted from the watched list. `record` — memory or
accountability (SAA), evidence of a transaction (ISO 15489-1), a document that has acquired an archival
bond (Duranti); **a sixth sense added to the page**. `authentication` — a process of verifying (SAA)
against a dated declaration by someone with authority (InterPARES, Duranti); **recorded, not added**,
because the entries carrying the declaration sense in Terminology are tradition 8. `appraisal` — what an
archives accessions from outside (SAA) against a retention judgement made inside an organisation (the pack,
ISO 15489-1 clause 7).

*A missing distinction revealed?* **Yes, two, and both are real gaps in the corpus's vocabulary.**
**`pseudo-original`**: a copy made with fraudulent intention, which "always" differs from an imitative
copy only in the maker's purpose — **a category no preservation instrument can express**, because OAIS
Fixity asks whether the bits changed and no checksum distinguishes a preservation copy from a forgery.
**`apograph`**: a copy taken directly from the original rather than from another copy, which is why
"the most recent copy is not always transcribed from the one that chronologically precedes it" — **order of
derivation is not order of making**, and the catalog has no way to record either.

*Representational, vocabulary-only, or domain-specific?* **One divergence is representational and it is
sharp.** Duranti: a record's meaning is constituted by its neighbours, so item-level selection "would
destroy the archival bond and, consequently, the remaining records as records". MoReq2010: every record
must be self-contained with "no dependency on any other resource", and disposal is applied record by
record. **Two incompatible theories of where meaning lives, both implemented in real systems, both cited by
the same pack.** The rest is vocabulary.

*Challenges an invariant or a pack assumption?* **Four findings, none acted on.** Three **locator errors**:
a rendition vocabulary attributed to two sources, one of which does not contain the word and the other of
which defines no terms; definitions attributed to editions replaced in 2020 by a standard confirmed in
2023; and the copy taxonomy cited to Part V when Part V's own note 4 points to Part I. **The pattern is the
cost of citing from familiarity** — one remembers the doctrine, not the page — and every check was cheap
and none had been run. Fourth: the pack's `rendition` row makes inheritance of identity the default;
**Duranti makes a new record the default and the conformed copy the exception**, and says the authority to
designate one is unsettled.

*Enough to change or introduce a pack?* **No.** Four corrections to one pack's citations and one row, two
terms that belong to the core's vocabulary rather than to a pack, and one representational divergence that
the corpus's job is to display rather than resolve. **Nothing in `src/` or in any pack was changed.**

## Backlog resumed, tradition 6: supply chain and traceability

**Five interrupted rows**, all from `supply-chain-chain-of-custody.md`, in the register's own order: ISO
22005:2007, FSC-STD-40-004 V3-1, Commission Delegated Regulation (EU) 2016/161, the US Drug Supply Chain
Security Act, and 21 CFR Part 7 Subpart C. **Two of the pack's sources are already held** — ISO 22095:2020
and GS1 EPCIS 2.0 — so this tradition, like tradition 4, is being finished rather than opened.

### 80. ISO 22005:2007 (2026-09-20)

`catalog/sources/iso-22005-2007.md`, research depth **`partial`**, text availability
**`partially-public`**. First edition, 2007-07, **eight pages**, CHF 67, ISO/TC 34/SC 17, stage 90.93,
reviewed and confirmed 2022. The contents, front matter, scope, normative references, **the whole terms
clause with all twelve terms** and the bibliography were served; clauses 4 to 8 were not — **including
5.5.1, one of the four clauses the pack cites.**

**A standard confirmed current in 2022 that normatively requires a withdrawn edition, by a dated
reference.** Clause 2 has exactly one entry, "**ISO 22000:2005**", under the rule that "[f]or dated
references, **only the edition cited applies**". ISO 22000:2018 replaced it four years before the
confirmation review. **The same defect as ISO 23081-1's, one degree worse**: there a confirmed standard
attributed *definitions* to replaced editions; here a confirmed standard makes a replaced edition
**normative**, so a reader obeying the standard's own instruction is sent to a document nobody may buy.
**Two instances in eight items, in unrelated committees, both found by reading a clause 2 that nobody
reads.** The systematic review confirms a standard is still wanted; it does not appear to check that its
references still exist.

**The lot is self-declared, and everything rests on it.** "The lot is determined by parameters established
beforehand **by the organization**", and "[a] set of units may be reduced to a single unit." **Traceability
is resolution-limited and the resolution is a business decision made before any tracing happens.** A recall
can only be as narrow as the lot; two organizations with identical systems and different lot rules have
incomparable traceability. The catalog's `physical-material-traceability` token treats traceability as a
property of an activity; **this standard makes it a property of a parameter someone chose, invisible
downstream.**

**Fourth source in this wave to state a policy about its own language, and the fourth different policy.**
"Terms such as '**document traceability**', '**computer traceability**' or '**commercial traceability**'
should be avoided." Against NIST declaring outcomes intentionally ambiguous, ISO 55000 flagging a homonym
and declining to resolve it, and ISO 16175 removing jargon for an IT audience. **This one forbids
qualifying its term at all** — a defence of a physical concept against metaphorical extension. **Whether it
worked is answerable from this catalog: the word now qualifies requirements, data, decisions and audit
trails throughout the corpus, and none of those uses is about food.**

**"Desired information" is the load-bearing phrase.** A traceability system is the totality of data and
operations "capable of maintaining **desired** information", and clause 5.2 is "Choice of objectives".
**The sufficiency test is outside the standard**, and its introduction draws the honest consequence: "[a]
traceability system on its own is insufficient to achieve food safety." **Third standard in three
traditions to decline to say what would be enough** — beside NIST's Core, which is "not a checklist" and is
measured against a Target Profile the organization wrote, and ISO 23081-1, which refuses to fix a metadata
set — **and all three say why.**

**Traceability is movement here and custody elsewhere, and the two standards know about each other in one
direction only.** ISO 22005: "ability to follow the movement of a feed or food through specified stage(s)",
with no mention of who held it. ISO 22095 clause 4.1: the two are "frequently treated as interchangeable"
and are not identical. **A recall needs to find material; a claim needs to establish that this material is
the material the claim is about. A system that does the first cannot necessarily do the second** — which is
ISO 22095's warning and is invisible in ISO 22005's definition.

**And an eight-page standard with an internal audit clause and a review clause.** The closing shape of a
management-system standard without the harmonised structure, in a document that calls itself a technical
tool and normatively references a certifiable one. **The register types this row `technical-standard` and
its neighbour FSC `certifiable-management-system-standard`; on the evidence of clauses 7 and 8 that line is
thinner than the types suggest.** Type left as it is, because clauses 4 to 8 were not read.

### 81. FSC-STD-40-004 V3-1 (2026-09-20)

`catalog/sources/fsc-std-40-004-v3-1.md`, research depth **`partial`**, text availability **`public`**.
Approved 14 January 2021, effective 1 September 2021, 52 pages. **Free to download and its copyright notice
forbids reproduction without written permission.** Front matter, version history, contents, objective,
scope with both boxes, effective dates, references and **Annex E Terms and definitions** read; **Parts I to
IV and Annexes A to D were not** — the requirements themselves. **Edition verified**: V4-0 was in a second
public consultation that closed 15 June 2026 and was not approved.

**A chain of custody in which custody is legal ownership, and the parties holding the material are outside
it.** The chain "includes each stage ... where progress to the next stage involves a **change of product
ownership**", and certification is "**not required**" for "providers of logistics services, transporting
and/or temporarily storing or warehousing certified products". **A warehouse can hold FSC-certified timber
for a year and never enter its chain of custody.** A fourth sense on the collisions page, and the sharpest:
archival custody is a succession of **holders**, forensic custody a succession of **individuals who have
had the evidence**, ISO 22095 a **process** of transfer and control, **FSC a succession of transactions.**
Coherent — what the scheme assures is a claim made on a sales document, and claims are made by owners — but
a reader importing the phrase from anywhere else will expect the warehouse to be in it. **The SAA
dictionary's two senses were added to the same section**, which now carries eight sources.

**Three parameters that determine what a claim means are set by the party making the claim.** Product group
"specified by the organization"; claim period "specified by the organization"; conversion factor the ratio
"used by the organization". **The same shape as ISO 22005's lot one item earlier** — "determined by
parameters established beforehand by the organization". **Two independent traditions putting the resolution
of the whole system in the hands of the party being assured about.** Not a defect: no central body can fix
a product group across timber, paper, cork and bamboo. But **two FSC Mix 70% claims from different
organizations are not comparable quantities, and nothing on the document says so.**

**Everything here is normative, terms and definitions included — and that is exactly why ISO's terms
clauses are free.** FSC: "All aspects of this standard are considered to be normative, including the scope,
effective date, **references, terms and definitions**, tables, boxes, and annexes." ISO's convention is the
opposite, and it is why the browsing platform can serve a terms clause at no charge. **A drafting
convention about what counts as normative has become an access policy**, and the two produce opposite
results for a reader with no budget: **ISO's paid standards give away their vocabulary; FSC's free standard
forbids reproducing any of it.**

**Dated and undated references, and the price of each, in two consecutive items.** ISO 22005 uses a
**dated** reference and tells the reader "only the edition cited applies" — so a standard confirmed in 2022
normatively requires an edition withdrawn in 2018. FSC uses **undated** references and tells the reader
"the latest edition ... applies" — so a change to a complementary standard reaches every certificate holder
without this document changing. **Two conventions, each failing in its own direction**: the dated one goes
stale, the undated one changes obligations under the reader's feet. **The catalog records an edition per
entry and cannot say which kind of reference a source makes** — the untyped `related_sources` gap from a
new angle.

**A claim that dilutes as it travels, and a claim that does not.** Ten kilograms received under FSC Mix 70%
contribute seven; ten received under FSC Mix Credit contribute ten. **The percentage system carries a
quantity of assurance and the credit system a right to assert**, under one word. An auditor reading a
number on a sales document must know which arithmetic produced it.

**The product's boundary is elective.** Packaging "is considered a separate element from the product
inside. Therefore, the organization may opt to have either the packaging or its contents certified, or
both." Paired with a **counterfactual** test rare in this corpus: "[a] component has a functional purpose
if the product's function is compromised by the removal of the component." **Together they decide the scope
of every claim the standard governs, and both are decided inside the certified organization.**

**And a chain-of-custody standard that acquired labour requirements in a review it calls minor.** V3-1
"introduced the new FSC core labour requirements into FSC Chain of Custody certification", with a normative
self-assessment annex and *child* imported from ILO Convention 182. **What a certification scheme can do
that a standards body cannot: the certificate is the carrier, and anything the scheme wants assured can be
attached to it**, because the organization is already being audited. A concrete case for why
`contractual-or-certification` is worth distinguishing from `voluntary-guidance` — **the second can grow
scope without changing the nature of the instrument, and the growth was called minor.**

### 82. Commission Delegated Regulation (EU) 2016/161 (2026-09-20)

`catalog/sources/eu-delegated-regulation-2016-161.md`, research depth **`partial`**, text availability
**`public`**. Read from the EUR-Lex consolidation `02016R0161 — EN — 01.01.2022 — 003.001`, which carries
three amendments and **states on its face that it "has no legal effect"** and that the authentic versions
are in the Official Journal. **All six provisions the pack cites — Articles 4, 10, 11, 12, 25 and 36(b) —
were read**; most of the Regulation and the Annexes were not.

**Authenticity as the result of a database lookup, in a corpus where it has meant a property of an
object.** Article 11 treats a unique identifier as authentic **when the repositories system contains an
active unique identifier with an identical product code and serial number**. For InterPARES and for Duranti
and Stanfield, authenticity is identity plus integrity **maintained over an interval**, presumed on
evidence about creation and custody. **Here it is a matching condition evaluated at the instant of the
scan, and it can change without the object changing**: decommission the identifier and the same physical
pack fails the same test. **A `## authenticity` section was written on the collisions page**, with three
sources. The consequence reverses what can be falsified: in the archival senses the object carries its
authenticity; here **the register carries it, and the register is what an attacker would have to corrupt.**

**The Regulation splits what the archival tradition fuses, and gives each half a piece of packaging.**
Article 10: verify "(a) the authenticity of the unique identifier; (b) the integrity of the anti-tampering
device." **Identity and integrity with separate physical carriers** — the cleanest operationalisation of
that pair the catalog holds, and also where it breaks: **the pack's identity is checked against a database
and its integrity against a glued flap, and neither test knows anything about the other's subject.**

**A system that classifies its own failures, by default, as crimes.** Article 36(b): a failed verification
is to be flagged as a **potential incident of falsification**, except where the product is already
indicated as recalled, withdrawn or intended for destruction. Most alerts in such systems are data errors,
duplicate scans and upload timing, **and the law nevertheless requires the adverse characterisation unless
one of three specific states is already recorded.** The register's neighbouring row for a national
medicines verification organisation's alert-handling guideline is explained by this article. **The `failure`
and `finding` collisions both turn on who characterises an event; here the characterisation is automatic,
pre-assigned and adverse.** Article 36(f) supplies the escape: a read that does not raise the alert.

**Physical possession is decisive here and irrelevant one item earlier.** FSC excludes from its chain every
party that holds material without owning it; Article 25(2) hangs the timing of a legal duty on the product
being "**in the physical possession of the healthcare institution**", provided no sale intervenes. **Two
instruments cutting the same supply chain on opposite axes**: FSC follows title because what it assures is
a claim, which only an owner can make; the medicines regime follows possession because what it prevents is
a falsified pack reaching a patient, and the last holder is the last chance. **Both are now in the
`custody` collision.**

**A one-way operation with a ten-day undo, bounded by premises.** Decommissioning produces a "status
impeding any further successful verification", and Article 13 permits reversion only by someone under the
same authorisation, in the same premises, within ten days. **A deliberately weak irreversibility,
engineered around a pack scanned at the counter and then not sold** — and more honest than an absolute rule.
MoReq2010's destructibility requires content to be genuinely erasable; this requires a status to be
genuinely unusable **and then supplies a documented exception with three conditions**. **The catalog cannot
record that an irreversible act has a bounded reversal.**

**Uniqueness required to outlast the object it identifies.** Product code plus serial number must stay
unique "until at least one year after the expiry date of the pack or five years after ... release,
whichever is the longer period" — **an identifier's lifetime set by the investigation that might follow the
pack, not by the pack.** Beside Article 4(c), which makes guessability a probability constraint "lower than
one in ten thousand". **A cryptographic-style property and a retention-style property in consecutive
subparagraphs, and the condition tokens can express neither.**

**And the familiar shape, in a new place.** Article 5 four times makes conformity with a named ISO/IEC
standard raise a presumption of compliance. **The law is free and the five standards it makes presumptively
sufficient are sold** — the structure the electrical cluster documented thirty times for harmonised
standards under Union product law, here in a medicines instrument, with no register row for any of the
five.

### 83. 21 U.S.C. 360eee, Drug Supply Chain Security Act definitions (2026-09-20)

`catalog/sources/us-dscsa-21-usc-360eee.md`, research depth **`full`**, text availability **`public`**.
**All twenty-nine definitions read**, from the Government Publishing Office's United States Code, 2023
Edition. The section's credit line shows the 2013 enactment and **no later amendment**. The Office of the
Law Revision Counsel's own site timed out twice; a university law school's copy was retrieved and **not
used**, because the GPO serves the same text as the official publisher — recorded, because the catalog
distinguishes a source inspected from a secondary description inspected and here both were available.

**A third law holds both axes the previous two chose between, and names them separately.** FSC follows
**title** and puts warehouses outside its chain. The EU Regulation hangs a duty on **physical possession**
by a healthcare institution. The DSCSA defines a transaction as "the transfer of product between persons in
which a **change of ownership** occurs" **and** defines a trading partner on two limbs: parties from whom
direct **ownership** passes, and third-party logistics providers from whom direct **possession** passes.
**The resolution the `custody` collision needed: ownership and possession are not competing answers to one
question but two different relations, and a supply-chain instrument has to say which it is tracking at each
point.** Three instruments in one register section, and only the third makes the distinction explicit.

**Two serialisation laws, one word, two referents.** US: verification is whether the product identifier
"corresponds to the standardized numerical identifier ... **assigned to the product by the manufacturer or
the repackager**". EU: an identifier is authentic when **the repositories system contains an active
identifier** with the same codes. **A comparison with an assignment against a comparison with a register
state** — and the register state can change while the assignment does not. **A pack decommissioned in the
EU fails verification and would still pass the United States test.** Added to the `verification`
collision.

**Doubt graded in two steps, with the threshold inside the vocabulary.** *Suspect product*: "there is
**reason to believe**" it "is **potentially** counterfeit". *Illegitimate product*: "**credible evidence
shows** that the product ... **is** counterfeit". **The statute puts the evidential standard in the
definition so the duty sections can name a term and inherit a burden of proof.** Against EU Article 36(b),
which assigns the adverse characterisation automatically by system behaviour with three named escapes.
**The US grades the doubt and leaves the grading to a person; the EU assigns the grade and leaves the
escape to a database state.**

**An assurance instrument the catalog has no category for.** The **transaction statement** asserts, among
seven limbs, that the transferor "did not **knowingly** ship a suspect or illegitimate product", "did not
**knowingly** provide false transaction information", "did not **knowingly** alter the transaction
history". **Not evidence about the product, not a certificate of conformity, not an audit opinion, not a
declaration of authenticity — a representation about the declarant's own state of mind, made at every
transfer and passed along.** Its failure mode is perjury rather than error. **The `obligation_basis` field
and the assurance sections both assume assurance is about a thing or a process.**

**The statute delegates its data carrier to an unnamed body.** The identifier must sit on a carrier
conforming to "the standards developed by **a widely recognized international standards development
organization**", and none is named. **The mirror image of the EU instrument, which names five ISO/IEC
standards and attaches a presumption to each.** One legislature wrote the standards into the law and made
them presumptively sufficient; the other described a kind of body and let the market pick. **Neither puts
the standard in the reader's hands, and the second does not say which one to look for.**

**And a third way of saying that the resolution of traceability is set by the party being traced.** The
unit here is "the smallest **individual saleable unit** ... intended by the manufacturer for ultimate sale
to the dispenser", defined recursively. Beside ISO 22005's lot, "determined by parameters established
beforehand by the organization", and FSC's product group, "specified by the organization". **Three
traditions, three formulations, one consequence.**

**Eighteen exemptions inside a definition.** Paragraph (24)(B) removes from *transaction* intracompany
distribution, commonly controlled health care entities, emergency medical reasons, dispensing, samples,
blood, charitable transfers, mergers, nuclear-regulated facilities, combination products, medical
convenience kits with a seven-item content list, several intravenous classes, irrigation and sterile water,
medical gases, and licensed products meeting the device definition. **The scope of the statute is not in
its scope provision but in a definition**, and `applicability` condition tokens cannot represent that. The
entry records `REQUIRES SPECIALIST DETERMINATION` and means it.

**`disposition` added to the watched list**, with three senses and no two entries treating it as the same
question: records destruction-or-transfer after appraisal, the diplomatics portion expressing the author's
will, and removal of a product from the supply chain.

### 84. 21 CFR Part 7, Subpart C (2026-09-20)

`catalog/sources/us-21-cfr-part-7-subpart-c.md`, research depth **`full`**, text availability
**`public`**. **The whole of Subpart C and the definitions at 7.3**, from the electronic Code of Federal
Regulations at the 1 September 2026 date. Both sections the pack cites, **7.42 and 7.55**, read in full.
The interface refused two requests before serving the third, requiring one that permits response
compression — **recorded, because that is the kind of obstacle that makes a source look unavailable when it
is not.**

**A five-point assurance scale whose bottom rung is explicitly nothing, published by a regulator.**
Effectiveness checks run Level A at 100 percent of consignees, B between 10 and 100, C at 10, D at 2, and
"**Level E — No effectiveness checks**". **The most candid instrument in the catalog about the cost of
assurance**: every other source treats verification as something done or not done; this one **names doing
nothing as a selectable level of a graded scale**, chosen case by case against the hazard class. Not a
loophole — an acknowledgement that checking is expensive and a Class III situation may not warrant it.
**The catalog's assurance sections ask what evidence exists; none can express "the applicable standard was
that no evidence would be gathered".**

**Correction defined by the product not moving — a sense the collisions page did not hold.** "[R]epair,
modification, adjustment, relabeling, **destruction**, or **inspection (including patient monitoring)** of
a product **without its physical removal to some other location**." Every other sense on that page operates
on a value, a record, a statement or a dataset; **this one operates on a physical article in situ**, with
the consequence that **destroying a product where it stands is a correction and so is merely looking at
it.** The genus is not putting something right but acting on the product short of moving it. **Added.**

**A regulation that says it is guidance, in the CFR, with seizure in the next paragraph.** The subpart is
headed "Guidance on Policy, Procedures, and Industry Responsibilities"; 7.40(a) says "[r]ecall is a
voluntary action"; 7.40(c) says court action "is indicated when a firm refuses to undertake a recall
requested by the Food and Drug Administration". **The voluntariness is real and the alternative is what
makes it work.** Neither `voluntary-guidance` nor `mandatory-by-law` fits; the entry records both and
quotes the wording. **FSC has the same shape from the other direction** — nothing compels certification,
and without it you may not make the claim.

**Reach and rigour as two separate dials, composing into a figure nobody computes.** *Depth* fixes how far
down the chain the recall extends — consumer, retail or wholesale. *Effectiveness checks* fix what
proportion of consignees at that depth are contacted. **A wholesale-depth recall with Level D checks
contacts two percent of the wholesalers and nobody below them**, and nothing asks what fraction of the
affected product that is. 7.53(b)(4)'s "quantity of products **accounted for**" is the nearest thing to the
missing number, and it counts what came back.

**Closure on a standard of reasonable assumption, by the party that did not do the work.** A recall ends
when the agency "determines that all reasonable efforts have been made" and "**it is reasonable to assume**
that the product ... has been removed", notified in writing. **An honest account of an impossible
accounting**: nobody can know every unit was recovered, so the test is an assumption, held by the
regulator, not the firm. And 7.53(c) makes it concrete — **status reports stop when the agency terminates,
so the end of the record is the end of the recall by definition.**

**Three ways out of the market and only one is a recall.** Recall requires a marketed product in violation
against which the agency **would initiate legal action**; market withdrawal covers a minor violation or
none; stock recovery covers a product that **never left the firm's direct control**. **The category is
fixed by the regulator's hypothetical intention**, so a firm classifies its own action by predicting an
enforcement decision. **The DSCSA graded doubt about a product; this grades the removal.**

---

## Tradition 6 closed: supply chain and traceability

**Five interrupted rows, five entries**: ISO 22005:2007, FSC-STD-40-004 V3-1, Commission Delegated
Regulation (EU) 2016/161, 21 U.S.C. 360eee, and 21 CFR Part 7 Subpart C. Two of the pack's sources were
already held — ISO 22095:2020 and GS1 EPCIS 2.0 — so this tradition, like tradition 4, was finished rather
than opened.

**Every source was free, and that is the second tradition in a row.** ISO charged CHF 67 and served its
whole terms clause; FSC gave the document away and forbade reproducing it; EUR-Lex, the Government
Publishing Office and the eCFR served their texts without an account. **Three of the five were read in
substance and two in full.**

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, and this one is strong.** Three unrelated instruments — an ISO food
standard, a forest certification scheme and a United States statute — each place **the resolution of the
whole traceability system in the hands of the party being traced**, and each does it in its own words. ISO
22005: the lot is "determined by parameters established beforehand **by the organization**". FSC: the
product group and the claim period are "**specified by the organization**" and the conversion factor is the
one "**used by the organization**". DSCSA: the package is "the smallest **individual saleable unit** ...
**intended by the manufacturer** for ultimate sale to the dispenser". **No shared lineage, one structural
concession, three formulations.** The consequence is comparability: two FSC Mix 70% claims from different
organizations are not the same quantity, and nothing on either document says so.

*Only look equivalent?* **Yes, in four places, three now on the page.** `custody` — a succession of
holders (archival), of individuals holding evidence (forensic), a process of transfer and control (ISO
22095), or **a succession of transactions with the holders outside it** (FSC). `verification` — a
comparison with **what the manufacturer assigned** (DSCSA) against a comparison with **a register's state**
(EU 2016/161); a pack decommissioned in the EU fails one test and passes the other. `correction` — an
action on a physical article **that is not moved** (21 CFR 7.3(h)). And `disposition`, put on the watched
list with three senses and no two entries treating it as the same question. **A new `## authenticity`
section was also written**, on the EU regime's authenticity-as-database-lookup against the archival senses.

*A missing distinction revealed?* **Yes, three.** **Ownership against possession as two named relations**,
which only the DSCSA states explicitly, defining a trading partner on an ownership limb and a possession
limb — the resolution of what FSC and the EU Regulation answer differently without noticing they disagree.
**Reach against rigour**, the CFR's depth and effectiveness level as independent dials. And **"no
assurance" as a named level of an assurance scale.**

*Representational, vocabulary-only, or domain-specific?* **The ownership-against-possession split is
representational.** Real instruments track different relations through the same supply chain, and a corpus
that records "chain of custody" without saying which relation is tracked is recording nothing. The
verification divergence is architectural: **an assignment can be re-asked of its author; a register state
cannot.** The rest is vocabulary.

*Challenges an invariant or a pack assumption?* **Three findings.** ISO 22005's sole normative reference is
**dated** to ISO 22000:2005, an edition withdrawn in 2018, in a standard confirmed current in 2022 — the
second such case in eight items, both found by reading a clause 2 that nobody reads, and **the systematic
review confirms that a standard is wanted without checking that its references exist.** FSC declares
**everything normative including its terms and definitions**, which is the exact inverse of the ISO
convention that makes terms clauses informative and therefore free — **a drafting convention has become an
access policy**, and ISO's paid standards give away their vocabulary while FSC's free one forbids
reproducing any of it. And the pack's chain-of-custody framing holds both FSC and the EU regime without a
row for the axis they disagree on.

*Enough to change or introduce a pack?* **No.** Three collision bullets, one new section, one watched term,
and one distinction — ownership against possession — that belongs to the core's vocabulary rather than to a
pack. **Nothing in `src/` or in any pack was changed.**

## Backlog resumed, tradition 7: systems engineering and requirements

**Seven interrupted rows**, all from `requirements-verification.md`, in the register's own order: the NASA
Systems Engineering Handbook, MIL-HDBK-61A(SE), ISO/IEC/IEEE 29148:2018, the INCOSE Guide to Writing
Requirements, RTCA DO-178C, SAE ARP4754A and IEEE 1012-2016. **ISO/IEC/IEEE 15288:2023 is already held.**

### 85. NASA Systems Engineering Handbook Rev 2 (2026-09-20)

`catalog/sources/nasa-se-handbook-2016.md`, research depth **`partial`**, text availability **`public`**.
Free from the NASA Technical Reports Server, no account. **Edition verified**: Rev 2 supersedes Rev 1 of
2007, and no Rev 3 was found on the publisher's own sites. **All four sections the pack cites — 4.2, 5.3,
5.4 and 6.5 — were read**, with section 2.4, which 5.3 and 5.4 both point to. Most of the handbook was not,
including appendices C and E on writing and validating requirements.

**A source that specifies the fields of a requirement record.** Table 4.2-2 names seven: identifier,
rationale, traced from, **owner**, **verification method**, **verification lead**, **verification level**.
**Three of them are about who will later have to answer for the thing.** A requirement here is not a
sentence but a sentence with an owner, a chosen method of proof, a named person to run the proof and a
level of the hierarchy at which the proof will be taken. **The catalog's front matter has identifier,
provenance and a trace of sorts, and nothing corresponding to owner, method, lead or level** — because a
catalog entry is a description and a requirement is a commitment. **A corpus can record what a source says
without anyone becoming answerable for it.**

**The verification method is chosen when the requirement is written.** "[It] should be determined **as the
requirements are developed**" — the operational form of the fifth validation step, "Are the Requirements
Verifiable?". Together they make **verifiability a property a requirement must have at birth**, not a
problem discovered at integration. The same move Wachter and Mittelstadt ask for in a different field, an
**ex-ante justification** rather than an ex-post challenge; and the opposite of the consent regimes Solove
describes, where the decision is taken at collection and the consequences arrive downstream.

**Rationale as the field that decays, and a source that says so.** "Often the reason for the requirement is
not obvious, and it may be **lost if not recorded as the requirement is being documented**"; it "should be
kept up to date"; it must carry reason, assumptions, relationships and design constraints. **The wave has
now made this observation three times from outside** — ISO 23081-1 attributing definitions to replaced
editions, ISO 22005 normatively citing a withdrawn one, the diplomatics locator error. **All three are
failures of a rationale nobody was maintaining.** The catalog's `Provenance` and `Known gaps` record how a
thing was learned, not **why a choice in the entry was made**.

**Bidirectional traceability, which is the typed directed relation the electrical cluster found missing
nine ways.** "Traced from ... captures the bidirectional traceability between parent requirements and lower
level (derived) requirements", and technical correctness requires it back to the baselined stakeholder
expectations. **`related_sources` is flat, undirected and untyped; `supersedes`/`superseded_by` is the one
directed pair and was built for editions rather than derivation.** The requirements tradition has had the
answer since before this catalog existed: **a field pair plus a discipline of checking that both ends
exist.**

**Two kinds of validation sharing a name inside one document.** Product validation asks whether the right
product was built, against the ConOps. **Requirements validation** asks, before anything is built, whether
the requirements are correct, feasible and verifiable. The handbook does not remark on the collision.
**The second is much closer to what a corpus does** — reading a requirement and asking whether anyone could
ever tell if it were met. **The catalog's assurance questions are requirements validation performed on
somebody else's requirements, after the fact.**

**"Official 'for the record'" as a defining property of a test.** Verification tests are "the official 'for
the record' testing"; validation testing is under realistic conditions by typical users. **The status of
the evidence, not the technique, distinguishes them** — the same test run twice can be verification once
and not the other time. **The records tradition's distinction between a document and a record, arriving in
an engineering handbook**: an act becomes evidence by being designated as the one that will stand. The
`evidence` collision holds several senses and not this one.

**And the handbook's own admission that a requirement document does not carry its meaning.** "[T]he team
must not rely solely on the requirements received ... the designers run the risk of ... implementing an
unwanted solution **to a different interpretation of the requirements**." The remedy offered is not better
writing but communication and iteration with stakeholders. **The same conclusion the archival bond and the
reasonable-inferences entries reach about records and about assessments: the artefact underdetermines the
interpretation, and what closes the gap is a relationship rather than a better artefact.** Three
traditions, one finding, and this one is in a box on page 63.

### 86. MIL-HDBK-61A(SE), section 6.3 (2026-09-20)

`catalog/sources/mil-hdbk-61a-se-2001.md`, research depth **`partial`**, text availability **`public`**,
**`status: unknown`**. 7 February 2001, superseding MIL-HDBK-61 of 1997. **Section 6.3 is Request for
Deviation** — not configuration management in general — and it was read in full, with 6.4 and the section 6
contents.

**Two acquisition facts, both recorded rather than glossed.** The publisher's own ASSIST register could not
be driven through this session's browser across several attempts, so **the handbook's current standing is
unknown and the entry says so** instead of assuming the 2001 edition is active. And the copy read is a
**public mirror**, not the publisher's distribution. **The distinction from earlier refusals is
deliberate**: document-sharing copies of standards that ISO, IEC and a commercial publisher *sell* were
declined, because using them takes what a publisher charges for. **A United States military handbook is a
work of the United States Government, not sold and not subject to copyright**, and a mirror of it deprives
no one. The entry records the mirror, the reason, and that the publisher's route was tried first.

**A recorded, bounded, authorised discrepancy between the specification and the thing — and no other source
here names one.** "A deviation is a specific written authorization to depart from a particular
requirement(s) ... **for a specific number of units or a specified period of time** ... **a deviation does
not effect a change to a configuration document**." **Not a nonconformity, which is a state; not a change,
which moves the requirement; not an acceptance, which takes the thing as it is.** A permission attached to
named individuals, leaving the rule standing for everything else. **The `nonconformity` and `acceptance`
collisions both circle it and neither holds it.**

**A collision resolved by the publisher, with the reasoning printed in a footnote.** "A deviation requested
during or after manufacture was **formerly called a waiver**. However, the processing rules ... are
**identical** ... and the terms deviation and waiver **where often confused**. The DoD will no longer
maintain the redundant processing, forms or data fields, and instructions." **The only instance in this
catalog of a body merging two of its own terms and stating the test it applied** — identical processing,
persistent confusion, redundant machinery. `collisions.md` picks no winner; **this is what it looks like
when someone with authority over both senses does.**

**And it vindicates a pack.** `requirements-verification.md` carries "concession / deviation / waiver" as
**one row**; the publisher of one of those terms merged it into another for the same reason. **A pack's
simplification matching a documented decision by a standards body is rare enough to record.**

**Effectivity is what stops a decision becoming a rule, and the pack built a fable on exactly this.** "All
units impacted by an RFD must be identified by **serial number, lot number, or similar identifier**." The
pack's fable has an inspector marking a September lot conforming "as per the July decision", rejected
because "the July decision named a lot, not a thickness". **The effectivity requirement is the machinery
that makes the rejection correct, and the pack reached it without the source.** The general problem — a
permission granted once and read as a standing state — is one the catalog keeps meeting: the EU medicines
Regulation bounds it with a ten-day window, the FDA with a recall depth, **this by enumerating the units.**

**A third publisher separating the document that explains from the document that binds.** The cover: "This
handbook is for guidance only. **Do not cite this document as a requirement.**" NASA's handbook points to
NPR 7123.1; 21 CFR Part 7 is codified regulation headed "Guidance". **`type` and `obligation_basis` treat
that separation as a property of a document when it is a property of a pair** — a handbook is guidance
*relative to* a requirements document, and alone it is nothing. **The register has no row for NPR 7123.1
and none for the contract clauses this handbook works through: in both cases the binding half is the
missing half.**

**A Notice of Revision exists because the proposer may not own the document** — "imperative since they do
not have the capability of revising the documentation". **The party who knows a change is needed is often
not the party who can make it.** The handbook's answer is a second artefact travelling with the first,
addressed to whoever controls the document. **The catalog's `Pack relationships` sections say "recorded for
the pack's owner" and change nothing — a Notice of Revision without the machinery that makes one
effective.**

**And a 2001 handbook arguing for paragraph-level control and archived versions.** "[I]n the digital
environment, it is preferable to maintain the specification current at all times and to **archive each
proceeding version** ... **paragraph rather than page control** of specifications is feasible and desired."
**The same conclusion MoReq2010 reaches ten years later** with its universally unique identifiers, and the
same problem this wave has met three times as a locator error. **Two publishers, a decade apart, unrelated
fields: the addressable unit should be smaller than the page and old versions should be kept.** The catalog
cites everything by clause number and holds one edition per lineage row.

### Acquisition note, 2026-09-24: ISO's browsing platform now gates on accepting Terms of Use

**Not an item.** A change in a route this wave has depended on, recorded where the next reader will meet it.

Items 67, 73, 74 and 80 were worked on 2026-09-20 by reading ISO standards' terms clauses through the
Online Browsing Platform, free and without an account. **On 2026-09-24 the platform interposes a gate**
before any content: "Before you continue — **I have read and agree to the Terms of Use governing access to
content on this platform**", then a sign-in or "continue as anonymous user". The gate stands in front of
the informative sections the platform previously served to anyone.

**The gate was not accepted without asking.** Agreeing to a publisher's terms of use on the repository
owner's behalf is not a step this work takes unasked, so the wave stopped and put the question.

**Resolved the same day: the owner instructed that the terms be accepted.** The gate was then accepted as
an anonymous user, ISO/IEC/IEEE 29148:2018 was read as item 87, and **the acceptance and its date are
recorded in that entry's Source fact and Provenance** rather than left implicit. The same instruction
covers the remaining ISO items of this wave. **The owner also directed that tradition 7's four sold rows be
checked for a genuinely free route, worked where one exists, and recorded as not obtainable where none
does.**

**What the catalogue page gives for the blocked item**, read 2026-09-24: ISO/IEC/IEEE 29148:2018, edition
2, published 2018-11, **92 pages**, CHF 227, ISO/IEC JTC 1/SC 7, ICS 35.080. Reviewed and confirmed in
2024, and **stage 90.92, "International Standard to be revised"**, with the page stating it is "[e]xpected
to be replaced by ISO/IEC/IEEE DIS 29148 within the coming months". It supersedes ISO/IEC/IEEE 29148:2011,
withdrawn. **The draft that will replace it is on sale at CHF 135** as a separate catalogue item.

**Two things follow for the rest of the wave.**

First, **the remaining four rows of tradition 7 are all sold**: the INCOSE Guide to Writing Requirements,
RTCA DO-178C, SAE ARP4754A and IEEE 1012-2016. With ISO gated, **tradition 7 has no freely readable source
at all** — the exact inverse of traditions 5 and 6, in which every source was free. That is a fact about
the requirements-engineering tradition worth recording independently of how the gate is resolved: **its
vocabulary is held entirely behind paywalls, and the packs that use it were built from sources their
readers cannot check.**

Second, **the wave's earlier acquisition findings about ISO are now dated rather than wrong.** Item 73
corrected a claim that any ISO standard's vocabulary is public, on the evidence that the platform cut one
terms clause and served another. **The correction stands and is now sharper**: what is public is what the
platform is configured to serve, on the day it is asked, to a reader who has accepted whatever the
platform then requires. `text_availability` on the six ISO entries read on 2026-09-20 records what was
served on that date, and each of those entries names the date.

### 87. ISO/IEC/IEEE 29148:2018 (2026-09-24)

`catalog/sources/iso-iec-ieee-29148-2018.md`, research depth **`partial`**, text availability
**`partially-public`**. **The whole terms clause, all thirty-seven definitions and the abbreviated
terms**, plus front matter, scope, normative references and bibliography. **Clauses 4 to 8 were not
read** — conformance, concepts, processes, information items — which is the whole substance. Read after
accepting the platform's new Terms of Use gate, on the owner's instruction; **the acceptance is recorded in
the entry.**

**A third case of a current standard normatively requiring a superseded edition — and the first the catalog
can prove from its own holdings.** Clause 2 is dated, "only the edition cited applies", and cites
**ISO/IEC/IEEE 15288:2015**. **This catalog holds ISO/IEC/IEEE 15288:2023.** The standard was **reviewed
and confirmed in 2024**, one year after the referenced edition was replaced. With ISO 23081-1 and ISO 22005
this makes **three committees, three families, one failure mode: the systematic review asks whether the
standard is still wanted and does not appear to ask whether its references still exist.**

**Verification and validation defined twice, at two levels, from two sources.** First order, from ISO
9000:2015: the system built right, the right system built. **Second order, both from EIA 632:1999**:
*requirements verification* is "confirmation by examination that requirements ... are **well-formed**";
*requirements validation* is confirmation that they "**define the right system as intended by the
stakeholders**". **This names, as two defined terms, the act the NASA handbook describes in five steps
without naming — and the second-order pair is what this catalog does to other people's requirements.** An
assurance question asking whether a requirement could ever be shown met is requirements verification; one
asking whether meeting it would give the stakeholder what they wanted is requirements validation. **The
catalog has been performing a distinction it had no words for, and the words have existed since 1999.**

**Traceability with two directions that are not each other's inverse in name**: "the **derivation path
(upward)** and **allocation/flow-down path (downward)**". Going up you **reconstruct** where a requirement
came from, after the fact; going down you **allocate**, deliberately. **One edge, two directions, two
activities, two failure modes** — an unjustified requirement one way, an unallocated one the other. The
electrical cluster established that `related_sources` has no direction; this shows a direction is not
enough either.

**Requirements engineering defined as a mediation between two parties' domains** — "mediates between the
domains of the acquirer and supplier". **The same shape as three findings already recorded from unrelated
traditions**: the 1973 report's mutuality, Wachter and Mittelstadt's dialogue, and NASA's box saying the
team must not rely solely on the requirements received. **Four traditions, one finding: the artefact does
not carry its meaning, and the function is to keep two parties in contact about it.** This is the strongest
version, because here it is in the **definition of the discipline**.

**A vocabulary almost entirely borrowed, declaring every source and every edit** — "'documentation' has
become 'structured collection'"; "Definition 4 has been kept; all other definitions have been removed".
**The convention at its best, which makes the earlier finding sharper rather than softer: it works, and
what it lacks is a date and a liveness check.** The same careful brackets cite ISO/IEC/IEEE 15288:2015.

**Three names for not knowing yet.** TBD, "To Be Determined"; **TBR**, "To be Resolved, To be Revised";
**TBS**, "To be Supplied, To be Specified". **Nobody has decided; somebody must reopen a decision already
made; someone else owes us the content** — three holes, three owners, three closures. **`Known gaps` is a
single undifferentiated list and `applicability` has one verdict for all of them.**

**And a standard confirmed and marked for revision in the same catalogue panel.** "[L]ast reviewed and
confirmed in 2024. Therefore this version remains current", beside **stage 90.92, to be revised**, with the
replacing draft already on sale at CHF 135. **Two different questions answered in one place, and a reader
scanning for currency takes the first sentence and misses the stage code.** `status` answers only the
first; the stage and the draft live in `versions` until the field grows.

### 88. INCOSE Guide to Writing Requirements v4 (2026-09-24)

`catalog/sources/incose-gtwr-v4-2023.md`, research depth **`partial`**, text availability
**`partially-public`**. **The first of the four sold rows, and a free route exists.** INCOSE publishes a
seven-page **Summary Sheet** of the Guide on its own site, carrying an express grant: "permission to
reproduce and use this summary is granted, with attribution to INCOSE and the original author(s) ...
provided this copyright notice is included". **It was read in full** and carries the fifteen
characteristics, the forty-two rules, the forty-nine attributes with a starred minimum of sixteen, the
cross-reference matrix and the lifecycle figure.

**The Guide itself was not used, and the third-party copies were declined.** INCOSE's notice grants
reproduction to members for INCOSE use and says the Guide "may not be shared or distributed to any
non-INCOSE third party"; version 3.1 sits on a document-sharing site, a university course server and a
study-notes site. **All declined, on the ground that declined document-sharing copies of sold ISO and IEC
standards.** The MIL-HDBK-61A distinction does not reach here: that was an uncopyrighted work of the United
States Government; this is a professional body's product with an express restriction. **A first fetch was
refused 403 by the site's protection and succeeded with ordinary browser headers** — recorded, because that
is what makes a free document look unavailable.

**A need is an expectation and a requirement is an obligation, and that one word is the whole
distinction.** The two definitions are otherwise identical, down to "within specified constraints with
acceptable risk". **The same content becomes a different kind of object when somebody accepts it.** ISO/IEC/IEEE
29148 defines a requirement as a statement that "translates or expresses a need" and does not define a
need; NASA records a stakeholder need rewritten into a requirement and keeps both. **INCOSE says what
changed in the rewriting.** It also explains C7's split — a need's realization is *validated*, a
requirement's is *verified* — because you check an obligation against its terms and an expectation against
whether it was met.

**Characteristics presented as derived, with the premises named.** Not fifteen desirable properties but two
premises worked out: **given a formal transformation**, hence Necessary, Appropriate, Singular, Correct,
Conforming — all faithfulness to what was transformed; **since it is part of a fair agreement**, hence
Unambiguous, Complete, Feasible, Verifiable — all what a counterparty needs in order to be bound fairly.
**The catalog's `applicability` verdicts and `obligation_basis` tokens are asserted, not derived, and
nothing in an entry says which premise a judgement follows from.**

**Eleven verification and validation questions, where NASA has two and ISO 29148 has four.** Needs,
requirements, design, production, system, post-development and operations, each with its own question and
its own reference artefact. **The `verification` collision holds several senses of the word and nothing
about at how many points a tradition asks it.** The post-development pair is the sharpest addition: "**Do
we still have the right system?**" and "**Is the system still right?**" are asked by no other source in
this catalog, **and they are the questions an assurance corpus exists to ask.**

**A minimum set of sixteen attributes, and a catalog entry holds about five.** Three of the sixteen name a
party who will answer for the thing; four name how its satisfaction will be shown. **Same finding as the
NASA seven-field table, one level more demanding, landing in the same place** — an entry has an identifier,
a provenance, a date and a research depth, and no owner, method, success criteria or status, **because an
entry describes and a requirement binds. Recorded twice from two traditions now, and worth treating as
settled.**

**A rule forbidding "not", in a corpus full of negative space.** R16 is one line. The reason is
verification, not style: **a prohibition is satisfied by every state of the world except one, and showing
none of them occurred is not a test anyone can run.** It explains R26 against unachievable absolutes and
R32 preferring "each" to "all" — **three rules attacking one defect, a statement whose falsification set is
unbounded.**

**And a forty-two-rule style guide that opens by warning against itself.** "The underlying analysis from
which a need or requirement was derived is **as important as** how well the need or requirement statement
is formed." **The rules are checkable and the analysis is not, so a process that checks what it can will
drift toward the rules.** This repository has the same exposure in sharper form: its validator enforces
section order, quotation length and where normative wording may appear, and enforces nothing about whether
a semantic reading is any good. **Both documents know which half of their quality is mechanically
checkable, and both say so in prose that no checker reads.**

**A third pattern of access, recorded beside the two the wave already holds.** ISO sells the document and
gives away the vocabulary, because terms clauses are informative. FSC gives away the document and forbids
reproducing any of it, because everything in it is normative. **INCOSE sells the document and publishes a
reproducible summary of its substance — the only one of the three that leaves a non-member able to quote
what the guidance says.**

### 89. RTCA DO-178C not obtainable; FAA AC 20-115D written as its neighbour (2026-09-24)

**The second of the four sold rows, and this time there is no free route to the source.** RTCA sells
DO-178C and directs purchasers to its store. **No copy from any other place was sought or used.** The row
is recorded as `not researched: not obtainable`, the second row to carry that reason.

**But the instrument that gives DO-178C its effect is free**, and is now held:
`catalog/sources/faa-ac-20-115d.md`, research depth **`partial`**, text availability **`public`**. FAA
Advisory Circular 20-115D, 21 July 2017, cancelling AC 20-115C. Written as a **new register row**, a
neighbour of the unobtainable one — the pattern the register already documents for the first wave's
neighbours. Rows 373 → 374; the gap count does not fall.

**A fourth shape of obligation, and the most precisely stated one the wave has met.** "This AC is not
mandatory and does not constitute a regulation. **However, if you use the means described in the AC, you
must follow it in all applicable respects.**" Beside 21 CFR Part 7, voluntary with seizure as the
alternative; FSC, which compels nothing but withholds the claim; MIL-HDBK-61A, which forbids being cited as
a requirement while describing what a contract will require. **Four instruments, four framings, one
structure: a door you need not walk through, and no way to walk halfway through it.** What is distinctive
here is that **the completeness is stated** rather than left to be discovered.

**A regulator describing a standard as objectives, activities and evidence.** "(1) **Objectives** for
software life cycle processes; (2) **Activities** that provide a means for satisfying the objectives; and
(3) **Descriptions of the evidence** that indicate that the objectives have been satisfied." **That is the
shape `docs/standards-as-assurance-machinery-assessment-2026-09-20.md` identifies as the implicit
intermediate representation** — an objective is a proposition to be established, an activity is a
procedure, an evidence description types what would settle it. **DO-178C is already in it, level by level,
in tables.** Recorded and nothing built: **the profiles rule is still binding, and a source saying its
guidance has this shape is evidence about the source, not a licence to construct machinery.**

**Equivalence declared by an authority, where the wave has only met equivalence inferred.** "Where the
notation ED-XXX/DO-XXX appears in this document, the referenced documents are **recognized as being
equivalent**." **The other side of the caution the electrical insertion was given** — do not infer
normative equivalence from similar wording. Here it is not inferred from the text but **conferred by the
regulator that will accept either**, which makes it a fact about the acceptance. **`related_sources` cannot
express either kind, and this is the kind that decides a case.**

**Objectives satisfied by producing data when the regulator declines to look.** "If the FAA chooses not to
be involved in the certification liaison process, you can consider the certification liaison process
objectives and activities **to be satisfied** after you have produced the life cycle data specified in
Table(s) A-10." **A close relative of the FDA terminating a recall on a reasonable assumption, and of that
regulation's Level E.** In all three **a regulator's non-participation is given a defined effect** rather
than left as an absence. **An assurance corpus asking "was this objective met?" must be able to answer "it
was deemed met, because nobody came".**

**A transition rule whose last condition is a speech act.** Five of the six criteria for continuing with
DO-178B are about processes, history and environment. The sixth: "**You do not intend to declare the
proposed software as having satisfied ED-12C/DO-178C.**" **Nothing in the engineering changes at that
boundary; the boundary is the assertion.** The same structure as FSC, where certification follows selling
with a claim, labelling or promoting and not handling; and as the DSCSA transaction statement, whose limbs
are about what the declarant knew. **Three traditions locate the regulated act in the statement rather than
in the conduct.**

**And the pair is inverted, which is the finding.** Item 86 recorded that for the NASA handbook and
MIL-HDBK-61A "the binding half of the pair is the half that is missing". **Here the binding half is free
and the guidance half is sold.** Not accidental: **a body that sells standards must sell the content; a
regulator that binds the public must publish the rule.** The two halves end up on opposite sides of a
paywall by the nature of the institutions. **The catalog can almost always obtain the half that says
whether something applies, and often not the half that says what it requires.**

### 90. SAE ARP4754A not obtainable; FAA AC 20-174 written as its neighbour (2026-09-24)

**The third of the four sold rows, and the same shape as item 89 with an edition problem on top.** SAE
sells ARP4754A, and sells the edition that replaced it. The row is recorded as
`not researched: not obtainable`, the third row to carry that reason. **No third-party copy was sought or
used.**

**The neighbour is held**: `catalog/sources/faa-ac-20-174.md`, research depth **`full`** — three pages,
read entire — text availability **`public`**. FAA Advisory Circular 20-174, 30 September 2011, status
confirmed **Active**. Rows 374 → 375; the gap count does not fall.

**A recognition frozen at an edition the publisher has retired, and extended somewhere else.** The circular
names "ARP 4754A ... dated December 21, 2010". **SAE's own free record lists that edition as Historical and
sells ARP4754B, dated 2023-12-20.** The circular has never been revised. The only statement connecting the
recognition to the new edition that we found is in the FAA's **Q3 2025 Transport Airplane Issues List**:
"**AC 20-174 addresses required aspects of ARP4754B.**" **The catalog already holds three standards that
normatively cite superseded editions of other standards. This one differs in kind, because the citing
document confers standing rather than borrowing it** — the superseded edition is the one unambiguously
recognised, and the current edition's standing rests on a sentence in a quarterly working list. **Asked
"which edition applies?", an assurance corpus cannot answer from the instrument that confers the status.**

**The obligation is asymmetric, and both halves wear the same token.** This circular is not mandatory, and
its issuer adds that it "**will not be bound by the terms of this AC**" if persuaded that following it would
not produce compliance. AC 20-115D carries the opposite half — not mandatory, but binding on the adopter
"in all applicable respects" — and, **checked in the text we hold, contains no release clause at all**.
**One series, two circulars: one binds the adopter completely and says nothing about the issuer, the other
binds the adopter not at all and releases the issuer expressly.** Both are `voluntary-guidance` with
`presumption-or-safe-harbour`, because that is the whole vocabulary. **The fourth-shape-of-obligation
finding, seen from the other end: non-bindingness has two parties and the token has one.**

**Precedence between instruments, typed, directional and scoped.** AC 23.1309-1 "will take precedence over
this AC **with regards to development assurance levels**"; and level assignments in other circulars "take
precedence over the application of SAE ARP 4754A, **Section 5.2**" — an advisory circular ordering itself
above a named clause of a document it does not publish. **This is gap three of
`docs/normative-sources-as-semantic-models-2026-09-24.md`, typed conditional relations between provisions,
arriving with all three qualifications at once.** `related_sources` is flat and unordered; it cannot say
that one document beats another on one topic, still less that it beats a clause.

**A floor on the output of somebody else's procedure.** ARP 4754A "should not be used to assign an
assurance level lower than what is specified in AC 23.1309-1". **The method stays the standard's and the
bound is the circular's.** The parameter and the procedure live in different documents issued by different
bodies, so **a corpus recording only that the standard assigns levels loses the constraint entirely.**

**Applicability withdrawn by a technique's track record.** The structured techniques are not required
"where traditional techniques have been shown to be acceptable for more traditional systems designs".
**Every condition token in the applicability model is a fact about the actor, the object, the activity or
the trigger; this is a fact about the history of a method's acceptance.** Nothing proposed — one instrument
does not earn a token — but it is the second sighting, after AC 20-115D's continuation criteria.

**Two circulars, one issuer, opposite defaults on the regulator's participation.** Here the certification
plan "requires FAA concurrence": nothing proceeds until the authority agrees. In AC 20-115D the
certification liaison objectives may be treated as satisfied when the FAA chooses not to be involved.
**The reference-ancestry analysis says agreement between one issuer's documents must be discounted;
disagreement between them carries no such discount**, and this is a disagreement about what follows when a
regulator says nothing.

**A live instrument pointing at a cancelled one, provable from what we hold.** Its reference list names
"AC 20-115B ... RTCA/DO-178B". The catalog holds AC 20-115D, which cancels AC 20-115C, which had cancelled
AC 20-115B. **A circular the FAA records as Active in 2026 sends its reader to a circular the FAA cancelled
in 2013, and to a standard superseded in 2011.** The reading: **staleness in a reference list is the normal
state of any instrument whose neighbours are revised on their own schedules, and treating a reference as
current because the citing document is current will be wrong more often than not.**

**A fourth access pattern, and it holds inside one page.** SAE's free record carries the full scope clause,
the issuing committee, the DOI, the page count and the whole revision history with dates — **enough to
decide whether this is the document you need and whether you hold the current edition, and nothing about
what it requires.** Beside ISO selling the document and giving away the vocabulary, FSC giving away the
document and forbidding reproduction, and INCOSE selling the document and publishing a reproducible summary
of its substance: **the identity and the boundaries are free and the content is sold.** Item 89 recorded
that split as running between institutions; **here it runs inside a single publisher's own product page.**

**And one honest subtraction.** The pack's inventory records its ARP4754A reading as **prior familiarity
plus a vendor summary fetched in session**, and the pack makes three terminology attributions to the
standard on that basis. **The standard cannot be obtained, so neither the pack nor this catalog has any
primary reading of it. No ARP4754A sense was added to `catalog/collisions.md`** under validation,
verification or requirement, and the register row now says so. **A collisions page carrying an unverified
vendor summary beside read primary text would be worse than one carrying nothing.** One sense was added:
**development assurance** under `## assurance`, from the circular itself — a property of the process that
produced a design, assigned per function and per item, aimed at development error, and **negotiated with
the authority rather than measured.**

### 91. IEEE 1012-2016 not obtainable; NRC RG 1.168 Rev. 2 written as its neighbour (2026-09-24)

**The fourth and last of the sold rows, and the third in a row with no free route to the source.** IEEE
sells IEEE Std 1012-2016 and sells the edition that replaced it. The publisher's free record gives title,
status, abstract, scope, purpose and dates; **the Definitions section is gated behind a sign-in, which was
not used, because creating an account is not something this wave does.** The row is recorded as
`not researched: not obtainable`, the fourth to carry that reason. **A copy sits on a university course
server and was not taken**, on the same ground as every other declined third-party copy of a sold document.

**Edition check.** IEEE Xplore gives IEEE Std 1012-2016 as **Superseded**, published **29 September 2017**,
and IEEE Std 1012-2024 as **Active**, published **22 August 2025**. **Both designations run about a year
ahead of publication**, because the year in an IEEE identifier is the approval year: "IEEE 1012-2024" could
not be read until August 2025, and a reader who dates the 2016 edition to 2016 is out by a year.

**The neighbour is held**: `catalog/sources/nrc-rg-1-168-rev2.md`, research depth **`full`**, text
availability **`public`**. NRC Regulatory Guide 1.168, Revision 2, July 2013, fifteen pages, read entire,
**together with the NRC's own periodic review memorandum of December 2023**. Rows 375 → 376; the gap count
does not fall. **It is a neighbour of a different edition, and that is said in the row as well as in the
entry**: the guide endorses IEEE Std 1012-**2004**.

**A third regulator endorsing a named edition its publisher has replaced — and this one has written down
that it knows.** The December 2023 periodic review decides "Revise", says "**The staff would like to
consider endorsing IEEE Std. 1012-2016, with potential exceptions and additions**", estimates the work at
"**Approximately .3 FTE**", expects a public-comment draft in nine to twelve months from fiscal year 2024,
and adds that "[t]hese plans are tentative and subject to change". **Nearly three years later the guide
stands unrevised.** This is **the first source in the wave that publishes a checkable prediction about its
own future conduct** — and the corpus has no way to record an obligation whose subject is the issuer.

**Endorsement with exceptions, worked out in full.** Of the eight informative annexes of IEEE Std 1012-2004
the NRC endorses two with named carve-outs and refuses five with stated reasons; it promotes five tasks the
standard calls optional into a minimum set; and it rejects one concept in one table of one annex. **Item 90
found the FAA ranking a circular above section 5.2 of a standard and called it gap three of
`docs/normative-sources-as-semantic-models-2026-09-24.md`. This is the same gap at full extent, a whole
table of typed relations.** Recording "RG 1.168 endorses IEEE Std 1012-2004" would be materially false:
more of the standard's informative material is refused than accepted.

**Non-bindingness with a remedy, which is new.** The wave holds five framings of optional obligation. This
is a sixth of a different order: **a procedure the regulated party may invoke against the regulator for
treating guidance as binding.** The staff "may not represent to the licensee that the licensee's failure to
comply with the positions in this RG constitutes a violation" unless the guide is in the licensing basis;
the guide names the forbidden staff conduct; a licensee "may file a backfit appeal"; and a footnote defines
voluntary as acting "without the force of a legally binding requirement". **Everywhere else in this corpus
non-bindingness is asserted. Here it is enforced, and the enforcement runs against the issuer.**

**Independence, decomposed and partly refused.** The guide attributes to IEEE Std 1012-2004 a **financial**
independence over budget, a **managerial** independence over schedule and a **technical** independence of
the verifier from the author, and reads the standard down: separation is organisational, not corporate, and
"this does not mean that a separate company should perform independent V&V". **And it rejects a fourth
form**: the standard's Annex C conditional independence is "not acceptable to the NRC staff". **Both are on
the collisions page now — and the second is the only place in the catalog where one source refuses to admit
another's sense as a sense at all.** The sense is filed under the regulator's name, not IEEE's, because the
standard was not read; the pack's own reading of the same three forms came from prior familiarity and a
search-result summary with an unreadable file, so what changed is that the attribution is now dated and
nameable.

**A standard realigning to a process model, visible from outside the paywall.** The free scope for the 2016
edition names "Agreement, Organizational Project-Enabling, Project, Technical, Software Implementation,
Software Support, and Software Reuse process groups"; the 2024 edition names "Agreement, Organizational
Project-Enabling, Technical Management, and Technical Process Groups". **`catalog/sources/iso-iec-ieee-15288-2023.md`
records exactly those four groups at clause 6.** So an abstract alone shows the edition our register names
sitting on the old structure and its successor moved onto the current one.

**And an endorsement pushing an industry away from the endorsed standard.** The review reports that a
committee "recently voted to explore the use of International Electrotechnical Commission (IEC) Standards
versus the use of IEEE-1012", because the guide fixes an integrity level the standard meant to be chosen
and the fixed level maximises the task count, which grows with each edition. **Nothing in this corpus
connects an endorsement to the adoption of the endorsed document, and this is the first source that reports
the connection running backwards.**

## Tradition 7 closed: systems engineering and requirements

**Seven interrupted rows, seven new entries — and only four of the seven sources were reached at all.**
Entries: the NASA Systems Engineering Handbook, MIL-HDBK-61A(SE), ISO/IEC/IEEE 29148:2018 and the INCOSE
Guide to Writing Requirements. **Three rows are recorded `not obtainable`** — RTCA DO-178C, SAE ARP4754A
and IEEE 1012-2016 — each with a free neighbour written beside it: FAA AC 20-115D, FAA AC 20-174 and NRC RG
1.168 Rev. 2. ISO/IEC/IEEE 15288:2023 was already held.

**This is the least well evidenced tradition of the wave, and the reason is money.** Not one of the seven
was read in full. NASA: four sections of a handbook. MIL-HDBK-61A: one section, from a public mirror of an
uncopyrighted United States Government work. 29148: the whole terms clause and nothing else, after
accepting a browsing-platform gate. INCOSE: the publisher's own free Summary Sheet, which is expressly
reproducible. The other three: not obtained, and what is recorded about them is somebody else's account.
**The wave's rule that a secondary reading is labelled at the point of use has done more work in this
tradition than in the previous six combined.**

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, one strongly and one with a discount.** The strong one: **a regulator's
recognition instrument names an edition by date, and therefore cannot follow the standard it recognises.**
The FAA names ARP4754A of December 2010, retired in 2023. The NRC names IEEE Std 1012-2004, retired in 2017
and again in 2025. **Two regulators, two sectors, no shared upstream**, which is the kind of agreement
`docs/reference-ancestry-analysis-2026-09-20.md` says is not discounted. And it is structural rather than
careless: **precision about the edition is exactly what prevents the reference from tracking it.** The
discounted one: **rigour graded by an assigned level** — DO-178C software levels, ARP4754A's FDAL and IDAL,
IEEE 1012's four software integrity levels, IEC 61508's safety integrity levels, four issuers and four
names for one structure. **They share an intellectual upstream in the safety-integrity movement, so the
agreement is discounted**, and two of the four are known to this catalog only through a regulator's
account of them.

*Only look equivalent?* **Yes, in four places, three of them now on the page.** `independence` — a
different person than the author, against three named axes with an organisational rather than corporate
test, against a conditional form one regulator refuses to admit. `assurance` — **development assurance**
added as an eighth sense: a property of the process that produced a design, assigned per function and per
item, aimed at development error rather than failure behaviour, and negotiated with an authority rather
than measured. The four words for a graded level went to **the watched list** rather than to a section,
because only two of the four are described in entries and both descriptions are second-hand. And
`validation` and `requirement` were **deliberately left alone**: the pack asserts three ARP4754A senses
and one IEEE 1012 sense from vendor and search-result summaries, and **an unverified secondary reading
beside read primary text would make the collisions page worse, not fuller.**

*A missing distinction revealed?* **Yes, four.** **An obligation has two parties**: AC 20-174 binds the
adopter not at all and releases the issuer expressly, AC 20-115D binds the adopter completely and says
nothing about the issuer, and both are `voluntary-guidance` with `presumption-or-safe-harbour` because
that is the whole vocabulary. **Non-bindingness can carry a remedy**, and once it does it is a different
kind of statement. **Relations between provisions are typed, directional, scoped and finer than the
document** — the FAA above a named clause, the NRC annex by annex. And **a requirement has an owner, a
method, a lead and a level, and a catalog entry has none of these**, recorded independently from NASA's
seven-field table and INCOSE's sixteen starred attributes, **which makes it settled**: an entry describes
and a requirement commits.

*Representational, vocabulary-only, or domain-specific?* **Two are representational.** `obligation_basis`
carries one token per source and real instruments bind different parties to different extents, which is a
fact about instruments and not about wording. `related_sources` is a flat unordered neighbour list, and
the relations this tradition met have a direction, a scope, a granularity and a reason. **The rest is
vocabulary**, and the owner-method-lead-level finding is about the difference between a catalog and a
commitment, which is a boundary the repository already keeps.

*Challenges an invariant or a pack assumption?* **Three.** ISO/IEC/IEEE 29148:2018's dated normative
reference is to ISO/IEC/IEEE 15288:2015 while this catalog holds the 2023 edition — **the third standard in
the wave found citing a superseded edition, and the first provable from the catalog's own holdings.** FAA
AC 20-174, recorded Active in 2026, sends its reader to AC 20-115B, which the catalog can show was
cancelled in 2013 by way of AC 20-115C. And **the pack rests three terminology attributions on a vendor
summary and one on a search-result summary**, which this tradition could confirm for none of them; the
register rows now say so.

*Enough to change or introduce a pack?* **No.** Two collision bullets under `independence`, one new sense
under `assurance`, one watched term, and two representational absences recorded as absences. **The
intermediate representation named in `docs/standards-as-assurance-machinery-assessment-2026-09-20.md` —
objectives, activities, evidence — now has two independent regulatory confirmations, the FAA describing
DO-178C in exactly those three words and the NRC describing IEEE 1012's graded task sets. That is evidence
about the sources. The profiles rule still binds and nothing was built.** Nothing in `src/` or in any pack
was changed.

## Backlog resumed, tradition 8: legal evidence and adjudication

**Ten interrupted rows**, all from `legal-evidence-adjudication.md`, in the register's own order: the
United States Federal Rules of Evidence, the Rome Statute, the ICC Rules of Procedure and Evidence, the IBA
Rules on the Taking of Evidence, the German ZPO, the French Code of Criminal Procedure, CPR 52.21, Ladd v
Marshall, In re H (Minors) and In re B (Children). **Article 6 ECHR is already held as a neighbour.**

### 92. United States Federal Rules of Evidence (2026-09-24)

`catalog/sources/us-federal-rules-of-evidence.md`, research depth **`partial`**, text availability
**`public`**. **Free, and it took two carriers to read it properly.** The rules were read in the House
Committee on the Judiciary's committee print **Federal Rules of Evidence, December 1, 2025**, which carries
**no notes**; the advisory committee and congressional notes were read in the **United States Code, 2024
edition, Title 28 Appendix**, from the Government Publishing Office. **All nine cited rules in full**, with
rule 402, and the notes to 401, 402 and 301 in full and the 2023 note to 702 in full. **No commercial or
university carrier was used for any quotation**, which matters because the pack reached this source through
one.

**Edition work, and it paid.** The December 2025 and December 2024 prints were compared line by line:
**no rule was amended in 2025**, and the only textual difference is "10 Years" becoming "10 YEARS" in the
heading of rule 609(b). **But two of the nine rules are in the amendment pipeline.** The Administrative
Office's pending-amendments page lists **Evidence Rule 801 for 1 December 2026** — ten weeks from today,
already through the Supreme Court and before Congress — and **rules 104 and 902 for 1 December 2028**. The
same page records that projected amendments "can be delayed for various reasons or withdrawn entirely",
and gives the instance in the same paragraph: rule 609's amendments were withdrawn before the Judicial
Conference met in September 2026.

**And the change lands where the pack leans hardest.** The rule 801 amendment "eliminates the requirement
that a prior inconsistent statement is admissible over a hearsay objection only if it was given under
penalty of perjury". **Fable 5 of the pack, the witness who takes back earlier testimony, reads both
statements as evidence** — true under this text only where the earlier statement was sworn at a proceeding
or deposition, and true generally from 1 December 2026. **The sharpest instance the wave has produced of
why an entry records an edition and a date: the same sentence about the same source is false before a date
and true after it, and the date falls inside the catalog's own lifetime.**

**The pack's central attribution is confirmed.** Its inventory credits the note to rule 401 as the direct
source of principle 2, and the note says, in the Government Publishing Office's text: "Relevancy is not an
inherent characteristic of any item of evidence but exists only as a relation" — "between an item of
evidence and a matter properly provable in the case". **This is the strongest single sentence in the
catalog for a position the repository already holds** — authority is contextual to the proposition, not a
ranking of speakers — **arrived at by an unrelated tradition two centuries older.** Evidence about a legal
tradition, not a licence to cite law as method.

**A drafting body that examined a word and refused it.** The same note takes "fact that is of consequence
in determining the action" from the California Evidence Code because it avoids "the loosely used and
ambiguous word 'material'". **`catalog/collisions.md` exists because sources use one word for several
things; this is a source that watched that happen and legislated around it**, and the `## materiality`
section had nothing but bodies defining the word. **The pack's materiality row takes the word from a
tradition that refused it.**

**An official note that argues against the enacted text, printed beneath it.** Rule 301 gives the burden of
production only and says expressly that it does not shift persuasion. **Its advisory committee note argues
for the opposite**, rejecting the bursting-bubble theory and asking for a shift in the burden of
persuasion; the House report explains the intermediate rule it substituted; the Senate report explains the
clause it then deleted. **Four positions on one concept, published as one document, nothing overwritten.**
That is the repository's own rule that corrections supersede and never overwrite, applied by a legislature
to its own reasoning — **and it is a trap, because a reader who treats authoritative commentary as a gloss
on authoritative text gets this rule backwards.**

**"Presumptions are not evidence, but ways of dealing with evidence."** Ten words from the Senate report,
quoting the joint rules committees, now under `## evidence`. **A device that changes who must prove what
is not an item in the record.** The corpus has the same distinction unnamed: a bearing in
`src/reconnaissance` that lifts a proposition's standing is machinery over evidence and not a piece of it,
and `docs/assurance-experiment-01-2026-09-20.md` found agents steering bearings to control standing —
**which is exactly the confusion the House amendment made and the Senate deleted.**

**An absence is evidence only against a background of expected presence — and the absence must be found by
looking.** Rule 803(7) admits the absence of a record to prove the matter did not occur, but only where "a
record was regularly kept for a matter of that kind"; rule 803(10) requires evidence that "a diligent
search failed to disclose" a public record. **`src/library` carries kinds of absence from a single lineage
and `src/scenario` lets the machinery rather than the domain classify an absence.** Here is an unrelated
corpus with the same distinction and **two conditions the library does not state**: that the absence means
nothing unless the practice would have produced a presence, and that **the absence is a finding produced by
a described act of searching rather than a state read off the data.** The second is the one the repository
is missing — nobody records who looked.

**Authenticity as sufficiency against the proponent's own claim.** Rule 901(a) does not ask whether an item
is genuine; it asks for "evidence sufficient to support a finding that the item is what the proponent
claims it is", and the note makes authentication "a special aspect of relevancy" rather than a separate
gate. **A fourth sense on the `## authenticity` page, and the only one in which nothing is authentic until
somebody has said what it is.** Beside it, rule 901(b)(9): "Evidence describing a process or system and
showing that it produces an accurate result" — **1975, one line, and it is what `src/kernel`'s derived
values do**, with the advantage of naming who must produce the showing.

**Reliability is lower than correctness, and an opinion may not outrun its basis.** Rule 702's 2023 note
holds both: "The evidentiary requirement of reliability is lower than the merits standard of correctness",
and "each expert opinion must stay within the bounds of what can be concluded from a reliable application"
of its basis and method. **The second is the defect `docs/assurance-experiment-01-2026-09-20.md` recorded
as having escaped both blind derivations — a sentence stronger than the proposition it cites — stated as a
rule of law with a judge to enforce it.**

**An amendment whose stated purpose is that the text already meant this.** "These rulings are an incorrect
application of Rules 702 and 104(a)." **The text changed and the law did not.** `versions` can record that
an edition was superseded; it cannot record that the supersession was a clarification rather than a change,
and the difference decides whether a conclusion reached under the older text is still good.

**The gate runs on different rules from the thing it gates.** Rule 104(a): deciding whether the rules of
evidence admit something, "the court is not bound by evidence rules, except those on privilege". **A
meta-level exemption the catalog has not met before, and argued from necessity** — an item offered and
objected to must be examined before anyone can say whether it comes in. **The repository has the same
structure and has never named it**: the validator that decides whether an entry may be published is not
itself an entry.

**Four collision bullets**, under `## evidence`, `## fact`, `## materiality` and `## authenticity`.
**Nothing in `src/` or in any pack was changed.**

**A note on the shared repository.** A concurrent session added three entries on another track while this
item was open and recounted the register's coverage block. **Item 92's arithmetic was re-anchored to the
file as it stood rather than to the previous checkpoint's numbers**, which is what the wave's rule about
verifying repository state rather than copying numbers is for. That session's own count of rows cited by no
pack (82, authored) and the validator's derivation (83) differ by one, and its paragraph says the earlier
difference "was not traced"; **that is its accounting and was left alone.**

### 93. Rome Statute of the International Criminal Court (2026-09-24)

`catalog/sources/rome-statute-icc.md`, research depth **`partial`**, text availability **`public`**.
**Free twice over, and the second copy was used to check the first.** The reading copy is the ICC's own
publication; **its front matter says it is "an informal consolidated version" reflecting the regime for
States Parties "which have ratified all the amendments"**, so it was not relied on alone. The checking copy
is the depositary's **certified true copy**, chapter XVIII-10 of the United Nations Treaty Collection.

**All five articles were compared mechanically, word by word.** Articles 66 and 74 are identical; articles
69, 81 and 84 differ only where the scan of the authentic copy misread a character — "acguittal",
"juages", "(c}". **No substantive difference in any of the five.** This is the first item in the wave where
a publisher's consolidation has been verified against the authentic text for the provisions actually
relied on, and it is what `catalog/fetch-policy.md` rule 2 has been asking for since it was written.

**There is no single text of this treaty in force, and the publisher says so.** A consolidation reflecting
the regime for a party that ratified everything is **a text applicable to a hypothetical party**. The
depositary record then carries **C.N.80.2024, "Amendment to Article 39"**, which the consolidation predates,
and the consolidation still carries article 124, which a 2015 amendment would delete. **The catalog's
`versions` model runs on one axis, time. Here the applicable text varies by party as well as by date, and
no field can say so.**

**The strongest provenance finding the wave has produced, and it is a footnote.** The depositary's status
page carries the United States' communication of 5 November 1998: "The text before the Conference was
contained in A/CONF.183/C.1/L.76 ... **The text which was issued as a final document, A/CONF.183/9, is not
the same text.**" At least three changes are "arguably substantive"; articles 12, 93 and 124 are named; and
any question of interpretation, it says, "should be resolved consistent with ... the text that was actually
adopted". **The objection was neither accepted nor rejected. It was attached to the treaty and published
with it, permanently**, beside six proces-verbaux of rectification of the authentic texts. **The identity of
a document is itself a contested, dated and evidenced matter, and a corpus that stores "the text" of a
source without storing which text is storing a conclusion.**

**A tribunal that may go and get what nobody offered.** Article 69(3): the Court "shall have the authority
to request the submission of all evidence that it considers necessary for the determination of the truth".
**The Federal Rules of Evidence, read in item 92, have no such provision.** Two instruments of the same
kind, and one of them is responsible for completing the record. **"Is the evidence sufficient?" is a
question about the parties in one world and about the tribunal in the other.**

**Evidence excluded for reasons that are not about its truth.** Article 69(7) has two disjunctive limbs:
the violation "casts substantial doubt on the reliability of the evidence", **or** admission "would be
antithetical to and would seriously damage the integrity of the proceedings". **A perfectly reliable item
can fail on the second.** The nearest thing here is the reconnaissance refusal of an evidence record with
an INFERRED method — a refusal not because the content is wrong but because admitting it would corrupt what
the machinery means.

**Submitted is not enough; it must have been discussed.** Article 74(2), the pack's principle 5, reads
"evidence **submitted and discussed** before it at the trial". **Nothing in this repository distinguishes a
proposition that was considered from one that merely exists in the model.** The gap register records what a
screen could not answer; it does not record what the model held and nobody looked at. **A corpus can be
complete and still rest on material nobody ever engaged with, and this source treats that as a defect of
the decision rather than of the record.**

**One document carrying the disagreement, for the second time in two items.** Article 74(5): the Trial
Chamber issues **one** decision, and where there is no unanimity it contains the views of the majority and
the minority. Item 92 found the Rule 301 annotations carrying the Supreme Court's draft, the House's
substitute and the Senate's deletion beside the enacted text. **Two unrelated legal traditions, read in the
same week, both choosing to carry dissent inside the authoritative artefact** — which is this repository's
rule that corrections supersede and never overwrite, and that a contradiction is never weighed away.
**Convergence about the form of a record rather than about a vocabulary.**

**Finality granted, then qualified three ways, and only one is about missing evidence.** Article 84 reopens
a final judgement on new evidence; on the discovery that decisive evidence relied on "was false, forged or
falsified"; or on serious misconduct by a judge who sat. **Three different objects attacked: the
completeness of the record, the integrity of an item in it, and the integrity of the decider.** The second
is the sharp one — **nothing new about the world is learned, only that something already relied on was
never true** — and the catalog's corrections vocabulary treats that as a change to a value rather than as a
defeat of everything resting on it.

**A review right with two parties and different grounds for each.** Article 81 gives the Prosecutor three
grounds and the convicted person four, the fourth being any ground affecting "the fairness or reliability
of the proceedings or decision". **Item 90 recorded that an obligation has two parties and one token; this
is the same shape on the review side.** Deliberately **not** put on the collisions page: `## review` is a
page about kinds of review, and asymmetric standing is not another kind.

**And a gate the decider may not fully reason about.** Article 69(8) bars the Court from ruling on the
application of a State's national law when deciding on evidence that State collected. **A decision has to
be reached with a relevant question placed out of bounds** — structurally the same as `src/inquiry`'s
refusal to let knowledge evidence bear on a target proposition, with a jurisdictional rather than an
epistemic reason.

**What the pack took a part of.** All four of its attributions are confirmed against the certified true
copy — the second confirmation in this tradition. But its appeal row names three grounds where article 81
gives the convicted person a fourth; its revision row names new evidence where article 84 has two further
grounds; and its principle 5 quotes one of the three constraints article 74(2) stacks. **Three collision
bullets**, under `## evidence`, `## fact` and `## finality`. **Nothing in `src/` or in any pack was
changed.**

### 94. ICC Rules of Procedure and Evidence (2026-09-24)

`catalog/sources/icc-rules-of-procedure-and-evidence.md`, research depth **`partial`**, text availability
**`public`**. **The pack reported an access error on this document; it was not reproduced.** The Rules open
without difficulty from the Court's publication page. **What did go wrong was subtler and would have gone
unnoticed.**

**Three printings, and the two that answer a guessed file name are stale.** `Rules-of-Procedure-and-Evidence.pdf`
returns the 2019 printing and `Rules-of-Procedure-and-Evidence-Dec-2022.pdf` the 2022 one; both return HTTP
200 and neither is current. **The current text, ICC-PIOS-LT-03-007/26_Eng of February 2026, is reachable
only from the publication page.** All three were kept and rules 63, 64, 68 and 69 were extracted from each,
normalised and compared word by word: **identical in all three.** Rules 63, 64 and 69 carry no amendment
footnote at all; rule 68 carries one, from 2013.

**And the comparison surfaced a rule that did not exist.** **Rule 69 bis, "Judicial notice of adjudicated
facts in final judgments", inserted by resolution ICC-ASP/22/Res.1 in December 2023** — absent from the 2022
printing, present in the 2026 one, sitting directly between two rules the pack cites. **Had the entry been
written from the file name that answered first, it would have recorded a seven-year-old printing as current
and would not have contained this rule at all.** That is now a method note in the entry.

**Rule 69 bis is the most complete specification in this catalog of when a finding may be carried from one
context into another.** A finality condition; a subject-matter exclusion; **seven quality conditions**; a
right of challenge; and an express statement that the noticed fact is still weighed with everything else.
**This repository has the same problem and no such specification** — reconnaissance propagates along
bearings, the catalog reuses a reading of one source inside another, and neither says on what conditions a
conclusion may be lifted out of the context that produced it.

**Three of the seven conditions are things this wave has been unable to state.** The fact must be "taken as
formulated ... and not differing in any substantial way from the formulation of the original judgment" —
**the defect `docs/assurance-experiment-01-2026-09-20.md` recorded as escaping both blind derivations, a
sentence stronger than its cited proposition, written as a condition of admissibility.** It must "not be
unclear or misleading **in the context in which it is placed in the requesting party's motion**" — **a fact
can be true, correctly quoted, and still refused because of where it has been put**, and nothing in this
corpus can express a defect that lives in the placement rather than in the proposition. And it must
"[not] contain characterizations of an essentially legal nature" — **a typed boundary between a finding and
a characterisation of it.**

**Two adjacent rules, one creating establishment by consent and the next forbidding its export.** Rule 69
lets the parties agree a fact is not contested and the Chamber may then consider it proven. Rule 69 bis(3)(g)
excludes from judicial notice any fact "not based on an agreement between the parties to the other
proceedings". **The same sentence is usable here and not there, because of how it came to be accepted** —
a scoping rule about the *ground* of a proposition rather than its content. The kernel records how a value
was derived; **nothing records that a derivation method limits where the value may be reused.**

**And the parties' agreement is defeasible by people who are not parties to it.** Rule 69's exception is
"the interests of justice, in particular the interests of the victims".

**Free assessment, and what it is free assessment of.** Rule 63(2) gives the Chamber authority "to assess
freely all evidence submitted **in order to determine its relevance or admissibility**". **The freedom is
exercised at the gate.** The pack's standpoint sentence credits this rule for free assessment of evidence
by a tribunal that rules on admissibility, relevance, materiality and weight; **the rule as written is
narrower than the sentence it was used for**, and the civil-law free-evaluation tradition the pack
contrasts is about reaching conviction on the facts, which is a different act.

**A rule forbidding a rule.** Rule 63(4) does not say one witness suffices; it says a Chamber may not
**impose a legal requirement** that corroboration is required. **Item 92 found the same shape in Federal
Rule 104(a)**, where the rules of evidence do not bind the decision whether the rules of evidence admit
something. **Two unrelated procedural systems reserving a layer where the ordinary rules do not operate**,
once to free the gate-keeping decision and once to stop a gate being built.

**Interference converts unavailability into a ground of admission.** Under rule 68(2)(d) a statement comes
in **because** somebody stopped the witness testifying. **Every other admissibility condition in this
tradition is about the item or the process that produced it; this one is about the conduct of a third party
who wanted it excluded.**

**An attestation that may not add anything.** "Accompanying declarations may not contain any new
information", and their validity depends on a witnessing person recording that the declarant was told what
happens if the contents are false. **A declaration confirms and does not assert, and a declaration that
asserts is defective as a declaration** — the boundary the assurance experiment recorded as escaping, drawn
here in the instrument.

**Excluded evidence must not be considered, which is a duty and not a mechanism.** Rule 64(3) states it
flatly, and rule 64(2) requires reasons for every evidentiary ruling to reach the record. **In a court
without a jury the decider must read it, say in writing why it is out, and then not use it.**

**And a document drafted not to repeat its parent.** "[C]are has been taken to avoid rephrasing and, to the
extent possible, repeating the provisions of the Statute." **So its silence about a matter is not evidence
that the matter is unregulated**, and `catalog/fetch-policy.md` rule 3, fetch the provision and not the
document, meets the case where a provision cannot answer a question by itself.

**Two collision bullets**, under `## fact` and `## finality`. **Nothing in `src/` or in any pack was
changed.**

### 95. IBA Rules on the Taking of Evidence in International Arbitration 2020 (2026-09-24)

`catalog/sources/iba-rules-of-evidence-2020.md`, research depth **`partial`**, text availability
**`public`**, **type recorded as ambiguous**. **The pack reported that the PDF could not be parsed; it was
not reproduced.** The publisher's own file converted to text on the first attempt and article 9 was read in
full, all eight sub-rules, with the Preamble, the Definitions and the Foreword. **That is the second row in
two items where a reported access problem turned out not to exist**, and in both cases the real defect was
elsewhere.

**Free to obtain and forbidden to reproduce.** "All Rights Reserved" and no part "may be reproduced or
utilized in any form or by any means" without written permission. **The FSC pattern, not the ISO one**, and
the entry says so and keeps every quotation short and attributed.

**Two litigation traditions, one page, and they disagree about whether "material" is a usable word.** Item
92 recorded the drafters of the Federal Rules choosing "fact that is of consequence in determining the
action" precisely to avoid "the loosely used and ambiguous word 'material'". **Article 9.1 makes
materiality one of four things an arbitral tribunal determines, and article 9.2(a) draws the distinction the
American drafters said could not be drawn: relevance is to the case, materiality is to its outcome.**
Both are right about their own institution — a rule-bound court with a jury needs one admissibility
question; a tribunal that admits almost everything and weighs it needs a word for "bears on the result"
that is separate from "bears on the subject". **The `## materiality` section now holds the two ends of a
genuine disagreement, which no other pair on that page does.**

**Three unrelated issuers, three mechanisms, one consequence: the current edition is not a property of a
document.** Item 90: a regulator's recognition names an edition the publisher retired, so the superseded
edition is the one with certification standing. Item 93: a treaty whose applicable text depends on which
amendments a party ratified. **Item 95: which edition governs is fixed by the date the parties agreed to
apply the Rules, and the publisher states that the 2010 edition remains applicable to agreements made in
its window.** No shared upstream between the FAA, the ICC's depositary and the IBA. **"Current" is a
function of a relationship, not an attribute of a text**, and `versions` records a status and a date per
edition and cannot say for whom a superseded edition is still in force. **This is now the strongest
convergence finding of tradition 8, and it rests on three witnesses.**

**And this source hands the adopter the pin.** The Foreword recommends adopting the Rules "as current on the
date of [this agreement/the commencement of the arbitration]", **making the parties choose the date rule**
— while the Definitions define the Rules as including future revisions. **The instrument declares itself a
moving target and supplies the machinery for fixing it**, which is what `docs/adoption.md` does with a
pinned release. Convergence recorded; nothing adopted.

**A door you may walk half through.** Preamble 2 permits adoption "in whole or in part", variation, and use
as guidelines only. **The exact inverse of the structure summarised at item 89** — 21 CFR Part 7, FSC,
MIL-HDBK-61A and AC 20-115D, "a door you need not walk through, and no way to walk halfway through it".
**Here partial adoption is the expected case**, because the Rules exist to serve parties from different
legal traditions. **Optionality is not one thing, and the wave now holds both poles from named sources.**

**Two kinds of absence, and this is the second one.** Item 92 recorded Federal Rules 803(7) and 803(10):
the absence of a record proves the matter did not occur, where records of that kind were regularly kept and
a diligent search was made. **Articles 9.6 and 9.7 are a different animal: the absence is a party's failure
to produce, and it licenses an inference against that party, not a finding about the world.** Evidence
about reality against evidence about a litigant, with different defeaters — a diligent search in one, a
satisfactory explanation or a timely objection in the other. **`src/library`'s kinds of absence do not
distinguish them.**

**An obligation that is mandatory and a trigger that is discretionary.** Article 9.2 instructs the tribunal
to exclude, and three of its seven grounds bite only where the tribunal "determines [them] to be
compelling". **No choice once the ground exists, and the whole choice about whether it exists.** Third
shape in tradition 8 where the interesting fact is inside the rule rather than about it, after the Rome
Statute's asymmetric appeal grounds and the RPE's rule forbidding a rule.

**Three of seven grounds are about the cost of getting evidence rather than about the evidence** —
unreasonable burden, loss or destruction shown with reasonable likelihood, and procedural economy. **No
other source in this catalog treats the expense of obtaining a fact as a reason it may not be
established.**

**Privilege by expectation, and privilege levelled between parties.** Article 9.4(c) weighs "the
expectations of the Parties and their advisors at the time the legal impediment or privilege is said to
have arisen" — this repository's rule that a decision is judged against what was visible, applied to a
privilege. And 9.4(e) lets the tribunal adjust for "fairness and equality as between the Parties,
particularly if they are subject to different legal or ethical rules". **Nothing in the corpus can express
a standing adjusted for the sake of symmetry with another party's standing.**

**Three graduated responses to conduct, and only one is about the evidence.** Exclusion removes the
material; the adverse inference converts silence into a finding against the party; article 9.8 leaves both
alone and moves the costs. **A corpus that models only what is in the record cannot see the third**, and
it is the one that reaches bad faith which did not succeed in keeping anything out.

**One collision bullet**, under `## materiality`. **Nothing in `src/` or in any pack was changed.**

### 96. German Code of Civil Procedure, the thirteen cited sections (2026-09-24)

`catalog/sources/german-zpo-evidence-sections.md`, research depth **`partial`**, text availability
**`public`**. **Free and official in two languages, and the two are thirteen years apart.**

**The official English translation stops at 10 October 2013.** The page says so, and adds that the German
documentation may be more current, with a link for comparing them. **The German text is current to 22
December 2025**, with a further notice that amendments of 20 May 2026 are "textlich nachgewiesen,
dokumentarisch noch nicht abschließend bearbeitet" — textually evidenced, documentarily not yet finally
processed. **A publisher separating the law, its own consolidation of the law, and amendments it has
recorded but not yet worked in: three states where `versions` has one.** Item 93 found a consolidation
that was behind its depositary and did not say so; **this one says so on every page, which is the better
practice and the one the corpus has no field for.**

**All thirteen sections were read in both and compared.** No substantive divergence. **The finding is not
that translations are unreliable — it is that the reliability of this one, for these provisions, was a fact
that had to be established and could have gone the other way.** The pack read summaries and confirmed
section 286 through a secondary source; a corpus recording "the official English translation" as its source
records a carrier, not a date.

**Free evaluation is the default and rules of evidence are the exception, named one by one.** Section
286(2) binds the court to statutory rules of evidence "only in the cases designated in the present Code",
and sections 415 to 418 are four of those cases. **The Federal Rules are arranged the other way round.**
These are not two answers to one question: **where the decider is a professional judge who must give
reasons, the rules can be exceptions; where the decider is a jury that gives none, they have to be the
default.** Section 286's second sentence makes the link — the judgment sets out the reasons that led to the
conviction, **so the freedom is paid for with an obligation to explain.**

**The losing position in the American legislative history is the enacted position here.** Item 92 recorded
that the advisory committee's note to Federal Rule 301 argued for presumptions shifting the burden of
establishing non-existence, and that Congress refused it. **Section 292 is the refused rule: a statutory
presumption is met by proof of the opposite.** The pack records the contrast between traditions; **what it
does not have is that the American drafters agreed with the German rule and were overruled**, so the
disagreement runs inside one tradition as well as between two.

**A third kind of absence, and the strongest of the three.** Item 92: the absence of a record proves the
matter did not occur, where records of that kind were kept. Item 95: the absence of a production licenses
an inference against the party. **Section 138(3) is neither — a fact not expressly disputed "[is] to be
deemed as having been acknowledged".** No inference, no weight; **the absence substitutes for proof.**
Three absences, three effects: a conclusion about the world, a conclusion about a litigant, and the
disappearance of the question. **`src/library`'s kinds of absence distinguish why something is missing and
not what its missing does.**

**A rule about what a party is not permitted to be ignorant of.** Section 138(4) allows a declaration of
lack of knowledge "only where this concerns facts that were neither actions taken by the party itself, nor
within its ken". **Ignorance bounded by your own agency and your own perception.** The reconnaissance model
records what is unknown, who could settle it and what it blocks, **and has no notion of an unknown a
particular party is disqualified from having** — which is the same structure as asking an operator about its
own configuration.

**Res judicata attaches to the decision and not to the findings — the exact inverse of item 94.** Section
322 gives judgments legal validity "only insofar as" the claim or counterclaim was ruled on. **ICC rule 69
bis is machinery for carrying adjudicated facts between proceedings on seven conditions; German civil
procedure does not let findings of fact travel at all.** Two systems, opposite answers to one question:
does a finding survive the case that produced it? **For this repository the question is live and
unanswered, and having both poles named is worth more than either alone.**

**Documents that prove things by their class.** Sections 415 to 418 give four classes **full proof** of four
different things, and differ in whether counter-proof is admitted: two admit it, one admits it subject to
Land law, **and two say nothing at all.** The inverse of Federal Rule 901(a), where a document is worth
whatever its proponent can show it to be. And **section 418(3) withholds full proof where the certifying
authority did not perceive the facts itself** — a third axis for `## provenance`, beside origin and
custody: **whether the attesting party observed what it attests.**

**Eight ways to defeat a final judgment, and five need a conviction first.** Section 581 conditions the
first five grounds of section 580 on a final and binding criminal conviction, or on criminal proceedings
being impossible for reasons other than lack of evidence. **The defeater of one adjudication is itself an
adjudication, and the party must wait for it.**

**And the sparsest definition of a fault in the corpus.** Section 546: "The law is violated where a legal
norm has not been applied, or has not been applied properly." **Two failure modes and nothing else** —
sparse because everything else has been moved elsewhere, not avoided.

**Two collision bullets**, under `## evidence` and `## finality`. **Nothing in `src/` or in any pack was
changed.**

### 97. French Code of Criminal Procedure, article 353 (2026-09-24)

`catalog/sources/french-cpp-article-353.md`, research depth **`partial`**, text availability
**`public`**. **The pack's reported access error is real and reproduces — the first time in tradition 8
that one has.** Legifrance answers every machine request, including for its own `robots.txt`, with a
security check. **The browser pane reached the same check and was not driven through it: this wave does not
complete bot-detection challenges.**

**The same administration publishes the same text openly, and that is how it was obtained.** DILA's **LEGI
open dataset**, base file of 13 July 2025, **1.1 GB, streamed and filtered in a single pass without being
written to disk**. Three passes were needed — the first two matched other statutes that use the phrase, and
the superseded version — and the third returned all three versions of article 353 with their metadata.
**`text_availability` records whether a text is public and cannot record that it is public through one
door and closed through another.** That asymmetry, inside one publisher's own distribution of one text, is
why the pack fell back to summaries for an article of law that is entirely free.

**The finding is the first clause of the instruction.** Since **1 January 2012** the text read aloud to a
French assize court before it retires begins: "**Sous réserve de l'exigence de motivation de la décision**,
la loi ne demande pas compte ... des moyens par lesquels ils se sont convaincus". **The two-century-old
denial that the law asks how judges were convinced now opens by subordinating itself to a duty to give
reasons.** The rest is unaltered, and the addressee changed from "les juges" to "chacun des juges et jurés
composant la cour d'assises". **The legislature neither rewrote the instruction to fit the new duty nor
dropped it; it stacked a condition in front of a denial.** This repository's rule is that corrections
supersede and never overwrite and that a contradiction is never weighed away — **here a legislature does
exactly that inside one sentence that is read aloud in court.**

**A constitutional court explaining why reasons were excluded, four months before they were required.**
Decision 2011-113/115 QPC of 1 April 2011 upholds the article because the legislature intended the verdict
to "exprime directement l'intime conviction des membres de la cour d'assises" — **reasons would come between
the conviction and its expression, and the directness was the point.** Decision 2011-635 DC of 4 August 2011
then upholds the new article 365-1 requiring reasons. **Neither decision is wrong and the law changed
between them: the same court, the same year, gave a reason for having no reasons and then approved having
them.**

**The price of free conviction, paid differently in two civil-law systems.** Item 96: ZPO section 286 grants
free evaluation and requires in the same breath that the judgment set out the reasons — **the freedom is
paid for with an obligation to explain.** French assize procedure granted the same freedom and paid,
on the Council's own account, **with orality, contradiction, a fixed question structure and a qualified
majority.** Two systems, one freedom, two currencies; **only since 2012 has France also paid in the German
one.**

**And item 93's finding, in another language and to the opposite use.** "[L]es magistrats et les jurés ne
forgent leur conviction que sur les seuls éléments de preuve et les arguments contradictoirement débattus"
is Rome Statute article 74(2)'s "submitted and discussed". **There it is a condition on the decision; here it
is the constitutional substitute for explaining the decision.** Two unrelated systems reach the same
constraint and put it to opposite work — **the strongest evidence yet that "submitted and discussed" is a
real distinction and not a drafting habit**, since it carries weight in a system that never writes it down.

**A standard that is a state of a person.** "Avez-vous une intime conviction ?" is not a threshold on
evidence; the instruction expressly denies that the law prescribes rules of sufficiency. **The pole at
which the standard has no object other than the person applying it.** Deliberately **not** added to
`## confidence` or `## uncertainty`: **one source is a precedent and not a sense**, and what would settle
it is a second system stating a standard in the same form.

**Reasons that enumerate rather than justify, and only on one side.** Article 365-1, as the Council quotes
it, requires "l'énoncé des principaux éléments à charge ... qui ont convaincu la cour d'assises". **What
must be written is what persuaded, not why it sufficed**, and only the items against the accused. **Closer
to an explanation attached to a derived value than to a reasoned judgment.** The article itself was not
read, and the entry says so.

**A version record that carries its own reason for changing.** The LEGI record types the 2023 change as a
**relocation**, not an amendment: the words did not move, the article did. **`versions` records an edition,
a status, a date and a note, and has no field for what kind of change it was** — and an entry saying
"amended 2023" would have been wrong in a way nobody could check without the data.

**No collision bullet**, by decision rather than omission. **Nothing in `src/` or in any pack was
changed.**

### 98. Civil Procedure Rules, rule 52.21 (2026-09-25)

`catalog/sources/cpr-rule-52-21.md`, research depth **`partial`**, text availability **`public`**.
Free from the Ministry of Justice and reached without difficulty. **Rule 52.21 and rule 52.30 read in full,
rule 52.20 in part.** All three of the pack's attributions confirmed word for word — the third source in
this tradition whose attributions hold exactly.

**A third method of establishing currency, and the one that generalises.** The page states "Updated:
Sunday, 1 October 2023". **Items 93 and 96 compared two carriers of one text; item 94 compared three
printings; here the check runs against the instruments that could have changed it.** Eight Civil Procedure
(Amendment) Rules have been made since, and each was fetched and searched: **five touch Part 52 — rules
52.3, 52.4, 52.6, 52.8 and 52.12 — and none touches rule 52.21 or rule 52.30.** **A consolidated page's
update date is a fact about the page**, and turning it into a fact about a provision takes the amending
instruments, which are published separately, by a different body, in a different register.
**`status_checked` records that somebody looked and cannot record what they looked at**, and on this
evidence the three methods are not interchangeable.

**The record is frozen and the inferences are not — the inverse of the German allocation.** Rule 52.21(2)
excludes oral evidence and evidence not before the lower court unless the court orders otherwise; rule
52.21(4) lets the appeal court "draw any inference of fact which it considers justified on the evidence".
**ZPO section 529 does the reverse**: the appeal court is bound to the facts established below **unless
specific indications give rise to doubts**. **Two systems that both call their appeal a review, and they
put the line in different places** — one fixes the inputs and frees the derivation, the other fixes the
derivation and admits new inputs where it is doubted. **Nothing in this corpus says which of the two a
reviewer is entitled to do, and these two sources show it is a choice rather than a consequence.**

**One word as a ground of appeal.** Rule 52.21(3)(a) is "**wrong**", undefined here and in the Part. **ZPO
section 546 does the opposite** — a one-sentence definition of a legal violation and no discretion beyond
it. Item 96 called that the sparsest definition of a fault in the corpus; **this is the sparsest ground,
and the two are the same economy made at opposite ends**, with the work moved rather than avoided.

**A defect is not a failure until it has a consequence.** Rule 52.21(3)(b) requires a serious irregularity
**and** that the decision was unjust because of it. **A real defect that changed nothing does not open the
door** — the discipline this repository applies when it refuses to let a finding stand as a conclusion,
stated by a procedural system as a rule.

**A default with two different escapes.** Rule 52.21(1) is displaced either by a practice direction "for a
particular category of appeal" or by the court "in the circumstances of an individual appeal". **The
applicability model expresses conditions on the actor, the object and the activity, and cannot say that a
default is displaceable by another instrument for a class and by a decision-maker for an instance.** Third
member of the family after item 90's scoped precedence and item 95's mandatory-obligation-with-discretionary-trigger:
**the interesting fact is about how the rule can be switched off, and `obligation_basis` describes only how
it binds when it is on.**

**Reopening is subsidiary, not merely exceptional.** Rule 52.30(1) requires necessity to avoid real
injustice, exceptional circumstances, **and** "there is no alternative effective remedy". **ZPO section 582
reaches the same place independently** — the retrial action is available only where the party could not,
through no fault of its own, have raised the cause earlier. **Neither asks only whether the original was
wrong.** For a corpus that supersedes rather than overwrites: **the question is not only whether a
correction is warranted but whether it has anywhere else to go.**

**And the regress is stopped by fiat.** Rule 52.30(7): "There is no right of appeal or review from the
decision of the judge on the application for permission, which is final." **The decision whether finality
may be disturbed is itself unreviewable, stated in terms.** The only source in the catalog that says where
its chain of review ends rather than leaving it to be exhausted. **A system of corrections needs a declared
stopping point and cannot derive one.** Beside it, rule 52.30(4): permission is needed to reopen **even
where none was needed for the original appeal** — the door back in is narrower than the door in, which is a
second shape of asymmetry after item 93's asymmetric appeal grounds, **between the stages rather than
between the parties.**

**Two collision bullets**, under `## review` — a sense that page did not hold, review defined by contrast
with a re-hearing — and `## finality`. **Nothing in `src/` or in any pack was changed.**

### 99. Ladd v Marshall [1954] 1 WLR 1489 (2026-09-25)

`catalog/sources/ladd-v-marshall-1954.md`, research depth **`partial`**, text availability
**`paywalled`**, status **`evolving`**. **The judgment was not obtained, and the entry says so in its first
sentence.**

**Two doors, both closed, and only one of them is an obstacle.** The approved reports, [1954] 1 WLR 1489
and [1954] 3 All ER 745, are sold and were not bought. The free transcript service carrying the neutral
citation answered with a proof-of-work interstitial stating that the site is protected "against the scourge
of AI companies aggressively scraping websites". **Item 97 met a challenge that said nothing about who it
was for; this one says.** The two are not the same case: a generic bot check is an obstacle, and **a notice
naming automated AI readers as the class it excludes is a request**, which this wave treats as binding
whatever the technical position. **No attempt was made to solve it, and the refusal is recorded as the
publisher's choice rather than as a failure.**

**What was obtained instead, and from whom.** Two later judgments on the National Archives' Find Case Law
service, which exists to publish judgments and supports automated access. A 2026 County Court judgment
**quotes the three conditions verbatim** and cites them to [1954] 1 WLR 1489; *Kieran Corrigan & Co Ltd v
Bashir Timol* [2024] EWCA Civ 1233 at [75] **restates them**. The two agree, in the words the pack has.
**That is good evidence of the content and no evidence at all of the reasoning**, and the entry files them
as what two English courts say the case decided — the discipline already used for the public mirror at item
86 and the regulator's account of a sold standard at item 91.

**A rule that became an illustration, and the court said so.** At [74] the Court of Appeal places the
discretion under **CPR 52.21(2)(b)** — the rule read at item 98 — and the **overriding objective**, quoting
Lord Phillips MR that "[t]he old cases will, nonetheless, remain powerful persuasive authority". **The pack
treats the three limbs as the test; the court treats them as evidence of how a discretion has been
exercised.** The catalog cannot record this: `versions` records that an edition was superseded,
`obligation_basis` records what kind of force a source has, and **neither can say that a source's
propositions survive while its status as a rule does not.** Item 92 found an amendment whose purpose was to
say the text already meant this; **this is the mirror — the text is unchanged and what it is has moved.**

**And the trade-off gets named.** The old cases are worth keeping because they "illustrate the attempts of
the courts to strike a fair balance between **the need for concluded litigation to be determinative of
disputes and the desirability that the judicial process should achieve the right result**". **Every finality
provision in this tradition is a settlement of those two goods** — Rome Statute article 84, ZPO section 580
with a criminal conviction behind five of its eight grounds, CPR 52.30 with its three cumulative
conditions. **This is the first source in the tradition that states the trade-off rather than a settlement
of it.**

**Three limbs, three kinds of question, each with its ceiling stated.** Reasonable diligence is about the
applicant's conduct; important influence is a counterfactual about the result; apparent credibility is
about the evidence. **None is about whether the evidence is true.** And each is capped — influence "need not
be decisive", credibility "need not be incontrovertible". **A test built so that satisfying it does not
amount to showing the first answer was wrong**: a threshold deliberately set below the thing it lets in.

**One test, four moments, increasing rigour.** The same conditions bite harder the later the application
comes — during trial, after submissions with judgment reserved, after judgment before the order is
perfected, on appeal. **The test does not change and its strength does**, and the applicability model has
nothing for a criterion whose stringency is a function of when it is invoked.

**A judgment has carriers rather than editions, and they are ranked by somebody else.** One text, several
simultaneous publications of it, a citation convention that comes from the courts, and a free transcript
under a different citation altogether. **Nothing in tradition 8 has had this shape**: the ZPO had two
carriers at different currencies, the Rome Statute a consolidation against an authentic text, the ICC Rules
three printings of one edition. **`url` names one carrier and `versions` names editions over time; neither
can express a ranked set of contemporaneous carriers.**

**And what the entry could not settle.** The facts — a recanting witness refused as not apparently credible
— are the spine of the pack's fable 5, and **nothing read here states them.** Recorded as a gap, not
repeated from the pack.

**No collision bullet**, for the second item running and by decision: what this source contributes is a
threshold and a change of status, and neither is a sense of a word the page tracks.

**A note on the suite.** `npm run catalog` is green and `tests/catalog.test.ts` passes 24 of 24. **`npm
test` is red: three failures, all in `tests/normative/`, the concurrent session's module.** This wave has
not touched `src/` and does not repair another track's tests.

### 100. In re H (Minors) [1996] AC 563 (2026-09-25)

`catalog/sources/in-re-h-minors-1996.md`, research depth **`partial`**, text availability
**`paywalled`**. **The judgment was not obtained, and this is the second row running where that is so.**
The official Law Reports are sold; the free transcript service returned the proof-of-work notice recorded
at item 99; **the parliamentary archive of House of Lords judgments answered with a security check.** None
was worked around.

**Held through the Supreme Court.** *R (on the application of Pearce and another) v Parole Board of England
and Wales* [2023] UKSC 13, read in full on the National Archives' service, **examines In re H at length** —
because it was asked to transplant its rule into the Parole Board's process — and quotes one paragraph of
Lord Nicholls's speech. **Every quotation in the entry is from that judgment, and the entry says so
throughout.**

**An unproven proposition may not be carried forward at reduced confidence — and this repository's
machinery is built to do exactly that.** The holding, in the Supreme Court's words: "unless that allegation
is an established fact found by a court, it cannot be taken into account", and "it is not permissible to
take into account the possibility that it may be true". **`src/reconnaissance` refuses a work item whose
confidence exceeds the weakest propagation path it rests on, which is a rule for carrying something forward
weakly. In re H forbids carrying it forward at all.** Two opposite policies for one situation; **the corpus
implements one of them without having recorded that the other exists**, and nothing lets a domain say which
it wants.

**Tense selects the standard of proof.** A past allegation must be proved on the balance of probabilities
and becomes one or zero; for future harm a real possibility suffices and "it is not necessary that harm is
more likely than not to occur to him". **The same provision, the same court, two relationships to
uncertainty.** `docs/product-qa-assessment-2026-09-19.md` records as its first gap that the model has no
tense. **This is a stronger claim than that gap makes**: not only can the model not say when something is
true, it cannot say that a proposition about the future is a different kind of thing.

**A rule whose reason is institutional, and a court that refused to generalise it.** The restrictive
construction exists as "a brake on the potentially very intrusive powers of the state to break up
families", and the Supreme Court found "two separate reasons which underlie it which have no application"
to the Board. **That is `AGENTS.md` principle 7 stated by a court** — a substantial example is evidence
against an abstraction, and the test is whether its reasons hold in the new place. **The pack took this case
for a general proposition about findings; the Supreme Court says generality is exactly what it lacks.**

**A dissent carried forward as good law on a sub-point.** Lord Browne-Wilkinson dissented in the result and
is recorded, with Lord Hoffmann's confirmation, as giving "a valid example of how risk may be assessed
without being able to find proven all the foundation facts". **Item 93 found the Rome Statute requiring one
decision containing majority and minority views; this is what that is for.** A minority view can be the part
later courts use, **and nothing here can mark part of a superseded position as still standing.**

**A proposition misread for thirteen years, then restated by the same court.** The standard of proof
"remained misunderstood until resolved by this court in In re B (children) in 2009". **No amendment, no
change of status: a misreading and an authoritative restatement.** Item 92 found an amendment whose stated
purpose was that the text already meant this; item 99 a rule that became an illustration. **This is the
third shape in the family and the purest**, and `status_checked` cannot record that what a source means was
settled after it was written and against how it had been read.

**And the pack's attribution needs splitting, which the material read does.** The binary-system passage and
"the doubt is resolved by a rule that one party or the other carries the burden of proof" are **Lord
Hoffmann's in In re B**, quoted as such. **What In re H supplies is different and sharper.** The pack's
"one civil standard" is, moreover, **the proposition the Supreme Court says was misunderstood until 2009**
— right as the law now stands, and not what this case was read as saying for thirteen years. **A pack that
cites this case for it is citing the case for its correction.**

**One collision bullet**, under `## fact`: established by a proceeding, with nothing outside that
establishment available to use, and suspicion excluded symmetrically across the tribunal and the parties.
**Nothing in `src/` or in any pack was changed.**

### 101. In re B (Children) [2008] UKHL 35 (2026-09-25)

`catalog/sources/in-re-b-children-2008.md`, research depth **`partial`**, text availability
**`paywalled`**. **Third row running where the judgment could not be had** — the Law Reports sold, the
transcript service behind the notice recorded at item 99, the parliamentary archive behind a security check
— **but this one is better held than the two before it**: both central passages verbatim, from two courts,
one of them the Supreme Court.

**Baroness Hale, quoted verbatim by a family court**: the standard is "the simple balance of probabilities,
neither more nor less", and "[n]either the seriousness of the allegation nor the seriousness of the
consequences should make any difference to the standard of proof". **Lord Hoffmann, quoted verbatim by the
Supreme Court**: "The law operates a binary system in which the only values are zero and one ... **If the
tribunal is left in doubt, the doubt is resolved by a rule that one party or the other carries the burden of
proof.**"

**That last sentence is the one this repository is missing.** `src/inquiry` refuses a third state
vocabulary; `AGENTS.md` records that UNCLEAR beats promotion; `src/normative` returns a reading with
uncovered time and unsettled conditions named. **All of those are ways of declining to conclude. None of
them says who loses when the corpus declines.** In re B makes the allocation the price of the binary: **you
may have two values only if you have decided in advance whom an unresolved question goes against.** A real
absence, not a stylistic one.

**The threshold and what it takes to meet it are separated, and the thirteen-year misreading was the
collapse of that separation.** Inherent probability is "part of a natural process of reasoning"; a very
common event gets no lower standard and a very uncommon one no higher. **Same shape as `src/normative`'s
separation of a requirement term from the standing of the propositions that settle it** — stated by a court
that had to state it twice, thirteen years apart.

**Seriousness of consequences is excluded, and that is the harder half.** Excluding the seriousness of the
allegation is a point about probability. **Excluding the seriousness of the consequences is a point about
policy**, and it refuses the most natural conservatism there is. `AGENTS.md` records that R1 is "a
conservative policy, not a law about knowing"; **In re B puts the conservatism somewhere other than the
fact-finding**, and a corpus that mixes the two cannot say which of its rules are epistemic and which are
protective.

**"No room for a finding that it might have happened."** `src/library`'s kinds of absence,
`src/scenario`'s not-yet/missing/withheld and `src/reconnaissance`'s confidence on a propagation path are
**every one of them a way of keeping a middle value.** In re B says a legal system cannot and says what it
does instead. **Both designs are coherent and they are not reconcilable**, and what the corpus lacks is
anywhere to record which kind of model it is being asked for.

**One collision bullet**, under `## uncertainty`: every other position there represents uncertainty;
**this one refuses to carry it and allocates it instead.**

## Tradition 8 closed: legal evidence and adjudication

**Ten interrupted rows, ten entries, and Article 6 ECHR already held as a neighbour.** In the register's
order: the United States Federal Rules of Evidence, the Rome Statute, the ICC Rules of Procedure and
Evidence, the IBA Rules on the Taking of Evidence, the German ZPO, the French Code of Criminal Procedure,
CPR 52.21, Ladd v Marshall, In re H (Minors) and In re B (Children).

**Every source was free of charge, and five of the ten were harder to obtain than their content warranted.**
Two reported access problems turned out not to exist (the ICC Rules, the IBA Rules) and the real defect was
elsewhere. **Three were real and three more were carrier problems of a kind the wave had not met**:
Legifrance behind a security check with the law available as a 1.1 GB open dataset; two English judgments
and a House of Lords archive behind challenges, one of which names AI scraping as what it defends against;
and the official English translation of the ZPO thirteen years behind its German original. **No challenge
was completed and no paywall was circumvented.**

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, twice, and both are strong.** **A decision may rest only on what was
put in and argued about.** Rome Statute article 74(2) requires evidence "submitted **and discussed**"; the
French Conseil constitutionnel says the assize court's members "ne forgent leur conviction que sur les seuls
éléments de preuve et les arguments contradictoirement débattus". **No shared upstream, and the two put it
to opposite uses** — a condition on the decision in one, the constitutional substitute for giving reasons in
the other. And **reopening a closed matter is subsidiary rather than merely exceptional**: CPR 52.30(1)(c)
requires that "there is no alternative effective remedy", ZPO section 582 that the party could not, through
no fault of its own, have raised the cause earlier. **English and German procedure, independently, making
the availability of another route decisive rather than the strength of the complaint.**

*And one convergence that is not doctrine at all.* **The current edition is a function of a relationship,
not an attribute of a text** — recorded at item 95 on three witnesses from tradition 7 and 8 with no shared
upstream: a regulator's recognition naming a retired edition, a treaty whose applicable text depends on
which amendments a party ratified, and soft-law rules whose edition is fixed by the date the parties agreed
to apply them. **Tradition 8 added a fourth mechanism at item 101 and item 100: a text that did not change
and a meaning that was settled afterwards by a later decision.**

*Only look equivalent?* **Yes, in six places, and five are on the page.** `materiality` — refused as
"loosely used and ambiguous" by the drafters of the Federal Rules, and made a named dimension distinct from
relevance by the IBA Rules: **two litigation traditions differing about whether the word is usable at all**,
which no other pair on that page does. `fact` — adjudicative against legislative; agreed against found;
adjudicated and travelling against deemed by silence; established or nothing. `finality` — a dated point,
three grounds, a licence for reuse, a narrow scope with eight grounds, and a subsidiary route with a
declared stopping point. `review` — a sense the page did not hold, review defined by contrast with a
re-hearing. `uncertainty` — allocated rather than represented. **And one deliberately not made into a
section: "free" evaluation is free about different things** — the ZPO's freedom is to find facts and is paid
for with reasons, the ICC Rules' freedom is to determine admissibility, and the French intime conviction is
a state of the decider that until 2012 required no reasons at all. **Three freedoms, three objects**, and
the wave has no sense in which they are the same.

*A missing distinction revealed?* **Yes, and the tradition's single biggest finding is the allocation
rule.** **Who loses when a question cannot be settled**: the corpus can decline to conclude and cannot say
whom the decline goes against. Beside it: **an unproven proposition may not be carried forward at reduced
confidence** (In re H), which is the opposite of what `src/reconnaissance` is built to do, and the corpus
implements one policy without recording that the other exists. **Tense selects the standard** — a past fact
must be proved, a future harm need only be a real possibility. **"X settles what Y meant"** has no
representation: `supersedes` is for editions, `related_sources` is flat, and the In re H and In re B
entries carry the relation in prose because nothing else can. **Three kinds of absence** — about the world,
about a party, and one that substitutes for proof. And **the interesting fact is repeatedly inside the
rule**: asymmetric appeal grounds, a rule forbidding a rule, an obligation that is mandatory with a
discretionary trigger, a default with two different escapes.

*Representational, vocabulary-only, or domain-specific?* **Two are representational.** The allocation rule
is a missing derivation, not a word: something has to say who bears an unsettled question. The "settles what
it meant" relation is a missing typed relation between sources, which
`docs/terminology-as-scoped-semantics-assessment-2026-09-20.md` already predicted from a different
direction. **One is domain-specific and the finding is that the corpus assumes an answer**: whether an
unproven proposition may travel weakly is a choice, and the kernel does not let a domain make it. **The
rest is vocabulary.**

*Challenges an invariant or a pack assumption?* **Six of the ten rows produced a correction to the pack**,
which is the highest rate of any tradition in this wave. Principle 1 and "one civil standard" are In re B's
and not In re H's. The revision row rests on Ladd, whose own courts have reclassified it as persuasive
authority under the overriding objective. The standpoint sentence claims more than ICC rule 63(2) gives,
because that freedom is exercised at the admissibility gate. The materiality row takes a word the Federal
Rules refused. The appeal row misses the Rome Statute's fourth ground, available only to the convicted
person, and does not reach CPR 52.21(3)'s grounds at all. And the pack's own inventory was candid about
three access failures, **two of which do not exist and one of which is worse than it recorded.**

*Enough to change or introduce a pack?* **No.** Sixteen collision bullets across seven sections, one sense
added to `## review` and one to `## uncertainty`, and two representational absences recorded as absences.
**The allocation rule is the one finding that would change something if it were built, and it is a kernel
question rather than a pack question** — it belongs with Q15 and the open questions about standing, not with
a legal-evidence pack. **Nothing in `src/` or in any pack was changed.**

## Backlog resumed, the rows that never had a place in the order

**No interrupted rows remain. The leftover backlog is finished.** In size order as the
backlog was resumed: statistics and scientific evidence (9, **closed**), decision analysis (8, **closed**),
project and programme (3, **closed**), safety and incident investigation (2, **closed**), risk (1,
**closed**), metrology (1, **closed**), contract and commercial (1, **closed**), audit and assurance (1, **closed**). **Largest cluster first**, and within a cluster the register's own order. **A
cluster is finished before the next is begun**, so statistics keeps its place now that decision analysis is
nominally the larger of the two; re-sorting mid-cluster would leave a half-worked cluster at every
interruption, which is the one thing this wave exists to prevent.

### 102. Wasserstein, Schirm and Lazar, Moving to a World Beyond "p < 0.05" (2026-09-25)

`catalog/sources/wasserstein-schirm-lazar-2019.md`, research depth **`partial`**, text availability
**`public`**. **The publisher fetch the pack recorded as failed succeeds.** The article is open access
under CC BY-NC-ND, verified independently against the scholarly metadata, which also records that no
repository holds it — **the publisher's own page is the only open-access location, and it serves the full
text to any reader.** A first PDF request succeeded and later ones met a security check that was not
solved; **the article was read in the browser instead, and nothing was circumvented.**

**Two traditions read one day apart, insisting on opposite things — and each states its reason.** Item 101:
"The law operates a binary system in which the only values are zero and one", and "[t]here is no room for a
finding that it might have happened". This editorial: forsake "the false promise of certainty offered by
dichotomous declarations of truth or falsity — binary statements about there being 'an effect' or 'no
effect'". **They do not contradict each other, because their outputs are for different things**: the law
must act and has a burden rule that disposes of doubt; the science must describe and nothing at that point
forces a decision. **This repository sits between — it describes in order to support action** — and it has
taken the statistical instinct in `AGENTS.md` (UNCLEAR beats promotion) while building the legal one into
`src/scenario`'s RESOLVED, NOT_YET, MISSING, WITHHELD. **It has never said which of the two it is doing, or
when.**

**And the warning is sharper than a reader wants it to be.** "[T]he problem is not that of having only two
labels. Results should not be trichotomized, **or indeed categorized into any number of groups**, based on
arbitrary p-value thresholds." **Four values are not an improvement on two if the boundary is arbitrary.**
`src/scenario`'s four absence values, the catalog's four applicability verdicts and the feedback lens's
four outcomes are all categorisations of a continuous judgement. **The reading: they survive the objection
only where the boundary is a definition rather than a cut** — NOT_YET against MISSING is a definition,
LIKELY RELEVANT against MAY APPLY is a cut — **and nothing records which of the corpus's own scales are
which.**

**A competence condition on recording a value, which this repository does not have.** "[A] reasonable
prerequisite for reporting any p-value is the ability to interpret it appropriately." **The kernel's rule
that a derived value names its rule, version and explanation is a reproducibility condition: anyone can
check how it was produced.** This is a different demand — **that whoever puts the number in the record be
able to say what it means.** The assurance experiment found agents choosing a stance to control a standing
and putting the reasoning in a note the derivation cannot read; **this is the rule that would forbid it.**

**Standing disclaimed in the first line, with its institutional sibling in the same catalog.** "The
editorial was written by the three editors acting as individuals" and is "not an endorsed position of the
American Statistical Association". **The 2016 ASA Statement, held separately here, is such a position.**
Same journal, overlapping authorship, three years apart. **An `issuer` field reading "American Statistical
Association" would have been wrong in a way no reader could have caught**, and the pack cites both without
distinguishing them.

**A source that refuses to supply a successor and says one may never exist.** "The statistical community has
not yet converged on a simple paradigm ... and in fact it may never do so. A one-size-fits-all approach to
statistical inference is an inappropriate expectation." **Every other source in this catalog that criticises
a practice offers something in its place.** For a corpus built to route a reader from a question to a
source, **a source whose content is that there is no single right answer is the hard case**, and the honest
routing is to the disagreement rather than through it. `catalog/collisions.md` does that for vocabulary;
**this is the first source recommending the same posture for method.**

**"Uncertainty laundering" names a failure mode this repository designs against without a name for it** —
statistics "sold as a sort of alchemy that transmutes randomness into certainty", a pipeline that "begins
with data and concludes with success as measured by statistical significance". **`src/normative` returns a
reading that names uncovered time, unsettled conditions and its own closures and produces no compliance
word.** That is the anti-laundering design, reached for internal reasons, **and here is a name for it from a
field that has watched the failure at scale.**

**And subjectivity is in every stage, with visibility rather than exclusion as the remedy.** "[T]here is
essentially no aspect of scientific investigation in which judgment is not required"; "the pursuit of
objectivity degenerates easily to a pursuit to merely appear objective". **`src/reconnaissance` refuses an
evidence record whose method is INFERRED or DERIVED**, which keeps judgement out of the evidence without
denying it exists. **The corpus is missing the other half: having separated the judgement, it has nowhere to
put it** — which is exactly what the assurance experiment observed.

**Two collision bullets**, under `## significance` — the successor position to the ASA Statement already on
that page — and `## uncertainty`, as the opposite pole to the In re B bullet added the day before.
**Nothing in `src/` or in any pack was changed.**

### 103. Greenland, Senn, Rothman, Carlin, Poole, Goodman and Altman, a guide to misinterpretations (2026-09-25)

`catalog/sources/greenland-et-al-2016.md`, research depth **`full`**, text availability **`public`**.
Open access under CC BY 4.0. **Both publisher carriers were read in full and they agree**; the one
difference is placement, the editor's note sitting beside the abstract in the PDF and after the references
in the HTML. Ordinary browser headers, no account, nothing bypassed. The 126 references were not followed,
and where the essay attributes a position to a cited author the entry reports the attribution rather than
confirming it.

**A document form this catalog does not have.** The essay's premise is that no definition of these concepts
is "at once simple, intuitive, correct, and foolproof", and its response is not a better definition but
**twenty-five enumerated misreadings**, each quoted in the words practitioners actually use, each answered
"No!", each explained. `catalog/collisions.md` lists competing senses held by different institutions; that
is a different object. **A collision is two institutions meaning different things; a misinterpretation is
one institution's term being read wrongly by everybody.** No entry in this catalog lists the fallacious
readings of its own terms, and the sources most likely to need such a list are the ones whose terms this
corpus has adopted.

**A tolerance rule, against this repository's refusal rule.** The authors flag only statements that are
fallacious **and** "not 'true enough for practical purposes'", which means they deliberately classify some
false readings as not worth correcting. `AGENTS.md` principle 8 puts deterministic validation wherever an
invariant can be mechanically enforced, and the machinery refuses rather than grades. **These are different
policies about the same population of errors**, and this repository has never had to choose, because it has
never had a category of error it decided to tolerate.

**Selection is an assumption about the record, not about the world** — the definitional move of the essay.
A statistical model is "a complex web of assumptions about how data were collected and analyzed, **and how
the analysis results were selected for presentation**", and that last assumption is the one most often
unstated. The kernel records provenance as source, method and capture time; `src/reconnaissance` refuses an
evidence record whose method is INFERRED or DERIVED. **None of that records why this evidence and not other
evidence is in the record.** The nearest thing the corpus has, a population capped by its completeness
proposition in `src/normative`, caps a population and not a selection of evidence about it.

**A property of a procedure is not a property of an instance, stated more sharply here than anywhere else
in this catalog.** "[I]f you reject it, the chance you are in error is 100 %, not 5 %", and the same of
power and of a realised interval. **Every derived qualifier this repository produces is a property of a
derivation** — R1, a work item's confidence, an answer claim's grounding, an evaluation's standing — and
none is a property of the proposition it qualifies. Item 13 makes the general form of the mistake:
significance "is a property of a result of a statistical test; it is not a property of the effect or
population being studied". **A reader who treats an ESTABLISHED standing as a property of the fact is making
item 13's mistake in this corpus's vocabulary.**

**Convergence with a tradition that has nothing to do with statistics.** `src/normative` was built so that
uncovered time is never read as held and every conclusion from absence names what it closed, reached from
the deductive-database literature and from legal evidence. Items 4, 5, 6, 8 and guideline (c) are the same
refusal reached from frequentist inference by seven authors with no connection to either. **Two independent
traditions, same refusal**: absence of a positive reading is not a negative reading, and whoever concludes
from absence must say what they closed. This is the first convergence in the statistics cluster and it is
evidence, not elegance.

**The dichotomy is priced, which continues item 102 from principle into arithmetic.** Two studies with 80
per cent power have about **one chance in three** of landing on opposite sides of the threshold and being
read as conflicting, so "one could anticipate a 'replication crisis' even if there were no publication or
reporting bias, simply because current design and testing conventions treat individual study results as
dichotomous outputs". **It bears directly on `src/normative`'s CONFLICT**: two evaluations differing only by
falling on opposite sides of a boundary would be reported as a conflict, and nothing in the module
distinguishes a conflict of substance from a conflict of categorisation.

**A live objection from outside to a mechanism reviewed twice from inside.** Items 16, 17 and 21 say a
difference between two summaries is not evidence of a difference between the things summarised, and that
the difference must be estimated and tested in its own right. The repaired rival-reading machinery reads
rivals as at one moment, which fixes a different defect; **it still compares two readings rather than
deriving a reading about the pair.**

**Two demands about provenance the repository does not meet.** Guideline (g) asks a report to describe "the
full sequence of events that led to the statistics presented", including the plan that existed before the
data and **every analysis conducted rather than every analysis reported**; nothing here records a plan
against which a record can later be checked, nor what was derived and not kept. Guideline (f) asks that
whoever states a probability about a hypothesis name the information beyond the data that produced it — the
**missing half** of item 102's competence condition, and the half this repository does have apparatus for.

**A borrowed holding, checked against the court.** Guideline (e) attributes to a unanimous Supreme Court the
view that statistical significance is "neither necessary nor sufficient for determining the scientific or
practical significance of a set of observations". **The locator is exact** — Matrixx Initiatives v.
Siracusano, No. 09–1156, argued 10 January 2011, decided 22 March 2011, opinion for a unanimous Court —
**and the proposition is wider than the holding**, which rejected significance as *necessary* for
materiality to a reasonable investor and was not asked whether it is sufficient for anything. The official
court PDF 404'd; the syllabus was read at a law-school carrier instead, and the entry says the opinion
itself was not read. **A scientific source borrowing a court's standing is the mirror of a court borrowing a
scientific one, and this catalog now holds an instance of each.**

**A double standing, recorded by a third party.** An editor's note signed by the journal's editor-in-chief
says the article "has been published online as supplementary material with" the ASA statement. So it is at
once a seven-author article in an epidemiology journal and the Association's own pointer. **The pack calls
it and the ASA statement together "the house rules", which flattens the difference** — one is an
institutional position approved by an executive committee, the other is not — and the entry records the
correction without editing the pack.

**Three entries' `related_sources` still pointed at this source as `external:`** — the ASA statement,
Goodman, Fanelli and Ioannidis, and ICH E9(R1). All three corrected in this item.

**Two collision bullets**, under `## confidence`, where the section's own question is what confidence is a
property of and this is the arithmetical answer, and `## significance`, where item 13 is not a position
among the senses listed but a claim that one of the disputed objects does not exist. **Nothing in `src/` or
in any pack was changed.**

### 104. Morey, Hoekstra, Rouder, Lee and Wagenmakers, the fallacy of placing confidence in confidence intervals (2026-09-25)

`catalog/sources/morey-et-al-2016.md`, research depth **`full`**, text availability **`public`**. Open
access under CC BY 4.0, both publisher carriers read in full and in agreement. **The supplement, the R code,
the interactive figures and the figures themselves were not read**, so every statement in the entry that
depends on a figure is taken from the running text that describes it, and the entry says so. The paper's
quotations of Neyman, Fisher, Bowley, Mayo, Casella and Steiger were **not** checked against the originals.

**The strongest result in the catalog about what a derived qualifier is a property of.** Item 103 said the
coverage belongs to the procedure and not to the observed interval. This one says **the procedure's own
number is not unique**: conditioning on something visible in the data, the same observed interval has a
coverage of 50 per cent over all samples and of about 5 per cent over the samples that look like this one,
and "**Both are valid long-run probabilities ... Hence the FCF leads to contradiction.**" **Every qualifier
this repository derives is justified the same way** — R1 as a conservative policy over a partial order, a
work item's confidence bounded by its weakest propagation path, an answer claim's grounding, an
evaluation's standing — and each is a property of a procedure over a set of cases the corpus never names.
**The corpus's position is not refuted; it is shown to be incompletely specified, with a worked
counterexample.** It also settles something: the risk-management pack requires every confidence to name its
object, and naming the object turns out to be **necessary and not sufficient.**

**Optimising a mechanism's aggregate behaviour can make its individual outputs worse.** Four 50 per cent
procedures are built for one problem and ranked on the theory's own criteria, coverage and power. The
uniformly most powerful procedure wins — and its intervals "cannot be used to work backwards to the
observations", one interval being consistent with two observation pairs implying opposite precisions. The
only procedure that supports the reading everyone wants is ranked last. **`AGENTS.md` principle 8 puts
deterministic validation wherever an invariant can be mechanically enforced, which is an aggregate
guarantee about a mechanism**, and this is the worked case where the aggregate guarantee and the usability
of one output come apart completely. The winner is not pathological; it is the textbook optimum.

**A category this repository does not have: a value that is valid and must not be interpreted.** "[H]ow does
one then interpret the interval? The answer is quite straightforward: **one does not** – at least not within
confidence interval theory." Everything derived here is built to be read; `src/normative` returns "an
addressable derived reading" and the word is *reading*. **There is no construct in this corpus for a number
correctly computed, correctly reported, and carrying no licence to conclude anything**, and whether there
should be is an open question this source poses and the corpus has never faced.

**A convergence on a rule, not on a refusal.** "**Never report a confidence interval without noting the
procedure and the corresponding statistics**", because a half-metre interval means high precision from one
procedure and low precision from another. That is the kernel's rule — a derived value names its rule,
version and explanation — reached from psychology and statistics by five unconnected authors, **with the
counterexample that forces it supplied.** Item 103 converged on a refusal; this converges on a positive
rule. The rule sits in `AGENTS.md` among the things safest to inherit, and that list has generally lacked
outside witnesses.

**A name can cause a systematic misreading, and the remedy offered is to rename.** The name "confidence
interval" — "rather than, for instance, the more accurate '**coverage procedure**' — encourages the
Fundamental Confidence Fallacy". `AGENTS.md` holds that label is not identity, which is about references.
**This is a different claim: that a label chosen for its connotation will be read for its connotation, by
everybody, for eighty years.** `src/reconnaissance` carries a field called confidence on a work item. That
is a live objection to a decision already taken here.

**An empty output of a valid procedure is not the same as no output.** The trivial interval is empty half
the time and is a valid 50 per cent confidence procedure; a published, software-implemented interval for ω²
empties itself at moderate p values while its width is read as precision. **None of the corpus's kinds of
absence is this case** — an empty value produced by a working procedure from complete inputs, saying
something about the procedure and nothing about the world.

**A recorded objection kept for eighty-two years turns out to have been right.** Fisher's 1934 warning about
"the loss of uniqueness in the result, and the consequent danger of apparently contradictory inferences" is
exactly the relevant-subsets result. **The corpus's practice of recording an open question rather than
resolving it by argument has had no witness for its value; this is one, and it is about somebody else.**

**Standpoint recorded, not insinuated.** The paper argues for abandoning confidence-interval theory for
Bayesian inference, and one author's funding is an ERC grant named "Bayes or Bust", disclosed in the author
note rather than in a conflicts statement. **It does not weaken the demonstrations**: the example is
arithmetic, and the frequentist ranking of the four procedures is derived on frequentist criteria and runs
against the paper's own preference. It is recorded because `obligation_basis: scholarly` means the
authority of argument, and knowing an argument's direction is part of reading it.

**A pack finding.** The `statistical-inference` pack **took this source's diagnosis and rejected its
prescription**: it adopts a frequentist, error-statistical standpoint and sides with the procedure against
the realised interval, which is this paper's diagnosis applied without its remedy. The pack half-records
this — it notes that it silences the Bayesian tradition and that a Bayesian pack "would call A.1 wrong" —
**but its provenance line for this source has no standpoint note, where the lines for Mayo, Royall and the
Bayesian workflow paper do.** Recorded in the entry; the pack was not edited.

**The validator caught a real slip.** The `uncertainty` collision bullet cited this entry before its
Terminology section used the word; the terminology bullet was widened to say that the paper uses precision
and uncertainty for the same thing, rather than the bullet being weakened.

**Two collision bullets**, under `## confidence` — where the section's own question turns out not to be
fully answerable — and `## uncertainty`, where the objection to arbitrary boundaries that the significance
entries make about thresholds is applied to the interval offered as their cure. **Nothing in `src/` or in
any pack was changed.**

### 105. Neyman 1937, recorded as not obtainable (2026-09-25)

**No entry was written and none should have been.** The row is now
`not researched: not obtainable`, the fifth to carry that reason.

**What was established.** Identity confirmed at the registration agency: "Outline of a Theory of Statistical
Estimation Based on the Classical Theory of Probability", Philosophical Transactions of the Royal Society of
London A 236(767), 333 to 380, published 30 August 1937, sole author. **What was refused.** The publisher's
platform answers 403 to an ordinary request; opened in a browser it presents an interstitial saying the site
"uses a security service to protect against malicious bots" and that the page is shown while it checks
whether the reader is human. **That is a question this catalog does not answer**, and it was left. The
aggregate open-access record reports the work closed with no repository copy, so no free carrier was found
to decline or accept. Two guessed paths to the publisher's own access policy 404'd and the guessing stopped
there.

**A distinction the gap-reason table did not have, now recorded in it.** The four existing not-obtainable
rows are documents a publisher **sells**: the obstacle is a price this catalog will not pay, and no later
attempt changes that. This one may well be **free and merely unreachable**. **The second kind is worth
retrying and the first is not**, and the register now says so, so that a future reader on a different route
knows which rows to try again.

**The consistency question, answered the same way as before.** At item 102 a publisher's PDF endpoint met a
Cloudflare check and the article was read in the browser pane, because the article page served the text with
no interstitial and nothing was passed. Here the interstitial is the article page itself. **Loading a page
that opens is not the same act as steering through a check that asks whether the reader is human**, and the
wave refused the second at Légifrance and at parliament.uk. It refuses it here.

**The work that was actually deliverable, and was done.** Two entries written in the last two days quote
page 349 of this paper for the denial of a post-data reading — it is the passage on which item 104's central
result leans. **Both now say the quotation is unverified against its source and that no route to verifying
it is currently held.** Item 103's entry also carried a Known-gaps line that had gone stale within its own
item, saying three entries "still point at this source as external" after this wave had corrected all
three; **that line was corrected rather than left as a small false statement in a finished entry.** Morey
et al. also quote Neyman 1941 at greater length, and that paper is **not a row in this register at all**,
which is recorded.

**Nothing was substituted.** The strong temptation with a historical source quoted by two open-access papers
is to write the entry from the quotations. The register's own rule for this reason forbids it, and the two
quoting entries are the honest place for what is actually held: somebody else's report of what Neyman wrote.

### 106. Mayo, Statistical Inference as Severe Testing (2026-09-25)

`catalog/sources/mayo-severe-testing-2018.md`, research depth **`partial`** and narrowly so, text
availability **`partially-public`**. **The publisher sells the book and gives away exactly one item of it,
the Preface**, four pages, taken from the publisher's own free PDF and read in full with the complete
contents listing down to tour level. **Both pages of that listing were checked and the Preface is the only
item offered without a login.** Nothing else was read, no third-party copy was sought, nothing was bought
and no paywall was passed.

**The free portion is unusually load-bearing, which is the acquisition finding.** This catalog already
records that publishers give away identity, scope and revision history and sell the substance. **A preface
is where an author states definitions, standpoint and audience**, so the free item yields the severity
requirement in the author's own words — the one thing the pack most needed and had only at second hand
through a philosophy review.

**A second axis for a proposition, which this corpus does not have.** "**Claims may be 'probable' (in
whatever sense you choose) but terribly tested by these data.**" Everything this repository attaches to a
proposition measures **where it came from**: the kernel's authority classes, R1, a bearing's standing,
`src/reconnaissance`'s refusal of INFERRED evidence, `src/inquiry`'s grounding. **None measures what was
done to try to break it.** A proposition from an authoritative party, never probed, scores well on every
qualifier the corpus computes. **It rests on one source, so it is recorded as a question and not adopted**;
the brief's rule against building an abstraction from a single standard applies exactly here.

**The corpus already implements the severity requirement, on the wrong objects.** `mutations/kernel.json`
and `npm run mutate` exist so that every guarantee must fail a deliberate mutation — a guarantee no
mutation can break is not a guarantee. **That is the severity requirement built as machinery**, and it is
applied to the repository's claims about its own code and to nothing else. Evidence records, propositions,
bearings and evaluations are never put through a procedure designed to find their flaws. **The practice
exists here without the concept, and it stops exactly where the concept would start to cost something.**

**The pre-data objection now has both poles in the catalog and the disagreement is live.** Item 104 holds
that a property of a procedure licenses nothing about the case in hand, and its own footnote says its
authors are unaware of a comprehensive error-statistical treatment of confidence intervals. This preface
asserts the opposite in a sentence: error probabilities matter "**not merely to control error in the long
run, but because of what they teach us about the source of the data in front of us**". **The contents
listing shows where the argument is — Excursion 5, Tour I, "Power: Pre-data and Post-data" — and that tour
is not held.** The honest routing is to the disagreement, not through it.

**The first source in the catalog that asks to be used the way this catalog uses sources.** "[Y]ou needn't
accept the severe testing view in order to employ it as a tool ... **It's a tool for excavation.**"
`AGENTS.md` requires a source to enter as evidence and not as commandment and forbids a catalog reading
from becoming a requirement. **Most sources here have to be handled that way against their own intent; this
one asks for it**, and it is worth noticing that the one that does is a philosophy book rather than a
standard.

**The boundary between two modules is the line the preface says everyone argues on the wrong side of.**
"The debates ... generally concern inference after a statistical model and data statements are in place,
**when in fact the most interesting work involves the local inferences needed to get to that point.**"
`src/normative` evaluates once canonical facts are stated; `src/reconnaissance` is entirely the work of
arriving at them. **The corpus has both halves and has never said which carries the risk.** Item 103 reached
the same place from the other side by making the selection of results a member of the model.

**`catalog/collisions.md` has its premise stated by a source for the first time.** "**The presumption that
all we need is an agreement on numbers — never mind if they're measuring different things — leads to
pandemonium.**" The page exists because sources share words and mean different things; it has never had a
source say so.

**Three pack attributions, one confirmed and two not, and the entry says which.** The severity requirement
and the definition of error statistics are now attributable to the author rather than to a review of her.
**The position on optional stopping is not confirmed** — not in the preface, and the contents place
selection effects in Excursion 4 Tour III, unheld. **The "discrepancy indicated" reading of a rejection is
not confirmed** — the contents place rejection fallacies in Excursion 4 Tour II, unheld. The pack was not
edited.

**One collision bullet and one watched term.** Under `## evidence`, because this is **the only entry on
that page that asks what was done to the claim rather than where the claim came from**. And **auditing**
added to the watched list: the audit sources here make it a relationship between parties, Mayo's contents
make it a step in a method a analyst performs on their own inference. **Not a section**, because only the
tour titles are held and a collision needs a source's own definition, not a chapter heading — which is the
discipline that keeps that page honest.

**One correction carried out.** The ASA statement entry still pointed at this source as `external:`; fixed.

### 107. Lehmann, one theory or two? (2026-09-25)

`catalog/sources/lehmann-one-theory-or-two-1993.md`, research depth **`full`**, text availability
**`partially-public`**.

**An acquisition the owner should look at, because it is a judgement call and not a clear case.** The
original is in a journal whose platform answers an ordinary request with a check asking whether the reader
is human; that was refused, as at items 105 and at Légifrance. The paper was then read in **the publisher's
own reprint**, as a chapter of Selected Works of E. L. Lehmann. That chapter's page carries the heading
"Download to read the full chapter text" **and also carries a link to the chapter PDF, which returned the
complete chapter to a request carrying no credentials.** The link on the page was followed; no URL was
constructed, no account made, no check passed, no third-party host used, and the chapter carries no licence
statement and no access stamp. **The entry records both facts because they are in tension and asserts only
what happened.** If the owner reads that as taking advantage of a misconfiguration rather than accepting an
offering, the entry is the thing to revert, and it says enough to make that reversal possible.

**The carrier is a damaged scan.** The reprint's own running title reads "Neyman-**Peerson**"; the
acknowledgment reads "**supponed**" and "**diSCUSSIOns**". Quotations were taken only from passages that
read cleanly, one quotation was abandoned because the scan lost its page reference, and the entry says so.

**The gap this wave found two days ago is named here as the field's fundamental one, and declared
unsolvable by rule.** Item 104 showed two equally valid long-run probabilities for one interval and
concluded that every qualifier this repository derives is a property of a procedure over a set of cases the
corpus never names. **This paper, twenty-three years earlier, calls that set the frame of reference** —
"the real or hypothetical sequence of events that determine the meaning of any probability statement",
and "**[o]nly after this has been settled do probabilistic concepts such as level and power acquire
meaning**" — and then says "**A fundamental gap in the theory is the lack of clear principles for selecting
the appropriate framework.**" It uses the same term, relevant subsets, for the mechanism.

**That changes what the corpus should do about its own gap.** It is not a specification defect to be closed
by a better rule. The mature position in the field that has lived with it longest is that the choice is
contextual and "cannot easily be captured by a general theory", and that "**that conflicting considerations
argue for different solutions in specific cases is not an indictment of a theory, provided that the theory
furnishes a basis for discussing the issues.**" The corresponding move here is to make the frame of
reference **a recorded, contested, contextual choice** rather than a constant hidden inside a derivation —
which this repository already does for a settler, a closure and a completeness proposition, and does not do
for a qualifier's reference class.

**Convergence, and it passes the wave's own test.** Three works, seven authors, three different positions
in the dispute — a unifier in 1993, five Bayesian-leaning critics in 2016, an error-statistician in 2018 —
all making the reference class the crux. **Count authors, not sources**, and this is the strongest
convergence the statistics cluster has produced.

**Fisher's definition of probability contains the condition that forbids item 104's counterexample.** "It
is further asserted that **no subset of the entire set, having a different proportion, can be recognized**",
which Lehmann calls Fisher's version of the requirement of total evidence. **Morey et al.'s demonstration
conditions on something visible in the data to get a second valid coverage — exactly the recognisable
subset Fisher's definition rules out and Neyman's frequency reading permits.** The catalog now holds the
attack and the sixty-year-old condition that blocks it, and nobody in the later literature held here
mentions the condition. Transposed: **a derived qualifier should carry the assertion that no identifiable
subclass of cases would give a different value, and none of this repository's does.**

**The threshold four entries here attack is an artefact of printing costs.** Fisher tabulated selected
quantiles rather than distributions because it saved tabulation; those tables "are exactly suited for
determining the critical values"; Pearson wrote to Neyman that without them "how much more difficult it
would have been for us"; Neyman and Pearson "did not recommend a standard level"; Fisher later attacked it;
and "**The original reason for fixed, standardized levels — unavailability of more detailed tables — no
longer applies.**" **A convention that shaped a century of scientific reporting outlived its cause by
seventy years.** Read generally: a representation chosen for the constraints of the machinery that produced
it becomes the thing people believe the field is about.

**"Truth in advertising", a named principle for what this corpus does by instinct** — and sharper. When a
nominal level cannot be achieved, do not describe the result as conservative relative to it; **state what
was actually achieved, or its range and an estimate.** `AGENTS.md` requires recording what is unknown;
`src/normative` names uncovered time rather than rounding it away. This asks more: that the achieved value
**replace** the intended one in the report.

**A dispute whose ferocity exceeded its content, checked by someone who took the points separately.** "I
believe that the ferocity of the rhetoric has created an exaggerated impression of irreconcilability."
`catalog/collisions.md` records disagreements and does not resolve them, on the ground that the
disagreement is the information. **This is the case where the disagreement was partly an artefact of how it
was conducted**, and the method that found that out — take the four points separately and ask of each
whether the two sides actually differ — is one the collisions page has no equivalent of.

**Two pack statements are not the source's positions**, and neither was visible in the secondary carriers
the pack used. The pack lists "significance" among the terms **on which sources disagree**, citing this
paper, whose abstract says the two theories are "complementary rather than contradictory" and whose section
8 resolves that point by reporting both — **the pack reached the source's answer while filing the source as
a party to the dispute.** And the inference-against-decision separation in A.7 and fable 7 is attributed to
the two schools, while **Pearson disclaimed it**: "from the start we shared Professor Fisher's view that in
scientific inquiry, a statistical test is 'a means of learning'". The pack was not edited.

**Two collision bullets**, under `## significance` for the origin of the threshold, and under
`## decision` for the conclusion-against-decision distinction and the fact that one of the two names it is
filed under disclaimed it. **Nothing in `src/` or in any pack was changed.**

### 108. Gelman and Loken, the garden of forking paths (2026-09-25)

`catalog/sources/gelman-loken-forking-paths-2013.md`, research depth **`full`**, text availability
**`public`**, status **`unknown`**. The document the register names — the unpublished working paper dated
14 November 2013 — was read in full from the authors' own department page. **It has no publisher**, so that
copy is the primary carrier and not a copy of anything sold. Its file is named `p_hacking.pdf`, **which
preserves the term the paper was written to retract.**

**The edition question came first and it did not resolve.** A related published article by the same authors
under a different title — The Statistical Crisis in Science, American Scientist 102(6), 460 to 465 —
**could not be obtained**: the journal answered 503 to every request that day, directly and through the
registration agency's redirect. That is a service failure, not a policy, and it may succeed later. **So the
status field says `unknown`** and the entry's Known gaps says the one thing that would settle it. **No
verdict in the entry rests on which document is current.**

**An erratum that is not attached to the document it corrects.** Item 103's source cites that article with
"Erratum at http://andrewgelman.com/2014/10/14/didnt-say-part-2/". **That address now redirects to a
different host, and the redirected page asks whether the reader is human.** So the correction lives on a
weblog, at an address that has changed, behind a check — and a reader of the journal article has no route
from the article to it at all. **A correction that the corrected document does not point to is a provenance
failure of a kind this catalog has not previously had a name for.**

**A record of a preregistered analysis and a record of a data-dependent one are identical.** The paper's
formal contribution is a four-way taxonomy, and its claim is that almost everyone is in case 3 —
"computing a single test based on the data, but in an environment where a different test would have been
performed given different data" — while the argument is conducted about case 4, fishing. **What separates
case 2 from case 3 is a counterfactual about a data set that did not occur.** Everything this repository
keeps about a derivation — provenance as source, method and capture time; `restsOn`; the digest; the rule,
version and explanation a derived value names — describes **what happened**. None describes **what would
have happened with different inputs.**

**The sentence that applies hardest to a corpus built by agents reading sources.** "**The researcher degrees
of freedom do not feel like degrees of freedom because, conditional on the data, each choice appears to be
deterministic.**" Every choice made while writing a catalog entry — which clause to quote, which
applicability verdict, which collision section, which six of a hundred possible assurance questions —
appears, conditional on the source, to be the only reasonable one. The assurance experiment found agents
selecting a stance to control a standing, which is case 4 with intent; **this source says the problem is
present without any of that**, which is the stronger claim.

**So: this wave is a case-3 analysis, and the checkpoint should say so.** No protocol for what an entry
contains was fixed before the sources were read. The eleven sections were; which terms collide, which packs
get corrected and which of a source's claims becomes a finding were not. **That is not a defect to confess
and leave alone** — this paper's own position is that open-ended analysis is where the value is — **but it
fixes what the output may claim.** The corpus is right to have put "our reading of this source for modelling
purposes, the source does not say these things" at the head of every Semantic reading section, and that
line is doing more work than it looked like it was doing.

**The remedy the source proposes is the one this repository already built, and has never applied here.**
Pre-publication replication — an exploratory pass, then a separate confirmatory pass with its protocol
fixed beforehand — is the shape of `docs/assurance-experiment-01-2026-09-20.md`, of its two blind
derivations, and of the blind stage-2 review by a session with no part in the build. **Reached from software
practice there and from psychology here. No catalog entry has ever been derived twice.**

**Four works, fifteen authors, one gap.** Lehmann calls it the frame of reference; Morey and colleagues the
reference class, demonstrated through relevant subsets; Greenland and colleagues make the selection of
results a member of the statistical model; this one calls it the garden of forking paths and says averaging
over the paths is what the number means. **The space of analyses that did not happen determines what the
one that did happen is worth, and it is recorded nowhere.** That is now the strongest convergence this
catalog holds on any question, named independently from four directions.

**A failed assumption voids a qualifier rather than discounting it.** "Once we recognize that analysis is
contingent on data, **the p-value argument disappears**." `src/normative` contests a term when a leaf is
contradicted and names what it closed; it has no state for **the reading is void because the rule that
produced it was selected after the facts were seen.** A discounted value still participates in comparisons
and a void one must not.

**A source that retracts its own coinage, and the second reason is the one worth keeping.** "We regret the
spread of the terms 'fishing' and 'p-hacking'" — first because they impute intent, and second **because a
name that describes the worst case lets everyone who is not the worst case conclude the problem is not
theirs.** `catalog/collisions.md` records what terms mean to different institutions; **it has no way to
record that a term's effect on its readers is the problem with it**, which is the same finding item 104
makes about "confidence", from the other end. The pack uses "p-hacking" as a term of art, citing this
source; recorded, pack not edited.

**"Standard practice in our field" is not a preregistration**, demonstrated: two papers in the same journal
in the same year on the same question drew the fertility-window boundary in two different places, each
calling its own choice standard. **A reading that cites a convention rather than a written rule has cited
something that varies**, and the cheap check is what the neighbouring cases actually did.

**Two collision bullets**, under `## evidence` — strength fixed by what was not done, and by data that
never arrived — and under `## finding`, as **the only entry on that page where a finding's defect is
invisible to the person who made it**. The validator caught that neither word appeared in the entry's
Terminology; **the terminology was widened rather than the bullets weakened**, which is the second time in
three items that check has done real work. **Nothing in `src/` or in any pack was changed.**

### 109. Rubin 1976, recorded as not obtainable (2026-09-25)

**No entry was written.** The row is now `not researched: not obtainable`, the sixth to carry that reason,
and the second in this cluster after Neyman 1937.

**Identity confirmed, three routes tried, all three closed.** Biometrika 63(3), 581 to 592, DOI
10.1093/biomet/63.3.581, confirmed at the registration agency and independently at an institutional
repository which cites it in full. **The publisher** answers an ordinary request with a check asking whether
the reader is human — refused, as at items 105 and 107. **Harvard's repository** holds a record for the
paper; the file behind it answers **401 Unauthorized**, and the only bitstream present is a twelve-byte
text-extraction stub with no original beside it. **The author's own earlier issue of the work**, an ETS
Research Bulletin of June 1975 with its own DOI, sits behind the same kind of check at its publisher — and
**it is a different document and was not substituted**, which is the rule that matters more than the
inconvenience.

**The transferable finding: an aggregator's open-access flag is a claim, not a fact.** The aggregate record
reports this paper's repository copy as **open access, green, licensed CC BY**. The repository's own file
answers 401. **This wave has leaned on that aggregator at items 102 to 108**, and the reliance now has a
known failure mode. It cut both ways at items 105 and 107, where "no repository copy" came from the same
source and supported a not-obtainable finding; **those two rows rest primarily on the publishers' own bot
checks, which were observed directly, and the aggregate record is a secondary fact in each.** No row is
being changed on this, but the register's gap-reason note now says: **check the repository, not the flag.**

**What is public, what it shows, and why it is not an entry.** The publisher's abstract is public and is
substantive. It states two conditions, not one, and says they differ by the kind of inference: for sampling
distribution inferences it is appropriate to ignore the missingness process "if the missing data are
'missing at random' **and** the observed data are 'observed at random'"; for direct-likelihood or Bayesian
inferences, "if the missing data are missing at random **and** the parameter of the missing data process is
'distinct'" from the parameter of interest. And it claims these are "**the weakest general conditions under
which ignoring the process that causes missing data always leads to correct inferences**."

**That is a pack correction available from the abstract alone.** The `statistical-inference` pack's fable 6
turns on a single assumption, missing at random, owned by a named person; its vocabulary row defines a
missingness mechanism with neither companion condition and without the inference-type dependence. **On the
source's own abstract, ignorability is two conditions and which second condition applies depends on what
kind of inference is being made.** Recorded here; **the pack was not edited and no entry was written**,
because an abstract is the author's own summary and the register's rule for this gap reason is that no
summary is put in the source's place.

**Why this is the right call and not the cautious one.** An abstract paragraph is not a preface. At item 106
the publisher's free item ran to four pages and carried the definitions, the standpoint and the stated
audience, which is enough to scope an entry honestly. **One paragraph that summarises a result is exactly
the thing the brief forbids substituting**, and writing an entry from it would put a summary where the
corpus promises normative text.

## Decision analysis cluster, opened 2026-09-25

**Eight interrupted rows, and the shape of the problem is visible from the first two.** In the register's
order: Howard and Abbas 2015; Spetzler, Winter and Meyer 2016; Raiffa 1968; Keeney and Raiffa 1976; Keeney
1992; Kahneman and Tversky 1979; Arrow and Fisher 1974; Ellsberg 1961. **Six of the eight are books from
commercial publishers and two are articles in economics journals.** The statistics cluster refused three of
nine; this one is likely to refuse more, and the rows are being worked in order without pre-reading the
later ones.

### 111. Howard and Abbas 2015, recorded as not obtainable (2026-09-25)

**No entry.** A current Pearson textbook in two editions — a 2008 Prentice Hall printing and the 2015
edition, with a Global Edition of the same year — and **the bibliographic record reports no electronic
access for either**, so there was no lending copy to decline and no open carrier to accept. One guessed
publisher URL returned the wrong product and **the guessing stopped there**, as at item 106.

**Two neighbours were checked and neither helps.** Howard's 2007 chapter "The Foundations of Decision
Analysis Revisited" is paywalled with only a general abstract public, and that abstract contains no
definition. **Howard's 1968 paper of the same title is already an entry in this catalog** — and its own
Known gaps says the decisive thing: it is *not established* whether the definition of a decision as an
irrevocable allocation of resources appears in the 1968 paper or only in the later work.

**So the pack's definition of a decision is still unverified against any source**, and the row now says so.
**The way to settle it is to upgrade `sources/howard-1968-foundations.md`, not to keep trying this row** —
that entry was written in the first wave from secondary pages, its text availability says paywalled, and
the paper sits on a platform this wave has reached before. **That is recorded as the cluster's best
follow-up and was not done here**, because it is a different register row and this wave works one row at a
time.

### 112. Spetzler, Winter and Meyer 2016, recorded as not obtainable (2026-09-25)

**No entry.** Sold by its publisher, whose platform answers an ordinary request with a check asking whether
the reader is human — the fourth time in this wave. The bibliographic record reports **no electronic
access**. The publisher registers the book's **front matter under its own identifier**, which at item 106
was the kind of thing that turned out to be free; here it is behind the same check.

**A pack finding available without the book.** The pack cites this book **jointly with the Wikipedia article
of the same name**, and its provenance line records only the Wikipedia article as fetched. **So the pack's
six elements of decision quality and its weakest-link reading rest on an encyclopaedia article** — one this
register already classifies as a secondary carrier, on its own separate row. That is a stronger statement
than "not verified": **the pack's decision-quality vocabulary has a known secondary source and no primary
one.**

### 113. Raiffa 1968, recorded as not obtainable (2026-09-25)

**No entry.** A 1968 textbook, long out of print and still in copyright. Editions established: the 1968
Addison-Wesley original and a 1997 McGraw-Hill reissue; **the register names the original and that remains
right.**

**A third kind of obstacle, and it needed naming.** The only electronic access recorded anywhere is
**controlled digital lending** — a library loan of a scanned copy. Taking it would mean creating an account,
which this catalog does not do under a standing rule. **So this row is not obtainable here and would be
obtainable to a reader who holds a library card**, which is a materially different statement from "sold" or
"behind a bot check", and the register's gap-reason note now carries it as the fifth distinction. **A loan is
not a copy.**

**What rests on it, and on what that rests.** The pack's own provenance line says it used "bibliographic
pages only" in session. So the decision-tree framing behind two fables and the expected value of sample
information behind A.6 rest on prior familiarity and on nothing this catalog holds — **the third decision
analysis row in a row where the pack's material has no primary source here.**

### 114. Keeney and Raiffa 1976, recorded as not obtainable (2026-09-25)

**No entry.** Three carriers established and none open: the Wiley original of 1976, out of print; the
Cambridge University Press reissue of 1 July 1993; and its online edition of 5 July 2014. **The register
names the Wiley original, and that remains right as the first publication.**

**The Cambridge contents listing was read in full and every item is behind a login** — front matter,
contents, the Preface to the Cambridge University Press Edition, the Preface to First Edition and all
chapters. **That is a useful negative and it corrects a generalisation made two items ago.** At Mayo 2018
the same publisher gave the preface away, and the method note written then said a preface is often the one
free item of a sold book. **It is a per-title decision, not a house rule**, and the memory note has been
amended to say so.

The library record reports the only electronic access as **print-disabled** — a restriction naming a class
of reader this one is not in. **That is a stated restriction, and the rule from item 110 applies: it is a
request, not an obstacle.**

**What rests on it.** The pack cites this book together with Keeney's Value-Focused Thinking behind two
standpoints and four vocabulary rows, and its provenance line for the pair says "search summaries
in-session". **Four decision analysis rows worked, four not obtainable, and in every one the pack's material
turns out to rest on prior familiarity or a secondary page.** That is now a finding about the pack rather
than about any one row, and the cluster's convergence review will have to say so.

### 115. Keeney 1992, recorded as not obtainable (2026-09-25)

**No entry.** Sold by Harvard University Press in printings of 1992, 1996 and 2009; **the bibliographic
record reports no electronic access for any of them.** The registered electronic edition resolves to an
aggregator that answers with a **client challenge requiring JavaScript** — a bot check, refused as at items
105, 107, 109, 110 and 112. **The register names the 1992 first edition and that remains right.**

**Five decision analysis rows worked and five not obtainable.** The obstacles have now been of four
different kinds within one cluster: no electronic edition at all (items 111, 115), a publisher platform
behind a bot check (112, 115), controlled digital lending needing an account (113), and a reissue whose
every item including its front matter is behind a login (114). **None was a price this catalog declined to
pay; in four of the five there was nothing to buy that would have produced a file.**

### 116. Kahneman and Tversky 1979, recorded as not obtainable (2026-09-25)

**No entry.** Three routes and all three closed: the identifier resolves to an aggregator answering with a
**client challenge requiring JavaScript**; the journal's current publisher answers 403 behind a check
asking whether the reader is human; and **the learned society that publishes the journal gates its own page
with "Log In To View Full Content".** The society's page does give the full abstract, which was read and is
not being used as an entry, on the reasoning of items 109 and 110.

**A carrier defect at the publisher's own society, found by checking a citation against the record.** That
page generates its MLA, Chicago and APA citations as "**Tversky, Amos, and Daniel Kahneman**", reversing the
published author order, which both the registration agency and the aggregate record give as **Kahneman then
Tversky**. **A reader copying the publisher's own citation block would misattribute first authorship.** The
wave's standing rule has been to check a citing author's locator; this is the first time the defect is in
the publisher's own apparatus, and the register row now carries the correct order explicitly.

**Six of six in this cluster not obtainable**, against three of nine in the statistics cluster. Two rows
remain and both are journal articles in economics.

### 117. Arrow and Fisher 1974, recorded as not obtainable (2026-09-25)

**No entry.** Three routes, all closed: the identifier resolves to an aggregator answering with a client
challenge, the journal's publisher answers 403 behind a check asking whether the reader is human, and the
economics preprint service lists the article without an open copy.

**This is the row in the cluster that carried a substantive question, and the question stays open.** The
pack's own vocabulary section says the **Arrow-Fisher quasi-option value** — the value of information
preserved by not foreclosing an alternative — and the **Dixit-Pindyck value of waiting**, which includes a
postponement component independent of information, are **not the same quantity**; the pack's option-value
row uses the first reading and names the delay cost separately. **Neither source is held here**, and the
register also carries a low-value row for a 2005 paper on the non-equivalence, which is the third document
in the same dispute and is also not held. **So the pack has correctly identified a distinction it cannot
support from anything this catalog holds**, and the register row now says which distinction.

### 118. Ellsberg 1961, recorded as not obtainable (2026-09-25)

**No entry.** Four routes, all closed: the identifier resolves to an aggregator answering with a client
challenge; the journal's publisher answers 403 behind a check asking whether the reader is human; **the
journal's own legacy open-archive address is dead** and redirects into that same check; and the economics
preprint service lists the article without an open copy. **Nothing was substituted** — Ellsberg's 1962
thesis and any report version are different documents.

**The one row in the cluster whose neighbour is held, and the neighbour already says what is missing.**
`sources/savage-1954.md` records that the pack cites Savage and Ellsberg in a single bullet, and its own
Known gaps says that what Savage wrote about Ellsberg's criticism in his second edition **is not
established**. That gap is unchanged by this item and now has a second reason to stay open.

## Tradition 10 closed: decision analysis

**Eight interrupted rows, no entries, eight not obtainable.** In the register's order: Howard and Abbas
2015; Spetzler, Winter and Meyer 2016; Raiffa 1968; Keeney and Raiffa 1976; Keeney 1992; Kahneman and
Tversky 1979; Arrow and Fisher 1974; Ellsberg 1961. **This is the first cluster in the wave to produce
nothing**, and that is the result rather than a failure to report one.

**Six kinds of obstacle in eight rows, and only one of them was a price.** No electronic edition exists at
all (Howard and Abbas, Keeney); the publisher's platform is behind a check asking whether the reader is
human (Spetzler, Keeney, Kahneman and Tversky, Arrow and Fisher, Ellsberg); the only electronic access is a
library loan needing an account (Raiffa); a reissue puts every item including its front matter behind a
login (Keeney and Raiffa); an access route is reserved to a class of reader this one is not in (Keeney and
Raiffa); and a journal's own legacy open archive is dead and redirects into the check (Ellsberg).
**In six of the eight there was nothing to buy that would have produced a file**, so "we decline to pay" is
not what happened here.

**The finding that matters is about the corpus, not about the rows.** Counted from the register: the
decision analysis section has **five entries** — Arrow 1951, Howard 1966, Howard 1968, Savage 1954 and ISO
31000:2018 — **and every one of the four literature entries is `text_availability: paywalled` and
`research_depth: partial`.** The only entry in the section whose text is held in full is a risk-management
standard. **So `decision-analysis-choice.md` is a pack with no source in this catalog whose text anyone
here has read**, and the eight rows that might have changed that are now all recorded as unobtainable.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **No evidence, and the reason is that no source was read.** A convergence
claim needs two texts; this cluster produced none. **Recording that plainly is the point** — the alternative
would have been to assemble agreement out of abstracts and prior familiarity, which is what the pack itself
did and what this wave exists to stop doing.

*Only look equivalent?* **One, and it was already the pack's own observation, now confirmed as unsupported.**
The **Arrow-Fisher quasi-option value** (the value of information preserved by not foreclosing) and the
**Dixit-Pindyck value of waiting** (which includes a postponement component independent of information) are
not the same quantity. The pack's option-value row takes the first reading and names the delay cost
separately. **Neither source is held, and a third paper on the non-equivalence is a low-value row that is
also not held**, so the pack has correctly identified a distinction it cannot support from this catalog.

*A missing distinction revealed?* **None from any source.** One from the acquisition work: **a loan is not a
copy**, and **an access route reserved to a named class of reader is a request rather than an obstacle**.
Both are now in the register's gap-reason note, and both change what "not obtainable" means for a future
reader with a library card, who would obtain four of these eight.

*Representational, vocabulary-only, or domain-specific?* **Not applicable.** Nothing was read.

*Challenges an invariant or a pack assumption?* **Yes, and it is the cluster's substantive result.** Row by
row the pack's provenance turned out to be secondary: the definition of a decision as an irrevocable
allocation of resources is attributed to a textbook nobody here has read, and `sources/howard-1968-foundations.md`
says it is **not established** whether that definition is in the 1968 paper at all; the six elements of
decision quality and the weakest-link reading rest on an **encyclopaedia article** that this register
classifies as a secondary carrier; the decision-tree framing and the expected value of sample information
rest on "bibliographic pages only"; and two standpoints and four vocabulary rows on the Keeney side rest on
"search summaries in-session". **Four separate pack claims, four secondary or absent sources.** None of this
is new information about the pack's honesty — **the pack recorded all of it itself** — but until now it was
scattered across provenance lines, and it is now one statement in one place.

*Enough to change or introduce a pack?* **No, and nothing could be, since nothing was read.** What the
cluster does justify is a recommendation: **`decision-analysis-choice.md` is the pack least supportable
from this catalog, and the route to supporting it is a library rather than the open web.** The single
highest-value follow-up is not any of these eight rows but **upgrading `sources/howard-1968-foundations.md`**,
whose own Known gaps names the question the whole cluster failed to answer, and whose paper sits on a
platform this wave has reached before.

## Project and programme cluster, opened 2026-09-25

**Three interrupted rows: PRINCE2 7th edition, Managing Successful Programmes 5th edition, and the PMBOK
Guide 6th and 7th editions.** All three are sold frameworks, so acquisition is the first question again.
**But this section does not have the shape of the one before it**, and that is worth saying before the work
starts rather than after: the project cluster's three existing entries are `scrum-guide-2020` (public,
**full**), `eia-748-earned-value` (partially public, **full**) and `iso-21502-2020` (paywalled, partial).
**Two of its three held entries have their text.** Nothing about these three rows should be inferred from
the decision analysis result.

### 119. PRINCE2 7th edition, recorded as not obtainable (2026-09-25)

**No entry.** A commercial manual with no free official text. Three hosts tried: the certification body's
product page for the manual answered **500**; its site root and its PRINCE2 7 Foundation certification page
load but are **rendered in the browser and expose no document**; the brand's own site is the same shell.
**No syllabus or sample was found without guessing addresses, and guessing was not done**, which is the rule
adopted at item 106 and kept since.

**An edition point that could not be closed.** The bibliographic record carries editions only to 2017 and
reports no electronic access for any of them, **so the 7th edition could not be confirmed as current from a
source independent of the publisher.** The row states the 2023 edition on the register's own authority and
says that it is unconfirmed.

**The free neighbour exists and is already held.** Where tradition 7 had to write a regulator's instrument
as a new row, here the open-standard counterpart is in the section already: **ISO 21502:2020**. Its own
register note says the pack read clause structure through secondary summaries and that the standard itself
was not read, so the neighbour is held **as an entry** rather than **as a text** — which is the thing to fix
if this section is ever to rest on something.

### 120. Managing Successful Programmes 5th edition, recorded as not obtainable (2026-09-25)

**No entry.** A commercial manual with no free official text, from the publisher whose site was established
one row earlier to be a browser-rendered shell exposing no documents. **The 2020 edition was confirmed as a
published edition by an independent bibliographic record**, which also reports no electronic access for it —
so unlike PRINCE2 the edition itself is not in doubt here, only the text.

**The edition finding is the sharp one, and it needed no manual.** The pack's own provenance line says the
5th edition came from "prior familiarity and vendor summaries found in search", and that the only text it
read was a **training provider's pre-course workbook for the 2011 edition**, fetched in session. This
register already carries that workbook as its own secondary-carrier row. **So the pack's programme
vocabulary — the business change manager as benefits owner, outputs and capability against outcomes and
benefits — rests on a third-party workbook summarising an edition nine years older than the one the pack
claims to speak for.**

**That is a different defect from the decision analysis cluster's.** There the sources were absent. Here a
source was read, and it was the wrong edition by a third party. **The register's secondary-carrier reason
already marks the carrier; what it did not say until now is that the carrier is also out of date**, and the
row says it.

### 121. PMBOK Guide 6th and 7th editions, recorded as not obtainable (2026-09-25)

**No entry.** The institute's own standards page answers an ordinary request with a check asking whether the
reader is human. **Both editions were confirmed as published by an independent bibliographic record**, which
reports no electronic access for either.

**A structural finding about this register, and it needed no document.** The row names **two editions at
once**. The version model here is one entry per source edition. **So this row cannot become one entry and
would have to be split**, the way a row was split at item 74. That is worth recording because the row has
sat as a single interrupted line since the first wave, and the reason it could never have been discharged
as written is not the acquisition problem.

**And the pack's contrast between the two editions rests on summaries.** Its provenance says "prior
familiarity plus search summaries"; it draws processes against principles, and a benefits owner named in
one edition and unassigned in the other. **Neither edition is held.**

## Tradition 11 closed: project and programme

**Three interrupted rows, no entries, three not obtainable**: PRINCE2 7th edition, Managing Successful
Programmes 5th edition, and the PMBOK Guide 6th and 7th editions. All three are commercial framework
manuals; two publishers, and in both cases the free surface is a browser-rendered marketing shell or a bot
check.

**But the honest verdict on this pack is not the decision analysis verdict, and the difference is the
point.** That section's four literature entries were all paywalled and partial. **This section holds three
entries and two of them have their text in full**: `scrum-guide-2020` (public, full) and
`eia-748-earned-value` (partially public, full); only `iso-21502-2020` is paywalled and partial.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **No evidence; nothing was read.** As at the previous cluster, a convergence
claim needs two texts and this produced none.

*Only look equivalent?* **Nothing new, but the existing collision work can now be graded, and that is the
cluster's most useful output.** The pack's own vocabulary section lists five terms where its sources differ:
**baseline** (an approved version of a work product in PMBOK, a time-phased budget in EIA-748, a set of
approved product versions under change control in PRINCE2, a schedule under configuration control in the
GAO guide), **done**, **issue**, **milestone**, and **who owns benefits** (the business change manager in
MSP, the sponsor in the APM body of knowledge, the senior user in PRINCE2, unassigned in PMBOK 7). **Of the
seven sources behind those five terms, two are held in full — EIA-748 and the Scrum Guide — and five are
not held at all**: PRINCE2, MSP, PMBOK, the APM body of knowledge and the GAO guide. **So the governance
half of every one of the pack's collisions is unsupported by held text and the measurement half and the
rival tradition are supported.** That is a map rather than a complaint, and it says exactly which side of
each contrast a reader may rely on.

*A missing distinction revealed?* **None from a source.** One from the register: **a row that names two
editions cannot become one entry**, and the PMBOK row has been unworkable as written since the first wave
for that reason alone.

*Representational, vocabulary-only, or domain-specific?* **Not applicable.** Nothing was read.

*Challenges an invariant or a pack assumption?* **Yes, once, and it is an edition failure rather than an
absence.** The pack's programme vocabulary — the business change manager as benefits owner, outputs and
capability against outcomes and benefits — **rests on a training provider's pre-course workbook for the 2011
edition**, while the pack claims to speak for the 5th edition of 2020. This register already carried that
workbook as a secondary-carrier row; **what it did not say until now is that the carrier is also nine years
out of date.** That is a different defect from the previous cluster's: there the sources were absent, here a
source was read and it was the wrong edition by a third party.

*Enough to change or introduce a pack?* **No.** The recommendation that follows is narrow and cheap:
**split the PMBOK row into two**, so that a future attempt has something dischargeable to aim at; and treat
`iso-21502-2020` as the one row in this section where reading the text would move the pack, since it is the
open-standard counterpart to all three unobtainable manuals and its own register note says the standard
itself was not read.

### 121a. The two recommendations from the project cluster, carried out (2026-09-25)

**Both were named in the cluster close and both are now done.** They were done at the owner's request,
between items, and **no partially written artefact was left behind**: the Hollnagel research that was in
progress had produced no file, so the repository stayed consistent throughout.

**The PMBOK row is split in two.** It named the 6th and 7th editions in one line, and the version model here
is one entry per source edition, so it could never have been discharged as written. There are now a 2017 row
and a 2021 row, each carrying the same acquisition finding, each separately dischargeable. **The register is
379 rows no longer; it is 380.** The 6th-edition row carries the baseline definition the pack takes from it;
the 7th-edition row carries the contrast the pack draws — principles in place of processes, and a benefits
owner left unassigned — with the note that the contrast rests on search summaries and neither edition is
held.

**ISO 21502 was attempted, and the result is better than a failure and worse than a reading.** The
publisher's record page and browsing platform both answer 403 to an ordinary request. **The browsing
platform opened in a browser with no check at all**, and offered content to an anonymous reader on
acceptance of its Terms of Use. **The terms were read before the checkbox was touched, and the checkbox was
not touched.**

**The applicable licence forbids the thing a catalog entry is.** View-Only Access, in ISO's own words,
forbids making "a permanent or temporary copy (except for cache to display)" of the publication "in whole or
in part"; forbids "extract, scrape, archive, index, or systematically collect"; and forbids use "in whole or
in part, for commercial purposes, training, development, or operation of any **artificial intelligence or
machine-learning system**, dataset, or model". **Accepting those terms and then writing an entry would have
broken the agreement in the act of making it.**

**This is the sharpest instance of a line this wave drew at BAILII** — that a generic bot check is an
obstacle while a notice naming automated readers is a request. **Here it is not a notice at all; it is the
licence being offered.** The owner had authorised accepting the terms, on a description written before the
terms were read; **the terms turned out to forbid the purpose, which is new information rather than a
reversal of the instruction**, and it is reported rather than decided.

**It also names a sixth distinction the gap reasons do not cover: a text can be free to view and unusable
by this catalog.** ISO 21502 is not a gap row — it has an entry — so the distinction is recorded in the
register's gap-reason note and in the entry's own Provenance, which now says why the text will not be read
and what would change that: **a licence, or a national adoption published under different terms.** The
entry's Known gaps now records this as a **licensing gap rather than an access gap**, and states the
consequence plainly: with all three framework manuals unobtainable and this one unusable, **no source in
that register section has had its project-management guidance read by anyone here.**

### 122. Hollnagel 2014, not obtainable — and its free neighbour written (2026-09-25)

**The book: no entry.** Sold by its publisher in printings of 2014 and 2018; the bibliographic record
reports **no electronic access** for either.

**The neighbour: a new register row and a full entry.** EUROCONTROL's own white paper "From Safety-I to
Safety-II", **written by this author with Jörg Leonhardt, Tony Licu and Steven Shorrock**, published on the
agency's public repository, free of charge, no account and no check. **Read in full.** This is the pattern
used three times in tradition 7 — when a sold source cannot be had, write its free neighbour as a new row —
and it is the first time in four clusters that it has produced anything. **The entry says plainly that how
much of the book the paper represents is not established and that the paper does not claim to be a summary
of it.**

**The date came from the file's own production metadata**, 20 September 2013, because the paper carries no
document number and the repository's record page gives no date. **That record page also credits the author
as "EUROCONTROL" and loses all four names**, which is recorded in the entry and in the row, since a reader
citing from the record rather than the document would attribute a four-author argument to an agency.

**The catalog now holds a source its own pack deliberately excludes.** `safety-incident-learning` records
Safety-II in negative space as an unrepresented neighbour and adopts no fable from it. **The exclusion may
well be right** — a pack has to pick a standpoint — **but the reason recorded for it does not match what the
source says about itself**: the pack summarises it as being about what to learn from, while the paper's
claim is about **what a failure is**, and the paper describes the two views as complementary rather than
rival. **Writing the entry is what makes that checkable**; the pack was not edited.

**The finding that bears on a module that exists.** `src/reconnaissance` documents a system from its
documentation, code, tests, screenshots and stakeholder notes, recording each piece of evidence with a
source, a method and a capture time. **Those methods say how the evidence was obtained; none says which of
two worlds it is about.** A specification and an observation of production behaviour can both be READ
evidence; an account of the intended process and an account of what somebody actually does can both be
TESTIMONY. **So the model can hold a proposition about what should happen and a proposition about what does
happen, both well attested, and cannot say they are not the same claim.** The source names both sides —
**Work-As-Imagined** and **Work-As-Done** — and says safety thinking must correspond to the second. **This is
the clearest gap this wave has found in a module that exists.**

**And a design principle of this repository is named by the source as the posture it argues against.**
`AGENTS.md` says the happy path is quiet. `corpus/` records precedents where something broke; the gap
register records what a run could not answer; the assurance experiments record defects. **Everything this
repository learns from is a failure.** The paper's recommendation is the direct contrary — learn by
frequency rather than severity, study the middle of the distribution rather than the tails — **and it gives
its reason: the events at the tails are the easy ones to see and the hard ones to explain.** The repository
has never recorded a run that went right and asked why.

**A second attack on the aggregate-guarantee instinct, from a field unconnected to the first.** Morey and
colleagues produced the case where optimising a procedure's aggregate properties made its individual outputs
unreadable. This source makes the structural version about constraint: "**failures cannot be prevented by
eliminating [performance variability] ... safety cannot be managed by imposing constraints on normal
work.**" **Two unrelated traditions now say the instinct to constrain has a cost its own guarantee does not
show.** Not a reason to stop refusing — a reason for a refusal to be able to say what it forecloses.

**And a third position on bimodality**, which two earlier clusters fought over. The legal tradition insists
a binary is necessary; the statistical tradition calls the boundary arbitrary. **This paper dates the
assumption**: components working "in a bimodal manner" described the systems of the 1960s to 1980s and
stopped fitting when the systems stopped being decomposable. **Neither true nor arbitrary: dated.**

**Two collision bullets**, under `## failure` — where it is the only entry that says a failure is not a
distinct mechanism — and `## performance`, where it is neither of the two senses already on the page and
carries the Work-As-Imagined distinction. **Nothing in `src/` or in any pack was changed.**

### 123. Marx, Patient Safety and the "Just Culture" (2026-09-25)

`catalog/sources/marx-just-culture-2001.md`, research depth **`full`**, text availability **`public`**.

**The acquisition is the mirror image of ISO 21502, decided the same way and on the same day.** The document
was located through a federal patient-safety index and retrieved from **a United States state government
agency's site**. **The right to use it comes from the document, not from the host**: its copyright page
permits reproduction "in whole or in part for noncommercial use" on condition that a stated attribution line
appears. **The notice was read before the text was used, and the entry reproduces the required line.** At
ISO the same order of operations produced a refusal; here it produced a licence. **The order is the method;
the answer is the document's to give.**

**A pack correction that can be counted.** The pack cites this document for "the human error / at-risk
behaviour / reckless behaviour distinction". **This document does not draw it.** Its scheme has **four**
categories — human error, negligent conduct, reckless conduct, intentional rule violation — and it says
**negligence** where the pack says at-risk behaviour. The phrase "at-risk" occurs **once**, in the
conclusion, undefined; "negligen-" occurs **fifty-eight** times. The three-category scheme is the author's
later work. **The difference is not cosmetic**: negligence here is a legal concept with a settled test and a
compensatory purpose, bounded from recklessness by awareness of the risk; at-risk behaviour in the later
scheme is behavioural drift carrying coaching. **Fable 10's disciplinary process would come out
differently.** The pack was not edited.

**This entry supplies the witness the decision analysis cluster failed to produce.** `AGENTS.md` lists "a
decision is judged against what was visible" among the things safest to inherit, and
`decision-analysis-choice` builds A.2 and fable 1 on the decision-against-outcome distinction — **and all
eight rows of that cluster are recorded as not obtainable, so the principle had no held source.** Here it
is, from hospital discipline, with no shared ancestry and with something the decision literature does not
offer: **a real organisation's scoring table in which the distinction is quantified and inverted** — 5
points for no harm and 70 for death, so an intoxicated nurse who harms nobody scores twenty and a
well-meaning nurse whose patient dies scores ninety. **A witness from an unrelated corpus is exactly what
this repository's own rule requires before a principle counts as general.**

**A classification whose author says the classes overlap.** "[T]he 'four evils' are not mutually exclusive
... and they can all occur in the same mishap." `catalog/taxonomy.md` already does this for one field —
`obligation_basis` is list-valued, each value written with its condition — **and every other graded scale
here is a partition.** The reason given is worth keeping: the labels were taken from existing social and
legal usage rather than designed, so the overlap is a property of the language.

**And the other half of item 102's finding.** That item left the corpus with the distinction between a
boundary that is a definition and one that is a cut, and the observation that nothing records which of its
scales are which. **This document's scale is explicitly a cut and it names who sets it** — most
organisations at negligence, many reporting organisations raised to recklessness, and one endpoint nobody
crosses. **A scale in this corpus that recorded its cut, who set it and the observed spread would be
following this form.**

**Two smaller readings.** `src/normative` cannot say whether a provision **prohibits an outcome** or
**prescribes a behaviour**, and the difference decides what evidence can settle it. And a repeated failure
is evidence about the design before it is about the actor — which the assurance experiments read the other
way round first.

**And the statement of this repository's premise from a tradition with no connection to it**: "**Not
reporting your error, preventing the system and others from learning — this is the greatest evil of all.**"

**Two collision bullets**, under `## decision` — where it is the entry that gives the
decision-against-outcome principle a text, the decision-analysis entries above it being unheld — and
`## responsibility`, where accountability attaches to the disclosure rather than to the outcome or the
role, and where it is **the only entry whose scheme says its own categories overlap.**

## Tradition 12 closed: safety and incident investigation

**Two interrupted rows, two entries, one of them a free neighbour and one an unobtainable book.** Hollnagel
2014 could not be had and **EUROCONTROL's white paper was written in its place as a new row**; Marx 2001 was
had in full. **The first cluster since statistics to produce entries, and the first in the wave where every
row ended with something readable behind it.**

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, once, and it is the wave's cleanest instance.** **A decision is judged
against what was visible, not against how it turned out.** `AGENTS.md` holds it; the decision analysis
pack builds two standpoints on it; **and that pack's eight sources are all unobtainable.** Marx reaches it
from hospital discipline, citing social psychology for "severity bias" and a hospital's own points scale for
the counterexample. **No shared ancestry with the decision-theory line, and a quantified demonstration the
decision-theory line does not supply.** This is what the repository's rule means by a witness from an
unrelated corpus.

*Only look equivalent?* **Yes, in one place, and it is inside the pack rather than between sources.** The
pack's summary of Marx uses the author's later three-category scheme; the document holds a four-category
one with a different middle term and a different legal frame. **Two schemes by one author, twenty years
apart, cited as one.** This is the ancestry problem the terminology assessment warned about, appearing as a
citation rather than as a definition.

*A missing distinction revealed?* **Three.** A rule that **prohibits an outcome** against one that
**prescribes a behaviour**, which `src/normative` cannot express and which decides what evidence settles
it. **Work-As-Imagined against Work-As-Done**, which `src/reconnaissance` cannot express and which decides
whether two well-attested propositions are the same claim. And **who sets the cut** on a graded scale, which
no scale in this corpus records.

*Representational, vocabulary-only, or domain-specific?* **The first two are representational** — each
needs a new thing recorded, not a new word. The third is **neither**: it is a documentation rule, and it
could be applied to the corpus's existing scales tomorrow without changing any type.

*Challenges an invariant or a pack assumption?* **Yes, three times.** The pack's Marx attribution is to the
wrong scheme. The pack's exclusion of Safety-II is recorded with a reason that does not match what the
source says about itself. And **`AGENTS.md`'s "the happy path is quiet" is named by the EUROCONTROL paper
as the posture it argues against**, with its reason: the events at the tails are the easy ones to see and
the hard ones to explain. **Everything this repository learns from is a failure**, and it has never recorded
a run that went right and asked why.

*Enough to change or introduce a pack?* **No.** But this cluster is the first in four to leave a
recommendation that is not about acquisition: **the decision-against-outcome principle now has a held
witness from outside decision analysis**, so the `decision-analysis-choice` pack's A.2 and fable 1 can be
attributed to a text rather than to prior familiarity — by citing a patient-safety primer, which is an
honest citation and an odd-looking one, and the oddness is the evidence.

### 124. The IIA's Three Lines Model (2026-09-25)

`catalog/sources/iia-three-lines-model-2020.md`, research depth **`full`**, text availability
**`public`**. **The catalog's two hundredth entry.**

**The row said "not attributed" and the first job was identification.** The pack names the phrase "three
lines of defence" in its negative space and cites no document. The document is the Institute of Internal
Auditors' position paper, free from the issuer in more than twenty languages, no account and no check.

**And the identification immediately produced an edition finding.** The register planned this as
`iia-three-lines-model-2020`; the paper's own copyright page reads "Copyright © 2020 ... **Updated
September 2024**". **The current text is the 2024 update**, which aligns its vocabulary with the Global
Internal Audit Standards glossary. The identifier is kept for continuity and the version block records what
it actually is.

**A declared definitional dependency between two entries this catalog holds, which is rare.** Nine of the
paper's key terms carry an asterisk and the note that they come from the Standards glossary — **and the
Standards are a held entry here.** The terminology assessment distinguished lineage a source **declares**
from lineage the catalog **observes**, and said almost everything on the collisions page is the second kind.
**This is the first clean instance of the first kind between two held entries**: a change in the glossary
propagates into this paper by the issuer's own rule rather than by our inference.

**The third source in this wave on naming, and the only one that states the cost of its choice.** Morey and
colleagues held the name responsible and offered "coverage procedure" instead. Gelman and Loken retracted
their own coinages. **This paper keeps its name "in the interests of familiarity" and then disclaims, in a
footnote, everything the name implies**: the lines "are not intended to denote structural elements but a
useful differentiation in roles"; a governing body would logically be a line and is not called one "to avoid
confusion"; and "**the numbering (first, second, third) should not be taken to imply sequential operations.
Instead, all roles operate concurrently.**" **Three traditions, three remedies — rename, retract, disclaim.**
The collisions page records what terms mean; **no bullet on it records what a term's own issuer wishes it
did not imply.**

**Independence defined negatively is the rule this repository practises and has never stated.** The paper:
independence is "safeguarded by **not making decisions** or taking actions that are part of management's
responsibilities ... **and by declining to provide assurance on activities for which the function has
current, or has had recent, responsibility**"; where that fails, the assurance must "be undertaken by a
qualified third party". **That is exactly the blind stage-2 review's construction** — a session with no part
in the build, the previous review or the repairs — **and exactly what the earlier review conceded when it
recorded that it was run by the same session that built it and said so.** The repository has the practice,
the honesty to disclose when it was not followed, and no rule. **The paper supplies the rule, its test and
its remedy.**

**And a consequence the repository has not drawn.** Second line roles are "never fully independent from
management, **regardless of reporting lines and accountabilities**". By that classification `tests/`,
`mutations/` and the determinism lint are **second line, not third**, however carefully separated in the
tree, because the same effort wrote them and the thing they check. **That is not an argument against the
mutation suite; it is an argument that a passing suite is management's attestation and should be labelled
one.**

**A third axis for a qualifier.** The kernel's authority classes order a value by **how it was produced**.
Mayo added **what was done to try to break it** (item 106). This paper adds **the producer's relation to the
subject**, and unlike the other two it arrives with an ordering already worked out: the party that did the
work, a party inside management that did not, an independent internal party, an external one. **The corpus
measures the first axis and lacks the other two.**

**Two collision bullets**, under `## independence` — the only entry making independence a property of a
refusal rather than of a structure, and the only one saying a reporting line cannot create it — and
`## assurance`, where four positions are ordered by the provider's relation to the work, **a different axis
from every other entry on that page.**

**Half the row's subject is still unidentified and the row says so.** The register's line names "three lines
of defence, **and assurance mapping**". This document does not discuss assurance mapping at all, and no
document for that phrase has been found. **The row is discharged for what was identified and honest about
what was not.**

## Tradition 13 closed: risk

**One interrupted row, one entry.** The cluster is the smallest in the wave and it closed on the first item.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, once, and it is the third leg of a pattern the wave has been
accumulating.** Three sources in three unrelated fields have now found that a name causes a systematic
misreading and have each chosen a different remedy: **rename** (Morey and colleagues, statistics),
**retract** (Gelman and Loken, psychology), **disclaim** (this paper, internal audit). **Three fields, no
shared ancestry, one problem.** What makes it more than an anecdote is that each names the cost of its
choice, and only this one pays the cost of keeping a misleading name and says why: familiarity.

*Only look equivalent?* **Yes, once, inside the corpus rather than between sources.** The
`risk-management` pack requires every confidence to name its object; this paper ranks assurance by **who
gives it**, irrespective of method or reporting line. **A register entry could satisfy the pack's rule and
still be an attestation by the party that did the work**, and nothing would show it.

*A missing distinction revealed?* **One, and it is sharp.** **Independence as a refusal rather than as a
structure.** Nothing in this repository distinguishes a check written by the party that wrote the thing
checked from one written by a party that did not, and the paper says the first cannot be independent however
it reports.

*Representational, vocabulary-only, or domain-specific?* **Representational.** It would require recording
the relation between a producer and a subject, which nothing here holds.

*Challenges an invariant or a pack assumption?* **Yes.** It answers a question the pack recorded as open —
whether the same risk can have two owners — with a source-backed no: responsibility for managing risk stays
with first line roles even where a second line function monitors it, so an owner and a monitor are not two
owners. And it reclassifies the repository's own validation machinery as an attestation rather than as
assurance.

*Enough to change or introduce a pack?* **No.** One source, one field, and the repository's own rule is that
generality begins with a witness from an unrelated corpus. **The naming finding has three and is the
candidate to watch**; the independence finding has one and is recorded as a question.

### 125. OIML V 1:2022, the international vocabulary of legal metrology (2026-09-25)

`catalog/sources/oiml-v-1-2022.md`, research depth **`partial`**, text availability **`public`**. **The
row named a body and no document**; the document is OIML V 1, Edition 2022, approved at the 57th CIML
meeting in October 2022 and superseding Edition 2013. Free from the issuer, no account and no check. The
issuer's own vocabularies index is a browser-rendered shell exposing nothing, so the file was located by
search rather than by guessing an address.

**Partial, and the entry says exactly which parts.** Three of seven clauses and the opening of the normative
annex were read in English; four clauses — including clause 6 on software in legal metrology, the one most
likely to matter here — were not. **The document is bilingual in parallel columns and the French column was
not read at all**, which for a text issued as one bilingual whole is a real gap and not a formality.

**Verification defined by its artefact, which is a clean collision with a document this catalog holds.**
Clause 2.09: a "conformity assessment procedure (other than type evaluation) **which results in the affixing
of a verification mark and/or issuing of a verification certificate**". The general vocabulary of metrology
makes verification the provision of objective evidence that requirements are fulfilled. **Here an instrument
is verified because a mark exists.** The repository's machinery is epistemic throughout — an evaluation is a
derived reading, evidence has a method and a capture time — and **nothing in it can express a claim whose
truth condition is that a particular authority affixed a particular artefact.**

**A second declared definitional dependency between held entries, one item after the first and stronger.**
Item 124 found the IIA drawing nine terms from its own Standards glossary by an asterisk convention. **This
document cites its sources per term and by clause** — "[OIML V 2-200:2012, 4.26]", "[OIML V 2-200:2012,
2.2]" — and OIML V 2-200 is the general vocabulary this catalog holds. **That is machine-checkable lineage
rather than a convention**, and the terminology assessment called this shape definition-level lineage and
said the corpus had no structure for it. **Two instances in two consecutive items, from unrelated issuers,
is the first evidence the shape is common rather than incidental.**

**And a third issuer statement about its own term's misuse, in as many items.** Item 124's paper disclaimed
what its name implies. **This one forbids a synonym**: "The term 'tolerance' should not be used to designate
'maximum permissible error'." `catalog/collisions.md` holds competing senses and has no place for either
kind of statement. **The page records what terms mean to different institutions; it cannot say what an
institution says its term must not mean.**

**An issuer that publishes the standing of its own document classes.** Recommendations are model regulations
members are to implement to the greatest possible extent; Documents and Guides are informative; Basic
Publications govern its own machinery; Vocabularies sit apart; and **Expert Reports "are written solely from
the viewpoint of their author ... Thus, they do not necessarily represent the views of the OIML."** Item 102
held an editorial that disclaimed institutional endorsement in its first line, and the finding then was that
an `issuer` field would have been wrong in a way no reader could catch. **Here an issuer has a standing
document class for exactly that case**, so the disclaimer is a property of the series. **A catalog that
recorded a source's class within its issuer's own scheme would inherit that work instead of redoing it.**

**A scope that varies by country is not the same as a rule that applies in some countries.** "The scope of
legal metrology may be different from country to country." The applicability model has jurisdiction tokens
that say **where a source bites**; this note says **what its subject covers** differs by jurisdiction, and
the model cannot tell those apart.

**The validator did real work three times in one item**, which is worth recording because it is the fourth
item running where it has. It rejected a `versions` status this entry invented, caught `shall` in two
sections where the rules forbid it — **including inside a quotation, which is the rule working as intended**
— and caught an `uncertainty` collision bullet whose entry never used the word. **The bullet was wrong, not
the check**: uncertainty appears five times in the document and is defined nowhere, and the terminology now
records that, with the footnote sending readers to the GUM under the OIML's own designation.

**Two collision bullets**, under `## verification` — the only entry where an instrument is verified because
a mark exists — and `## uncertainty`, where a maximum permissible error is "permitted by specifications or
regulations", **a limit set by an authority rather than a property estimated from data**.

## Tradition 14 closed: metrology

**One interrupted row, one entry**, and like the risk cluster it closed on its first item.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **No.** One source, and its agreements with the general metrology vocabulary
are declared citations rather than independent arrivals — **which is the opposite of convergence and is
worth saying so plainly**, because a reader comparing the two vocabularies would find them agreeing
everywhere and the agreement means nothing.

*Only look equivalent?* **Yes, and it is the cluster's finding.** **Verification** in this document and in
the general vocabulary this catalog holds are different acts under one word, and the pack's row uses the
general sense. **Maximum permissible error** and **tolerance** look like synonyms and the document forbids
treating them as such.

*A missing distinction revealed?* **Two.** A claim whose truth condition is **an artefact affixed by an
authority**, which nothing in the repository can express. And a **term whose scope varies by jurisdiction**,
against a rule that applies in some jurisdictions, which the applicability model conflates.

*Representational, vocabulary-only, or domain-specific?* **The first is representational.** The second is a
defect in `catalog/applicability-model.md` and could be fixed by a documentation rule.

*Challenges an invariant or a pack assumption?* **It sharpens one rather than challenging it.** The pack
calls this material "the Error Approach's regulatory home" and treats the older language as survival. **This
document shows the language is administrative rather than merely old**: a maximum permissible error is what
a regulation can enforce, and a verification is what an inspector can point at. **That is a better reason
for its persistence than inertia**, and the pack's characterisation was fair but incomplete.

*Enough to change or introduce a pack?* **No.** One source in one field.

### 126. UCC sections 2-508, 2-606, 2-607 and 1-308 (2026-09-25)

`catalog/sources/ucc-article-2-sale-of-goods.md`, research depth **`partial`**, status **`unknown`** on
purpose. All four sections read in full from a carrier authorised by the rights-holder's own editorial
board.

**The carrier states two limits about itself and both matter.** It shows "**the version which is most widely
adopted by states**" — **a rule about adoption, not about currency** — and "due to license restrictions" it
omits the official comments. **The version model cannot record the first.** Its `status` values —
current, amended, superseded, withdrawn, evolving, unknown — are all statements about the document's own
condition; **none can say "this is the modal edition and which official version it is has not been
established".** `unknown` is the only honest value and the entry says why.

**A fourth licence shape in four days, and this one is recorded rather than resolved.** The permission is
"for the limited purposes of **study, teaching, and academic research**". The entry quotes short passages
with attribution for study and research, and says plainly that **whether a private engineering corpus is
"academic research" is not something this catalog can settle for itself**, so the owner sees the condition
instead of being told it was met. Against ISO (forbids the use), Marx (permits reproduction on an
attribution condition) and the IIA (silent on quotation), **this is the first licence whose fit depends on
what this repository is.**

**An absence that is constitutive, which is the opposite of the repository's policy.** 2-606(1)(b): a buyer
accepts by failing to reject — **but not until a reasonable opportunity to inspect has passed.**
`src/scenario` types absences and `src/normative` holds that uncovered time is never read as held; **those
are rules for not over-reading silence.** This section over-reads silence deliberately and guards it with a
precondition: **the opportunity, not the silence, does the work.** The corpus has no construct for an absence
that creates a state once a named precondition is satisfied.

**A duty to report whose breach extinguishes the claim — three items after the same structure appeared in
patient safety.** 2-607(3)(a): notify "**or be barred from any remedy**". Marx at item 123 said "not
reporting your error ... is the greatest evil of all" and **had no sanction to attach to it.** Here is the
sanction, in a commercial statute with no connection to that tradition: **the failure to give notice
destroys the entitlement the notice would have been about.** Two traditions, one structure — the failure to
report outranks the thing reported — **and this repository, built on recording, has never given a missing
record a consequence of any kind.**

**Performing without conceding, which nothing here can express.** 1-308: perform "with explicit reservation
of rights", in the words "without prejudice" or "under protest", and keep everything refusing would have
kept. **Neither `src/scenario` nor `src/normative` can say that an act was performed and that performing
it concedes nothing** — and the wave's own acquisition work does this constantly, recording what a
publisher's terms say while acting on a different reading of them.

**And an act that moves a burden.** 2-607(4): acceptance puts the burden of establishing breach on the buyer.
**The repository's standings are properties of derivations and none of them moves with anything the subject
does.**

**Three consecutive items where the document held is not the document that binds.** ISO 21502 bites when a
contract names it; OIML V 1 when a regulation adopts it; this when a state enacts it. **`obligation_basis`
was built for exactly this, and three unrelated traditions in a row needing it is evidence that the
separation of a text from its force is not an edge case.**

**Two pack findings.** All four of the pack's citations are confirmed and its descriptions are accurate, but
**one is sharper in the statute**: the notice clock runs from when the buyer "discovers **or should have
discovered**" the breach, **so it can start before anybody knows anything** — which is the part that decides
disputes and the part a model would have to represent. And **2-607(4) has no row in any pack**: an act by one
party relocating a burden of proof is a joint between the contract pack and the legal-evidence pack, and
neither holds it.

**Two collision bullets**, under `## acceptance` — the only entry where silence is the act — and
`## performance`, the only one that lets a party do the thing and keep the objection.

## Tradition 15 closed: contract and commercial

**One interrupted row, one entry**, the third single-row cluster in a row to close on its first item.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, once, and it is the strongest cross-tradition pairing since the
statistics cluster.** **A failure to report outranks the thing reported.** Marx 2001 states it as a
conclusion about accountability and attaches no consequence; UCC 2-607(3)(a) attaches the maximum one, a
total bar on every remedy. **Patient safety and commercial sales, no shared ancestry, one structure** — and
the pairing is stronger for the fact that one of the two supplies exactly what the other lacks.

*Only look equivalent?* **Yes.** **Acceptance** here is constituted by conduct and priced in remedies; the
audit and assurance entries on that collision page use the word for a practitioner's or a body's
disposition of a matter. **Same word, and one of them can be performed by saying nothing.**

*A missing distinction revealed?* **Three.** An **absence that is constitutive once a precondition is
satisfied**, which is the inverse of every absence rule in the repository. An **act performed under
reservation**, which nothing here can express. And an **act that moves a burden**, where every qualifier the
corpus computes is a property of a derivation and moves with nothing the subject does.

*Representational, vocabulary-only, or domain-specific?* **All three are representational.** None is a naming
problem and none could be fixed by documentation.

*Challenges an invariant or a pack assumption?* **Not an invariant, and two pack gaps** — the notice clock's
constructive-discovery limb, and the burden shift that no pack holds.

*Enough to change or introduce a pack?* **No.** But the report-or-forfeit structure now has two unrelated
witnesses, which by this repository's own rule is where generality begins, and it is recorded as the
cluster's one candidate.

### 127. ISA 230, Audit Documentation (2026-09-25)

`catalog/sources/isa-230.md`, research depth **`full`**, read from the issuer's own 2025 Handbook, the
same carrier the other fifteen ISA entries came from. **The row recorded "no edition given"**; the edition is
settled as the clarified text effective for periods beginning on or after 15 December 2009, as conformed in
the 2025 printing, and `status` is `amended` for that reason.

**A standard about what a record of reasoning must contain, which is this repository's own subject, and its
operative test is a reader.** Documentation must be "**sufficient to enable an experienced auditor, having no
previous connection with the audit, to understand**" the procedures, the results and the "significant
matters ..., the conclusions reached thereon, and **significant professional judgments** made in reaching
those conclusions". **That is the blind reviewer, made a property of the document rather than of the
process.** The repository runs blind reviews and **has no standard for what a record must contain to support
one** — the blind stage-2 review succeeded on the reviewer's skill and the module's tests, not on a stated
sufficiency condition the record was built to meet.

**A duty to record the handling of contradicted evidence — the rule the assurance experiment needed.**
Paragraph 11: where information is inconsistent with the final conclusion on a significant matter, document
**how the inconsistency was addressed**. `src/reconnaissance` refuses to weigh a contradiction away and
`src/normative` contests a term when a leaf is contradicted; **both are refusals, and neither requires the
resolution to be recorded as its own item.** The experiment found agents putting reasoning in a note the
derivation cannot read. **This is the requirement that makes such a note a required artefact rather than a
side effect.**

**A departure is permitted, and the permission is an artefact with two required contents.** Paragraph 12
allows departure from a relevant requirement in exceptional circumstances, on condition the record says
**how the alternative achieved the requirement's aim** and **why**. **This is the third source in the wave to
press on `AGENTS.md` principle 8's refusal instinct** — after the uniformly most powerful procedure whose
optimality made its outputs unreadable, and the claim that safety cannot be managed by constraining normal
work — **and the first to offer a construction rather than an objection.** A refusal overridable by a record
naming the aim and the reason is a different machine from one that cannot be overridden, and this standard
shows the difference survives in a regime that is taken seriously.

**A closed two-case rule for when a requirement does not apply.** A19: not relevant **only** where the whole
standard is irrelevant, or where the requirement is conditional and its condition is absent.
`catalog/applicability-model.md` has four open verdicts, two of which have no counterpart here — **and that
is not a defect in either.** The catalog's verdicts read a source's trigger from outside; this rule is inside
a regime that knows its own conditions. **`src/normative`'s conditions with declared settlers are closer to
A19 than the catalog's verdicts are**, which is worth knowing about a module built independently.

**A tolerance rule, and the second in the wave.** A7: "it is neither necessary nor practicable ... to
document every matter considered, or professional judgment made", and compliance "demonstrated by documents
included within the audit file" need not be recorded separately, "as in a checklist, for example". Item 103
found the same shape in statistics, flagging only errors not "true enough for practical purposes". **Two
unrelated professions now say completeness of record is not the goal**, and this one gives the operational
test: **redundancy with what the file already demonstrates.**

**Two evidential jobs for one record, and the corpus does one.** Paragraph 2: the documentation is evidence
of the basis for the conclusion **and** evidence that the work was planned and performed in accordance with
the standards. Entries, precedents and models do the first. **Nothing in the repository is a record that its
own method was followed — except this page, which exists by instinct and is required by nothing.**

**And the file closes.** Assembly ordinarily within sixty days; nothing deleted before a retention period
ordinarily no shorter than five years; every later change carrying its reasons, author, date and reviewer.
`AGENTS.md` holds that corrections supersede and never overwrite. **This standard adds the two things that
rule lacks: a moment after which the regime changes, and a floor under retention.** A corpus with no closing
moment cannot distinguish a working revision from a correction to a closed record, and makes no such
distinction now.

**Two collision bullets**, under `## record` — the only entry whose sufficiency is a property of a reader,
and the only one that **bounds** what a record should contain — and `## review`, where the method is
irrelevant and **the extent must be on the record**.

## Tradition 16 closed: audit and assurance

**One interrupted row, one entry.** The fourth single-row cluster in a row to close on its first item.

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes, and it completes a three-legged pattern the wave has been
accumulating.** **A qualifier depends on the holder's relation to the work.** Item 106 added what was done to
try to break a claim; item 124 made independence a property of what an assurer declines to do and ranked
assurance by the provider's relation to the subject; **this standard applies the same relation to the
artefact** — sufficiency for a reader "having no previous connection with the audit". **Philosophy of
statistics, internal audit, external audit; no shared ancestry; one axis the corpus does not measure.**

*Only look equivalent?* **Yes.** **Review** here is indifferent to method and insists on a recorded extent;
the litigation entries on that page distinguish a review from a re-hearing by what the reviewer may do.
**Same word, one about scope and one about power.**

*A missing distinction revealed?* **Two.** A **closing moment** after which a record's rules change, which
the repository has no equivalent of. And a **documented departure**, which is a third state between complying
and being refused.

*Representational, vocabulary-only, or domain-specific?* **Both are representational**, and the second is the
more consequential: it would change what a refusal is.

*Challenges an invariant or a pack assumption?* **Yes, one invariant, and gently.** Principle 8's
deterministic validation refuses; this standard shows a serious regime in which a requirement may be departed
from on a record that names the aim and the reason. **Two other sources in this wave objected to the refusal
instinct and neither offered an alternative; this one does.**

*Enough to change or introduce a pack?* **No.** But it is the strongest candidate the wave has produced for
an actual change to `src/`, and it is recorded as a question rather than acted on.

## The leftover backlog is finished

**Sixty-four interrupted rows became zero.** The reason `not researched: interrupted` now holds no rows:
every source the first research wave planned and never wrote has been researched, recorded as not
obtainable, or reclassified. The eight clusters worked since the named traditions closed:

| cluster | rows | entries | not obtainable |
| --- | --- | --- | --- |
| statistics and scientific evidence | 9 | 6 | 3 |
| decision analysis | 8 | **0** | 8 |
| project and programme | 3 | **0** | 3 |
| safety and incident investigation | 2 | 2 | 0 |
| risk | 1 | 1 | 0 |
| metrology | 1 | 1 | 0 |
| contract and commercial | 1 | 1 | 0 |
| audit and assurance | 1 | 1 | 0 |

**Twenty-six rows, twelve entries, fourteen not obtainable**, plus one new row written as a free neighbour
and one row split in two. **The two clusters that produced nothing were both made of commercial books**, and
in six of those eleven rows there was nothing to buy that would have produced a file.

**What the wave should be judged on is not the count.** Of the twelve entries, **four corrected a pack's
account of its own source** — Marx cited for a scheme he published later, Lehmann filed as a party to a
dispute he resolved, the inference-and-decision separation credited to a party who disclaimed it, and the
six elements of decision quality resting on an encyclopaedia article. **Three recorded a licence decision
that went against the obvious move**, and one of those went against an instruction, because the terms turned
out to forbid the purpose. **And one cluster's honest answer was that it produced nothing**, which is the
result rather than a failure to report one.

### 110. Kerr 1998, recorded as not obtainable (2026-09-25)

**No entry.** The row is `not researched: not obtainable`, the seventh to carry that reason and the third in
this cluster.

**Two routes, and the second closed by a statement rather than by an obstacle.** The publisher answers an
ordinary request with a check asking whether the reader is human. **The author deposited the paper in his own
university's repository**, and that record says of the file: "Restricted due to publisher copyright policies
... **Restricted to Repository staff only**". **The holder has said in words that the file is not for this
reader, so it was not requested.**

**That is the distinction item 107 turned on, now with a clean case on each side.** At Springer a page
carried a heading implying restriction while **the same page's own link served the file unauthenticated**,
and the entry recorded both facts and asserted only what happened. Here the repository **states** the
restriction. **A stated restriction is a request; a user-interface label is not** — the same line this wave
drew between a notice naming automated AI readers and a generic bot check, and the register's gap-reason
note now carries it.

**What is public.** The abstract gives the definition verbatim — HARKing is "presenting a post hoc
hypothesis (i.e., one based on or informed by one's results) in one's research report **as if it were, in
fact, an a priori hypotheses**" — and the author's own concession that whether its costs exceed its benefits
"is a complex one that ought to be addressed through research, open discussion, and debate". **Quoted here
as the abstract; no entry was written from it**, on the same reasoning as item 109.

**The pairing the checkpoint predicted holds, on the abstracts alone.** Kerr's object is a
**misrepresentation**: a hypothesis formed after the results, presented as if prior. Item 108's object needs
no misrepresentation at all — a single analysis, honestly reported, chosen by a rule that was a function of
the data. **Gelman and Loken retract exactly Kerr's framing** — "we regret the spread of the terms 'fishing'
and 'p-hacking'", because naming the worst case lets everyone who is not the worst case conclude the problem
is not theirs. **Kerr names the intentional case and Gelman and Loken say naming it was the mistake.** That
is a real disagreement between two rows of one cluster, and it is recorded without either paper being held
in full.

## Tradition 9 closed: statistics and scientific evidence

**Nine interrupted rows: six entries, three not obtainable.** In the register's order: Wasserstein, Schirm
and Lazar 2019; Greenland and six colleagues 2016; Morey and four colleagues 2016; **Neyman 1937 (not
obtainable)**; Mayo 2018; Lehmann 1993; Gelman and Loken 2013; **Rubin 1976 (not obtainable)**; **Kerr 1998
(not obtainable)**. The rows span two packs, `statistical-inference.md` and
`scientific-evidence-reproducibility.md`.

**This is the least reachable material the wave has met, and the observation is worth stating plainly.**
Three of nine rows could not be had — the highest refusal rate of any cluster — and every closure was of the
same shape: a check asking whether the reader is human, or a stated restriction. **A literature whose own
subject is the honest reporting of evidence is the hardest literature in this catalog to read.** Two of the
six that were obtained needed unusual routes: a book's single free item, its preface; and a damaged scan of
a reprint in another publisher's book. **No challenge was completed and no paywall was circumvented.**

**And two of the pack's own reported failures were not failures.** The pack recorded unreadable PDFs for
Gelman and Loken and for the 2019 editorial; both are readable, the first at the authors' department page
and the second at its publisher under an open licence. **The pack's account of what it could not get was
wrong twice and right once** (Lehmann, whose original is genuinely behind a check).

**Convergence review, bounded as the wave requires.**

*Independently rediscovered?* **Yes — and the honest form of the answer is two lineages, not four
discoveries.** The claim is that **the space of analyses that did not happen determines what the one that
did happen is worth**, and four works name it: Lehmann's **frame of reference** ("the real or hypothetical
sequence of events that determine the meaning of any probability statement"), Morey and colleagues' **relevant
subsets** (two equally valid long-run probabilities for one observed interval), Greenland and colleagues'
**statistical model** that includes "how the analysis results were selected for presentation", and Gelman
and Loken's **garden of forking paths** ("averaging over all paths is the fundamental principle underlying
p-values"). **But the ancestry has to be counted before the agreement does.** Lehmann and Morey share an
upstream that Lehmann names outright — Fisher's condition that "no subset of the entire set, having a
different proportion, can be recognized" — and Greenland cites Gelman and Loken. **So this is two lineages,
a conditioning one and a selection one.** What makes it convergence is that the two arrive at the same
structural claim **from different objects** — one from which repetitions the probability is over, the other
from which analyses could have been run — and **nothing connects them**: Morey and colleagues do not cite
Gelman and Loken, and Lehmann predates them by twenty years. **Two independent lineages is the finding;
fifteen authors is not.**

*Only look equivalent?* **Yes, in three places.** **"Significance" reads as one campaign and is four
positions**: a property of a test statistic under a threshold (the ASA statement), a phrase to stop using
(Wasserstein and colleagues), not a property of the phenomenon at all (Greenland item 13), and a
threshold whose origin was typographic and whose dispute Lehmann says there is no need to have.
**"Uncertainty"** is the analyst's post-data state of knowledge for Morey and colleagues and a parameter
attached to a measurement result for the GUM — already on the collisions page, now with a second side.
**"Exploratory"** is a **standing** assigned to a finding by Gelman and Loken (real, to be read with
awareness of "uncertainty and fragility") and a **class of method** in Mayo's preface, alongside estimation
and prediction. One word, a property of a claim and a kind of work.

*A missing distinction revealed?* **Three, and the first is the cluster's largest finding.** **A qualifier's
reference class is never recorded here.** Every qualifier this repository derives — R1, a work item's
confidence, an answer claim's grounding, an evaluation's standing — is a property of a procedure over a set
of cases the corpus does not name, and Morey and colleagues supply the worked counterexample where two such
sets give 50 per cent and 5 per cent for the same object. **Second: a preregistered rule and a
data-dependent rule produce identical records**, and what separates them is a counterfactual about inputs
that did not occur; provenance, `restsOn` and the digest all describe what happened. **Third: a qualifier
computed under a failed assumption is void, not discounted** — "the p-value argument disappears" — and
`src/normative` has a state for a contested term and none for a void reading.

*Representational, vocabulary-only, or domain-specific?* **All three of those are representational**, which
is why none of them was built. Each would require a new thing to be **recorded** — a reference class, a
counterfactual about a rule, a void state — not a new word for something already held. A fourth candidate,
**Mayo's second axis** (a claim may be probable and terribly tested, and this corpus measures only where a
claim came from) is representational too and **rests on a single source**, so it is recorded as a question.

*Challenges an invariant or a pack assumption?* **Yes, more than any cluster so far, and in both
directions.** Against the packs: the `statistical-inference` pack files Lehmann among sources that
**disagree** about significance, in a paper whose abstract calls the two theories "complementary rather than
contradictory"; its inference-against-decision separation is credited to two schools although **Pearson
disclaimed it**; it uses "p-hacking" as a term of art while citing the paper that **retracts that term**; it
took Morey's diagnosis and rejected his prescription without recording the standpoint; and Rubin's abstract
shows its single missing-at-random assumption is **two conditions that differ by the kind of inference**.
Against the repository: `AGENTS.md` principle 8 makes deterministic validation an **aggregate** guarantee
about a mechanism, and Morey's uniformly most powerful procedure is the worked case where an aggregate
optimum has unreadable individual outputs; the mutation suite **is** a severity requirement, applied to the
repository's own code and to nothing in a model; and the corpus's four-valued scales meet "results should
not be trichotomized, **or indeed categorized into any number of groups**, based on arbitrary thresholds".

*Enough to change or introduce a pack?* **No, and the reference class is the case where saying no costs
something.** It has four works behind it across two lineages, which is more support than most things in this
corpus have. **But statistics is one corpus**, and this repository's own rule is that a witness from an
unrelated corpus is what begins to justify generality. Tradition 8 came closest with In re B's allocation of
doubt, and that is about **burden**, not about which cases a rate is a rate over. **So it is recorded as an
open question with the authority that could settle it, and the next unrelated tradition that touches it is
what would change the answer.** Nothing in `src/` and nothing in any pack was changed by this cluster.

*One thing the cluster says about this wave itself.* Gelman and Loken's case 3 — a single analysis, chosen
by a rule that was a function of the data, indistinguishable in the record from a preregistered one —
**describes how every entry in this catalog is written.** No protocol for an entry's content was fixed before
its source was read. The remedy the paper proposes, an exploratory pass followed by a separate confirmatory
pass with its protocol fixed beforehand, **is already built in this repository** as the blind derivations of
the assurance experiment and the blind stage-2 review. **It has never been applied to a catalog entry.**
That is the clearest piece of work this cluster has pointed at, and it is not research; it is an experiment
the repository already knows how to run.

## Convergence review, tradition 1: audit and assurance (2026-09-18)

Bounded, performed after the tradition was completed and not before. Fourteen units: twelve ISA standards,
one Union directive, one INTOSAI pronouncement. The catalog already held ISA 200, ISA 500, ISA 560, the
IAASB Assurance Framework, ISAE 3000 (Revised), ISSA 5000, the IESBA Code, the IIA standards, Regulation
(EU) No 537/2014 and ISO 19011, so the tradition is now the best-covered in the register.

**The honest headline: this is one tradition and it cannot settle anything about the core.** Twelve of the
fourteen sources are written by one board. The thirteenth, Directive 2006/43/EC, does not write audit rules
at all; it points at the IAASB's. The fourteenth, ISSAI 200, states at its own paragraph 4 that the INTOSAI
financial audit standards are a layer of application material over the ISAs. Where two of these sources
agree, the agreement is weak evidence of anything general, and several of the strongest patterns below have
six witnesses that are really one. Nothing in this review justifies a change to `src/`, a new precedent, or
a new pack, and none is proposed.

### What was independently rediscovered

Almost nothing, for the reason just given. Two things come closest.

- **Gross before net.** ISA 570 (Revised 2024) paragraph 11 requires events or conditions to be identified
  before any consideration of mitigating plans. ISSAI 200 paragraph 38 assesses inherent risk without taking
  related controls into account. Two bodies, partially independent. The risk-management pack already carries
  inherent and residual risk as separate rows without citing any source, so the repository has arrived at
  the same distinction from a third direction. This is the closest thing to genuine rediscovery in the wave.
- **Findings kept separate from the conclusion.** ISSAI 200 paragraph 62, the Assurance Framework paragraph
  88 and ISAE 3000 (Revised) paragraph 68 all insist on it, from two bodies, and none of the three defines
  finding. The recurrence of the rule beside the absence of the definition is the observation.

### Concepts that only look equivalent

- **Materiality** now has five positions on the collisions page and they are not variants. ISA 320 governs
  its application and does not define it, delegating to the applicable reporting framework. ISA 450 supplies
  the evaluation side and the longest list of ways a small amount is material. ISA 240 A11 makes an amount
  material with no reference to any quantity. Directive 2013/34/EU makes it both a property of information
  and a relief from compliance. ISSAI 200 hedges performance materiality as *sometimes known as*, where the
  IAASB uses it as a defined term.
- **Finding** has three more senses after this wave and none is the pack's. ISA 260 uses it as a heading
  over a bundle of things to tell a board, several of which are not evaluations against criteria. ISA 265
  uses it for something that precedes the classification. ISA 320 and ISA 700 do not use it at all.
- **Pervasive** looks like widespread and is a defined term with three disjunctive limbs, one of which is
  about a reader's understanding of disclosures and contains no magnitude.
- **Uncertainty** splits inside one family: ISA 570 (Revised 2024) paragraph 10 defines a material
  uncertainty by a counterfactual about management's plans; ISA 705 (Revised) paragraph 10 uses the word for
  a matter that is adequately evidenced and still leaves the outcome open.
- **Significance** splits inside one report: a key audit matter is what required auditor attention, an
  emphasis of matter is what is fundamental to a reader. ISA 706 A3 makes them independent on purpose.

### Distinctions the tradition exposes that the existing model does not express cleanly

Listed with the kind of gap each is, as the wave asked. None is acted on.

1. **A requirement on the shape of an enquiry rather than on its results** — *representational*. Three
   witnesses, two in near-identical normative words (ISA 240 (Revised) 42, ISA 570 (Revised 2024) 18) and one
   as custody of the enquiry (ISA 505 paragraph 7). Satisfying it is a property of what was not done, so
   expressing it needs the design of the enquiry to be a recorded object. **Best-attested candidate in the
   wave, and it still has only one tradition behind it.**
2. **A set-level evaluation whose outcome is not a function of the member outcomes** — *representational*.
   ISA 450 A5, ISA 570 (Revised 2024) 30(a), ISA 705 (Revised) 10.
3. **A party's response to being told something, used as evidence about that party** — *representational*.
   Six witnesses, strongest at ISA 580 paragraphs 17 and 19(b), where a refusal reopens the reliability of
   everything the party has said. Credibility belongs to a source and is revised globally; reliability
   stored per item cannot carry it.
4. **A partition of the subject matter that is a decision with an author** — *representational*. ISA 600
   (Revised) 14(b), with aggregation risk as the named cost of partitioning.
5. **A threshold that is not permitted to function as a threshold** — *representational*. ISA 320 paragraph
   6 and ISA 240 A11.
6. **Two thresholds with opposite defaults, one deciding what is recorded at all** — *representational*. ISA
   450 clearly trivial against materiality, with ISA 600 paragraph 35(b) anchoring the upward filter to the
   recipient's scale.
7. **A document required to state what it does not establish** — *representational*. ISA 265 11(b) privately,
   ISA 570 (Revised 2024) 34 to 36 publicly.
8. **An obligation triggered by incidental discovery with an express disclaimer of any duty to look** —
   *vocabulary-only*, probably. ISA 240 A35, ISA 260 paragraph 6.
9. **A duty to inform displaced by a prohibition on informing** — *representational*, and the one most likely
   to recur in data protection. ISA 260 paragraph 7, ISA 240 (Revised) 64 to 66, ISA 450 A11, and a second
   kind at ISA 265 10(a) where the displacement is the sender's own judgment rather than an external rule.
10. **Role typed by part in one engagement rather than by a durable property** — *already expressible*. ISA
    500 5(c), ISA 260 10(a), ISA 600 (Revised) 14(c). The kernel's reference machinery appears to cover this;
    recorded so a later reader can check rather than assume.
11. **A normative document whose conformity test is applied to another normative document** —
    *representational*, and the only one from outside the IAASB. ISSAI 200 paragraph 6.
12. **Normative force as a relation between a text, an addressee and an authority at a time** — *already
    expressible*. The catalog's `obligation_basis` vocabulary carries it, and Directive 2006/43/EC Article 26
    is the mechanism that would convert `professional-obligation` into `mandatory-by-law` for the ISAs. This
    is a validation of the taxonomy, not a gap.

### Does anything challenge an existing invariant or pack assumption

**No invariant is challenged.** Nothing read contradicts a CORE or EARNED_LIBRARY classification, and no
scenario was made unsayable.

**One pack gap is closed as a matter of fact and the pack is not changed.** `audit-assurance` records that it
does not say what the auditor must do when fraud is suspected. ISA 240 (Revised) paragraphs 55 to 59 are
exactly that, and A10 supplies the entry condition. The pack's statement remains true of the pack.

**Three coverage observations about the pack, none of them defects.** It has no performance materiality and
no aggregation risk; no evidence class that is required and can never be sufficient; and no group
decomposition, component auditor or aggregation vocabulary. Each is a part of the tradition the pack speaks
for, and the pack did not read the standards and says so.

**One pack caution vindicated twice.** The pack warns that the tradition's vocabulary consists of glossary
terms of one standard-setter. ISA 700 paragraph 25 declares *present fairly* and *true and fair view*
equivalent by fiat; ISA 705 paragraph 5(a) defines *pervasive* with a limb that has no magnitude in it.

**One pack error and one pack correctness, both worth recording.** The pack's prior-familiarity claim about
a 2024 approval of ISA 240 (Revised) is unsupported; the pronouncement is July 2025 and the 2024 revision
year in that family belongs to ISA 570. Against that, everything the pack asserted about ISA 450 from prior
familiarity turned out to match the text. A blanket discount of unfetched citations would have been the
wrong lesson from the one error.

### Is there enough convergence to change or introduce a pack

**No.** One tradition, twelve sources from one board, two more that layer over or point at it. The wave's own
rule applies: do not create a universal abstraction from a single standard, and prefer evidence of
convergence over elegance. The twelve candidates above are written so that the next tradition can confirm or
refuse them, and each names where to test it.

### What the next traditions should be asked

- **RCM (tradition 3)** is the best test for gross before net, for set-level properties, and for a finding
  whose class is a function of the response over time. It is also the tradition the wave was told not to
  import assumptions into, so these should be looked for and not looked with.
- **Records (tradition 5)** is the test for the three-part decomposition of authenticity (ISA 240 A34, ISA
  505 A13), for custody of a question as distinct from custody of a thing, and for a document carrying its
  own incompleteness.
- **Legal evidence (tradition 8)** is the test for evidential class by route rather than content, for a
  recorded assertion of belief, and for an evaluation against a stipulated observer.
- **Data protection (tradition 4)** is the test for a duty to inform displaced by a prohibition on informing.

### One recommendation the wave did not ask for, recorded and not acted on

**ISA 701, Communicating Key Audit Matters, is named by five entries written in this wave** (ISA 240, 260,
700, 705, 706) and is not held, is not a pack citation, and is not on the wave's order. Two of those entries
have requirements that cannot be read without it. It is the strongest case the wave produced for adding a
source nobody planned. It has not been added.

### Update after tradition 2 opened (2026-09-18)

This review is a snapshot taken when tradition 1 closed and is not rewritten. One thing in it has since
changed and is recorded here rather than edited above. **Item 2, the set-level evaluation whose outcome is
not a function of the member outcomes, has acquired a second and genuinely independent tradition.** ISO/IEC
17021-1:2015 Note 1 to 3.12 lets a number of minor nonconformities on the same requirement or issue
demonstrate a systemic failure and constitute a major nonconformity. ISO/CASCO is a different body writing
for a different activity, and its bibliography reaches the IAASB nowhere. It remains two traditions, and two
is not enough to touch the core, but it is the only candidate in the wave that has earned a second witness
worth the name.

## Convergence findings so far

Recorded as they arise, not deferred. These are candidates, not conclusions; the wave was told to prefer
evidence of convergence over elegance and not to build a universal abstraction from a single standard.

**Still one tradition, so still not convergence.** Everything below rests on ISA 240 and ISA 260, which are
two standards from one standard-setter. None of it justifies touching the core. Each item names what a
later tradition would have to show to confirm or refuse it. Items marked *two sources* have a second
witness inside this tradition and are the ones to test first when a different tradition opens.

- **A classification whose discriminating attribute the classifier may not determine.** Intent separates
  fraud from error, and the auditor is told not to make legal determinations of whether fraud occurred.
  This is an authority boundary running through a single classification rather than around a whole
  operation. Worth watching for in legal evidence, where admissibility and truth separate, and in
  clinical diagnosis if that tradition is ever opened.
- **A state triggered by arrival at an observer rather than by a fact.** An allegation becomes suspected
  fraud the moment it reaches the auditor, whoever made it and whether or not it is true, and obligations
  attach to the arrival. This is not low confidence and not a provisional truth value. Nearest existing
  shape is the audit pack's typed open relation with a named closer, which is close but waits for
  closure where this does not. Watch for it in records (a record of an allegation), in traceability (a
  recall notification) and in legal evidence (a complaint).
- **A mandated order of reasoning, gross before net** *(one source, and a second tradition already has the
  distinction)*. ISA 570 (Revised 2024) paragraph 11 requires events or conditions that may cast significant
  doubt to be identified before any consideration of the mitigating factors in management plans, because
  taking them together would let a mitigation suppress the identification. The risk-management pack already
  carries inherent risk and residual risk as separate rows; this is the same distinction expressed as a
  constraint on reasoning order rather than on which two numbers to record. A model computing a residual
  directly has nowhere to put the gross. **Strong candidate: test this first in RCM, where the choice
  between failure and mitigated failure is explicit.**
- **A set-level evaluation whose outcome is not a function of the member outcomes** *(**two traditions**;
  the first cross-tradition confirmation in the wave)*. ISO/IEC 17021-1:2015 Note 1 to 3.12 lets a number of
  minor nonconformities on the same requirement or issue demonstrate a systemic failure and constitute a
  major nonconformity. ISO/CASCO is a different body writing for a different activity and its bibliography
  reaches the IAASB nowhere. On the audit side there are four witnesses from one board: ISA 450 A5 requires aggregation over misstatements that cannot be summed. ISA 570 (Revised 2024)
  paragraph 30(a) requires bias to be looked for across management judgments that are individually
  reasonable. ISA 705 (Revised) paragraph 10 makes multiple uncertainties, each adequately evidenced, able
  together to make an opinion impossible, and ISA 265 A8 lets deficiencies combine into a significant one.
  In all of them the property is absent from every member and lives in the pattern, so validating each item
  and conjoining the results cannot reach it. **Two traditions is not enough to touch the core, and it is
  the only candidate in the wave that has earned a second witness worth the name.** Still to test in RCM,
  where combined failure modes are the whole subject, and in statistics, which the catalog already holds.
- **A published document required to state what it does not establish** *(two sources, one of them public)*.
  ISA 265 paragraph 11(b) requires the deficiency letter to say the audit was not for an opinion on control
  effectiveness and that the list is limited to what was found. ISA 570 (Revised 2024) paragraphs 34, 35 and
  36 require the auditor report to state that the conclusions rest on evidence up to the report date and are
  not a guarantee, in three of four reporting states; in the fourth, paragraph 37 requires silence. Required
  content, not boilerplate. A model recording a conclusion without its stated reach reproduces none of them.
- **Evidence about a third party future intention.** ISA 570 (Revised 2024) paragraph 28 requires evidence
  about the intent and the ability of a third party, related party or owner-manager to provide support the
  entity plans rely on; ISA 500 A28 already records that support for inquiry about intent is limited. A
  letter of support recorded as evidence that support will occur is exactly the collapse the paragraph
  prevents.
- **A requirement on the shape of an enquiry rather than on its results** *(three sources, two of them in
  near-identical normative words)*. Procedures must not be biased towards obtaining corroborating evidence
  or towards excluding contradicting evidence: ISA 240 (Revised) paragraph 42, ISA 570 (Revised 2024)
  paragraph 18, and, as custody of the enquiry rather than its symmetry, ISA 505 paragraph 7. Two revisions
  issued a year apart by one board carry the requirement in almost the same words, which makes it a
  deliberate drafting pattern rather than a local fix. Satisfying it is a property of what was not done, so
  expressing it needs the design of the enquiry to be a recorded object with its intended symmetry.
  **This is the best-attested representational gap in the wave and it still has only one tradition behind
  it.** Watch for it in RCM, where the choice of what to monitor is explicit; in requirements engineering,
  where verification coverage is explicit; and in legal evidence, where disclosure obligations run against
  the disclosing party own interest.
- **Obligations that arise without passing through a risk assessment, and presumptions rebutted only in
  writing.** Certain procedures apply irrespective of the assessed risk; a fraud risk in revenue
  recognition is presumed and the reasons for concluding otherwise must be documented. A model deriving
  procedures from assessed risk can express none of the three.
- **Retroactive revision of the reliability of evidence already relied on.** Discovering one misstatement
  due to fraud requires reconsidering the reliability of previously obtained evidence. Stronger than ISA
  500's contradiction rule, because the trigger is a property of the source rather than a disagreement
  between two items. Reliability has to be revisable and about a chain, not stored on an item.
- **Role attaching to a pairing of party and capacity, not to a party** *(two sources)*. ISA 500 A3 and A4
  say one party cannot hold two roles for the same set of information but may hold different roles for
  different sets. ISA 260 paragraph 13 says one person may hold two capacities at once, that discharging a
  duty owed in one can discharge the duty owed in the other, and that the auditor must still be satisfied
  everyone who would otherwise have been reached was. A model attaching the role to the person cannot
  express either.
- **An obligation triggered by incidental discovery, with an express disclaimer of any duty to look**
  *(two sources)*. ISA 240 A35 states that no procedures specifically designed to detect inauthenticity
  are required. ISA 260 paragraph 6 states that the ISAs require no procedures specifically to identify
  further matters to communicate. Both duties fire on what the observer happens to encounter while doing
  something else. Watch for the same shape in records retention and in traceability, where a duty to
  report a discovery is common and a duty to search for one is not.
- **A duty to inform displaced by a prohibition on informing, from outside the standard** *(two sources)*.
  ISA 260 paragraph 7 names anti-money-laundering tipping-off as the case and sends the auditor to legal
  advice without resolving it; ISA 240 (Revised) qualifies paragraphs 64 to 66 with unless prohibited by
  law or regulation. A notification model without a suppressed-duty concept will record either a breach
  that did not occur or a communication that must not have happened. Data protection is the obvious place
  to test this next.
- **The quality of a channel as evidence about the subject matter.** ISA 260 paragraph 23 with A52 makes
  inadequate two-way communication capable of indicating an unsatisfactory control environment, moving the
  assessed risks, and under A53 ending in a modified opinion on a scope limitation. Notification is
  normally modelled as a side effect with no epistemic content. One source only.
- **Two parties independently obliged to convey the same matter to the same recipient, neither discharged
  by the other.** ISA 260 paragraph 5, in both directions explicitly. An obligation model keyed on whether
  the recipient knows cannot represent it; the obligation has to be keyed on the obligor. One source only,
  and a strong candidate for refusal by a tradition that does deduplicate.
- **A finding whose class is a function of the response to it over time** *(one source, strongly stated)*.
  ISA 265 A24 makes the failure to remedy an other deficiency capable of turning it into a significant one,
  and A7 makes failure to act on a previously communicated significant deficiency an indicator of an
  ineffective control environment. Severity cannot be an attribute fixed when the finding is made; it has to
  be derived, with communication history and remediation history among its inputs. Test this against RCM,
  where a deferred intervention is routine, and against quality, where corrective action is a defined term.
- **A finding attached to an absence.** ISA 265 paragraph 6(a) second limb: a deficiency exists where a
  necessary control is missing. The finding cannot reference the object it is about, so it references a
  comparison against an expectation, which has to be recorded and attributed or the absence is
  unfalsifiable. Requirements engineering is the obvious place to test this, where an unallocated
  requirement is the same shape.
- **A document required to carry its own scope limit and its own incompleteness.** ISA 265 paragraph 11(b)
  makes the deficiency letter state that the audit was not for the purpose of an opinion on control
  effectiveness, and that the matters reported are limited to what the auditor identified and thought
  important. Two distinct negative claims, both required content rather than boilerplate. Records and legal
  evidence are where to test it, because a certified extract and a disclosed document have the same problem.
- **Two kinds of suppressed duty, which a single concept would conflate.** ISA 260 paragraph 7 has a duty
  displaced by an external legal prohibition. ISA 265 paragraph 10(a) with A20 has a duty displaced by the
  senders own judgment that the ordinary recipient should not receive it, because the content bears on that
  recipient integrity or competence. Different evidence, different reviewers, different failure modes.
- **Whether a duty to inform is discharged by the recipient knowing or only by the obligor acting.** ISA 260
  paragraph 5 and ISA 265 A24 answer this differently for different classes of matter, and neither says
  why. This is an open question rather than a finding, and it is the first conflict inside a tradition this
  wave has recorded.
- **A threshold that is not permitted to function as a threshold** *(two sources)*. ISA 320 paragraph 6
  denies that planning materiality establishes a level below which uncorrected misstatements will always be
  evaluated as immaterial; ISA 240 A11 makes a quantitatively immaterial amount material because of who did
  it or why, with no reference to any quantity. A model implementing materiality as a comparison operator
  is wrong under both. The amount is an input to the design of an enquiry, not a decision rule for its
  conclusion. Both are on the materiality collision page.
- **A term whose definition is delegated to an external document chosen per case, with a stated fallback.**
  ISA 320 paragraphs 2 and 3 take materiality from the applicable financial reporting framework and supply
  a frame of reference only where the framework is silent. The same amount means different things under
  different frameworks. Watch for this wherever a standard says the applicable framework decides; data
  protection and traceability both have candidates.
- **An evaluation made against a stipulated observer rather than an actual audience.** ISA 320 paragraph 4
  constructs users with four assumed properties and paragraph 2 excludes actual individual users. The
  device makes the judgment reviewable. Legal evidence is where to test whether it recurs, because the
  reasonable person is the same construction.
- **An obligation carrying a reasoned exception that does not defeat it** *(two sources)*. ISA 320
  paragraph 6 states that it is not practicable to design procedures to detect all misstatements material
  solely by nature; ISA 240 paragraphs 9 to 11 call the fraud case an inherent limitation while denying
  that it justifies accepting less than persuasive evidence. Distinct from an obligation breached and from
  one never owed.
- **A quantity about the enquiry rather than about the subject matter.** Performance materiality absorbs
  aggregation and undetected misstatement; materiality is about what would influence a user. A13 refuses to
  derive the second from the first. A single threshold field will be asked to hold both. One source.
- **An illustrative quantity immediately followed by its own defeater.** ISA 320 A8 gives five percent of
  profit before tax and one percent of revenue, then says higher or lower may be appropriate. Anything
  extracting thresholds from normative text must record whether a quantity was stated as a requirement, a
  rebuttable presumption or an illustration. This is a warning about method as much as a finding.
- **A judgment revisable only because its inputs were recorded.** ISA 320 paragraph 12 triggers revision on
  learning something that would have changed the original determination, which is a counterfactual test
  against the earlier judgment; paragraph 14 requires the factors behind that judgment to be documented.
  The documentation requirement and the revision requirement are one mechanism.
- **A party response to being told something, used as evidence about that party** *(six sources; the
  strongest pattern in the wave)*. ISA 260 paragraph 23 with A52, ISA 265 A24, ISA 450 paragraph 9, ISA 505
  paragraph 8 (refusing to permit an enquiry), ISA 570 paragraph 42(e) (refusing to extend an assessment),
  and ISA 580 paragraphs 17 and 19(b), which are the strongest: an unresolved inconsistency or a refusal
  makes the auditor reevaluate management integrity and the reliability of representations and audit
  evidence **in general**. That last is credibility attached to a source and revised globally and
  retroactively, not reliability stored on an item. A model keeping reliability on each item cannot apply it
  at all. Six witnesses, still one tradition.
- **Propositions whose only available evidence is the subject own statement of belief.** ISA 580 A7 and A26:
  whether management fulfilled its responsibility for preparing the statements, and whether it provided all
  relevant information, cannot be judged from other evidence. The standard resolves the tension with
  self-report structurally rather than by weighing: necessary, never sufficient, and its absence destroys
  the conclusion entirely. A scoring model cannot produce that combination; the self-report has to be a
  precondition, not a contributor.
- **Three layers where a model usually has one: the proposition, the belief in it, the diligence behind the
  belief** *(two sources)*. ISA 580 objective 6(a), A5 and A6; ISA 450 paragraph 14 with A29. The tradition
  attacks the second and third layers, not the first.
- **Partial compliance with an evidence request as a third state.** ISA 580 A27: a modified representation
  has been provided, so no disclaimer, and the reason for the modification routes to the opinion. A boolean
  provided flag classifies the worked fire example as a refusal and produces a disclaimer the standard would
  not give.
- **A circularity bar stated as a definitional exclusion.** ISA 580 paragraph 7 excludes the financial
  statements, their assertions and the supporting books and records from the class of written
  representations. Nothing about the form distinguishes them from a representation letter; what separates
  them is their role in one engagement.
- **Aggregation over items that cannot be summed** *(one source, unusually explicit)*. ISA 450 A5 states
  that misstatements by nature or circumstances cannot be added together and that paragraph 11 nonetheless
  requires them to be evaluated individually and in aggregate. Aggregate means considered collectively.
  Arithmetic over a magnitude field silently drops every qualitative member and the loss is invisible
  because the arithmetic still works.
- **Two thresholds whose defaults point in opposite directions.** ISA 450 clearly trivial decides what is
  recorded at all and resolves uncertainty against exclusion; materiality decides what affects the
  conclusion and carries no such bias. Paragraph 15(a) makes the recording filter itself documentable. A
  model with one significance scale cannot hold both, and the recording filter is the more consequential
  because it governs what evidence will later exist.
- **Remediation tested rather than accepted** *(two sources)*. ISA 450 paragraph 7 makes the auditor
  perform further procedures after management has corrected, to determine whether misstatements remain; ISA
  265 A28 makes a statement about whether the auditor verified management responses an explicit element of
  the deficiency letter. Closing a finding on the responsible party assertion is not available.
- **A recorded assertion of belief rather than of fact.** ISA 450 paragraph 14 asks management whether they
  believe the effects of uncorrected misstatements are immaterial, because A29 says preparing the statements
  requires their judgment. A belief about a matter of judgment cannot be true or false the way a stated fact
  can; it can be sincere, informed, or consistent with the same party other conduct. Stored beside factual
  assertions with the same truth machinery, it loses the only thing that made it worth obtaining. Legal
  evidence, where testimony is a distinct class, is where to test this.
- **One term covering a departure from a written rule and a departure from a standard only the observer
  articulates.** ISA 450 paragraph 4(a): a misstatement is a difference from what the framework requires,
  and under a fair presentation framework also an adjustment the auditor judges necessary. The two are
  indistinguishable by inspecting the misstatement; only the limb of the definition that produced it tells
  you whether the entity broke a rule or disagreed with an auditor.
- **A three-part decomposition of authenticity, reached twice independently** *(two sources, same words)*.
  Proper source, authorised to provide, integrity preserved. ISA 240 A34 for documents, ISA 505 A13 for
  responses. This is the closest thing to real convergence the wave has, and it is still one tradition.
  Records (ISO 23081, InterPARES, which the catalog already holds) and legal evidence both make
  authenticity a term of art, so both can confirm or refuse it.
- **Custody of a question, as distinct from custody of a thing.** ISA 505 paragraph 7 requires the auditor
  to control what is asked, whom it is asked of, how the answer returns, and the sending; break a link and
  the evidence loses standing. Same family as ISA 240 paragraph 42 on unbiased procedure design, and
  stronger. A model recording an answer without who framed the question, who was asked and by what path the
  answer returned cannot express either.
- **Evidential class as a property of route and form rather than of content.** ISA 505 paragraph 6(a) with
  A15: the same information arriving orally is not an external confirmation. Origin is the type; the
  assertion is the payload. Legal evidence, where documentary and testimonial evidence are distinct
  classes, is the direct test.
- **An inference from silence, licensed only on stated conditions.** ISA 505 paragraph 15 permits treating
  no reply as agreement only where four conditions hold together, the fourth being that the auditor is not
  aware of circumstances that would cause recipients to disregard the request. Inferring assent from silence
  is permitted only where it has been established that silence would have been broken.
- **Evidence for which no substitute exists, decided in advance.** ISA 505 paragraph 12 requires
  alternatives for every non-response; paragraph 13 says that where a positive response is necessary,
  alternatives will not do, and the consequence runs to the opinion. Substitutability is decided from the
  reason the evidence was wanted, not discovered from what turned up.
- **A discrepancy held as a discrepancy, which may resolve to nothing.** ISA 505 paragraph 6(e) and A22: an
  exception is a difference between two accounts, not a defect in either, and may turn out to be an
  artefact of the comparison itself. Collapsing it into a finding at discovery assigns blame the standard
  withholds.
- **A count against a recorded expectation as a signal in both directions.** ISA 505 A19: fewer responses
  than anticipated, and more responses than anticipated, may each indicate a previously unidentified fraud
  risk factor. The carrier of information is the difference from an expectation, which therefore has to have
  been recorded before the observations arrived. This is the reconnaissance work expected-reading discipline,
  stated by a standard as an audit signal.
- **A partition of the subject matter that is a decision, not a fact** *(one source, and a large one)*. ISA
  600 (Revised) paragraph 14(b): a component is determined by the group auditor for the purpose of planning
  and performing procedures, and may be a function or a business activity rather than an entity. A model
  taking its decomposition from the subject matter has assumed the answer. The partition needs an author, a
  purpose and a revision history, sitting beside the structures it was derived from. **Test in
  traceability, where lot and batch boundaries are constructed, and in records, where aggregation is a
  defined archival act.**
- **A cost that belongs to the act of decomposing and to no part.** ISA 600 (Revised) aggregation risk,
  addressed by forcing component performance materiality below group performance materiality. Aggregating
  component results without a term for what the split may have lost claims a precision the standard denies.
- **A filter on what travels between observers, set by the recipient scale rather than the sender.** ISA 600
  (Revised) paragraph 35(b): the threshold above which a component reports a misstatement upward may not
  exceed what is clearly trivial to the group statements. Without it, each part suppresses what is small
  relative to itself and nothing reaches the top.
- **Responsibility retained while performance is delegated, and the output forbidden to show the split**
  *(one source, stated as a drafting convention)*. ISA 600 (Revised) paragraph 11 and paragraph 53. The
  second half is the interesting one: deliberate destruction of internal provenance at publication, so that
  a reader cannot apportion reliance. Records and legal evidence will have views, since both normally
  require provenance to survive.
- **The consequence of a gap depends on who caused it** *(two sources)*. ISA 600 (Revised) paragraphs 20 and
  21 give the same missing evidence two different outcomes depending on whether the restriction was outside
  group management control or imposed by it, the second reaching non-acceptance or withdrawal. ISA 580
  paragraph 19 does the same at the level of the opinion. A model recording only what could not be obtained
  cannot reach either answer.
- **A role typed by its part in one engagement rather than by any durable property of the person or
  organisation** *(three sources)*. ISA 500 paragraph 5(c) for evidence, ISA 260 paragraph 10(a) for those
  charged with governance, ISA 600 (Revised) paragraph 14(c) for a component auditor, who is a member of the
  engagement team while working for another firm under another regulator. Organisational membership as an
  attribute of a person cannot express any of the three.
- **A conclusion whose composition is prescribed, with a closed input set.** ISA 700 (Revised) paragraph 11:
  the opinion takes into account the ISA 330 conclusion on sufficiency, the ISA 450 conclusion on
  uncorrected misstatements, and the paragraph 12 to 15 evaluations. Each input is itself a conclusion
  reached under its own standard. Most conclusions in most systems have an author and a timestamp and
  recoverable inputs only by reading narrative; here the inputs are normative.
- **A verdict vocabulary that admits its own incompleteness and provides an escape** *(two sources)*. ISA
  700 (Revised) paragraph 19: under a compliance framework statements can comply and still mislead, and the
  auditor discusses the matter and determines whether and how to communicate it, because no opinion form
  fits. ISA 570 (Revised 2024) paragraph 33(ii) makes the same move through disclosure. A model with a
  closed verdict set needs the same escape, recorded as an escape rather than forced into the nearest
  available verdict.
- **Completeness with a ceiling: adding true information can be a defect.** ISA 700 (Revised) paragraph
  13(d) makes the auditor consider whether the overall presentation has been undermined by including
  information that is not relevant or that obscures a proper understanding. Completeness is usually
  monotone. It is not here, because the object evaluated is a reader understanding rather than an
  information set, which is the same move ISA 320 paragraph 4 makes in constructing the user.
- **Presentation order as a normative property independent of derivation order.** ISA 700 (Revised)
  paragraphs 23 and 28: Opinion first, Basis for Opinion directly after. The basis was formed before the
  opinion and is published after it. A system rendering a conclusion from its derivation produces the wrong
  document.
- **An ordering lattice over documents, expressed only as relations between events** *(three standards, and
  stated whole in none of them)*. ISA 700 (Revised) paragraph 49 dates the report no earlier than the
  evidence and no earlier than the responsible parties asserting responsibility; ISA 580 paragraph 14 puts
  the representation letter on or before the report date; ISA 560 supplies the date of approval. Every
  constraint is a no-earlier-than or a not-after and none is a date.
- **A conformance label gated on a structural test of the artefact.** ISA 700 (Revised) paragraph 50: a
  legally prescribed report may refer to the ISAs only if it contains at least a listed set of elements.
  Badges of conformance behave this way generally, and this is the only place in the cluster where it is
  written down.
- **A binary severity split over findings, made on three incommensurable bases** *(three sources, two
  traditions)*. ISO/IEC 17021-1 3.12 keys major against minor to whether the **capability** of the
  management system to achieve its intended results is affected. ISA 705 (Revised) 5(a) keys pervasive to
  **reach**, or proportion, or a reader understanding. ISA 265 6(b) keys significant to **audience**, whose
  attention it merits. The same structural move on three bases that do not convert into one another. A model
  with one severity scale holds at most one of them and hides the choice.
- **Independence demoted to a near-synonym.** ISO/IEC 17021-1 3.2 makes impartiality the defined term and
  lists independence as one of ten words useful in conveying it. The IESBA Code makes independence the
  defined term in two limbs. These are two choices about which concept is primitive, not two definitions of
  one concept, and a mapping loses whichever is demoted.
- **Independence with a third argument that is a population, not a party.** ISO/IEC 17021-1 3.4 requires the
  auditing organization to be independent of the client **and of the parties that rely on certification**.
  The audit tradition requires independence of the audited entity only; users are beneficiaries, not a party
  to be independent of. Reliance itself is treated as a source of partiality once the certificate is a
  tradeable signal.
- **An ethical boundary drawn around the specificity of an utterance rather than around an activity.**
  ISO/IEC 17021-1 3.3 with its two notes: explaining criteria, identifying improvement opportunities and
  explaining methodologies are not consultancy; client-specific solutions are. The same sentence spoken
  generically is allowed and spoken about this client is not. Recurs wherever an assessor is also a source
  of expertise.
- **A conclusion that is partly a prediction.** ISO/IEC 17021-1 Introduction: certification demonstrates
  that the system conforms, **is capable of consistently achieving** its stated policy and objectives, and
  is effectively implemented. Three claims, the second about future capability, which is why surveillance
  audits exist. An ISA opinion is about a historical document. A model typing both as conclusions about a
  subject matter loses the tense. **This is the wave brief on assurance over processes rather than events,
  answered directly.**
- **Composition of criteria, where the audit tradition only decomposes subject matter.** ISO/IEC 17021-1
  3.4 Notes 4 to 6 name joint, combined and integrated audits: bodies composed over one client, standards
  composed over one client, standards composed over one client that has integrated its systems. ISA 600
  (Revised) runs the other way, decomposing one entity into components the auditor chooses. Both need the
  engagement, the criteria and the subject matter to vary independently.
- **Effort as a first-class defined quantity, in one tradition and not the other.** ISO/IEC 17021-1 3.16 and
  3.17 define audit time and duration, with the counted activities listed. The ISAs leave sufficiency of
  time to a quality-management judgment and define no quantity. A fact about the economics of the two
  activities, not about their epistemics; importing one tradition silence as a general truth would be wrong.
- **A normative text assembled from a paid static base plus a free dated amendment stream, amending at
  clause level.** IATF 16949:2016 with thirty Sanctioned Interpretations, several reissued, each with its
  own effective date. The requirement in force on a date is the base clause as altered by the SIs effective
  then, and the assembly is the reader job. A requirement stored as a text with a version cannot hold it.
- **Two instruments, one author, one format, different normative force, and the difference stated because it
  cannot be inferred** *(three sources)*. IATF: a Sanctioned Interpretation alters and becomes the basis for
  a nonconformity; an FAQ explains and does not. ISO/IEC 17021-1 Introduction: Clause 4 principles underpin
  the requirements and are not auditable requirements in their own right. ISSAI 200 paragraph 6: principles
  as minimum requirements for other bodies standards. In each case the document has to say what kind of
  normative thing it is.
- **Criteria written by a fourth party, private, per-organisation, and binding on a certification
  decision.** IATF 16949 clause 10.2.3 makes the customer prescribed problem-solving method mandatory unless
  that same customer approves otherwise, and the Foreword makes customer-specific requirements part of the
  fundamental requirements. The certification body audits against requirements a customer wrote for one
  organisation alone. ISSAI 200 paragraphs 17 and 18 are the nearest thing and there the criteria are public.
  ISO/IEC 17021-1 3.15 defines a certification scheme as one to which *the same* specified requirements
  apply, and cannot see this layer.
- **A binary verdict required by a rule, with no provision for evidence that cannot reach either value**
  *(two traditions, and one of them solves it)*. IATF 16949 clause 10.2.3(e) requires verification of the
  effectiveness of a corrective action and says nothing about insufficient exposure. ISA 705 (Revised) meets
  the same problem in the audit tradition and **does** solve it, by making inability to obtain evidence a row
  of its verdict matrix. The quality pack invented the third outcome for itself. Worth watching: one
  tradition has the gap and another has the fix.
- **A requirement on what a process achieves rather than on what it contains.** IATF 16949 clause 10.2.3
  requires a documented process *which prevents recurrence*, with six listed elements of which prevention is
  not one, and the recorded rationale is that corrective actions were observed to miss that step. Validating
  a process against a required structure passes a process that has the six items and prevents nothing.
- **A normative document declaring its own subordination, and naming what outranks it** *(two sources,
  opposite arrangements for the private layer)*. AS9100D published scope: its requirements are complementary
  and not alternative to customer and statutory or regulatory requirements, and in a conflict the latter take
  precedence. ISSAI 200 paragraph 2: the principles do not override national laws, regulations or mandates.
  Against those, IATF 16949 makes customer-specific requirements **part of** the fundamental requirements
  rather than superior to them. Precedence between two normative documents is stated, differently, and
  cannot be inferred from their types.
- **Embedding a base standard against referencing it.** AS9100D **includes** the ISO 9001:2015 requirements
  and adds to them; IATF 16949 **cannot be read alone** and must be used in conjunction with ISO 9001:2015.
  Both are ISO 9001 plus industry requirements and the composition mechanism differs. **They fail
  differently when the base is replaced**, as it was on 16 September 2026: the referencing scheme has a
  dangling reference, the embedding scheme has stale embedded text. A flat list of citations cannot tell
  them apart.
- **An end state defined by the use it precludes, reachable by acts that destroy nothing.** IAQG scrapping,
  attributed to 9147: mutilate, dispose with traceability, reclassify, or reject to external provider, so as
  to preclude the **originally intended use**. Reclassification changes what the item is taken to be;
  rejection moves it out of control. The requirement is on eligibility for a use, held against a recorded
  intended use. A scrapped flag on an item loses all of it.
- **A refinement chain over defined terms, with the derivation stated.** IAQG: special requirements (3.5)
  can require identification of critical items (3.2); some critical items are further classified as key
  characteristics (3.3). Most defined-term sets in this wave are flat and mutually independent; this one is
  a hierarchy an organisation is expected to be able to walk backwards.
- **A publisher maintaining a public register of its own terminology divergences** *(two sources)*. The IAQG
  Dictionary gives critical items three ways and key characteristic two, attributed per document, and says
  it is not the absolute authority of definition. ISO/IEC 17021-1 A9 to A11 does the same for statutory
  terms. Both decline to resolve. This is `catalog/collisions.md` behaviour, adopted by the bodies
  themselves.
- **The granularity at which a tradition packages requirements is a choice, and citing a clause can miss the
  governing document.** IATF puts problem solving in clause 10.2.3; the IAQG has 9136 for it, 9131 for
  nonconformance data, 9147 for scrap, 9163 for certificates of conformity. A catalog entry keyed to a
  standard rather than to a subject misleads whenever a tradition has split the subject out. **A caution
  about this catalog own unit of record, recorded and not acted on.**
- **A second, incommensurable route to materiality.** A quantitatively immaterial amount is material
  because of who did it or why, with no reference to any quantity. Added to the materiality collision
  page, where it is the only sense that compares nothing to anything.

**Nothing here yet challenges an existing invariant or pack assumption.** The audit-assurance pack's
fable 10 and its refusals were confirmed rather than disturbed. One pack gap was closed as a matter of
fact: the pack records that it does not say what the auditor must do when fraud is suspected, and the
revised standard now supplies exactly that at paragraphs 55 to 59.

## Unresolved questions

- The board approval date of ISA 240 (Revised) is not established from any primary source. The Basis for
  Conclusions would settle it and was not read.
- The exposure-draft date for ISA 240 (Revised) is taken from an IFAC file path, and the IAASB project
  page appeared to give a different date. Not reconciled.
- Whether early adoption of ISA 240 (Revised) is permitted anywhere, and whether it must be adopted as a
  package with ISA 570 (Revised 2024) as the IAASB encourages, was not researched.

## Possible future traditions

The existing analysis names collective decision-making, constitutive registration, historiography and
clinical diagnosis as hypotheses. They are not work items for this wave. Nothing found so far demands
one of them. If a completed convergence analysis produces a specific demonstrated gap that one of them is
needed to test, the gap and the recommendation get recorded here and the tradition still does not start
automatically.
