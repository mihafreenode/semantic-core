# From snapshot scenarios to deterministic evaluation over evolving semantic histories

Date: 2026-09-25. **Design/research record for the next experiment; not an implementation or a completed conformance claim.** AI-generated, human-directed. This record and its AGENTS.md registration are the only intended repository changes. Implementation, fixtures, packs, canonical corpus, catalog and open-question register remain unchanged.

Accepted input: the preceding conversational assessment, **“Deterministic evaluators and stream execution as a portable Semantic Core capability”**, dated 2026-09-25. That assessment was delivered in the conversation, not saved as a repository document; no fictitious file is cited here. Its conclusions are accepted: evaluator is a computational pattern; portable behavioral contracts are justified; implementation algorithms and state may differ; stream infrastructure and interchange choices do not determine meaning. This record develops the experiment those conclusions enable.

Throughout, **EXISTING** identifies inspected repository behavior, **PROPOSED** identifies an experiment convention to implement and test, and **FUTURE** identifies a possibility not required for this phase. Code and tests below were read, not executed in this design task. External-lab scenarios are known through their retained precedents, not newly rerun.

## 1. Executive summary

**Snapshot semantics define meaning; stream execution maintains them incrementally.** The next phase should test this principle over four small capabilities, observing their answers at explicitly requested semantic cuts:

1. A guarded rental-delay forecast, using the existing rental arithmetic and adding explicit experiment rules for missing inputs, correction, replacement and expiry.
2. Reconnaissance standing as evidence and acceptances accumulate.
3. A scoped search/absence reading whose negative answer requires an adequate closure.
4. A portfolio delay reading consuming qualified rental-delay readings without converting forecasts into facts.

Each receives a static snapshot oracle first. The TypeScript replay implementation reconstructs the relevant semantic records from a trace at each requested cut. A separately authored Java or .NET implementation maintains the same answers incrementally. Neither implementation is the arbiter of a disagreement: the capability specification and reviewed oracle are.

The positive deliverable is a small set of portable computational contracts, temporal traces and comparison rules. Success means that an evolving record can change a current reading, expire an assumption, expose an unknown or invalidate an absence inference while leaving earlier knowledge-relative readings reproducible. A downstream reading must preserve the identity, qualifications and inferential limits of what it consumed.

No foundational addition is currently needed to attempt this. Experiment-local history, reading-envelope and dependency conventions are necessary and are specified below. Their success would justify keeping or extracting useful machinery; it would not automatically promote their fields into Semantic Core.

## 2. Why snapshot to stream is the next meaningful step

The repository already has sequences. Calling its forward examples “static worlds” without qualification would be inaccurate. [The forward slice, section 2](forward-slice-2026-09-17.md) describes moments containing events, state snapshots and view answers; [world tests, lines 61–83](../tests/scenario/world.test.ts) assert snapshots that later steps cannot change.

The remaining gap is **reconstruction from semantic records and equivalence across execution strategies**. `Step.act` can mutate arbitrary domain state before appending events. `runScenario` then snapshots that state; it does not reconstruct it by reducing the log. The rental act `returned` sets `returnedAt` from the current world clock ([rental model, lines 151–165](../examples/equipment-rental/model.ts)). Running those acts again is not yet an independent record-replay implementation.

The next experiment therefore replaces dependence on authored step code with a documented interpretation of admitted semantic records. It asks whether the same static answer can be maintained through late knowledge, corrections, new evidence and time advances, using a different language and internal state.

The existing rental example also supplies a useful boundary. Its replacement branch says “the replacement is assumed ready; nothing has been recorded against it” ([model, lines 325–326](../examples/equipment-rental/model.ts)), while the delay view has no return information for the replacement. [The forward record, section 3](forward-slice-2026-09-17.md) already reports that gap. The proposed guarded forecast must return an explicit unresolved reading in that case. This is an intentionally specified experiment capability, not a claim that the existing view already enforces this boundary or an instruction to repair it here.

## 3. Existing repository foundations

| Ingredient | Existing semantics | Use in the phase |
| --- | --- | --- |
| [Scenario world](../src/scenario/world.ts), especially `Step`, `Moment`, `runScenario` at lines 70, 86 and 114 | Sequence of acts with deterministic clock/ids; appended events; immutable snapshots; views asked at each moment | Source of narratives, cut expectations and deterministic execution discipline. Extract record interpretation rather than serialize executable `act` functions. |
| [Business event envelope](../src/library/events.ts:148) | Identity, payload version, occurrence time, provenance capture time, subject and optional actor; occurrence may not follow capture | Reuse temporal roles and event identity. Not every evidence record or time-advance instruction must become a business event. |
| [Projector](../src/library/projection.ts:57) | Snapshot computation with calculation version, authority, explanation and declared dependencies | Retain its forecast boundary and arithmetic. Add local reading-instance context around its result for the experiment. |
| [Standing](../src/reconnaissance/model.ts:1028) | Snapshot reading over bearings and acceptances | Turn existing alternative input worlds into a cumulative evidence trace without changing the standing rules. |
| [Staleness](../src/reconnaissance/model.ts:1264) | Changed artifact revisions identify evidence and propositions requiring reevaluation; not a verdict of falsity | Compare currentness separately from standing and truth; use revision changes as temporal steps. |
| [Normative evaluation](../src/normative/normative.ts:915) | Snapshot reading at a moment, with computed `restsOn`, request context, coverage, priorities and digest | Source of dependency and equivalence requirements; retain a small TS control trace if useful, without porting the whole module in this slice. |
| [Inquiry grounding](../src/inquiry/inquiry.ts:493) | Scope, standing and evidence-party support determine grounding | A later adapter can ask it at successive reconstructed cuts. This phase does not flatten its categories into forecast or standing outcomes. |
| [Rental scenarios](../examples/equipment-rental/scenarios.ts) | Two designed stories from one builder; missing versus recorded replacement decision | Primary domain narrative. Additional correction/expiry cases remain designed tests, not independent evidence for abstraction. |
| [Pack conformance cases](../packs/README.md:43) | Portable JSON inputs and selected expected observations, with interpretation still partly in a TS helper | Precedent for language-neutral fixtures; strengthen their comparison convention for the selected trace capabilities. |

The existing projection invariant is exact: “A derivation is never more authoritative than its weakest input (R1)” ([projection, lines 16–19](../src/library/projection.ts)). It is necessary but does not itself enforce subject, time or assumption compatibility between readings.

The normative header says: “`restsOn` is computed from every id the evaluation read, never supplied” ([normative, lines 75–77](../src/normative/normative.ts)). This is stronger than the generic projection seam, where the caller may omit dependencies. The phase must not report the stronger guarantee as already universal.

### Tests to turn into traces

| Existing cases | Temporal conversion |
| --- | --- |
| [Scenario world, lines 61–83](../tests/scenario/world.test.ts) | Reconstruct the two noted things from records; compare count and first/second availability at each cut. This is a reducer smoke check, not a fifth substantive capability. |
| [Standing, lines 74–143](../tests/reconnaissance/model.test.ts) | No bearing → documentation → implementation → test → contradiction. Compare both summary and corroboration, not just a boolean. |
| [Acceptance, lines 146–173](../tests/reconnaissance/model.test.ts) and [remediation cases](../tests/reconnaissance/remediation-2026-09-25.test.ts) | Add acceptance before/after contradiction; preserve all acceptors and ensure acceptance does not erase contradiction. |
| [Staleness, lines 201–224](../tests/reconnaissance/model.test.ts) | Introduce a new artifact revision; report reevaluation need while keeping earlier evidence and historical reading addressable. |
| [Scoped searches, lines 121–163](../tests/reconnaissance/reachability.test.ts) | Missing enumeration → weak name search → adequate scoped reference search → scope revision or newly found member. Preserve the difference between weak absence and inferred absence. |
| [Projection R1, lines 89–131](../tests/library/projection.test.ts) | Upstream forecast arrives, changes, expires; downstream consumes its exact instance. Attempted authority upgrade is refused. |
| [Normative B10](../tests/normative/blind-repairs.test.ts:263) and [closure N2/C1](../tests/normative/closure.test.ts:69) | Optional control: member evidence arrives, completeness strengthens or is contradicted, time coverage changes. Keep standing and coverage separate at every cut; preserve request-permutation properties. |

Tests that currently compare independently built worlds cannot simply be concatenated. Each input difference needs a justified append, correction or changed request. Deleting inconvenient evidence to achieve the next expected status is not an acceptable conversion.

## 4. Proposed computational model

**PROPOSED:** retain the accepted relationship:

```text
R(C, v, H, K, Q, A) = F(C,v)(M(H through K), Q, asAt=A)
```

`H` is the admitted semantic history. `K` identifies a prefix ending after an atomic transaction or supplied time advance. `M` reconstructs an archive plus the relationships needed to interpret that archive; it does not discard corrected records. `Q` identifies the question, subject and scope. `A` is the supplied semantic moment at which the question is evaluated. For ordinary current readings A defaults to the cut's logical time; retrospective requests can supply an earlier A. `C,v` identifies the behavioral capability, including its applicable configuration.

The incremental implementation may keep any private state `S`. Its obligation is:

```text
observe(incrementally maintained S at K, Q, A)
    ≡ R(C, v, H, K, Q, A)
```

Equality is defined per capability and per observable component. It is not equality of TypeScript objects, Java heap graphs or serialized bytes.

The first experiment uses a single declared history order and explicit cuts. This is a fixture convention for testing meaning, not a claim that distributed systems require a universal total order. A later partially ordered input contract would have to specify consistent cuts and which concurrent updates commute.

## 5. Snapshot oracle first—and its limits

For every selected capability, S0 must supply a static oracle answerable from semantic records without executing the trace's original actions. It specifies validity, input selection, computation, epistemic result, qualifications and dependencies. **The oracle is the reviewed rule, not whatever the first TS implementation returns.**

The reference runner may rebuild from scratch at every cut. An incremental runner may update after every admitted transaction, but its public obligation is only to answer at requested cuts. Neither can use records beyond the requested knowledge cut.

The principle has useful failure cases:

| Attack | Why a naïve snapshot is insufficient | Phase response |
| --- | --- | --- |
| Two histories have the same current fields but different earlier knowledge | A current-state projection erased history needed to judge an earlier decision | `M` retains the relevant archive and knowledge cut; historical views are functions of that richer snapshot. |
| A computation emits only on a threshold crossing or only once | The output depends on previous readings/emissions, not just the current world | This phase queries current readings. A future transition-output capability must include prior state or history in its own oracle. |
| A clock expires evidence without a business event | No business-record delta does not mean the evaluator's semantic inputs are unchanged | Supplied logical time is an explicit input, and expiry boundaries are tested. |
| A latest-state log has discarded an original record | Reconstruction cannot recover what was known before correction | Refuse a historical request as unavailable rather than fabricate the missing prefix. Full retained fixture history is required here. |
| A computation consumes its own conclusion through a stream cycle | Snapshot meaning may lack a unique fixed point or may be circularly supported | Selected compositions are acyclic. The experiment does not assume a unique meaning for arbitrary feedback. |
| A computation chooses, optimizes or calls an uncontrolled dependency | The stated input snapshot does not determine one answer | Record a complete deterministic rule and dependency version, or declare the case unsupported. No use of a hidden host clock or network lookup. |

The [expectation precedent](../corpus/precedents/expectation-satisfaction-stored-vs-derived.md) warns that stored clock state and derived satisfaction are not yet proved interchangeable. Snapshot-first does not mean erasing an authored state transition. If that transition is semantically significant, it is part of the records reconstructed by `M`.

## 6. Semantic histories, cuts and temporal vocabulary

All definitions in this section are **PROPOSED experiment conventions**, using existing concepts where identified.

| Term | Meaning for this phase |
| --- | --- |
| Semantic record/event | An immutable identified assertion, occurrence, evidence item, relation or other admitted input. A business occurrence uses existing occurrence/provenance roles. A batch admitting evidence plus its bearing is not thereby a new kind of world occurrence. |
| History | Initial semantic records followed by an ordered sequence of admitted transactions and supplied time advances. Original records remain addressable. Delivery attempts are recorded separately from admitted semantic changes. |
| Cut | `(history identity, last committed semantic-entry identity, logical time)`, with a stable fixture alias such as K3. A semantic entry is a transaction or time advance; cuts cannot split a transaction. The empty prefix is addressable. |
| Reconstructed snapshot | All records known through the cut, their correction/supersession relationships, dependency versions and the cut's logical time. It includes historical records, not merely the currently selected value. Capability rules select the appropriate records for `asAt`. |
| Capability/version | Named, immutable behavioral specification; experiment-local identifiers distinguish new guards from existing arithmetic. Implementation build identifiers do not change semantic version. |
| Question/request | Stable subject and question identity plus scope, parameters, `knownThrough` cut and `asAt` instant. Different scope or target time is a different request context. |
| Reading | Derived answer to that request with explicit inferential licence, qualifications and dependencies. It may be retained as a result; it is not admitted as an authoritative world fact. |
| Reading history | The readings/refusals at the declared evaluation checkpoints, indexed by request and cut. This phase does not prescribe all intermediate outputs a runtime might compute privately. |
| Correction | A new record explicitly retracting/replacing an earlier assertion as erroneous. It names its target, author, reason and replacement if any. The original assertion stays available for earlier knowledge cuts. |
| Supersession | A new version governs from an explicit effective instant; it need not declare the old version erroneous. This phase uses it for a revised turnaround estimate. Amendments that merely outrank another rule are not silently treated as supersession. |
| Duplicate | A repeated presentation of the same semantic identity and canonically equal semantic content. It adds no occurrence, evidence item or support. Delivery metadata is not semantic content. |
| Expiry | A capability rule makes a supporting item unusable for its present purpose at the end of a supplied validity interval. Expiry does not erase the record or establish its falsity. |
| Supplied time advance | A trace operation setting logical time monotonically; it can change readings even if it appends no business event. |
| Historical replay | Reconstruct a prior cut and ask with its original reading context: what was warranted then? |
| Retrospective recomputation | Use a later knowledge cut with an earlier `asAt`: what do later records now support about that earlier situation? |

Initial records declare their capture times, all no later than the initial logical time. An admitted transaction has a capture instant no earlier than the previous admitted transaction; equal instants are ordered by the declared transaction sequence. This one-clock fixture convention avoids inventing clock-skew semantics. Occurrence times may be earlier than capture. A new delivery never changes an already admitted record's capture time.

Effective time is separate from both. A correction recorded at 07:55 can say that the return actually occurred at 07:30. A new turnaround policy recorded at 07:58 can take effect at 07:58 without making the earlier estimate wrong. Neither is reconstructed by sorting the whole log by occurrence time.

No operation consults wall-clock “now.” `computedAt` or transport receipt timestamps may be retained operationally but cannot change an oracle's answer. The experiment uses exact UTC millisecond instants and bounded integer quantities. Capability specifications must define arithmetic, set/list semantics, identifiers and refusal precedence; host parser behavior is not the specification.

## 7. Representative capabilities and their snapshot oracles

The four identifiers below are **working experiment names**, not new library APIs. Their conformance profiles are separate.

### C1 — `experiment.rental-delay/1`: guarded derived forecast

**EXISTING basis:** [expected-delay/1](../examples/equipment-rental/model.ts:244) computes readiness from return plus turnaround, then a nonnegative rounded delay against the promise. Its result is FORECAST. The replacement decision in the existing example can switch equipment without supplying that equipment's readiness.

**PROPOSED oracle:** for one reservation before handover, select the assigned equipment, its supported return occurrence, the applicable turnaround estimate and promised start, all as known through K and relevant to A. An actual return/handover after A is not made earlier merely because a later knowledge cut contains it. All necessary inputs must be present, unambiguously selected and uncontradicted under the fixture's explicit admission/selection rules. The turnaround record must cover A in `[effectiveFrom, validUntil)`. A missing return, ambiguous competing correction, expired estimate or unsupported new assignment returns UNKNOWN with identified reasons; it never returns zero minutes by default. A recorded handover effective by A makes this prospective question NOT_APPLICABLE, with reason `HANDOVER_RECORDED`.

For usable inputs:

```text
ready = returnedAt + turnaroundMinutes * 60000
delayMinutes = max(0, floor((ready - promisedStart) / 60000 + 0.5))
authority = FORECAST
qualification = TURNAROUND_IS_ESTIMATE
```

This spells out the existing rounding for the bounded domain; S0 includes half-minute boundaries and overflow refusals. No inferred damage state, route optimizer or general equipment readiness claim is hidden in the formula. `delayMinutes=0` means no delay predicted under these inputs, not actual handover or guaranteed service. For the qualification-change probe, estimate records have an explicit `qualificationCodes` set: empty or containing `SMALL_SAMPLE_ESTIMATE` in version 1. The forecast preserves those codes beside `TURNAROUND_IS_ESTIMATE`; an unrecognized semantic qualification is not silently discarded.

The version is deliberately not `expected-delay/1`: validity intervals, correction selection, explicit missingness and handover applicability are new local contract rules. The original projector can calculate the usable-input branch unchanged.

### C2 — `experiment.recon-standing/1`: changing evidence

**EXISTING basis:** [standing](../src/reconnaissance/model.ts:1028), [remediated acceptance ordering](cross-pack-semantic-review-remediation-2026-09-25.md), and the standing fixtures.

**PROPOSED oracle:** reconstruct a valid working model from all admitted concept, proposition, evidence, bearing and acceptance records through K; apply the extracted existing standing rules to the named proposition. No new expiry or evidence-retraction policy is added to this capability. Return summary, supporting/contradicting identifiers, corroboration, confidence, accepted, settled and all acceptors under specified ordering. Staleness is a separately reported comparison against a supplied artifact revision, not a change to the standing rules.

The core trace is `UNSUPPORTED → ASSERTED → ASSERTED with changed corroboration → DEMONSTRATED → CONTRADICTED`. Acceptance after contradiction makes the proposition settled but does not remove contradiction or make `accepted` true. The first unsupported reading is a valid standing result; it must not be translated into “the proposition is false.”

The implementation counts distinct licensed evidence kinds for corroboration; it does not prove source independence. Two genuinely separate OBSERVATION records can both appear in the support list without increasing that diversity count. A documentation artifact and a separately situated executed-test artifact can increase it. The trace records ancestry qualifications when known rather than interpreting duplication as corroboration.

### C3 — `experiment.scoped-reference-search/1`: absence requires closure

**EXISTING basis:** [search/enumeration fixtures](../tests/reconnaissance/reachability.test.ts:121), [kinds-of-absence precedent](../corpus/precedents/kinds-of-absence.md), and normative completeness constraints. The local search oracle is narrower than either module as a whole.

**PROPOSED question:** what does the supplied reference search establish about callers of symbol S in artifact revision R? The scope is `(artifact identity, revision, symbol, reference-search predicate/version)`.

- `MATCH_FOUND`: at least one admissible matching reference is held for that scope. Completeness is not needed to establish that limited positive result.
- `NONE_IN_SCOPE`: no matching reference is held, and an uncontradicted completed-search/enumeration record covers exactly the requested revision and predicate using the admitted reference-search method. Carry the search's limited licence and scope; this is not “no caller exists anywhere.”
- `UNKNOWN`: neither is established. A search still in progress, a search at another revision, or a name-only search is insufficient for this capability's negative result. Preserve the narrower observations and reason.

Closure is a record with provenance and an explicit finite search scope, not silence or a runtime watermark. The fixture declares what makes its search evidence admissible; S0 must make that rule implementable without trusting an arbitrary `complete: true` flag. An adequate completed reference search supports an INFERRED scoped conclusion consistent with current reconnaissance licensing, not a newly observed universal fact.

### C4 — `experiment.portfolio-delay/1`: reading-to-reading composition

**PROPOSED oracle:** for a named, explicitly enumerated reservation population, consume C1 readings qualified for the requested cut and `asAt`. For the active reservations, return the maximum predicted delay only when population completeness is adequately supported and every needed C1 reading is usable. Preserve FORECAST, upstream qualifications and exact reading identities. `0` requires a complete active population and every member's predicted delay zero; an empty population may return a separately qualified empty-population result, never an unexplained SAFE.

If population completeness, an upstream reading or its currency is unresolved, return UNKNOWN with unresolved member/scope information. Known partial member results may be carried as such, never relabelled as the whole population. NOT_APPLICABLE upstream readings can be excluded only when their exact handover applicability rule establishes that they are outside the defined active population; unexplained non-results cannot.

This local capability derives a forecast over forecasts. It does not ingest the readings as reconnaissance Evidence: [model tests, lines 6–38](../tests/reconnaissance/model.test.ts) explicitly refuse inferred/derived artifacts as evidence. No such refusal is bypassed.

### Active evaluation obligations

| Capability | Reevaluation inputs; reconstructible semantic state | Cache permitted | Observable result; what counts as unchanged | Invalidation and unresolved result |
| --- | --- | --- | --- | --- |
| C1 | Assignment, return reports/corrections, promise, estimate/supersession, handover and time advances; retain versions and links | Selected versions, arithmetic, next expiry | Delay/outcome, FORECAST, qualifications and dependencies; unrelated photo may leave meaning unchanged | Changed relevant record, selected version, assignment or validity boundary. Missing/expired input yields UNKNOWN. |
| C2 | New bearing, evidence, acceptance or relevant artifact revision; retain full model prefix | Per-proposition support groups and acceptors | Standing components independently compared; extra same-kind support can change lineage without summary/confidence change | New contradictory bearing changes standing; changed artifact produces stale/review-needed information, not automatic falsity. |
| C3 | Matching reference, search progress/completion, closure contradiction, new requested artifact revision; retain the searched scope and its evidence | Scope index and admitted closure records | Finding, licence, exact scope and qualifications; another artifact's change is irrelevant | Future scope member or revision change can invalidate a current absence reading. Without renewed closure/match, UNKNOWN. |
| C4 | Upstream reading/version/currentness, member additions/removals, population closure and time context | Member-reading index and max computation | Forecast maximum or explicit non-result, member completeness, qualifications, transitive lineage | A stale/unknown member or incomplete population prevents a complete portfolio answer; a previous zero may not remain current silently. |

For all four, **every explicit evaluation request gets a reading or structured refusal**, even if its meaningful content is unchanged. Between requests no public emission is required. A cache may remain dirty internally, but it must be recomputed or explicitly unresolved before answering the next requested cut.

## 8. Temporal trace model

A trace consists of a declared initial world, atomic record transactions, supplied time advances and explicit evaluation requests. S0 assigns each expected observation a rule identifier and its repository or domain rationale. The author must be able to explain why changing/removing a record changes or does not change the expected answer.

### T1: rental return, correction, supersession and expiry

**PROPOSED.** All times below are UTC on 2026-03-02. Initial knowledge at 07:40 contains reservation RES-1 assigned to MIXER-A, promised start 08:00, and estimate EST-1: 60 minutes, effective before 07:40, valid until 08:05. No return is known. At ordinary cuts `asAt` equals the logical time in the table. The forecast question concerns the recorded assignment, not all hypothetical alternatives.

| Cut / logical time | Occurrence and capture | Effective interpretation | Required C1 observation |
| --- | --- | --- | --- |
| K0 / 07:40 | Initial records captured by 07:40 | EST-1 active; no return record | UNKNOWN / `MISSING_RETURN`; must not establish zero delay |
| K1 / 07:46 | Return RET-1 says occurred 07:45; captured 07:46 | Report applies to the returned mixer | 45 minutes, FORECAST, `TURNAROUND_IS_ESTIMATE` |
| K2 / 07:50 | Photo taken/captured 07:50 | Does not change the selected arithmetic inputs | Still 45; same substantive answer and input lineage, different requested cut |
| K3 / 07:55 | Clerk's correction act occurs/captured 07:55; replacement report RET-2 says return occurred 07:30 | Explicitly corrects RET-1's occurrence assertion; original retained | 30 minutes, FORECAST; lineage changes RET-1 → correction + RET-2 |
| K4 / 07:58 | EST-2 recorded 07:58 | Explicitly supersedes EST-1 from 07:58; 30 minutes, valid until 08:05; does not call EST-1 erroneous | 0 minutes, FORECAST; no assertion of actual readiness |
| K5 / 08:05 | Time advance only | `[effectiveFrom, validUntil)` excludes 08:05 | UNKNOWN / `EXPIRED_TURNAROUND`; must not keep zero current |
| K6 / 08:06 | EST-3 recorded 08:06 | Supersedes from 08:06; 40 minutes through 08:30 | 10 minutes, FORECAST; unknown becomes a qualified value |
| K7 / 08:10 | Handover occurs/captured 08:10 | The prospective pre-handover question ceases to apply | NOT_APPLICABLE / `HANDOVER_RECORDED`; not SAFE or zero |

Forks of this trace are mandatory: an exact RET-1 retry; identity reuse with altered time; conflicting corrections; replacement assignment to MIXER-B without return evidence; and a contested input. The replacement fork must remain UNKNOWN regardless of the old mixer's delay and regardless of an absence of reports against B. A qualification fork after K4 supersedes EST-2 at 08:00 with an otherwise equal 30-minute estimate carrying `SMALL_SAMPLE_ESTIMATE`, still expiring at 08:05: the value remains zero while its basis and qualification change. C4 must preserve that difference even if its maximum remains 20. Correction/handover conventions are local domain records proposed for the trace, not existing rental APIs.

### T2: evidence changes standing, not the old history

**PROPOSED trace of EXISTING rules.** Fix proposition P-IMMUTABLE and its concepts at B0. Capture each transaction at the indicated logical time; the underlying evidence's observed occurrence may precede capture as specified. Evidence revisions are separate from capture time; no effectiveness period is invented for a bearing.

| Cut / logical time | Atomic addition | Expected existing standing behavior |
| --- | --- | --- |
| B0 / 09:00 | Proposition, no bearings | UNSUPPORTED; world assertion remains unestablished |
| B1 / 09:01 | Documentation evidence + SUPPORTS bearing, captured 09:01 | ASSERTED, medium confidence, corroboration 1 |
| B2 / 09:02 | Implementation evidence + SUPPORTS bearing, captured 09:02 | ASSERTED, high confidence, corroboration 2: summary unchanged, standing details changed |
| B3 / 09:03 | Separately situated test evidence + SUPPORTS bearing, run/captured 09:03 | DEMONSTRATED, high confidence, corroboration 3 |
| B4 / 09:06 | Contradicting observation occurred 09:02, captured 09:06 | CONTRADICTED, low confidence, not accepted; B3 remains reproducible |
| B5 / 09:07 | Acceptance with CONFIRMED provenance at 09:07 | Still CONTRADICTED and not accepted; settled true and acceptor reported |
| B6 / 09:08 | Supplied new artifact revision touching the original evidence | Staleness identifies reevaluation need; does not itself change CONTRADICTED to false, unsupported or resolved |

Run an additional pair of independent observation records and a duplicate-delivery fork. Both real records remain identifiable; the duplicate adds no support; corroboration remains governed by the existing kind-diversity rule. Comparing independent provenance is not replaced by counting producers or messages.

### T3: absence, revision and a future member

**PROPOSED**, using the search vocabulary. All cuts are on 2026-03-02; logical time equals capture for new records. Search completion occurred at its capture time. A code revision's effective availability is recorded explicitly, not inferred from delivery order.

| Cut / time | Input | C3 observation |
| --- | --- | --- |
| A0 / 10:00 | Question about callers of S at revision r1; no completed search | UNKNOWN |
| A1 / 10:01 | Empty name-based search over a naming convention | UNKNOWN for this capability's negative conclusion; retain weak observation/qualification |
| A2 / 10:02 | Completed reference search, exact r1 scope and enumeration, no matches | NONE_IN_SCOPE, INFERRED, bound to that scope and closure |
| A3 / 10:03 | Current artifact changes to r2 at 10:03; caller query now requests r2 | UNKNOWN until r2 is searched; the old r1-scoped result stays historically readable |
| A4 / 10:04 | Admissible matching caller for r2, observed/captured 10:04 | MATCH_FOUND; enumeration need not be complete for this limited positive |

A separate branch from A2 introduces a caller at 10:05 whose occurrence/availability was 09:59 and whose artifact identity is still r1. The later evidence challenges the earlier closure: the current r1 reading is MATCH_FOUND with a closure-discrepancy qualification; the old fact that a search returned no matches remains true as a record of the search. The earlier inferred absence is not silently rewritten into the new conclusion. This is the concrete invalidation that cannot be found by traversing only A2's positive record ids.

### T4: composition under changing upstream readings

Use a complete population `{RES-1, RES-2}` known through each requested composition cut. C1 readings are supplied as data, with exact input bases; no evaluator calls another. RES-2 initially has a usable 20-minute forecast at the matching `asAt`. Join contexts must match, or be explicitly revalidated under the rules in section 12.

- At K1 the maximum is 45 minutes, FORECAST, naming both upstream readings and their estimate qualifications.
- At K3 the maximum is 30; RET-2 and its correction remain reachable through RES-1's upstream basis.
- At K4 the maximum is 20; the result must not become DERIVED_FACT merely because `max` is deterministic.
- At K5 RES-1 expires. The portfolio is UNKNOWN, not 20 and not zero. It may report the other member's partial forecast separately.
- Remove the completeness support while keeping two individually usable readings: the full-population result becomes UNKNOWN. Add an unlisted reservation: the old complete answer is invalid for the enlarged current scope even though the new member was absent from its old positive dependencies.
- Delay delivery of RES-1's revised reading while delivering the cut advancement and invalidating input: the old upstream reading is stale/unvalidated for the requested cut, so C4 remains UNKNOWN until an eligible replacement arrives.

All downstream evaluation requests name their cut, `asAt` and expected population revision. Physical arrival timing may differ between implementations; the contract specifies which upstream instances have been admitted at the requested cut. C4 never infers that an upstream unknown became safe because no new message arrived.

### Temporal assertions

`MUST ESTABLISH`, `MUST NOT ESTABLISH` and `MUST REMAIN UNKNOWN` remain useful, provided every assertion names the proposition/question and the cut. They supplement an exact expected result; they are not a replacement for a result algebra. UNKNOWN is not a wildcard matching refusal, timeout or NOT_APPLICABLE.

Add explicit comparisons between readings: `sameValue`, `changedStanding`, `changedQualifications`, `changedBasis`, `becameUnresolved`, `becameResolved`, `priorBasisInvalidForCurrentCut`, `questionNoLongerApplicable`. These are test predicates over named outputs, not new Semantic Core states. “Nothing changed” must identify the comparison projection: advancing the cut changes context even when the answer body and basis are unchanged.

## 9. Dependencies and invalidation

**PROPOSED minimum:** a capability specifies three dependency forms and supplies their instances with each result. Names here describe an experiment contract; no general graph implementation is proposed.

| Dependency | Minimum identifying information | Concrete example |
| --- | --- | --- |
| Positive | Immutable record/reading identity and revision or immutable content reference; role in the computation | C1 used RET-2 and EST-2. C4 used the exact RES-1 reading, not merely `rental-delay/1`. |
| Scoped/closure | Scope identity, predicate/version, boundary or manifest, knowledge cut and closure evidence if used | C3's absence rests on the r1 caller set and the completed search. C2's uncontested reading rests on the set of bearings about P through K, not a belief that future contradiction is impossible. |
| Versioned external | Exact semantic rule/configuration identity and version or pinned value | C1's estimate interpretation/arithmetic version; C3's reference-search predicate. A calendar is unnecessary in these traces, but would require the same treatment if used. |

Validity intervals/time guards are recorded alongside these dependencies. C1 can become unresolved at 08:05 even when no record revision changes. The `asAt` input and EST-2's expiry are enough to compute that invalidation; no hidden timer is needed to define it.

A dependency on a scoped collection is not necessarily a claim that the collection is complete in the world. Distinguish “these are the recorded bearings through K” from “this search establishes that the named source scope was exhaustively examined.” The former is a local record closure; the latter needs its stated evidence and licence.

For the first incremental implementation it is acceptable to invalidate conservatively: reevaluate C2 on every bearing change about P; C3 on every change in the queried artifact/scope; C4 on any relevant member or population change. Precision is a later optimization. Missing a relevant new member is a semantic defect; recomputing unnecessarily is initially only a cost.

The invalidation test compares a reading's basis with a later cut. It does not mutate the old reading's historical truth. Store/report that comparison separately. A previously warranted forecast may remain a valid historical result while being unusable for today's request.

## 10. Historical replay versus retrospective recomputation

T1 supplies the decisive pair:

```text
historical:    knownThrough K2, asAt 07:50 -> 45 minutes, using RET-1
retrospective: knownThrough K3, asAt 07:50 -> 30 minutes, using correction + RET-2
```

The correction act occurred at 07:55; its replacement assertion says the return occurred at 07:30. Those are different occurrences. K2 cannot contain the correction merely because the corrected return time precedes K2. Sorting by the return's occurrence time would introduce future knowledge into the earlier reading.

Supersession has a different effect: after K4, a retrospective request `asAt 07:50` still selects EST-1 because EST-2 became effective only at 07:58. A correction to the old estimate would need a different explicit relation and rationale.

Both questions require the original records, revisions/relations, capture boundary, semantic rule version, request subject/scope, target `asAt`, and any pinned dependency inputs to remain addressable. An archived result alone is insufficient to recompute it. The first experiment retains all these inputs; portable checkpoints are unnecessary.

The [decision precedent](../corpus/precedents/decision-judged-at-the-time.md:30) says a decision records “what they could see (a snapshot of event, observation and concern identifiers at the moment).” Preserve that visibility set or its reconstructible cut. Later evidence can support a different assessment of the situation without becoming evidence that the decision-maker already had it. No decision-quality oracle is added in this phase.

## 11. Duplicate, correction and supersession semantics

**PROPOSED boundary rule:** separate delivery normalization from semantic history admission. A transaction may atomically add a record and its references/bearings. Validation failure admits none of that transaction. The failed attempt gets a structured refusal identifying its operation; it does not create a valid new cut. The harness stops that branch unless the fixture explicitly requests evaluation of the last committed cut. It may not present that old cut as successful evaluation through the failed update.

| Case | Required behavior |
| --- | --- |
| Exact transport duplicate | Acknowledged as duplicate/no-op before semantic admission; no new occurrence or corroboration. A later explicit time advance is still a separate input. |
| Same semantic identity, same semantic content, different delivery wrapper | Same no-op. Content equivalence excludes transport metadata and preserves every semantic field, including capture/provenance. |
| Same identity, different semantic content | Refuse `IDENTITY_REUSE`; do not overwrite or infer a correction. |
| Different ids for the same evidence artifact/revision | Preserve the existing reconnaissance refusal; renaming a duplicate does not create corroboration. |
| Explicit correction | New identity plus target/replacement relation, correction author and reason. In the bounded rental fixture the same recorded source corrects its report; a rival account remains a rival, not an implicit correction. |
| Explicit supersession | New identity plus target and effective instant; preserve the old version for earlier `asAt`. Supersession does not retroactively declare error. |
| Two genuinely separate corroborating artifacts | Both remain; the capability's evidence rules determine their effect. Message count, producer count and kind diversity are different observations. |

The existing [world runner](../src/scenario/world.ts:132) refuses recording an event twice. This design does not change that rule: the experiment's delivery boundary removes exact redeliveries before asking the semantic model to admit them.

Corrections name an existing target; cycles, self-corrections and unresolved target references are refused in the bounded fixture. Competing valid corrections/versions without an explicit selection rule leave C1 UNKNOWN with `AMBIGUOUS_INPUT`; arrival order is not authority. The [correction precedent's limitations](../corpus/precedents/corrections-never-overwrite.md:54) explicitly show that “only the author corrects” is not universal. This phase's same-source convention is a stated domain assumption, not a general conferred-authority policy.

## 12. Reading-to-reading composition and minimum envelope

The experiment's envelope is **an interchangeable contract wrapper around heterogeneous readings**, not a requirement that standing, inquiry and normative evaluation share one result type.

| Part | Minimum for this experiment |
| --- | --- |
| Address | Stable reading-instance reference within a history/request; compare its identifying tuple rather than require cross-language generated UUID equality |
| Capability | Semantic capability/version and configuration identities; producer/build metadata is separate |
| Request | Question, subject and scope; `knownThrough` and `asAt` |
| Outcome | Capability-specific result, explicit unresolved/not-applicable result, or structured refusal; preserve existing standing categories |
| Licence | Authority/modality or standing as that capability defines it; C1/C4 carry FORECAST |
| Qualifications | Stable codes with arguments, plus optional explanatory prose; unresolved subjects/inputs must be addressable |
| Basis | Positive record/reading references, scoped dependencies, rule/config versions and temporal validity guards |

A C4 input means **“C1/version 1 read a 30-minute delay for RES-1 at this context, under these estimate assumptions”**. It never becomes a new fact that RES-1 was or will be 30 minutes late. The transport record establishes that a result was supplied; the result's computational licence comes from the specified rule and admitted basis.

The smallest currency rule is strict: supply a C1 reading evaluated for the same upstream source cut and `asAt` requested by C4, with dependency records available for checking. S3 can run A and B separately by serializing A's outputs and then feeding those records to B. Producer identity and language are irrelevant to the input schema and calculation, although verification that an input conforms remains necessary.

Do not confuse the **base-world cut K** with the **consumer's admission cut P**. C1 reads base history through K. C4's own input history through P contains supplied C1 readings and population evidence; its request names the base cut K those readings must cover. P can occur after K, because computation and delivery take place after the inputs exist. T4's “at K1” means the portfolio request for base K1, observed at a consumer cut where its listed inputs have been admitted. A lag test supplies a consumer cut lacking one required current reading. The two history-qualified references prevent a circular requirement that a producer already have read its own output. They do not prescribe distributed global ordering or runtime offsets.

**Optional optimization, not needed for initial conformance:** reuse an earlier upstream reading at a later cut only with deterministic validation that none of its positive/scoped/version/time dependencies changed. A wall-clock age, an unchanged result label or a bare `current: true` supplied by the producer is insufficient. If the consumer lacks the information needed to validate currency, it must say so.

Freshness is not an intrinsic permanent property of a result. The stable reading identifies its original context; currency is a relation to a requested later context. At a downstream cut, an old reading must not stand in for an unseen newer one simply because it is the last message received.

S3 attacks must include:

1. A FORECAST delay relabelled as DERIVED_FACT: refuse the laundering or fail the conformance check.
2. A missing/UNKNOWN upstream result: portfolio UNKNOWN, never zero or SAFE.
3. Dropped `TURNAROUND_IS_ESTIMATE`: qualification mismatch.
4. Two C1 results with the same version but different subjects/bases: their identities and transitive dependencies cannot merge.
5. New input invalidating an upstream basis before the replacement reading arrives: no complete current portfolio result.
6. A partial reservation population whose listed members all predict zero: no complete zero-delay conclusion.
7. Duplicate upstream delivery: no second member and no additional corroboration.

Also present an unsupported upstream semantic version with the same numeric payload. C4 must report unsupported capability at its input boundary rather than assume that a shared name or number proves compatibility. A version-2 behavior need not be invented merely to test this refusal.

A complete output must supply the required structured parts. A refusal of malformed upstream input is distinct from a legitimate UNKNOWN in a well-formed upstream reading. A consumer accepting malformed data as a weak fact fails the experiment.

## 13. Selected observability profile

**Choose B: equivalent answers at externally supplied semantic cuts.**

Every `evaluate` operation names a cut, question and `asAt`; it yields one complete reading or refusal. The harness compares corresponding observations. Java/.NET may update on every record while TS rebuilds only on demand. Internal intermediate readings, buffering and recomputation count are not normative outputs.

The comparison is structured:

- Exact capability/version, subject, scope and semantic request context.
- Exact capability result and structured non-result/refusal category.
- Exact standing/authority and required qualifications, with documented collection ordering.
- Equal dependency identities/scopes/versions after specified normalization.
- Explanatory prose can differ where structured terms establish the same explanation; prose cannot omit or override a qualification.
- For “no meaningful change,” compare a named projection of these fields. Context identity or lineage can change while value does not. A byte digest is not that comparison.

For initial fixtures use case-sensitive ASCII ids, unique set members sorted lexically for comparison, explicit sequence order where meaningful, canonical UTC millisecond timestamps and bounded integer arithmetic. This is a bounded input profile, not a restriction on Semantic Core's Unicode identifiers. S0 names every set/list and every optional field; JSON object order is irrelevant. Shared semantic hashes are not required to compare the first implementations.

An evaluator cannot pass by remaining silent. Unsupported capability, invalid history and failed execution must be reported distinctly by the harness. Refusal codes are exact at the selected boundary; localized error wording is not. S0 either ensures one defect per negative fixture or defines priority for overlapping refusals.

**FUTURE:** complete reading-history equivalence becomes justified if consumers depend on every crossing, first establishment, intermediate alert or exactly-once semantic transition. Such a capability must define observation triggers, transaction boundaries, previous-output state and retractions. The current experiment deliberately tests requested answers before making that stronger promise.

## 14. Cross-language conformance experiment

Create a language-neutral handoff packet containing semantic value definitions, capability rules, reconstruction/correction rules, trace fixtures and comparison rules. The packet includes independently reviewed expected observations and why each is warranted. Existing source anchors support extraction by the specification author; the implementer receiving the packet does not inspect the other implementation or the TS implementation from which rules were extracted.

Implementation A is a TS snapshot/replay runner. Implementation B is a Java or .NET incremental runner chosen before work starts. Both operate on the same admitted trace semantics. They may use different data structures, libraries and algorithms. A complete run compares every requested observation in each capability's declared conformance coverage; unsupported cases are reported, not counted as passes.

First classify disagreements:

| Class | Resolution discipline |
| --- | --- |
| Implementation defect | Show the violated written rule and smallest trace; fix that implementation and retain the case. |
| Specification ambiguity | Identify both reasonable readings; revise the common contract and re-run both. Do not copy the first implementation's branch. |
| Fixture/oracle defect | Correct the expected observation with a recorded rationale; review affected cases and implementations. |
| Unsupported capability | Mark the gap in the conformance matrix; narrow the declared claim or implement it. |

The current TS result is useful evidence, not automatically the oracle. Mutations establish sensitivity to the written oracle; they do not establish that oracle's semantic correctness. Two matching implementations can share the same erroneous rule. Independent source/rationale review remains necessary for the contract.

For replay, compare A's reconstruction of every prefix with B's accumulated state. Then restart B from an empty process and replay the same full history. Compare append-only processing with varied delivery chunking that preserves atomic transactions and evaluation cuts. Permute only updates declared commutative within an unobserved interval; do not expect permutation invariance when it changes what was known at an observed cut.

## 15. Proposed JSON trace fixture shape

**PROPOSED illustrative shape, not an implemented schema or a complete handoff packet.** Domain record bodies have capability-defined semantics. S0 completes their constraints, precise expected observations and error cases before either implementation starts. The format separates delivery, admitted changes, time and evaluation; no executable callback is embedded.

```json
{
  "traceFormat": "semantic-trace/1",
  "history": "rental-correction-01",
  "capabilities": ["experiment.rental-delay/1"],
  "initial": {
    "logicalTime": "2026-03-02T07:40:00.000Z",
    "records": [
      {
        "id": "RES-1",
        "kind": "reservation",
        "equipment": "MIXER-A",
        "promisedStart": "2026-03-02T08:00:00.000Z",
        "capturedAt": "2026-03-02T07:40:00.000Z"
      },
      {
        "id": "EST-1",
        "kind": "turnaroundEstimate",
        "minutes": 60,
        "qualificationCodes": [],
        "equipment": "MIXER-A",
        "source": "rental/Person/planner",
        "capturedAt": "2026-03-02T07:40:00.000Z",
        "effectiveFrom": "2026-03-02T07:40:00.000Z",
        "validUntil": "2026-03-02T08:05:00.000Z"
      }
    ]
  },
  "steps": [
    {
      "op": "evaluate",
      "observation": "R0",
      "cut": "K0",
      "through": "INITIAL",
      "request": {
        "capability": "experiment.rental-delay/1",
        "question": "delay-before-handover",
        "subject": "RES-1",
        "asAt": "2026-03-02T07:40:00.000Z"
      },
      "expect": {
        "outcome": "UNKNOWN",
        "reasons": [{"code": "MISSING_RETURN", "subject": "MIXER-A"}],
        "mustNotEstablish": ["RES-1.delayMinutes=0"],
        "mustRemainUnknown": ["RES-1.predictedDelay"]
      }
    },
    {
      "op": "transaction",
      "id": "TX-1",
      "capturedAt": "2026-03-02T07:46:00.000Z",
      "changes": [{
        "op": "add",
        "record": {
          "id": "RET-1",
          "kind": "returnReport",
          "equipment": "MIXER-A",
          "source": "rental/Person/clerk",
          "occurredAt": "2026-03-02T07:45:00.000Z",
          "capturedAt": "2026-03-02T07:46:00.000Z"
        }
      }]
    },
    {
      "op": "evaluate",
      "observation": "R1",
      "cut": "K1",
      "through": "TX-1",
      "request": {
        "capability": "experiment.rental-delay/1",
        "question": "delay-before-handover",
        "subject": "RES-1",
        "asAt": "2026-03-02T07:46:00.000Z"
      },
      "expect": {
        "outcome": "READING",
        "value": {"delayMinutes": 45},
        "authority": "FORECAST",
        "qualifications": [{"code": "TURNAROUND_IS_ESTIMATE", "record": "EST-1"}],
        "positiveDependencies": ["RES-1", "RET-1", "EST-1"],
        "mustEstablish": ["RES-1.predictedDelayMinutes=45"],
        "mustNotEstablish": ["RES-1.actualHandoverDelayMinutes=45"]
      }
    },
    {
      "op": "transaction",
      "id": "TX-2",
      "capturedAt": "2026-03-02T07:55:00.000Z",
      "changes": [{
        "op": "correct",
        "id": "COR-1",
        "target": "RET-1",
        "author": "rental/Person/clerk",
        "occurredAt": "2026-03-02T07:55:00.000Z",
        "reason": "Original return time was entered incorrectly.",
        "replacement": {
          "id": "RET-2",
          "kind": "returnReport",
          "equipment": "MIXER-A",
          "source": "rental/Person/clerk",
          "occurredAt": "2026-03-02T07:30:00.000Z",
          "capturedAt": "2026-03-02T07:55:00.000Z"
        }
      }]
    },
    {
      "op": "transaction",
      "id": "TX-3",
      "capturedAt": "2026-03-02T07:58:00.000Z",
      "changes": [{
        "op": "supersede",
        "id": "SUP-1",
        "target": "EST-1",
        "author": "rental/Person/planner",
        "effectiveFrom": "2026-03-02T07:58:00.000Z",
        "replacement": {
          "id": "EST-2",
          "kind": "turnaroundEstimate",
          "equipment": "MIXER-A",
          "minutes": 30,
          "qualificationCodes": [],
          "source": "rental/Person/planner",
          "capturedAt": "2026-03-02T07:58:00.000Z",
          "effectiveFrom": "2026-03-02T07:58:00.000Z",
          "validUntil": "2026-03-02T08:05:00.000Z"
        }
      }]
    },
    {
      "op": "advanceTime",
      "id": "TIME-1",
      "to": "2026-03-02T08:05:00.000Z"
    },
    {
      "op": "evaluate",
      "observation": "R-EXPIRED",
      "cut": "K-EXPIRED",
      "through": "TIME-1",
      "request": {
        "capability": "experiment.rental-delay/1",
        "question": "delay-before-handover",
        "subject": "RES-1",
        "asAt": "2026-03-02T08:05:00.000Z"
      },
      "expect": {
        "outcome": "UNKNOWN",
        "reasons": [{"code": "EXPIRED_TURNAROUND", "record": "EST-2"}],
        "mustRemainUnknown": ["RES-1.predictedDelay"]
      }
    }
  ]
}
```

In this shape a transaction advances logical time to its capture time; `advanceTime` is an identified control entry and can anchor a cut. A transaction's atomic correction/supersession relation inherits its capture time; semantic payloads retain their distinct occurrence/effective times. The long trace table has additional evaluation cuts; the abbreviated JSON demonstrates the operation vocabulary, not every acceptance case.

Add a `deliverAgain` operation referencing an already admitted transaction/record for duplicate tests; it changes no semantic prefix. Negative-operation fixtures carry `expectRefusal: {code, operation}` and name the unchanged last committed cut. Retrospective `evaluate` requests use `through: TX-2` with an earlier `asAt`; historical queries use the earlier prefix itself. Assertions are named propositions/predicates defined by the capability, not expressions evaluated as arbitrary host code.

The complete S0 packet must specify whether each `expect` field means exact equality or membership. Core output fields and structured qualifications/reasons use exact normalized equality; `must*` clauses are supplementary semantic predicates. Missing expected values cannot silently stand for any result. A second implementation should never have to inspect a TS `checkExpected` helper to learn this distinction.

## 16. Known limitations affecting the experiment

| Existing limitation | Effect on this phase | Disposition |
| --- | --- | --- |
| Projection `restsOn` contains calculation versions, not reading instances ([projection, 64–70, 147–158](../src/library/projection.ts)) | Cannot distinguish two upstream results from the same calculation version | Carry exact reading references and bases in the local experiment envelope. Does not block C4; no library repair authorized here. |
| Projection dependencies are caller-declared; omission defeats R1 | A conforming calculation can appear better grounded than it is | Test mandatory input/basis correspondence in these bounded capabilities; review all declared input access. Do not claim generic complete dependency capture for arbitrary code. |
| Positive dependencies miss future matching members | Cached absence/currentness may survive a relevant new record | Add local scoped dependencies and conservative invalidation rules to C2–C4. An experiment contract issue, not a general graph design. |
| Normative conditions name TARGET propositions, not another evaluation's temporal reading ([condition input](../src/normative/normative.ts:162); [Stage 3 gap](normative-sources-stage-3-checkpoint-2026-09-25.md:63)) | Cannot route the composed result into that frozen condition surface honestly | C4 consumes typed derived readings directly in domain machinery. The normative gap stays a later question; do not manufacture a TARGET fact to bypass it. |
| Scenario state is mutated by `Step.act`; events alone need not contain every state input | Existing log cannot automatically be declared replay-complete | S0 inventory identifies every read field; admit initial constants such as turnaround as records; author explicit record reducers only for selected examples. |
| `View` may return `undefined`, and presentation classifies gaps over a whole run | Silence is insufficient for a continuous consumer; future-aware label classification is not a prefix oracle | Define explicit capability outcomes at requested cuts. Do not use later scenario moments to classify current knowledge. |
| Standing's corroboration counts kinds, not proven ancestry | Duplicate/correlated sources can be misunderstood as stronger support | Preserve the actual rule; trace both identity and kind diversity, with ancestry qualifications. Do not claim a general independence evaluator. |
| Canonical/digest code has language-specific operational details | Matching TS bytes is not yet a portable semantic contract | First compare structured values; separately record any digest mismatch. Shared digest conformance requires S0 extraction if claimed, and is not required here. |
| Precise instants, one-clock assumptions and retained source availability | Arbitrary skew, approximate occurrence and purged sources cannot be replayed faithfully by these fixtures | State the bounded temporal/retention profile; report unavailable historical inputs. No false completeness claim. |

The [time precedent's limitations](../corpus/precedents/record-time-vs-occurrence-time.md:73) explicitly warn that only fixtures written for replay rebuild full state and that retention can conflict with reproducibility. This phase earns replay only for the fields, histories and queries in its capability contracts.

## 17. Measurements worth collecting

Collect measurements after oracle and trace agreement, separating implementation cost from semantic coverage:

- Snapshot reconstruction and evaluation time per cut; distributions and history sizes, not just a best run.
- Incremental admission/update cost and observation cost, measured separately.
- Semantic records retained, runtime memory and index/cache size.
- Total admitted changes, redeliveries, irrelevant changes and conservative invalidations.
- Number of value changes, standing changes, qualification changes, basis-only changes and transitions to/from UNKNOWN.
- Full replay cost; cost of repeated historical and retrospective queries.
- Deterministic **resolution** rate: valid in-scope requests with a warranted substantive answer divided by valid in-scope requests. Report UNKNOWN, contested, not-applicable, refused and execution-failed counts separately. UNKNOWN can be a correct deterministic result; it is not resolved merely because execution succeeded.
- Cases needing additional evidence, a richer declared rule, human authority or a different consumer. Do not assume unresolved means an LLM can settle it.

Use the same histories, cuts and output checks for cost comparisons. A fast implementation that silently skips unresolved cases has no demonstrated advantage. No performance threshold gates the first semantic result: a slow correct incremental implementation is acceptable.

The experiment needs no LLM. A human or agent can author its contract and cases. **FUTURE:** Situation Room could keep a conforming computation active and interpret structured changes as attention inputs. Its usefulness, activation, retirement and wakeup policy are not required to demonstrate this phase's readings.

## 18. Concrete implementation phases

All future experimental artifacts should live in an experiment workspace outside the canonical corpus, following the research-data precedent under `docs/experiments/`; exact code workspace layout can be selected at implementation time. This design does not create those artifacts.

| Phase | Positive deliverable | Independently testable exit condition |
| --- | --- | --- |
| **S0 — extract oracles and trace vocabulary** | Four capability sheets, semantic value/operation definitions, exact equality and refusal rules, trace tables translated to fixtures, mapping of each expected observation to a rule/rationale; input inventory of the existing rental/standing examples | A competent implementer can calculate every fixture observation without reading implementation source. Review catches missing constants, expiry/correction selection, scoped closure and failure atomicity. Ambiguous oracle cases are resolved or explicitly unsupported before coding. |
| **S1 — TypeScript snapshot/replay** | Pure reconstruction from initial records and admitted history; snapshot C1–C3 oracles; historical/retrospective queries; duplicate normalization; explicit non-results; smoke count trace | Every expected prefix is independently reconstructible. T1–T3 pass, including late knowledge and expiry. Re-running from empty state produces the same structured observations. Existing code may be called behind adapters, but hidden state or missing input must be exposed. |
| **S2 — independent incremental implementation** | Java or .NET implementation from the S0 packet only. Start with C1; then add C2 and C3 for the full selected-capability claim | C1 first gives a useful standalone milestone. S2 completes when all T1–T3 cuts match their reviewed oracles and snapshot counterparts, with private state/algorithms free to differ. No reading of TS implementation. |
| **S3 — reading-to-reading composition** | C4 in both implementations; serialized upstream fixture readings and exact envelope/basis validation; T4 and its adversarial branches | All seven section-12 composition attacks behave as specified. A Java/.NET upstream can feed a TS downstream, and vice versa, using data only. No producer identity or same-process access determines the result. |
| **S4 — differential/adversarial closure** | Replay/permutation/chunking/identity/time-boundary matrix, targeted mutations, mismatch ledger, conformance coverage report and preliminary costs | Every selected trace/cut agrees after disagreements are classified. Mutations violating listed invariants are detected; unresolved oracle defects or unsupported branches remain explicitly outside any successful claim. Final record distinguishes actual conformance from design intent. |

An optional TS-only normative B10/N2 control trace can accompany S1/S4 to test that the trace harness does not collapse standing and coverage. It is not evidence that the entire normative capability was independently ported. Inquiry grounding is similarly a well-founded later candidate once the smaller handoff is demonstrated.

**Smallest implementation slice to authorize next:** S0 and the C1 portion of S1, using initial reservation/estimate records, one return, one unrelated event, one late correction, one explicit supersession and one supplied expiry time. Include the replacement-without-evidence fork. It is small, observable and falsifiable without a broker. It does not yet claim cross-language success; C1's independent S2 milestone earns that next.

## 19. Acceptance criteria

The complete phase succeeds only when:

1. Every streamed capability has a written snapshot oracle, explicit admitted inputs and a result-equivalence rule.
2. Semantic cuts, atomicity, capture versus occurrence, effective selection and supplied time are unambiguous.
3. Records reconstruct the state the oracle needs; the runner does not rely on unrecorded step effects or defaults that another implementation cannot discover.
4. Every requested observation returns a reading or structured refusal. Silence cannot establish falsehood, zero delay, safety or non-applicability.
5. Historical K2 and retrospective K3/earlier-`asAt` differ exactly as T1 specifies, while old readings remain addressable.
6. Duplicates add no semantic occurrence/corroboration; changed content under reused identity is refused atomically; genuinely separate evidence remains separate.
7. Correction and supersession yield reproducible, distinct historical selections. Missing or competing inputs stay unresolved rather than following delivery order.
8. Supplied time alone can expire a usable assumption; the exact validity endpoint is tested.
9. Scoped negative conclusions require the specified closure, and new matching records invalidate the current conclusion without appearing in its old positive-dependency list.
10. Independent snapshot and incremental implementations agree at all declared cuts for C1–C4. One-sided or unsupported coverage is reported and cannot satisfy this criterion.
11. Downstream readings preserve forecast modality, unknowns, qualifications, exact upstream identity and population limits; stale input cannot remain silently current.
12. No-semantic-change, changed value, changed standing, changed qualification, changed basis, unresolved transitions, staleness and non-applicability can be distinguished by structured comparisons.
13. Disagreements have a classification and evidence-based resolution. Copying TS behavior is not an acceptable substitute for deciding the contract.
14. Replay from a fresh process and permitted delivery/chunk permutations preserve the promised observations. Arbitrary history reordering is never assumed harmless.
15. Conformance depends on semantic records and capabilities, not a broker's offsets, host clock, language collection order or deployment topology.

Mutation success remains evidence that the harness notices violations of its oracle, not proof that the oracle is right. No primitive promotion or universal evaluator interface follows from these acceptance results.

## 20. Open questions exposed by the design

These are **research questions in this record**, not additions to `corpus/open-questions.md` and not blockers where the experiment has selected a bounded convention.

| Question | Present convention / evidence needed to revisit it |
| --- | --- |
| How much of a scenario's state is actually recoverable from its events? | Inventory every selected view input in S0; record constants and omitted acts. A mismatch between mutated state and replayed state is a finding, not permission to serialize the live object as the oracle. |
| Which historical selection rules are shared across corrections, evidence revisions and superseding policies? | Keep their explicit local relations separate. T1 tests correction versus forward supersession; it does not solve amendments that merely outrank prior rules. |
| Can a source-qualified closure be made portable without pretending the source is complete in the world? | C3 uses an exact search scope, method and closure evidence. Add an adversarial omitted member; distinguish the search's recorded result from the inference drawn from it. |
| Which dependencies can be derived automatically rather than declared? | Enumerate the bounded oracle's actual input access; test omission. Do not generalize this success to arbitrary `compute` callbacks. |
| Is strict same-cut upstream consumption too restrictive? | Begin strict. Only a demonstrated redundant recomputation cost justifies a later basis-validation rule for reuse across cuts. |
| Which qualifications are indispensable to result equivalence? | Structured codes/arguments in the selected capabilities are mandatory. Compare a proposed dropped qualifier on a witness that changes the licensed downstream conclusion. |
| Can a complete portable checkpoint be smaller than the retained history? | Full replay is sufficient for this phase. A future migration requirement must show which past queries and future suffixes the checkpoint preserves. |
| When do consumers need every transition rather than requested-cut answers? | No such requirement is used for acceptance here. A concrete first-crossing/one-shot consequence would require a new observation profile and stateful oracle. |
| What qualifies as a breaking capability change? | Any changed valid-input, result, refusal, temporal-selection or equivalence obligation needs an explicit version decision. Test old/new versions on the same trace; do not describe semantic change as an optimizer improvement. |
| How do evolving inquiry grounding and normative readings compose without turning derived results into evidence? | Preserve their existing boundaries. C4 proves a local qualified-reading composition; the existing normative applicability gap needs its own later forcing case. |

**Answer to the phase question:** yes. A reviewed snapshot contract, explicit histories/cuts, qualified reading identity and independent comparison are enough to make the next step meaningful. The missing work is to make those contracts precise and executable for the bounded slice—not to add Evaluator to the foundational vocabulary. Start with the rental snapshot/replay witness, and let its independent implementation expose what the contract still fails to say.
