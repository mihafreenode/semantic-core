# Blind adversarial review of the repaired stage 2: the normative evaluation

Date: 2026-09-25. Subject: `src/normative/normative.ts`, `src/normative/period.ts`, `src/normative/index.ts` as repaired after `docs/normative-sources-stage-2-review-2026-09-24.md`, read against `AGENTS.md`, `docs/normative-sources-as-semantic-models-2026-09-24.md` (the design record), `docs/deductive-database-precedents-2026-09-24.md` (the research record, F1 to F31), `docs/normative-sources-stage-1-2026-09-24.md` (the stage 1 record), `docs/normative-sources-stage-2-reconciliation-2026-09-24.md` (the reconciliation) and the previous review with its section 9, and the parts of `src/reconnaissance/model.ts` (`buildWorkingModel`, `standing`, `STANDINGS`, `Acceptance`), `src/reconnaissance/digest.ts`, `src/library/projection.ts`, `src/kernel/time.ts` and `src/kernel/refs.ts` the module reads.

## 1. Independence

This review was run by an agent session that had no part in the design, the research, the implementation, the previous review or the repairs. Every completion claim, test, mutation result and review conclusion was treated as a claim to verify. The records were read in the order the instruction fixed, then the module and the code it imports, and only after every attack below had been designed and executed were `tests/normative/` and `mutations/normative.json` opened, to assess coverage. No fixture, input or assertion from `tests/normative/repairs.test.ts` or `tests/normative/world.ts` was reused: every world in this review was built from a scratch harness outside the repository (a world builder of a dozen lines over `buildWorkingModel`, loaded through the repository's own resolve hook), with invented concept, proposition and evidence ids. Probes were executed from that scratch directory; candidate mutations were applied by a copy of `tools/mutate.mjs` pointed at the repository from outside it, one at a time, each restored in `finally` and verified restored. Nothing in `src/`, `tests/`, `mutations/`, `corpus/`, `catalog/` or the packs was changed by this review. This document and one row in `AGENTS.md` are the only additions.

## 2. Repository state reviewed

- `npm run check`, run before any probe: green. 40 test files, 494 tests; corpus, catalog, recon, scenario and inquiry current.
- `tests/normative/`: 79 fixtures (40 in `normative.test.ts`, 39 in `repairs.test.ts`), counted by `it(`.
- `npm run mutate:normative`, run here after the probes: 62 mutations, 62 dead, no survivors, no no-ops (section 8).
- `CALCULATION_VERSION`: `normative-evaluation/2`.
- The checkout is not a git repository. A SHA-256 snapshot of `src/`, `tests/`, `mutations/`, `corpus/`, `catalog/`, `tools/`, `examples/` and `docs/` was taken before the first command and compared at the end. `src/`, `tests/`, `mutations/`, `corpus/`, `tools/` and `examples/` are byte-identical. Seven files outside the review's scope changed during the review's first minutes, at 06:04 local time, in an edit-then-regenerate sequence this review did not run: `catalog/register.md`, `catalog/collisions.md`, then the four generated catalog pages, then `docs/assurance-corpus-wave-2026-09-18.md`. That is the catalog research wave's working set, and the timing and shape match another session working on the catalog concurrently. The review's tools never open those files for writing; the change is recorded so that nobody attributes it to this review, and the final `npm run check` in section 12 passed with them as they now stand.

## 3. Findings 2.1 to 2.8, independently attacked

Each entry gives the independent attack, the observed result, the classification, and what nearby the attack found. Code paths are to the repaired file.

### 2.1 Temporal coverage: REPAIR_CONFIRMED, with two nearby findings

**Attack.** A world with one subject, three TARGET propositions A, B, D about it, and observations of each. Windows over one year, [2026-01-01, 2027-01-01). Cases: JOINT(A, B) with A observed over the first half and B over the second, THROUGHOUT and WITHIN; JOINT with partial overlap (A over the first half, B over April to October); ALTERNATIVE(A, B) over the two halves; nested ALTERNATIVE(JOINT(A, B), D) and JOINT(ALTERNATIVE(A, B), D) with D over April to October; one leaf observed over adjacent halves; an observation ending exactly at the window's start, one starting exactly at its end, one partly outside; one leaf with an internal gap; a population of two members observed over different halves, THROUGHOUT and WITHIN.

**Observed.** JOINT over disjoint halves: NOT_COVERED, `covered: []`, the whole window uncovered, each leaf's own coverage listed (THROUGHOUT); COVERED under WITHIN, which the header says asks only that every part be observed at some instant; NOT_COVERED under WITHIN with one part observed. Partial overlap: PARTLY_COVERED with `covered` exactly April to July, the intersection. ALTERNATIVE over the halves: COVERED. ALTERNATIVE(JOINT(A, B), D): PARTLY_COVERED over April to October, D's period alone, because the joint covers nothing. JOINT(ALTERNATIVE(A, B), D): April to October, the intersection of the union with D. Adjacent halves of one leaf: COVERED, merged. Ending at the start or starting at the end: covers nothing. Partly outside: clipped to the window. Internal gap: reported as the one uncovered part. Population over halves: NOT_COVERED, each member PARTLY_COVERED with its own gap; WITHIN with one member observed: NOT_COVERED, members COVERED and NOT_COVERED. Refused at construction: an observation of a non-leaf, an observation whose evidence does not bear SUPPORTS on the leaf, an open-ended observation, an open-ended window.

**Verdict.** Coverage of a leaf comes only from observations of that proposition; a joint reads the intersection; an alternative the union; a population is never pooled across members. No distribution of observations across leaves or members produced a false COVERED. The closed-open arithmetic holds at every boundary tried.

**Nearby, found by the same attack and recorded as new findings.** (a) What counts as an observation is checked by stance alone (`normative.ts:605`): a DOCUMENTATION record, a TESTIMONY, a NAMING, a SEARCH and an IMPLEMENTATION artefact nothing reaches were each accepted as an observation covering the whole year, and each read `window COVERED` beside `requirement DEMONSTRATED`. Section 5, finding B1. (b) A leaf whose standing is CONTRADICTED still covers time through its supporting observations; ALTERNATIVE(A, B) with B contradicted and observed over the year reads `requirement CONTRADICTED; window COVERED`. Section 5, finding B5.

### 2.2 Inputs digest: REPAIR_CONFIRMED, with an order dependence

**Attack.** Twenty-five one-change pairs over one world, each asking whether the observable reading (applicability, requirement, population, time, parameters, priority, qualifications) changed and whether `inputsDigest` changed: JOINT against ALTERNATIVE; term shape with the same leaves; population membership; member-to-requirement mapping; the completeness proposition; WITHIN against THROUGHOUT; the window; the window's rule name alone; an observation's coverage period; the evaluation moment; the competing evaluation set; competitor applicability; the competitor's settlers alone (a request-only change); a PREVAILS present against absent, its direction, its source contradicted, an unmet condition added, its period lapsed, its period changed while still in force; a binding present against absent, its value; the expectation's period of force; the expectation's standing contradicted; an undeclared acceptance on a condition. Then seven permutations of equivalent inputs: request order in the call, relation order, condition order, joint part order, observation order, evidence and bearing order in the model, acceptance order in the model.

**Observed.** Every pair whose reading changed changed the digest. Two pairs changed the digest without changing the reading (the rival's settlers; a relation's period changed while in force), which is the safe direction. Request order, relation order, and evidence and bearing order in the model gave one digest. Condition order, joint part order, observation order, population member order and acceptance order in the model gave different digests for equivalent inputs.

**Verdict.** The digest covers the request as built, the relations applied and the evaluations read against; the previous counterexamples cannot be reproduced. The order dependence is a P3 (section 5, finding C1): `asked` digests the request's lists in the order given (`normative.ts:1043`), and `read()` digests a proposition's acceptances in model order.

### 2.3 Priority dependencies and closure: REPAIR_CONFIRMED, with two nearby findings

**Attack.** Five expectations on one matter for one subject in one call: EV1 applies; EV2 is undetermined (its condition unsupported); EV3 is not in force until 2030; EV4 does not apply (its condition contradicted, no settlers); EV5 applies only unsettled (its condition demonstrated, settler counsel). Then EV1 alone. Then three changes that make a competitor relevant: counsel accepts EV5's condition; EV3's period of force is removed; EV5's request drops its settlers (a request-only change).

**Observed.** EV1: `conflicts: [EV5]`, `readAgainst: [EV2, EV3, EV4, EV5]`, `restsOn` holding every rival's key, proposition and condition, and the sentence "Priority: read against the evaluation(s) on matter m for S in this call: EV2, EV3, EV4, EV5. Closure: an expectation on m not evaluated in this call was not read." EV1 alone: `readAgainst: []` and the sentence naming "none". Each of the three changes changed EV1's digest, and the thing changed was already in EV1's `restsOn` (C5; the key of EV3) or in the digest through `readAgainst` (EV5's applicability). The non-applying evaluations carry no priority reading and no dependency on rivals, as section 9 of the previous review says.

**Verdict.** A currently conflict-free evaluation records the dependencies capable of making a competitor relevant later, and the enumeration it was closed under, including "none".

**Nearby.** (a) Rivals are selected by subject and matter only (`normative.ts:811`), never by moment: an evaluation as at 2026 reads "in conflict with" an evaluation as at 2020 of an expectation in force only in 2019 to 2021, which as at 2026 reads NOT_IN_FORCE and conflicts with nothing. Section 5, finding B2. (b) When every PREVAILS relation between two applying expectations is withheld (a source not accepted, or a condition not met), the pair is neither ordered nor listed as a conflict (`normative.ts:845`); the summary loses "in conflict with". This is fixtured (`normative.test.ts:374`) and contradicts the module header. Section 5, finding B6.

### 2.4 Settlers in both directions: REPAIR_CONFIRMED

**Attack.** One condition Q under twelve evidence states (demonstrated, asserted, claimed, unknown, contradicted with nothing supporting, contradicted by the subject's own memo, contested, an acceptance from the wrong party, an acceptance from a declared settler, contradiction plus a declared settler's acceptance, contradiction plus a wrong party's acceptance, demonstrated plus a wrong party's acceptance), each as IF and as UNLESS, each with settlers `counsel/Person/*` and with none: forty-eight readings. Then several settlers, exact and wildcard, a near-miss prefix (`counsel/Personnel/z` against `counsel/Person/*`), a two-segment wildcard, a system wildcard, an empty list, and three precedence cases across two conditions.

**Observed.** With settlers declared: a refuted IF reads DOES_NOT_APPLY_UNSETTLED, never DOES_NOT_APPLY; a refuted UNLESS reads APPLIES_UNSETTLED, never APPLIES; a demonstrated, asserted or claimed IF reads APPLIES_UNSETTLED; a demonstrated UNLESS reads UNDETERMINED; an unknown UNLESS reads APPLIES_UNSETTLED with the closure sentence naming the bearings and the acceptances by declared settlers; a wrong party's acceptance is reported in a sentence and changes nothing; a declared settler's acceptance settles as holding, over a contradiction as well (IF: APPLIES; UNLESS: DOES_NOT_APPLY). With no settlers: evidence decides both ways, and any acceptance is reported as "not among its declared settlers ()" and settles nothing. `counsel/Personnel/z` does not match `counsel/Person/*`; the two-segment and system wildcards are refused; an empty list is the same as none. A refuted-with-settlers IF beside a contested IF reads DOES_NOT_APPLY_UNSETTLED; a refuted IF without settlers beside a settled IF reads DOES_NOT_APPLY.

**Verdict.** The repaired asymmetry is exactly as section 9 of the previous review records it: with settlers declared, contradicting evidence alone never produces a fully settled negative, and a settler's acceptance settles only as holding, because the reconnaissance model records an `Acceptance` and no rejection. This review did not invent a rejection record and found no reading that the asymmetry makes unjustified; the negative direction is a recorded limitation against Q58 (section 10). One P3: the sentence "not among its declared settlers ()" when none are declared (previous review, 2.19, still open).

### 2.5 Expectation standing: REPAIR_CONFIRMED, with one nearby finding

**Attack.** The DOMAIN proposition carrying the expectation at DEMONSTRATED (an observation bearing on it), ASSERTED, CLAIMED, INFERRED (a search), SUSPECTED (a name), UNSUPPORTED, CONTRADICTED, CLAIMED plus an acceptance by anybody, CONTRADICTED plus an acceptance.

**Observed.** `expectationReading.standing` carries the standing in every case. A qualification appears for CLAIMED, INFERRED, SUSPECTED and UNSUPPORTED ("this evaluation applies a reading of the provision the record does not support") and for CONTRADICTED ("the record disputes"), also when contradicted beside an acceptance. None appears for DEMONSTRATED or ASSERTED. None appears for CLAIMED plus anybody's acceptance, because `accepted` reads any acceptance (Q58). Applicability, requirement and every other reading are unchanged by the expectation's standing, as the remediation intended.

**Verdict.** Weak or contradicted knowledge about what a provision means is not presented as unqualified; the qualification preserves the distinction and caps nothing. The one hole is where the expectation's standing meets priority: section 5, finding B8, and interaction attack 6 in section 4.

### 2.6 Bindings and completeness: REPAIR_CONFIRMED, with one nearby finding

**Attack.** One parameter with one binding sourced by a proposition at ASSERTED, DEMONSTRATED, UNSUPPORTED, CLAIMED and CONTRADICTED; two equal bindings; two unequal; two of which one is contradicted and one demonstrated; a lapsed binding; two bindings with different periods, one in force; none. Then a population of two demonstrated members under a completeness proposition at DEMONSTRATED, ASSERTED, INFERRED (supported by the search that enumerates) and CONTRADICTED, and CONTRADICTED beside a contradicted binding, and beside one contradicted member.

**Observed.** A single binding joins the requirement's joint at its own standing (ASSERTED, UNSUPPORTED or CLAIMED cap a demonstrated requirement, which is R1 as designed). A contradicted binding reads CONTESTED, is not applied, and the requirement reads DEMONSTRATED with the sentence saying the binding is read without. A lapsed binding is absent and the closure names the moment. A contradicted completeness caps the population at UNSUPPORTED with the sentence that the enumeration may omit members; beside a contradicted binding the binding is CONTESTED and excluded; beside a contradicted member the population reads CONTRADICTED, which is right, since a member is the target. Two equal bindings read CONFLICT (previous review 2.11, open).

**Verdict.** A contradiction about the binding does not become a contradiction of the target requirement; a contradiction of the enumeration's completeness does not read the members as violating anything. Nearby: two bindings of which one is contradicted read CONFLICT, the contradicted one still a candidate, because the CONFLICT branch precedes the CONTESTED one (`normative.ts:951`). Section 5, finding B9.

### 2.7 Subject binding and request authorship: PARTIAL_REPAIR

**Attack.** Three members all mapped to a proposition about the first; a top-level leaf about another concept; a nested term with one wrong-subject leaf; an observation of a proposition about another subject; correct and incorrect member mappings mixed; a relationship proposition between two members as each member's leaf; a relationship from the subject as the subject's leaf and as the other end's leaf; a member that is not a concept; a RULE concept as subject; a condition about another subject; a completeness proposition about the subject rather than the register; an enumeration evidence record that bears on nothing about the members. Then, without copying stage 1's fixture, its P13 in another shape: one STATEMENT whose `about` lists all six members ("every agreement listed carries the clause"), one OBSERVATION bearing on it, and a population of six members each reading that one proposition, with the observation listed over the whole year.

**Observed.** The first five are refused with the sentence "a proposition about one instance does not stand for another"; the wrong-subject observation is refused as not a leaf. A relationship between two members serves both members; a relationship from the subject serves both ends. A condition, a completeness proposition and an enumeration record are not checked against the subject, which the reconciliation's design allows (a condition may be about a customer or a group). The six-member statement is accepted: `counts.DEMONSTRATED: 6`, population DEMONSTRATED, `window COVERED`, every member COVERED, from one proposition and one observation; `restsOn` holds the proposition once, and the evaluation's `population.members` and `time.members` list six members without saying they share a leaf (member terms are not returned, previous review 2.16).

**Verdict.** The exact old case is repaired; the nearby case exposes the same defect, a proposition about one thing standing for many, through the `about` check's own door. Section 5, finding B3. The authored parts stand as recorded: the coverage sentence says the periods are as the request's author listed them, and a ten-year `covers` on a one-day observation reads COVERED with that sentence; population membership is not said in words to be authored, and both are in the digest. Two requests of one provision for one subject with different authored conditions read APPLIES and DOES_NOT_APPLY in one call and are not read against each other (section 10).

### 2.8 PREVAILS standing: REPAIR_CONFIRMED, and the known limitation reproduced

**Attack.** A PREVAILS of X1 over X2 sourced by a proposition at DEMONSTRATED, ASSERTED, CLAIMED, INFERRED, UNSUPPORTED, CONTRADICTED, UNSUPPORTED plus an acceptance by the subject's own officer, CLAIMED plus anybody's acceptance, CONTRADICTED plus an acceptance. Then relation conditions unknown, demonstrated without settlers, demonstrated with settlers, settled by the declared settler, accepted by the wrong party; UNLESS on a relation condition; lapsed and not yet in force; two agreeing relations, both accepted and one contradicted; opposite relations both accepted and one unsupported; a three-cycle 1 over 2, 2 over 3, 3 over 1, all accepted; a chain 1 over 2, 2 over 3 with no relation between 1 and 3; a self-priority; a PREVAILS sourced by a TARGET proposition.

**Observed.** Only DEMONSTRATED and ASSERTED sources order; CLAIMED, INFERRED, UNSUPPORTED and CONTRADICTED are listed under `unsettled` with the standing named. Any acceptance without a contradiction makes a source accepted: the subject's own officer's acceptance of an UNSUPPORTED source displaces X2, and so does anybody's acceptance of a CLAIMED one; an acceptance beside a contradiction does not. A relation condition with declared settlers is met only by their acceptance. UNLESS on a relation is refused. Lapsed or not yet in force: a conflict, the relation absent. Two agreeing accepted relations order; one contradicted beside one accepted orders and reports the contradicted one. Opposite and both accepted: a conflict "both ways". Opposite with one unsupported: the accepted one is applied and the other listed unsettled. The three-cycle: each evaluation displaced by one rival and prevailing over another, no conflict anywhere. The chain: 1 over 2, 2 over 3, and 1 in conflict with 3, nothing inferred transitively. A self-priority is refused. A TARGET-sourced PREVAILS is accepted (previous review 2.13, open).

**Verdict.** Only an accepted relation orders, and where an ordering is unresolved or contradictory between two the machinery never chooses. The open limitation stands as recorded: relations name no settlers, so any recorded acceptance makes a source accepted. This review attacked it through interaction attack 1 (section 4) and classifies the result in section 10 as evidence that Q58 needs promotion, not as a silent fix. Nearby: a three-way cycle produces three displacements and no conflict, so "cycles read as a conflict" (previous review, section 5) holds for two only. Section 5, finding B7.

## 4. New interaction attacks

Eleven were run; the nine that matter are recorded, each with the smallest world, the expected and the actual behaviour, and the severity where it fails. Digests were compared in every case that changed a reading, and changed with it.

**1. Settler and PREVAILS.** One proposition IDENT ("S is identified under national law") is EV2's UNLESS exception with settler `authority/Body/*`, and the source of the PREVAILS by which X1 displaces X2. The subject's own officer accepts IDENT; nothing else bears on it. Expected: one acceptance has one authority; if it settles nothing, it orders nothing. Actual: EV2 reads APPLIES_UNSETTLED with the sentence "IDENT was accepted by subject/Person/officer, who is not among its declared settlers; that acceptance settles nothing here" and, three lines later, "Displaced by EV1 under R, sourced by IDENT (UNSUPPORTED), whose conditions are met." The same acceptance is reported as settling nothing and applied as ordering everything, in one evaluation. The first construction tried, with IDENT as EV2's IF condition, does not fire, because the unsettled condition takes EV2 out of competition before the relation is read. Fails: **P1**, finding B4.

**2. Population, time and JOINT/ALTERNATIVE.** Members with their own joint or alternative terms, observed over different halves; nested terms. Holds: per-member coverage is read along each member's term and the population where every member is covered; a member with no term reads covered nowhere.

**3. Contradiction, completeness and time.** Completeness contradicted; both listed members demonstrated and observed all year. Expected: nothing is read of the population as a whole beyond UNSUPPORTED, in time as in standing. Actual: `population UNSUPPORTED; window COVERED`, members 2 of 2 covered. The standing is capped by the completeness proposition and the time reading is not. Fails: **P2**, finding B10.

**4. Priority, period of force and digest.** A relation in force at the moment orders; lapsed or not yet in force, the pair conflicts; each change changed the digest and `relationsRead`. Holds, with the previous review's 2.10 still open: a relation excluded by its period is absent from `restsOn`.

**5. SPECIFIES, requirement and population.** A CLAIMED binding caps a demonstrated population at CLAIMED and a demonstrated requirement at CLAIMED; a contradicted binding contaminates neither; the time reading is untouched by a binding. Holds.

**6. Expectation standing and PREVAILS.** X1's reading UNSUPPORTED (nobody has cited the provision), X2's ASSERTED, an accepted PREVAILS of X1 over X2. Expected: whoever reads EV2 learns that the reading displacing it is one the record does not support. Actual: EV2 reads "displaced by EV1 under R, sourced by SRC (ASSERTED)"; only EV1's own evaluation carries the sentence that its reading is unsupported. Fails: **P2**, finding B8.

**7. Settler, UNLESS, contradiction and priority.** EV2's exception with settlers, contradicted with nothing supporting: EV2 reads APPLIES_UNSETTLED and conflicts with EV1. The same exception also supported by a person's word: CONTESTED, and EV2 leaves competition; EV1's conflict disappears and its digest changes. Holds: entering and leaving competition follows the recorded rule that APPLIES_UNSETTLED competes and CONTESTED does not, and the rival's digest tracks it.

**8. Nested ALTERNATIVE/JOINT, coverage and contradiction.** ALTERNATIVE(JOINT(A, B), D) with A and B demonstrated over halves and D contradicted yet observed over the year. Standing: CONTRADICTED (a contradicted leaf contests the term, tension 5 of the reconciliation). Time: COVERED over the whole year, through the contradicted branch. The two readings walk the same term with different rules, and the time reading has no rule for a contradicted leaf. Fails: **P2**, finding B5.

**9. Population membership and competing evaluations.** Two expectations on one matter, one over two members, the other over one: a conflict between the expectations, the difference in populations unexposed. Holds as designed: a conflict is between expectations, not requests, and each request is in its own digest.

**10. Moments.** An evaluation as at 2026 beside one as at 2020 of an expectation in force only in 2019 to 2021: both APPLY at their own moments, and each reads "in conflict with" the other. As at 2026 the second is NOT_IN_FORCE and conflicts with nothing. Fails: **P1**, finding B2.

**11. Observation licence.** In section 3, 2.1 nearby (a). Fails: **P1**, finding B1.

## 5. Findings

Severity as the previous review defined it. No P0: no attack produced a reading from valid input that the record's own explanation does not qualify somewhere; the four P1 items each produce a reading stronger than its evidence, authority, subject binding or moment licenses, with the fact that would correct it present in `restsOn` or in a qualification but absent from the reading.

### B1 P1. Covered time carries no licence: any supporting evidence record is an observation

**Code.** `normative.ts:605` checks only that the evidence bears SUPPORTS on the leaf; `:1007` intersects whatever it covers with the window.

**Counterexample.** Leaf A about S, DEMONSTRATED by an OBSERVATION over January and February; a DOCUMENTATION record (a policy) also supports A and is listed as an observation over the year. Reading: `requirement DEMONSTRATED; window COVERED`, covered the whole year. The same with a TESTIMONY alone, a NAMING alone, a SEARCH alone, or an IMPLEMENTATION artefact nothing reaches (licence `declares`): `requirement DEMONSTRATED; window COVERED`.

**Expected.** F10 (3): "held throughout" is at most INFERRED from a declaration nobody observed operating; coverage in time is reported the way coverage over a population is, and F8's risk applies, "the coverage derivation must carry that standing rather than the count alone". The header: "an observation covers a closed period".

**Actual.** The window reading is a reading of the request's `covers` list filtered by stance, and the summary places COVERED beside DEMONSTRATED, so a two-month demonstration and a ten-month policy read as demonstrated throughout. This is the class the previous review graded P0 in 2.1, through another door: the leaves were pooled there; the licences are pooled here. It is graded P1 because the request's author must list a non-observation as an observation, and the evidence record is in `restsOn` and in the digest.

**Smallest repair.** Either enforcement: an observation's evidence must be of a kind whose licence is `demonstrates` (OBSERVATION, TEST), refused otherwise with a sentence; or semantics: each leaf's covered periods carry the weakest licence of the evidence covering them, the term reading takes the joint of licences as it takes the joint of periods, and the sentence and `TimeReading` say "covered, at ASSERTED" where a document covers. The first is three lines and fits stage 2; the second is the honest reading and needs no new type.

### B2 P1. Rivals are read across moments

**Code.** `normative.ts:811`: rivals are the other drafts on the same subject and matter; `at` is not compared.

**Counterexample.** EV1 as at 2026-09-24 of X1; EV4 as at 2020-06-01 of X4, in force 2019 to 2021, condition shown. Both APPLY at their own moments. EV1: `conflicts: [EV4]`, summary "in conflict with EV4". EV4 evaluated as at 2026 instead: NOT_IN_FORCE, no conflict.

**Expected.** An evaluation is "the application of one normative expectation, at one moment" (reconciliation, section 1). A conflict is two applicable expectations at one moment; an expectation not in force at the moment is not applicable at it.

**Actual.** The priority reading is relative to the call, as 2.3 records, and the call may hold evaluations at any moments; the closure sentence names the evaluations and not their moments.

**Smallest repair.** Read rivals among drafts with the same `at`; list a rival at another moment in `readAgainst` marked as at another moment and not read, or refuse a call mixing moments on one matter and subject. Fixture: the counterexample.

### B3 P1. One statement about every member stands for each (stage 1 P13, through the `about` check)

**Code.** `normative.ts:410`: a STATEMENT is about a member when its `about` list includes the member; nothing limits the list.

**Counterexample.** A STATEMENT with `about: [M1 ... M6]`, one OBSERVATION bearing on it; six members each reading it; the observation listed over the year. Population DEMONSTRATED with `counts.DEMONSTRATED: 6`; window COVERED, six of six members covered. `restsOn` holds the proposition once; `population.members` lists six standings and no leaf.

**Expected.** Stage 1 N02 and P13: "one clause of one contract was accepted as support for a proposition about every arrangement". The repair of 2.7 refused a proposition about one member for another; a proposition about all members is the quantified claim itself, and its one bearing is the evidence for a conjunction, which the first assurance experiment and SP 800-53A's atomic objectives say cannot be borne on partially.

**Actual.** Six DEMONSTRATED readings from one bearing, and an output that hides the sharing because member terms are not returned (previous review 2.16).

**Smallest repair.** Refuse one proposition as the leaf of two members ("a member's leaf is about that member and stands for no other"), which is one `Set` across members; return each member's term so that a reader can see what was read. A relationship between two members (M1 HAS M2) then needs a rule: either end, but not for both members in one population.

### B4 P1. One acceptance settles nothing as a condition and orders everything as a relation source

**Code.** `normative.ts:799` (`withheld`) reads `standing().accepted`, which is true on any acceptance without a contradiction; `readCondition` (`:657`) reads only acceptances by declared settlers.

**Counterexample.** Interaction attack 1: IDENT is EV2's UNLESS exception with settler `authority/Body/*` and the source of the PREVAILS displacing X2; the subject's officer accepts IDENT. EV2's qualifications say in one place that the officer's acceptance settles nothing and in another that EV2 is displaced under a relation sourced by IDENT, "whose conditions are met".

**Expected.** The design record, section 6: an ordering between regimes is "settled by an authority"; F28: "the priority must be a proposition with standing here" because the priorities come from authorities outside the statute. The module already has the settler discipline; the relation's source is the one proposition it does not apply it to.

**Actual.** Section 9 of the previous review recorded this as left open and the same question as Q58. The interaction shows it is not only a factory-level question: within one call the machinery states two incompatible authorities for one acceptance. Classification against Q58 in section 10: evidence that Q58 needs promotion, with the smallest stage 2 shape named there.

**Smallest repair.** A PREVAILS or SPECIFIES relation may declare settlers for its source, and `withheld` counts an acceptance only from them, exactly as `readCondition` does; with none declared, an acceptance does not make the source accepted for ordering (standing alone does), and the qualification says which. The owner decides which of the two defaults; either removes the contradiction.

### B5 P2. A contradicted leaf's observations still cover time

**Code.** `normative.ts:769` (`coverage`) reads `byLeaf` and never the leaf's standing.

**Counterexample.** A single leaf B, supported by an observation over the year and contradicted by another: `requirement CONTRADICTED; window COVERED`. ALTERNATIVE(A, B) with A demonstrated over two months and B as above: CONTRADICTED and COVERED through B. ALTERNATIVE(JOINT(A, B), D) with D contradicted: the same.

**Expected.** Standing and time walk one term (F12); a leaf the record contradicts covers nothing it can be relied on for, or the reading says the coverage comes through a contradicted branch.

**Actual.** The summary's two words contradict each other's sense and nothing says so.

**Smallest repair.** In `coverage`, a leaf whose standing is CONTRADICTED covers nothing, with a sentence naming it; or carry the branch's standing in `TimeReading.leaves`.

### B6 P2. An unaccepted PREVAILS removes the conflict reading, and the header says otherwise

**Code.** `normative.ts:845`: `if (ordering.length === 0 && between.length > 0) continue;`.

**Counterexample.** X1 and X2 both apply; a PREVAILS between them sourced by an UNSUPPORTED proposition, or accepted but with an unmet condition. `conflicts: []`, `unsettled: [R]`, summary without "in conflict with". With no relation at all: `conflicts: [EV2]`. The digest differs.

**Conflicting statements.** The header: "two applicable expectations on one matter for one subject, with no accepted PREVAILS in force between them, are a conflict the machinery reports and never resolves (F28)". The fixture `normative.test.ts:374`: `expect(dora?.priority).toMatchObject({ conflicts: [], unsettled: ["PREV-DORA-NIS"] })`. The reconciliation's priority row: "a PREVAILS whose conditions are unsettled produces a qualification, not an ordering", silent on the conflict word.

**Classification.** SEMANTICS_AMBIGUOUS in the records; the code is consistent with its fixture. The risk is that a stage 3 pack reads `conflicts` as the list of unordered pairs and misses the pair whose only ordering is a relation nobody supports: adding an unsupported relation is a cheap way to make "in conflict with" disappear from a summary. The repair is one decision and one sentence: either the pair is a conflict until an ordering is accepted (the header's reading; change the fixture), or the header says that an unsettled ordering suspends the conflict word and the summary says "ordering unsettled" in the place of "in conflict with".

### B7 P2. A three-way cycle reads as three displacements

**Counterexample.** X1 over X2, X2 over X3, X3 over X1, all accepted, all three applying: EV1 displaced by EV3 and prevailing over EV2; EV2 displaced by EV1; EV3 displaced by EV2. No conflict, no qualification about the cycle. The previous review's "cycles read as a conflict" holds for a two-cycle only, because the loop reads relations between each pair.

**Repair.** Pairwise reading is the recorded design; add one sentence when an evaluation is both displaced and prevailing on one matter ("displaced by EV3 and prevailing over EV2 on one matter; the orderings in this call may not compose"), or record the limit in the header. Nothing transitive is wanted.

### B8 P2. A displaced evaluation is silent about the standing of the reading that displaces it

**Counterexample.** Interaction attack 6. EV2's displacement sentence names the relation's source and standing; EV1's expectation proposition is UNSUPPORTED and only EV1 says so. EV1's proposition is in EV2's `restsOn` and its standing in EV2's digest, so the dependency exists and the sentence does not.

**Repair.** Add the rival's `expectationReading` standing to the displacement sentence when it is not accepted.

### B9 P2. A contested binding beside an accepted one reads CONFLICT

**Counterexample.** Two bindings in force, one sourced by a DEMONSTRATED proposition and one by a CONTRADICTED one: CONFLICT, both listed as candidates, the requirement read without either. The 2.6 repair handles exactly one contradicted binding.

**Repair.** Exclude contested bindings before counting: one remaining binding is BOUND with the contested one reported; two remaining are a CONFLICT.

### B10 P2. A population's time reading is not capped by its completeness

**Counterexample.** Interaction attack 3: `population UNSUPPORTED; window COVERED`, members 2 of 2, with the completeness of the enumeration contradicted.

**Repair.** The population's coverage reading is at most PARTLY_COVERED where the completeness proposition is contradicted, with the sentence already produced for the standing; or the sentence says the coverage is of the listed members only.

### C1 P3. The digest depends on the order of a request's lists and of acceptances

Condition order, joint part order, observation order, population member order and the order of acceptances in the model each change the digest for equivalent inputs (`asked`, `normative.ts:1043`; `read()` in `finish`). A runtime caching by digest misses, never misreads. Sort each list by a canonical key in `asked` and sort acceptances in `read()`.

### C2 P3. Standing items

The canonical serialisation of an evaluation still differs with request order through the order of conflict qualifications (previous review 2.19, confirmed with three rivals: one digest, two canonical outputs). The "declared settlers ()" wording (2.19). A relation condition's undeclared acceptances are ignored silently rather than reported as a request condition's are (a candidate mutation, C16 in section 8, showed nothing observes them).

## 6. `restsOn` and `inputsDigest` audit

Every output field, what can change it, and where that is represented. "Direct" means an id in `restsOn`; "digest" means the content is in the digest; "asked" means the request as built is digested. Transitive provenance stops at propositions by the documented contract (previous review 2.15): the evidence behind a leaf's or a condition's standing is one hop away through the bearing relation, and its ids reach the digest through `standing().supports` and `.contradicts`, while its content is digested only for the observations and the enumeration record.

| field | inputs that change it | direct | digest | note |
| --- | --- | --- | --- | --- |
| `expectationReading` | bearings and acceptances on the expectation's proposition | the proposition | standing and acceptances | audited: the CONTRADICTED and CLAIMED-plus-acceptance cases changed the digest |
| `applicability` | condition propositions' bearings and acceptances; settlers; sense; the expectation's period of force; `at` | the propositions | standing and acceptances; `asked.conditions` with settlers and sense; `expectation` with `inForce`; `request.at` | candidate mutations C13 and C14 (section 8) show that dropping `at` or the expectation record from the digest kills no fixture: the digest is right and unobserved there |
| `requirement` | leaves' bearings; term shape; BOUND bindings' propositions | leaves; bindings and their propositions | standings; `asked.requirement`; `relations` | the licence of the evidence is in the digest and not in the reading (B1 is about time, not standing) |
| `population` | members; each member's leaves; the enumeration record; the completeness proposition; bound bindings | members, leaves, enumeration, completeness | standings; the enumeration's evidence record; `asked.population` | member order changes the digest (C1); the sharing of one leaf by several members is visible only in `asked` (B3) |
| `time` | observations' evidence and `covers`; window; mode; rule; `computedBy` | the evidence records | `asked.time` with observations and window | the evidence kind is in the digest and ignored by the reading (B1); the leaf's standing is in the digest and ignored by the reading (B5); completeness is in the digest and ignored by the population's time reading (B10) |
| `parameters` | SPECIFIES relations in force; their propositions; `at` | relations and propositions | `relations`; standings | a lapsed relation is absent from both (2.10, open); its coming into force changes both |
| `priority` | rivals' keys, propositions, conditions and applicability; PREVAILS in force between the pair, their propositions and conditions; `at` | rivals' keys, propositions, conditions; relations, their propositions and conditions | `readAgainst` with applicability; `relations` | the rival's `at` is in neither, because it is never compared (B2); a rival's settlers reach the digest only through its applicability, which is enough since only the applicability is read |
| `qualifications`, `explanation` | everything above | derived | derived | order depends on request order (C2) |

Intentionally omitted and why: the settlers, the window's rule and `computedBy`, and every `covers` are request content, not records, and are digested in `asked` rather than listed in `restsOn`; the evidence behind a standing is provenance one hop away; a relation excluded by its period is not read. Each omission is stated in the previous review or here, except one: the digest's `expectation` and `request.at` entries are present and no fixture observes them (section 8, C13 and C14).

## 7. Determinism

Requests, relations, evidence and bearings in the model, and acceptances were permuted. Request order, relation order, and evidence and bearing order leave every reading and every digest unchanged. Condition, joint part, observation, member and acceptance order leave every reading unchanged and change the digest (C1). With three applying rivals, request order changes the order of an evaluation's conflict qualifications and hence `canonical(evaluation)`, with one digest (C2, the previous review's 2.19). No semantic determinism failure was found; the model is not written by `evaluate` (the previous fixture's claim, re-run here through the digest of the model before and after).

## 8. Mutation suite

`npm run mutate:normative` was run here after the probes: 62 mutations, 62 dead, 0 survived, 0 no-ops, and the tree was hash-verified unchanged afterwards. The manifest's N1 to N28, R1 to R16 and S1 to S18 each name an invariant in the header or a repair, and the repairs' invariants each have a mutation (R1 to R16) with a fixture that kills it.

Seventeen candidate mutations not in the manifest were applied one at a time from outside the repository against `tests/normative`, `tests/architecture.test.ts` and `tests/determinism.test.ts`, each restored and verified restored. Eight died: a pair with all its relations withheld made a conflict (killed by `normative.test.ts:374`, which is how B6 was found to be fixtured); an empty intersection returned as a zero-length period; the `expectationReading` field hard-coded; `readAgainst` emptied; a PREVAILS source dropped from `restsOn`; an observation's evidence dropped from `restsOn`; the provision key without its edition; a population's time pooled across members. Nine survived, each a statement with no fixture able to falsify it:

| candidate | mutation | what it shows |
| --- | --- | --- |
| C1 | rivals read only at the same moment | neither the cross-moment competition (B2) nor its absence is fixtured |
| C3 | a wildcard settler matched by prefix without the slash | the header's "a wildcard settler is a prefix on `system/type/`" is unobserved; `counsel/Personnel/z` would settle for `counsel/Person/*` |
| C4 | a dead declaration counts as support in the REFUTED/CONTESTED split | unobserved |
| C5 | adjacent periods not merged | presentation only; the reading is unchanged |
| C7 | a period contains its end instant | the expectation's period of force is closed-open in the header and the boundary is fixtured for the period type's refusal, not for `contains` |
| C13 | the digest omits the moment | "everything that can change the reading" is unobserved for `at` |
| C14 | the digest omits the expectation record | the same for the period of force and the matter |
| C16 | an undeclared acceptance on a relation condition counts | nothing observes relation-condition settlers beyond the declared case |
| C17 | the displacement sentence names a wrong standing | the sentence's standing is unobserved |

Header statements with no mutation capable of falsifying them: "an observation covers a closed period" has no invariant on what an observation is (B1); "at the end instant it is not in force" for an expectation (C7); "the inputs digest covers everything that can change the reading" for `at` and the expectation record (C13, C14); the wildcard prefix rule (C3). None of the survivors was added to the repository.

## 9. Design decisions that survived attack

- The closed-open arithmetic, at every boundary tried: an observation ending at the window's start or starting at its end covers nothing; adjacent periods merge; an expectation is in force at its start instant and not at its end.
- Coverage read along the term and member by member, including nested terms; the WITHIN rule as the header states it.
- The settler discipline in both directions as section 9 of the previous review records it, the near-miss prefix, the refused wildcards, and the precedence of DOES_NOT_APPLY over DOES_NOT_APPLY_UNSETTLED over CONTESTED over UNDETERMINED.
- The labelled UNLESS default and its closure sentence; an unknown exception with a wrong party's acceptance stays the default.
- The DOMAIN and TARGET refusals at the constructors; the `about` refusal for a statement about another instance, at the top level, nested, and in a population.
- The expectation's reading keeps its standing and the evaluation says so without capping anything.
- A contested binding is excluded and reported; a contradicted completeness caps at UNSUPPORTED; a contradicted member contradicts the population.
- A PREVAILS orders only on an accepted source with met conditions; a two-cycle is a conflict; nothing is inferred transitively; a lapsed relation is absent; an undetermined, refuted or out-of-force rival is read against and never set in competition; a non-applying evaluation carries no priority reading.
- The digest tracks every one-change pair tried, and request, relation, evidence and bearing order do not change it.
- No compliance word; the model is never written; the architecture seam holds (section 11).

## 10. Limitations that remain limitations, and Q58

- **Q58 in the negative direction.** With settlers declared, contradicting evidence alone never produces DOES_NOT_APPLY, and a settler's acceptance settles only as holding. The reconnaissance model records an `Acceptance` and no rejection; this review did not invent one. The readings DOES_NOT_APPLY_UNSETTLED and APPLIES_UNSETTLED say exactly what the record can say.
- **Q58 for relation sources.** B4 is the same question with a sharper witness: not "anybody may settle" but "one acceptance is read with two authorities in one call". That is evidence that Q58 needs promotion from "the machinery does not help" to a decision, because the module now holds the settler discipline and applies it to conditions and not to the relation sources it reads beside them. The smallest stage 2 shape is a `settlers` list on a relation, read by `withheld` as `readCondition` reads it; the factory-level question (should the reconnaissance model refuse an acceptance from a source without standing) stays where Q58 puts it.
- **`at` governs periods of force and windows only** (previous review 2.9): acceptances and bearings are read as they stand. Confirmed and still undocumented in the header.
- **A relation excluded by its period is not in `restsOn`** (2.10); **identical bindings conflict** (2.11); **edition has no canonical spelling** (2.12); **a relation's source is not scope-checked** (2.13, reproduced: a TARGET-sourced PREVAILS passes); **the party boundary is the inquiry's** (2.14); **`restsOn` stops at propositions** (2.15); **member terms are not returned** (2.16, which is what hides B3); **a window has no standing** (2.17). All stand as recorded.
- **Conditions are authored per request, not per expectation.** Two requests of one provision for one subject with different conditions read APPLIES and DOES_NOT_APPLY in one call and are not read against each other. The reconciliation put conditions on the request; a stage 3 pack will put them in the pack, and until then the digest is the only thing that tells two readings of one provision apart.

## 11. Architecture and negative space

`src/normative/` imports `../kernel/time.js`, `../kernel/refs.js`, `../library/projection.js`, `../reconnaissance/digest.js` and `../reconnaissance/model.js` only; nothing in `src/` or `tools/` imports it, and the tests are its only readers. It does not import the inquiry; it reads a `{ model, scopes }`. No `Date.now`, `Math.random`, loop to a fixed point, rules language, Datalog, magic rewriting, negation as failure, three- or four-valued standing, annotation lattice, temporal logic engine, truth or incremental maintenance, calendar, compliance status, named regime or Situation Room concern is in the module's code (grep over the two source files, comments excluded; the regime words are in `tests/normative/world.ts`, test data). The DOMAIN/TARGET boundary holds at the constructors for expectations, conditions, leaves and completeness; a relation's source is unchecked (2.13). The applicability table is fixed; the term has two connectives; the priority reading is pairwise.

## 12. Verdict

**NOT_SAFE_TO_FREEZE_STAGE_2.** A fresh agent with independently built worlds can still make the machinery say something stronger than its evidence, subject binding, authority or moment licenses, in four ways, each small: a policy document reads as covering a year beside a two-month demonstration (B1); one bearing on a statement about six members reads as six demonstrated, covered members (B3); an evaluation conflicts with one at another moment under an expectation not in force at its own (B2); one acceptance settles nothing and orders everything in one evaluation (B4). None argues for a different shape; each is a refusal, a comparison or a sentence, in the module's own vocabulary.

Smallest ordered repair list:

1. **B1**: an observation's evidence must demonstrate, or each covered period carries the weakest licence covering it; fixture the five non-observation kinds.
2. **B3**: one proposition is the leaf of at most one member; return member terms.
3. **B2**: rivals share a moment; a rival at another moment is named as not read.
4. **B4**: the owner decides Q58 for relation sources; a `settlers` list on relations, read as conditions read theirs, is the smallest shape.
5. **B6**: decide the conflict word under an unsettled ordering and make the header and the fixture agree.
6. B5, B7, B8, B9, B10 as sentences or one-line exclusions, and C1's sorting; then the nine surviving candidate mutations, each with the fixture that kills it, and a repeat of 2.1 to 2.8 by another blind reviewer.

The P2 items of the previous review that still stand (section 10) can travel into stage 3 as recorded limitations without being mistaken for solved semantics, and so can B5 to B10 and C1, C2 if the owner prefers to freeze after items 1 to 5.

**Rejected tempting repairs.** A rules engine, a fixed point or a transitive ordering for B7. Filtering bearings or acceptances by `at` for B2 (they carry transaction time; the repair is to compare the requests' moments). A rejection record for Q58 (the model cannot express it and this review did not invent it). A licence lattice for B1 (the weakest licence is an existing reading, the joint half of the term, and needs no lattice). An instance-to-class relation for B3 (Q57 stays open; "one leaf, one member" suffices). A cap of the requirement by the expectation's standing for B8 (the owner has not taken that stance; a sentence suffices). Comparing bound values (B9 is about candidacy, not values). A compliance word anywhere.

## 13. Evidence

Every executable finding above was run against the repaired module from a scratch directory outside the repository, with the input, the expected result, the actual result and the code path recorded in this document; the scratch files (a world builder, nine probe files, a mutation runner and its manifest of seventeen candidates, the logs of `npm run check` and `npm run mutate:normative`, and the before and after hash snapshots) live in the session's scratchpad and not in the repository. The final `npm run check` after this document was written is recorded in section 2.

## 14. Repairs, 2026-09-25

Made in the order of section 12, items 1 to 4, by the owner's instruction, with the counterexamples of sections 3 to 5 as acceptance tests in `tests/normative/blind-repairs.test.ts` (13 fixtures) and one mutation each in `mutations/normative.json` (B1, B3, B2, B4; the manifest holds 66, all dead, after R3, R8, R16 and S2 were re-anchored on the lines the repairs moved, with their invariants unchanged). Nothing outside `src/normative/normative.ts`, `tests/normative/` and the manifest changed in code; two existing fixtures that compared a population's members with `toEqual` now see each member's term, and one that pinned the priority sentence now sees the moment in it. `CALCULATION_VERSION` is `normative-evaluation/3`, because the readings and the digest's content changed. The review's own scratch probes were re-run against the repaired code before the fixtures were written: the policy-covered year reads `window COVERED at ASSERTED`, the testimony-covered year `at CLAIMED`, the six-member statement is refused, the 2020 rival is named and not read, and the officer's acceptance is reported as ordering nothing in the same sentence that names it.

| finding | repair as made | fixtures | mutation | changes |
| --- | --- | --- | --- | --- |
| B1 P1 | each observation is read at the standing its evidence licenses on the leaf, taken from `standing().supports` so the rule is the model's; covered time is computed at every standing level, and the reading carries `standing`: the strongest level at which the observations already cover what all of them cover, on the whole, per leaf and per member; the summary reads "window COVERED at ASSERTED", the coverage sentence says at what standing, and a window resting below DEMONSTRATED gets a sentence naming what was demonstrated and what a document, a search or a person's word covers, with F10's rule that a state a document says held is asserted for that time, never held throughout | a register extract over January and a memo over the half year read COVERED at ASSERTED with both periods named; the extract alone reads at DEMONSTRATED with no licence sentence; a person's word alone reads at CLAIMED, within and throughout; a population member's coverage carries its standing | B1 | semantics (a field and two sentences); no refusal, so a document may still be listed as an observation and is read as one that asserts |
| B3 P1 | a member's leaf is about that member and stands for no other: a proposition already read by one member is refused for another, which closes the statement-about-every-member door of stage 1's P13; `population.members` carry the term each member was read by (previous review 2.16) | one proposition about two members refused for the second; a member's joint term returned and an unexamined member returned without one | B3 | enforcement and a returned field |
| B2 P1 | rivals are the evaluations on the same subject and matter as at the same moment; an evaluation as at another moment is listed in `priority.atOtherMoments`, named in the priority sentence with its moment, digested, and not read; the closure sentence names the moment it closed under | an evaluation as at 2026 beside one as at 2020: no conflict, the other named with its moment, its key absent from `restsOn`, the digest apart from the case alone; the same two as at one moment still conflict | B2 | semantics (which evaluations compete) and a sentence |
| B4 P1 | a PREVAILS relation may declare `settlers`; its source is accepted for ordering when its standing is demonstrated or asserted without contradiction, or when a declared settler has accepted it; an acceptance by anybody else is named in the withheld sentence and orders nothing, with "the relation declares no settler" or "not among its declared settlers" said, which is the same discipline `readCondition` applies to a condition | the officer's acceptance of an unsupported source no longer displaces, with and without a declared settler; the authority's does when declared, and the settlers are digested; an asserted source still orders on no acceptance; a malformed settler is refused; interaction attack 1 reads one acceptance with one authority | B4 | semantics (a new input on relations and a threshold) |

**The one default chosen.** Section 5, B4, left the owner two defaults for a relation that declares no settler: that an acceptance never makes its source accepted for ordering, or that any acceptance does, as before. The repair takes the first, because it is the reading under which one acceptance cannot mean two things in one call, and because a relation between two regimes is the case the design record's section 6 gives to an authority. It is one line in `withheld` if the owner prefers the other, and the sentence already says which was applied. Q58 stays open for the factory-level question and for SPECIFIES, whose source's standing joins the requirement's term directly and which reads no acceptance.

**Left open by the repairs.** B5 to B10 and C1, C2 stand as recorded; the review's probe of a contradicted leaf still reads `window COVERED at DEMONSTRATED` beside `requirement CONTRADICTED` (B5). Of the nine surviving candidate mutations in section 8, C1 is now what the code does, so it would be a no-op rather than a mutation, and B2 is its inverse; C3, C4, C5, C7, C13, C14, C16 and C17 still survive and are not in the manifest. A blind reviewer should repeat B1 to B4 against this code before the freeze, as section 12 asks.

## 15. Repairs of B5 to B10, 2026-09-25

Made after section 14, by the owner's instruction, with fixtures in `tests/normative/blind-repairs.test.ts` (8 more, 21 in the file) and mutations B5, B6, B7, B8, B9, B10 and B10s in `mutations/normative.json` (73, all dead; R12 and N21 re-anchored on the lines the parameter rewrite moved, invariants unchanged). Nothing outside `src/normative/normative.ts`, `tests/normative/` and the manifest changed in code; one existing fixture that asserted no conflict under an unsettled ordering was reversed by B6's decision, and one section 14 fixture with it. `CALCULATION_VERSION` stays `normative-evaluation/3`, set for section 14 in the same day's work.

| finding | repair as made | fixtures | mutation | changes |
| --- | --- | --- | --- | --- |
| B5 P2 | an observation of a leaf whose standing is CONTRADICTED covers nothing; the leaf's coverage standing reads CONTRADICTED and a sentence names the leaf and its observations: a state the record contradicts is not read as held for any time | a contradicted register leaf observed over the half year reads NOT_COVERED, covered nowhere, with the sentence | B5 | semantics |
| B6 P2 | decided for the header's reading: two applicable expectations with no accepted ordering in force between them are a conflict, and stay one while every ordering between them is withheld; the conflict sentence names the withheld relations and says none is accepted and met; the `unsettled` list is kept beside it | the unsupported-source case reads conflict and unsettled together, with "in conflict with" in the summary; the earlier fixture that expected no conflict is reversed | B6 | semantics (the conflict word), the fixture at `normative.test.ts` for the unsettled ordering reversed, the header unchanged because it already said so |
| B7 P2 | an evaluation both displaced and prevailing on one matter in one call carries a sentence: each ordering was read between one pair, nothing reads them together or transitively, and the orderings applied may not compose; nothing is inferred | a three-way cycle carries the sentence on all three with no conflict; the middle of a chain carries it and the chain's ends do not | B7 | a sentence |
| B8 P2 | the displacement sentence carries the standing of the displacing expectation's reading where knowledge does not accept it, with the reason (contradicted, or not documented or demonstrated and not accepted) | a contradicted DORA reading displacing NIS 2 is named in the NIS 2 evaluation; a documented one is not mentioned | B8 | a sentence |
| B9 P2 | a contested binding is not a candidate: the bindings whose source is not contradicted are the candidates, one binds, two or more conflict, and none with a contested one reads CONTESTED; every contested binding is reported, and only candidates cap the requirement | an asserted policy beside a contradicted standard binds by the policy, reports the standard, caps the requirement at ASSERTED and says nothing of "2 ways"; two candidates beside a contested one conflict, counting the two | B9, R12 re-anchored | semantics |
| B10 P2 | a population's coverage is capped by its completeness as its standing is: the coverage's standing is the weakest of the members' and the completeness proposition's (UNSUPPORTED where contradicted), and a COVERED reading under a contradicted completeness reads PARTLY_COVERED with a sentence that the window is read over the listed members only | a covered listed member under a contradicted completeness reads PARTLY_COVERED at UNSUPPORTED with the sentence; under an asserted completeness the member reads COVERED at DEMONSTRATED and the population COVERED at ASSERTED | B10, B10s | semantics |

**Left open by the repairs.** C1 and C2 (P3) stand; the surviving candidate mutations C3, C4, C5, C7, C13, C14, C16 and C17 stand outside the manifest; the previous review's 2.9 to 2.17 stand as recorded. The B6 decision is the owner's to reverse: it is one `continue` in the priority loop and one fixture. A blind reviewer should repeat B1 to B10 against this code before the freeze.
