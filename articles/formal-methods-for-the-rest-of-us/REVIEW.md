# B1–B8 · Independent challenges and decisions

**Review 01 · 2026-12-31 UTC · target 66306046a78262e3dd980f4d9aaa0581b21d8858**

[Reviewer records](evidence/review-01/REVIEWERS.md) · [New controls](evidence/review-01/controls.py) · [Recorded results](evidence/review-01/results.txt) · [Claims](CLAIMS.md)

**Keep the packing arguments. Narrow the economic story.** The most consequential counterexample to the apparent B8 advantage is already in B7. Five well-chosen examples can catch five of the six seeded defects. With that baseline the stored design review adds no new detection and the code review adds one. Earlier discovery might still matter. The experiment never measured what it saved.

Three fresh same-family Codex sessions reviewed the same revision without inherited conversation, each with a separate brief and read-only access. They had access to the conclusions under test. They were independent of the preceding conversations, with no claim of independent training, blind derivation or human peer review. The coordinating session knew the earlier work, reran the transcripts and decided the dispositions below. Severity describes the risk of misreading the evidence for a future article.

## R1 · Medium · Which baseline buys the apparent benefit?

**Accepted. Qualify D20 and any use of O2 or H1.** The original [B8 protocol](evidence/b8/design/PROTOCOL.md) answers its specified comparison. It cannot establish the advantage of an agent over ordinary review or over using the earlier examples. Recompute target labels per task, keeping the same stored reports.

| Inputs used as examples | Seed IDs caught | Added by design reports | Added by code reports |
| --- | --- | --- | --- |
| Original five, released | C D H | A B | A B G |
| Original five plus first three B7 cases | A B C D H | None | G |
| Five with two replacements | A B C D H | None | G |

For the equal-count check, replace (2,3,4,10) and (8,8,8,10) with B7’s released (5,6,6,10) and held (5,5,6,10). The first exposes A. The second exposes B and D. The remaining examples retain C and H. This is post hoc selection with knowledge of the seeds. It gives no fair estimate of how often anyone would choose those examples unaided. Creating and labelling cases costs effort, even when replay needs no new reviewer call.

Reusing the original B1 cube, adding a true release flag catches every seed except B. Exercising both release values catches all six. This requires known expected answers and 20,000 inputs per task. It is an oracle-assisted control, not a free baseline or evidence that enumeration scales.

Under the original [cost assumptions](evidence/b8/README.md#a-break-even-calculation-to-reuse) applied to either five-detection baseline, five baseline triage events become five with ideal early repair or eleven with code review. The extra cost of design review becomes H − 4D. Code review costs H + 6T − L. With H = 12, T = 1, D = 0 and L = 6, both cost twelve extra equivalent minutes. The original code-review tie disappears. These are hypothetical differences against a changed comparator. No human minutes, model fees or rework were measured.

## R2 · Medium · A changed judge question can pass replay

**Accepted. Keep D21 for the inspected records.** The [original scorer](evidence/b8/pilot.py) extracts the expression in each judge prompt but checks outputs against its own Python translation. Removing G’s exception from the judge prompt would make the reported rejection of (1,1,7,7) wrong. The original scorer still returns the same findings. This repeats the B4 lesson about losing a question while retaining its answer.

The [review control](evidence/review-01/controls.py) compares the syntax trees of all seven recorded judge expressions with the frozen implementation prompts, normalising the release variable name. All match. The in-memory G change fails that comparison. This check is separate from the historical scorer. It still relies on the task mapping and human-readable translation between expressions, code and prose. It cannot authenticate what an agent saw.

## R3 · Medium · Timing of discovery is distinct from review skill

**Accepted.** Both stages found every visible defect in these mixed messages. G exists only in code and escapes the original examples. It accounts for the entire detection difference between assisted workflows. A reviewer saw both correct and faulty versions of related conditions in adjacent tasks. Reversing task order does not remove that cue. The pilot cannot estimate comparative reviewer ability, separate the effect of format from stage, or measure ordinary human performance. For a future [field study](evidence/b8/FIELD-STUDY.md), isolate matched variants across sessions, include a predeclared stronger example baseline, and count the effort to construct it.

## R4 · Low · Correct provenance and quantifiers

**Accepted.** B4’s (1,1,1,2) is a hand probe derived from the inclusive constraint. The rule contains no worked example. P3 allows the planner to choose which order to divide. Permission to divide only a predesignated order is weaker. With (1,1,4,3), permission to split only the first order leaves the four impossible. The B4 note and P3 register entry now say so. The frozen inputs remain unchanged.

## What survives across trials

| Trial | Supported reading | Boundary for future writing |
| --- | --- | --- |
| [B1](evidence/b1/README.md) | Input restrictions can selectively hide faults. | Only some restrictions exist in the supplied generators. The grid gives no incident frequency. |
| [B2](evidence/b2/README.md) | A new session supplied a useful test and rediscovered the sorted rule. | No additional algorithm relative to the repair. Neither a blind population study nor evidence for H2. |
| [B3](evidence/b3/README.md) | The direction of implication changes under splitting. | Whole pallets, capacity only and a freely chosen split. Release remains a synthetic input. |
| [B4](evidence/b4/README.md) | Equivalent removals, masked faults, shared errors and replaced questions are distinguishable with the controls used. | Repeating Z3 and matching a transcript cannot certify an unsatisfiability proof independently. |
| [B5](evidence/b5/README.md) | Both extremes and total suffice for four. Counterexamples exist from five onward. | The general family varies capacity. A Boolean answer does not reconstruct order IDs. |
| [B6](evidence/b6/README.md) | Correct decisions can accompany invalid selected plans. Size cannot settle identity. | First-plan order matters. Initial stdout survives, but the original failed assertion and script were not frozen. No production event was observed. |
| [B7](evidence/b7/README.md) | Three fixed cases separate the five distinct Boolean behaviours among six proposals. | No example can separate S and C by output. The operator’s permitted action is still open. |
| [B8](evidence/b8/README.md) | Stored reports are useful against the specified examples and seeds. | R1–R3 constrain every economic inference. D22 measures local replay of stored claims only. |

These are related challenges in one constructed world. Reused examples, references, fixtures and model families do not supply eight independent replications. No substantive mathematical error was found in P1–P6. O1 and O2 remain personal observations. H1 and H2 remain hypotheses. E1 and E2 have no reader-study evidence.

## Reproduce the review

From this directory use the [recorded Python and Z3 setup](EXPERIMENTS.md). Run:

    python -B evidence/review-01/replay_all.py

All ten historical stdout comparisons and the new review controls matched on Windows with CPython 3.12.14 and Z3 4.13.4. The runner compares full text after newline conversion. The historical replay includes a platform and version banner. A different environment or solver rendering can cause a textual failure. No live reviewer calls, timing remeasurement or archive edits are involved. The new control also compares a reachable-sums oracle for whole orders and the split-capacity theorem with B8's labels over its full bounded domain. It reuses the recorded target mapping and implementations.

Git comparisons found no changes to B2’s frozen folder since 18cfdfe, B4’s predictions since 090d1a0, B7’s spec since 2a0842d or B8’s design since dc4eafc. That establishes repository sequencing and file stability. It cannot prove the time of first execution or conversational isolation. Historical results, transcripts, protocols and the preliminary draft are preserved.
