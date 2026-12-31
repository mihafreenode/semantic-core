"""Synthetic B6 shipment. Run without -O. No operational inputs or side effects."""
from itertools import product
from pathlib import Path
import sys

if not __debug__:
    raise SystemExit("Assertions required")
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "two-trucks"))
from dispatch import fits
from reference import reference

# Line ID, whole-order ID, count, source unit. Fixture rule: one pair = two pallets.
BASE = (("L1", "A", 2, "pair"), ("L2", "A", 2, "pallet"),
        ("L3", "B", 6, "pallet"), ("L4", "C", 4, "pallet"))
EDIT = BASE[:-1] + (("L4", "C", 5, "pallet"),)


def positive(n):
    if type(n) is not int or n < 1:
        raise ValueError("positive integer required")
    return n


def intake(lines, fault=None):
    sizes = {}
    seen = set()
    for line, order, count, unit in lines:
        if not line or not order or line in seen or unit not in ("pair", "pallet"):
            raise ValueError("invalid line")
        seen.add(line)
        scale = 2 if unit == "pair" and fault != "ignore-unit" else 1
        key = line if fault == "split-lines" else order
        sizes[key] = sizes.get(key, 0) + positive(count) * scale
    if not sizes:
        raise ValueError("empty fixture")
    return sizes


def summary(sizes):
    values = sizes.values()
    return len(sizes), sum(values), max(values), min(values)


def plan(sizes, q):
    for bits in product((0, 1), repeat=len(sizes)):
        loads = [0, 0]
        for n, truck in zip(sizes.values(), bits):
            loads[truck] += n
        if max(loads) <= q:
            return dict(zip(sizes, bits))
    return None


def valid(sizes, q, manifest):
    if manifest is None or manifest.keys() != sizes.keys():
        return False
    remaining = [q, q]
    for order, truck in manifest.items():
        if truck not in (0, 1):
            return False
        remaining[truck] -= sizes[order]
    return min(remaining) >= 0


def decide(lines, q=10, release=True, fault=None):
    positive(q)
    sizes = intake(lines, fault)
    count, total, largest, smallest = summary(sizes)
    shortlist = largest <= q and total <= 2*q
    manifest = plan(sizes, q) if shortlist else None
    if count == 3:
        assert shortlist == fits(*sizes.values(), q)
        assert (manifest is not None) == reference(*sizes.values(), q)
    if manifest is not None:
        assert valid(sizes, q, manifest)
    approved = shortlist if fault == "trust-screen" else manifest is not None
    commit = approved and (release or fault == "skip-release")
    return sizes, summary(sizes), shortlist, manifest, commit


def reconcile(lines, q, manifest, fault):
    if fault == "split-lines" and manifest is not None:
        # Project line assignments back to whole orders, refusing split orders.
        grouped = {}
        for line, order, _, _ in lines:
            if grouped.setdefault(order, manifest[line]) != manifest[line]:
                return False
        manifest = grouped
    return valid(intake(lines), q, manifest)


def trace(label, lines, q=10, release=True, fault=None):
    sizes, fields, shortlisted, manifest, commit = decide(lines, q, release, fault)
    # Reconcile the planner's IDs and loads with the intended fixture reading.
    sound = reconcile(lines, q, manifest, fault)
    print(label, "q", q, "sizes", sizes, "summary", fields, "shortlist", shortlisted,
          "plan", manifest, "release", release, "commit", commit, "valid-plan", sound)
    return shortlisted, manifest is not None, commit, sound


def controls():
    for bad in (("L5", "D", 1, "box"), ("L1", "D", 1, "pallet"),
                ("L5", "D", 0, "pallet"), ("L5", "D", True, "pallet")):
        try:
            decide(BASE + (bad,))
        except ValueError:
            continue
        raise AssertionError(bad)
    print("Rejected unknown unit, duplicate line, zero and Boolean quantity.")
    assert trace("baseline", BASE) == (True, True, True, True)
    assert trace("capacity-9", BASE, q=9) == (True, False, False, False)
    assert trace("C-plus-one", EDIT) == (True, False, False, False)
    for fault in ("ignore-unit", "split-lines"):
        assert trace(fault, EDIT, fault=fault) == (True, True, True, False)
    assert trace("trust-screen", EDIT, fault="trust-screen") == (True, False, True, False)
    assert trace("held", BASE, release=False) == (True, True, False, True)
    assert trace("skip-release", BASE, release=False, fault="skip-release") == (True, True, True, True)


def generator():
    # Keep A and B fixed. Vary C over 1..10 pallets with the same four lines.
    rows = []
    for c in range(1, 11):
        lines = BASE[:-1] + (("L4", "C", c, "pallet"),)
        expected = reference(6, 6, c, 10)
        assert decide(lines)[-1] == expected
        errors, bad_plans = [], []
        for fault in ("ignore-unit", "split-lines", "trust-screen"):
            _, _, _, plan_used, commit = decide(lines, fault=fault)
            errors.append(commit != expected)
            bad_plans.append(commit and not reconcile(lines, 10, plan_used, fault))
        rows.append((c, expected, errors, bad_plans))
    for name, subset, counts in [("all", rows, [6, 4, 4]),
                                 ("feasible-only", [r for r in rows if r[1]], [0, 0, 0])]:
        for col, metric in ((2, "wrong decision"), (3, "unsupported commitment")):
            failures = [[r[0] for r in subset if r[col][i]] for i in range(3)]
            print(name, "cases", len(subset), metric, "C values (unit, grouping, screen)", failures)
            if col == 2:
                assert list(map(len, failures)) == counts
            else:
                assert failures[0] == [r[0] for r in subset]
                assert failures[1:] == ([list(range(5, 9))] * 2 if name == "all" else [[], []])


def cancellation():
    # t0: confirmed. t1: cancellation of B received. t2: dispatch reads a manifest.
    sizes, _, _, booked, committed = decide(BASE)
    assert committed
    target = "B"
    live = {k: v for k, v in sizes.items() if k != target}
    first_equal = next(k for k in sizes if sizes[k] == sizes[target])
    for name, removed in (("by-ID", target), ("by-size", first_equal), ("stale", None)):
        active = {k: v for k, v in sizes.items() if k != removed}
        manifest = booked if removed is None else plan(active, 10)
        assert valid(active, 10, manifest)
        cancelled = sorted(manifest.keys() - live.keys())
        missing = sorted(live.keys() - manifest.keys())
        print(name, "removed", removed, "summary", summary(active), "dispatch", manifest,
              "cancelled-on-truck", cancelled, "missing-live", missing)
        assert (summary(active) == summary(live)) == (name != "stale")
        assert valid(live, 10, manifest) == (name == "by-ID")
        assert cancelled == ([] if name == "by-ID" else ["B"])
        assert missing == (["A"] if name == "by-size" else [])
    assert booked == {"A": 0, "B": 1, "C": 0}  # original confirmation unchanged


if __name__ == "__main__":
    print("Source", BASE)
    controls()
    generator()
    cancellation()
