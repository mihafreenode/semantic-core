# B7 · Which question should the software answer?

**Preliminary research · 2026-12-31 UTC.** [Frozen brief](spec/BRIEF.md) · [Unanswered dispatcher worksheet](DISPATCHER.md) · [Experiment](questions.py) · [Results](results.txt)

Two empty trucks have ten spaces each. Someone asks whether we can take orders of five, six and six pallets. **Can we put them on the planning shortlist? Can we promise that each order will travel whole?** A shortlist can admit the shipment. No two orders fit together, so no whole-order plan exists. A split plan can put five pallets from the first six with the five and send the remaining pallet with the other six.

The [written rule](../../two-trucks/RULE.md) already asks for whole-order feasibility. Its answer is no. The question worth settling earlier arises when the [draft](../original/All-ten-bugs.md) asks what an operator does with that answer. The experiment explores a hypothetical new request using six explicit interpretations. It does not reopen the written rule or adopt a business policy.

## Can one bit satisfy both promises?

Call the shortlist condition S, whole-order feasibility W and a proposed Boolean answer Y. Consider two separately plausible obligations on that answer.

| Proposed obligation | Formula | Allowed answer for 5,6,6 |
| --- | --- | --- |
| Admit every shipment passing the screen | S implies Y | Yes only |
| Every yes guarantees a whole-order loading | Y implies W | No only |
| Impose both on the same bit | S implies Y and Y implies W | Neither |

The runner checks that the case itself is possible, then tries each bit under each obligation separately and together. Removing either obligation restores a possible answer. Combining both would require S to imply W. This one shipment disproves that implication. The conflict belongs to the proposed combined contract. The original task has a consistent answer. Each one-way obligation alone also leaves other cases underspecified.

## Three cases to take to a conversation

The [cases](spec/cases.csv) and [predicates](spec/readings.smt2) were committed in 2a0842d before running this comparison. The table gives model predictions. The final two rows are controls.

| Orders at capacity ten | Released | S shortlist | W whole | P whole commitment | F split | C capped split | R split commitment |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5, 6, 6 | Yes | Yes | No | No | Yes | Yes | Yes |
| 1, 1, 11 | Yes | No | No | No | Yes | No | Yes |
| 5, 5, 6 | No | Yes | Yes | No | Yes | Yes | No |
| 5, 5, 6 | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| 7, 7, 7 | Yes | No | No | No | No | No | No |

S checks individual fit and fleet total. W considers assignments up to swapping trucks. F allows optional splits at whole-pallet boundaries, using the [B3 total-capacity argument](../b3/README.md). C additionally caps each order at one truckload. P and R require release alongside W and F respectively. Release is the invented [B6 control](../b6/README.md), with no asserted real-world authority.

The first three rows separate 14 of 15 pairs of readings. Drop the first and W becomes indistinguishable from S and C on the remaining two. Drop the second and F merges with S and C. Drop the third and the commitments merge with the corresponding feasibility answers. Comparing the held and released controls fixes every numeric input while P and R change. A function of the four quantities alone cannot decide either commitment under these proposals.

**No shipment separates S from C by a Boolean answer.** Both reduce to the same inequalities. Yet a yes from S permits shortlisting even when no one has proposed splitting. A yes from C asserts that a split-permitted plan exists within a separate size policy. Ask what the operator may do and what evidence they need. The same truth table cannot settle that question.

## How small can the example set be?

Z3 considered all 64 possible six-bit answer rows over positive, unbounded integer inputs and both release values. Seven rows are attainable. Separate pairwise queries check whether any input can make each pair differ. The runner compares those results with the attainable rows, then exhausts the subsets of one, two and three distinct rows. Repeating an answer row adds no distinction.

No single row or pair of rows covers all 14 distinctions. Three of the 35 three-row sets do. Five distinct Boolean behaviours require at least three examples because two examples supply only four possible two-bit signatures. The first three cases attain that bound. This is a minimum **for separating these candidate predicates by fixed yes/no examples**. It says nothing about the minimum number of stakeholder questions, completeness of the candidates or correctness on untested requirements.

| Imposed input assumption | Pairs still distinguishable out of 15 | Groups that always agree |
| --- | ---: | --- |
| Positive quantities, either release value | 14 | S C |
| Each order fits individually | 12 | S C F |
| Release always present | 12 | S C, W P, F R |
| Both restrictions | 8 | S C F R, W P |

Each restricted domain was checked for satisfiability first. These are restrictions on the questions sent to the solver. As in [B1](../b1/README.md), a convenient fixture can silently remove the very disagreement we need to see. Always supplying release differs from leaving it unknown. The latter has no defined policy here.

## What to settle before selecting an interface

These are proposed decision owners to consult. No dispatcher or policy owner has confirmed an action. No interface was selected.

| Decision and suggested owner | What would change |
| --- | --- |
| Dispatch lead and operator · Is yes permission to queue, a claim of feasibility or authority to confirm? | A queue result can leave planning open. If both queueing and loading matter, represent them separately or distinguish pending planning from confirmed feasibility. Never copy the screen into an exact whole-order decision. |
| Fulfilment owner · May a pallet cross to another truck within an order? Is a separate size cap required? | W needs an assignment of whole orders. F and C can use pallet allocations. If a plan must be shown, retain order identities and allocations. A Boolean suffices only for the existence question. |
| Booking or release owner · What authorises commitment, and what if the evidence expires or is missing? | P and R need release evidence or a lookup beyond the four numbers. No automatic default was chosen. A loading alone cannot establish release. |

Use the [worksheet](DISPATCHER.md) to record actual answers independently. Ask a reviewer to challenge each proposed rule against its source and examples before treating it as agreed. A policy outside these six requires a fresh predicate and distinguishing case.

## Replay and limits

From the article research directory use Python 3.10+ and Z3 on PATH as in [setup](../../EXPERIMENTS.md). The recorded run used Windows, CPython 3.12.14 and Z3 4.13.4. No application implementation is imported.

    python -B evidence/b7/questions.py

Compare stdout with [results.txt](results.txt). The bit order is S W P F C R. Each CSV row must be satisfiable and any departure from its expected vector unsatisfiable. Solver errors, unknown results and missing answers fail the run. The two enumeration strategies share the predicates and Z3. They do not independently verify the solver or the translation from prose.

This is a retrospective exercise built with knowledge of B1–B6. It demonstrates how to expose a contradiction and a missing input before choosing an interface. No stakeholder interview, live implementation, timing comparison or cost study took place. H1 remains open for B8.
