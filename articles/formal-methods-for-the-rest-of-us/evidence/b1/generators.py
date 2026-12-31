"""B1. Exhaustive generator comparisons, with no sampling or external packages."""
from itertools import permutations, product
from math import comb
from pathlib import Path
import sys

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[1] / "two-trucks"))
sys.path.insert(0, str(here.parent / "b2/frozen"))
from derived import reference as repaired
from dispatch import fits
from reference import reference

if not __debug__:
    raise SystemExit("Run without -O so all checks execute.")


def grid(limit, capacities):
    return set(product(range(1, limit + 1), range(1, limit + 1),
                       range(1, limit + 1), capacities))


def key(case):
    return sum(case[:3]), case


def failures(case):
    a, b, c, q = case
    x, y, z = sorted((a, b, c))
    truth = reference(*case)
    screen = fits(*case)
    assert repaired(*case) is truth
    assert not truth or screen
    weak = x + y <= q
    strict = z <= q and x + y < q
    assert not truth or weak
    assert not strict or truth
    # Re-express edits 2-4 of run.py. Count only new regressions.
    omissions = [max(pair) <= q and a + b + c <= 2 * q
                 for pair in ((b, c), (a, c), (a, b))]
    assert all(not screen or edited for edited in omissions)
    return (truth, screen != truth, weak != truth, strict != truth,
            *(edited != screen and screen == truth for edited in omissions))


base = grid(10, range(1, 11))
ten = grid(10, [10])
extended = grid(11, [10])
b2 = grid(22, range(11, 21))
rows = {case: failures(case) for case in base | extended | b2}
labels = ("legal", "screen", "weak", "strict", "omitA", "omitB", "omitC")


def report(name, domain, keep):
    assert keep <= domain
    totals = []
    witnesses = []
    for i, label in enumerate(labels):
        matches = [case for case in keep if rows[case][i]]
        totals.append(len(matches))
        if i and matches:
            witnesses.append(f"{label}={min(matches, key=key)}")
    print(name, len(keep), len(domain - keep), *totals)
    print("  minima", " ".join(witnesses) or "none")
    return totals


print("generator kept excluded", *labels)
for name, domain, n, capacities in (
    ("original", base, 10, range(1, 11)),
    ("B2", b2, 22, range(11, 21)),
    ("q10", ten, 10, [10]),
    ("q10-plus", extended, 11, [10]),
):
    full = report(name, domain, domain)
    restricted = report(name + "-fit", domain, {t for t in domain if max(t[:3]) <= t[3]})
    # Independent counts for these cubes (q <= n). See README for derivation.
    assert len(domain) == len(capacities) * n**3
    assert sum(max(t[:3]) <= t[3] for t in domain) == sum(q**3 for q in capacities)
    assert full[2] == sum(3 * (n - q) * comb(q, 2) for q in capacities)
    assert full[4:] == [sum(comb(max(0, 2*q - size), 2)
                            for q in capacities for size in range(q + 1, n + 1))] * 3
    assert restricted == [full[0], full[1], 0, full[3], 0, 0, 0]

ordered = {t for t in base if t[0] <= t[1] <= t[2]}
expanded = {(*p, q) for a, b, c, q in ordered for p in permutations((a, b, c))}
assert expanded == base
report("ascending", base, ordered)
report("distinct", base, {t for t in base if len(set(t[:3])) == 3})
report("legal-only", base, {t for t in base if rows[t][0]})
report("no-pair-equality", base, {t for t in base if sum(sorted(t[:3])[:2]) != t[3]})

# At q=2 the pair alone is insufficient to guard the third order.
# At q=3 the same omission can also get past the fleet-total check.
for p in sorted(set(permutations((1, 1, 3)))):
    assert rows[(*p, 2)][:4] == (False, False, True, False)
for i in range(3):
    case = tuple(4 if j == i else 1 for j in range(3)) + (3,)
    assert rows[case][4:] == tuple(j == i for j in range(3))
assert rows[1, 1, 2, 2][:4] == (True, False, False, True)
assert rows[2, 2, 2, 3][:4] == (False, True, False, False)
print("Permutation expansion, positional probes and tied boundaries passed.")
