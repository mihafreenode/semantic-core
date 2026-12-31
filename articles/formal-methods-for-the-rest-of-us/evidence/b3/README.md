# B3 · What does a yes buy us?

**Research record · 2026-12-31 UTC · base e5030cb840adc4335469e3f5da310b14cdef5951**

The [bundle exercise](../../two-trucks/README.md) asks which implementation becomes correct if orders can be split. **Neither existing implementation decides that question exactly** if any order may be divided between trucks at pallet boundaries. The fleet total alone then decides feasibility. The original screen becomes exact only if we also impose a separate limit of one truckload per order.

## Two questions before choosing a rule

1. May a dispatcher put one pallet from an order on a different truck? At capacity three, orders (2,2,2) pass the screen. Whole orders cannot fit because every pair weighs four. Split the middle order into 1 + 1 and both trucks carry three.
2. May a dispatcher accept an order larger than one truck? At the same capacity, (1,1,4) fails the screen. Send the first two orders plus one pallet from the four on the first truck. The remaining three go on the second. This works only if the larger order is allowed.

The first question changes how to load an accepted order. The second asks which orders the business accepts. The [written rule](../../two-trucks/RULE.md) requires whole orders and admits all positive integer inputs. Every change below is a synthetic alternative. No stakeholder decision is inferred.

## What the implications say

A test is **necessary** for feasibility when every feasible loading passes it. A failure then rules the shipment out. A test is **sufficient** when every passing input has a legal loading. A pass then justifies a yes under the stated constraints. An exact decision requires both directions.

Let q be the capacity of each of two empty identical trucks on one trip. Sort the three positive integer sizes as x ≤ y ≤ z. Define T as total ≤ 2q, S as the [original screen](../../two-trucks/dispatch.py) (T and z ≤ q), and R as the [B2 repair](../b2/frozen/derived.py) (z ≤ q and x + y ≤ q).

| Target decision | Fleet total T | Screen S | Repair R |
| --- | --- | --- | --- |
| W · each order travels whole | Necessary only | Necessary only | Exact |
| F · any order may split into whole pallets | Exact | Sufficient only | Sufficient only |
| C · splitting allowed, plus a separate order-size cap z ≤ q | Necessary only | Exact | Sufficient only |

For C, an oversized input receives a negative policy decision even if physically loadable. If a caller instead excludes such inputs, the function has a narrower domain. Those are different contracts. In all variants each pallet travels exactly once. No pallet is cut. Splitting is optional and incurs no cost or other constraint.

### P3 · Why one divided order suffices

Every loading satisfies T by adding the truck capacities. Conversely, when T holds, take orders in input order and fill truck one up to q pallets or until finished. Put the remainder on truck two. Its load is max(0, total − q), at most q. All quantities are integers. Only an order crossing the single boundary between trucks can be divided. At an exact boundary none needs to be divided. This proves F exactly when T, even if at most one order may split and we can choose which one. It says nothing about a particular order being the only one eligible to split.

For W, the lightest pair must fit and the largest must fit. Those checks also construct a loading, as shown in [P1](../../CLAIMS.md#p1). Consequently W = R implies S, and S implies F = T. The two examples above disprove the reverse implications. Adding the size cap to F gives C = S. The argument applies beyond the finite grid under these assumptions.

## Executable evidence

Run from the article research directory using Python 3.10+ without optimisation. The captured run used CPython 3.12.14 on Windows with only the standard library and local files.

    python -B evidence/b3/implications.py

Compare with [results.txt](results.txt). The [runner](implications.py) checks all 10,000 ordered tuples (a,b,c,q) in 1 through 10 independently. For order n the search tries 0 or n pallets on truck one under W, and every integer from 0 through n under F. Truck two receives the complement. A third search permits at most one interior share. Successful searches stop at a witness. Negative answers exhaust the choices. The split search does not use the fleet-total shortcut.

For every positive search result a separate checker reads both manifests by position, checks lengths, nonnegative integers, conservation per order, truck capacities and the permitted number of splits. The runner also validates the fill construction whenever T holds and compares W against the [supplied enumeration](../../two-trucks/reference.py) and R. Deliberately malformed manifests test the checker. A manifest records quantities in original order, so (2,1,0) and (0,1,2) distinguish all three equal orders.

| Test A | Target B | A passes but B fails | B holds but A fails |
| --- | --- | ---: | ---: |
| Screen | Whole | 200 | 0 |
| Screen | Split | 0 | 390 |
| Screen | Split with separate cap | 0 | 0 |
| Repair | Whole | 0 | 0 |
| Repair | Split | 0 | 590 |
| Total | Whole | 590 | 0 |
| Total | Split | 0 | 0 |
| At most one split | Unrestricted split | 0 | 0 |

The 2,700 split-feasible inputs partition into 2,110 whole loads, 200 more that pass the screen but require splitting, and 390 more with an oversized order. Minimum disagreements in the transcript use order total then tuple. At capacity ten the runner also checks (1,1,11,10) outside the grid. It loads as (1,1,8) and (0,0,3). As a negative control (1,1,5,3) exceeds total capacity even with splitting.

**Connection to B1.** The [individual-fit filter](../b1/README.md#paired-experiment) removes exactly the class that distinguishes S from F, along with other oversized inputs. It leaves all 200 cases separating S from W. A team changing the requirement could observe perfect screen agreement on filtered split tests and still refuse the 390 feasible oversized shipments on the full grid. These counts describe the grid, with no operational frequency implied.

## Can we promise delivery?

The source rule specifies physical loading only. To test what the four inputs can justify, introduce a hypothetical independent release flag and define permission to promise as feasibility under the chosen rule **and** release. The runner tries both flag values on every tuple for W and F. This is a counterexample to inferring permission from capacity alone. It does not describe an actual dispatch policy or guarantee delivery.

At (2,2,2,3) under F the same loading is feasible with either flag. Permission changes with the flag. Feasibility is necessary for this permission and insufficient on its own. Under W the screen is necessary for permission but allows 200 impossible loads even with release. Under F the screen alone is neither necessary nor sufficient for permission across both flag values. A released (1,1,4,3) can be promised despite failing the screen. An unreleased (2,2,2,3) passes the screen but cannot be promised.

Before using either result for a commitment, ask the decision owner what else must be true and where that information is available. The release flag is an illustration, not a proposed requirement.
