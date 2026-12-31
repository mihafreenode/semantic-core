"""Retrospective controls proposed during the first-draft review. No fresh pilot calls."""
from pathlib import Path
import csv
from itertools import combinations
import sys

if not __debug__:
    raise SystemExit("Assertions required")
root = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(root / "evidence/b8"))
import pilot

def catches(inputs):
    return {k for k in pilot.tasks if any(pilot.proposed(k, row) != pilot.oracle(k, row)
                                          for row in inputs)}

def report(label, inputs, predicted):
    found = catches(inputs)
    assert pilot.ids(found) == predicted
    print(label, "alone", pilot.ids(found), "with design", pilot.ids(found | design),
          "with code", pilot.ids(found | code))

_, design = pilot.review("early")
_, code = pilot.review("post")
keep = [pilot.samples[i] for i in (1, 2, 4)]
shortlist = (5, 6, 6, 10, 1)
held = (5, 5, 6, 10, 0)
boundary = (3, 4, 7, 7, 0)
report("original", pilot.samples, "CDH")
report("review-01", keep + [shortlist, held], "ABCDH")
report("draft-review-01", keep + [shortlist, boundary], "ABCDGH")
for row in [shortlist, boundary, keep[1]]:
    print(row, pilot.ids(catches([row])))

# Independently model B7 using reachable sums and the split-capacity theorem.
with (root / "evidence/b7/spec/cases.csv").open(encoding="utf-8", newline="") as f:
    rows = list(csv.DictReader(f))[:3]
names = "SWPFCR"
def outputs(row, release):
    a,b,c,q = (int(row[k]) for k in "abcq")
    total = a+b+c
    loads = {0}
    for size in (a,b,c):
        loads |= {x+size for x in loads}
    whole = any(total-q <= x <= q for x in loads)
    split = total <= 2*q
    screen = split and max(a,b,c) <= q
    return (screen,whole,whole and release,split,screen,split and release)

for label, flags in [("as recorded", [int(row["release"]) for row in rows]),
                     ("all released", [1,1,1])]:
    vectors = [outputs(row,r) for row,r in zip(rows,flags)]
    if label == "as recorded":
        assert all(tuple(int(row[k]) for k in names) == v for row,v in zip(rows,vectors))
    same = [names[i]+names[j] for i,j in combinations(range(6),2)
            if all(v[i] == v[j] for v in vectors)]
    print(label, flags, "indistinguishable pairs", same)
    assert same == (["SC"] if label == "as recorded" else ["SC","WP","FR"])
