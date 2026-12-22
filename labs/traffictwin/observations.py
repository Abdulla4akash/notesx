"""Read a one-dimensional road and join jobs to vehicles at the correct time."""

import csv
import math
import re
from dataclasses import dataclass
from pathlib import Path

SITES = {"A": 0.0, "B": 100.0}
SAMPLE = Path(__file__).parent / "sample"


@dataclass(frozen=True)
class Offer:
    second: int
    substep: int
    slot: int
    vehicle: str
    ingress: str
    work_ms: int
    deadline_ms: int

    @property
    def key(self):
        return self.second, self.substep, self.slot


def position_for(occupied, key):
    second, substep, slot = key
    if (second, slot) not in occupied:
        raise ValueError(f"Offer {key} has no matching position")
    return occupied[second, slot]


def nearest(x_m):
    """A distance proxy for radio ingress. Site name breaks distance ties."""
    return min(SITES, key=lambda name: (abs(SITES[name] - x_m), name))


def rows(path, columns):
    with path.open(encoding="utf-8-sig", newline="") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames != columns.split(","):
            raise ValueError(f"{path.name} needs these columns in order: {columns}")
        for row in reader:
            if None in row or any(not v or not v.strip() for v in row.values()):
                raise ValueError(f"{path.name}, line {reader.line_num}: malformed row")
            yield row


def read_offers(folder=SAMPLE):
    folder = Path(folder)
    occupied = {}
    seen_cars = set()
    for row in rows(folder / "positions.csv", "second,slot,vehicle,x_m"):
        t, slot = int(row["second"]), int(row["slot"])
        car, x = row["vehicle"], float(row["x_m"])
        if min(t, slot) < 0 or not math.isfinite(x) or not 0 <= x <= 100:
            raise ValueError("Use non-negative indices and a position from 0 to 100 m")
        if not re.fullmatch(r"[A-Za-z0-9_][A-Za-z0-9_.-]*", car):
            raise ValueError("Use a short vehicle label made of letters, digits, _ . or -")
        if (t, slot) in occupied or (t, car) in seen_cars:
            raise ValueError(f"Duplicate slot or vehicle at second {t}")
        occupied[t, slot] = car, x
        seen_cars.add((t, car))

    offers = []
    keys = set()
    header = "second,substep,slot,work_ms,deadline_ms"
    for row in rows(folder / "offers.csv", header):
        t, substep, slot, work, limit = (int(row[k]) for k in header.split(","))
        key = t, substep, slot
        if min(t, substep, slot) < 0 or min(work, limit) <= 0:
            raise ValueError(f"Invalid index, work or deadline for {key}")
        if key in keys:
            raise ValueError(f"Duplicate offer {key}")
        car, x = position_for(occupied, key)
        offers.append(Offer(*key, car, nearest(x), work, limit))
        keys.add(key)
    if not offers:
        raise ValueError("No offered tasks")
    return sorted(offers, key=lambda item: item.key)


if __name__ == "__main__":
    for job in read_offers():
        print(job.key, job.vehicle, job.ingress, job.work_ms, job.deadline_ms)
