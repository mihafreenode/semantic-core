# Search and early stopping · possible review questions

Research proposals only, 2027-01-01. No skill or acceptance criteria changed. [Worked example](README.md)

## Architecture

When moving from materialising a collection to consuming a prefix, identify what the next request must observe. Include order, ties, duplicate handling, exhaustion, cancellation and effects of work skipped. Where an operation can resume, ask which position, input snapshot and policy state have to survive. Compare at the same logical cut before making a claim about a deadline. This could extend [design for incrementality](../../../../.agents/skills/architecture/incrementality.md) if another use justifies it.

## Verification

A possible prompt for [choosing a check](../../../../.agents/skills/change-assurance/checks.md) when a heuristic supplies the answer:

- Measure distinct candidates generated, reached, evaluated and accepted. Can one persistently eligible alternative be skipped indefinitely? State which unit advances a fairness argument.
- Reorder the same alternatives while holding scores and initial state fixed. Compare the returned best with an independent tiny exhaustive search. Treat sensitivity as evidence to investigate. Claim a defect only against a governing guarantee.
- For an optimisation, compare the consumed trace at equal work and solution quality at equal time separately. Include early stopping and a full scan. Keep allocator diagnostics separate from paired timings. A time limit can change the number of moves even if every matched prefix agrees.

Try the prompt on another search task before changing shared guidance. A system that promises an arbitrary feasible answer may have no fairness or optimality obligation. Ask the owner which outcomes would change a decision.
