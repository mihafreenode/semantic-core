# Who checks the route checker?

Local research notes for *Formal Methods for the Rest of Us*, 2027-01-01. AI-generated, human-directed. Unpublished. The example is invented from scratch. It illustrates the reasoning behind an anonymised case study.

## What was worth keeping

Two implementations can agree on the wrong answer. They can also agree on a correct answer that a reference model rules out. The qualification check needs testing in both directions. In the case reviewed, it rejected permitted changes and accepted deliberately corrupted reports. The latter were probes of the checker, never observed outputs of the implementations.

The original counterexamples survived the corrections. That makes it possible to ask what changed in each comparison and why an outstanding difference with the model could be justified. A final tally of passing tests loses that information.

## A case the reader can settle on paper

Return **any cheapest directed path from S to T and its actual cost**. These are all the arcs.

| From | To | Cost |
| --- | --- | ---: |
| S | T | 6 |
| S | A | 1 |
| A | T | 3 |
| S | B | 2 |
| B | T | 2 |

Follow each outgoing arc from S. The direct path costs 6. Via A the sum is 1 + 3. Via B it is 2 + 2. That exhausts the possibilities because A and B each have just one exit, to T. Two answers satisfy the promise.

One planner minimises hops. The other stops as soon as it discovers T while scanning the outgoing arcs of S, before exploring either intermediate vertex. Both return the direct path at 6.

Now suppose the planners are corrected. One returns the path via A at 4 and the other the path via B at 4. A formal reference model defines the allowed set as the singleton containing the alphabetically first minimum. Its executable version enumerates the paths and picks A. **Returning A is fine. Requiring everyone else to return A rules out a valid answer.**

The checker compares just the submitted path with that first minimum. Try these four submissions.

| Submitted path | Reported cost | Actual cost | Contract | Original checker |
| --- | ---: | ---: | --- | --- |
| S → A → T | 4 | 4 | Accept | Accept |
| S → T | 6 | 6 | Reject | Reject |
| S → B → T | 4 | 4 | Accept | Reject |
| S → A → T | 9 | 4 | Reject | Accept |

Both controls in the first two rows pass. Change only the intermediate vertex in the positive control and the checker rejects a tie. Restore A and change only the price and it accepts a lie.

Keep both minima in the reference. Check the submitted endpoints and arcs, sum their costs, then require that sum to equal both the reported cost and the minimum. If the contract owner requires alphabetical precedence, the B verdict changes. The fabricated price still fails.

## What the evidence buys

- **Bounded modelling** exhausts the three paths on this graph. Four submissions sample the possible reports. Even exhaustive path enumeration leaves infinitely many possible false integer prices.
- **An executable reference model** makes a reading of the rule repeatable. Its tie policy is an assumption we can inspect. A model that omits a case has given no answer for it.
- **A formal proof** establishes a stated property under its assumptions. Even a proof that a planner always returns a minimum would leave the reported price unchecked unless the theorem covers it. No general correctness proof is claimed here.
- **Empirical qualification** records what particular versions did on particular inputs. A local enumeration reproduced the two faulty planner results and all four checker verdicts above. The underlying case was checked against preserved results, rule changes and regression tests by inspection. Its runs were not repeated here.

## A question for the architecture skill

The [architecture direction](../../docs/architecture-skill-direction-2026-12-28.md) already places verification independence under evidence completeness. A useful addition when [full recomputation serves as an oracle](../../.agents/skills/architecture/incrementality.md) would be to ask **what valid difference must the checker tolerate, and what single wrong field must it catch?**

Before changing anything, save the input, rule version, original outputs and first disputed step. Mark injected errors separately. Identify shared assumptions, fixtures and comparison code before counting independent sources. Derive the permitted answers from the rule for that step. If the rule is silent, preserve the competing readings for its owner. Replay the originals alongside the correction and explain every remaining difference. Keep the old expected failure reproducible even when the new run passes.
