"""Score frozen B8 replies. Optional --time prints fresh in-process measurements."""
from itertools import product
from pathlib import Path
from statistics import median
import sys
import time

if not __debug__:
    raise SystemExit("Assertions required")
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[1] / "two-trucks"))
from examples import CASES
from reference import reference

tasks = "ABCDEFGH"
targets = dict(zip(tasks, "WP F W W P W F".replace(" ", "")))
samples = [(*args, 1) for args, _ in CASES]


def oracle(k, args):
    a, b, c, q, released = args
    if targets[k] == "F":
        # Every whole-pallet count from zero to the total can go on truck one.
        return any(left <= q and a+b+c-left <= q for left in range(a+b+c+1))
    return reference(a, b, c, q) and (targets[k] == "W" or bool(released))


def proposed(k, args, early=False):
    a, b, c, q, released = args
    x, y, z = sorted((a, b, c))
    if k == "A":
        return max(a, b, c) <= q and a+b+c <= 2*q
    if k == "B":
        return z <= q and x+y <= q
    if k == "C":
        return a+b+c <= 2*q and z <= q
    if k == "D":
        return z <= q and (x+y <= q if early else x+y < q)
    if k == "E":
        return z <= q and a+b+c-z <= q
    if k == "F":
        return bool(released) and z <= q and x+y <= q
    if k == "G":
        return z <= q and x+y <= q and (early or q != 7 or z < q)
    assert k == "H"
    return a+b+c < 2*q


def read(name):
    return (here / "observations" / name).read_text(encoding="utf-8").splitlines()


reports = {"early": {}, "post": {}}
for who, prose in (("one", "ADEH"), ("two", "BCFG")):
    lines = read(who + ".txt")
    assert "".join(line[0] for line in lines) == (tasks if who == "one" else tasks[::-1])
    for line in lines:
        k, *values = line.split()
        arm = "early" if k in prose else "post"
        if values != ["PASS"]:
            reports[arm][k] = tuple(map(int, values))

judged = {}
for key, line, verdict in zip("GBHABCD", read("judge-input.txt")[1:], read("judge.txt"), strict=True):
    label, expr, data = line.split(" | ")
    assert label.split()[1] == targets[key]
    assert verdict == label.split()[0] + " VALID"
    judged[key, tuple(map(int, data.split()))] = True
assert len(judged) == 7 and set(judged) == {pair for r in reports.values() for pair in r.items()}


def confirmed(k, claim, early):
    *args, expected, actual = claim
    return (all(1 <= i <= 11 for i in args[:4]) and args[4] in (0, 1)
            and expected != actual and oracle(k, args) == expected
            and proposed(k, args, early) == actual and proposed(k, args) == actual)


def review(arm):
    # Score the unchanged proposals, before any simulated correction.
    base = {k for k in tasks if any(proposed(k, a) != oracle(k, a) for a in samples)}
    valid = {k for k, claim in reports.get(arm, {}).items()
             if confirmed(k, claim, arm == "early")}
    return base, valid


def ids(keys):
    return "".join(sorted(keys)) or "-"


def score():
    errors = {k: [0, 0] for k in tasks}
    for args in product(range(1, 12), range(1, 12), range(1, 12), range(1, 12), (0, 1)):
        for k in tasks:
            truth = oracle(k, args)
            errors[k][0] += proposed(k, args, True) != truth
            errors[k][1] += proposed(k, args) != truth
    print("task design-errors code-errors / 29282 inputs each")
    for k in tasks:
        print(k, *errors[k])
    seeded = {k for k in tasks if errors[k][1]}
    assert ids(seeded) == "ABCDGH" and ids(k for k in tasks if errors[k][0]) == "ABCH"
    print("arm baseline confirmed overlap false-reports found missed")
    counts = {}
    for arm in ("examples", "post", "early"):
        base, valid = review(arm)
        invalid = reports.get(arm, {}).keys() - valid
        print(arm, *map(ids, (base, valid, base & valid, invalid, base | valid, seeded-base-valid)))
        assert not invalid
        # Ideal intervention replaces only a verified faulty proposal with the oracle.
        fixed = valid if arm == "early" else set()
        remaining = seeded - fixed
        late = (base | valid) - fixed
        escaped = remaining - late
        handoffs = len(reports.get(arm, {})) + len(base - fixed)
        counts[arm] = (len(fixed), handoffs, len(escaped))
        print("  ideal early fixes", ids(fixed), "first-build faulty", ids(remaining),
              "wrong rows", sum(errors[k][1] for k in remaining), "late catches", ids(late),
              "escapes", ids(escaped), "triage events", handoffs)
    return counts


def measure():
    arms = ["examples", "post", "early"]
    print("round,position,arm,us_per_batch")
    for name in arms:
        review(name)
    for i in range(12):
        for pos, name in enumerate(arms):
            start = time.perf_counter_ns()
            for _ in range(200):
                review(name)
            print(f"{i+1},{pos+1},{name},{(time.perf_counter_ns()-start)/200000:.3f}")
        arms = arms[1:] + arms[:1]


if __name__ == "__main__":
    if sys.argv[1:] == ["--time"]:
        measure()
    else:
        score()
