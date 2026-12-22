---
subject: COMP66060
chapter: 8
title: "Build a replay you can inspect"
language: en
---

A percentage can tell you that a policy missed two deadlines. A useful dashboard should also tell you **which two jobs**, **where they went** and **why they missed**. Build the page from the same event records you used for the totals.

Open `starter/report.py`. The supplied `save` function writes an event CSV and a local HTML page. Your last missing function is `table(headers, rows)`.

## Render a table

Build one header row with `th` cells. Build the body from `td` cells, one row per record. Convert each value to a string and use `html.escape` before inserting it. For example, a label containing `<elm>` should be displayed as text. The starter already imports `escape` for you.

<details>
<summary>Show the table renderer</summary>

```python
def table(headers, rows):
    def cells(tag, values):
        return "".join(f"<{tag}>{escape(str(v))}</{tag}>" for v in values)

    body = "".join("<tr>" + cells("td", row) + "</tr>" for row in rows)
    return (f"<div><table><thead><tr>{cells('th', headers)}</tr></thead>"
            f"<tbody>{body}</tbody></table></div>")
```

The surrounding `div` lets the report scroll wide tables horizontally on a phone. The report needs no external scripts, database or web server.

</details>

```sh
python3 -m unittest test_lab.Reports
python3 -m unittest -v
python3 run.py --out my-run
python3 run.py --forward-ms 10 --out delayed
```

All 23 tests should now pass. Open `my-run/replay.html` and `delayed/replay.html` side by side. Change the folder names on later runs to preserve the first comparison.

## Follow a single job

Find `oak`. Its key is written as `0/0/2` in the report. You can also filter the CSV by its three key columns. Every policy should contribute exactly one row for that key.

| Field for oak | Batch | Per task | Per task + 10 ms |
|---|---|---|---|
| Ingress | B | B | B |
| Proposed site | A | A | A |
| Execution | — | A | A |
| Work ahead | 60 ms | 30 ms | 30 ms |
| Total latency | — | 60 ms | 70 ms |
| Outcome | Gate refusal | On time | Late |

The batch rule sent the job to A, where the backlog already equalled its 60 ms deadline. The gate therefore rejected it. Under per-task routing the queue had only 30 ms left. Adding 10 ms for forwarding changed the outcome even though the queue and destination were unchanged.

## Query the CSV directly

Run this short check from `starter` after creating `delayed`. You can save it as `inspect_job.py`.

```python
import csv

with open("delayed/events.csv", newline="", encoding="utf-8") as file:
    for row in csv.DictReader(file):
        key = row["second"], row["substep"], row["slot"]
        if key == ("0", "0", "2"):
            print(row["policy"], row["decision"],
                  row["execution"] or "—", row["latency_ms"] or "—")
```

This works even if another vehicle later reuses slot 2. Filtering on just the vehicle name would also combine different jobs when the same car makes several requests.

## Bind the report to its inputs

Compare the input fingerprint at the foot of both pages. It should match. The run settings at the top should differ. The fingerprint tracks the two CSV files. It tells you nothing about which version of `dispatch.py` ran. When you extend the lab, save the code revision and command with each run too.

In TrafficTwin I separated the calculations from the interface. A reader can follow a metric back to the supporting records through the [provenance query functions](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/provenance/query.py). This small report gives you the same starting point with a row key and a reproducible input pair.

<details>
<summary>Why does a rejected row have a wait value but no latency?</summary>

The wait field records how much work was ahead at the proposed site when it was inspected. Once the server refuses the job, the job never experiences that queue. Leaving latency empty prevents a refusal from becoming a zero-time completion.

</details>
