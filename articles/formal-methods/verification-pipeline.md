# The verification pipeline

*Formal Methods for the Rest of Us* · Local research notes · AI-generated, human-directed · Unpublished

A proof can still pass after the most important sentence has been deleted. What would make the build fail?

## An experiment for the reader

A sorter promises two things. The output is in ascending order, allowing ties. Every value occurs exactly as often as it did in the input.

Try the input `[3, 1, 3]`. Check the two promises separately.

| Output | In order? | Counts preserved? |
| --- | --- | --- |
| `[1, 3, 3]` | Yes | Yes |
| `[1, 3]` | Yes | No |
| `[3, 1, 3]` | No | Yes |
| `[1, 1, 3]` | Yes | No |

Keep the first row as the positive control. The next two break one promise apiece. The last defeats a tempting shortcut, checking only that the length stayed the same.

Now delete the requirement about counts. Even a perfectly sound prover could establish the remaining order property for a sorter that discards duplicates. A replay that merely asks whether every submitted proof succeeded could report success.

Keep a deliberately faulty sorter that drops repeated values. It should pass the order check and fail **because the count changed**. A syntax error, timeout or unrelated failure gives no evidence that the check can see the missing second copy of 3. Then remove the count requirement on a disposable copy. The pipeline should flag the missing requirement or the unexpected success of the faulty sorter.

The table is an original bounded exercise, evaluated locally. The proof and replay steps are proposed experiments. The reviews below concerned different work.

## What the reviews actually established

| Stage | Recorded outcome | Limit |
| --- | --- | --- |
| Original replay | Reported success on **6 of 8** deliberately broken cases | Six false successes are identifiable. The detailed table has seven rows, one grouping alternative edits. The full eight outcomes cannot be reconstructed individually from it. |
| Replacement | Caught every fault in its own self-test | A fresh review tried a different set. |
| Review of the replacement | **5 of 16** mutations passed. The other 11 were detected. | Five examples exposed four kinds of weakness. Two changed the scope of a claim in different ways. |
| Corrected replay | Detected every fault in the expanded self-test | A selected regression set. The record describes no fresh focused review of the final corrections. |

These are reported trials checked against review records, changes and self-test definitions by inspection. They were not rerun here. The sets differ. Comparing the fractions as failure rates would imply a common sample that the reviews never used.

The first replay could accept expected text despite failed execution, a missing or weakened theorem, an unsupported proof step, an imitation of the expected answer, or a negative control that failed for the wrong reason. Its replacement checked more of the evidence. It could still overlook an assumption, miss a restriction that made a claim narrower or even impossible to exercise, accept a canned result, or run a shorter list of checks without complaint.

The reviews exposed gaps in what a successful run established. They did not refute the original mathematics. A proof covers its actual statement under its actual assumptions. A replay also needs evidence that the intended statement survived, the intended work ran and the expected checks were all present.

## Candidate guidance for architecture review

Extend the existing [evidence completeness question](../../docs/architecture-skill-direction-2026-12-28.md) when a verification result drives a decision.

1. Keep the agreed obligations and expected checks independently reviewable. Compare their identities and content, since a count alone survives a substitution.
2. Run an unchanged baseline. Change one thing on a copy. Confirm the change took effect, check the exit status and require the expected diagnostic.
3. Mutate the specification, the evidence producer and the list of checks as well as the product. Keep surviving examples with their original results. Have a fresh reviewer try changes the self-test author did not anticipate.

## Suggested article sequence

Open with [the empty warehouse](empty-warehouse.md). Two algorithms can share one mistaken assumption. Then remove a requirement from the sorting exercise and ask why the pipeline is still green. Finish with [the route checker](route-checker.md), where the implementations, reference model and qualification check each get something wrong. Ask readers to settle each disagreement from the contract before counting votes.
