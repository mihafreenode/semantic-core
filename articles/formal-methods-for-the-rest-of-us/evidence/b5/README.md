# B5 · Can the planner tell these shipments apart?

**Research record · 2026-12-31 UTC · base 4fc5ddebeeda59ea13033f95442b7fd201e93d74**

Adding the smallest order settles the four-order question exactly. **The fifth order breaks that guarantee.** Suppose a planner sees five orders, nineteen pallets, largest six, smallest one. Each truck can take ten.

| Orders behind the summary | Decision | Check by hand |
| --- | --- | --- |
| 1, 2, 4, 6, 6 | Yes | Load 1 + 2 + 6 on one truck and 4 + 6 on the other. |
| 1, 1, 5, 6, 6 | No | The sixes need separate trucks. Neither has room for the five. |

The second shipment can achieve loads of eight and eleven, so eleven is the smallest capacity that would work. Any exact Boolean planner receiving only those four fields and the same capacity must answer both alike. Ask for the order sizes or leave this case undecided if the interface permits that. A different solver receiving the same summary faces the same ambiguity.

## Scope and original example

This extends [RULE.md](../../two-trucks/RULE.md) to more orders for the [bundle exercise](../../two-trucks/README.md). Two identical empty trucks make one trip each, either may stay empty, and each positive integer order must travel whole. Capacity q is known and fixed within each comparison. The target is existence of a loading. A promise to a customer, a plan assigning order IDs, and [splitting pallets across trucks](../b3/README.md) are separate questions.

Before adding a field, the [runner](shipments.py) reproduces [P2](../../CLAIMS.md#p2) at q = 10. Both shipments report (count, total, largest) = (4,20,8). For (2,8,5,5) use (2,8) and (5,5). For (4,4,4,8) the best peak load is twelve. If the eight travels alone the other truck gets twelve, and if it shares it carries at least twelve. Adding the smallest order separates them, two versus four. That alone would establish only that the new field fixes this pair.

## P4 · Why the minimum suffices for four

Sort the orders as a ≤ b ≤ c ≤ d and write T for their sum. The planner knows a, d and T. It can accept exactly when either row passes.

| Possible loading | Conditions readable from the summary |
| --- | --- |
| Largest alone, other three together | d ≤ q and T − d ≤ q |
| Smallest with largest, middle two together | a + d ≤ q and T − a − d ≤ q |

Each row describes a valid loading whenever its conditions hold. Conversely, if d travels alone the first row holds. If d shares, its companion is at least a, so a + d ≤ q. Among b, c and d at least two must share a truck. Even the lightest such pair weighs b + c, so T − a − d ≤ q. Thus the second row holds. This covers ties and exact fits without a size bound. The summary need not identify the two middle sizes individually.

For three orders the original summary already gives the sum of the two smallest as T − d. See [P1](../../CLAIMS.md#p1). One or two whole orders fit exactly when the largest fits. Hence five is the first positive order count at which the extended summary can fail under these rules.

## P5 · A family for every count from five onward

At capacity seven take (1,2,3,4,4) and (1,1,4,4,4). The first loads as (1,2,4) and (3,4). The second has three fours, forcing at least eight onto one truck. Both have total fourteen and the same extremes.

To obtain 5 + t orders for any integer t ≥ 0, multiply both shipments by k = t + 1, append t one-pallet orders to each and set capacity to 7k + t. Counts, totals and extremes still agree. The first shipment fits by putting all new orders on the first truck. In the second, two orders of size 4k must share, requiring 8k > 7k + t. This establishes a collision at **some capacity for each count**. Capacity varies in the construction. At ten, the opening example and the six-order transcript supply separate fixed-capacity witnesses.

## Reproduce the search

From the article research directory run with Python 3.10+ and assertions enabled. The recorded run used CPython 3.12.14 on Windows with the standard library only.

    python -B evidence/b5/shipments.py

Compare stdout with [results.txt](results.txt). For counts three through six the search takes all nondecreasing tuples of sizes 1 through 10, including repeats. Permutations describe the same shipment for this existence question. For each tuple it exhausts all binary assignments by position, records the minimum possible heavier load and checks the attaining assignment. A reachable-subset-sums calculation cross-checks the optimum. The optimum decides every capacity 1 through 10 without rerunning assignments. Grouping and comparison happen separately at each count and capacity. The four-order formula is checked on all 7,150 shipment-capacity combinations.

At capacity ten a mixed group contains both decisions. Each such group contributes the number of feasible shipments times the number of infeasible shipments to the opposite-pair count. Each shipment in a mixed group counts once in the affected column. Arrows show the original summary followed by the summary with the minimum.

| Orders | Shipments | Mixed groups | Affected shipments | Opposite pairs |
| --- | ---: | ---: | ---: | ---: |
| 3 | 220 | 0 → 0 | 0 → 0 | 0 → 0 |
| 4 | 715 | 8 → 0 | 60 → 0 | 108 → 0 |
| 5 | 2,002 | 6 → 8 | 67 → 42 | 148 → 52 |
| 6 | 5,005 | 5 → 3 | 58 → 19 | 66 → 16 |

At five orders the number of mixed groups rises because a group can split into several still-mixed subgroups. The extra field can only separate existing pairs. It resolves 96 of 148 conflicting pairs and leaves 52. These counts give equal weight to size multisets and say nothing about shipment frequency.

The transcript retains the first capacity with a collision after adding the minimum (seven for five orders, nine for six) and witnesses at ten. Within a capacity it minimises total, then the feasible and infeasible tuples lexicographically. Truck bits identify positions. For a refusal the reported best assignment still overloads a truck. The scaled family is checked separately for five through twelve orders. The general claims rest on the arguments above.

The connection to [Design for incrementality](../../../design-for-incrementality/README.md) is the same test for lost information. There, two equal totals can respond differently to a retry. Here, two equal summaries already need different answers on the first call.
