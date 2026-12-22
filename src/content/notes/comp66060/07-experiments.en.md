---
subject: COMP66060
chapter: 7
title: "Compare policies on the same traffic"
language: en
---

If you change the destination rule and the admission gate together, you cannot tell which change produced a difference. Build a small comparison where every row answers one question.

Use `starter/run.py` after lesson 6. You can now run all four policies. Leave out `--out` until you have implemented the HTML table.

## Separate placement and admission

```sh
python3 run.py
python3 run.py --no-gate
```

Compare the `ingress` and `batch` rows within a run to vary placement at a fixed gate setting. Compare the same row across the two runs to vary admission at a fixed placement rule. Both comparisons use the same offers and service times.

| What to vary | Run | What stays fixed |
|---|---|---|
| Available spaces | `python3 run.py --cap 1` | Work per job |
| Forwarding cost | `python3 run.py --forward-ms 10` | Placement and queues |
| Dispatch frequency | Compare `batch` with `per_task` | Workload measure and gate |

This is how I separated the infrastructure decisions in my MSc experiments. A useful control was to keep computation at the radio entry site while applying the same deadline gate used by the alternative scheduler.

## Price a forwarded task

Set the cost to 10 ms. Under `per_task`, `oak` enters at B, runs at A and waits 30 ms. It takes 30 ms to execute. The total becomes $30 + 30 + 10 = 70$ ms. It now misses the 60 ms deadline.

In the teaching model this extra cost changes the task latency alone. The server reservations stay the same. A model where forwarding changes the arrival order would need a network event queue and a different experiment.

## Pair workloads by seed

The four equal jobs hide a weakness of round-robin. Open `compare.py`. Its supplied `vary` function draws one service time per vehicle and keeps that value for the whole draw. Sorting the vehicle names fixes the order in which random numbers are consumed.

```python
def vary(base, seed):
    rng = random.Random(seed)
    work = {car: rng.choice((15, 30, 45, 60)) for car in sorted({j.vehicle for j in base})}
    return [replace(job, work_ms=work[job.vehicle]) for job in base]
```

Each seed creates one list of jobs. Pass that exact list into both policies. Start with empty queues for each replay. Inside the same run, the fate of one job changes the waiting time of the next. Counting the jobs as independent experiments would ignore this dependence.

## Compute the paired change

Write `contrast(left, right)`. Its inputs map seed numbers to rates between 0 and 1. Check that both dictionaries contain the same non-empty set of seeds. For each seed, subtract the right score from the left and multiply by 100 to get **percentage points**.

<details>
<summary>Show the paired calculation</summary>

```python
def contrast(left, right):
    """Return left minus right in percentage points, paired by seed."""
    if left.keys() != right.keys() or not left:
        raise ValueError("Use the same non-empty set of seeds for both policies")
    return [100 * (left[s] - right[s]) for s in sorted(left)]
```

If the scores are 0.75 and 0.50, the difference is 25 percentage points. Matching by key prevents a different insertion order from pairing unrelated draws.

</details>

```sh
python3 -m unittest test_lab.Comparison
python3 compare.py
python3 compare.py --forward-ms 10
python3 compare.py --left per_task --right round_robin
```

The first eight lines show the seed, service times in task order, then the left and right rates. The summary uses eight differences. Look for one seed favouring each method before reading the mean.

## Check whether the mechanism changed

A tie on a score can conceal different routes. Compare the target sequence, forwarded count, waiting times and refusal reasons. When I audited the original selector, looking at destinations within a single group was what revealed the shared target.

<details>
<summary>How would you test an old workload report?</summary>

Keep two views. Give the scheduler an older report for choosing the target. Let the selected server check its actual queue for admission. Add newly acknowledged reservations to the scheduler's view. Log both views. If the queues emptied before the reporting delay began, the observations may be identical. Check that the inputs really differ before interpreting a tie.

</details>
