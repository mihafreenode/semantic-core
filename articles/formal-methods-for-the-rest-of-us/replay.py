"""Read-only replay. Compare supplied results and check by reachable subset sums."""
from hashlib import sha256
from itertools import product
from pathlib import Path
import subprocess
import sys
import zipfile

root = Path(__file__).resolve().parent
bundle = root / "two-trucks"
original = root / "evidence/original"


def require(ok, message):
    if not ok:
        raise SystemExit(message)


for name, digest in [
    ("All-ten-bugs.md", "28ae8a412b66063fc612d10a5d6100d8aa69ea471a366c47bf6279234cf0247b"),
    ("Two-trucks.zip", "e1610f4628ebecdd70a0d4479e82ecd85ec346f224ef1c74048688fcb198ef02"),
]:
    require(sha256((original / name).read_bytes()).hexdigest() == digest, name + " changed")

with zipfile.ZipFile(original / "Two-trucks.zip") as archive:
    require(len(archive.namelist()) == 13, "unexpected archive size")
    for name in archive.namelist():
        require(archive.read(name) == (root / name).read_bytes(), name + " changed")
require((original / "All-ten-bugs.md").read_bytes() == (bundle / "All-ten-bugs.md").read_bytes(),
        "draft copies differ")
print("Attachment hashes, 13 extracted members and both draft copies match.")


def run(*args):
    return subprocess.check_output(args, cwd=bundle, text=True, timeout=60)


print(sys.version.split()[0], sys.platform, run("z3", "-version").strip())
for script, record in [("run.py", "results.txt"), ("more.py", "more-results.txt"),
                       ("verify.py", "solver.txt")]:
    output = run(sys.executable, "-E", "-B", script)
    print("---", script)
    print(output, end="")
    require(output == (bundle / record).read_text(encoding="utf-8"), record + " differs")
require(run("z3", "-smt2", "proof.smt2") == output, "direct Z3 output differs")
print("All three transcripts and direct solver output match.")


def feasible(orders, q):
    # Reachable loads on the first truck. Everything else goes on the second.
    sums = {0}
    for size in orders:
        sums |= {s + size for s in sums if s + size <= q}
    return max(sums) >= sum(orders) - q


sys.dont_write_bytecode = True
sys.path.insert(0, str(bundle))
from dispatch import fits
from reference import reference

errors = []
for a, b, c, q in product(range(1, 11), repeat=4):
    case = (a, b, c, q)
    truth = feasible(case[:3], q)
    require(reference(*case) == truth, case)
    if fits(*case) != truth:
        require(not truth, case)
        errors.append(case)
fixed = [case for case in errors if case[-1] == 10]
key = lambda case: (sum(case[:3]), case)
summary = len(errors), len(fixed), min(errors, key=key), min(fixed, key=key)
require(summary == (200, 70, (2, 2, 2, 3), (5, 6, 6, 10)), summary)
print("Subset sums agree with reference on 10000 inputs. False accepts and minima:", summary)
for orders, expected in [((4, 4, 4, 8), False), ((2, 8, 5, 5), True)]:
    require(feasible(orders, 10) == expected, orders)
print("Subset sums confirm opposite decisions for the two four-order shipments.")
