# Reaching the wrong answer twice as efficiently

Research material for *Formal Methods for the Rest of Us* · 2027-01-01 · unpublished · AI-generated, human-directed

> We proved that every candidate was scored correctly. But did we prove that the solver would ever consider the right candidate?

The catch is in *every*. A scoring rule can be correct for any card handed to it. The search decides which cards get handed over.

Give the reader three cards, left, middle and right. Their prices are **4, 2 and 4**. Lower wins. Put a coin on the left card and write down the cheapest price seen so far.

On each turn, start reading the list from the beginning. Skip the card under the coin. Price the next card. If it costs at most four, move the coin there immediately and end the turn. Otherwise keep reading. Stop after 64 turns or when a whole turn offers no acceptable move. Remember the cheapest card seen, keeping the earlier one on ties. Even a rejected offer counts as seen. The ceiling governs movement only.

Which card would you like the search to try last?

## Experiment 1 · Give the cheap card a turn

| Order | First four moves | Last position | Cheapest seen | Times the middle was priced |
| --- | --- | --- | ---: | ---: |
| L M R | M L M L | L | 2 | 32 |
| L R M | R L R L | L | 4 | 0 |

In the second row, start at L. The first alternative is R. Four is acceptable. From R the first alternative is L. Four is still acceptable. After two moves we're back where we started, with the same list and rule. Another 62 moves give the same answer. So would another million.

Here is a short proof for this invented policy. Both endpoints cost four and an endpoint always leads to the other endpoint. Induction keeps the coin in that pair for every turn, even if we remove the cap. The middle remains eligible throughout. Its price never enters the calculation. Inspecting all three prices independently gives the minimum, two.

The two runs **finish in the same place**. Look only at the last position and you miss the improvement in the first run. Look only at the correctness of the arithmetic and you miss the failure of coverage in the second.

“Wrong” depends on the promise. As a method for returning the cheapest card this fails. As a method for returning the best card it encountered within a budget it succeeds. A user who wanted a minimum has a reason to challenge the promise.

## Experiment 2 · Prepare less, preserve the search

An eager dealer prepares both alternatives before handing over the first. A lazy dealer prepares each alternative only when asked. Give both the same deck. At the original ceiling every first offer is taken, so one dealer prepares 128 alternatives and the other 64. Each search still scores 64. In the unfortunate order, both miss M every time.

**The headline is a joke about two different ratios.** The poor solution costs twice the minimum. The toy dealer halves preparation work counted in cards. Neither establishes a twofold reduction in elapsed time. A speed measurement would need its own workload, stopping rule and measurements. Keep it separate from this trace.

The equivalence claim needs a boundary. With a fixed list, pure preparation, identical starting state and the same turn budget, each dealer offers the same next eligible card at every requested position. Equal offers give equal scores and the same stop or continue decision. Induct first over requests within a turn, then over turns. This argument would need revisiting if preparation had visible side effects, order changed while reading, or a deadline let one search take more turns.

### Try it

From the [article research directory](../../README.md), with Node 24 and no packages:

```text
node evidence/search-order/cards.mjs
```

[Source](cards.mjs) · [Recorded output](results.txt). The price table checks each evaluated score. The two dealers share the consumer. The run compares 72 pairs of traces across six orders, three starts and four ceilings. It checks scored values, moves, stopping and the best card, including a rejected prefix and an exhausted list. These are bounded executable checks. The induction arguments above are by hand. This exercise implements a simple fixed ceiling and makes no claim to reproduce another solver's acceptance policy.

## Seven questions for one green test

| Obligation | Ask for | What could still go wrong? |
| --- | --- | --- |
| Scoring correctness | Compare every evaluated price with an independent calculation. | An unseen card generates no failing price check. |
| Behavioural equivalence | Compare observable prefixes and exhaustion at equal work budgets. | Both dealers can preserve the same omission. |
| Candidate coverage | Record which eligible cards were actually priced before the cut. | A list containing all three cards can yield just two across the run. |
| Fairness | Under stated progress assumptions, will a continuously eligible card eventually be examined? | M waits forever on the uncapped second path. An eventual turn might also come too late for a budget. |
| Termination | Bound work per turn and turns, assuming each operation finishes. | The capped search stops without finding the minimum. |
| Computational efficiency | Distinguish preparations, evaluations, requested bytes, peak memory and elapsed time. | A consumer that reads everything may save little time. |
| Solution quality | Compare the best result with an exact answer, valid lower bound or agreed tolerance. | A feasible result can cost twice the known optimum. |

## Diagrams and exercises for the next draft

1. **The unopened card.** Draw the three prices left to right. Underneath, show two lines of moves with the same starting coin. Let the reader swap M and R in the reading order. Keep the best price beside the moving coin. Leave M visibly on the table when it receives no visits.
2. **Two dealers.** Draw one turn with two prepared cards above a single prepared card. Mark the first handoff and fade the unused card. Put preparation and scoring counts on separate axes. If a timing panel is ever added, give it its own workload and denominator.
3. **Change the threshold.** Keep L R M and allow at most three. Predict the first refusal, the first move and the next full scan. R is refused, M is taken, then both endpoints are refused. Why would this remedy fail on a landscape that needs a temporary increase?
4. **Try to prove fairness.** Rotate the first position of a stable list of three distinct cards after every visit. If every visit reaches the first eligible offer, a continuously eligible card is examined within three visits. Advance instead on a global clock and visit only every third tick. Can you arrange for M to wait forever?
5. **Challenge the checker.** Delete the comparison with the exact minimum. Which remaining assertions could still pass? Then start at L and swap M and R in the lazy dealer's list only, at ceiling four. A set comparison misses the change. Comparing the first requested card exposes it.

## Where it belongs

After the [two-truck proof](../../CLAIMS.md#p1), ask whether a correct test for a proposed loading guarantees that the planner will propose one. [B1](../b1/README.md) restricts what can be generated. Here the generator has the right card and the consumer stops early. The [empty warehouse](../../../formal-methods/empty-warehouse.md) loses an obligation before search. The [route checker](../../../formal-methods/route-checker.md) and [verification pipeline](../../../formal-methods/verification-pipeline.md) ask who would detect a bad result. The [Flink example](../../../formal-methods/flink-39330.md) asks how often the interesting state was reached.

[Design for incrementality](../../../design-for-incrementality/README.md) asks what must survive a cheaper update so the next input still gets the right answer. Here the [same continuation test](../../../design-for-incrementality/OBLIGATIONS.md) asks whether the next request still sees the same candidate. Preserving that answer is valuable. Whether the search asks enough questions is a separate obligation.

[Possible guidance for future review](review-questions.md) stays separate from the article and the maintained skills.
