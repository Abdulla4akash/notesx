"""Optional exercise. Generate a one-road example using SUMO and netconvert."""

import argparse
import csv
import shutil
import subprocess
from pathlib import Path
from xml.etree import ElementTree

from observations import read_offers

NODES = """<nodes>
  <node id="start" x="0" y="0"/>
  <node id="end" x="100" y="0"/>
</nodes>"""
EDGES = """<edges>
  <edge id="street" from="start" to="end" numLanes="1" speed="10"/>
</edges>"""
ROUTES = """<routes>
  <vType id="car" sigma="0" length="4" maxSpeed="10" speedFactor="1"/>
  <route id="east" edges="street"/>
  <vehicle id="elm" type="car" route="east" depart="0" departSpeed="8"/>
  <vehicle id="ash" type="car" route="east" depart="2" departSpeed="8"/>
  <vehicle id="oak" type="car" route="east" depart="4" departSpeed="8"/>
  <vehicle id="yew" type="car" route="east" depart="6" departSpeed="8"/>
</routes>"""


def convert(folder):
    # This parser handles the short, locally generated one-road file only.
    root = ElementTree.parse(folder / "traffic.xml").getroot()
    with (folder / "positions.csv").open("w", newline="", encoding="utf-8") as pos, \
            (folder / "offers.csv").open("w", newline="", encoding="utf-8") as tasks:
        positions, offers = csv.writer(pos), csv.writer(tasks)
        positions.writerow(["second", "slot", "vehicle", "x_m"])
        offers.writerow(["second", "substep", "slot", "work_ms", "deadline_ms"])
        for tick, frame in enumerate(root.findall("timestep")):
            if float(frame.attrib["time"]) != tick:
                raise ValueError("Expected one frame per second from zero")
            cars = sorted(frame.findall("vehicle"), key=lambda car: car.attrib["id"])
            for slot, car in enumerate(cars):
                positions.writerow([tick, slot, car.attrib["id"], car.attrib["x"]])
                # SUMO supplies mobility. We supply one synthetic job per active car.
                offers.writerow([tick, 0, slot, 30, 60])
    return read_offers(folder)


def generate(folder):
    for binary in ("netconvert", "sumo"):
        if not shutil.which(binary):
            raise ValueError(f"{binary} is missing from PATH. Use the supplied sample or install SUMO.")
    folder.mkdir(parents=True, exist_ok=False)
    for name, content in [("street.nod.xml", NODES), ("street.edg.xml", EDGES),
                          ("cars.rou.xml", ROUTES)]:
        (folder / name).write_text(content, encoding="utf-8")
    subprocess.run(["netconvert", "--node-files", "street.nod.xml",
                    "--edge-files", "street.edg.xml", "--output-file", "street.net.xml"],
                   cwd=folder, check=True)
    subprocess.run(["sumo", "--net-file", "street.net.xml", "--route-files", "cars.rou.xml",
                    "--begin", "0", "--end", "18", "--step-length", "1", "--seed", "7",
                    "--fcd-output", "traffic.xml", "--no-step-log", "true"],
                   cwd=folder, check=True)
    return convert(folder)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path, nargs="?", default=Path("street"))
    args = parser.parse_args()
    try:
        jobs = generate(args.folder)
        print(f"Wrote {len(jobs)} offers to {args.folder}")
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        parser.error(str(exc))
