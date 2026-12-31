"""Retrospective controls against the B8 seeds. No additional reviewer calls."""
import csv
from itertools import product
from pathlib import Path
import sys

if not __debug__:
    raise SystemExit("Assertions required")
here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / "b8"))
import pilot

with (here.parent / "b7/spec/cases.csv").open(encoding="utf-8", newline="") as stream:
    cases = [tuple(int(r[k]) for k in ("a", "b", "c", "q", "release"))
             for r in csv.DictReader(stream)]


def errors(args):
    a, b, c, q, release = args
    # Recompute whole feasibility by reachable sums. Splits use the B3 theorem.
    total = a+b+c
    loads = {0}
    for size in (a, b, c):
        loads |= {s+size for s in loads}
    whole = any(total-q <= s <= q for s in loads)
    truth = {"W": whole, "P": whole and bool(release), "F": total <= 2*q}
    found = set()
    for task in pilot.tasks:
        expected = truth[pilot.targets[task]]
        assert expected == pilot.oracle(task, args), (task, args)
        if pilot.proposed(task, args) != expected:
            found.add(task)
    return found


def grid(limit, releases):
    return product(range(1, limit+1), range(1, limit+1), range(1, limit+1),
                   range(1, limit+1), releases)


def report(title, inputs):
    found = set()
    n = 0
    for args in inputs:
        found |= errors(args)
        n += 1
    print(title, n, pilot.ids(found), "remaining", pilot.ids(set("ABCDGH") - found))
    return found


original = report("examples", pilot.samples)
extra = report("B7-first-three", cases[:3])
combined = report("examples+B7-first-three", pilot.samples + cases[:3])
assert combined == original | extra
for arm in ("early", "post"):
    _, valid = pilot.review(arm)
    print("added to combined by", arm, pilot.ids(valid - combined))
assert report("B1-domain-released", grid(10, (1,))) == set("ACDGH")
assert report("B1-domain-both", grid(10, (0, 1))) == set("ABCDGH")
assert report("B8-domain", grid(11, (0, 1))) == set("ABCDGH")

# Equal case budget, chosen after seeing the seeds. This is a sensitivity test.
swap = [pilot.samples[i] for i in (1, 2, 4)] + [cases[0], cases[2]]
assert report("replace-two", swap) == combined == set("ABCDH")
assert original == set("CDH") and extra == set("ABCD")
for arm in ("early", "post"):
    _, valid = pilot.review(arm)
    fixed = valid if arm == "early" else set()
    delta_triage = len(valid) + len(combined-fixed) - len(combined)
    added = len(valid-combined)
    print(arm, "extra triage", delta_triage, "earlier", len(fixed), "extra detections", added,
          "illustrative delta H12 T1 D0 L6", 12 + delta_triage - 6*added)
    assert (delta_triage, len(fixed), added) == ((0, 4, 0) if arm == "early" else (6, 0, 1))

# The original scorer discards judge expressions. Check them against the
# implementation prompts here, ignoring only Python spelling of release.
import ast
import re


def tree(expr):
    return ast.dump(ast.parse(re.sub(r"\br\b", "released", expr), mode="eval"))


implementations = {}
for who, ids in (("one", "BCFG"), ("two", "ADEH")):
    lines = (here.parent / f"b8/design/{who}.txt").read_text(encoding="utf-8").splitlines()
    for line in lines[1:]:
        label, expr = line.split(" | ")
        k, target = label.split()
        assert target == pilot.targets[k]
        if k in ids:
            implementations[k] = tree(expr)
assert set(implementations) == set(pilot.tasks)
for k, claim in zip("GBHABCD", pilot.read("judge-input.txt")[1:], strict=True):
    _, expr, _ = claim.split(" | ")
    assert tree(expr) == implementations[k], k
print("Judge expressions match frozen implementation prompts: 7/7")

# Repeat the reviewer's negative control without editing the original evidence.
from unittest.mock import patch
import runpy

judge = here.parent / "b8/observations/judge-input.txt"
original_read = Path.read_text
raw = original_read(judge, encoding="utf-8")
clause = " and (q!=7 or z<q)"
assert raw.count(clause) == 1
changed = raw.replace(clause, "")
assert tree(changed.splitlines()[1].split(" | ")[1]) != implementations["G"]


def substitute(path, *args, **kwargs):
    if path == judge:
        return changed
    return original_read(path, *args, **kwargs)


with patch.object(Path, "read_text", substitute):
    altered = runpy.run_path(str(here.parent / "b8/pilot.py"))
    assert altered["read"]("judge-input.txt")[1] == changed.splitlines()[1]
    for arm in ("examples", "early", "post"):
        assert altered["review"](arm) == pilot.review(arm)
print("G exception removed from judge input: original findings unchanged, expression comparison differs")
