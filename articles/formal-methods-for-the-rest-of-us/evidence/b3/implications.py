"""B3. Run with Python 3.10+ and assertions enabled. No third-party packages."""
from itertools import product
from pathlib import Path
import sys

if not __debug__:
    raise SystemExit("Run without -O to enable witness and result checks.")
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parents[1] / "two-trucks"))
sys.path.insert(0, str(here.parent / "b2/frozen"))
from dispatch import fits
from reference import reference
from derived import reference as repair


def search(orders, q, mode):
    """Enumerate truck one's per-order shares. Truck two receives the rest."""
    choices = [(0, n) if mode == "whole" else range(n + 1) for n in orders]
    for left in product(*choices):
        if mode == "one" and sum(0 < x < n for x, n in zip(left, orders)) > 1:
            continue
        right = tuple(n - x for n, x in zip(orders, left))
        if sum(left) <= q and sum(right) <= q:
            return left, right
    return None


def valid(orders, q, witness, allowed):
    """Check both truck manifests by order position, including repeated sizes."""
    if not witness or len(witness) != 2:
        return False
    for truck in witness:
        if len(truck) != len(orders) or any(type(x) is not int or x < 0 for x in truck):
            return False
        if sum(truck) > q:
            return False
    divided = 0
    for i, size in enumerate(orders):
        a, b = witness[0][i], witness[1][i]
        if a + b != size:
            return False
        if a and b:
            divided += 1
    return divided <= allowed


def fill(orders, q):
    """Construct a loading by filling truck one in input order."""
    space = q
    left, right = [], []
    for n in orders:
        take = min(space, n)
        left.append(take)
        right.append(n - take)
        space -= take
    return tuple(left), tuple(right)


def evaluate(case):
    a, b, c, q = case
    orders = (a, b, c)
    flags = {}
    for mode, allowed in (("whole", 0), ("one", 1), ("split", 3)):
        w = search(orders, q, mode)
        if w is not None:
            assert valid(orders, q, w, allowed), (case, mode, w)
        flags[mode] = w is not None
    flags["screen"] = fits(*case)
    flags["total"] = sum(orders) <= 2 * q
    flags["repair"] = repair(*case)
    flags["capped"] = flags["split"] and max(orders) <= q
    assert flags["whole"] == reference(*case) == flags["repair"], case
    assert flags["one"] == flags["split"] == flags["total"], case
    assert flags["capped"] == flags["screen"], case
    assert not flags["whole"] or flags["screen"], case
    if flags["total"]:
        assert valid(orders, q, fill(orders, q), 1), case
    return flags


def promise(feasible, released):
    # Synthetic decision requiring an extra input absent from RULE.md.
    return feasible and released


def key(case):
    return sum(case[:3]), case


rows = {case: evaluate(case) for case in product(range(1, 11), repeat=4)}
print("Grid", len(rows))
for name in next(iter(rows.values())):
    print(name, sum(row[name] for row in rows.values()))
print("A B | A without B (minimum) | B without A (minimum)")
for a, b in (("screen", "whole"), ("screen", "split"), ("screen", "capped"),
             ("repair", "whole"), ("repair", "split"), ("total", "whole"),
             ("total", "split"), ("one", "split")):
    line = [a + " " + b]
    for x, y in ((a, b), (b, a)):
        misses = [case for case, r in rows.items() if r[x] and not r[y]]
        line.append(f"{len(misses)} {min(misses, key=key, default=None)}")
    print(" | ".join(line))

for mode in ("whole", "split"):
    for released in (False, True):
        for name in ("screen", mode):
            pairs = [(r[name], promise(r[mode], released)) for r in rows.values()]
            print(mode, "released", released, name, "without promise", pairs.count((True, False)),
                  "promise without", name, pairs.count((False, True)))

for case in ((2, 2, 2, 3), (5, 6, 6, 10), (1, 1, 4, 3), (1, 1, 11, 10), (1, 1, 5, 3)):
    orders, q = case[:3], case[3]
    r = evaluate(case)
    print(case, "screen", r["screen"], "whole", search(orders, q, "whole"),
          "split", fill(orders, q) if r["split"] else None)

# Checker controls. Each bad manifest isolates a reason to reject.
orders = (2, 2, 2)
good = ((2, 1, 0), (0, 1, 2))
assert valid(orders, 3, good, 1) and not valid(orders, 3, good, 0)
assert not valid(orders, 3, ((2, 1), (0, 1, 2)), 3)
assert not valid(orders, 3, ((2, 1, 0), (0, 0, 2)), 3)
assert not valid(orders, 3, ((2, 2, 0), (0, 0, 2)), 3)
assert not valid(orders, 3, ((2, 1.0, 0), (0, 1, 2)), 3)
assert not valid(orders, 3, ((-1, 2, 2), (3, 0, 0)), 3)
assert not valid(orders, 3, ((1, 1, 1), (1, 1, 1)), 1)
print("Witness controls passed.")
