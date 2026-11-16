# Stage 3, first checkpoint: DORA and GDPR as data over one reality, through the frozen stage 2

Date: 2026-09-25. Subject: the first two normative packs, built as the first real consumer of `src/normative/` after its freeze (`docs/normative-sources-stage-2-closure-2026-09-25.md`), under the owner's instruction of the same day. The question was not whether the packs exist but whether two substantially different sources can read one canonical organisational reality through the frozen machinery without duplicating that reality, without source-specific machinery, and without conclusions stronger than their evidence and authority license; and, better, whether one small concrete thing the frozen model cannot express would show itself. Both happened. Nothing in `src/` changed. This record stops at the checkpoint the instruction fixed; the next slice waits for the owner.

What was built: `packs/` (the guide `packs/README.md`, the witness world `packs/witness/halden.json`, the shared vocabulary `packs/organisation/vocabulary.json`, `packs/dora/` and `packs/gdpr/` with their interpretation notes and conformance corpora, the binder `packs/bind.ts`), `tests/packs/` (four files), `mutations/packs.json`, the `mutate:packs` script, `packs` added to the typecheck and the determinism lint. Nothing else changed in code.

## 1. Provisions attempted, and their classification

Every provision was read from the EUR-Lex English text (retrieved for stage 1 on 2026-09-24, every sentence re-read on the same pages on 2026-09-25; DORA Articles 3(8), 3(10), 3(60) and 64 and GDPR Articles 2(1), 3(1) and 99 read for the first time on 2026-09-25). The interpretation note for each is in the pack's README, written before the data. The classification is the instruction's.

| source | provision | expectation | classification | why not CLEAN |
| --- | --- | --- | --- | --- |
| DORA | 30(3)(e)(i) | audit rights in a critical-or-important arrangement | CLEAN_WITH_QUALIFICATION | the microenterprise derogation is one proposition with two limbs; the derogation's own content is not built |
| DORA | 30(3)(f) | exit strategy | CLEAN | |
| DORA | 24(6) | yearly tests of every system supporting a critical or important function | CLEAN_WITH_QUALIFICATION | "at least yearly" has two readings and the window is computed outside; the window's computer has no standing (2.17); no civil arithmetic (Q48) |
| DORA | 28(3)/sub1 | the register maintained and updated | CLEAN_WITH_QUALIFICATION | the sub-consolidated and consolidated levels are not read |
| DORA | 28(3)/sub2 | every arrangement documented as critical-or-important or not | CLEAN | |
| DORA | 19(4)(a) | initial notification of a major incident within a time limit | CLEAN_WITH_QUALIFICATION | the time limit is a parameter bound by a source not held, so no window; the classification's settler is the entity itself (Q58) |
| DORA | 1(2) | DORA as sector-specific act for NIS 2 | recorded, not applied | a PREVAILS relation whose other end is in a pack not built; refused by the machinery until both are composed (stage 1, N10) |
| GDPR | 28(3)(d) | sub-processor authorisation in the contract or another legal act | CLEAN | |
| GDPR | 28(3)(g) | deletion or return at the end of the services | CLEAN | |
| GDPR | 28(3)(h) | information and audits | CLEAN | |
| GDPR | 30(1)/sub1 | the record of processing activities, per activity: purposes, categories, recipients | CLEAN_WITH_QUALIFICATION | the Article 30(5) derogation is one proposition with four limbs; points (a) and (e) to (g) not read |
| GDPR | 33(1)/sent1 | notification of a breach within 72 hours of awareness | KNOWN_LIMITATION | the window's start rests on the awareness proposition, whose standing the machinery cannot carry (Q52; 2.17); a notification is an act at an instant listed as a one-minute observation |
| GDPR | 33(1)/sent2 | reasons for the delay where the notification was not made within 72 hours | **NEW_GAP** | its applicability condition is another evaluation's temporal reading; section 4 |

Compared with the stage 1 derivations: every provision point here is among the 59 DORA and 52 GDPR points the two blind derivations anchored, at the same granularity (a point per lettered element; the two subparagraphs of DORA 28(3) apart; the two sentences of GDPR 33(1) apart). One departure from the stage 2 fixture world and the design record's example A: Article 16(1) removes Articles 5 to 15 only, so whether the entity is an exempted payment institution is not a condition of Articles 19, 24, 28(3) or 30, and the DORA pack follows the text.

## 2. Stage 2 concepts each exercised

| concept | exercised by |
| --- | --- |
| conditions with declared settlers, evidence showing and a settler deciding | every expectation; counsel on the Article 2(3) exclusion and the Article 3 establishment; the entity's officers on its own classifications (function, incident, breach, derogations) |
| an exception of the opposite sense; the labelled default; a refuted, contested, asserted-unsettled and settled exception | DORA 24(6) and 30(3)(e)(i) (microenterprise), GDPR 30(1) (30(5)), GDPR 33(1) (unlikely risk) |
| a contradicted IF condition read apart from an unknown one | DORA 30(3)(e)(i) cases |
| the period of force and NOT_IN_FORCE | both packs (Articles 64 and 99); one case as at 2024 |
| the expectation's own reading with its standing | every evaluation (ASSERTED on the knowledge record); mutation P12 |
| a JOINT and an ALTERNATIVE term; a nested term; a contradicted branch contesting the term | GDPR 28(3)(d), (g), (h) |
| a population enumerated by a record and capped by its completeness; members examined and not; a contradicted member; a contradicted completeness | DORA 24(6), 28(3)/sub2; GDPR 30(1) |
| a window under a named rule computed outside; WITHIN and THROUGHOUT; observations at the standing their evidence licenses; coverage per member; the completeness cap on time | DORA 24(6) (WITHIN, rolling year), 28(3)/sub1 (THROUGHOUT, review period), GDPR 33(1) (WITHIN, `eu-1182-71-art3`) |
| an open parameter, unbound, with its closure named | DORA 19(4)(a) |
| priority read across evaluations in one call: no rivals, distinct matters | the cross cases; mutation P17 makes two duties one matter and is caught |
| every refusal: a leaf about another instance, a DOMAIN proposition as a condition, an open-ended observation, a missing window, two records of one artefact | the refusal cases and the seams |
| `restsOn` and the digest | the cross-pack order property; the limitation witnesses |

Not exercised in this slice: SPECIFIES (no binding source is held), PREVAILS applied (the other end is NIS 2), the priority conflict word, a population member with its own nested term under time, a THROUGHOUT reading over a population.

## 3. The organisational vocabulary

**Reused, with witnesses from both packs:** Party, Agreement, Occurrence, Record, System (DORA 24(6); GDPR 2(1) through the app). **Reused with one pack's witness:** Service (DORA), Operation (GDPR; kept as the design record placed it, one regime ranging over it). **Carried and unexercised:** Product, Assignment.

**Proposed additions, none made:**

| candidate | provisions | second regime | canonical or classification | decision |
| --- | --- | --- | --- | --- |
| Function | DORA 3(22), 24(6), 28(3) | none here (GDPR has no function) | canonical thing, but in this slice a function appears only inside statements about the systems supporting it, and no expectation has a function as its subject | not added; stage 1's evidence (all three derivations) stands as the proposal |
| Policy / Programme | DORA 24(1), 28(2) (not read) | none | canonical | not added; nothing ranges over one |
| ProcessingActivity | GDPR 30(1) | none | the regime's word for an Operation | a translation, not a type |
| the classifications (critical or important, major, breach) | DORA 3(22), 3(10); GDPR 4(12) | each is one regime's | classification | propositions about the canonical thing with a settler, never types |

The vocabulary is documentation read by no code, because the frozen machinery has no instance-to-class relation (Q57). The world's concept descriptions and the packs' `subject` fields name the kinds in words; `tests/packs/seams.test.ts` checks that every named kind exists in the vocabulary and that the binder reads none of it.

## 4. The new gap

**GDPR Article 33(1), second sentence.** "Where the notification to the supervisory authority is not made within 72 hours, it shall be accompanied by reasons for the delay." It applies exactly where the first sentence's window was not met. Its applicability condition is the temporal reading of another expectation's evaluation, and the frozen surface has conditions that are TARGET propositions and nothing that lets one expectation's applicability read another's reading.

**Smallest witness.** `packs/gdpr/conformance/33-1.json`, case `gdpr-33-1-notified-late`: the receipt of 19 August 2026 demonstrates the notification and the first sentence reads `window NOT_COVERED`. Nothing can make a second expectation apply on that reading.

**Why stage 2 cannot express it.** An evaluation is derived and never stored, and no derivation reads another (the reconciliation's acyclic layering, F5). A condition on an evaluation's reading would be either a stored reading fed back as a fact, which the design refuses, or an evaluation reading another evaluation in the same call, which the priority step does only for applicability, and only to report conflicts, never as a condition.

**The tempting workaround, rejected.** Author "Halden notified the authority more than 72 hours after becoming aware" as a canonical TARGET proposition, bear the receipt on it, and condition the second sentence on it. `tests/packs/limitations.test.ts` runs it: the second sentence reads APPLIES on a DEMONSTRATED condition, and rests on neither the awareness proposition nor the notification's timing; the arithmetic that made it "late" and the CLAIMED standing of the awareness moment are hidden inside one bearing written by the record's author. That is a derived reading written as a fact, the escape stage 1's N06 and N07 were about, and it is not in the pack.

**Whether another provision exposes the same gap.** In the provisions read for this slice, no. Nearby shapes are different: GDPR 33(4) (information in phases where it is not possible at once) and DORA 19(4)(b) (an intermediate report when the status changes) condition on facts, not on a reading; NIS 2 23(4)(d)'s final report a month after the notification starts a window at another duty's satisfying event, which is a clock-start question (Q52), not a condition on a reading. The gap has one witness from one provision and is recorded as such; a second independent source would be the AI Act's Article 73(5) (an initial incomplete report followed by a complete one), not read here.

**What it would change, if the owner reopened stage 2 for it.** Nothing local to a pack. Either an expectation may name another expectation's evaluation as a condition, read in the same call as rivals are read (a condition of a new kind, with the reading it requires), or the second sentence is read as a qualification of the first ("where not covered, reasons are expected") with its own leaf, which loses the second sentence's identity as a provision. Not decided here.

## 5. Findings beside the gap

**F1. One artefact, one evidence record (reconnaissance vocabulary).** The reconnaissance factory refuses two evidence records of one artefact at one revision. The controller's record of processing activities cannot therefore be both a document its officer supplied, asserting facts about the processing (that Meridian IT is its processor), and an observation the reviewer made, demonstrating what the record contains (that row 12 states the purposes). The pack keeps the reviewer's observation and bears it only on propositions about the record's content; the world facts about roles rest on the contract's data-processing clause and on the officer's word, and the settlers decide them. Whether one artefact should license differently for what it says of itself and for what it says of the world is the same question as stage 1's N23 (the kind of an executed agreement) from the other side. It is not a stage 2 question and was not worked around: the world says less, not more.

**F2. An exception with several limbs is one proposition.** DORA 30(3)'s derogation (two limbs) and GDPR 30(5) (four limbs) are each one TARGET proposition, as the design record and the reconciliation intended ("an exception claimed on documented grounds is a proposition ASSERTED by the subject's own document until an authority accepts it"). The cost is that the limbs' own standings are invisible, and that evidence for one limb bearing on the claim lifts the whole; `tests/packs/limitations.test.ts` shows that a headcount bearing on the four-limbed derogation would read it DEMONSTRATED, and that without a declared settler that one limb would settle the derogation as shown. The packs bear only a judgement over all limbs on such a claim, and a contradicted limb contradicts the claim, which is sound. Recorded as a KNOWN_LIMITATION of the conditions' shape; a condition term (joint and alternative over conditions, as the requirement has) would be the addition, and it is not proposed here.

**F3. A window's start has no standing (Q52; 2.17), met.** The 72-hour window from awareness is supplied by the officer under a named rule; the awareness proposition is CLAIMED and is absent from what the evaluation rests on. The case says so, the witness test shows it, and the pack classifies the provision KNOWN_LIMITATION.

**F4. An act at an instant as an observation.** A notification and a test are acts; an observation covers a period; the packs list them as observations covering the day of the test and the minute of the notification. The machinery checks nothing about it, the closure sentence says the periods are as the author listed them, and the convention is recorded in the GDPR pack's qualifications.

**F5. A relation between packs waits for both ends.** DORA 1(2) is recorded under `pendingRelations` with its condition template and settler, and the machinery's refusal of it while the NIS 2 pack does not exist is a witness test. Where a relation between two packs lives is stage 1's N10, still open.

**F6. Presentation quirks of the frozen module, met in the readings.** An empty coverage carries a standing: a population WITHIN with one member observed reads `window NOT_COVERED at ASSERTED` with the licence sentence "demonstrated nowhere; covered at ASSERTED nowhere" (the repeat's D1, with the completeness cap of B10). A CLAIMED condition without settlers reads "not settled; settled by the record", which is right and reads oddly. Neither changes a reading.

## 6. Workarounds

None. The instruction's test was whether a pack made itself work by hiding missing semantics in pack-specific TypeScript. There is no pack-specific TypeScript: `packs/bind.ts` names no regime (the seams test greps for the names), performs no derivation (it greps for `standing`, `readTerm`, `readApplicability`, `weakest`, `strongest`), and does two things: refuses what a pack may not hold, and replaces slot names with ids and `{system}` with the case's system. Every reading, refusal, closure and digest in every case is the frozen module's. The one thing the binder adds beyond concatenation is the refusal of a case that binds a condition the pack never named (mutation P18 survived until that refusal had a case).

The two conventions that could be mistaken for workarounds are declared, not hidden: the multi-limbed exception as one proposition (F2, the design's own choice) and the instant act as a short observation (F4). Neither computes anything the machinery does not, and both are visible in the world and the cases.

## 7. One reality, both packs

Yes, and mechanically: `tests/packs/cross.test.ts` holds the ten properties the instruction listed.

1. T04, the clause granting audit rights, is a leaf of DORA 30(3)(e)(i) and of GDPR 28(3)(h) in one call.
2. and 3. Every world proposition has one standing under the world alone, with DORA, with GDPR and with both.
4. E-G2031-CL14 is one evidence record with one bearing on T04 in the composed model, and both audit evaluations rest on T04.
5. T28 (major, settled by the incident manager) and T-OCC-BREACH (a breach, settled by the data protection officer) are two propositions about w.Occ0814, each read as a condition by one pack.
6. DORA 30(3)(f) reads G-2031 CONTRADICTED, GDPR 28(3)(h) DEMONSTRATED, DORA 30(3)(e)(i) DEMONSTRATED, GDPR 28(3)(d) CONTRADICTED, in one call, with no conflict.
7. The world file's hash and the world's part of the model are identical with either pack removed.
8. The composed model is unchanged by evaluating the cross cases.
9. Composing GDPR before DORA gives the same evaluations byte for byte.
10. No world identifier carries a pack prefix; no pack file names a world concept or proposition; a pack's concepts are RULE only.

## 8. Validation

| check | result |
| --- | --- |
| `tests/packs/`: the two corpora (32 cases: 17 DORA of which 4 refusals, 13 GDPR of which 3 refusals, 2 cross), the ten cross properties, the seams, the four limitation witnesses | 55 tests, all passing |
| `npm run mutate:packs` | 18 mutations, all dead, no no-ops: a wrong point, a dropped condition, IF to UNLESS, a wrong term, a missing exception, a wrong time mode, a pack fact about the world, missing provenance, the settler placeholder unbound, a dropped parameter, a wrong period of force, a dropped knowledge bearing, pack propositions scoped TARGET, a pack prefix on a world id, a settler dropped, a NEW_GAP entering a pack, two duties on one matter, a case-authored condition |
| `npm run mutate:normative` | 86 mutations, all dead: the frozen suite as frozen |
| `npm run check` | green: 46 test files, 589 tests, corpus, catalog, recon, scenario and inquiry current |
| the freeze | `src/normative/normative.ts`, `period.ts`, `index.ts`, `tests/normative/*` and `mutations/normative.json` untouched: file times of 10:43 to 10:53 on 2026-09-25, before this work began; `CALCULATION_VERSION` `normative-evaluation/4`, checked by a seam test |
| source discipline | every expectation carries a catalog source, an edition, a point, a quotation under twenty-five words, an interpretation, a classification and its conditions, refused otherwise; every knowledge record is anchored under `knowledge/` with its retrieval; the catalog entries were not edited |
| no compliance word | in any evaluation of any case, and in the packs' own words |

## 9. Recommendation for the next slice

1. **Owner decisions first, on the two things this checkpoint surfaced:** whether stage 2 reopens for a condition on another evaluation's reading (section 4), and whether the reconnaissance vocabulary should let one artefact license differently for what it says of itself and of the world (F1). Neither blocks the next slice; both would change what it can say.
2. **NIS 2, small.** Article 23(4) alone, so that DORA 1(2)'s pending PREVAILS is applied over one real pair and the conflict word, the unsettled ordering and the authority's settlement are exercised across packs. It is the smallest slice that reaches the priority step.
3. **One SPECIFIES.** Regulation (EU) 2025/301 read for the initial-notification limit, entered as a catalog entry and a binding of DORA 19(4)(a)'s parameter, so that a window can be supplied and the parameter path is exercised end to end.
4. **The Halden world's second family.** Every reading here is over one designed world by one author. Before the packs grow, one more world by another author, or the first real material as stage 5 names it, is worth more than five more provisions.
5. **Not yet:** the remaining Article 30(3) elements, GDPR data-subject rights, Article 5, any profile, any perspective rendering an evaluation, any pack code beyond the binder.

Stage 3 stops here for review.
