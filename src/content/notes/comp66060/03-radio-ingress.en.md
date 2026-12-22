---
subject: COMP66060
chapter: 3
title: "Find the first roadside connection"
language: en
---

When `ash` asks for help at 20 m, its nearest roadside unit is A. Can the job run at B? Yes. To make that decision visible, give the first connection and the eventual execution site separate fields.

## Separate three choices

In my MSc experiments I kept an existing trained multi-agent PPO (MAPPO) policy fixed. For each vehicle it chose a **mode**. It had no current roadside load information and made no choice of execution server. I could then change the infrastructure rules while keeping the vehicle policy fixed.

| Mode | Where the request goes |
|---|---|
| Local | The vehicle's own processor |
| V2I, vehicle to infrastructure | A roadside connection |
| V2V, vehicle to vehicle | A peer vehicle |

The lab begins after the V2I decision. Every row represents a request to use infrastructure. That lets you implement the rest of the path without training a model or inventing decisions for the other two modes.

For each V2I job, record the following fields separately.

1. **Ingress** is where the radio request enters the network.
2. **Target** is the computer the scheduler proposes.
3. **Execution** is the computer that accepts the job. It stays empty on rejection.

## Write the link rule

Open `starter/observations.py`. The positions of the two sites are already in `SITES`. Implement `nearest(x_m)` by comparing the absolute distance to each site. Use the site name to break a tie. A car at 50 m must resolve to A even if you change the order of the dictionary.

<details>
<summary>Show the nearest-site function</summary>

```python
def nearest(x_m):
    """A distance proxy for radio ingress. Site name breaks distance ties."""
    return min(SITES, key=lambda name: (abs(SITES[name] - x_m), name))
```

Python compares the first element of the tuple first. It consults the name only when the distances match. Keeping a deterministic tie rule makes different runs comparable.

</details>

```sh
python3 -m unittest test_lab.Ingress
python3 observations.py
```

The ingress column should read **A, A, B, A**. Now change the position of `ash` in a copy of the sample from 20 to 51. Only its first connection should change.

Distance is a teaching shortcut. The original evaluator used the strongest available radio link for ingress. If you replace the proxy, give your link function a separate unavailable outcome for cases where no link can be used.

## Trace one request

Suppose A already has 30 ms of work and B has none. A least-busy scheduler proposes B for `ash`. Follow both possible admission decisions.

| Field | B accepts | B refuses |
|---|---|---|
| Ingress | A | A |
| Target | B | B |
| Execution | B | Empty |
| Forwarded | True | False |

Keep this rule in `Event.forwarded`. It prevents rejected requests from adding imaginary network traffic.

```python
return self.execution is not None and self.execution != self.job.ingress
```

<details>
<summary>Why keep a target even when it refuses the job?</summary>

A rejection with a target tells you which queue to inspect. If you only kept the execution field, a full server and a missing link could both look like blank destinations. Store a reason alongside the proposed site.

</details>

## Connect this to the larger system

The [task join in TrafficTwin](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/integration/vec_task_join/service.py) checks that the active task counts, vehicle identities, actions and step totals fit together. Use that pattern if you add local or peer processing. A recorded action expresses a choice. A separate outcome tells you what actually happened.
