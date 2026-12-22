"""Run individual milestones with e.g. python -m unittest test_lab.Queues."""

import csv
import hashlib
import json
import tempfile
import unittest
from dataclasses import replace
from pathlib import Path

from compare import contrast, vary
from dispatch import POLICIES, least_busy, replay
from export_bundles import export
from observations import SAMPLE, Offer, nearest, position_for, read_offers
from queues import Server
from report import save, summarise, table


class Positions(unittest.TestCase):
    def test_reuse_and_gap(self):
        cars = {(0, 1): ("elm", 20), (2, 1): ("ash", 90)}
        self.assertEqual(position_for(cars, (0, 3, 1)), ("elm", 20))
        self.assertEqual(position_for(cars, (2, 0, 1)), ("ash", 90))
        with self.assertRaises(ValueError):
            position_for(cars, (1, 0, 1))

    def test_bad_positions(self):
        original = (SAMPLE / "positions.csv").read_text(encoding="utf-8")
        for extra in ["0,1,new,11", "0,9,elm,33", "1,0,car,nan", "1,0,,5", "1,0,car,110"]:
            with self.subTest(extra=extra), tempfile.TemporaryDirectory() as root:
                path = Path(root) / "positions.csv"
                path.write_text(original + extra + "\n", encoding="utf-8")
                with self.assertRaises(ValueError):
                    read_offers(root)


class Ingress(unittest.TestCase):
    def test_edges_and_tie(self):
        self.assertEqual(list(map(nearest, [0, 49, 50, 51, 100])), list("AAABB"))

    def test_sample(self):
        self.assertEqual([o.ingress for o in read_offers()], list("AABA"))

    def test_bad_offers(self):
        data = (SAMPLE / "offers.csv").read_text(encoding="utf-8")
        for extra in ["0,0,1,10,30", "0,0,4,10,30", "0,1,1,0,30", "0,1,1,30,-1"]:
            with self.subTest(extra=extra), tempfile.TemporaryDirectory() as root:
                folder = Path(root)
                (folder / "positions.csv").write_bytes((SAMPLE / "positions.csv").read_bytes())
                (folder / "offers.csv").write_text(data + extra + "\n", encoding="utf-8")
                with self.assertRaises(ValueError):
                    read_offers(folder)


class Queues(unittest.TestCase):
    def test_strict_gate(self):
        q = Server()
        self.assertEqual(q.admit(60, 60, 4), "accepted")
        self.assertEqual(q.admit(5, 60, 4), "gate")
        self.assertEqual(q.busy, 60)
        self.assertEqual(list(q.ends), [60])

    def test_cap_is_a_count(self):
        q = Server()
        q.admit(1, 60, 1)
        self.assertEqual(q.admit(9, 60, 1), "full")
        self.assertEqual(q.advance(1), 1)
        self.assertEqual(q.admit(900, 60, 1), "accepted")

    def test_drain_and_no_time_travel(self):
        q = Server()
        q.admit(50, 60, 4)
        q.admit(1200, 60, 4)
        self.assertEqual(q.advance(1000), 1000)
        self.assertEqual(q.busy, 250)
        self.assertEqual(list(q.ends), [1250])
        self.assertEqual(q.advance(2000), 250)
        self.assertEqual(q.busy, 0)
        with self.assertRaises(ValueError):
            q.advance(1000)


class Dispatch(unittest.TestCase):
    def test_workload_beats_count(self):
        a, b = Server(), Server()
        self.assertEqual(least_busy({"B": b, "A": a}), "A")
        a.admit(100, 60, 4)
        b.admit(10, 60, 4)
        b.admit(10, 60, 4)
        self.assertEqual(least_busy({"A": a, "B": b}), "B")

    def test_routes(self):
        for policy, path in zip(POLICIES, ("AABA", "AAAA", "ABAB", "ABAB"), strict=True):
            events = replay(reversed(read_offers()), policy)
            self.assertEqual("".join(e.target for e in events), path)

    def test_forwarding(self):
        events = replay(read_offers(), forward_ms=10)
        self.assertEqual([e.latency_ms for e in events], [30, 40, 70, 70])
        self.assertEqual([e.on_time for e in events], [True, True, False, False])
        self.assertEqual([e.after for e in events], [e.after for e in replay(read_offers())])

    def test_same_second_and_carry(self):
        a = Offer(0, 0, 0, "a", "A", 1100, 1500)
        rows = replay([a, replace(a, substep=1), replace(a, second=1)], "batch")
        self.assertEqual([e.target for e in rows], ["A", "B", "A"])
        self.assertEqual(rows[-1].wait_ms, 100)

    def test_no_reservation_after_rejection(self):
        events = replay(read_offers(), "batch")
        self.assertEqual(events[2].decision, "gate")
        self.assertEqual(events[2].after, events[1].after)
        self.assertIsNone(events[2].execution)
        self.assertFalse(events[2].forwarded)

    def test_duplicate_jobs(self):
        job = read_offers()[0]
        with self.assertRaises(ValueError):
            replay([job, job])


class Accounting(unittest.TestCase):
    def test_rates(self):
        jobs = read_offers()
        stats = summarise(jobs, replay(jobs, "batch"))
        self.assertEqual((stats["per_offer"], stats["per_accepted"]), (0.5, 1))
        self.assertEqual(stats["forwarded"], 0)
        self.assertEqual(summarise(jobs, replay(jobs))["forwarded"], 3)
        self.assertIsNone(summarise([], [])["per_offer"])
        self.assertIsNone(summarise([], [])["per_accepted"])

    def test_ungated_late_work_and_cap(self):
        jobs = read_offers()
        s = summarise(jobs, replay(jobs, "batch", gate=False))
        self.assertEqual((s["accepted"], s["late"], s["gate"]), (4, 2, 0))
        capped = summarise(jobs, replay(jobs, "batch", cap=1))
        self.assertEqual((capped["accepted"], capped["full"]), (1, 3))

    def test_corrupt_logs(self):
        jobs = read_offers()
        events = replay(jobs, "batch")
        for bad in [events[:-1], [events[1], *events[1:]],
                    events[:-1] + [replace(events[-1], execution="B")]]:
            with self.assertRaises(ValueError):
                summarise(jobs, bad)


class Comparison(unittest.TestCase):
    def test_pair_by_seed(self):
        self.assertEqual(contrast({2: 0.5, 1: 0.75}, {1: 0.5, 2: 1}), [25, -50])
        for left, right in [({1: 0.5}, {2: 0.5}), ({}, {})]:
            with self.assertRaises(ValueError):
                contrast(left, right)

    def test_same_seed_same_work(self):
        jobs = read_offers()
        self.assertEqual(vary(jobs, 9), vary(jobs, 9))
        self.assertEqual([job.work_ms for job in jobs], [30] * 4)


class Reports(unittest.TestCase):
    def test_escaped_text(self):
        markup = table(["label"], [["<elm>"]])
        self.assertIn("&lt;elm&gt;", markup)
        self.assertNotIn("<elm>", markup)

    def test_row_count_and_new_output(self):
        jobs = read_offers()
        events = replay(jobs)
        runs = {"per_task": (events, summarise(jobs, events))}
        with tempfile.TemporaryDirectory() as root:
            folder = Path(root) / "demo"
            save(folder, runs, "test", "input-id")
            with (folder / "events.csv").open(encoding="utf-8", newline="") as f:
                rows = list(csv.DictReader(f))
            self.assertEqual(len(rows), len(jobs))
            self.assertEqual(rows[1]["execution"], "B")
            self.assertIn("input-id", (folder / "replay.html").read_text(encoding="utf-8"))
            with self.assertRaises(FileExistsError):
                save(folder, runs, "test", "input-id")


class Export(unittest.TestCase):
    def test_late_and_refused(self):
        with tempfile.TemporaryDirectory() as root:
            folder = Path(root) / "bundles"
            export(folder, forward_ms=10)
            with (folder / "per_task/tasks.csv").open(encoding="utf-8", newline="") as f:
                late = list(csv.DictReader(f))[2]
            self.assertEqual((late["completed"], late["latency_ms"]), ("true", "70"))
            self.assertEqual(late["completion_time"], "0.07")
            with (folder / "batch/tasks.csv").open(encoding="utf-8", newline="") as f:
                refused = list(csv.DictReader(f))[2]
            self.assertEqual((refused["completed"], refused["drop_reason"]), ("false", "gate"))
            self.assertEqual((refused["target_id"], refused["latency_ms"]), ("", ""))

    def test_manifest_links(self):
        with tempfile.TemporaryDirectory() as root:
            folder = Path(root) / "bundles"
            export(folder)
            for policy in POLICIES:
                dest = folder / policy
                manifest = json.loads((dest / "manifest.yaml").read_text(encoding="utf-8"))
                seed = json.loads((dest / "seed.yaml").read_text(encoding="utf-8"))
                self.assertEqual(manifest["run"]["seed_id"], seed["seed"]["id"])
                self.assertEqual(manifest["run"]["algorithm"], policy)
                self.assertEqual(manifest["run"]["execution_mode"], "synthetic")
                checksum = hashlib.sha256((dest / "tasks.csv").read_bytes()).hexdigest()
                self.assertEqual(manifest["files"]["tasks"]["checksum_sha256"], checksum)


if __name__ == "__main__":
    unittest.main()
