---
subject: COMP66060
chapter: 2
title: "Turn SUMO traffic into tasks"
language: en
---

A traffic trace tells you where vehicles were. A computing workload tells you what they asked a server to do. Your first job is to connect the two without assigning a request to the wrong car.

Open `starter/observations.py` from the [lab download](/comp66060/traffictwin-lab.zip). Start with `position_for`. The two CSV files are in `starter/sample`.

## Read one position and one offer

`positions.csv` contains one row per active vehicle per second. A **slot** is a place in the array used for that second. The car occupying it can change.

```csv
second,slot,vehicle,x_m
0,0,elm,10
0,1,ash,20
0,2,oak,90
0,3,yew,40
```

`offers.csv` gives a relative deadline and the service time a job requires on one of our computers.

```csv
second,substep,slot,work_ms,deadline_ms
0,0,0,30,60
0,0,1,30,60
0,0,2,30,60
0,0,3,30,60
```

Look at the third offer. Its key is `(0, 0, 2)`. Read that as second 0, substep 0, slot 2. Find the position using `(0, 2)`. The result is `("oak", 90)`. Keep the substep in the job key so that two requests from the same car in the same second remain distinct.

**Substeps order requests within one instant.** Incrementing the substep leaves the simulation clock unchanged. If you let the queue drain between those requests, you will create service time that never elapsed.

## Implement the join

The starter already builds `occupied`, a dictionary keyed by `(second, slot)`. Your function receives this dictionary and a three-part job key. Return the vehicle and position. Raise `ValueError` when the matching observation is missing.

Try this in a Python shell opened from `starter`.

```python
from observations import position_for

cars = {(0, 1): ("elm", 20), (2, 1): ("ash", 90)}
print(position_for(cars, (2, 0, 1)))  # ('ash', 90)
```

At second 1 the slot is empty. Filling the gap with the last known occupant would attach a new task to `elm` without evidence.

<details>
<summary>Show the implementation of position_for</summary>

```python
def position_for(occupied, key):
    second, substep, slot = key
    if (second, slot) not in occupied:
        raise ValueError(f"Offer {key} has no matching position")
    return occupied[second, slot]
```

The substep belongs to the job key. Leaving it out of the lookup lets several ordered requests share a position observation.

</details>

```sh
python3 -m unittest test_lab.Positions
```

## Generate a real simulator file

This optional step uses Eclipse SUMO, a traffic simulator. The built-in sample is enough for all later exercises. For this step use the **solution** folder because the converter calls the complete reader from lesson 3.

```sh
sumo --version
netconvert --version
python3 make_sumo.py street
python3 run.py --data street --out street-run
```

Open `make_sumo.py` and follow what `generate` does.

1. Write two nodes, one 100 m edge and four departures at 0, 2, 4 and 6 seconds.
2. Use `netconvert` to create `street.net.xml`. Run `sumo` for 18 seconds with one-second steps. Its floating car data (FCD) file is `street/traffic.xml`.
3. Read each frame, sort the vehicles by ID and enumerate that frame's slots. Save their positions.
4. Supply one 30 ms job per visible car per second. That job is an input you designed. SUMO supplied the movement.

In `street/positions.csv`, watch what happens to slot 0 when `ash` enters the road. Sorting puts it before `elm`. A dictionary keyed only by slot would merge their histories.

## How I handled larger traces

In TrafficTwin I used an occupancy table with inclusive entry and exit indices. For each span I checked that the trace marked those slots active, that spans never overlapped and that every active cell had exactly one identity. I also bound the index to the trace it came from. Two traces can share dimensions while describing different cars.

Read the [vehicle identity builder](https://github.com/Abdulla4akash/traffictwin/blob/b063d22d0cdb55209cd3e32f66e2c70b617e2b8e/src/traffictwin/integration/vec_identity/service.py) to see how the larger implementation checks the mask before returning an index.
