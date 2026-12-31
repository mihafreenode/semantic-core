# B1 · Which inputs can our tests never produce?

**Research record · 2026-12-31 UTC · base 839c236d567be70c3412f544975236f251e627e8**

Ask the agent to make an order one pallet bigger than the truck. Can the generator produce that case? What does the function owe its caller when it happens?

At capacity ten the original grid stops at ten pallets per order. A broken repair that ignores the largest order passes **all 1,000** cases at that capacity. Raise the order limit to eleven and it accepts **135 impossible loads**. The first is (1,1,11,10). No change to the requirement or the function was needed to expose the bug.

## What the sources actually assume

| Source | What enters or gets checked | Consequence |
| --- | --- | --- |
| [RULE.md](../../two-trucks/RULE.md) | Three whole orders, two identical initially empty trucks, one trip each. All inputs are positive integers. Capacity is inclusive. | Equal sizes, all input positions and oversized orders are in scope. An oversized order requires a false answer. Invalid types, zero and negative values have no specified response. |
| [Candidate](../../two-trucks/dispatch.py), [enumeration](../../two-trucks/reference.py), [B2](../b2/frozen/derived.py) | All assume the positive-integer contract. No separate caller validation is supplied. The candidate tests maximum and fleet total. Enumeration tries assignments. B2 checks maximum and smallest pair. | A branch returning false for an oversized order is part of the decision. There is no evidence that a caller filters it out. The [witness checker](../../two-trucks/more.py) checks a proposed loading, not the input contract. |
| [Five examples](../../two-trucks/examples.py) and [two additions](../../two-trucks/run.py) | Initially only the first position gets an oversized order. The additions move eleven to positions two and three at capacity ten. | These hand-picked tests reach beyond the grid’s size bound. Passing them says little about packing three individually admissible orders. |
| [Original comparison](../../two-trucks/run.py) and [permutation checks](../../two-trucks/more.py) | Each coordinate independently ranges from 1 to 10. Permutations preserve the multiset. | The full grid does include oversize cases at smaller capacities. At ten, shuffling cannot create a missing size. |
| [B2 grid](../b2/compare.py) | Sizes 1–22, capacities 11–20. | Every capacity admits an oversized order. B1 reuses these inputs after B2, so they are no longer held out. |
| [SMT queries 5 and 6](../../two-trucks/proof.smt2) | Query 5 explicitly assumes individual fit. Query 6 removes it and fixes (1,1,4,3). | The assumption was a deliberate control. The finite experiment below measures what the same restriction hides. |

## Replay

From the article research directory run the following with Python 3.10+ and assertions enabled. The recorded run used Windows and CPython 3.12.14. Only the standard library and local files are needed.

    python -B evidence/b1/generators.py

Compare stdout with [results.txt](results.txt). The [runner](generators.py) enumerates ordered tuples (a,b,c,q), uses the original assignment reference as the oracle and checks the frozen B2 implementation on every tuple. It then selects subsets of those same rows. Every reported minimum uses total order size then lexicographic tuple within its subset. There is no random seed. Counts describe finite sets, without weighting by operational frequency.

For sorted sizes x ≤ y ≤ z, **weak** tests only x + y ≤ q. **Strict** checks z ≤ q but changes the pair test to x + y < q. Both are deliberate faults introduced for comparison. **Screen** is the unchanged candidate. **Omit A/B/C** reproduce the predicates of edits 2–4 by skipping one position in the candidate maximum while retaining the total check. These columns count only new regressions where the screen was correct. Screen, weak and omission errors are false acceptances. Strict errors are false rejections.

## Paired experiment

The fit filter keeps exactly z ≤ q. The first two columns count inputs. The remaining columns count errors. Each omission column has the same count in these symmetric grids.

| Domain | Kept | Excluded | Screen | Weak | Strict | Each omission |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 10,000 | 0 | 200 | 990 | 350 | 130 |
| Original with fit | 3,025 | 6,975 | 200 | 0 | 350 | 0 |
| B2 | 106,480 | 0 | 3,100 | 19,005 | 2,075 | 3,495 |
| B2 with fit | 41,075 | 65,405 | 3,100 | 0 | 2,075 | 0 |
| Capacity 10, sizes 1–10 | 1,000 | 0 | 70 | 0 | 88 | 0 |
| Capacity 10, sizes 1–11 | 1,331 | 0 | 70 | 135 | 88 | 36 |
| Capacity 10, sizes 1–11 with fit | 1,000 | 331 | 70 | 0 | 88 | 0 |

**Why the results diverge.** On the filtered inputs the missing maximum check is true by construction. The original screen already rejects every oversized order, so all its mistakes remain visible. At (2,2,2,3) every order fits individually but no pair fits. A test suite can retain every known failure of the original and lose every failure of the weakened repair.

**Two different minima.** Weak first fails at (1,1,3,2). The fleet-total check rejects five pallets at capacity two, so this case cannot expose an omission in the screen. At (1,1,4,3) the total is exactly six. Omitting the third position now lets it through. Moving the oversized order to each position isolates the corresponding omission. The runner checks both triples in all distinct positions.

**Independent count check.** At fixed q with sizes 1 through n and q ≤ n, the fit filter keeps q³ tuples. Weak fails when exactly one size exceeds q and the other two sum to at most q. There are three positions, n − q choices of oversized value and q(q − 1)/2 ordered positive pairs (sum the counts 1 through q − 1). At ten and eleven this gives 3 × 1 × 45 = 135. For one omitted position and oversized size s, the total check leaves a pair budget of 2q − s. Count positive pairs with that budget, taking zero below two, and sum over s from q + 1 to n. At ten and eleven the budget is nine, giving 36. The runner checks these formulas independently of the enumeration counts.

## Other generator choices

These are synthetic restrictions applied separately to the original grid. They are probes, with no claim that the supplied generator actually used them.

* **Sort before calling.** The 2,200 ascending tuples expose 80 regressions for omitting C and zero for A or B. Only the last position can be uniquely oversized. Expanding distinct permutations recovers the full 10,000 inputs. Sorting inside B2 still accepts every argument order at its interface.
* **Forbid ties.** Keeping 7,200 distinct-size tuples leaves 96 of 200 screen errors. The minimum moves from (2,2,2,3) to (3,4,5,6). The rule never requires unique sizes.
* **Build only successful loads.** Filtering to the 2,110 feasible tuples models the support of an exhaustive legal-loading generator. It hides every false acceptance but preserves all 350 strict errors. A positive witness generator alone cannot test a refusal.
* **Avoid equality.** Dropping the 710 tuples with x + y = q hides every strict error. Only 350 of those 710 are feasible because the largest must also fit. At (1,1,2,2) both trucks can be exactly full.

For a future interface, ask who enforces any narrower promise and what happens to excluded requests. If a caller guarantees individual fit, test that guarantee at the caller and retain the rejected examples there. The current rule gives no such guarantee. This study does not reconstruct the draft’s routing anecdote or measure agent reliability.
