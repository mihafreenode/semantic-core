# B4 · What should make the proof fail?

**Research record · 2026-12-31 UTC.** [Predictions](PREDICTIONS.md) frozen in 090d1a0 before execution. [Source](../../two-trucks/proof.smt2) and [wrapper](../../two-trucks/verify.py) preserved unchanged at research base daa3fa8.

Try three one-pallet orders and two trucks with two spaces each. Put two orders together and one on its own. Now change “at most” to “strictly less than” in both the proposed solution and the definition of a legal loading. Both reject that shipment. **Z3 still finds no disagreement.** Both sides now describe the same wrong rule. The investigator’s [hand probe](PREDICTIONS.md) exposes the change by exercising the inclusive boundary in the [written requirement](../../two-trucks/RULE.md).

## Reproduce

From the article research directory use Python 3.10+ with assertions enabled and a Z3 CLI on PATH. The recorded run used Windows, CPython 3.12.14 and the 64-bit Z3 4.13.4 CLI from z3-solver 4.13.4.0. See [setup](../../EXPERIMENTS.md). Run offline.

    python -B replay.py
    python -B evidence/b4/sensitivity.py

The first command verifies the supplied bytes and baseline. The [B4 runner](sensitivity.py) sends fresh SMT-LIB scripts to Z3 through stdin and checks the predicted results. It never writes a mutated proof. Compare stdout with the [transcript](results.txt). A solver error, timeout, unexpected status or failed assertion stops the run. The exact transcript tests intentionally depend on the pinned CLI's formatting and choice of model.

All predictions matched. The first setup attempt stopped before any solver query because a replacement matched two expressions. Narrowing it to the strict comparison satisfied the single-match guard. Predictions stayed fixed. The source comparison was also replayed directly against the ZIP member.

## Does query 4 notice a changed rule?

Query 4 asks whether the sorted repair and the explicit loading alternatives can disagree for positive integers. Each row starts from the original definitions. The runner first asks whether the premises admit any input, then whether they admit a disagreement. Two more queries compare each changed side with its original definition **without the extra restriction**. This detects a change that the restricted comparison might hide.

S means Z3 found a satisfying input. U means it found none. Each four-letter result reads in order of premise, disagreement, repair changed somewhere, loading predicate changed somewhere.

| Trial | Predicted | Observed | Interpretation |
| --- | --- | --- | --- |
| Baseline | SUUU | SUUU | The domain is inhabited and both sides agree. |
| Remove ab versus c | SUUU | SUUU | The mirrored assignment remains. |
| Remove both orientations | SSUS | SSUS | (1,1,2,2) needs precisely that partition. |
| Remove both empty-truck assignments | SUUU | SUUU | Any three orders fitting on one truck can also be distributed over two. |
| Require the two smallest to sum to less than capacity | SSSU | SSSU | (1,1,1,2) has a legal loading the repair rejects. |
| Same defect, exclude equality | SUSU | SUSU | Many inputs remain, but every distinguishing boundary case is gone. |
| Same defect, require nonpositive capacity too | UUSU | UUSU | No input survives. Agreement is vacuous. |
| Strict capacity on both sides | SUSS | SUSS | Both change together. Each disagrees with its own baseline. |

The five final probe letters in the transcript report whether the fixed tuple satisfies the extra premise, whether the sides differ, whether the original loading is legal, whether the changed repair accepts and whether the changed loading is legal. Only the first probe uses the extra premise. The partition trial uses (1,1,2,2), all others (1,1,1,2). These are hand-selected witnesses, without a minimality claim.

The two equivalent removals preserve the Boolean existence question. They would change a list or count of labelled assignments. A surviving mutation needs interpretation. Checking that a premise admits *some* input catches the impossible case but misses [the boundary restriction](../b1/README.md#other-generator-choices). Check that a known distinguishing input still reaches the question.

## Did we ask the intended question?

The second experiment sends actual variants of the complete six-query file to Z3. The runner compares each source with the archived member, then feeds the returned stdout to three checks. It calls the original wrapper through a temporary Python mock of its CLI transport, compares text against [solver.txt](../../two-trucks/solver.txt), and checks the returned witnesses. In this table Y means the check accepted. Predicted and observed columns follow the same order as the four checks above.

| Real solver input | Predicted | Observed |
| --- | --- | --- |
| Original | YYYY | YYYY |
| Replace Q4 with Q3 again | NYYY | NYYY |
| Add q ≤ 0 inside Q4 | NYYY | NYYY |
| Delete Q4 entirely | NNNN | NNNN |

Repeating Q3 checks whether the screen ever refuses a legal loading twice. The repair question disappears. The solver still prints the same six answers and models. The archive comparison detects all three source changes. The existing [replay](../../replay.py) already protects the extracted proof through archive and hash checks. B4 isolates the checks to show what each contributes. Updating a baseline requires reviewing the actual question.

## Can we trust the reported answers?

Here the runner injects synthetic strings derived from the recorded stdout into the same checks. No solver produced these corruptions. The three letters now mean wrapper, exact text and witness check.

| Injected output | Predicted | Observed |
| --- | --- | --- |
| Original | YYY | YYY |
| One unknown | NNN | NNN |
| Missing status | NNN | NNN |
| Extra status | NNN | NNN |
| Solver error line | NNN | NNN |
| Q1 changes a from 5 to 4, violating total 17 | YNN | YNN |
| Q6 reports that (1,1,4,3) packs | YNN | YNN |
| Both models removed | YNN | YNN |
| Extra spaces inside a value | YNY | YNY |

The wrapper checks ordered status lines and an error marker. The disposable witness check also requires the two expected value lists, checks Q1's ordering, total, capacity and false acceptance, and recomputes Q6's weakened rule and packing result using [Python enumeration](../../two-trucks/reference.py). It tolerates the tested spacing change. Exact text detects that harmless change too.

The narrow parser assumes this file's binding order and positive decimal integers. It cannot certify unsatisfiability, authenticate a transcript or prove that Python and SMT express the business rule. The drift queries reuse Z3 and the baseline definitions. No independent proof checker or second solver was used. These are directed controls on this example, with no general detection rate implied.

**Question to keep for later writing.** If the proof stays green, can the agent show a shipment that should have changed its answer, show that the proof still considers that shipment, and show which side actually changed?
