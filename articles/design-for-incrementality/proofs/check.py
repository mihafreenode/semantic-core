"""Replay each sequent from source. Fail on unknown, missing or vacuous cases."""
import hashlib
import json
from pathlib import Path
import z3
import arithmetic
import progress
import receipts

ROOT = Path(__file__).resolve().parents[1]
z3.set_param(proof=True)


def need(ok, message):
    if not ok:
        raise ValueError(message)


def solve(query):
    solver = z3.Solver()
    solver.set(timeout=20000)
    solver.from_string(query.removesuffix("(check-sat)\n").removesuffix("(check-sat)"))
    result = solver.check()
    need(result != z3.unknown, solver.reason_unknown())
    if result == z3.unsat:
        need(solver.proof() is not None, "missing proof")
    return str(result)


def engine():
    return z3.get_version_string(), solve


def main():
    ledger = json.loads((ROOT / "evidence/equations.json").read_text("utf8"))
    expected = {(key, name): digest for key, entry in ledger.items()
                for name, digest in entry["obligations"].items()}
    cases = {}
    for module in (receipts, arithmetic, progress):
        for key, name, context, goal in module.obligations():
            need(name not in cases, name)
            cases[name] = context
            query = context.strip() + "\n(assert (not " + goal + "))\n"
            exported = "(set-option :produce-proofs true)\n" + query + "(check-sat)\n(get-proof)\n"
            need(expected.pop((key, name)) == hashlib.sha256(exported.encode()).hexdigest(), name)
            need(solve(context) == "sat", f"inconsistent {name}")
            need(solve(query) == "unsat", f"counterexample to {name}")
    need(not expected and len(cases) == 59, "incomplete proof inventory")

    # SAT(context) alone would still pass if these branches became dead.
    events = ["(= modeNext Ready)", "advance", "(and advance (= p 0))",
                  "(and advance (= p 1))", "(and advance (member D x))",
                  "(and advance (not (member D x)))", "(= modeNext Blocked)",
                  "(= modeNext Rebuild)", "(and (= mode Ready) stale)",
                  "(and (= mode Replay) interrupted)", "(and (= mode Ready) newTarget)"]
    for event in events:
        need(solve(cases["controller-step"] + f"(assert {event})") == "sat", event)
    print(f"Z3 {z3.get_version_string()} · {len(cases)} checks, {len(events)} satisfiable branch conditions")


if __name__ == "__main__":
    main()
