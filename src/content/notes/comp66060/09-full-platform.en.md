---
subject: COMP66060
chapter: 9
title: "Run the full TrafficTwin demo"
language: en
---

You now have a scheduler, a controlled comparison and a report. The next engineering problem is to let someone else inspect a completed run without depending on the process that produced it. That is why I built TrafficTwin around importing, validating and comparing recorded runs.

In this final lesson you will run the original Python application with its synthetic workspace. It includes the importer, SQLite registry, metric calculators, command line and Streamlit interface. The lab and the application use different file formats. Keep their working directories separate.

## Get the application source

Open a terminal in the extracted `traffictwin-lab` folder, beside `starter` and `solution`. Install Git and `uv` first. The commands below select the application files at a fixed revision so that the menu labels and examples match this lesson. The first setup needs network access.

```sh
git init traffic-app
cd traffic-app
git remote add origin https://github.com/Abdulla4akash/traffictwin.git
git sparse-checkout set --no-cone "/src/" "/examples/" "/.streamlit/" "/pyproject.toml" "/uv.lock" "/README.md"
git fetch --depth=1 --filter=blob:none origin b063d22d0cdb55209cd3e32f66e2c70b617e2b8e
git checkout --detach FETCH_HEAD
uv sync --frozen --python 3.11
```

If `uv` is missing, install the [uv package manager](https://docs.astral.sh/uv/getting-started/installation/) first. Run the remaining commands from `traffic-app`.

## Create a synthetic workspace

```sh
uv run --frozen traffictwin demo initialise .demo
uv run --frozen traffictwin demo status .demo
```

Look for `valid_workspace: True` and `synthetic: true`. At this revision the initialiser imports 62 synthetic runs. Use `demo status` when returning to an existing workspace.

Inspect the directory structure before opening the interface.

| File or directory | Purpose |
|---|---|
| `.demo/bundles/baseline/manifest.yaml` | Declares the run, source, files, columns and units |
| `.demo/bundles/baseline/tasks.csv` | Holds task records for one scenario |
| `.demo/registry.sqlite` | Stores the run index and derived records |
| `.demo/reports/` | Holds generated reports and comparisons |

## Trace a metric through the pipeline

```sh
uv run --frozen traffictwin bundle validate .demo/bundles/baseline
uv run --frozen traffictwin metrics compute .demo/bundles/baseline
uv run --frozen traffictwin compare .demo/bundles/baseline .demo/bundles/stressed_demand
uv run --frozen traffictwin provenance metric .demo/bundles/baseline task.completion.rate
```

1. **Validate.** Look for `status: accepted` and `may_import: True`. If a bundle fails, inspect its findings before comparing it.
2. **Compute.** Locate `task.completion.rate`. Read the [metric implementation](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/metrics/task.py) and identify the fields used in the numerator and denominator. A task can finish late. Completion and the lab's on-time rate answer different questions.
3. **Compare.** The command pairs a baseline with a stressed-demand scenario and reports changes in compatible metrics. Check which comparisons are unavailable before drawing a conclusion.
4. **Trace.** The last command starts at the metric and follows its supporting records. In this example it reports partial coverage. Inspect the listed nodes and limits before claiming that you can recover every row.

## Open the application

```sh
uv run --frozen traffictwin demo launch .demo --port 8501
```

Open `http://localhost:8501/` on the same computer. Choose **Start Guided Demo**, then **Start Synthetic Demo**. Follow the baseline and its variation through the seven stages. If the port is busy, change both the command and the address to 8502. Press Ctrl+C in the terminal to stop the server.

The synthetic demo runs independently of the original research inputs. It lets you inspect the application and data flow without a trained checkpoint, city feeds or a simulation cluster.

## Import your own four jobs

Stop the server and stay in `traffic-app`. You will use a separate database for your own runs. In the [lab download](/comp66060/traffictwin-lab.zip), `export_bundles.py` reruns the four policies, applies the requested forwarding cost and writes one directory per policy. If you have not finished the starter, substitute `../solution/` for `../starter/` in the first command.

```sh
uv run --frozen python ../starter/export_bundles.py lab-runs --forward-ms 10
uv run --frozen traffictwin bundle validate lab-runs/per_task
uv run --frozen traffictwin registry init lab.sqlite
uv run --frozen traffictwin bundle import lab-runs/batch --registry lab.sqlite
uv run --frozen traffictwin bundle import lab-runs/per_task --registry lab.sqlite
uv run --frozen traffictwin registry inspect lab.sqlite
uv run --frozen traffictwin compare lab-runs/batch lab-runs/per_task
```

Look for `may_import: True`. The teaching bundle contains tasks only. The status `accepted_with_warnings` means that infrastructure, traffic and trip tables are missing and the broader diagnostic checks lack data. The two task bundles are usable. In a fresh registry you should see `runs: 2` and `bundle_imports: 2`.

Open `lab-runs/per_task/tasks.csv`. The job `0-0-2` has a modelled completion at 0.070 seconds, a latency of 70 ms and a deadline of 60 ms. The app counts it as completed. Our on-time measure counts a miss. In the batch run this same job was refused and has no completion time.

| With 10 ms forwarding | Completed in the FIFO model | On time |
|---|---:|---:|
| Batch | 2 of 4 | 2 of 4 |
| Per task | 4 of 4 | 2 of 4 |

The difference in `task.completion.rate` is 0.5, even though both policies meet two deadlines. You can now explain the difference from the exact row that produced it.

## Adapt the exporter

Read `task_row` first. It builds a task ID from second, substep and slot, converts milliseconds to seconds for the finish timestamp and leaves refused tasks without a target of execution. The model assumes that accepted FIFO work runs to completion. A real trace needs evidence of that event.

Then inspect `seed.yaml` and `manifest.yaml`. The first describes the experiment. The second identifies the run and declares the table's units and checksum. Both are written in JSON syntax that the application's YAML reader accepts.

If you collect new data, follow the [canonicalisation step](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/ingestion/canonicalise.py). Reconcile records before computing rates. Keep unavailable measurements explicit. For example, if you never measured energy, omit the energy field. A zero would mean that you measured no consumption.

<details>
<summary>Final build challenge</summary>

Add a fifth policy that chooses the smallest predicted finish time, including a forwarding cost. In `dispatch.py` pass the job and forwarding cost to the selector. For each site add its remaining work, the job's service time and the cost of leaving ingress. Use the site name to break ties. Keep the same admission rule. Test a case where the remote queue is 5 ms shorter but forwarding costs 10 ms. The new rule should stay at ingress.

</details>
