"""B5. Exact whole-order decisions for two identical trucks. Standard library only."""
from collections import defaultdict
from itertools import combinations_with_replacement, product
from math import comb

if not __debug__:
    raise SystemExit("Run without -O so the checks execute.")


def summary(orders):
    return len(orders), sum(orders), max(orders)


def extended(orders):
    return (*summary(orders), min(orders))


def capacity_needed(orders):
    """Minimum possible heavier load, with a positional assignment attaining it."""
    total = sum(orders)
    def assignments():
        for bits in product((0, 1), repeat=len(orders)):
            left = sum(n for n, truck in zip(orders, bits) if truck == 0)
            yield max(left, total - left), bits

    peak, bits = min(assignments())
    # Cross-check every capacity via reachable sums on truck zero.
    sums = {0}
    for size in orders:
        sums = sums | {s + size for s in sums}
    assert peak == min(max(s, total - s) for s in sums)
    assert len(bits) == len(orders) and set(bits) <= {0, 1}
    loads = [0, 0]
    for i, size in enumerate(orders):
        loads[bits[i]] += size
    assert max(loads) == peak and sum(loads) == total
    return peak, bits


def four(key, q):
    count, total, largest, smallest = key
    assert count == 4
    return ((largest <= q and total - largest <= q) or
            (largest + smallest <= q and total - largest - smallest <= q))


def show(label, q, yes, no):
    assert summary(yes) == summary(no)
    print(label, "q", q, "summary", summary(yes))
    for orders, expected in ((yes, True), (no, False)):
        peak, bits = capacity_needed(orders)
        assert (peak <= q) == expected
        trucks = tuple(tuple(n for n, b in zip(orders, bits) if b == k) for k in (0, 1))
        print(" ", expected, orders, "min", min(orders), "best peak", peak,
              "assignment", bits, "trucks", trucks)


def collisions(peaks, q, key):
    groups = defaultdict(lambda: ([], []))
    for orders, peak in peaks.items():
        groups[key(orders)][peak <= q].append(orders)
    mixed = [(no, yes) for no, yes in groups.values() if no and yes]
    pairs = sum(len(no) * len(yes) for no, yes in mixed)
    involved = sum(len(no) + len(yes) for no, yes in mixed)
    # Choose the lightest, then lexicographically first feasible/infeasible pair.
    witness = min(((sum(yes[0]), yes[0], no[0]) for no, yes in mixed), default=None)
    return (len(groups), len(mixed), involved, pairs), witness


def main():
    show("P2", 10, (2, 8, 5, 5), (4, 4, 4, 8))
    print("q=10: n multisets | groups mixed involved opposite-pairs | same with minimum")
    examples = []
    for n in range(3, 7):
        peaks = {o: capacity_needed(o)[0]
                 for o in combinations_with_replacement(range(1, 11), n)}
        assert len(peaks) == comb(9 + n, n)
        candidates = []
        for q in range(1, 11):
            base, _ = collisions(peaks, q, summary)
            extra, pair = collisions(peaks, q, extended)
            assert extra[2] <= base[2] and extra[3] <= base[3]
            if n == 3:
                assert base[1] == 0
            if n == 4:
                assert extra[1] == 0
                assert all(four(extended(o), q) == (p <= q) for o, p in peaks.items())
            if pair:
                _, yes, no = pair
                assert extended(yes) == extended(no)
                candidates.append((q, yes, no))
            if q == 10:
                print(n, len(peaks), "|", *base, "|", *extra)
        if n >= 5:
            assert candidates and candidates[-1][0] == 10
            examples.extend([("first capacity", *candidates[0]), ("ten", *candidates[-1])])
    assert [q for _, q, _, _ in examples] == [7, 10, 9, 10]
    for example in examples:
        show(*example)

    # Samples of the arbitrary-count construction in the research note.
    for t in range(8):
        k = t + 1
        q = 7*k + t
        yes = (k, 2*k, 3*k, 4*k, 4*k) + (1,) * t
        no = (k, k, 4*k, 4*k, 4*k) + (1,) * t
        assert extended(yes) == extended(no)
        assert capacity_needed(yes)[0] <= q < capacity_needed(no)[0]
    print("Scaled family checked for 5 through 12 orders.")


if __name__ == "__main__":
    main()
