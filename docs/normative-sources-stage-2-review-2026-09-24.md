# Adversarial review of stage 2: the normative evaluation

Date: 2026-09-24. Subject: `src/normative/normative.ts`, `src/normative/period.ts`, `src/normative/index.ts`, the fixtures in `tests/normative/`, `mutations/normative.json`, and the seam added to `tests/architecture.test.ts`, read against `AGENTS.md`, `docs/normative-sources-as-semantic-models-2026-09-24.md` (the design record), `docs/deductive-database-precedents-2026-09-24.md` (the research record, F1 to F31), `docs/normative-sources-stage-1-2026-09-24.md` (the stage 1 record) and `docs/normative-sources-stage-2-reconciliation-2026-09-24.md` (the reconciliation), and the parts of `src/reconnaissance/model.ts` (`standing`, `STANDINGS`, `Acceptance`), `src/reconnaissance/digest.ts`, `src/kernel/time.ts` and `src/library/projection.ts` the module reads.

**Independence, stated honestly.** This review was run by the same agent session that built stage 2, after its context was compacted. It is independent in procedure: every attack below was derived from reading the code and the records afresh, then executed, and nothing was taken from the implementation notes. It is not independent in authorship. A reviewer with no part in the build should repeat sections 2.1 to 2.8 before the owner relies on this record.

**Status, 2026-09-24.** Findings 2.1 to 2.8 have since been repaired in the recorded order, with this record's counterexamples as acceptance tests; section 9 says what changed, where a repair departs from the repair proposed here, and what the repairs left open. The P2 and P3 findings stand as written except where section 9 says a repair closed one.

Method: the module was loaded through the same resolve hook `tools/recon.mjs` uses and thirty-one probes were run from a scratch directory against readings built from `tests/normative/world.ts` with hand-made changes; nineteen candidate mutations not in the manifest were applied one at a time by a copy of `tools/mutate.mjs` pointed at the repository from outside it, each restored in `finally`; `npm run mutate:normative` and `npm run check` were run. Nothing in `src/`, `tests/` or `mutations/` was changed; this document and one row in `AGENTS.md` are the only additions.

Classification: **P0** semantic unsoundness (the machinery produces a materially unjustified reading from input that passes construction); **P1** a semantic hole likely to matter before stage 3; **P2** ambiguity, incomplete dependency or provenance, weak refusal or missing test; **P3** maintainability, naming or presentation.

## 1. Verdict

Stage 2 is **not safe to freeze** as it stands. One attack produces a false "covered throughout" reading from valid input (2.1); it is exactly the class of error F10 was adopted to rule out, and it comes from the time step ignoring the requirement term it sits beside. Seven further findings are holes a stage 3 pack would fall into: the digest and `restsOn` do not cover the request's own content or the competing evaluations (2.2, 2.3), a contradiction settles what a declared settler was named to settle (2.4), the expectation's own standing is carried and never consumed (2.5), a binding's or a completeness statement's contradiction is folded into the requirement's word (2.6), the request is an unacknowledged authority over population membership and coverage periods (2.7), and any non-contradicted claim, however weak, displaces a regime (2.8). Eighteen of nineteen candidate mutations survived (section 7): the module's header states more invariants than its fixtures observe.

What survived attack is real and is listed in section 5: the closed-open arithmetic, the contradiction that is never weighed away inside a term, the settler discipline in the positive direction, the labelled UNLESS default, the DOMAIN and TARGET refusals, the period-of-force boundary, and the refusal to choose between unordered expectations. None of the findings argues for a rules engine, a status field or a different architecture; each repair is local, and four are refusals or sentences rather than semantics.

| adversarial area | verdict | where |
| --- | --- | --- |
| evaluation as derived value | HOLDS for storage and mutation; FAILS for reproducibility from the digest | 2.2 |
| DOMAIN / TARGET boundary | HOLDS at the constructors for leaves, conditions, expectations, completeness; UNCHECKED for relation sources; ASSUMED for evidence parties | 2.13, 2.14 |
| applicability and settlers | HOLDS in the positive direction; FAILS in the negative | 2.4, 2.9 |
| closed-world steps | NAMED for exceptions, bindings, populations, observations; UNNAMED for the priority step | 2.3 |
| requirement terms | HOLDS; the flat explanation is a presentation limit, and member terms are lost | 2.16 |
| population and completeness | capped as designed; the request authors the membership unchecked | 2.7 |
| time and coverage | arithmetic HOLDS; coverage across leaves and members FAILS | 2.1, 2.18 |
| parameters | period and closure HOLD; a contradicted or duplicate binding misreads | 2.6, 2.11 |
| priority and conflicts | choosing is refused; the threshold for applying an ordering is too low; dependencies incomplete | 2.8, 2.3, 2.10 |
| restsOn and inputsDigest | INCOMPLETE in five places | 2.2, 2.3, 2.10, 2.15 |
| determinism | digests order-free; qualification order is not | 2.19 |
| R1 | HOLDS inside terms; not applied to the expectation proposition or to priority sources | 2.5, 2.8 |
| architecture | HOLDS | 4 |

## 2. Findings

Each finding gives the code path, the smallest counterexample run, the expected and the actual behaviour, the statement it violates or exposes, the smallest repair, the regression fixture, and whether the repair changes semantics or enforcement.

### 2.1 P0. Temporal coverage is unioned across a term's leaves and across a population's members

**Code.** `normative.ts:875-883`: `inWindow` maps every observation to its intersection with the window and `union` merges them, whatever leaf each observation is of; `normative.ts:557` flattens the leaves of the requirement and of every member into one set for the observation check; the term and the members play no part in the coverage reading.

**Counterexamples run.** (a) Requirement `{ joint: ["T-REGISTER-MAINTAINED", "T17"] }`, mode THROUGHOUT over [2026-01-01, 2026-07-01); one observation of the first leaf over the first half, one of the second over the second half. Reading: `COVERED`, `uncovered: []`, summary "requirement DEMONSTRATED; window COVERED". Neither leaf was observed over more than half the window. (b) The same joint, mode WITHIN, one observation of one leaf: `COVERED`. (c) A population of twelve arrangements with one observation of one member's leaf over the whole window: `window COVERED` for the evaluation of all twelve.

**Expected.** For a JOINT, the covered time is the intersection of the parts' covered time; for an ALTERNATIVE, the union; for a population, coverage is read per member and reported like standing is. WITHIN over a joint needs an observation of every leaf inside the window.

**Actual.** The union across all observations, so any distribution of observations over the leaves that tiles the window reads as held throughout.

**Violates.** F10 (3): an evaluation of an interval expectation "reports the sub-intervals that observations cover and never concludes 'held throughout' from the absence of an end event"; here it concludes it from the presence of observations of something else. F12: joint and alternative are read apart for standing and not for time. The module header: "what no observation covers is uncovered". The reconciliation's time row promises "covered and uncovered sub-intervals".

**Smallest repair.** Two options. Enforcement only: refuse `time` on a request whose requirement has more than one leaf or that has a population, with a sentence saying per-leaf coverage is not built. Semantic: compute `covered` per leaf, combine by the term (intersection over a joint's parts, union over an alternative's), report per-leaf and combined coverage, and read a population's coverage per member. The second is a few lines over `intersect` and `union` and needs no new type.

**Fixture.** (a) expects `NOT_COVERED` under the joint with both halves uncovered per leaf; (a) with `alternative` expects `COVERED`; (c) expects eleven members with no coverage.

**Changes.** Semantics.

### 2.2 P1. The inputs digest does not capture the request's content or the priority inputs

**Code.** `normative.ts:937-947`: the digest is over the expectation, `{ id, subject, at }`, the condition readings, the propositions in `restsOn` with their standings and acceptances, the evidence in `evidenceRead` (only the enumeration and the observations' evidence), and `relationsRead` (SPECIFIES only).

**Counterexamples run.** `{ joint: ["T04","T08"] }` reads ASSERTED and `{ alternative: ["T04","T08"] }` reads DEMONSTRATED: one digest. An observation inside the window (COVERED) and outside it (NOT_COVERED), WITHIN against THROUGHOUT over the whole year, and a different window: one digest. EV-DORA-19 evaluated alone (no conflict) and beside EV-NIS-23 (conflict): one digest. A PREVAILS one way (DORA prevails) and the other (DORA displaced): one digest. A competitor whose expectation is not in force (no conflict) and one that is (conflict): one digest.

**Expected.** Two evaluations with one digest have one reading. "Recomputing it from the same records returns the same value, byte for byte, including a digest of what it read" (reconciliation, section 1); "the inputs digest makes the reading reproducible" (header).

**Actual.** The request's term, population membership and mapping, time mode, window and coverage periods, the PREVAILS relations read, and the competing evaluations' existence and applicability all change the reading and none changes the digest. A runtime that caches by `(id, inputsDigest)` returns a stale reading after any of them changes.

**Violates.** The reconciliation's definition of the evaluation; F16's condition for a consuming runtime.

**Smallest repair.** Digest the built request (conditions, term, population, time as built) and, for the priority step, the PREVAILS relations read and the competitors as `(id, expectation key, applicability reading)`; bump `CALCULATION_VERSION`.

**Fixture.** Each pair above must differ in digest.

**Changes.** Enforcement (the readings are unchanged; the digest is).

### 2.3 P1. The priority reading depends on the request set, and neither `restsOn` nor a closure sentence says so

**Code.** `normative.ts:710-713`: the loop skips a pair as soon as either evaluation is not APPLIES or APPLIES_UNSETTLED, before `normative.ts:719-724` adds the other evaluation's conditions and relations to `restsOn`; `normative.ts:747-752`: the closure sentence about PREVAILS relations is produced only when a competitor exists.

**Counterexamples run.** EV-NIS-23 with condition T-IDENTIFIED (UNSUPPORTED, so UNDETERMINED): EV-DORA-19 reports no conflict and its `restsOn` is `["D-19","T01", key]`, without T-IDENTIFIED; an acceptance of T-IDENTIFIED later makes the two conflict and nothing points at EV-DORA-19. A competitor whose expectation is out of force: no conflict, its key absent from `restsOn`. EV-DORA-19 evaluated alone: `conflicts: []` and zero qualifications; nothing says which evaluations the absence of a conflict was read against.

**Expected.** F16: `restsOn` "complete by construction". F4: "a derivation that concludes anything from the absence of a record names, in its explanation, the relation it closed and the enumeration under which it closed it". The absence of a conflict is such a conclusion, and its enumeration is the set of evaluations in the call.

**Actual.** The dependency is recorded only when the competitor already applies, and the closure is named only when a competitor exists.

**Smallest repair.** For every other evaluation on the same subject and matter, add its expectation key, proposition and conditions to `restsOn` before the applicability test; add one sentence per evaluation: "Priority: read against the evaluation(s) on matter M for S in this call: [ids] / none; an expectation on M not evaluated here was not read." Record that a priority reading is relative to a call.

**Fixture.** The undetermined competitor's condition appears in `restsOn`; an evaluation alone carries the sentence.

**Changes.** Enforcement, plus a sentence.

### 2.4 P1. A contradiction settles what a declared settler was named to settle

**Code.** `normative.ts:641-670`: REFUTED maps to FAILED for IF and to MET for UNLESS whatever the settlers; `normative.ts:623-627`: settlers gate SHOWN (a demonstrated condition with settlers is UNSETTLED) but not REFUTED.

**Counterexamples run.** Condition T-MANUFACTURES (contradicted by a SEARCH, nothing supports it) with settlers `counsel/Person/*`: state REFUTED, reading `DOES_NOT_APPLY`. The same as UNLESS: reading `APPLIES`, outright, not APPLIES_UNSETTLED. Contrast T01 (DEMONSTRATED) with the same settlers: UNSETTLED, APPLIES_UNSETTLED. The world offers the sharper case: a memo SUPPLIED by the subject's own risk officer, borne with CONTRADICTS on T-NOT-EXCLUDED, turns DORA off for the subject with the declared settler never consulted.

**Expected.** The design record, section 6: for a law, applicability is settled by "counsel; ultimately a court or the competent authority", and "for an adopted framework the settler is the organisation, for a law it is not". Stage 1's N08 was the subject settling its own legal applicability in the positive direction; the negative direction is the same gap. The reconciliation adopted the rule that evidence shows and a settler decides; it should hold both ways.

**Actual.** DOES_NOT_APPLY, the strongest negative word, is produced on evidence alone when a settler is declared; APPLIES is produced on a contradicted exception alone.

**Violates.** Design record section 6; stage 1 N08; the reconciliation's applicability row (the settler as a reading applies to settlement, and refutation is a settlement).

**Smallest repair.** When a condition has declared settlers and none has accepted, REFUTED maps to a new outcome `FAILED_UNSETTLED` (IF) and `MET_UNSETTLED` (UNLESS); the applicability vocabulary gains `DOES_NOT_APPLY_UNSETTLED`, read after DOES_NOT_APPLY and before CONTESTED. The qualification names the settler. Where no settler is declared the present readings stand.

**Fixture.** The two counterexamples read DOES_NOT_APPLY_UNSETTLED and APPLIES_UNSETTLED; with an acceptance by counsel they read as today.

**Changes.** Semantics (a new reading).

### 2.5 P1. The expectation's own standing is carried and never consumed

**Code.** `normative.ts:919` is the only place `standing(model, expectation.proposition)` is read, into the explanation's first term. `readApplicability`, the requirement, population, time, parameters and priority never consult it.

**Counterexample run.** A knowledge evidence record bearing CONTRADICTS on D-30-3-F: the evaluation reads APPLIES, requirement DEMONSTRATED, zero qualifications; the explanation's provision term says "(D-30-3-F, CONTRADICTED)" and nothing else does.

**Expected.** The design record, section 4: the expectation is "borne on by knowledge evidence: the source's text at its edition". The reconciliation's R1 row: readings "are bounded by their weakest input, which is R1 over standing". The expectation proposition is in `restsOn` as an input.

**Actual.** An expectation the knowledge record disputes, or one nobody has cited (UNSUPPORTED), is applied exactly as a demonstrated one, and no qualification says so.

**Smallest repair.** An `expectation: { standing }` field on the evaluation, and a qualification when the proposition is not in `ACCEPTED_STANDINGS` and has no acceptance: "The expectation's reading of the provision is X; what this evaluation applies is a reading knowledge evidence [contradicts | does not support]." No cap on the other readings, because which reading the expectation's standing should bound is a stance the owner has not taken.

**Fixture.** The counterexample carries the qualification; the fixture world's demonstrated expectations do not.

**Changes.** Semantics (a new field and sentence), no cap.

### 2.6 P1. A binding's or a completeness statement's contradiction is folded into the requirement's word

**Code.** `normative.ts:841, 847`: the standings of BOUND bindings join the requirement's joint; `normative.ts:865`: the completeness proposition's standing joins the population's joint; `weakest` returns CONTRADICTED whenever any input is.

**Counterexamples run.** SPEC-POLICY sourced by T-RETENTION-POLICY with a CONTRADICTS bearing added: parameter BOUND, requirement CONTRADICTED with its one leaf T16 INFERRED, summary "requirement CONTRADICTED; 0 qualification(s)". Completeness T-REGISTER-COMPLETE contradicted with the one member DEMONSTRATED: population CONTRADICTED.

**Expected.** F12, risk (2): "CONTRADICTS is not a semiring element: it is not an annotation that combines with supports but a separate relation that overrides the reading; keeping it outside the term is what preserves 'a contradiction is never weighed away'." The binding and the completeness statement are not leaves about the target; a contradiction of the policy's content or of the register's completeness is not a contradiction of what the target does.

**Actual.** "Requirement CONTRADICTED" and "population CONTRADICTED", the words the design record reserves for "value known and violates", with nothing in the leaves contradicted and no sentence saying what was.

**Smallest repair.** Keep the binding's and the completeness proposition's standings out of the joint. A binding whose proposition is CONTRADICTED reads parameter state `CONTESTED`, not BOUND, with a qualification; a binding below ASSERTED bounds the requirement through R1 as now but a contradiction does not enter. A contradicted completeness caps the population at UNSUPPORTED (nothing can be said of the whole) with a qualification naming it, rather than reading CONTRADICTED.

**Fixture.** The two counterexamples: requirement INFERRED with parameter CONTESTED; population UNSUPPORTED with the qualification.

**Changes.** Semantics.

### 2.7 P1. The request is an unacknowledged authority over population membership, member-to-leaf mapping and coverage periods

**Code.** `normative.ts:537-545`: a member's requirement leaves are checked for scope and existence, not for being about the member; `normative.ts:525` likewise for the requirement and the subject; `normative.ts:558-570`: an observation's `covers` is checked to be closed, never against anything the evidence record says; `normative.ts:850-870`: the population sentence names the enumeration and its completeness, not that the membership and the mapping were authored in the request.

**Counterexamples run.** Twelve members each with requirement T04 (a proposition about w.G2031 alone): counts DEMONSTRATED 12, population ASSERTED (capped by completeness); with completeness DEMONSTRATED, population DEMONSTRATED. Stage 1's P13 ("one clause of one contract was accepted as support for a proposition about every arrangement") reproduced inside the machinery meant to close it. A one-day test report with `covers` of two years, window computed by the subject's compliance officer: THROUGHOUT COVERED, uncovered nowhere. AU-11 for w.FraudLogs reading T04, about w.G2031: DEMONSTRATED (this is the shape of the `retention` fixture itself).

**Expected.** Stage 1 N02 and P13; F8's risk: "the coverage derivation must carry that standing rather than the count alone". Propositions carry `about`, so the mechanical half is checkable.

**Actual.** Membership, mapping and coverage periods are taken from the request without a check or a sentence.

**Smallest repair.** Refuse a member's leaf whose proposition is not `about` the member, and a requirement leaf not `about` the subject (the `retention` fixture then needs a proposition about w.FraudLogs, which T16 is). For `covers`, which no record can check, the closure sentence should say the periods are as listed by the request's author, and 2.2 puts them in the digest.

**Fixture.** The twelve-members-one-leaf request is refused; a leaf about another concept is refused; the coverage sentence carries the authorship.

**Changes.** Enforcement (two refusals, one sentence).

### 2.8 P1. Any non-contradicted claim, however weak, displaces a regime

**Code.** `normative.ts:725`: an ordering is applied when its proposition is not CONTRADICTED and its conditions are MET; no standing floor.

**Counterexamples run.** A PREVAILS sourced by T-IDENTIFIED (UNSUPPORTED, and a TARGET proposition): EV-NIS-23 reads `displacedBy: EV-DORA-19`, "sourced by T-IDENTIFIED (UNSUPPORTED), whose conditions are met". Sourced by T26 (CLAIMED): displaced. A contradicted PREVAILS beside an accepted one in the same direction: applied silently, the contradicted one in `restsOn` and nowhere in the qualifications.

**Expected.** F28: "the priority must be a proposition with standing here" because "the priorities come from authorities outside the statute"; the module treats a DEMONSTRATED condition as insufficient to settle applicability when a settler is declared, and treats nothing at all as sufficient to displace.

**Actual.** The standing is named in the sentence and not consulted.

**Smallest repair.** Apply an ordering only when `standing(model, r.proposition).accepted` (DEMONSTRATED or ASSERTED without contradiction, or a recorded acceptance, the reconnaissance stance already in `ACCEPTED_STANDINGS`); otherwise list it under `unsettled` with the standing named. A contradicted relation beside an applied one gets a qualification.

**Fixture.** The unsupported and claimed cases read `unsettled`; the contradicted-beside-accepted case carries the sentence.

**Changes.** Semantics.

### 2.9 P2. `at` governs periods of force only; standings and acceptances are read whole

**Code.** `at` is read at `normative.ts:512, 716, 788, 822` and nowhere else. **Counterexample.** EV-EXIT evaluated `at: 2020-01-01` against acceptances captured in 2026: APPLIES, three conditions SETTLED, summary "as at 2020-01-01". **Expected.** Either the record is filtered by capture time, or the header and summary say that "as at" governs periods of force and windows and that the record's standings and acceptances are read as they stand. **Repair.** Say it; do not filter (acceptances and bearings carry transaction time, not valid time, F19). **Fixture.** A documentation test on the summary wording. **Changes.** Documentation.

### 2.10 P2. Relations considered and excluded by their period are not in `restsOn`

**Code.** `normative.ts:714-717` and `:821-823` filter by `inForceAt` before adding to `restsOn`. **Counterexample.** A lapsed PREVAILS is correctly not applied and is absent from `restsOn`; extending its period changes the reading with nothing pointing at the evaluation. The same for SPECIFIES. **Expected.** F16. **Repair.** Add every relation matching the pair or the parameter to `restsOn` before the period filter. **Fixture.** The lapsed relation's id in `restsOn`. **Changes.** Enforcement.

### 2.11 P2. Two identical bindings read as a conflict

**Code.** `normative.ts:829`. **Counterexample.** Two SPECIFIES with value "one year" from policy v3 and v4: CONFLICT, "with no ordering between them; the machinery does not choose". There is nothing to choose. **Repair.** Equal values: BOUND with several bindings; unequal: CONFLICT. String equality only; "one year" against "12 months" stays a conflict, and that limit is stated. **Changes.** Semantics.

### 2.12 P2. Edition has no canonical spelling

**Code.** `normative.ts:432` (`requireText`) against `:433` (POINT). **Counterexample.** "OJ L 333 2022-12-27" and "OJ L 333, 27.12.2022" make two expectations of one provision, and on one matter they conflict with each other. Stage 1's N28 is closed for the point and open for the edition. **Repair.** None mechanical now; record it, and let stage 3 bind the edition to the catalog's version model. **Changes.** Documentation now.

### 2.13 P2. A relation's sourcing proposition is not scope-checked

**Code.** `normative.ts:461` checks existence only. The reconciliation's diagram says relations are "DOMAIN propositions and their payloads"; the fixtures source SPECIFIES by TARGET propositions (a policy is the subject's own), which is defensible, and a PREVAILS sourced by T01 passes. **Repair.** State which scopes each kind may be sourced by and check. **Changes.** Enforcement.

### 2.14 P2. A bare `Reading` gives no boundary guarantee, and the header overclaims

**Code.** The header says "knowledge never becomes a leaf". **Counterexample.** With the fixture's hand-built scopes, a knowledge evidence record bearing SUPPORTS on T-OTHER-ACT lifts the leaf to ASSERTED; the module has no party information and cannot know. **Repair.** State that the party boundary is the inquiry's and holds only when the reading is an `Inquiry`; the scope check is what the module enforces. **Changes.** Documentation.

### 2.15 P2. `restsOn` stops at propositions

The header says `restsOn` holds "propositions, evidence, relations, the expectation"; the evidence behind a leaf's or a condition's standing is not there (the F16 fixture expects exactly this). It is one hop away through the bearing relation, and the digest does carry its ids through `standing().supports`. **Repair.** Reword the header, or add the ids `standing()` returns. **Changes.** Documentation or enforcement.

### 2.16 P2. Member terms are dropped; the flat explanation is a presentation limit

The evaluation carries `requirement.term`, so F12's structure is present for the top-level requirement and the flat `Explanation.because` is the library contract's limitation, not a violation. A population's members are returned as `{ member, standing }` and their terms are lost. **Repair.** Carry `term` per member. **Changes.** Enforcement.

### 2.17 P2. A window has no standing

F10 (2): a declared period "carries the standing of its declaration". The window is a bare period with a rule name and a `computedBy` reference that names someone and confers nothing; a window computed by the subject's own officer reads like one computed by the reviewer. The reconciliation chose this and did not list it as a tension against F10 (2). **Repair.** Record the tension in the reconciliation's section 3; optionally let a window be sourced by a proposition as relations are. **Changes.** Documentation now.

### 2.18 P2. Invariants stated and not fixtured

Section 7 lists the eighteen surviving mutations. The semantic ones: the precedence of DOES_NOT_APPLY over CONTESTED (a refuted condition beside a contested one reads DOES_NOT_APPLY today, which is right, and nothing observes it); a contradicted PREVAILS is not applied; a lapsed PREVAILS is not applied; an ASSERTED exception with settlers reads UNDETERMINED, not the default; a THROUGHOUT window fully covered reads COVERED; two evaluations of one expectation for one subject are not a conflict; a settler's acceptance stands over a contradiction; an observation's evidence must SUPPORT its leaf; a binding's standing caps a population. Each is a sentence in the header or a branch in the code with no fixture.

### 2.19 P3. Smaller observations

- Qualification order depends on request order (`normative.ts:710-711`): the same evaluation in two calls that differ only in request order has a different `canonical()` and the same digest. Sort the priority qualifications, or state that order is presentation.
- "who is not among its declared settlers ()" when none is declared (`normative.ts:797`).
- `restsOn` mixes provision keys, concept ids, proposition ids, evidence ids and relation ids in one list.
- The subject may be a RULE concept (`dora.Regulation` passes); a proposition may be both a condition and a leaf; duplicate leaves are accepted. Harmless today.
- Fixture hygiene: `retention` reads T04 (about w.G2031) for w.FraudLogs; `reporting` uses T01 as both condition and requirement. Both would be caught by 2.7's refusal.

## 3. Claims from the completion report

**Verified.** Forty fixtures (`it(` count). Twenty-eight mutations, all dead, no no-ops (`npm run mutate:normative`, run here). `npm run check` green: 39 files, 455 tests, corpus, catalog, recon, scenario and inquiry current. The module imports no inquiry, scenario, presentation or examples file and nothing imports it (`tests/architecture.test.ts:117-136`, and a grep over `src/`, `tools/` and `tests/`). No compliance word appears in the module's strings outside its header comments. `evaluate` leaves the model unchanged (fixture, and the digest test). A DEMONSTRATED condition with declared settlers reads UNSETTLED. `Inquiry.scopes` is a `ReadonlyMap<string, Scope>`, so an `Inquiry` satisfies `Reading` structurally. The lift is recorded in `AGENTS.md` as scoped to `src/normative/` and `tests/normative/`.

**Not verified.** That the kernel, library, reconnaissance model, inquiry and catalog are unchanged (this checkout is not a git repository; no history to diff). That the reconciliation was written before any code (its section 6 was written after; file times do not separate the two). That the fixtures named P02, P03, P09, P10 and P11 correspond to the stage 1 probes of those numbers (the workspace was not re-read).

## 4. Architecture boundary

Holds. `src/normative/` imports `../kernel/time.js`, `../kernel/refs.js`, `../library/projection.js`, `../reconnaissance/digest.js` and `../reconnaissance/model.js` only; no runtime, storage, clock or random source (the determinism lint covers `src/`); no named regime in code (the regime words are in `tests/normative/world.ts`, which is test data); no rules language (a term of two connectives over ids and a fixed applicability table); no Situation Room concern. The structural duplicate of `Scope` is the price of not importing the inquiry and is stated.

## 5. Design decisions that survived attack

- **Closed-open periods.** At the start instant an expectation is in force; at the end instant it is not. An observation ending exactly at the window's start, or starting at its end, covers nothing. Adjacent periods merge without a gap; an open-ended observation is refused at construction, and `uncovered` handles an open part correctly if one ever reaches it.
- **A contradiction is never weighed away inside a term.** An alternative with one contradicted route reads CONTRADICTED whatever the other route shows (N1 dies); a third support changes nothing.
- **The settler discipline, in the positive direction.** The subject's acceptance of a legal condition settles nothing and is reported; counsel's does; a wildcard settler is a prefix on `system/type/`, and a two-segment wildcard is refused.
- **The labelled UNLESS default.** An unestablished exception reads APPLIES_UNSETTLED with the closure named; a settled one reads DOES_NOT_APPLY; an ASSERTED but unsettled one reads UNDETERMINED, which is the right asymmetry with an UNKNOWN one and is unfixtured (2.18).
- **Refusals at the constructors** for a DOMAIN leaf, condition or completeness proposition, a TARGET expectation, a malformed point, a duplicate provision key, two expectations on one proposition, no conditions, an open window, an open observation, an observation whose evidence does not SUPPORT its leaf or that is of a non-leaf, a one-part node, a self-priority, an unknown parameter, an unsourced relation, a duplicate evaluation id.
- **Priority never chooses.** Cycles read as a conflict; two relations agreeing apply; nothing is inferred transitively (by construction: the loop reads relations between the pair only); two evaluations of one expectation for one subject do not compete; an undetermined evaluation is not set in competition.
- **A parameter's closure and period.** Unbound is named with its closure; a lapsed binding is absent.
- **No compliance word**, and the evaluation writes into nothing.

## 6. Tempting changes explicitly rejected

- A rules engine, a fixed point or transitive PREVAILS: the pairwise reading with a named closure is enough, and 2.3's sentence makes its limit visible.
- A compliance status or an overall word combining applicability, requirement, time and priority: the design record's section 4 refuses it and nothing here needs it.
- Filtering acceptances or bearings by `at`: they carry transaction time only (F19); the repair is to say what `at` governs (2.9).
- Checking `covers` against the evidence record: evidence has no valid time; the repair is authorship in the sentence and in the digest (2.7, 2.2).
- A standing threshold table for PREVAILS: reuse `accepted`, the stance the reconnaissance model already states (2.8).
- Comparing bound values semantically: string equality only (2.11).
- An instance-to-class relation (Q57) to fix 2.7: the `about` check suffices for stage 2.
- A per-leaf time type or a timeline: 2.1 is `intersect` and `union` applied along the term.

## 7. Missing mutations

Applied one at a time against `tests/normative`, `tests/architecture.test.ts` and `tests/determinism.test.ts`, each restored afterwards. Survived (18 of 19): swap the DOES_NOT_APPLY and CONTESTED precedence; drop the CONTRADICTED filter on PREVAILS; drop `inForceAt` on PREVAILS; map an UNSETTLED exception to the default; drop the same-expectation skip in the priority loop; read a fully covered THROUGHOUT window as PARTLY_COVERED; drop the evidence from the digest; drop the relations from the digest; drop the enumeration from `restsOn`; accept a duplicate member; accept a duplicate relation id; accept an unknown subject; let a contradiction outrank a settler's acceptance; accept both or neither of requirement and population; accept UNLESS on a PREVAILS condition; drop the SUPPORTS check on an observation's evidence; drop the bindings from a population's cap; drop members and their leaves from `restsOn`. Died (1): read an alternative at its weakest part. Every finding in section 2 adds at least one more.

## 8. Is stage 2 safe to freeze before stage 3?

No. Repair 2.1 first; it is the one reading the research record was adopted to prevent. Then 2.2 and 2.3 together, because a stage 3 pack is a set of requests and the request is exactly what the digest and the dependency list leave out. Then 2.4 to 2.8, each a local change with a fixture and a mutation, and the eighteen mutations of section 7. After that, one blind reviewer should repeat sections 2.1 to 2.8 before the freeze. The P2 and P3 items can travel into stage 3 as recorded limitations.

Nothing here changes the reconciliation's shape: an evaluation as an addressable derived reading, a term of two connectives, a population capped by its completeness, a window supplied under a named rule, relations sourced by propositions, priority that never chooses. The findings are where the implementation stops short of the shape, and the repairs make the machinery say what the records already say.

## 9. Repairs, 2026-09-24

Made in the order of section 8, by the owner's instruction, with the counterexamples of section 2 as acceptance tests in `tests/normative/repairs.test.ts`. Nothing outside `src/normative/`, `tests/normative/` and `mutations/normative.json` changed in code. `CALCULATION_VERSION` is now `normative-evaluation/2`, because the digest's content changed.

| finding | repair as made | fixtures | mutations | changes |
| --- | --- | --- | --- | --- |
| 2.1 P0 | covered time is computed per leaf and combined along the term (intersection over a joint's parts, union over an alternative's) and, for a population, per member and intersected across members; WITHIN asks that every part of a joint be observed at some instant of the window, not necessarily one; the reading carries `leaves` and `members` | a joint observed over two halves reads NOT_COVERED; the same under an alternative reads COVERED; a joint WITHIN with one part observed reads NOT_COVERED, with each part observed at different instants COVERED; twelve members with one observed read NOT_COVERED with eleven members uncovered | R1, R2, R3 | semantics |
| 2.2 P1 | the digest covers the request as built (conditions, term, population, time with its observations), the PREVAILS relations applied, and the evaluations read against, each by id and in id order | joint against alternative, inside against outside the window, a rival out of force against one in force, an ordering one way against the other: each pair differs in digest; request and relation order do not change it | R4, R5, R6 | enforcement |
| 2.3 P1 | an applying evaluation rests on every rival on its subject and matter (key, proposition, conditions) whatever the rival's applicability, lists them as `priority.readAgainst`, and names the closure: "read against the evaluation(s) on matter M for S in this call: ...; an expectation on M not evaluated in this call was not read" | an undetermined rival's condition is in `restsOn`; a rival out of force is; an evaluation alone carries the sentence | R7, R8 | enforcement and a sentence |
| 2.4 P1 | a REFUTED condition with declared settlers reads FAILED_UNSETTLED (IF) or MET_UNSETTLED (UNLESS); the applicability vocabulary gains DOES_NOT_APPLY_UNSETTLED, read after DOES_NOT_APPLY and before CONTESTED; the qualification names the settler | both counterexamples; the subject's own memo contradicting T-NOT-EXCLUDED reads DOES_NOT_APPLY_UNSETTLED | R9, R10 | semantics |
| 2.5 P1 | `expectationReading` on every evaluation, and a qualification when the expectation's proposition is not accepted in the reconnaissance sense: contradicted, or not documented or demonstrated and not accepted; no cap on any other reading | a contradicted expectation says so; a documented one says nothing | R11 | semantics (a field and a sentence) |
| 2.6 P1 | one binding whose source is contradicted reads CONTESTED and is not applied; a contradicted completeness caps the population at UNSUPPORTED with a sentence; neither contradiction enters the requirement's or the population's word | both counterexamples | R12, R13 | semantics |
| 2.7 P1 | a requirement leaf must be about the subject and a member's leaf about the member (`about` for a statement, either end for a relationship), refused otherwise; the coverage closure says the periods are as the request's author listed them, which no record checks | twelve members reading T04 refused; a leaf about another concept refused; the sentence | R14, R15 | enforcement |
| 2.8 P1 | a PREVAILS orders only when its source is accepted (`standing().accepted`) and its conditions are met; otherwise it is listed under `unsettled` with the reason, including beside an applied relation | unsupported and claimed sources do not displace; a contradicted relation does not, and beside an accepted one is reported | R16 | semantics |

The eighteen mutations of section 7 are in the manifest as S1 to S18, each with a fixture that kills it; C5, which died, was already N2's invariant from the other side. Five existing mutations (N12, N14, N15, N17, N21) were rewritten for the moved code with the same invariant. The manifest holds 62 mutations.

**Departures from section 2.** The repair proposed for 2.4 said that with an acceptance by counsel the counterexamples "read as today". They do not, and cannot: the reconnaissance model records an `Acceptance`, which affirms a proposition, and nothing that rejects one. Counsel accepting a contradicted condition settles it as holding (S13's invariant, the design record's section 6: settlement "whatever the conditions' standings"). So where settlers are declared, an IF condition can read "does not apply, unsettled" and never "does not apply"; an UNLESS exception still reads DOES_NOT_APPLY once a settler accepts it. That is the honest reading of the record as it can be kept, and the missing half is recorded against Q58 rather than invented here. The 2.3 sentence and rival dependencies are produced only for an evaluation that itself applies: a non-applying evaluation's priority reading is empty and does not depend on rivals.

**Fixtures corrected by the repairs.** 2.7's refusal caught five existing fixtures reading propositions about another concept, the hygiene cases of 2.19: the term fixtures and EV-CRA read about the subject they are now evaluated for; the AU-11 fixtures read a new demonstrated proposition about the fraud logs (T-LOGS-WRITTEN, borne on by a log sample) instead of the audit clause of G-2031; T-OTHER-ACT, T17, T-REGISTER-COMPLETE and T-REGISTER-MAINTAINED now say whom they are about. No assertion was weakened.

**Left open by the repairs.**
- A PREVAILS source counts as accepted by anybody's acceptance: `accepted` reads any recorded acceptance, and relations have no settlers. The review's own repair reused `accepted`; whether a relation's source needs a declared settler is the same question as Q58.
- Consistent with the instruction, the P2 and P3 findings stand: 2.9 (`at` governs periods only), 2.10 (relations excluded by their period are not in `restsOn`; the digest is complete without them, since a relation's period entering force changes the relations applied), 2.11 (identical bindings conflict), 2.12 (edition spelling), 2.13 (relation source scope), 2.14 and 2.15 (header wording), 2.16 (member terms not returned; the time reading now returns per-member coverage), 2.17 (a window has no standing), 2.19. Of 2.18, every item is now fixtured.
- A blind reviewer should still repeat 2.1 to 2.8 against the repaired code before the freeze.
