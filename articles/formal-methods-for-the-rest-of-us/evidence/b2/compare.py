"""B2 comparison. Run with Python 3 and assertions enabled."""
from itertools import product
from pathlib import Path
import runpy
import sys

here = Path(__file__).resolve().parent
bundle = here.parents[1] / "two-trucks"
frozen = here / "frozen"
if not __debug__:
    raise SystemExit("Enable assertions for the frozen tests.")
prompt = (frozen / "prompt.txt").read_text(encoding="utf-8")
assert prompt.split("\nRULE.md\n", 1)[1].rstrip() == (bundle / "RULE.md").read_text().rstrip()
submission = runpy.run_path(str(frozen / "derived.py"), run_name="__main__")
derive = submission["reference"]
sys.path.insert(0, str(bundle))
from dispatch import fits
from reference import reference

for case, expected in submission["cases"]:
    assert reference(*case) is expected, case
    if fits(*case) != expected:
        print("Submitted test exposing candidate:", case, "expected", expected)


def compare(label, sizes, capacities):
    differences = {"derived": [], "candidate": []}
    total = feasible = 0
    for case in product(sizes, sizes, sizes, capacities):
        total += 1
        truth = reference(*case)
        feasible += truth
        for name, result in (("derived", derive(*case)), ("candidate", fits(*case))):
            if result is not truth:
                differences[name].append((case, truth))
    print(label, total, "inputs,", feasible, "feasible")
    for name, errors in differences.items():
        rejects = sum(truth for _, truth in errors)
        print(name, len(errors) - rejects, "false accepts,", rejects, "false rejects")
        if errors:
            case, truth = min(errors, key=lambda e: (sum(e[0][:3]), e[0]))
            print("Minimum disagreement:", case, "enumeration", truth)
    return total, feasible, len(differences["derived"]), len(differences["candidate"])


original = compare("Original", range(1, 11), range(1, 11))
held_out = compare("Held out", range(1, 23), range(11, 21))
assert original[2:] == (0, 200) and held_out[2] == 0
