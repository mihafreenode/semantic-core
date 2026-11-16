# Blind repeat of B1 to B10 against the repaired stage 2: the normative evaluation

Date: 2026-09-25. Subject: `src/normative/normative.ts`, `src/normative/period.ts`, `src/normative/index.ts` as they stand after the repairs recorded in sections 14 and 15 of `docs/normative-sources-stage-2-blind-review-2026-09-25.md`, read against `AGENTS.md`, `docs/normative-sources-stage-2-reconciliation-2026-09-24.md`, sections 1, 2 and 9 of `docs/normative-sources-stage-2-review-2026-09-24.md`, the blind review in full, and the parts of `src/reconnaissance/model.ts` the module reads (`buildWorkingModel` and its input shapes, `standing`, `STANDINGS`, `ACCEPTED_STANDINGS`, `LICENSES`), with `src/kernel/time.ts` (`instant`), `src/kernel/refs.ts` (`formatSubjectRef`) and `src/kernel/provenance.ts` (the methods) for the shapes of what a world is built from.

## 1. Independence

This repeat was run by an agent session that had no part in the design, the research, the implementation, the two previous reviews or the repairs. Every claim in the records, in the tests and in the mutation results was treated as a claim to verify, sections 14 and 15 of the blind review in particular. The records were read in the order the instruction fixed, then the three module files in full, then the reconnaissance factories the module calls. Every attack below was designed and executed before `tests/normative/` or `mutations/normative.json` was opened; they were opened afterwards, once, to assess whether the nearby cases found here are fixtured. No fixture, input or assertion from `tests/normative/world.ts`, `repairs.test.ts` or `blind-repairs.test.ts` was reused: every world here was built from a scratch harness outside the repository (a world builder of forty lines over `buildWorkingModel`, loaded through `tools/ts-resolve-hook.mjs`), with invented concept, proposition and evidence ids (`S`, `M1`, `A`, `B`, `K1`, `SRC`, `IDENT` and the like) and provisions of invented sources (`src-a`, `src-1`). Nothing in `src/`, `tests/`, `mutations/`, `corpus/`, `catalog/` or the packs was changed; this document is the only addition. No candidate mutation was applied to the repository by this repeat.

## 2. Repository state reviewed

- `npm run check`, run before any probe: green. 41 test files, 515 tests; corpus, catalog, recon, scenario and inquiry current.
- `npm run mutate:normative`, run alone after the check and before the probes: 73 mutations, 73 dead, 0 survived, 0 no-ops. The tree was hash-verified unchanged afterwards.
- `tests/normative/`: 100 fixtures (40 in `normative.test.ts`, 39 in `repairs.test.ts`, 21 in `blind-repairs.test.ts`), counted by `it(`.
- `CALCULATION_VERSION`: `normative-evaluation/3`.
- The checkout is not a git repository. A SHA-256 snapshot of every file under `src/`, `tests/` and `mutations/` (91 files) was taken before the first command and compared after the mutation run and again after the final `npm run check` in section 9: byte-identical both times.
- Scratch files (the harness, eight probe files, their logs, the check and mutation logs, and the two snapshots) live in `C:\Users\Miha\AppData\Local\Temp\claude\blind-repeat\` and not in the repository.

## 3. B1 to B10, independently attacked

Each entry gives the finding's claim as the blind review states it, the repair as section 14 or 15 claims it, the independent attack, the observed result with the code path, the classification, and what the nearby cases found. Every observed reading was checked in both the structured fields and the explanation summary; every digest comparison below was executed, not inferred.

### B1 Covered time carries the licence of the evidence covering it: REPAIR_CONFIRMED

**Claim repaired.** A DOCUMENTATION, TESTIMONY, NAMING, SEARCH or unreached IMPLEMENTATION record listed as an observation read `window COVERED` beside `requirement DEMONSTRATED`. Section 14: each observation is read at the standing its evidence licenses, taken from `standing().supports`; the reading carries `standing`, the strongest level at which the observations already cover what all of them cover.

**Attack.** One subject S, leaves A and B about S, window one year, THROUGHOUT unless said. Cases: A observed by an OBSERVATION over January and by a DOCUMENTATION over the year; the OBSERVATION alone; the OBSERVATION and the DOCUMENTATION both over the year; each of DOCUMENTATION, TESTIMONY, NAMING, SEARCH by TEXT, SEARCH by NAME, IMPLEMENTATION, SCHEMA, CONTRACT, TEST and an unreached IMPLEMENTATION (`reached.callers: []`) alone over the year; JOINT(A, B) with A observed over the first half, B over the second, both documented over the year; the same as ALTERNATIVE, with and without the documents; JOINT with A observed and B documented over the year; WITHIN with the January observation and the year's document; a partly covered case (observed January to June, documented April to October); a population of two members, one observed over the year, the other documented over the year and observed in January.

**Observed** (`normative.ts:822` the licence table, `:833` `observationStanding`, `:847` `byLeafAt`, `:862` `coverageStanding`, `:1121` the observation loop, `:1185` the licence sentence). January observed and the year documented: `window COVERED at ASSERTED`, the leaf at ASSERTED, and the sentence "demonstrated [January); covered at ASSERTED [the year)". The observation alone: `PARTLY_COVERED at DEMONSTRATED`. Both over the year: `COVERED at DEMONSTRATED`, so a weaker record over the same time does not drag the standing down. Alone over the year: DOCUMENTATION reads at ASSERTED; TESTIMONY at CLAIMED; NAMING at SUSPECTED; SEARCH by TEXT, IMPLEMENTATION, SCHEMA and CONTRACT at INFERRED; SEARCH by NAME and the unreached IMPLEMENTATION at SUSPECTED; TEST at DEMONSTRATED. In every case the time standing equals the standing `standing()` gives the leaf from that record alone, which is the rule section 14 claims. JOINT over demonstrated halves and documented years: `COVERED at ASSERTED`, "demonstrated nowhere". ALTERNATIVE over the demonstrated halves: `COVERED at DEMONSTRATED`, with or without the documents. JOINT with A demonstrated and B documented: ASSERTED. The partly covered case: `PARTLY_COVERED at ASSERTED` with `covered` January to October and "demonstrated [January, July)". Population: the documented member `COVERED at ASSERTED`, the observed one at DEMONSTRATED, the whole `COVERED at ASSERTED`. The digest differs between an OBSERVATION and a DOCUMENTATION over the same period (the evidence record is digested through `evidenceRead`), and both evidence ids are in `restsOn`.

**Nearby.** WITHIN with the January observation and the year's document reads `COVERED at ASSERTED` (`:851` `sameCoverage` compares `covered` as well as `met`), although WITHIN's own question, some instant observed, is answered at DEMONSTRATED by January alone. The January observation alone reads `COVERED at DEMONSTRATED`. Adding a document lowers the standing of a WITHIN reading that it did not change. This is the safe direction and is recorded as P3 in section 5 (D5).

### B2 Rivals share a moment: REPAIR_CONFIRMED

**Claim repaired.** An evaluation as at 2026 read "in conflict with" an evaluation as at 2020 of an expectation in force only in 2019 to 2021. Section 14: rivals are the evaluations on the same subject and matter as at the same moment; another moment is listed in `priority.atOtherMoments`, named, digested and not read.

**Attack.** Three expectations X1, X2 (in force 2019 to 2022) and X3 on one matter. EV1 of X1 and EV3 of X3 as at 2026-09-25, EV2 of X2 as at 2020-06-01, all applying at their own moments. Then EV1 alone; EV1 with EV3 only; the same instant spelled `2026-09-25T02:00:00+02:00` and `2026-09-25T00:00:00.000Z`; two moments one millisecond apart; the same expectation at two moments; X2 as at 2026 beside X1; a PREVAILS between X1 and X3 in force only in 2020 with the evaluations at 2026 and then at 2020; the three requests in reversed order.

**Observed** (`normative.ts:904` to `:907`, `:963` to `:966`, `:1262` `otherMoments` in the digest). EV1: `conflicts: [EV3]`, `readAgainst: [EV3]`, `atOtherMoments: [EV2]`, `restsOn` without X2's key or proposition, and the sentence "read against ... as at 2026-09-25T00:00:00.000Z in this call: EV3. Evaluated on matter m for S as at another moment, and not read: EV2 (as at 2020-06-01T00:00:00.000Z). Closure: an expectation on m not evaluated in this call as at 2026-09-25T00:00:00.000Z was not read." EV2 as at 2020: no conflict, `atOtherMoments: [EV1, EV3]`. The three digests (EV1 alone, with EV3, with EV2 and EV3) differ, so the other-moment evaluation is digested although not read. The two spellings normalise to one instant and compete; one millisecond apart is named and not read. X2 as at 2026 is NOT_IN_FORCE, read against and not in conflict. The 2020-only relation is absent at 2026 (conflict, `R13` not in `restsOn`) and applied at 2020. Request order changes no digest.

**Nearby.** The same expectation evaluated at two moments in one call (B2.4) is neither a rival nor named under `atOtherMoments`, because `onMatter` excludes the same key (`:904`). That is the blind review's recorded limitation that two requests of one provision are not read against each other (its section 10), now with a moment as well as a condition set; not new.

### B3 One leaf, one member: REPAIR_CONFIRMED, with a nearby P2

**Claim repaired.** A STATEMENT about six members, borne on once, read as six demonstrated members. Section 14: a proposition already read by one member is refused for another; `population.members` carry each member's term.

**Attack.** Members M1, M2, M3 under a register REG with a completeness proposition. Cases: one STATEMENT about all three as each member's leaf; three STATEMENTS each about all three, one per member, one OBSERVATION record bearing on each; a nested term in M2 reusing M1's leaf; a RELATIONSHIP M1 HAS M2 as both members' leaf, as M1's only, as M2's only; a joint term for M1 and no term for M2; the subject as a member of its own population with a statement about S and M1 as S's leaf, then the same statement for both; JOINT(L1, L1) inside one member; the shared statement with a time reading; membership change against the digest.

**Observed** (`normative.ts:605` to `:623` the `claimed` map, `:434` `isAbout`, `:1100` the returned term). The shared statement is refused for M2 with the sentence "which member M1 already reads. A member's leaf is about that member and stands for no other". The nested reuse is refused, by the `about` check first. The relationship is refused for both, accepted for either end alone. Terms are returned per member, and a member without a term reads UNSUPPORTED with `counts.UNSUPPORTED: 1`. The subject may be its own member, and a statement about S and M1 is refused for the second of them. The time reading never reaches the observation because the population is refused first. The digest changes with membership; `restsOn` holds the members, their leaves, the enumeration record and the completeness proposition.

**Nearby, P2 (section 5, N3).** Three STATEMENTS `ALL`, `ALL2`, `ALL3`, each with `about: [M1, M2, M3]` and each saying every listed member carries the clause, one OBSERVATION record bearing SUPPORTS on all three, read as M1's, M2's and M3's leaves respectively: accepted, `counts.DEMONSTRATED: 3`, population DEMONSTRATED, `restsOn` holding the three propositions and not the one artefact (transitive provenance stops at propositions, the previous review's 2.15). The refusal keys on the proposition id, and the `about` check asks only that the member be among the concepts, so a quantified statement about every member passes for one member as long as it has its own id. Three bearings are three assertions by the record's author and the reading is what the record says; it is graded P2 and not P1 because the shape is fabricated in the model, not read into it, and the digest and the proposition ids expose it. JOINT(L1, L1) inside one member is accepted and returned as written (P3, D7).

### B4 A PREVAILS orders on standing or on a declared settler's acceptance: REPAIR_CONFIRMED

**Claim repaired.** One acceptance settled nothing as a condition and ordered everything as a relation source in one evaluation. Section 14: a relation may declare `settlers`; its source is accepted for ordering on DEMONSTRATED or ASSERTED without contradiction, or on a declared settler's acceptance; anybody else's acceptance is named in the withheld sentence and orders nothing; with no settler declared, no acceptance orders.

**Attack.** X1 over X2 by a relation sourced by `SRC` about S. Cases: `SRC` UNSUPPORTED and accepted by `subject/Person/officer`, with no settler, with `authority/Body/*`, with `authority/Body/nca` accepting, with `authority/Bodyguard/x` accepting against `authority/Body/*`; `SRC` CONTRADICTED and accepted by the declared settler; ASSERTED with settlers declared and nobody accepting; CLAIMED with the exact declared settler accepting and with the officer accepting; malformed settlers `authority/*/x`, `authority/Body`, `*`, `authority/Body/*/x`; the blind review's interaction 1 rebuilt with my own ids (IDENT as EV2's UNLESS exception with settler `authority/Body/*` and as the relation's source) under the officer's acceptance with the relation declaring the same settler, declaring none, and under the authority's acceptance; a relation condition Q demonstrated with settler `counsel/Person/*` and accepted by the officer; the digest across three settler declarations under one acceptance.

**Observed** (`normative.ts:884` to `:899` `withheld`, `:547` `requireSettlers`, `:940` the displacement sentence). No settler: the ordering is withheld with "accepted by subject/Person/officer (the relation declares no settler; an acceptance orders only from a declared settler)" and the pair is a conflict. Another settler declared: withheld with "not among its declared settlers authority/Body/*". The declared settler's acceptance orders an UNSUPPORTED and a CLAIMED source. The near-miss `authority/Bodyguard/x` does not match. An ASSERTED source orders on no acceptance. All four malformed settlers are refused at construction. IDENT under the officer's acceptance: EV2 reads APPLIES_UNSETTLED with "that acceptance settles nothing here" and, in the same evaluation, "The ordering ... depends on IDENT, which is UNSUPPORTED and not accepted, accepted by subject/Person/officer (not among its declared settlers ...); it is reported, not applied" and a conflict: one acceptance, one authority, in both places. Under the authority's acceptance EV2 reads DOES_NOT_APPLY and leaves competition. The undeclared acceptance on a relation condition is not reported (the blind review's C2, still open). Digests differ across `authority/Body/*`, `authority/Other/*` and no settler under one acceptance, so the settlers are digested with the relation.

**Nearby.** A CONTRADICTED source accepted by the declared settler orders (B4.5, and interaction I3 in section 4): `settledBy` is tested before `standsOnEvidence` (`:891`), which is the same precedence `readCondition` gives SETTLED over CONTRADICTED (`:703`) and the stance section 9 of the previous review records (S13). The displacement sentence then reads "sourced by SRC (CONTRADICTED), whose conditions are met" and does not name the settler whose acceptance lifted the contradiction; the acceptance is in the digest through `read()` and `SRC` is in `restsOn`. Recorded as P3 (D6). No fixture in `blind-repairs.test.ts` covers a contradicted source under a declared settler's acceptance.

### B5 A contradicted leaf covers nothing: PARTIAL_REPAIR, P2

**Claim repaired.** A leaf whose standing is CONTRADICTED still covered time through its supporting observations; the blind review's expected reading was that "standing and time walk one term (F12)". Section 15: an observation of a contradicted leaf covers nothing, the leaf's coverage standing reads CONTRADICTED and a sentence names the leaf and its observations.

**Attack.** Leaves A, B, D about S; B contradicted by a TEST and supported by an OBSERVATION and a DOCUMENTATION. Cases: B alone observed over the year, THROUGHOUT and WITHIN; ALTERNATIVE(A, B) with A observed over the first half; ALTERNATIVE(A, B) with A observed over the year; JOINT(A, B) with A over the year; ALTERNATIVE(JOINT(A, B), D) with D over April to October; JOINT(A, B) with no observation of B listed; a request with no observations at all; the digest with and without the contradicting bearing.

**Observed** (`normative.ts:1126` to `:1128` the skipped observation, `:1130` `contradictedLeaves`, `:1138` the leaf's standing, `:806` to `:814` `coverage`). The blind review's three counterexamples read differently now. B alone: `requirement CONTRADICTED; window NOT_COVERED at DEMONSTRATED`, B covered nowhere and marked CONTRADICTED in `time.leaves`, with the sentence "B is contradicted; its 1 observation(s) cover nothing". ALTERNATIVE with A over the first half: `PARTLY_COVERED` over the first half through A, not through B. JOINT with B contradicted: NOT_COVERED. WITHIN: NOT_COVERED. The digest changes with the contradiction.

**Nearby, the same defect at the node (section 5, N2).** ALTERNATIVE(A, B) with A observed over the year and B contradicted reads `requirement CONTRADICTED; window COVERED at DEMONSTRATED`; ALTERNATIVE(JOINT(A, B), D) with B contradicted reads `CONTRADICTED; PARTLY_COVERED at DEMONSTRATED` through D; and, in interaction I1.a, ALTERNATIVE(A contradicted and observed, B documented) reads `CONTRADICTED; COVERED at ASSERTED`. The standing walk reads an ALTERNATIVE with a contradicted part as CONTRADICTED (`strongest`, `:679`: a contradiction is never weighed away, tension 5 of the reconciliation adopted as a stance). The time walk reads the same node as the union of its other parts (`:813`) and its standing search never returns CONTRADICTED (`LEVELS`, `:839`). So the two readings still walk one term with two rules at the node, which is the sentence B5's own "Actual" gave for the defect; the repair moved the disagreement from the leaf to the node. The sentence naming the contradicted leaf is present, so a reader has the facts; the summary's two words still contradict each other's sense. P2, not P1: no time is read as covered from a contradicted leaf, and the record does not say what an alternative's coverage is when one branch is contradicted (the repair's "or the reading says the coverage comes through a contradicted branch" is the nearest sentence, and it is about the branch, not the node).

**Nearby, presentation (D1, D2).** An empty coverage carries the word "at DEMONSTRATED": `window NOT_COVERED at DEMONSTRATED` with nothing observed at all, with every observation of a contradicted leaf, and for a member without a term (`coverageStanding`, `:863`, finds the first level whose empty coverage equals the empty whole). A contradicted leaf with no observation listed reads `standing: DEMONSTRATED` in `time.leaves` while the same leaf with one listed reads CONTRADICTED (`:1130` reads `contradictedLeaves` from the observations, not from the leaves), and a contradicted member's time entry reads DEMONSTRATED (interaction I6).

### B6 An unaccepted ordering does not remove the conflict: REPAIR_CONFIRMED

**Claim repaired.** With every PREVAILS between two applying expectations withheld, the pair was neither ordered nor a conflict. Section 15: the pair is a conflict and stays one while every ordering between them is withheld; the conflict sentence names the withheld relations.

**Attack.** Both directions sourced by UNSUPPORTED propositions; one ASSERTED and one UNSUPPORTED in the same direction; opposite directions, ASSERTED against CLAIMED; an ASSERTED source with an unknown condition; the digest with the withheld relation present and absent.

**Observed** (`normative.ts:946` to `:955`). Both withheld: `conflicts: [EV2]`, `unsettled: [R12, R21]`, summary "in conflict with EV2", sentence "the PREVAILS relations between them in this record (R12, R21) are none of them accepted and met, so none orders; ... the pair stays a conflict until an ordering is settled". Same direction, one accepted: ordered by the accepted one, the other in `unsettled`, no conflict. Opposite, one accepted: ordered by the accepted one and the other reported. Accepted source with an unmet condition: conflict and `unsettled`. The digest differs with the withheld relation present.

### B7 Orderings are read pairwise and say so: REPAIR_CONFIRMED, with a new P2 beside it

**Claim repaired.** A three-way cycle read as three displacements with no sentence. Section 15: an evaluation both displaced and prevailing on one matter carries the sentence that the orderings may not compose.

**Attack.** A three-cycle 1 over 2, 2 over 3, 3 over 1, all ASSERTED; a four-cycle; a chain 1 over 2, 2 over 3; then an evaluation displaced by two rivals (2 over 1 and 3 over 1) in forward and in reversed request order.

**Observed** (`normative.ts:957` to `:962`). The three-cycle: each evaluation displaced by one, prevailing over one, no conflict, and each carries "Displaced by EVx and prevailing over EVy on matter m in this call: each ordering was read between one pair, and nothing here reads them together or transitively, so the orderings applied may not compose." The four-cycle: the same on all four, each also in conflict with its opposite. The chain: the middle carries the sentence, the ends do not, and the ends conflict with each other.

**Nearby, new (section 5, N1).** EV1 displaced by both EV2 and EV3: `priority.displacedBy` is one string (`Draft.displacedBy`, `:994`, assigned at `:934` inside the loop over rivals), so it holds whichever rival came last in request order: `EV3` in forward order, `EV2` reversed, with the summary following ("displaced by EV3" against "displaced by EV2") and both "Displaced by ..." sentences present in `qualifications` in both orders. The two runs have the same `inputsDigest`. The B7 sentence does not fire (EV1 prevails over nobody).

### B8 The displacement sentence carries the displacing reading's standing: REPAIR_CONFIRMED

**Attack.** X1 over X2 on an ASSERTED source, with X1's proposition at DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED and CONTRADICTED, then CLAIMED with anybody's acceptance and CONTRADICTED with anybody's acceptance.

**Observed** (`normative.ts:936` to `:940`). DEMONSTRATED and ASSERTED: the plain sentence. INFERRED, CLAIMED, SUSPECTED, UNSUPPORTED: "The reading of src-a@2026#1(1) in K1 that displaces this one is CLAIMED: no knowledge evidence documents or demonstrates it and no acceptance settles it." CONTRADICTED, with or without an acceptance: "knowledge evidence contradicts it". CLAIMED with anybody's acceptance: no sentence, because `accepted` reads any acceptance (Q58, the same as the previous review's 2.5). K1 is in the displaced evaluation's `restsOn` in every case, so its standing is in the digest.

### B9 A contested binding is not a candidate: REPAIR_CONFIRMED

**Attack.** One parameter with: one contested and one ASSERTED binding; two contested; two contested and one CLAIMED; one contested and two candidates with equal values; a lapsed contested binding beside one in force; one UNSUPPORTED binding alone; one contested and one UNSUPPORTED; the digest when the contested source stops being contradicted.

**Observed** (`normative.ts:1064` to `:1078`, `:1079` `bound`). Contested beside ASSERTED: BOUND, the contested one reported "contested, not applied", requirement capped at ASSERTED, no "2 ways" sentence. Two contested: CONTESTED, requirement read without either. Two contested and one CLAIMED: BOUND at CLAIMED. One contested and two candidates: CONFLICT "bound 2 ways", counting the two, requirement unaffected. Lapsed contested: absent, BOUND by the one in force. UNSUPPORTED alone: BOUND at UNSUPPORTED and the requirement capped at UNSUPPORTED (R1 as designed, the previous review's 2.6). Contested beside UNSUPPORTED: BOUND at UNSUPPORTED. The digest differs when the contested source becomes accepted and the state moves to CONFLICT. Two candidates with equal values still conflict (the previous review's 2.11, open).

### B10 A population's coverage is capped by its completeness: REPAIR_CONFIRMED

**Attack.** Two members observed over the year under a completeness proposition supported by a TEST, a DOCUMENTATION, an IMPLEMENTATION, a TESTIMONY, a NAMING, nothing, and contradicted; contradicted with one member observed over the first half only; contradicted under WITHIN; contradicted with one member without a term; the digest contradicted against asserted.

**Observed** (`normative.ts:1161` to `:1166`, `:1170` to `:1174`). The population's time standing is the weakest of the members' and the completeness proposition's: COVERED at DEMONSTRATED, ASSERTED, INFERRED, CLAIMED, SUSPECTED and UNSUPPORTED in turn, the members at DEMONSTRATED throughout. Contradicted: `PARTLY_COVERED at UNSUPPORTED` with the sentence "the window is read over the listed members only, so the population's coverage is at most PARTLY_COVERED, at UNSUPPORTED", and the population's standing UNSUPPORTED. One member over the first half: PARTLY_COVERED with the member PARTLY_COVERED. A member without a term: NOT_COVERED at UNSUPPORTED. The digest differs.

**Nearby, presentation (D3).** Under WITHIN with a contradicted completeness the reading is PARTLY_COVERED, a word `coverageReading` never produces for WITHIN (`:817`) and that the `TimeReading` comment does not define for it; it arrives through `readCapped` (`:1166`).

## 4. Interaction attacks

Seven were run beyond those inside section 3; each is recorded with the smallest world, the expected and the actual behaviour, and the severity where it fails.

**I1. B1 and B5: licence and contradiction on one term.** (a) ALTERNATIVE(A, B) with A contradicted by a TEST and observed over the year, B documented over the year. Expected under the standing stance: the term is contested and its coverage says so. Actual: `requirement CONTRADICTED; window COVERED at ASSERTED`, A covered nowhere and marked CONTRADICTED, B at ASSERTED. The contradicted branch is dropped and the alternative reads through the document. Fails: P2, N2 (the node half of B5). (b) JOINT(A observed over the first half, B documented over the year and contradicted): NOT_COVERED at DEMONSTRATED, B nowhere. Holds. (c) One leaf observed over the first half, documented over the year and contradicted: NOT_COVERED, covered nowhere. Holds: the contradiction drops the document as well as the observation.

**I2. B2 and B6: moments and withheld orderings.** EV1 (X1) and EV2 (X2) as at T1 with a PREVAILS on an UNSUPPORTED source; EV3 (X2) as at T2. Actual: EV1 in conflict with EV2 with `unsettled: [R12]`, EV3 named under `atOtherMoments` and not read; EV3 alone at its moment. With the relation in force only from T2 and evaluations at both moments: at T1 the pair conflicts with "relations ... none" and `R12` absent from `restsOn` (the previous review's 2.10); at T2 the relation is read and withheld. Holds.

**I3. B4 and B8: a declared settler's acceptance on a contradicted relation source, the winning expectation itself contradicted.** `SRC` documented and contradicted, accepted by `authority/Body/nca`, the relation declaring `authority/Body/*`; K1 documented, contradicted and accepted by the same authority. Actual: EV2 displaced, "sourced by SRC (CONTRADICTED), whose conditions are met. The reading of src-a@2026#1(1) in K1 that displaces this one is CONTRADICTED: knowledge evidence contradicts it." Both contradictions are named; the acceptance that lifted the first is not named in the displacement sentence (P3, D6), and the second is not lifted by the same authority's acceptance because `accepted` is false under a contradiction. Holds as the recorded discipline; the asymmetry between the two acceptances in one sentence is presentation.

**I4. B9 and B10: a contested binding beside a CLAIMED one over a population with contradicted completeness.** Actual: BOUND by the CLAIMED binding, the contested one reported; population UNSUPPORTED (the cap) with `counts.DEMONSTRATED: 2`; `PARTLY_COVERED at UNSUPPORTED`. The binding caps the population's standing and not its time reading (the blind review's interaction 5 said so; confirmed). Holds.

**I5. B3 and B10: a relationship between two members under a capped population.** M1 reads M1 HAS M2, M2 has no term, completeness contradicted: `counts.DEMONSTRATED: 1, UNSUPPORTED: 1`, `window NOT_COVERED at UNSUPPORTED`, M2 NOT_COVERED. With M2 reading its own leaf: PARTLY_COVERED at UNSUPPORTED, both members COVERED. Holds.

**I6. B5 and B10: a member's leaf contradicted inside a population.** M2's leaf contradicted and observed, completeness asserted: population CONTRADICTED, `window NOT_COVERED at ASSERTED`, M2 NOT_COVERED, the sentence naming L2. Holds; M2's time entry reads `standing: DEMONSTRATED` on an empty coverage (D1, D2).

**I7. B6 and B7: the summary word under a displacement and a conflict.** EV1 displaced by EV2 and in conflict with EV3. Actual: summary "displaced by EV2", the conflict only in `priority.conflicts` and the qualifications (`priorityText`, `:1241`, prefers the displacement). P3, D4.

## 5. Findings

Severity as the records define it. No P0: no attack produced a reading from valid input that the evaluation does not qualify somewhere. No P1: the four holes the blind review graded P1 (B1 to B4) are closed on their counterexamples and on every nearby case tried, and no new attack produced a reading stronger than its evidence, subject binding, authority or moment licenses.

### N1 P2. `displacedBy` holds one of several displacers, chosen by request order

**Code.** `normative.ts:934`, inside the loop over rivals; `Draft.displacedBy` is a single optional string (`:994`), copied to `priority.displacedBy` (`:1281`) and to the summary (`:1241`).

**Counterexample.** X1, X2, X3 applying; 2 over 1 and 3 over 1 on ASSERTED sources; requests EV1, EV2, EV3. `priority.displacedBy: "EV3"` and summary "displaced by EV3"; with the requests reversed, `"EV2"` and "displaced by EV2". Same `inputsDigest` in both runs. Both "Displaced by ..." sentences are in `qualifications` in both runs.

**Expected.** An evaluation recomputed from the same records returns the same value (reconciliation, section 1). Which rivals displace this evaluation is a fact of the records, not of the order the requests were listed in.

**Actual.** A field that varies with input order under one digest; the second displacer is present only in prose. The previous review's 2.19 and the blind review's C2 recorded order dependence in the order of qualifications; this is a reading field.

**Smallest repair.** Make `displacedBy` a sorted list, or keep the field and hold the smallest id with the summary naming all; fixture the counterexample in both orders and compare the two evaluations field by field.

### N2 P2. An ALTERNATIVE with a contradicted part is contested for standing and covered for time

**Code.** `coverage`, `normative.ts:813` (union over an alternative's parts, a contradicted part contributing nothing); `LEVELS`, `:839` (the coverage standing never reads CONTRADICTED); against `strongest`, `:679`.

**Counterexample.** ALTERNATIVE(A, B), A observed over the year, B contradicted: `requirement CONTRADICTED; window COVERED at DEMONSTRATED`. ALTERNATIVE(A contradicted, B documented): `CONTRADICTED; COVERED at ASSERTED`.

**Expected.** Tension 5 of the reconciliation adopted, as a stance, that a contradicted leaf contests the whole term, including one of several alternatives. The time reading walks the same term.

**Actual.** The leaf covers nothing (B5 repaired), and the node reads the other branches as if the contradicted one were absent, which for an alternative is the reading tension 5 declined. The sentence naming the contradicted leaf is present; the summary's two words disagree in sense.

**Smallest repair.** One decision: either `coverage` returns nothing covered for a node with a contradicted leaf beneath it and the coverage standing reads CONTRADICTED (the stance applied to time), or the header and the `TimeReading` comment say that coverage is read over the non-contradicted branches with the contradicted one named, and the summary says "COVERED at DEMONSTRATED through B; A contradicted". Fixture the two counterexamples.

### N3 P2. The one-leaf-one-member refusal keys on identity, so a quantified statement passes with its own id

**Code.** `normative.ts:605` to `:623` (the `claimed` map by proposition id); `isAbout`, `:434` (the member need only be among `about`).

**Counterexample.** Three STATEMENTS each about `[M1, M2, M3]`, each saying every listed member carries the clause, one OBSERVATION record bearing on each, read one per member: accepted, `counts.DEMONSTRATED: 3`, population DEMONSTRATED.

**Expected.** Stage 1 P13 and B3: a statement about every member is the quantified claim itself, and a member's leaf is about that member.

**Actual.** Each member's leaf is a statement about all three members; nothing objects because the ids differ. The reading is faithful to a record whose author wrote the claim three times; the shape it refuses under one id it accepts under three.

**Smallest repair.** A STATEMENT read as a member's leaf may not be about another member of the same population (one `about` check over the population's member set); a RELATIONSHIP may be read for either end and not both, as now. Fixture the counterexample and the statement about S and M1 read for S (which stays accepted).

### D. P3 items

- **D1.** An empty coverage carries a standing: `window NOT_COVERED at DEMONSTRATED` with nothing observed, with every observation of a contradicted leaf, and for a member without a term (`coverageStanding`, `:863`).
- **D2.** A contradicted leaf reads CONTRADICTED in `time.leaves` only when an observation of it is listed (`:1130`), DEMONSTRATED otherwise; a contradicted member's time entry reads DEMONSTRATED.
- **D3.** PARTLY_COVERED appears under WITHIN through the completeness cap (`:1166`), a word WITHIN never otherwise produces and the type's comment does not define for it.
- **D4.** The summary's priority word shows a displacement and hides a conflict on the same evaluation (`:1241`).
- **D5.** A WITHIN reading's standing is lowered by a document that did not change the reading (`sameCoverage`, `:851`, compares `covered` under WITHIN).
- **D6.** The displacement sentence under a settler-lifted contradiction names the contradiction and not the settler (`:940`).
- **D7.** JOINT(L1, L1) inside one term is accepted and returned as written.
- The blind review's C1 (list order in the digest) and C2 stand; the "declared settlers ()" wording stands.

## 6. What survived

- B1: every licence maps to the standing `standing()` gives the leaf from that record alone; a weaker record over the same time never lowers a demonstrated coverage; the joint and the alternative take the intersection and the union at each level; a population is read member by member at its own standing; the evidence record and its kind are in `restsOn` and in the digest.
- B2: rivals share a normalised instant; another moment is named, digested, and kept out of `restsOn`; a relation is read at the shared moment; request order changes no digest.
- B3: one proposition is the leaf of at most one member, at the top level, nested, and for a relationship's two ends; member terms are returned; the population is refused before any observation is read.
- B4: no settler declared means no acceptance orders; another settler's acceptance is named and orders nothing; the near-miss prefix and the four malformed settlers are refused; one acceptance is read with one authority as a condition's and as a relation source's in one evaluation; the settlers are digested.
- B5 at the leaf: a contradicted leaf's observations, whether logs or documents, cover nothing, and the sentence says so.
- B6: every withheld ordering leaves the pair a conflict and names the withheld relations; one accepted ordering beside withheld ones orders and reports them.
- B7: the sentence fires on every member of a three- and a four-cycle and on the middle of a chain, and on no end of a chain; nothing is inferred transitively.
- B8: every unaccepted standing of the displacing reading is named in the displaced evaluation, with the reason; the rival's proposition is in `restsOn`.
- B9: contested bindings are excluded before counting, reported each, and never cap the requirement; a lapsed one is absent.
- B10: the population's time standing is capped by the completeness at every standing tried; a contradicted completeness reads at most PARTLY_COVERED at UNSUPPORTED with the sentence; per-member readings keep their own standing.
- Across all ten: every one-change pair that changed a reading changed the digest (B1.6, B2.1, B3.9, B4.11, B5.9, B6.5, B9.8, B10.5), and the B7 and B8 sentences rest on relations and propositions already in `restsOn`.

## 7. Remaining limitations

- The three P2 items above (N1 to N3) and the P3 items (D1 to D7) are new to this record and not fixtured; none is in `mutations/normative.json`, whose eleven B entries each kill on the blind review's own counterexample and none of which reaches a nearby case here (checked after the attacks: no fixture reads two displacers, an alternative with a contradicted part in time, distinct all-member statements, or a contradicted PREVAILS source under a declared settler's acceptance).
- The previous review's 2.9 to 2.17 and the blind review's section 10 stand as recorded, reproduced where this repeat touched them: a lapsed relation is absent from `restsOn` (I2.b), identical bindings conflict (B9.4), an undeclared acceptance on a relation condition is unreported (B4.10), two requests of one provision are not read against each other, now across moments as well (B2.4), and Q58 in both directions.
- The settler precedence over a contradiction on a relation source (B4.5, I3) is consistent with the condition discipline and with S13; whether an authority's acceptance should lift a contradicted priority claim is the same owner's question as Q58 and is not decided here.
- This repeat applied no candidate mutations and relied on the 73 in the manifest as run; the surviving candidates C3, C4, C5, C7, C13, C14, C16 and C17 of the blind review were not re-run.

## 8. Verdict

**SAFE_TO_FREEZE_STAGE_2**, with N1 to N3 recorded as limitations that stage 3 must not mistake for solved semantics. The bar the blind review set for a freeze, its items 1 to 5 repaired and repeated by a blind reviewer, is met: B1, B2, B3 and B4 are closed on their counterexamples and on every nearby case an independent world builder could reach, B6 is decided and fixtured as the header reads, and B5, B7, B8, B9 and B10 are closed on their counterexamples. What remains is one field that varies with request order under one digest, one node where the standing walk and the time walk still apply different rules to a contradicted alternative, and one refusal that keys on identity where the shape it guards against can be renamed. Each is a sentence, a list or one `about` check in the module's own vocabulary; none argues for a different shape.

Should the owner prefer to repair before freezing, the smallest ordered list is: 1. N1 (`displacedBy` as a sorted list; fixture both orders). 2. N2 (decide the contradicted alternative's coverage; fixture the two counterexamples). 3. N3 (a member's STATEMENT leaf about no other member; fixture the three-statement case). 4. D1 to D7 as sentences or one-line guards, and the blind review's C1 sorting.

**Rejected tempting repairs.** A transitive or composed ordering for N1 (the field is a list, not a graph). A cap of the time reading by the requirement's standing for N2 (the two readings answer different questions, and the reconciliation keeps them apart; only the contradicted-node rule needs deciding). Refusing every multi-concept statement for N3 (a statement about S and M1 read for S is legitimate; the rule is about other members of the same population). A compliance word anywhere.

## 9. Final state

`npm run check` after this document was written: green, 41 test files, 515 tests, every worked example current. The SHA-256 snapshot of `src/`, `tests/` and `mutations/` taken before the first command matches the one taken after this check, file for file. Between the first and the last check the catalog validator's count moved from 191 to 192 entries; `catalog/` is outside this repeat's snapshot and its tools never open it for writing, so the change belongs to the catalog work another session was doing concurrently, as the blind review's section 2 also observed, and is recorded here so that nobody attributes it to this repeat.
