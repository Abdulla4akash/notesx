---
subject: COMP66060
chapter: 6
title: "Count every offer and every miss"
language: en
---

The batch policy reports 100% on-time service among accepted tasks. It also leaves half the vehicles without an on-time result. Both statements are true. The difference is which requests you count.

Open `starter/report.py`. Complete `summarise(offers, events)` so a bad event log cannot silently produce a good-looking score.

## Match the log to the input

Run `python3 dispatch.py` and inspect one event. Each input offer needs one decision. Comparing the lengths of the lists is too weak. A duplicated job and a missing job can cancel each other.

Use `Counter` to compare the multiplicity of each offer on both sides. The immutable `Offer` object includes the job key, vehicle, ingress, work and deadline. Comparing these objects also catches a job that was silently changed.

Then validate the fields. In this lab an accepted job has a latency and executes at the selected target. A refused one has neither an execution site nor a completion latency. An empty field keeps a rejected request distinct from an instantaneous completion.

## Check two kinds of conservation

For the lab each job ends in one of three admission categories.

$$N_{\mathrm{offered}} = N_{\mathrm{accepted}} + N_{\mathrm{gate}} + N_{\mathrm{full}}$$

Split accepted requests again into on-time and late. A forwarded job belongs to one of those groups already. Adding it as a fourth admission category would double-count it.

Work is measured in milliseconds. Starting from empty queues, `replay` checks a second identity after every decision.

$$W_{\mathrm{reserved}} = W_{\mathrm{served}} + W_{\mathrm{remaining}}$$

At the end of the four simultaneous per-task decisions, 120 ms have been reserved, zero have elapsed, and each server has 60 ms left. We can predict the finish times because the service order and durations are already set. That prediction is distinct from observing a returned result in a real vehicle.

## Use the right denominator

| Count for the batch example | Value |
|---|---:|
| Offered | 4 |
| Accepted | 2 |
| Gate refusals | 2 |
| Full-queue refusals | 0 |
| On time | 2 |

For a vehicle sending an offer, the success rate is $2/4 = 50\%$. For an operator examining accepted work, it is $2/2 = 100\%$. I used the first measure for the system comparison. Otherwise a rule can make its score look better by turning away difficult jobs.

When the denominator is zero, return `None`. The display function prints `n/a`. This is especially useful for an empty slice of a larger trace.

<details>
<summary>Show the complete summarise function</summary>

```python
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
```

`e.on_time` is a Boolean. Summing these flags counts successes. The property in `dispatch.py` excludes missing latency and accepts a finish exactly on the deadline.

</details>

```sh
python3 -m unittest test_lab.Accounting
python3 run.py --policy batch
python3 run.py --policy batch --no-gate
```

## Explain the difference

With the gate disabled, all four jobs join A. Their latencies are 30, 60, 90 and 120 ms. The final two jobs are now late instead of refused. Two of the four still meet the deadline. The conditional rate falls from 100% to 50%.

<details>
<summary>What if one job disappears and another is logged twice?</summary>

There are still four rows. The counter of offers differs because one key occurs twice and another occurs zero times. See `test_corrupt_logs` in `test_lab.py` for a small regression test that catches it.

</details>
