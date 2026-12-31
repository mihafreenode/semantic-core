"""Check which B8 faults sit behind the third draft's counts. No new reviews."""
from itertools import combinations
from pathlib import Path
import sys

if not __debug__:
    raise SystemExit("Assertions required")
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "b8"))
import pilot


def hits(inputs):
    return {k for k in pilot.tasks
            if any(pilot.proposed(k, row) != pilot.oracle(k, row) for row in inputs)}


base, design = pilot.review("early")
_, code = pilot.review("post")
assert hits(pilot.samples) == base
released = (5, 6, 6, 10, 1)
held = (5, 5, 6, 10, 0)
boundary = (3, 4, 7, 7, 0)
print("Baseline", pilot.ids(base), "design reports", pilot.ids(design), "code reports", pilot.ids(code))
for row in (released, held, boundary):
    caught = hits([row])
    print(row, "hits", pilot.ids(caught), "beyond baseline", pilot.ids(caught - base))

print("kept | held orders | tests | design adds | code adds | three totals")
groups = {}
for positions in combinations(range(1, 6), 3):
    kept = [pilot.samples[i-1] for i in positions]
    for choice in (held, boundary):
        found = hits(kept + [released, choice])
        scores = (len(found), len(found | design), len(found | code))
        groups.setdefault(scores, set()).add(pilot.ids(found))
        print("".join(map(str, positions)), choice[:3], pilot.ids(found),
              pilot.ids(design - found), pilot.ids(code - found), scores, sep=" | ")
print("Totals shared by distinct test detections")
for totals, sets in sorted(groups.items()):
    if len(sets) > 1:
        print(totals, *sorted(sets))
assert groups[4, 5, 6] == {"ABCD", "ABDH"}
assert groups[5, 6, 6] == {"ABDGH"}
