# Build TrafficTwin · COMP66060

Route four simulated vehicle tasks to two roadside computers. Measure whether each
one meets its deadline, inspect the event log and change the placement rule. This
teaching model uses a synthetic street, fixed V2I requests, a distance proxy for
the radio link and a simple FIFO service clock.

[Read the lessons in English or বাংলা](https://notesx-sandy.vercel.app/comp66060/).

## Run the working example

Use Python 3.11 or newer. No packages, accounts or network connections are
needed. In the extracted `traffictwin-lab` directory, open a terminal and run

```sh
cd solution
python3 run.py --out first-run
python3 -m unittest -v
```

On Windows use `py -3` in place of `python3`. If you are reading the source under
`labs/traffictwin` in NotesX, that directory is already the solution.

Open `first-run/replay.html` in your browser. Every policy receives the same four
offers. The on-time counts in table order should be 3, 2, 4 and 4. Follow the car
`oak` across all four policies in `first-run/events.csv`. A rejected offer has
a target but empty execution and latency fields. Use a fresh output directory
for each run. Omitting `--out` prints the summary only.

## Build your version

Open the sibling `starter` directory in a second terminal. Edit the functions
marked `NotImplementedError`. The tests deliberately fail for unfinished
functions. Run the named check from the starter folder after each lesson.

| Lesson | Implement | Run after your edit |
|---|---|---|
| 2 | `observations.py` · `position_for` | `python3 -m unittest test_lab.Positions` |
| 3 | `observations.py` · `nearest` | `python3 -m unittest test_lab.Ingress` |
| 4 | `queues.py` · `Server.admit` | `python3 -m unittest test_lab.Queues` |
| 5 | `dispatch.py` · `least_busy` and `select` | `python3 -m unittest test_lab.Dispatch` |
| 6 | `report.py` · `summarise` | `python3 -m unittest test_lab.Accounting` |
| 7 | `compare.py` · `contrast` | `python3 -m unittest test_lab.Comparison` |
| 8 | `report.py` · `table` | `python3 -m unittest test_lab.Reports` |

Finish with `python3 -m unittest -v` and `python3 run.py --out my-run`.
Compare the CSV with your reference run in `solution`.

## Try a controlled change

```sh
python3 run.py --policy batch --no-gate
python3 run.py --cap 1
python3 run.py --forward-ms 10
python3 compare.py
python3 compare.py --left per_task --right batch --forward-ms 10
```

The inputs in `sample` have one row per vehicle position and one row per
offered task. Positions use metres along a 100 m road. All work and deadline
values use positive integer milliseconds. A second can have multiple ordered
substeps at the same instant. The simulator reserves work only on acceptance.
The optional forwarding cost changes latency only.

## Generate a street with SUMO

If `netconvert` and `sumo` are installed on your PATH, try

```sh
python3 make_sumo.py street
python3 run.py --data street --out street-run
```

The generator uses four cars on one 100 m edge and requests one synthetic job
per active car per second. Use a new folder name to generate a second street.
For a different network, adapt coordinates and the link model first.

## Send synthetic tasks to the local application

Lesson 9 walks through running the public TrafficTwin application in a
sibling folder called `traffic-app`. From there run

```sh
uv run --frozen python ../starter/export_bundles.py lab-runs --forward-ms 10
uv run --frozen traffictwin bundle validate lab-runs/per_task
uv run --frozen traffictwin compare lab-runs/batch lab-runs/per_task
```

If your exercises are unfinished, change `../starter/` to `../solution/`.
The exporter reruns the selected inputs with the lab defaults for queue
capacity and admission. Each directory holds one synthetic task table,
a seed and a manifest. The program expects warnings about missing traffic,
infrastructure and trip records. It can still compute task metrics.
A modelled completion can be late.

## বাংলা

প্রথমে `solution` ফোল্ডারে গিয়ে `python3 run.py --out first-run` চালান।
`first-run/replay.html` খুলে চারটি পদ্ধতির হিসাব মিলিয়ে নিন। এরপর `starter`
ফোল্ডারে একেকটি পাঠের ফাংশন লিখে উপরের ছক অনুযায়ী টেস্ট চালান। একই নামে
আবার আউটপুট লিখলে প্রোগ্রাম থামবে। নতুন ফোল্ডারের নাম দিন।
