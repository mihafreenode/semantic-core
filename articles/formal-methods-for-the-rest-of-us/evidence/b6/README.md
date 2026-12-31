# B6 · Which order did we just promise to carry?

**Synthetic research trial · 2026-12-31 UTC · base 2f9e9b61bdf458c24b8fc9627a22bbd0f4921e99**

The planner said yes to four feasible shipments. Its chosen truck was overloaded in all four. To find out why, follow one six-pallet order back to the two lines it came from. Then follow its ID forward to a cancellation.

## Run and read the evidence

From the article research directory run the following with Python 3.10+ and assertions enabled. The recorded run used CPython 3.12.14 on Windows with the standard library only.

    python -B evidence/b6/trace.py

Compare stdout with [results.txt](results.txt). [trace.py](trace.py) defines all records, roles' assumed inputs, decisions and mutations in one deterministic example family. Each comparison starts fresh. No customer data, messages, live dispatch or actual cancellation is involved.

The [rule](../../two-trucks/RULE.md) governs three positive integer whole orders, two identical initially empty trucks and a single trip. Only this loading question comes from the bundle. Line units, IDs, release, cancellation and action meanings below are invented to test dependencies. Four line items and two surviving orders use the same whole-item search beyond the original arity. On three orders the trace checks the screen against [dispatch.py](../../two-trucks/dispatch.py) and existence against [assignment enumeration](../../two-trucks/reference.py).

## Read back from the commitment

At confirmation, the synthetic booking desk requires a plan and release. A valid plan gives each active order a truck without exceeding capacity. Where did those orders come from?

| Source line | Order | Entered quantity | Pallets |
| --- | --- | --- | ---: |
| L1 | A | 2 pairs | 4 |
| L2 | A | 2 pallets | 2 |
| L3 | B | 6 pallets | 6 |
| L4 | C | 4 pallets | 4 |

For this fixture a pair means two pallets. Convert each line before summing by order ID. The resulting A, B and C weigh 6, 6 and 4. At capacity ten the summary (count, total, largest, smallest) is (3,16,6,4). The screen shortlists it. The planner uses the complete orders to put A and C on truck 0, B on truck 1. Release is present, so the desk confirms. The control plan checks out against the source quantities.

### Who can guarantee what?

The promises below are **fixture stipulations** assigned to fictional roles. The unresolved column names the evidence needed before applying the same reasoning elsewhere. No role has actually agreed to these policies.

| Boundary and consumer | Checked in this trial | Assumed guarantee and role | Unresolved outside the fixture |
| --- | --- | --- | --- |
| Entry → converter | Positive integer quantities, recognised unit, nonempty IDs and unique line ID. Controls reject zero, Boolean, unknown unit and duplicate line. | Order entry supplies complete lines with correct labels. | Which unit definition was in force? Ask the unit catalogue owner for the conversion and effective date. |
| Converter → grouping | Sum converted pallets by order ID. Compare against the explicit 6,6,C oracle in the sweep. | Order desk assigns the same ID to lines that must stay together. | Can an order be split, or several orders be bound together? Ask fulfilment for the grouping rule. |
| Fleet → screen and plan | Positive integer q, per-truck capacity in the returned assignment. | Fleet coordinator supplies current usable space on two empty trucks. | Is q rated capacity or space remaining, and when is it refreshed? Affects the loading and any outstanding promise. |
| Fixture generator → tests | Compare all ten C values with the feasible subset and report the surviving errors. | Test author holds A and B fixed and varies only L4. | Which source formats and rejected requests exist outside this family? A test generator confers no input guarantee. |
| Summary → shortlist | Maximum ≤ q and total ≤ 2q. Count and minimum are reported for comparison. | Planning desk treats a pass as permission to investigate. | Does a consumer treat a pass as final? Inspect the call site and ask the decision owner. |
| Planner → booking | Search assignments in binary order, check each selected plan on its own inputs, then separately reconcile to source orders. | Booking desk requires a plan and the release officer's Boolean. | Who can issue or revoke release? When does a commitment take effect? The loading rule is silent. |
| Cancellation → dispatch | Compare dispatched IDs and loads with the live orders after the specified cancellation. | Service desk names B and dispatch receives that cancellation before departure. | What confirms receipt, what is the cutoff, and who resolves late cancellations? No concurrent updates are simulated. |

## Change one assumption and follow the answer

Use the baseline for the first two changes. For the next three, keep C at five and compare against that edited control. For the last, compare two readings of the same held shipment.

| Change | First observable difference | Downstream consequence |
| --- | --- | --- |
| Capacity 10 → 9 | The unchanged summary still passes the screen. The lightest pair weighs ten. | Planning refuses and booking withholds commitment. |
| C grows from 4 to 5 | Total becomes 17. The lightest pair weighs eleven. | Shortlisted, no loading, no commitment. |
| Ignore the unit multiplier | A shrinks to four on paper. | The planner pairs A with B. The desk confirms a twelve-pallet truck. |
| Use line IDs as order IDs | A becomes two independently movable items. Total stays 17. | The planner sends L1 with B and L2 with C. It fits only by separating A. |
| Trust the shortlist | The planner still finds no assignment. | The desk commits without a plan. |
| Ignore missing release | The same valid baseline plan exists with release false. | A withheld commitment becomes a confirmation. No capacity check can detect this policy error. |

The trace's valid-plan flag checks the particular assignment against the original units and grouping. For line assignments it first projects each line back to its order and rejects two trucks for one order. A false flag can mean no plan was supplied. It does not by itself establish impossibility. Release is a separate condition, as in [B3](../b3/README.md).

### A Boolean can pass while the chosen plan fails

For C from 1 through 10, the correct answer is yes exactly through four. A and B each need their own truck. Only four spaces remain on either. Release is true throughout.

| Fault | C values with wrong commitment decision | C values committed without a source-valid plan |
| --- | --- | --- |
| Ignore unit | 5–10 | 1–10 |
| Split lines | 5–8 | 5–8 |
| Commit on screen | 5–8 | 5–8 |

With the wrong unit, the first assignment found always puts apparent loads four and six together. For C from one through four a different loading works, but the selected one fails. A generator keeping only those four feasible cases hides every Boolean error in all three variants. Reconciling the proposed loading still exposes four unit errors. These plan counts depend on the deterministic search order. A different choice among feasible assignments can change them.

**Correction record.** The [first run's stdout](first-run.txt) ends before cancellation. An assertion expected 2, 3 and 4 wrong decisions respectively and stopped on observing 6, 4 and 4. Rechecking by hand shows the spurious 4 + 6 pairing leaves a whole truck for C. Splitting A permits 4 + 6 and 2 + C through C = 8, after which even fleet total fails. The corrected run added separate plan checks. These are regression expectations informed by observation. The initial version of the script was not frozen.

## Follow the IDs past confirmation

Return to C = 4. At t0 the desk confirms A, B and C. At t1 the service desk cancels **B**. At t2 the dispatch consumer should carry A and C. The original confirmation remains a record of t0. All three dispatch variants satisfy capacity for the inputs they use.

| Dispatch behaviour | Summary | Manifest contents | Failure against live IDs |
| --- | --- | --- | --- |
| Remove B by ID and replan | (2,10,6,4) | A, C | None |
| Remove first order weighing six | (2,10,6,4) | B, C | Cancelled B travels and live A is missing |
| Reuse t0 plan | (3,16,6,4) | A, B, C | Cancelled B travels |

The first two rows agree on **every size**, even if we send the complete list of quantities. [B5](../b5/README.md) asked what sizes suffice to decide existence. Dispatch needs identity as well. A valid loading for the old order set cannot settle which orders are live now.

Ask an agent to start at a proposed commitment, name the exact order IDs and quantities supporting it, then replay one correction and one cancellation. Which consumer still acts on the old answer? This is a question for an investigation. This synthetic trial establishes no production failure, delivery outcome or stakeholder policy.
