---
subject: COMP66060
chapter: 5
title: "Choose a server for each task"
language: en
---

Two schedulers can both say “pick the least busy server” yet send the second car to different places. First decide **when** to look at the queues. In this lesson you will put the same minimum calculation outside and inside the loop, then follow what changes.

[Step through the example on the project page](/comp66060/#replay). Select task 2 and compare **Batch** with **Per task**. Both start with two empty queues.

## Measure the work ahead

In `starter/dispatch.py`, implement `least_busy(servers)`. Compare the `busy` value of each server in milliseconds. If A has one job with 100 ms left and B has two jobs with 10 ms left each, choose B. On equal workloads, prefer the earlier site name.

<details>
<summary>Show the workload selector</summary>

```python
def least_busy(servers):
    return min(servers, key=lambda site: (servers[site].busy, site))
```

Reading `len(server.ends)` here would define another policy. It cannot distinguish one large job from one short job.

</details>

## Decide when to recompute

Read the supplied `replay` loop. It sorts jobs by second, substep and slot. At the beginning of a group, `common = least_busy(servers)` takes one snapshot. Inside the group, each accepted job immediately changes its server's queue.

Complete `select` so it returns a pair consisting of the destination and the next round-robin pointer.

| Policy | Destination for this request |
|---|---|
| `ingress` | The first radio connection |
| `batch` | The target saved at the start of the group |
| `per_task` | The smallest current workload |
| `round_robin` | The site at the pointer, then advance the pointer |

The pointer moves on each attempted job in this lab, including a job the target later refuses. Every request here already has a usable connection. The pointer starts at zero and carries across groups.

<details>
<summary>Show the four branches of select</summary>

```python
def select(policy, ingress, servers, common, pointer):
    if policy == "ingress":
        return ingress, pointer
    if policy == "batch":
        return common, pointer
    if policy == "per_task":
        return least_busy(servers), pointer
    if policy == "round_robin":
        return tuple(servers)[pointer], (pointer + 1) % len(servers)
    raise ValueError("Unknown policy")
```

A single refusal ends the attempt. Searching for another site after refusal would mix a retry mechanism into your placement comparison.

</details>

## Walk the second task

At the start both sites have zero work. The first car, `elm`, gets A by the tie rule. A now has 30 ms reserved. The batch rule still holds A as its saved target. The per-task rule reads `(30, 0)` and chooses B for `ash`.

| After this car | Batch queues A / B | Per-task queues A / B |
|---|---|---|
| elm | 30 / 0 | 30 / 0 |
| ash | 60 / 0 | 30 / 30 |
| oak | 60 / 0 · refused | 60 / 30 |
| yew | 60 / 0 · refused | 60 / 60 |

All numbers are milliseconds of remaining service. No time passes during these four decisions. The two refusals leave the queue unchanged. B has room, but the batch target is already fixed.

```sh
python3 -m unittest test_lab.Dispatch
python3 dispatch.py
```

Look for the sequence **A, B, A, B**. Run the separate `solution/run.py` with `--policy batch` if you want the other totals before finishing the reporting code.

## Follow the same idea into the MSc code

When I traced the earlier selector, one minimum was being shared across a whole group. I implemented a sequential version that carries the remaining work and job count from one decision to the next. In the JAX implementation, `lax.scan` passes that state forward. It adds the selected server's service requirement only after the job is accepted.

In the [sequential placement function](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/docs/evaluation/e3a_csf3_2026-09-11/experimental/vendor/e2d_per_task_placement.py), find `place_one`. Trace the selection, admission check and state update in that order. The small Python loop exposes the same dependency without requiring JAX.

<details>
<summary>How could you make round-robin and per-task routing disagree?</summary>

Give the first two jobs 45 ms and 10 ms of work. Both rules initially choose A then B. The third round-robin target is A. The per-task rule sees 45 ms on A and 10 ms on B and chooses B again.

</details>
