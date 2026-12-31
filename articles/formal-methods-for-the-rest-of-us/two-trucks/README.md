# Two trucks, three orders

A deliberately flawed teaching example for the article in All-ten-bugs.md. This is a deterministic demonstration, not a blind evaluation of an agent. The same assistant created the candidate, tests, reference, mutations and proof model. No customer data or project code is included.

## Try it without spoilers

Copy only RULE.md, dispatch.py and examples.py into a new workspace for mutation testing. For an independent reference, start another session with ONLY RULE.md. Do not give it this README, the article, the existing code or its tests. For example, ask it to produce a Python function reference(a,b,c,capacity) from the written rules. Resolve disagreements by hand before deciding which implementation to change.

## Replay

Run in this directory with Python 3.10+ and, for the last step, Z3.

    python run.py
    python more.py
    python verify.py

On Windows use py -3 instead of python. The first two commands use only the standard library. The third uses the Z3 executable on PATH or the system Z3 shared library. With the executable you can also run the independent SMT-LIB file directly.

    z3 -smt2 proof.smt2

If missing, get the solver from https://github.com/Z3Prover/z3/releases and put the directory containing the z3 executable on PATH. The recorded run used Linux, Python 3.12.16 and the system libz3 4.13.3.0. No other environment was tested.

## What to check

- examples.py contains five synthetic tests. run.py adds two positional variants for the second round. The ten manual source edits all start from the same original source. The script executes only the local, deliberately edited dispatch function. Review it before running. For each edit it checks a concrete regression against the reference. The list is curated, not a random sample. It cannot establish a general mutation score or how frequently an agent finds bugs.
- reference.py enumerates the eight assignments including empty trucks. The ordered grid is {1,...,10}^4. The smallest disagreement across the grid by total then tuple is (2,2,2,3). With capacity fixed at 10 it is (5,6,6,10), up to permutations. The tuple format is (a,b,c,capacity). See results.txt.
- proof.smt2 uses positive unbounded mathematical integers. Its first four questions concern a witness at 17 and capacity 10, any lower total at 10, false rejections by the original, and disagreement with the repair. Expected statuses in solver.txt are sat, unsat, unsat, unsat, unsat, sat. The final two queries remove the largest-order check. First each order is assumed to fit. Then a specific oversized order is allowed. The encoded repair subtracts the largest order from the total to obtain the sum of the other two. Python sorts instead. The solver checks the mathematical encoding, not the Python interpreter, any code calling the function, or a full transport plan.
- Extra exercise. Change RULE.md to allow splitting orders. Which implementation is now correct? For four orders, could the same summary still be insufficient if you also store the smallest order?


- more.py checks all permutations, searches for loading witnesses, and compares two four-order shipments. Truck IDs are 0 and 1. Run with assertions enabled. See more-results.txt.
