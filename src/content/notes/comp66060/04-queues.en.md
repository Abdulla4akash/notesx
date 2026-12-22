---
subject: COMP66060
chapter: 4
title: "Build a queue that respects deadlines"
language: en
---

A server with two short jobs can become free before a server with one long job. Track **how many jobs are present** and **how much work remains** separately. One determines whether there is room. The other determines how long a new job waits.

Open `starter/queues.py`. You will complete `Server.admit` and use the supplied `advance` method to move time forward.

## Store finish times

A first-in, first-out (FIFO) server processes tasks in admission order. Store their scheduled finish times in a `deque`. The left end holds the next completion. The right end holds the moment the whole queue will empty.

| Clock | Finish times | Outstanding jobs | Work left |
|---|---|---:|---:|
| 0 ms | 30, 60 | 2 | 60 ms |
| 20 ms | 30, 60 | 2 | 40 ms |
| 30 ms | 60 | 1 | 30 ms |
| 70 ms | empty | 0 | 0 ms |

At 20 ms you have already served 20 ms of the first job. Re-adding the original job sizes would count that work twice. Instead read the last finish time and subtract the current time.

```python
return self.ends[-1] - self.now if self.ends else 0
```

## Decide whether to accept work

In the lab a **cap** limits the number of jobs in service or waiting. A **deadline gate** screens a job using the remaining backlog before it joins. Use these rules in order.

1. Require positive work, deadline and cap.
2. If the gate is active and the backlog is at least the relative deadline, return `"gate"`.
3. If there is no room, return `"full"`.
4. Append the new finish time and return `"accepted"`.

On both refusal paths, leave the queue unchanged. When both checks fail the lab records the gate first. The full evaluator also distinguished initial unavailability from a site that filled during a batch.

<details>
<summary>Show Server.admit inside the Server class</summary>

```python
    def admit(self, work, deadline, cap, gate=True):
        """The optional screen checks only existing workload at this server."""
        if min(work, deadline, cap) < 1:
            raise ValueError("Work, deadline and cap must be positive")
        if gate and self.busy >= deadline:
            return "gate"
        if len(self.ends) >= cap:
            return "full"
        self.ends.append(self.now + self.busy + work)
        return "accepted"
```

The append happens after both checks. Its value is an absolute finish time in milliseconds. The waiting time used in the decision is relative to the current clock.

</details>

```sh
python3 -m unittest test_lab.Queues
python3 queues.py
```

You should see the queue grow to `[30, 60]`. The third request returns `gate` and the last finish time stays at 60.

## Screen first, score later

Suppose a new job finds 45 ms of waiting time, needs 30 ms of service and has a 60 ms deadline. It passes the gate because $45 < 60$. Its estimated latency is $45 + 30 = 75$ ms, so it misses the deadline.

This distinction mattered in my project. The admission gate checked backlog alone. For the teaching model we score accepted jobs using

$$L = W + S + F$$

where $W$ is the work ahead, $S$ is the job's own service time, and $F$ is the optional forwarding cost. An accepted job meets its deadline when $L \le D$. The strict gate and the inclusive finish check answer different questions.

## Advance the clock once

Read the supplied method.

```python
    def advance(self, now):
        if now < self.now:
            raise ValueError("Time cannot move backwards")
        served = min(self.busy, now - self.now)
        while self.ends and self.ends[0] <= now:
            self.ends.popleft()
        self.now = now
        return served
```

If there are 1,250 ms left and the clock advances by 1,000 ms, the queue retains 250 ms. If only 60 ms were left, the server provides 60 ms of service. Idle time creates no credit for the future.

<details>
<summary>What changes when you increase the cap from one to four?</summary>

More jobs may enter. The server still supplies one millisecond of service per millisecond of elapsed time. To model a faster processor you would have to change the service times or the rate at which work drains.

</details>
