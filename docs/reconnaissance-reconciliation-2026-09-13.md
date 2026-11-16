# Reconciliation with the reconnaissance review

Date: 2026-09-13. Subject: `docs/reconnaissance-review-2026-09-13.md`. Method: every finding was reproduced first, by loading the machinery through the same resolve hook `tools/recon.mjs` uses and running the review's own probe models against it in a scratch directory, before any verdict was given. The review's proposed remedies were treated as proposals; each accepted finding was corrected by the smallest change to machinery that already exists, with a regression test that names the semantic failure and a mutation that would resurrect it. The kernel and library are untouched. The source corpora are untouched.

The bar applied is the one the task set: not perfect, not a joke. A senior engineer receiving the reconnaissance should be able to say "do not trust it blindly, but this is a useful map", and nothing in the output may be quietly wrong in the direction of looking more certain, smaller or cleaner than the evidence warrants.

Verdict vocabulary follows `docs/reconciliation-2026-09-12.md`: **ACCEPT**, **PARTIAL**, **REJECT**, **DEFER**.

## 1. Reproduction

| finding | probe | result before correction |
| --- | --- | --- |
| 2.1 a contradiction can disappear | `A` joined to `B` by `P-AAA` (one TEST) and `P-ZZZ` (one IMPLEMENTATION for, one against) | `B` reached `contested: false, weakest: DEMONSTRATED, confidence: high`; `P-ZZZ` in no output; swapping the ids flipped the result |
| 2.1 a weak shortcut suppresses a strong route | `A -> Z` by a NAMING edge; `A -> M -> Z` by two TEST edges | `Z` recorded at one hop, SUSPECTED, low; the demonstrated route absent |
| 2.2 seeds grounded at high | two concepts, one NAMING-only relationship, MODIFY one | `UNSTATED_MEANING` raised for the seed *and* a work item on it accepted at `high`; `breakdown.confidence: high` |
| 2.3 overlap keyed on the optional field | two items, identical `impacts`, empty `evidence`, 3 to 5 days each | no overlap flagged; aggregate 6 to 10 |
| 2.6 delta edges declined | two ADDs, three proposed relationships, `quick` | `declined: [DELTA-1, DELTA-2, DELTA-3]`; reach identical to no delta |
| 2.7 REMOVE | REMOVE `A` with two incident relationships | walk proceeds from `A`; no thread names the edges that go |
| 2.7 staleness prefix | anchors `src.orders.Thing` and `src.order.Other`, changed `src.order` | both marked stale |
| 2.7 planning equal to aggregate | planning 3 to 5 over an aggregate of 3 to 5, empty adjustment | refused with a message saying the figure departs from the arithmetic |

Every claim in the review reproduced. Nothing in the review was found factually wrong.

## 2. Verdicts

| finding | verdict | correction | regression | mutation |
| --- | --- | --- | --- | --- |
| 2.1 parallel edges discarded | **ACCEPT** | `propagate` is a best-path search over a total order (strongest weakest edge, fewest hops, first by proposition id), not first-found breadth first. Every other edge by which a concept was reached is kept on the reach as `alternatives`. A concept is `contested` when any edge into it, on the path or beside it, is contradicted; contested forces low confidence. Threads are raised for non-accepted alternatives as for path edges, and a contradicted relationship touching anything in reach is threaded whether or not the direction table ever crosses it. Crossing back over the edge a concept arrived by is not an alternative. | `tests/reconnaissance/review-2026-09-13.test.ts`, "2.1": both id orders contested; strong route recorded with the weak shortcut beside it and a medium work item no longer refused; the untraversed contradicted `REQUIRES` threaded; no trivial back-edge alternatives | R15, R16, R24 |
| 2.2 seeds grounded at high unconditionally | **PARTIAL** | The review offered two remedies; the fuller one is taken. `understandingOf(model, concept)` derives from the standing of every proposition about the concept: best standing sets the ceiling (DEMONSTRATED high; ASSERTED or INFERRED medium; SUSPECTED, UNSUPPORTED or nothing low), and a contradiction about the concept caps it at medium. `analyseChange` exposes it as `seeds`; `workBreakdown` grounds changed concepts on it. Partial because ADDed concepts remain at high: nothing in the existing system constrains new meaning, and the uncertainty about it is a REQUIREMENTS matter the work item declares itself. That exemption is recorded in the header and shown in the brief. | "2.2": a name-only seed refused high and accepted low; contradiction caps at medium; an added concept stays high; the example asserts `Approved` at medium (part contradicted), `ApprovalRecord` at medium, `Approve` at high | R17, R20 |
| 2.3 double counting looked for in the optional field | **ACCEPT** | Overlap is flagged on evidence or on impacts: the smaller set contained in the larger, or two or more shared and at least half of the smaller. The note says which. Still a flag, never a refusal. | `work.test.ts`: identical impacts with no evidence flagged and still summed; containment flagged; one shared concept among several not flagged | R18 |
| 2.4 change and verification separated by convention | **ACCEPT** (narrow) | A required `kind` on a work item, `CHANGE` or `VERIFICATION`, refused otherwise; `aggregateByKind` beside `aggregate`; both subtotals in the summary line and the work-items table. No further taxonomy. | `example.test.ts`: `CHANGE` 6 to 13, `VERIFICATION` 1 to 2, both in the brief | R21 |
| 2.5 frontier bounded by hops alone | **DEFER** | Nothing built. The walk has no reach cap and no notion of a hub; the header of `propagation.ts` says so, and `method.md` tells the agent what the standard budget will do to a long lifecycle. The first real target repository is what would say whether a cap is needed and where it sits; a number chosen now would be a stance with no evidence behind it. | none | none |
| 2.6 delta edges filed as declined | **ACCEPT** | `propagate` takes the set of proposed relationship ids and follows them at every budget; they never enter `declined` and are listed in `proposed`. Hops over them carry `proposed: true` and render as `[PROPOSED]`; their standing stays UNSUPPORTED and a reach through one stays low, which is the conservative direction. | "2.6": `quick` follows the proposed edge, declines the real candidate, lists them apart; the hop reads PROPOSED; the example asserts all three delta edges followed under `quick` | R19 |
| 2.7 REMOVE seeded and then ignored | **ACCEPT** | A `SEVERED_EDGE` thread per relationship incident on a removed concept, naming the other endpoint and asking what replaces the relationship. | "2.7": two severed edges threaded | R23 |
| 2.7 staleness over-matches by prefix | **ACCEPT** | A changed path matches an anchor id exactly or at a segment boundary (`.`, `/`, `:`). | "2.7": `Order` touches `Order.Approve` and `Order`, not `OrderValidator` | R22 |
| 2.7 independence is per licence class only | **ACCEPT** (documentation) | One sentence in `method.md`: a test generated from the documentation it tests reads as two independent kinds, and the machinery cannot tell. | none | none |
| 2.7 planning equal to aggregate still demands a sentence | **PARTIAL** | The refusal stays: a planning figure is a recorded judgement even when it agrees, and "accepted as computed" is a sentence. The message now says which case it is. | "2.7": the two messages | none |

## 3. What the corrections did to the worked example

- Reach and threads are unchanged in count (ten concepts after findings, nineteen threads) and changed in content: the investigation brief now lists the three proposed relationships as followed at every budget; the blast surface shows `Approved` as understood at best DEMONSTRATED with part contradicted, medium; `ApprovalRecord` at best INFERRED, medium; the two added concepts as new meaning.
- The estimator summary now reads 7 to 15 engineering days, of which changing the system 6 to 13 and verifying what must not change 1 to 2. The planning figure and the two scenarios are unchanged.
- No work item's confidence changed. W1 (medium) impacts `Approved`, now medium, so it stands exactly at its ceiling; before the correction it stood two grades below a ceiling that was not real.
- The overlap flag between W1 and W8 is unchanged; no impact overlap is flagged in the example, because no item's impacts are contained in another's.

## 4. Validation

| check | result |
| --- | --- |
| `npm run typecheck` | passes |
| `npm test` | 18 files, 205 tests pass (25 new, one of them closing a coverage gap the mutation run exposed: the hop bound was untested under a budget that follows candidates) |
| `npm run recon` | briefs current; 10 concepts reached from 3 seeds (5 before findings); 19 threads; 8 work items; 7 to 15 engineering days, CHANGE 6 to 13, VERIFICATION 1 to 2; confidence low; 2 scenarios |
| `npm run mutate:recon` | 26 mutations, 0 survived, 0 no-ops |
| `npm run mutate` | 16 kernel and library mutations, 0 survived, 0 no-ops |
| review probes rerun | all eight show the corrected behaviour; see section 1 for what they showed before |

## 5. The final pre-commit review's P1

A second review the same day (`docs/reconnaissance-final-review-2026-09-13.md`) targeted the corrections above and found one P1: a contradicted **statement** about a **reached** concept was invisible in the estimator brief, contested nothing and capped nothing. The relationship case had been closed under 2.1; the statement case survived one shape over, because `contested` and `weakest` on a reach are defined over edges and `understandingOf`, which does see statements, was wired into grounding for seeds only.

**Reproduction.** `A ENABLES B` by a test; "B always notifies the customer" supported by a test and contradicted by an implementation artefact; no Conflict record; MODIFY A under `standard`. Before: B reached uncontested at high, `understandingOf(B)` medium with `contradicted: true`, no contradiction thread, a work item on B accepted at high, the estimator brief silent. The investigation brief did show it, because its concept sections cover reached concepts.

**Verdict: ACCEPT**, in two parts, both the smallest change to machinery already present.

- *Visibility.* The sweep that threads contradicted relationships touching reach now threads contradicted statements too, as `CONTRADICTION` threads, unless a Conflict record names the statement (then the conflict's thread covers it, and a resolved conflict is not re-threaded). The analysis carries `contradicted`, every proposition about anything in reach that evidence contradicts, and both briefs list them in their contradiction sections with the evidence on each side. A Conflict remains the richer record; the safety property no longer depends on an agent remembering to write one.
- *Confidence.* Grounding is derived once, in the analysis, as `grounding`: a changed concept licenses what the model understands about it; a reached concept the weaker of its path and that understanding; an added concept high. The work breakdown and the blast-surface table both read it, so the number in the table cannot disagree with the prose beside it. A contradicted statement therefore caps a reached concept at medium, the same as it caps a seed. A contradicted *edge* still forces low: disputing whether the reach exists is worse than disputing part of what is reached.

**Regression.** `tests/reconnaissance/review-2026-09-13.test.ts`, "final review P1": the exact counterexample threaded and capped, refused at high and accepted at medium, rendered in both briefs with the capped row; no double thread when a Conflict names the statement; a contradicted edge still low. **Mutations** R25 (statement sweep removed) and R26 (reached grounding ignores understanding).

**Effect on the worked example.** None in the numbers: the only contradicted statement in reach, `P-APPROVED-1`, is named by `C-1`, so it was already threaded; the contradiction sections of both briefs now also list `P-APPROVED-1` and `P-APPROVED-2` with their evidence; no reached concept's ceiling moved.

The review's section 3 lists seven further limitations (a seed with no statements but one strong relationship grounding high; kind-blind overlap; `RECORDS_IN` forward-only; best-path-by-strength shrinking reach under a hop budget; confidence not decaying past two hops; scenario adjustments summed without an overlap check; three presentational overstatements). None is corrected here. They travel into the first real-repository witness with the two below.

## 6. Known limitations after reconciliation

- **No reach cap, no hub detection** (2.5). Deferred to the first real repository.
- **Independence is per licence class.** A test generated from the documentation it tests corroborates it twice. Documentation only.
- **Added concepts are grounded at high.** By design; the uncertainty about new meaning is REQUIREMENTS uncertainty the work item states. A future finding that this hides something would be the reason to ground an added concept on what it attaches to.
- **A reach through a proposed edge is low.** Conservative, and arguably too pessimistic when the rest of the path is demonstrated; nothing in the example reaches anything only through a proposed edge, so there is no witness to calibrate against.
- **Cycles terminate but are not reported**, as before.
- **One witness.** Everything here has one designed example behind it. The first real reconnaissance is still the next step and the first real test of any of these shapes.
