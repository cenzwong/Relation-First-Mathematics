"""Time exact small integer affine evaluations. No randomness or I/O in loop."""

import json
import platform
import statistics
import timeit
from pathlib import Path

from relation_first import Arrow, evaluate

root = Path(__file__).parent
results = {
    "system": platform.platform(),
    "cpu": platform.machine(),
    "python": platform.python_version(),
    "repeat": 7,
    "loops": 20,
    "rows": [],
}
original = (Arrow("A", 4), Arrow("M", 2), Arrow("A", 1), Arrow("M", 3), Arrow("A", 5))
short = (Arrow("M", 6), Arrow("A", 32))
functions = {
    "direct": lambda x: 3 * (2 * (x + 4) + 1) + 5,
    "reduced": lambda x: 6 * x + 32,
    "path": lambda x: evaluate(x, *original),
    "short path": lambda x: evaluate(x, *short),
}
table = ["| Method | Inputs | Median µs per batch |", "|---|---:|---:|"]
for n in (10, 100, 1000):
    for name, fn in functions.items():
        assert all(fn(x) == 6 * x + 32 for x in range(n))
        samples = timeit.repeat(
            lambda f=fn, size=n: [f(x) for x in range(size)], number=20, repeat=7
        )
        results["rows"].append({"name": name, "size": n, "seconds": samples})
        table.append(f"| {name} | {n} | {statistics.median(samples) * 50000:.2f} |")
(root / "raw.json").write_text(json.dumps(results, indent=2) + "\n")
(root / "summary.md").write_text("# Affine evaluation\n\n" + "\n".join(table) + "\n")
