# Review of the reconnaissance slice

Date: 2026-09-13. Subject: the first vertical slice of reconnaissance as implemented in `src/reconnaissance/` (`model.ts`, `propagation.ts`, `change.ts`, `work.ts`, `brief.ts`), its five test files, `.agents/skills/reconnaissance/`, `tools/recon.mjs` and the worked example under `docs/reconnaissance/example/`. Method: read every file named above and `docs/reconnaissance-design-2026-09-13.md`; ran `npm run check` (typecheck, 180 tests over 17 files, corpus, catalog, and `recon` reporting the committed briefs current); read the mutation manifest; then loaded the machinery through the same resolve hook `tools/recon.mjs` uses and ran five counterexample probes in a scratch directory against models built by hand. Nothing in the repository was changed by the review; this document and one row in `AGENTS.md` are the only additions.

The standard applied is the one the slice sets for itself, not a research standard. A finding counts only if it names an observable consequence in the output a senior engineer or a deep-analysis agent would read: a confidence word that is wrong in a stated direction, a record that disappears, a number that double-counts, or a question that is not asked. Exhaustive modelling, calibrated confidence, complete repository understanding and quotation-grade arithmetic were not expected and are not faulted. Test count, mutation count and architectural cleanliness were not credited; they show consistency with the design, not correctness of it.

Verdict vocabulary: SUPPORTED, GAP (machinery is missing where the design says it is present), MISCLASSIFIED (a record is filed under the wrong idea), CONVENTION-ONLY (guidance carries what the design claims machinery carries), UNTESTED AT SCALE.

## 1. Verdict

The slice clears its own bar. The epistemics are machinery rather than vocabulary: the refusals were probed and they bite, the derived standing is genuinely derived, the briefs are the two artefacts they claim to be, and the design record is accurate about what has one witness. A competent senior engineer reading `docs/reconnaissance/example/estimator-brief.md` would get a directionally useful map and would distrust the right parts of it. A deep-analysis agent reading the investigation brief receives a real hypothesis map with a falsification agenda, not a summary.

The defects below are local. Four are corrections to machinery that already exists; one is a scaling risk that only a real target repository will settle. None of them argue for a different architecture.

| concern the review was asked to test | verdict | one-line reason |
| --- | --- | --- |
| candidate versus accepted and inferred semantics | SUPPORTED | standing is derived at read time, `accepted` is one constant, acceptance requires CONFIRMED provenance and never survives a contradiction |
| evidence strength and independence | SUPPORTED, with a limit | corroboration counts distinct licences and a name corroborates nothing; a test generated from the documentation it tests still reads as two independent kinds |
| semantic propagation | GAP | the walk records one path per reached concept and discards every parallel edge, in both directions of error (section 2.1) |
| proposed relationships introduced by the delta | MISCLASSIFIED | the delta's own edges are UNSUPPORTED by construction and are reported as declined candidates under `quick` (section 2.6) |
| noisy frontier expansion | UNTESTED AT SCALE | bounded only by hops; two bidirectional relations and no reach cap (section 2.5) |
| contradiction preservation | SUPPORTED in the record, GAP in the walk | a contradiction is never weighed away in `standing()`; it can vanish from a propagation result (section 2.1) |
| blast-surface discovery | SUPPORTED | direction table, frontier, truncation and declined edges are all outputs, and the briefs render all three |
| work-item overlap and double counting | GAP | overlap keys on shared evidence, which is optional, while `impacts` is mandatory (section 2.3) |
| implementation change versus regression verification | CONVENTION-ONLY | `area` is a free string and both kinds of work sit in one aggregate (section 2.4) |
| estimate confidence and assumptions | GAP | the rule that confidence never outranks evidence exempts the seeds, which is where understanding is usually weakest (section 2.2) |
| deep-analysis agenda | SUPPORTED | threads are questions and are classified by no one; the report-back headings name rejection and irrelevance, not only confirmation |

## 2. Findings

### 2.1 The walk records one path per concept and discards the parallel edges

`propagate` marks a concept visited at discovery (`src/reconnaissance/propagation.ts`, the `visited.has(next)` guard and the `visited.add(next)` beside it), so the first shortest path wins and no alternative edge between the same two concepts is ever examined. The recorded path decides `weakest`, `contested` and `confidence`, and through `work.ts` it decides the ceiling on a work item's confidence. Two probes, one in each direction of error.

**A contradiction can disappear.** A model with two concepts, `A` and `B`, joined twice at one hop: `P-AAA` (A ENABLES B, one TEST supporting) and `P-ZZZ` (A TRIGGERS B, one IMPLEMENTATION supporting and one IMPLEMENTATION contradicting). The walk from `A` returns `B` as `contested: false, weakest: DEMONSTRATED, confidence: high`. The contradicted relationship appears in no output at all: not in `reach`, not in `declined` (the standard budget declines nothing), and not as a thread, because threads iterate `propagation.reach[].path` and the CONTRADICTION thread reads `model.conflicts`, which is a different mechanism. Swapping which proposition carries the contradiction flips the same model to `contested, weakest: CONTRADICTED, confidence: low`. Whether a contradiction survives into the brief therefore depends on the lexicographic order of two proposition ids.

This is the stance the header of `model.ts` states most strongly ("a court weighs; a reconnaissance reports") failing in the one place it most matters, because a contradiction in reach is the most estimate-changing kind of finding the slice can produce.

**A strong path can be suppressed by a weak shortcut.** A model where `Z` is reachable from `A` in one hop through a NAMING-only edge, and in two hops through two edges each supported by a test. The walk records `Z` at `hops: 1, weakest: SUSPECTED, confidence: low` and never records the demonstrated route. A work item impacting `Z` is then refused any confidence above `low` by the rule in `work.ts`. Here the machinery is not being honest on the estimator's behalf; it is being pessimistic on the strength of an accident.

Recommended correction, which keeps the walk deterministic and adds no interpretation: retain the best path per concept (strongest weakest-edge, then fewest hops, then proposition id) rather than the first, and record separately that other edges reach the same concept. Whatever path is recorded, a CONTRADICTED parallel edge must force `contested` and raise its WEAK_EDGE thread, because the reason to report a contested reach does not depend on which route the walk happened to take.

### 2.2 Seeds are grounded at high confidence unconditionally

`workBreakdown` grounds every seed and every added concept at `high` before grounding reached concepts at their path confidence (`src/reconnaissance/work.ts`, the two `grounded.set` lines). The consequence is that the rule the design record calls "R1 in estimator's clothing" binds everything the change reaches and exempts the thing the change is.

Probe: a model of two concepts joined by a single relationship supported only by a NAMING artefact, with no statement about either. A delta that MODIFYs one of them. The analysis correctly raises an `UNSTATED_MEANING` thread saying the model knows the concept by name and relationships only. A work item impacting only that concept is nevertheless accepted at `confidence: high` with `evidenceConfidence: high`, and `breakdown.confidence` reports `high`. The summary line of the estimator brief would read high confidence over a model that knows nothing about the concept being changed, while the unknowns section of the same brief says so.

In messy existing software the seed is routinely the concept understood worst, because it is the one the request names and the one nobody has written down. Grounding a seed from the standing of what the model actually holds about it (its statements, and the relationships incident on it) would remove the exemption. A cheaper correction that removes the worst case: cap a seed at `medium` when `UNSTATED_MEANING` fires for it.

### 2.3 Double counting is looked for in the optional field

`overlaps` in `work.ts` skips any pair where either item cites no evidence, and flags a pair only on two or more shared evidence ids. But `evidence` on a work item is optional, while `impacts` is mandatory and is the field the grounding rules already check.

Probe: two work items with identical `impacts` and empty `evidence`, three days to five days each. No overlap is flagged and the aggregate is six to ten. The example shows the same gap from the other side: the machinery flags W1 and W8 for two shared test artefacts, while the estimator's own planning adjustment says "W1, W3 and W8 substantially overlap". W1 and W3 share one impact and no evidence, so nothing in the arithmetic helped with the judgement the estimator actually made.

Flagging shared impacts alongside shared evidence would catch both cases, and would remain a flag rather than a refusal, which is the right stance: two items may legitimately touch one concept.

### 2.4 Implementation change and regression verification are separated by convention only

The design record lists the distinction among the things the slice handles. In the machinery it is a free-text `area` string, a suggested value in a comment, and a `regression` list of sentences on an item. W8 in the example is regression work at one to two days and sits inside the same seven to fifteen aggregate as the implementation items, with no subtotal anywhere in the estimator brief.

The first question asked of a range like that is how much of it is changing the system and how much is proving nothing else broke, because the two are bought differently and one of them is where agent assistance changes the number most. A typed kind on a work item and two subtotals in the summary would answer it, and would cost less than the scenario arithmetic already in place.

### 2.5 Frontier expansion is bounded by hops alone

`TRANSITIONS_TO` and `GOVERNS` are bidirectional in the relation table; the `standard` budget is four hops; nothing caps the size of the reach. The example already shows the effect at nine concepts: `Draft` enters the blast surface at weakest DEMONSTRATED and medium confidence because the walk crossed "Draft may become Submitted" backwards from `Submitted`, and it then earns a FRONTIER thread asking what consumes it. On a twelve-state lifecycle with two or three `GOVERNS` hubs, `standard` will reach most of the model and every reach will look respectable, because the lifecycle edges are exactly the ones a real repository tests.

The related calibration risk points the other way. In a real repository most evidence is IMPLEMENTATION, so most propositions are INFERRED, so most edges are not accepted. `quick` then walks almost nothing and reports a large declined list, and `standard` makes nearly every edge on every path a WEAK_EDGE thread. Nineteen threads already come out of a ten-concept example.

Neither of these is a defect in the design; both are the reason the design record's own next step is the right one. What would make the first real run survivable is a reach cap in the budget, with the excess reported the way truncation is reported rather than dropped, and a note on concepts whose degree makes them hubs.

### 2.6 The delta's own edges are filed as declined candidates

Relationships the delta proposes are added by `withDelta` with no evidence, so their standing is UNSUPPORTED and they are not accepted. Under the `quick` budget they are therefore refused by the same clause that refuses a relationship somebody guessed from a file name, and they appear in `propagation.declined` beside it. Probe: a delta adding two concepts and two relationships, walked at `quick`, returns `declined: [DELTA-1, DELTA-2]` and a reach identical to the one the model gives with no delta at all.

Nothing is lost silently, because `analyseChange` raises a PROPOSED_EDGE thread for every delta relationship whether the walk crossed it or not, and that is good design. But the classification is wrong. A proposed edge is the hypothesis under test, not a weak claim about the present, and the budget whose purpose is "roughly what does this touch" is the one that declines to walk it. Either follow delta edges at every budget, or report them in their own list.

### 2.7 Smaller observations

- **REMOVE is seeded and then ignored.** `withDelta` adds the delta's new concepts and relationships and removes nothing, so a REMOVE change walks outward from a concept whose relationships are all still present, and no thread tells the investigator which relationships would disappear. Propagating from what is being removed is defensible; saying nothing about the edges it takes with it is the gap.
- **Staleness over-matches by prefix.** `staleness` treats an anchor as touched when its id starts with a changed path, so a changed `src/order` marks every `src/orders/...` anchor for re-evaluation. The direction of the error is safe and the noise is real.
- **Independence is per licence class only.** Corroboration counts distinct licences, which correctly refuses to let three documentation sections corroborate each other, and correctly refuses a name any weight at all. It cannot notice that a test was generated from the documentation it tests, which reads as two kinds and therefore as high confidence. This is acceptable at this bar and belongs in `method.md` as a sentence, not in the machinery.
- **A planning estimate equal to the aggregate still demands an adjustment sentence,** and the refusal message says the figure departs from the arithmetic when it may not.

## 3. What the review did not fault

The evidence and proposition boundary, and the refusal of INFERRED, DERIVED and SIMULATOR_GENERATED provenance on an evidence record. Standing as a profile with the one-word summary returned beside the facts it summarises. The refusal of a resolution that names one side of a conflict. The exclusion of INFERRED from `ACCEPTED_STANDINGS`, which is defensible as stated; the consequence probed in section 2.5 is a budget problem, not a stance problem. The serial range as the mechanical baseline, and the planning figure kept beside it rather than replacing it. The separation of the durable working model from a change analysis. The mutation manifest, which tests more of the design's intent than most test suites do. The skill's division of labour, which names the interpretive half honestly and tells the agent to report a machinery decision that only reading can make as a bug.

Nothing the design record claims to have built was found missing, and its list of omissions is accurate.

## 4. Recommendation

Sections 2.1 and 2.2 before the first real target repository. Both make the output quietly wrong in the direction of looking better than it is, which is the failure mode the rest of the slice is built to prevent, and both are local changes to code that already exists. Sections 2.3, 2.4 and 2.6 are cheap and can travel with them. Section 2.5 should wait for the first real witness, which is what will say whether a reach cap is needed and where it should sit; guessing the number now would add a stance with no evidence behind it.
