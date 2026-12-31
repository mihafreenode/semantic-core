"""Run recorded experiments with assertions enabled and compare entire stdout."""
from pathlib import Path
import subprocess
import sys

root = Path(__file__).resolve().parents[2]
scripts = ["generators", "compare", "implications", "sensitivity",
           "shipments", "trace", "questions"]
runs = [("replay.py", "evidence/replay/windows.txt")]
runs += [(f"evidence/b{i}/{name}.py", f"evidence/b{i}/results.txt")
         for i, name in enumerate(scripts, 1)]
runs += [("evidence/b8/pilot.py", "evidence/b8/observations/scores.txt"),
         ("evidence/b8/economics.py", "evidence/b8/observations/economics.txt"),
         ("evidence/review-01/controls.py", "evidence/review-01/results.txt")]
for script, record in runs:
    result = subprocess.run([sys.executable, "-E", "-B", script], cwd=root,
                            stdout=subprocess.PIPE, text=True, timeout=120, check=True)
    if result.stdout != (root / record).read_text(encoding="utf-8"):
        raise SystemExit(f"Transcript mismatch: {script} vs {record}")
    print("MATCH", script)
