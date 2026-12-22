"""Export synthetic FIFO completions as one TrafficTwin task bundle per policy."""

import argparse
import csv
import hashlib
import json
from datetime import datetime, timezone
from pathlib import Path

from dispatch import POLICIES, replay
from observations import SAMPLE, read_offers
from report import summarise
from run import fingerprint

COLUMNS = ["task_id", "vehicle_id", "task_class", "arrival_time", "deadline_ms",
           "decision", "completed", "completion_time", "latency_ms", "target_id", "drop_reason"]


def task_row(event):
    job = event.job
    # FIFO with no cancellation: every accepted job has a modelled finish,
    # including jobs that finish too late. A refusal has no finish time.
    finished = event.latency_ms is not None
    end = job.second + event.latency_ms / 1000 if finished else None
    return ["-".join(map(str, job.key)), job.vehicle, "T1", job.second, job.deadline_ms,
            "v2i", str(finished).lower(), end, event.latency_ms, event.execution,
            "" if finished else event.decision]


def write_document(path, data):
    # JSON mapping syntax is also valid YAML and needs no Python dependency.
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def export(folder, data=SAMPLE, forward_ms=0):
    if forward_ms < 0:
        raise ValueError("Forwarding cost must be non-negative")
    source = fingerprint(data)
    jobs = read_offers(data)
    if fingerprint(data) != source:
        raise ValueError("Inputs changed while reading")
    folder.mkdir(parents=True, exist_ok=False)
    created = datetime.now(timezone.utc).isoformat()
    for policy in POLICIES:
        events = replay(jobs, policy, forward_ms=forward_ms)
        summarise(jobs, events)
        dest = folder / policy
        dest.mkdir()
        tasks = dest / "tasks.csv"
        with tasks.open("w", encoding="utf-8", newline="") as f:
            writer = csv.writer(f)
            writer.writerow(COLUMNS)
            writer.writerows(map(task_row, events))

        digest = hashlib.sha256(tasks.read_bytes()).hexdigest()
        tag = f"lab-{source[:12]}-{policy}-{forward_ms}-{digest[:12]}"
        seed_id = f"seed-{tag}"
        note = (f"Synthetic one-class FIFO example. Modelled finishes include late tasks. "
                f"Cap 4, deadline gate on, forwarding {forward_ms} ms. "
                f"Fixed inputs, no random draws in replay. Input SHA-256 {source}.")
        seed = {
            "id": seed_id, "name": f"Teaching lab {policy}", "description": note,
            "workload": {"class_mix": {"T1": 1.0}},
            "fleet": {"count": len({j.vehicle for j in jobs})},
            "infrastructure": {"rsu_count": 2}, "allowed_decisions": ["v2i"],
            "policy": {"algorithm": policy}, "evaluation": {"random_seed": 0},
            "provenance": {"created_by": "TrafficTwin lab", "source": "Synthetic jobs"},
        }
        write_document(dest / "seed.yaml", {"schema_version": "1.0", "seed": seed})
        write_document(dest / "manifest.yaml", {
            "schema_version": "1.0",
            "bundle": {"bundle_id": f"bundle-{tag}", "created_at": created,
                       "source": "synthetic_lab"},
            "run": {"run_id": f"run-{tag}", "experiment_id": f"exp-{source[:12]}-{forward_ms}",
                    "seed_id": seed_id, "algorithm": policy, "random_seed": 0,
                    "execution_mode": "synthetic"},
            "environment": {"name": "TrafficTwin teaching model", "version": "1.0"},
            "files": {"tasks": {
                "path": "tasks.csv", "schema_version": "1.0", "required": True,
                "required_columns": COLUMNS,
                "units": {"arrival_time": "s", "completion_time": "s",
                          "deadline_ms": "ms", "latency_ms": "ms"},
                "checksum_sha256": digest,
            }},
            "provenance": {"producer": "TrafficTwin lab", "notes": note},
        })


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, help="new output directory")
    parser.add_argument("--data", type=Path, default=SAMPLE)
    parser.add_argument("--forward-ms", type=int, default=0)
    args = parser.parse_args()
    try:
        export(args.folder, args.data, args.forward_ms)
        print("Saved", ", ".join(POLICIES), "in", args.folder)
    except (OSError, ValueError) as exc:
        parser.error(str(exc))
