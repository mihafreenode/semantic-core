# DORA pack, first slice: interpretation notes

Regulation (EU) 2022/2554, English text of OJ L 333, 27.12.2022, read on EUR-Lex; catalog entry `dora-2022-2554`; edition string `OJ L 333 2022-12-27`. The provisions were extracted for stage 1 on 2026-09-24 and every sentence the pack rests on was re-read on 2026-09-25, when Articles 3(8), 3(10), 3(60) and 64 were read for the first time. The technical standard under Article 20 (Regulation (EU) 2025/301) was not opened.

These notes were written before the data. Each says what the text says, what the pack reads it as, what it exercises of the frozen machinery, and how it was classified. Nothing here is a determination about any organisation.

## Applicability, shared by every expectation

**Text.** Article 2(1)(b): payment institutions, exempted ones included; 2(2): points (a) to (t) are financial entities; 2(3) and 2(4): exclusions. Article 64: applies from 17 January 2025.

**Reading.** Two conditions on the financial entity: authorised as a payment institution (the authority's register shows it; no settler), and not excluded under 2(3) or 2(4) (counsel settles). A period of force from 17 January 2025, 00:00 UTC, the day boundary a recorded choice. Article 16(1) removes Articles 5 to 15 only, so whether the entity is an exempted payment institution is not a condition of Articles 19, 24, 28(3) or 30; the stage 2 fixture world had read it as one, following the design record's example A, and the pack follows the text.

## Article 30(3)(e)(i), audit rights: CLEAN_WITH_QUALIFICATION

**Text.** A critical-or-important arrangement includes "unrestricted rights of access, inspection and audit by the financial entity, or an appointed third party, and by the competent authority". Final subparagraph: by way of derogation from point (e), a microenterprise may agree that the rights are delegated to an independent third party appointed by the provider. Article 3(60) defines the microenterprise by two limbs.

**Reading.** Subject: the agreement. Conditions: the two shared ones; the arrangement is on the use of ICT services (the contract shows it); the service supports a function the entity classifies as critical or important (the entity's own classification, settled by the officer keeping its function register, reviewable by the supervisor); UNLESS the derogation's claim, read as one proposition with two limbs, which a headcount contradicting the first limb contradicts. Requirement: one leaf, the clause granting the rights; an observation of the clause demonstrates it, a bounded search that finds none contradicts it.

**Exercises.** Conditions with and without settlers; an exception of the opposite sense; a refuted exception; a contested exception; NOT_IN_FORCE; the same leaf GDPR 28(3)(h) reads.

**Qualification.** The derogation's two limbs are invisible to the machinery, which reads the claim's standing; the derogation's own content (delegated rights, information and assurance on request) is not built as an expectation in this slice.

## Article 30(3)(f), exit strategy: CLEAN

**Text.** "exit strategies, in particular the establishment of a mandatory adequate transition period" with points (i) and (ii) describing it.

**Reading.** One leaf; points (i) and (ii) describe the period and are not split, because a contract either provides such a period or does not. The witness world's search over every clause of G-2031 finds none: CONTRADICTED.

**Exercises.** A contradicted target on a bounded search; conditions as for (e)(i) without the derogation.

## Article 24(6), yearly testing of systems supporting critical or important functions: CLEAN_WITH_QUALIFICATION

**Text.** Financial entities, other than microenterprises, "shall ensure, at least yearly, that appropriate tests are conducted on all ICT systems and applications supporting critical or important functions".

**Reading.** Subject: the entity. Conditions: the two shared ones; UNLESS the entity is a microenterprise (Article 3(60), read on 2026-09-25; the payroll contradicts the first limb; no settler, the record can show it). A population: every system supporting such a function, enumerated by the entity's register of functions and supporting systems, capped by that register's claim to name every such system (ASSERTED by the register's own preamble). Each member's requirement: a test was conducted. Time: WITHIN a window of the twelve months before the reading, computed outside the machinery under the named rule `rolling-twelve-months`. Whether a test was "appropriate" is a judgement the pack does not read.

**Exercises.** A population with an enumeration and a completeness cap; per-member coverage; the WITHIN rule; a refuted exception; a completeness cap on time as on standing.

**Purpose, not read.** Article 24(1) states what the testing programme is for, "for the purpose of assessing preparedness" (read on 2026-09-27 for `docs/accessibility-conformance-effectiveness-2026-09-27.md`, section 14; this pack holds no knowledge record for 24(1), which stays in the not-read list below, and this sentence is prose until one is added). The leaf reads the act (a test was conducted); the test's result and the preparedness the programme serves are separate world propositions that no leaf reads and this expectation never lifts (`tests/packs/boundaries.test.ts`, first scenario; `packs/README.md`, "What a leaf reads, and what it does not").

**Qualifications.** "At least yearly" has two readings, rolling twelve months and each calendar year; the rule name records the one applied and the choice is the reviewer's. The window's computer carries no standing (previous review 2.17). No civil arithmetic is performed (Q48).

## Article 28(3), first subparagraph, the register maintained and updated: CLEAN_WITH_QUALIFICATION

**Text.** "maintain and update at entity level, and at sub-consolidated and consolidated levels, a register of information in relation to all contractual arrangements".

**Reading.** A state that must hold over time. Requirement: the register is maintained and up to date; a dated extract demonstrates it for its date. Time: THROUGHOUT a review period the reviewer supplies (`review-period`); what no extract covers is uncovered, never held (F10).

**Exercises.** THROUGHOUT with gaps; two observations of one leaf; the closure over the listed observations.

**Qualification.** The sub-consolidated and consolidated levels are read as applying where the entity has such levels; the witness is a single entity and no expectation for the other levels is built.

## Article 28(3), second subparagraph, arrangements documented as critical-or-important or not: CLEAN

**Text.** "appropriately documented, distinguishing between those that cover ICT services supporting critical or important functions and those that do not".

**Reading.** A record about a population: every arrangement, enumerated by the register itself, capped by the entity's claim that the register lists every arrangement (ASSERTED by the risk officer's memo; contradicted, in one case, by a search of the procurement ledger). Each member's requirement: the register documents it one way or the other; that the classification is right is not read here.

**Exercises.** A population of twelve with two examined; a contradicted completeness; the enumeration named in the closure.

## Article 19(4)(a), initial notification of a major incident: CLEAN_WITH_QUALIFICATION

**Text.** Financial entities shall, "within the time limits to be laid down in accordance with Article 20, first paragraph, point (a), point (ii), submit" an initial notification. Article 20(a)(ii) leaves the time limits to regulatory technical standards. Article 18(1): the entity classifies its incidents; Article 3(10) defines a major one.

**Reading.** Subject: the occurrence. Conditions: the two shared ones; the entity's incident record classifies the occurrence as major (settled by its incident manager; the competent authority may take a different view). Requirement: an initial notification was submitted. An open parameter, the time limit, bound by a source not held: unbound, its closure named. No window is supplied.

**Exercises.** A classification as a condition with the entity itself as settler; an unbound parameter with its closure; a target nobody has recorded.

**Qualifications.** No window until the parameter is bound. That the incident manager's acceptance settles the pack's reading and not the law is Q58.

## Article 1(2), a sector-specific act for NIS 2: recorded, not applied

**Text.** "this Regulation shall be considered a sector-specific Union legal act for the purposes of Article 4 of that Directive", for entities identified under national rules transposing NIS 2.

**Reading.** A PREVAILS relation of DORA 19(4)(a) over NIS 2 23(4), sourced by the pack's proposition, conditional on the identification (settled by the authority). Its other end is in a pack not yet built; the machinery refuses a relation whose other end is not composed (stage 1, N10), so it is recorded under `pendingRelations` and shown refused in `tests/packs/limitations.test.ts`.

## Not read in this slice

Articles 5 to 15, 16(1)(a) to (h), 17, 18(1)'s six criteria as an expectation, 19(1) to (3) and 19(4)(b) and (c), 20 beyond point (a)(ii), 24(1) to (5), 25 to 27, 28(1), 28(2), 28(3)'s third to fifth subparagraphs, 29, 30(1), 30(2), 30(3)(a) to (d) and (e)(ii) to (iv), and 31 onward. The blind stage 1 derivations anchored 59 DORA provision points; this slice anchors seven, chosen to differ in shape, not to cover.
