"""Mutation tests for the article's actual SMT obligations.

Run python3 -B test/negative.py from the article directory. The positive
proof runner and the original source files are left untouched. For every
selected sequent A |- G, check SAT(A) and UNSAT(A and not G), then require
SAT(A' and not G') for the mutation. SAT establishes the existence of a
counterexample in the model. The script does not request proof objects.
"""
import json
from pathlib import Path
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "proofs"))
import check

FORMULAS = set("receipts forget update invar step vector ready count error work queue".split())

# (mutant, original lemma, exact substitutions). One goal per equation.
# Each replacement must hit exactly once in the specified original text.
GOALS = [
    ("charge-every-occurrence", "distinct-contribution",
     [("(and hit (= seenCount 0))", "hit")]),
    ("infer-history-from-memory", "indistinguishable-continuations",
     [("(= (reference (append h1 z)) (reference (append h2 z)))", "(= h1 h2)")]),
    ("trust-balance-alone", "one-step-characterisation",
     [("(and (= b total) (= saved occurred))", "(= b total)")]),
    ("toggle-key-on-retry", "branch-to-indicator",
     [("(ite (= x 0) true d0)", "(ite (= x 0) (not d0) d0)")]),
    ("remember-last-id-only", "invariant-step",
     [(f"(or d{i} (= x {i}))", f"(= x {i})") for i in range(3)]),
    ("include-boundary-offset", "cut-membership",
     [("(< o f)", "(<= o f)")]),
    ("require-exact-target", "ready-safety",
     [("readyClaim", "(and readyClaim (= f0Next t0Next) (= f1Next t1Next))")]),
    # Counting n cuts instead of n+1 misses one per history.
    ("omit-final-cut", "count-histories-and-cuts",
     [("(= cuts 7108)", "(= cuts 6015)"), ("(= (* 3 cuts) 21324)", "(= (* 3 cuts) 18045)")]),
    ("charge-forgotten-ids-without-retry", "per-id",
     [("(and p (not d) z)", "(and p (not d))")]),
    ("count-scans-before-insert", "work-exact-division",
     [("(= visits (div product 2))", "(= visits (div (* n (- n 1)) 2))")]),
    ("ignore-live-arrivals", "queue-first-hit",
     [("(* (- service arrivals) catchTime)", "(* service catchTime)")]),
]

# Weaken a precondition or change the modeled program, retaining the original
# goal. In particular, test the two independent continuity contracts.
CONTEXTS = [
    ("admit-target-from-another-source", "ready-safety",
     [("(and inScope (covered t0 t1 f0 f1))", "(covered t0 t1 f0 f1)")]),
    ("merge-equal-totals", "indistinguishable-continuations",
     [("(= (remember h1) (remember h2))", "(= (reference h1) (reference h2))")]),
    ("accept-one-partition", "ready-safety",
     [("(covered t0 t1 f0 f1)", "(or (<= t0 f0) (<= t1 f1))")]),
    ("trust-unbound-evidence", "controller-step",
     [("(assert (=> evidence (= saved observed)))", "")]),
    ("miss-live-prefix-replacement", "controller-step",
     [("(assert (=> continuous (= observed live)))", "")]),
    ("validate-only-total", "controller-step",
     [("(= savedRule ruleNext) (V saved b D)", "(= savedRule ruleNext) (= b (F saved))")]),
    ("double-charge-replay", "controller-step",
     [("(and advance (not (member D x)))", "advance")]),
    ("advance-wrong-axis", "replay-coordinate",
     [("(and advance (= p 0))", "(and advance (= p 1))"),
      ("(and advance (= p 1)) (+ f1 1)", "(and advance (= p 0)) (+ f1 1)")]),
    ("ignore-loss-of-continuity", "controller-step",
     [("(not continuous)", "false")]),
    ("trust-wrong-rule", "controller-step",
     [("(= savedRule ruleNext) (V saved b D)", "(V saved b D)")]),
    ("skip-replay-gap", "buffer-past-gap",
     [("(= offset nextOffset)", "(>= offset nextOffset)")]),
]


def mutate(name, text, substitutions):
    result = text
    for before, after in substitutions:
        check.need(result.count(before) == 1, f"{name}: missing or ambiguous {before!r}")
        result = result.replace(before, after)
    check.need(text != result, f"{name}: mutation made no change")
    return result


def query(context, goal):
    return context.strip() + "\n(assert (not " + goal + "))\n(check-sat)\n"


def main():
    originals = {}
    for module in (check.receipts, check.arithmetic, check.progress):
        for equation, lemma, context, goal in module.obligations():
            check.need(lemma not in originals, f"Duplicate lemma {lemma}")
            originals[lemma] = (equation, context, goal)
    check.need({row[0] for row in originals.values()} == FORMULAS, "Equation inventory changed")
    version, solve = check.engine()
    results = {}
    covered_goals = set()
    for part, tests in (("goal", GOALS), ("context", CONTEXTS)):
        for name, lemma, edits in tests:
            check.need(name not in results, f"Duplicate mutation {name}")
            equation, context, goal = originals[lemma]
            check.need(solve(context + "\n(check-sat)\n") == "sat", f"{lemma}: invalid premises")
            check.need(solve(query(context, goal)) == "unsat", f"{lemma}: original law failed")
            if part == "goal":
                goal = mutate(name, goal, edits)
                covered_goals.add(equation)
            else:
                context = mutate(name, context, edits)
            status = solve(query(context, goal))
            check.need(status == "sat", f"{name}: expected counterexample, got {status!r}")
            results[name] = dict(equation=equation, lemma=lemma, changed=part, result=status)
    check.need(covered_goals == FORMULAS, "Missing goal mutation for a displayed equation")
    check.need(len(results) == 22, "Unexpected number of negative controls")
    print(json.dumps(dict(tool="Z3", version=version, equations=len(covered_goals),
                          counterexamples=len(results), controls=results), sort_keys=True))


if __name__ == "__main__":
    main()
