# Research backlog

Research tasks, ordered by when the question can first influence a decision. Each row proposes a small, reviewable deliverable. B1 and B2 each have a completed trial. The remaining trials are open.

| ID | Ask the agent | Evidence to bring back |
| --- | --- | --- |
| B1 | Which inputs does the rule allow that our generator never emits? | Compare the written domain, validation and generator predicates. Run with and without the individual-fit restriction, count excluded cases and retain a smallest mismatch. Check ties and oversized orders in each position. Extends D4. [Completed paired trial](evidence/b1/README.md) with count checks and minimal witnesses (D6–D7). |
| B2 | Given only RULE.md, how would you decide this for tiny inputs? | Freeze a fresh session’s interpretation, code and tests before showing any other files. Record inputs and exposure, compare on a held-out grid, shrink differences, then have a human resolve disputed readings. [Completed one trial](evidence/b2/README.md). Both references agreed. Shared assumptions recorded, H2 remains open. |
| B3 | Which way does each implication run? | Write screen, feasibility and promise separately. Seek counterexamples in both directions. Require a loading for a positive feasibility answer. Repeat P1 with splitting allowed and state exactly what may split. |
| B4 | What should make this proof fail? | Beyond D4, remove a distinct partition and change a boundary to strict. Predict outcomes first. Check premise satisfiability and surviving equivalent edits. Feed unknown, missing queries and wrong models to a disposable checker. Retain the matrix of expected and observed failures. |
| B5 | Which two requests look identical at the API but demand opposite decisions? | Reproduce P2 before adding fields. Search for collisions after adding the minimum, recording bounds and exact loadings. A failed bounded search leaves sufficiency open. |
| B6 | Who guarantees each input, and who acts on the answer? | Trace one synthetic order from units and grouping through validation, generator, summary and planner to shortlist, commitment and cancellation. Mark each assumption checked, promised by a named role or unresolved. Show which consumer breaks when it changes. |
| B7 | Before coding, which example would settle the meaning of “can take”? | Give a dispatcher the 5,6,6 case under screening and commitment. Record the decision owner, permitted action and unresolved constraints. Write competing predicates and acceptance scenarios before selecting an interface. No invented stakeholder answer. |
| B8 | At what cost did an earlier question change a decision? | Compare matched tasks with ordinary review, agent-assisted review after implementation and agent-assisted specification work first. Rotate order and reviewers. Log human minutes, model and compute cost, follow-up, false alarms, missed seeded defects and rework. Independently adjudicate useful findings. Report ranges, null results and break-even assumptions separately from O2. |

## Opportunities for anonymised examples

Only synthetic proposals are listed here. Keep source records private. Before drawing from actual experience, follow the repository’s upstream-knowledge process and obtain separate authorisation for a freshly reconstructed handover. Never include private code, logs, screenshots, identifiers, distinctive combinations of facts or renamed customer data. Review for re-identification and permission before inclusion. If a safe reconstruction is impossible, omit it.

* **Routing (O1, B1).** Invent three stops with direct time 9 and two legs of 3 each. Define whether passing through a stop is legal. Compare exhaustive itineraries against a shortcut using direct time as a lower bound. Pair with a metric control. This would test a mechanism without claiming to reproduce an incident.
* **Audit history (B5–B6).** Invent two event histories ending at the same balance, one with an explicit reversal. Ask whether the summary can answer “was anything reversed?” Supply the events and a reader that checks the distinction.
* **Retries (E2, B7).** Give two equal totals different receipt IDs, then replay one ID. Compare a fresh distinct-ID sum with an update that retained only the total. State the identity and retention rules. Treat this as a bridge to the previous article, not independent evidence of economic benefit.

For each candidate keep a tiny rule sheet, synthetic fixture or seed, one command, expected and actual output, a negative control and a statement of what would falsify the proposed lesson. Link the resulting evidence to a new register entry before using it in prose.
