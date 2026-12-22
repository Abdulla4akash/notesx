"""Match each generated workload across policies before calculating differences."""

import argparse
import random
from dataclasses import replace
from statistics import mean, stdev

from dispatch import POLICIES, replay
from observations import read_offers
from report import summarise


def vary(base, seed):
    rng = random.Random(seed)
    work = {car: rng.choice((15, 30, 45, 60)) for car in sorted({j.vehicle for j in base})}
    return [replace(job, work_ms=work[job.vehicle]) for job in base]


def contrast(left, right):
    """Return left minus right in percentage points, paired by seed."""
    if left.keys() != right.keys() or not left:
        raise ValueError("Use the same non-empty set of seeds for both policies")
    return [100 * (left[s] - right[s]) for s in sorted(left)]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--left", choices=POLICIES, default="per_task")
    parser.add_argument("--right", choices=POLICIES, default="ingress")
    parser.add_argument("--forward-ms", type=int, default=0)
    args = parser.parse_args()
    if args.forward_ms < 0:
        parser.error("Forwarding time must be non-negative")
    base = read_offers()
    left, right = {}, {}
    for seed in range(1, 9):
        jobs = vary(base, seed)
        for policy, scores in ((args.left, left), (args.right, right)):
            events = replay(jobs, policy, forward_ms=args.forward_ms)
            scores[seed] = summarise(jobs, events)["per_offer"]
        print(seed, [j.work_ms for j in jobs], f"{left[seed]:.0%}", f"{right[seed]:.0%}")
    delta = contrast(left, right)
    print(f"{args.left} minus {args.right} in percentage points")
    print(f"n={len(delta)}, mean={mean(delta):+.3f}, sample SD={stdev(delta):.3f}")


if __name__ == "__main__":
    main()
