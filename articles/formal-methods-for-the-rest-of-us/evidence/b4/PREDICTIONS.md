# B4 predictions before execution

2026-12-31 UTC. Base daa3fa86c100a59c6dd2224c50d4a3ca62384dfb. The investigator has read the [model](../../two-trucks/proof.smt2), [wrapper](../../two-trucks/verify.py), [replay](../../replay.py) and earlier findings. These are directed sensitivity tests. Each row starts afresh.

For query 4 isolate the positive domain and relevant definitions. Check the premise alone, then search for a disagreement. Compare each side separately with its unchanged meaning over the full positive domain. S means sat and U means unsat. A drift column asks whether that side can change anywhere, ignoring the extra premise.

| ID | Change | Premise | Disagreement | Repair drift | Pack drift |
| --- | --- | --- | --- | --- | --- |
| base | None | S | U | U | U |
| mirror | Drop only ab versus c | S | U | U | U |
| partition | Also drop c versus ab | S | S | U | S |
| empty | Drop both all-on-one choices | S | U | U | U |
| strict | Require the smaller pair to be strictly below capacity | S | S | S | U |
| masked | Same strict repair, exclude equality of smaller pair and capacity | S | U | S | U |
| impossible | Same strict repair, add q ≤ 0 | U | U | S | U |
| shared | Strict capacity on every truck in both repair and pack | S | U | S | S |

Hand probes in (a,b,c,q) order. Expect (1,1,2,2) to expose the missing partition and (1,1,1,2) to expose strictness. Expect the latter to be excluded by both additional premises. A positive premise check alone should miss the masking case.

For the six-query run, predict that replacing query 4 with a repeat of query 3 or making its premise impossible preserves all statuses and the recorded models on the pinned CLI. Deleting query 4 should fail both wrapper and exact transcript comparison. A separate source-identity check should flag all three changes.

For injected stdout, predict both checks accept the baseline and reject a substituted unknown, a missing status, an extra status and a solver error. Predict the wrapper alone accepts a wrong query 1 tuple, a wrong query 6 Boolean, absent model lines and harmless whitespace changes. A witness-aware check should accept harmless whitespace and reject all malformed or false responses. No stdout-only check can establish which question produced identical output.
