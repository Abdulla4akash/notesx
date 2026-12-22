---
subject: COMP66060
chapter: 1
title: "Run a small TrafficTwin model"
language: en
---

Four vehicles send jobs at the same instant. Each job needs 30 milliseconds of computing time and has a 60 millisecond deadline. There are two roadside computers. **Can you finish all four jobs on time?**

I built TrafficTwin to follow decisions like this through a traffic simulation. In this guide you will build the scheduling part yourself, starting with enough data to check every decision on paper. The last lesson shows how to run the larger application.

## Get the working example

[Download the Python lab](/comp66060/traffictwin-lab.zip) and extract the ZIP. Open the folder that contains `README.md`, `solution` and `starter`. You need Python 3.11 or newer. The first run uses only the standard library.

Open a terminal in that folder. On Windows, substitute `py -3` for `python3` in the commands.

```sh
python3 --version
cd solution
python3 run.py --out first-run
python3 -m unittest -v
```

Open `first-run/replay.html` in a browser. Keep `first-run/events.csv` nearby. The page summarises the run and the CSV records each decision. The test command should finish with **23 tests passing**.

If you rerun the command, choose a fresh directory such as `--out second-run`. You can leave out `--out` to see the totals without writing any files.

## Check the example by hand

Place computer A at the start of a 100 m road and B at the other end. A **roadside unit** (RSU) is the point where a vehicle can reach roadside infrastructure. In our model each unit also hosts a computer. Each computer serves one job at a time.

| Vehicle | Position | Nearest RSU | Work | Deadline |
|---|---:|---|---:|---:|
| elm | 10 m | A | 30 ms | 60 ms |
| ash | 20 m | A | 30 ms | 60 ms |
| oak | 90 m | B | 30 ms | 60 ms |
| yew | 40 m | A | 30 ms | 60 ms |

Each computer has time for two jobs. The nearest-site rule sends three jobs towards A. The third finds 60 ms already reserved and fails the admission check, while B still has room for a second job. Changing where requests run can therefore change the answer even when both computers keep their original speed.

## Read the first report

These numbers come from the four invented jobs above. First check the **on time** column, then look at how many offers each policy accepted.

| Rule in `run.py` | How it chooses a computer | On time |
|---|---|---:|
| `ingress` | Keep the job at its first connection | 3 of 4 |
| `batch` | Pick one least-busy site for the whole group | 2 of 4 |
| `per_task` | Reconsider after each reservation | 4 of 4 |
| `round_robin` | Alternate sites in order | 4 of 4 |

The last two rules tie here. In lesson 7 you will change job sizes so that taking turns and measuring workload can lead to different decisions.

## Start building

Keep the reference run open. In a second terminal enter the extracted `starter` folder. Work here for lessons 2–8. The inputs and command-line tools are ready. Eight functions have been left for you to write.

| File | What you build |
|---|---|
| `observations.py` | Recover the right vehicle and choose the first link |
| `queues.py` | Decide whether a server can take a job |
| `dispatch.py` | Choose a server and update the routing decision |
| `report.py` | Check outcomes, compute rates and render a table |
| `compare.py` | Compare two rules on the same generated workloads |

Run only the named test for the current step while you work. Each lesson includes a worked implementation you can reveal after trying it. If you see `NotImplementedError`, the message names the function and lesson you still need.

## What the small model leaves out

The MSc system also handled local computation, communication between vehicles, a trained policy and a more detailed radio model. Here every job is already a request for roadside computing. We start with zero radio and forwarding delay and introduce a forwarding cost separately. This makes it possible to trace a missed deadline to a specific line of code.

<details>
<summary>Before continuing, why can a server reject a job while another is idle?</summary>

The dispatch rule selects one target. That target checks its own queue. A rejection ends the attempt in this model. Redirecting a rejected job would introduce a retry policy, which would need its own cost and decision rule.

</details>
