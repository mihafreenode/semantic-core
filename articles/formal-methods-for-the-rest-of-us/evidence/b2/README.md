# B2 · What did a fresh agent derive from the rule alone?

**Completed 2026-12-31 UTC.** One of the nine submitted examples catches the flaw that survived the earlier seven examples and ten targeted mutations. For (4,4,4,6), twelve pallets exactly fill the fleet on paper. Every pair needs eight spaces on a truck with six. The candidate says yes. The fresh reference and the supplied enumeration say no.

## Order of work

1. A fresh agent received [the rule and neutral output instructions](frozen/prompt.txt). We supplied no algorithm, examples, failure hints, article or comparison data. It had no inherited conversation and made no observed tool calls. The coordinator had seen the earlier investigation.
2. Commit 18cfdfe0723d1df7e0e8188acaee949aeac88cc7 froze the [interpretation](frozen/interpretation.md), [implementation and tests](frozen/derived.py) and [plan](frozen/README.md) before execution. The coordinator chose the second grid after the submission, before running comparisons. It was withheld from the agent. This was a single derivation with the same model family.
3. On Windows with CPython 3.12.14, run the following from the article research directory. No Z3 or third-party packages are needed.

       python -B evidence/b2/compare.py

The [runner](compare.py) checks the rule text, executes the unchanged tests, checks their expectations against [enumeration](../../two-trucks/reference.py), then compares both the submission and the [candidate](../../two-trucks/dispatch.py) against enumeration. See [captured output](results.txt).

| Ordered grid | Inputs | Feasible | Fresh disagreements | Candidate false accepts | Candidate false rejects |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sizes and capacity 1–10 | 10,000 | 2,110 | 0 | 200 | 0 |
| Sizes 1–22, capacity 11–20 | 106,480 | 29,835 | 0 | 3,100 | 0 |

All nine tests passed. Only (4,4,4,6) separated the submitted expectations from the candidate. The tests lie inside the original grid and add no distinct inputs to the combined count. Both grids include oversized orders. Rates depend on these ranges and ordered permutations.

## Minimisation and interpretation

Exhaustive minimisation by total then tuple yields (2,2,2,3) on the original grid and (6,6,6,11) on the held-out grid. In each, individual orders fit and the total fits, but any pair exceeds capacity by one. The second minimum is local to the held-out ranges. There was no disagreement between the two references to shrink or refer for human adjudication.

The fresh agent sorted the orders. At least one pair must share a truck. If even the smallest pair cannot, no assignment works. If it can and the largest fits alone, those two loads suffice. This differs from enumerating assignments but coincides with the earlier [inline repair](../../two-trucks/run.py). The derivation adds a separate reading of the rule and a useful test. It adds no algorithmic diversity relative to that repair. The unbounded argument is [P1](../../CLAIMS.md), independent of the grid counts.

Both readings rely on positive integers, whole orders, identical initially empty trucks, inclusive capacity, one trip each and permission to leave a truck empty. Neither validates out-of-contract data. In particular, both allow the possibility of an oversized input and must reject it. The one-empty-truck test cannot establish that permission by itself because the same orders also fit on two nonempty trucks. Neither reading settles whether a dispatcher may promise a delivery under additional constraints.

**H2 remains open.** The fresh test exposes the screen’s insufficiency. This run found no hidden assumption shared by both references and provides no controlled comparison of agent success rates. A future trial could vary the written rule or independently derive generators and record which distinctions the resulting tests actually detect.
