"""Compare B7 proposals without importing a dispatch implementation."""
import csv
from itertools import combinations, product
from pathlib import Path
import subprocess

if not __debug__:
    raise SystemExit("Run without -O to retain all checks.")
spec = Path(__file__).resolve().parent / "spec"
model = (spec / "readings.smt2").read_text(encoding="utf-8")
with (spec / "cases.csv").open(encoding="utf-8", newline="") as stream:
    cases = list(csv.DictReader(stream))
names = "SWPFCR"
pairs = list(combinations(range(len(names)), 2))
assert len(cases) == 5 and len({c["case"] for c in cases}) == 5


def solve(queries):
    script = model + "\n(declare-const answer Bool)\n"
    script += "".join(f"(push)\n(assert {expr})\n(check-sat)\n(pop)\n" for expr in queries)
    p = subprocess.run(["z3", "-in", "-smt2"], input=script, text=True, capture_output=True,
                       check=True, timeout=30)
    statuses = p.stdout.splitlines()
    assert not p.stderr and len(statuses) == len(queries)
    assert set(statuses) <= {"sat", "unsat"}, statuses
    return [s == "sat" for s in statuses]


def inputs(row):
    return "(and " + " ".join(f"(= {x} {int(row[x])})" for x in "abcq") + ")"


def profile(bits):
    return "(and " + " ".join(x if bit == "1" else f"(not {x})"
                              for x, bit in zip(names, bits)) + ")"


def separates(rows):
    return {(i, j) for i, j in pairs if any(r[i] != r[j] for r in rows)}


def label(pair):
    return "".join(names[i] for i in pair)


def named(items):
    return " ".join(map(label, sorted(items))) or "none"


print(subprocess.check_output(["z3", "-version"], text=True).strip())
print("cases", names)
signatures = []
for case in cases:
    assert all(case[k] in ("0", "1") for k in [*names, "release"])
    frozen = "".join(case[k] for k in names)
    release = "released" if case["release"] == "1" else "(not released)"
    fixed = f"(and {inputs(case)} {release})"
    assert solve([fixed, f"(and {fixed} (not {profile(frozen)}))"]) == [True, False]
    signatures.append(frozen)
    print(case["case"], frozen)

# Each possible shipment yields one of only 2^6 Boolean rows. Ask which exist.
patterns = ["".join(bits) for bits in product("01", repeat=len(names))]
possible = [bits for bits, sat in zip(patterns, solve([profile(b) for b in patterns])) if sat]
print("attainable rows", *possible)
target = separates(possible)
for condition in ("true", "individual", "released", "(and individual released)"):
    tests = [f"(and {condition} (distinct {names[i]} {names[j]}))" for i, j in pairs]
    inhabited, *answers = solve([condition, *tests])
    assert inhabited
    found = {p for p, sat in zip(pairs, answers) if sat}
    print(condition, "separated", len(found), "indistinguishable", named(set(pairs) - found))
    if condition == "true":
        assert found == target
        print("distinguished by", named(found))

for n in range(1, 4):
    suites = list(combinations(possible, n))
    covers = sum(separates(suite) == target for suite in suites)
    print("size", n, "covering sets", covers, "of", len(suites))
    assert bool(covers) == (n == 3)
assert separates(signatures[:3]) == target
for i in range(3):
    rest = signatures[:i] + signatures[i+1:3]
    print("omit", cases[i]["case"], "lose", named(target - separates(rest)))

# Same four numeric inputs, opposite release. Each predicate is deterministic.
assert inputs(cases[2]) == inputs(cases[3])
assert cases[2]["release"] == "0" and cases[3]["release"] == "1"
changed = [x for x in names if cases[2][x] != cases[3][x]]
print("release changes", *changed)
assert changed == ["P", "R"]

# Try both possible values of one proposed answer on the frozen shortlist case.
premise = f"(and {inputs(cases[0])} released)"
assert solve([premise, f"(and {premise} S (not W))"]) == [True, True]
for title, constraint, expected in [
    ("admit-screened", "(=> S answer)", [False, True]),
    ("guarantee-whole", "(=> answer W)", [True, False]),
    ("both", "(and (=> S answer) (=> answer W))", [False, False]),
]:
    ok = solve([f"(and {premise} {constraint} (= answer {value}))" for value in ("false", "true")])
    print(title, "allowed answers", [v for v, sat in zip(("no", "yes"), ok) if sat])
    assert ok == expected
