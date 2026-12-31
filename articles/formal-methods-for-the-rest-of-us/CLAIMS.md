# Initial evidence and claims register

For the underlying records see [provenance](SOURCES.md) and [the replay and qualifications](EXPERIMENTS.md). D entries are observations of executable behaviour under stated bounds. P entries give mathematical arguments under explicit premises. No inference about deployed systems follows.

| ID | Kind | Claim | Evidence and limit |
| --- | --- | --- | --- |
| D1 | Demonstrated result | Five then seven examples detect 8 then 10 of ten curated regressions. | [Mutation transcript](two-trucks/results.txt), replayed. Reusing the same edits makes the second round targeted. |
| D2 | Demonstrated result | Even after all ten edits are detected, the unchanged candidate accepts 200 impossible tuples. The repair agrees throughout. | [Grid and subset check](evidence/replay/windows.txt). Ordered finite grid, no operational distribution. |
| D3 | Demonstrated result | Permutation symmetry survives all those errors. No witness exists for the 200 bad answers in the search. | [Witness run](two-trucks/more-results.txt), replayed. Symmetry alone is weak. |
| D4 | Demonstrated result | A weakened rule escapes detection under a restricted premise. Removing it exposes a disagreement. | [Queries 5–6](two-trucks/proof.smt2). A deliberate control, no claim about mutation coverage. |
| D5 | Demonstrated result | A rule-only submission matched enumeration on 116,480 inputs. One of its nine tests caught the candidate. | [B2 freeze and comparison](evidence/b2/README.md). Same sorted rule as the earlier repair, one fresh session. |
| D6 | Demonstrated result | Filtering the original grid to individually fitting orders hides 990 weak-rule errors and preserves all 200 screen errors. At capacity ten, extending sizes through eleven exposes 135 weak-rule errors. | [B1 paired grids](evidence/b1/README.md#paired-experiment). Synthetic restriction, bounded counts. |
| D7 | Demonstrated result | Ascending inputs hide two positional omissions. Removing pair equality hides all 350 strict errors. Excluding ties removes 104 screen failures. | [B1 controls](evidence/b1/README.md#other-generator-choices). Separate filters on the original grid. |
| D8 | Demonstrated result | The screen accepts 200 impossible whole loads and rejects 390 feasible split loads on the original grid. The repair rejects 590 feasible split loads. | [B3 comparison](evidence/b3/README.md#executable-evidence). Three searches, checked manifests, optional splits at pallet boundaries. |
| D9 | Demonstrated result | Holding a feasible loading fixed while varying a synthetic release flag changes permission to promise. | [B3 permission control](evidence/b3/README.md#can-we-promise-delivery). Actual commitment rules remain unknown. |
| D10 | Demonstrated result | Dropping a distinct partition or tightening the pair limit produces disagreement. Excluding equality or tightening both sides hides the boundary fault. | [B4 proof trials](evidence/b4/README.md). Two other removals preserve existence. |
| D11 | Demonstrated result | A duplicated question and an impossible premise preserve the full solver transcript. Comparing the source to the archive detects both. | [B4 six-query runs](evidence/b4/README.md). Pinned Z3 CLI and supplied model. |
| D12 | Demonstrated result | The wrapper rejects unknown and missing statuses but accepts wrong or absent model values. The witness check catches these and accepts the tested spacing change. | [Injected stdout](evidence/b4/README.md). Synthetic controls, no proof certificate verification. |
| D13 | Demonstrated result | Adding the minimum at capacity ten reduces opposite-decision pairs from 108 to zero for four orders and from 148 to 52 for five. | [B5 search](evidence/b5/README.md#reproduce-the-search). Size multisets from 1 through 10. |
| D14 | Demonstrated result | Ignoring units gives four correct positive decisions with four overloaded selected plans on the feasible subset. | [B6 sweep](evidence/b6/README.md). Fixed A and B, first feasible assignment, synthetic unit conversion. |
| D15 | Demonstrated result | With C at five, separating A by line or treating the shortlist as approval yields commitments without valid whole-order plans. Skipping release confirms a held feasible shipment. | [B6 trace](evidence/b6/README.md). Designed booking policy only. |
| D16 | Demonstrated result | Cancelling by size leaves identical size summaries while substituting a cancelled order for a live one. A stale plan also carries the cancelled ID. | [B6 cancellation](evidence/b6/README.md#follow-the-ids-past-confirmation). Simulated manifests after a known cancellation. |
| D17 | Demonstrated result | At 5,6,6 and capacity ten no one bit can admit every screen pass and guarantee whole-order loading. Each obligation alone admits an answer. | [B7 obligations](evidence/b7/README.md). Hypothetical combined contract. |
| D18 | Demonstrated result | Z3 finds seven attainable rows and 14 distinguishable pairs among six readings. Assuming release and individual fit reduces this to eight pairs. | [B7 experiment](evidence/b7/results.txt). Positive integer quantities, synthetic release. |
| D19 | Demonstrated result | Holding 5,5,6 and capacity ten fixed but changing release changes both commitment decisions. | [B7 cases](evidence/b7/spec/cases.csv). No business policy established. |
| P1 | Mathematical proof | For whole orders, capacity screening is necessary and insufficient. The sorted repair is exact for three orders. | Argument below and [queries 1–4](two-trucks/proof.smt2). Positive mathematical integers only. |
| P2 | Mathematical proof | Count, sum and maximum cannot always decide four-order feasibility at capacity ten. | Argument below and [two witnesses](evidence/replay/windows.txt). No minimal sufficient summary established. |
| P3 | Mathematical proof | With optional splitting into whole pallets, total capacity is necessary and sufficient. Dividing at most one chosen order suffices. | [B3 construction](evidence/b3/README.md). Two identical trucks, no separate order-size cap or extra constraints. |
| P4 | Mathematical proof | For four whole orders, total and both extremes decide feasibility at known capacity. | [B5 argument](evidence/b5/README.md). Two identical trucks, one trip each. |
| P5 | Mathematical proof | For every count of five or more, some capacity admits shipments with the same count, total and extremes but opposite decisions. | [B5 construction](evidence/b5/README.md). Capacity varies with count. |
| P6 | Mathematical proof | Three fixed Boolean cases are necessary and sufficient to distinguish the five different behaviours among these six readings. | [B7 argument](evidence/b7/README.md#how-small-can-the-example-set-be). Shortlisting and capped split feasibility agree numerically. |
| O1 | Observation | The draft reports a routing generator that missed nonmetric travel times. | [Closing section](evidence/original/All-ten-bugs.md). Personal report only. No generator or incident evidence supplied. |
| O2 | Observation | The author reports a change in what assurance work felt affordable. | Same closing section. No baseline, hours or costs recorded. |
| H1 | Hypothesis | Asking for a separating example before fixing an interface reduces later rework. | B7 identified disagreements without measuring rework. Timing and cost remain open for B8. |
| H2 | Hypothesis | Rule-only derivations expose assumptions shared by implementations and tests. | D5 exposed a candidate error and no disagreement between references. One trial leaves H2 open. |
| E1 | Editorial idea | Start with what a yes permits and introduce the solver after a reader has checked one loading. | Try with readers unfamiliar with formal methods. |
| E2 | Editorial idea | Link a forgotten retry ID to a discarded order size. | [Series connection](README.md). Each example must stand alone. |

## P1

Write the sizes in order x ≤ y ≤ z. With two initially empty trucks of capacity q and indivisible positive orders, any legal assignment implies z ≤ q and total ≤ 2q. At least two orders share a truck, so x + y ≤ q as well. Conversely if z ≤ q and x + y ≤ q, send z alone and the other two together. This constructs a loading. At q = 10 the triple (5,6,6) passes the original screen but even the lightest pair weighs 11. For any false acceptance at ten, x + y ≥ 11 implies y ≥ 6 and hence z ≥ 6. Thus 17 is minimal.

## P2

Both shipments have summary (4,20,8). With (4,4,4,8) the eight must travel alone and twelve remain. With (2,8,5,5) the pairs (2,8) and (5,5) each fill a truck. A function of the summary and fixed capacity must give the same answer to both. At least one answer must therefore be wrong if an exact Boolean decision is required. A screen allowed to return “needs planning” has a different obligation.
