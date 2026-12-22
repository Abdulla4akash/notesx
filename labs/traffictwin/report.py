"""Check event records and write a local CSV and HTML view of the same data."""

import csv
from collections import Counter
from html import escape
from pathlib import Path

from observations import SITES


def summarise(offers, events):
    if Counter(job for job in offers) != Counter(e.job for e in events):
        raise ValueError("Each offer needs exactly one event")
    for e in events:
        if e.target not in SITES or e.decision not in {"accepted", "gate", "full"}:
            raise ValueError("Unknown target or admission decision")
        if e.decision == "accepted":
            if e.execution != e.target or e.latency_ms is None:
                raise ValueError("An accepted task needs an execution site and latency")
        elif e.execution is not None or e.latency_ms is not None:
            raise ValueError("Rejected work cannot run or have a completion latency")
    counts = Counter(e.decision for e in events)
    offered, admitted = len(offers), counts["accepted"]
    met = sum(e.on_time for e in events)
    return {
        "offered": offered, "accepted": admitted, "gate": counts["gate"],
        "full": counts["full"], "forwarded": sum(e.forwarded for e in events),
        "on_time": met, "late": admitted - met,
        "per_offer": met / offered if offered else None,
        "per_accepted": met / admitted if admitted else None,
    }


def percent(rate):
    return "n/a" if rate is None else f"{rate:.1%}"


def table(headers, rows):
    def cells(tag, values):
        return "".join(f"<{tag}>{escape(str(v))}</{tag}>" for v in values)

    body = "".join("<tr>" + cells("td", row) + "</tr>" for row in rows)
    return (f"<div><table><thead><tr>{cells('th', headers)}</tr></thead>"
            f"<tbody>{body}</tbody></table></div>")


def save(folder, runs, settings, fingerprint):
    folder = Path(folder)
    folder.mkdir(parents=True, exist_ok=False)
    headers = ["policy", "second", "substep", "slot", "vehicle", "ingress", "target",
               "execution", "decision", "work_ms", "deadline_ms", "wait_ms",
               "latency_ms", "on_time", "forwarded", "A_ms", "B_ms"]
    summary, sections = [], []
    with (folder / "events.csv").open("w", encoding="utf-8", newline="") as handle:
        writer = csv.writer(handle)
        writer.writerow(headers)
        for policy, (events, stats) in runs.items():
            summary.append([policy, stats["offered"], stats["accepted"], stats["gate"],
                            stats["full"], stats["on_time"], percent(stats["per_offer"]),
                            percent(stats["per_accepted"])])
            paths = []
            for e in events:
                j = e.job
                writer.writerow([policy, *j.key, j.vehicle, j.ingress, e.target,
                                 e.execution, e.decision, j.work_ms, j.deadline_ms,
                                 e.wait_ms, e.latency_ms, e.on_time, e.forwarded, *e.after.values()])
                result = ("on time" if e.on_time else "late") if e.execution else e.decision
                latency = e.latency_ms if e.latency_ms is not None else "—"
                paths.append(["/".join(map(str, j.key)), j.vehicle, j.ingress, e.target,
                              e.execution or "—", e.wait_ms, latency, result, *e.after.values()])
            detail = table(["t/k/slot", "Car", "In", "Pick", "Run", "Wait", "Latency",
                            "Outcome", "A after", "B after"], paths)
            sections.append(f"<h2>{escape(policy)}</h2>{detail}")
    totals = table(["Policy", "Offered", "Accepted", "Gate", "Full", "On time",
                    "Per offer", "Per accepted"], summary)
    html = """<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>TrafficTwin lab replay</title><style>
body{font:16px/1.55 system-ui;max-width:68rem;margin:auto;padding:1rem;color:#162f3b}
table{width:100%;border-collapse:collapse;font-size:.9rem;white-space:nowrap}
div{overflow:auto}th,td{padding:.5rem;text-align:left;border-bottom:1px solid #c2d6dc}
th{background:#d9f1eb}tr:nth-child(even){background:#f3f8fa}code{overflow-wrap:anywhere}
</style><main><h1>TrafficTwin lab replay</h1>"""
    html += f"<p>Synthetic traffic · {escape(settings)}</p>{totals}"
    html += ("<p>Find the same second, substep and vehicle slot in each policy. "
             "Wait, latency and remaining work are in ms. A dash means no execution.</p>")
    html += "".join(sections)
    html += f"<p>Inputs (SHA-256) <code>{escape(fingerprint)}</code></p></main></html>"
    (folder / "replay.html").write_text(html, encoding="utf-8")
