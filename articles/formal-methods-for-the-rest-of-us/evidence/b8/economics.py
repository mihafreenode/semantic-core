"""Illustrative economics in equivalent human minutes, never measured savings."""
import csv
from statistics import median
from pilot import here, score

counts = score()
with (here / "observations/timing.csv").open(encoding="utf-8", newline="") as stream:
    timings = list(csv.DictReader(stream))
assert len(timings) == 36
for arm in counts:
    rows = [r for r in timings if r["arm"] == arm]
    assert sorted(int(r["round"]) for r in rows) == list(range(1, 13))
    assert all(sum(int(r["position"]) == p for r in rows) == 4 for p in (1, 2, 3))
    times = [float(r["us_per_batch"]) for r in rows]
    print(arm, "recorded replay us min/median/max", *(f"{v:.3f}" for v in (min(times), median(times), max(times))))


def incremental(arm, overhead, triage, earlier, miss):
    fixes, events, escapes = counts[arm]
    _, base_events, base_escapes = counts["examples"]
    return (overhead + (events-base_events)*triage - fixes*earlier
            - (base_escapes-escapes)*miss)


print("illustrations: incremental minutes vs examples (negative favours assistance)")
print("scenario overhead triage earlier miss | post early")
for name, overhead, triage, earlier, miss in [
        ("no-benefit", 12, 1, 0, 0), ("tie", 12, 1, 0, 6),
        ("repair-saving", 12, 1, 5, 6), ("costly-miss", 12, 1, 5, 60),
        ("high-overhead", 36, 2, 2, 5), ("no-cost-no-value", 0, 0, 0, 0)]:
    result = [incremental(arm, overhead, triage, earlier, miss) for arm in ("post", "early")]
    print(name, overhead, triage, earlier, miss, "|", *result)
print("zero incremental cost: break-even miss penalty in minutes at overhead=12, triage=1")
for arm in ("post", "early"):
    for earlier in (0, 2, 5):
        threshold = incremental(arm, 12, 1, earlier, 0) / (counts["examples"][2]-counts[arm][2])
        assert abs(incremental(arm, 12, 1, earlier, threshold)) < 1e-8
        print(arm, "earlier", earlier, "threshold", threshold)
