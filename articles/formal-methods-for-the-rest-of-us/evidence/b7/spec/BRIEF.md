# B7 · Questions before choosing a function

Frozen research inputs · 2026-12-31 UTC · base 4bda60186790c81cb4af5015c0a4c81898f91db2. These examples draw on earlier trial results. This is a retrospective simulation of early clarification. No implementer or dispatcher supplied new answers.

## Which question is open?

[The rule](../../../two-trucks/RULE.md), lines 1–5, governs this exercise’s existing feasibility task. Two identical initially empty trucks make one trip each. Each may carry up to q pallets. All four quantities are positive integers. A whole order must travel on one truck. Either truck can stay empty. Return true exactly when a loading exists. Ignore other constraints. That fixes W below.

The [preliminary draft](../../original/All-ten-bugs.md), “What would we do with a yes?”, asks about a shortlist and a promise. It supplies the hypothetical planning conversation. Neither it nor the [candidate](../../../two-trucks/dispatch.py) grants permission to promise. The [B3 alternatives](../../b3/README.md) and [B6 release control](../../b6/README.md) supply variations to test. No alternative supersedes the rule.

## Proposed acceptance scenarios

Imagine the request “Tell the dispatcher whether we can take these orders.” Fix three orders and two trucks with the same capacity. Release is an additional synthetic yes/no fact. It affects only P and R. Each column represents a separate question, even when its answers coincide.

| ID | A yes means | Predicate |
| --- | --- | --- |
| S | Shortlist for planning | Every order fits individually and total ≤ 2q |
| W | A whole-order loading exists | Some assignment of the three orders to trucks respects both capacities |
| P | Permit a whole-order commitment in this exercise | W and release |
| F | Some loading exists if any order may be split into whole pallets | Total ≤ 2q by the B3 construction |
| C | A split loading exists and the order-size cap is met | F and every order ≤ q |
| R | Permit a split-order commitment in this exercise | F and release |

[Cases](cases.csv) freeze the predicted answers, including two controls. The first three are intended to distinguish all meanings distinguishable by Boolean results. The [SMT definitions](readings.smt2) encode the proposals without selecting an interface. Test all pairs, check whether fewer examples could do as well, and try removing the release input or excluding oversized orders. At 5,6,6 with q = 10 check whether one bit can both admit every screen pass and guarantee whole-order loading. Try changing each obligation separately.

No example constitutes an owner decision. If a reader has a different rule, record the missing constraint before revising the cases.
