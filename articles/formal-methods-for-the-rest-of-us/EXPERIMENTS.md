# Replay and review · 2026-12-31 UTC

From this directory use Python 3.10+ and a Z3 CLI on PATH. The replay used Windows x64, CPython 3.12.14 and Z3 4.13.4. The supplied README reports Linux, Python 3.12.16 and libz3 4.13.3.0. To reproduce in an activated disposable Python environment with its scripts directory on PATH, run

    python -m pip install z3-solver==4.13.4.0
    z3 -version
    python -B replay.py

If the installer puts z3 in a separate bin directory, add that directory to PATH. The recorded run used the wheel’s bin/z3.exe. The replay runs offline after installation. Review the supplied code first. run.py compiles and executes local edits in memory. The runner starts fresh Python processes ignoring Python environment flags so assertions stay active. No output file needs to be overwritten.

The [new transcript](evidence/replay/windows.txt) matched all original stdout after newline conversion. The runner compares full text including models and also calls Z3 directly. A different valid model or formatting can cause a comparison failure. Check the query and witness before interpreting any difference. Direct invocation checks the wrapper, using the same solver. The library fallback was not exercised here.

## Subsequent trials

The [B1–B8 review](REVIEW.md) adds baseline and judge controls. Run `python -B evidence/review-01/replay_all.py` from this directory to compare all recorded transcripts, including those controls.

[B1](evidence/b1/README.md) compares generator restrictions on the original and B2 grids and extends the capacity-ten boundary by one pallet.

[B2](evidence/b2/README.md) froze a rule-only derivation before comparison. Its results are separate from the original replay.

[B3](evidence/b3/README.md) checks both directions of the screen and feasibility implications for whole and split orders, with loading witnesses and a separate hypothetical permission decision.

[B4](evidence/b4/README.md) tests proof sensitivity, query substitution and synthetic solver responses against frozen predictions.

[B5](evidence/b5/README.md) reproduces the four-order collision and tests whether adding the smallest order determines feasibility as the order count grows.

[B6](evidence/b6/README.md) follows source units and grouping through selection, booking and cancellation, preserving the initial prediction error separately.

[B7](evidence/b7/README.md) compares six proposed meanings before selecting an interface and tests a minimal set of distinguishing cases.

[B8](evidence/b8/README.md) scores stored reviewer replies against seeded tasks and separates measured local replay from simulated rework and hypothetical costs.

## What ran

* [run.py](two-trucks/run.py) against [results.txt](two-trucks/results.txt). Five [examples](two-trucks/examples.py) caught eight single edits to [dispatch.py](two-trucks/dispatch.py). Edits 3 and 4 omit the second or third order from the maximum. Moving the oversized order to those positions caught both. Each edit starts afresh and has an input where the candidate agreed with the [reference](two-trucks/reference.py) before the edit. The printed regression need not be the test that caught it.
* The ordered grid ranges independently from 1 through 10 for each of a, b, c and capacity q. All 200 differences in 10,000 cases were false acceptances. At q = 10 there were 70 in 1,000. Minimising by order sum then tuple gives (2,2,2,3) overall and (5,6,6,10) at ten. The inline sorted repair matched throughout.
* [more.py](two-trucks/more.py) against [more-results.txt](two-trucks/more-results.txt). All six positional permutations per tuple preserved the candidate answer, including repeated values. Searching assignments found no loading for 200 positive answers. The checker subtracts by position, checks length and truck membership and rejects overloads. A missing witness alone cannot prove impossibility. Exhaustion of the finite choices matters. The four-order extension checks two examples only.
* [verify.py](two-trucks/verify.py) and direct [SMT-LIB](two-trucks/proof.smt2) against [solver.txt](two-trucks/solver.txt). Query 1 finds (5,6,6,10) at total 17. Query 2 excludes smaller false acceptances at ten. Query 3 excludes false rejections. Query 4 excludes disagreement with the repair. Query 5 still excludes disagreement after removing the largest check while assuming every order fits. Query 6 drops that premise and finds (1,1,4,3). The status sequence was sat, unsat, unsat, unsat, unsat, sat.
* New cross-check in [replay.py](replay.py). Start with reachable first-truck load zero. For each whole order either keep each load or increase it by that size if within capacity. By induction this retains exactly the possible first-truck sums because positive sizes cannot undo an overload. The largest reachable sum leaves the smallest remainder for truck two. This agreed with the supplied reference throughout the grid. It also reproduced both four-order decisions against fixed expectations.

## Review notes kept outside the draft

1. The draft says all eight assignments were tried every time. The reference uses short-circuiting any and the loading search returns on success. Eight choices define the search space. A failed exhaustive search visits all eight. The transcript lists all eight loads for the fixed-capacity minimum.
2. The solver repair uses total minus maximum. The Python check adds the two smallest. These coincide over exact integers, including ties. No proof connects the interpreter or a production implementation to SMT. The solver results rely on the encoding and solver, with no separately checked proof certificate.
3. The four-order assertion selects the expected outcome by first order size for those two fixtures. It supplies no general oracle. The checker assumes well-formed data. For example, under Python equality a Boolean can act as a truck index. Strict external input validation remains outside the experiment.
4. Fresh execution and a different algorithm provide a consistency check. They cannot establish independent interpretation, operational frequency, agent performance or real dispatch policy. No numerical discrepancy was observed.
