"""Build the student download and its on-page replay from one tested example."""

import ast
import csv
import io
import json
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
LAB = ROOT / "labs/traffictwin"
sys.path.insert(0, str(LAB))
sys.dont_write_bytecode = True

from dispatch import POLICIES, replay
from observations import read_offers

# Allowlist the download. No local runs, generated files, or machine-specific data.
FILES = ("observations.py", "queues.py", "dispatch.py", "report.py", "run.py",
         "make_sumo.py", "compare.py", "export_bundles.py", "test_lab.py", "sample/positions.csv", "sample/offers.csv")
EXERCISES = {
    "position_for": (2, "Resolve the vehicle and its coordinate by second and slot."),
    "nearest": (3, "Find the closest site and prefer A on a tie."),
    "admit": (4, "Check the deadline gate, then the cap. Reserve only accepted jobs."),
    "least_busy": (5, "Minimise remaining work, then site name."),
    "select": (5, "Choose a site and return the updated round-robin pointer."),
    "summarise": (6, "Reconcile the job log and compute the two rates."),
    "contrast": (7, "Check matching seeds and subtract the paired scores in points."),
    "table": (8, "Escape each cell and create the HTML table."),
}


def starter(name, payload):
    if not name.endswith(".py"):
        return payload
    source = payload.decode("utf-8")
    lines = source.splitlines(keepends=True)
    functions = [f for f in ast.walk(ast.parse(source))
                 if isinstance(f, ast.FunctionDef) and f.name in EXERCISES]
    for fn in sorted(functions, key=lambda f: f.lineno, reverse=True):
        number, hint = EXERCISES[fn.name]
        indent = " " * (fn.col_offset + 4)
        lines[fn.lineno:fn.end_lineno] = [
            f"{indent}# Lesson {number}. {hint}\n",
            f'{indent}raise NotImplementedError("Lesson {number} · {fn.name}")\n',
        ]
    return "".join(lines).encode("utf-8")


def archive():
    data = io.BytesIO()
    with ZipFile(data, "w") as out:
        def add(path, payload):
            info = ZipInfo("traffictwin-lab/" + path, (2026, 1, 1, 0, 0, 0))
            info.external_attr = 0o100644 << 16
            out.writestr(info, payload, compress_type=ZIP_DEFLATED, compresslevel=9)

        add("README.md", (LAB / "README.md").read_bytes())
        for name in FILES:
            data_bytes = (LAB / name).read_bytes()
            add("solution/" + name, data_bytes)
            add("starter/" + name, starter(name, data_bytes))
    return data.getvalue()


def replay_data():
    jobs = read_offers()
    with (LAB / "sample/positions.csv").open(encoding="utf-8", newline="") as stream:
        positions = {(int(row["second"]), int(row["slot"])): int(row["x_m"])
                     for row in csv.DictReader(stream)}
    data = {}
    for policy in POLICIES:
        data[policy] = {}
        for cost in (0, 10):
            frames = []
            hits = 0
            for e in replay(jobs, policy, forward_ms=cost):
                hits += int(e.on_time)
                frames.append(dict(car=e.job.vehicle, x=positions[e.job.second, e.job.slot],
                                   ingress=e.job.ingress, target=e.target,
                                   execution=e.execution, wait=e.wait_ms, latency=e.latency_ms,
                                   work=e.job.work_ms, deadline=e.job.deadline_ms, met=e.on_time,
                                   hits=hits, a=e.after["A"], b=e.after["B"]))
            data[policy][str(cost)] = frames
    return (json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n").encode()


if __name__ == "__main__":
    for target, payload in [
        (ROOT / "public/comp66060/traffictwin-lab.zip", archive()),
        (ROOT / "src/data/traffictwin.json", replay_data()),
    ]:
        if "--check" in sys.argv:
            if target.read_bytes() != payload:
                raise SystemExit(f"Rebuild {target.name} with python scripts/package-traffictwin.py")
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(payload)
        print(target.name, len(payload), "bytes")
