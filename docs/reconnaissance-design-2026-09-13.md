# Reconnaissance: design record

Date: 2026-09-13. Subject: the first vertical slice of demand-driven reconnaissance of existing software, implemented as `src/reconnaissance/`, `.agents/skills/reconnaissance/`, `tools/recon.mjs` and the worked example under `docs/reconnaissance/example/`. Written after the slice ran end to end, from a design brief that deliberately explored more than this slice builds. Where the brief and this record differ, this record says what was built and why the rest was not.

## 1. What the slice proves

```
docs + code + tests + schemas  ->  evidence  ->  propositions  ->  working model (standing derived)
change request  ->  semantic delta  ->  propagation  ->  threads  ->  investigation brief
findings  ->  model extended  ->  propagation again  ->  blast surface
  ->  work items  ->  ranges, assumptions, scenarios  ->  estimator brief
```

The worked example runs the loop twice: the initial model reaches four concepts from the approval change and stops at production release with a frontier thread; the simulated investigation records what the release handler, the ERP job, the report query, the notification handler, the approver column and the administration endpoint show; the second walk reaches ten concepts, one relationship rises from SUSPECTED to INFERRED, one documented-and-tested rule becomes CONTRADICTED, and eight work items produce a mechanical 7 to 15 engineering days beside a planning 6 to 11 and two scenarios. `npm run recon` fails if the committed briefs drift from what the machinery renders; `npm run mutate:recon` kills fourteen mutations.

## 2. Answers to the architectural questions the brief asked

| question | decision | where |
| --- | --- | --- |
| 1. What primitive represents a reconstructed proposition? | A proposition with its own identity, so evidence can bear on it (`claim-vs-record-of-assertion`). Two shapes: a STATEMENT about concepts, and a RELATIONSHIP between two concepts. A relationship is a proposition because it can be wrong and because the agent proposing it is not evidence for it. | `model.ts` |
| 2. How are evidence references represented? | A `SubjectRef` anchor: system is the repository's *role* (`orders`, `docs`, `erp`), type is the artefact kind, id a stable name; revision beside it; excerpt as presentation. One record per artefact per revision, refused otherwise. Provenance from the kernel; methods INFERRED, DERIVED and SIMULATOR_GENERATED refused. | `model.ts` |
| 3. How are contradictions represented? | Twice, both as data: a bearing with stance CONTRADICTS (evidence against a proposition), and a `Conflict` between two propositions. A conflict is closed only by a `Resolution` naming a *refined* proposition; naming one side is refused; the conflict stays in the record (`corrections-never-overwrite`). | `model.ts` |
| 4. How do inferred relationships differ from accepted ones? | Standing is derived at read time from what kinds of evidence bear on a proposition: DEMONSTRATED, ASSERTED, INFERRED, SUSPECTED, UNSUPPORTED, CONTRADICTED. `accepted` is a derived boolean: DEMONSTRATED or ASSERTED without contradiction, or an `Acceptance` by a person (method CONFIRMED) without contradiction. Everything else is a candidate. The set of accepted standings is one constant. | `model.ts`, `ACCEPTED_STANDINGS` |
| 5. How is a semantic delta represented? | ADD, MODIFY, REMOVE per concept with a one-sentence statement; new relationships with a reason; the request verbatim. Checked against the model for structural coherence; seeds derived. | `change.ts` |
| 6. How are propagation paths traversed? | A best-path search over recorded relationships plus the delta's hypothetical edges: strongest weakest edge, then fewest hops, then first by id, following a direction table per relation, bounded by a budget. Every other edge by which a concept was reached is kept beside the path; a concept is contested when any edge into it is contradicted; multi-hop reach is capped at medium; the delta's own edges are followed at every budget and listed apart; what was declined and where the budget stopped are outputs. (Corrected on 2026-09-13 after the review, findings 2.1 and 2.6; the first slice recorded the first shortest path only.) | `propagation.ts` |
| 7. How do repository-agent findings feed back? | As a second `WorkingModelInput` merged with the first and checked by the same factory. The skill maps each heading of the agent's report onto records. | `mergeModelInputs`, `examples/recording-findings.md` |
| 8. How is stale evidence detected? | Mechanically: given the current revision and the changed artefacts, list evidence read at an older revision that a change touches, and the propositions resting on it, with the unchanged evidence beside them. It says "requires re-evaluation"; it never says "false". | `staleness()` |
| 9. Which parts belong in packs? | Discovery heuristics, test classification, delta derivation, decomposition judgement, estimate judgement, brief-writing habits, stopping criteria. | `.agents/skills/reconnaissance/` |
| 10. Which parts belong in machinery? | Identifiers and references, standing, acceptance, conflicts, propagation, threads, delta validation, work-item grounding, arithmetic, scenarios, staleness, rendering. | `src/reconnaissance/` |
| 11. Which outputs are deterministic? | All of the above, and both briefs, byte-identical across runs (the example test asserts it). | `tests/reconnaissance/example.test.ts` |
| 12. Which need judgement? | Reading artefacts into propositions; deciding domain significance; proposing relationships; interpreting tests; the delta; decomposition; estimates; the planning adjustment; which assumptions deserve a scenario; answering threads. | `method.md`, the table "what machinery does, and what you do" |
| 13. Smallest persisted representation? | Two JSON files per product plus one per change: `working-model.json` (durable), `investigation-findings.json` (one per investigation, merged), `change-analysis.json` (delta, budget, breakdown). Briefs are generated and disposable; the example commits them only so their staleness is testable. | `docs/reconnaissance/example/` |
| 14. How do work items retain traceability to semantic impact? | `impacts` must be seeds, added or reached concepts, or the item is refused; `evidence` must resolve; each item is CHANGE or VERIFICATION and the two are totalled apart; overlap on evidence or on impacts is flagged; the estimator brief renders the chain request, delta, path with standing and evidence, work item, estimate for every item. | `work.ts`, `brief.ts` |
| 15. How do estimates retain traceability to work items and assumptions? | Ranges live on work items; the aggregate is their sum; a planning figure must carry an adjustment sentence; scenarios are compositions of failing assumptions whose adjustments the machinery adds; `dependentsOfAssumption` names what one invalidated assumption reopens. | `work.ts` |

## 3. Decisions worth recording

**A pack as code, for the first time.** `AGENTS.md` said no opinionated pack is carried as code here. Reconnaissance is one, and it is carried as code because its refusals (an inference is not evidence; a contradiction is not weighed away; an estimate is not more confident than its weakest path; arithmetic is not replaced silently) cannot be enforced by guidance and are exactly the kind of invariant principle 8 says to turn into a factory. The pack imports the kernel and the library; nothing imports it (`tests/architecture.test.ts`). Its vocabularies (concept kinds, relations, evidence kinds, standings) are recorded as the pack's, single-witnessed, not CORE, and a fork that disagrees with any of them changes a table.

**Standing is a profile, and the word is a summary.** The brief proposed six epistemic states. The library's precedent says a summary of several facts is derived when asked and never stored, so `standing()` returns which evidence kinds support and contradict, the corroboration count, acceptance, and confidence, and *then* one word. The word is what a table shows; the profile is what a reader checks.

**Documentation is accepted meaning.** ASSERTED propositions propagate as accepted. The alternative (code is the specification) is what the brief warns against; the symmetric alternative (documentation is truth) is prevented by CONTRADICTED removing a proposition from the accepted set the moment implementation evidence disagrees. The stance is one constant and its reasoning is in the header.

**Any contradiction contests.** This is the assurance pack's "disagreement beats weight of numbers", which the reconciliation of 2026-09-12 separated out of the library as a stance. It is adopted here deliberately: reconnaissance exists to surface disagreement for a later agent or person, and a walk that weighs a contradiction away has hidden the most estimate-changing kind of finding. A court weighs; a reconnaissance reports.

**Confidence never outranks evidence.** R1 in estimator's clothing: a work item's confidence may not exceed the weakest propagation path to what it impacts, and a multi-hop reach is medium at most (`dependency-explained-not-reachability`: multi-hop is a derivation, never stronger than one hop). The example's regression item is forced low because it protects a contradicted rule; that is the machinery being honest on the estimator's behalf. The rule binds the changed concepts too: a work item changing a concept may claim what the model *understands* about that concept (`understandingOf`: best standing sets the ceiling, a contradiction caps it at medium). The first slice exempted the seeds, which is where understanding is usually weakest; the review's finding 2.2 caught it. Added concepts stay at high, because nothing in the existing system constrains new meaning and that uncertainty is a REQUIREMENTS matter the item declares. A reached concept licenses the weaker of its path and what the model understands about it, so a contradicted statement about something in the blast surface caps work touching it at medium even when the reach itself is undisputed; the final pre-commit review's P1 found the reached case exempt and it is not any more. Grounding is derived once, on the analysis, and both the work breakdown and the blast-surface table read it.

**Nothing the walk examined disappears.** The first slice recorded one path per reached concept and discarded every parallel edge, so a contradicted relationship could vanish from the brief depending on the lexicographic order of two ids, and a demonstrated route could be hidden by a name-suggested shortcut (review, finding 2.1). The walk now settles each concept on its best path and keeps every other edge that reached it as an alternative; any contradicted edge into a concept contests it. Alternatives are rendered in both briefs and threaded like path edges.

**The delta's own edges are the hypothesis under test.** They are followed at every budget and listed apart; the first slice filed them as declined candidates under `quick` beside relationships guessed from a file name (finding 2.6). A hop over one reads PROPOSED, and a reach through one stays low.

**Frontier and truncation are outputs.** An incomplete walk that says nothing about where it stopped reads as "no impact". The walk returns what it declined, where the budget stopped, and which reached things the model knows nothing beyond; the briefs render all three. Frontier is asked only of kinds that have consumers (entities, states, actions, records, obligations); a report or an external system is where meaning ends up.

**Threads are questions.** The machinery notices an action nobody records, a changed concept nobody has stated, a weak edge, a proposed edge, a contradiction in reach. It phrases each as a question and classifies none. Whether an unrecorded action is a compliance gap, debt, incomplete reading or intentional is reading.

**One unit, ranges always.** Engineering days as a range is the only estimate representation. Story points and sizes are absent, not refused: a second unit needs a rule for adding it to the first, and nothing here has needed one.

**Delivery throughput stays out of the model.** The brief separates structural difficulty from throughput (coding agents, automation, familiarity). The model carries the first through propagation and evidence; the second appears only in a work item's `why` and in the planning adjustment, which are the estimator's sentences.

**Node runs the TypeScript source.** `tools/recon.mjs` registers a fifteen-line resolve hook that maps the repository's `.js` specifiers onto `.ts` files, so the CLI reuses the kernel factories with no build step and no dependency. The alternative (a `.mjs` copy of the machinery, as the corpus and catalog tooling are) would have duplicated the factories the whole point is to reuse.

## 4. Tensions in the brief and how they were reconciled

| tension | reconciliation |
| --- | --- |
| "Preserve the ASSERTED/PROVED/INFERRED/SUSPECTED/CONTRADICTED/UNKNOWN distinction" versus "do not introduce these names if primitives exist" | The distinction is preserved as derived standing over the existing evidence-relation shape; the names are close to the brief's but are read-time summaries, never stored, and CONTRADICTED is outside the strength order. |
| Deterministic propagation versus epistemic status | Traversal is deterministic; every path carries its weakest edge; confidence is derived from it by an inspectable table. A wrong relationship still produces a reliably wrong reach, and the record says so. |
| Rich estimation and calibration versus smallest slice | Ranges, aggregate, planning beside arithmetic, assumptions, adjustments, scenarios, and raw outcomes compared mechanically. No statistics, no learning. The outcome record is the room calibration will need. |
| An elaborate artefact model versus smallest useful | Two JSON shapes and two generated briefs. No knowledge graph, no store, no scenario runner, no site pages yet. |
| Compliance reasoning | Not built as a mechanism. An obligation chain is recordable as OBLIGATION concepts, statements, `REQUIRES` and `RECORDS_IN` relationships and bearings; the most a brief may say is the standing. `method.md` says so. |
| A real target repository for the example | Not done. The example is a fictional order application with realistic anchors, because the brief's own running example is that system and because a real target would have made the example's evidence depend on a repository this one must not modify. Running the skill against a real repository is the next step and the first real witness. |

## 5. What was left out, and what would bring it

- **A witness beyond the worked example.** Everything here has one witness, designed to exercise the machinery. The first real reconnaissance of an existing repository, recorded as a second example with its own findings, is what would let any of these shapes be called a precedent.
- **Perspectives on the model.** The briefs are two; a site page per working model (concepts, standings, conflicts, frontier) would follow `docs/inspection-site.md` when a real model exists to render.
- **Acceptance of a whole findings file, a person signing off a walk.** Acceptance is per proposition. A batch acceptance is a loop over records until a scenario shows it is something else.
- **Weighing rules other than "any contradiction contests".** A project that wants corroboration to outweigh a lone contradiction changes `standing()` and records the stance.
- **Calibration.** `compareOutcomes` preserves raw predicted-versus-actual per item and environment. Derived statistics (systematic pessimism by area, error against uncertainty kind) are reproducible arithmetic over those records and are not built until there are records.
- **Cycles in relationships.** The walk settles each concept once, so a cyclic model terminates; nothing yet reports a cycle as a finding.
- **A reach cap and hub detection.** The walk is bounded by hops alone. A long lifecycle with bidirectional `TRANSITIONS_TO` edges and a few `GOVERNS` hubs will reach most of itself under `standard`, and every reach will look respectable because lifecycle edges are the ones a real repository tests; in the other direction, a real repository's evidence is mostly IMPLEMENTATION, so `quick` will walk little and `standard` will thread nearly every edge (review, finding 2.5). Deferred on purpose: a number chosen before the first real target would be a stance with no evidence behind it. The first real repository says where a cap sits, or whether the budgets need a different shape.
- **Concept reclassification and multiple identities** inherit the kernel's open questions Q13 and Q14; a concept id is a plain identifier here, not a `SubjectRef`, precisely to avoid deciding them.

## 6. Validation

| check | result |
| --- | --- |
| `npm run typecheck` | passes |
| `npm test` | 18 files, 205 tests pass (96 new; 25 of them regressions for the two reviews of the same day) |
| `npm run corpus`, `npm run catalog` | unchanged |
| `npm run recon` | example briefs current; 10 concepts reached from 3 seeds (5 before findings); 19 threads; 8 work items; 7 to 15 engineering days mechanical; confidence low; 2 scenarios |
| `npm run mutate:recon` | 26 mutations, 0 survived, 0 no-ops |
| `npm run mutate` | kernel and library manifest unchanged and still killed |

Nothing in `src/kernel` or `src/library` changed. The source corpora were not touched.

The same day, an independent review (`docs/reconnaissance-review-2026-09-13.md`) found four corrections to this machinery and one scaling risk; `docs/reconnaissance-reconciliation-2026-09-13.md` reproduces each, gives its verdict, and records what changed. Where this record and the reconciliation disagree, the reconciliation is later.
