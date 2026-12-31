"""Review the examples in section 8 using the frozen B8 scorer. No new agent calls."""
from itertools import combinations
from pathlib import Path
import sys

if not __debug__:
    raise SystemExit("Assertions required")
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "b8"))
import pilot


def caught(rows):
    return pilot.ids({k for k in pilot.tasks
                      if any(pilot.proposed(k, row) != pilot.oracle(k, row) for row in rows)})


held = (5, 5, 6, 10, 0)
released = (5, 6, 6, 10, 1)
boundary = (3, 4, 7, 7, 0)
assert held not in pilot.samples and all(row[-1] for row in pilot.samples)
print("orders, capacity, release | W P F | faulty implementations detected")
for row in pilot.samples + [released, held, boundary]:
    # Recompute the three labels from the lightest pair and total, then check B8.
    x, y, z = sorted(row[:3])
    q, permission = row[3:]
    whole = z <= q and x + y <= q
    labels = dict(W=whole, P=whole and bool(permission), F=x+y+z <= 2*q)
    assert all(pilot.oracle(k, row) == labels[target] for k, target in pilot.targets.items())
    print(row, "|", *(int(v) for v in labels.values()), "|", caught([row]))

print("retained original positions (1-based) | with released and held | with released and boundary")
for positions in combinations(range(1, 6), 3):
    kept = [pilot.samples[i-1] for i in positions]
    a = caught(kept + [released, held])
    b = caught(kept + [released, boundary])
    print(positions, "|", a, "|", b)
    if positions == (2, 3, 5):
        assert (a, b) == ("ABCDH", "ABCDGH")
