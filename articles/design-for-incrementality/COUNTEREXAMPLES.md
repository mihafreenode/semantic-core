# Six short failures in the warehouse

Second edition, AI-generated under human direction. **Human review is pending.** See [the revision history](CHANGES.md) and [third review decisions](CHANGES.md#third-review-decisions).

## Reproduce

From the repository root with Node 24, run `node --test articles/design-for-incrementality/witnesses.test.mjs`. To inspect both branches, including all intermediate states, run the following from the article directory.

```sh
node --input-type=module -e "import {machines,pair} from './witnesses.mjs'; for (const name in machines) console.log(JSON.stringify({name,...pair(name)}))"
lean -DwarningAsError=true proofs/Tickets.lean
```

[Release instructions](README.md) include all dependencies. The release step checks the kernel proofs, compares the emitted prefixes, builds the page, checks both SVG layouts and opens the offline page without JavaScript too. No original system, external log, fixture download or configured database is required. The published diagrams run no code.

## Evidence and correspondence

The first five questions and action sequences follow a prior private experiment step for step. We adapted them to a fictional warehouse. The models, proofs and replays here were written for the article and use only synthetic inputs. They require no access to the prior implementation. The traces were selected in advance. Search checks minimality under the public action count, which does not establish minimality under other metrics. This is one family of examples and gives no failure rate for any deployed system.

The sixth case isolates a reader position surviving replacement of the view. Its two distinct receipts are a fresh example. The separate four-record observation is described below.

The initial view is empty. Each edge represents one offered record, one attempted transaction, or the named administrative action. State includes the stock row, receipt register and position. The caller can also observe a calculation count, confirmation or response. Source generation is part of the world. The diagrams project the fields relevant to each claim. Two states can look alike when the drawing omits a field that differs.

One-based tickets use the inclusive end of the completed prefix, with zero denoting empty. The page uses zero-based offsets and an exclusive end. In the dense case, ticket 1 is offset 0. The stored number is unchanged when both conventions move together. If the record labels stay zero-based instead, an inclusive last offset becomes an exclusive end one larger. Empty has no last offset. Lean checks both conversions in `sameCut` and `sameLabels`. Neither converts a highest observation into a completed prefix. A sparse source needs its own next-position rule.

| Section and theorem | Failure tested, shortest path and comparison | Boundary |
| --- | --- | --- |
| Correctness · `lostIndex` | Read R17, retain only the stock row and position, read R17 at a new position. The third action gives 24. Keeping the ID gives 12. | The missing ID already breaks the invariant on the second action. The theorem minimises time to overcount. Removing the register deliberately violates the full checkpoint contract. |
| Frontier · `falseReply` | Offer the second record first, then the first. The reader advances past the visible first receipt and answers that it was covered. In-order delivery counts both. | The first jump already makes the prefix claim false. The predicate requires the false reply too. Each offer occurs at most once. The normal dense SQL guard rejects the jump. |
| SQLite · `repeatedCall` | Calculate and abort, then resubmit the same ticket successfully. Two calls leave one committed addition. Committing first filters the next submit. | The counter lives outside the transaction. The experiment uses a separate SQL function and explicit rollback. The two calls are for one fixed input, not two copies at distinct offsets. |
| Recovery · `wrongRecord` | Read A’s first entry, then switch to B with the old checkpoint. B requires R42 while the register contains R17. Invalidating on change leaves an empty view ready for a rebuild. | The essential mismatch is between the old and current record at one position. Changing the ID while holding the quantity fixed preserves the mismatch and masks it in the balance. No claim of an immediate monetary or quantity difference. The switch is simulated. A third offer shows the skip or, after invalidation, the correct rebuild. |
| SQLite · `historicalOnly`, `replyInsufficient` | Commit and acknowledge in a single action. Clear the view including the register and cursor, retaining the caller’s reply. Inspecting instead preserves the row. | The test observes the interval before catch-up. A third action resubmits the fixed input. There is no separate journal in this harness. This is neither loss of the source nor evidence that a reader actually saw an unready view. |
| SQLite · `healthyButWrong`, `progressInsufficient` | Read R17, clear the view under the worker, read R42. Stopping before clearing and restarting adds a replay of R17. Both report frontier 2, lag 0, running and zero errors. Only the restarted worker has both IDs and 24 boxes. | The shortest trace targets the final misleading readings. A reset is one action between commits. The worker that survives it breaks the checkpoint ownership assumption. |

## What survives a live reset

The fixed log is R17 then R42, twelve boxes each. The volatile next offset and the durable exclusive frontier start at zero. Both branches use the same deliberately permissive writer. It atomically publishes the receipt with the offered offset plus one. Simply incrementing the old stored frontier would leave a different reading. The restart action stops the worker, clears the view and reloads the cursor before another read. The live reset clears exactly the same durable state but leaves the reader at offset one.

Lag here counts the unread positions suggested by the stored frontier. The harness stops on its first rejected write, so running status and error count come from one flag. The independent alternative at the mismatch calls the article’s guarded `commitOne` with offset one. It rejects the operation and rolls back. SQLite supplies durable state only. The reader and status reporting belong to the harness.

In `progressInsufficient`, two reachable views share the four readings. Only one contains both IDs and the expected stock. A decision based on the readings alone must give the same answer for both. Looking at earlier samples, checking the contents or preventing a stale write changes the question. No theorem here establishes a recovery protocol for concurrent writers.

The follow-up about a replacement journal is a separate SQL test outside the 110 prefixes. Both journals start with R17. At offset one the old journal supplies R42 and the replacement expects R89. [The Lean examples](test/ticket-contracts.lean) check the positions and IDs. [The SQLite test](witnesses.test.mjs) submits the stale receipt to the replacement with the matching offset. The guard accepts it and even the balance matches. Comparing receipt membership exposes the error. The identity check is engineering advice and is absent from this position-only transaction.

A separate Kafka and PostgreSQL exercise compared a live reset with stopping before replacement and starting a fresh reader. Each began with three records. After a fourth arrived, final samples agreed on position, zero lag, running and no current error. Only the fourth record remained in the live-reset view. All four were present after restart. Reset under a running reader was unsupported. The available record documents one paired run. This is empirical evidence from a particular setup. The original implementation and runtime are outside this repository. The public reproduction covers the warehouse example alone.

## How the checks can disagree

* [JavaScript](witnesses.mjs) explores enabled paths in breadth-first order, counting one edge per action without merging states. [The renderer](trace-svg.mjs) draws the first failing path and a control aligned at the final state, sharing the initial transition where applicable. A text equivalent uses the same states.
* [Lean](proofs/Tickets.lean) separately represents the two memberships as flags. `FirstFailure` requires a reachable bad state and excludes every shorter enabled path. `sound` inducts over the budget to connect a finite traversal to arbitrary lists of event names. `certify` combines that result with a successful concrete witness. Each theorem checks that instance by reduction. The search order does not establish a unique witness, minimum number of faults or minimum input size.
* [The release check](test/release.mjs) compares the full prefix trees through depths 3, 2, 2, 3, 3 and 4 for restore, gap, attempt, replacement, confirmation and live reset, respectively. It compares all 110 labelled prefixes, including the six roots, both memberships, balance, frontier, counter, generation, remembered confirmation, coverage response and failure bit. The 19 live-reset prefixes also include the reader position, halt flag and lag. This is bounded agreement between programs. The kernel proofs apply to Lean's specified machines.
* [SQLite](witnesses.test.mjs) executes all 110 enabled prefixes within those bounds, each from a fresh in-memory database, and compares the observed fields with the search. It exercises additional controls after the shortest traces. Deliberate fault injection and the alternative cursor and reducer implementations are confined to tests. SQL behaviour is observed, not proved by Lean. The diagram and text correspondence still require human review.

SQLite computes the durable fields in the test database. Journal choice, acknowledgements and coverage replies are supplied by the harness. They can share mistakes with the JavaScript model. The replay check exercises `read → read → invalidate`, where the previous coverage response must be cleared with the old generation.

For the confirmation panel, `historicalOnly` establishes the shortest path to a retained confirmation with the row gone. The separate `replyInsufficient` theorem uses both branches. The same reply survives in both runs, so a decision based only on the reply must be wrong in one run. This result is limited to that observation. An extra status check or an explicit guarantee against clearing the view changes the question.
