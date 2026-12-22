"""Run with Python 3.11+ from the extracted lab directory."""

import argparse
import hashlib
from pathlib import Path

from dispatch import POLICIES, replay
from observations import SAMPLE, read_offers
from report import percent, save, summarise


def fingerprint(folder):
    digest = hashlib.sha256()
    for name in ("positions.csv", "offers.csv"):
        digest.update(name.encode())
        digest.update(hashlib.sha256((folder / name).read_bytes()).digest())
    return digest.hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--data", type=Path, default=SAMPLE, help="folder containing both CSVs")
    parser.add_argument("--policy", choices=["all", *POLICIES], default="all")
    parser.add_argument("--cap", type=int, default=4, help="maximum outstanding tasks per site")
    parser.add_argument("--no-gate", action="store_true", help="keep the cap, skip deadline screening")
    parser.add_argument("--forward-ms", type=int, default=0, help="extra latency per forwarded job")
    parser.add_argument("--out", type=Path, help="new directory for events.csv and replay.html")
    args = parser.parse_args()
    settings = f"cap={args.cap}, gate={'off' if args.no_gate else 'on'}, forwarding={args.forward_ms} ms"
    runs = {}
    try:
        digest = fingerprint(args.data)
        offers = read_offers(args.data)
        if fingerprint(args.data) != digest:
            raise ValueError("Inputs changed while reading. Run again on stable files.")
        print(settings)
        print("policy         offered  accepted  on_time  per_offer  per_accepted")
        policies = POLICIES if args.policy == "all" else [args.policy]
        for policy in policies:
            events = replay(offers, policy, args.cap, not args.no_gate, args.forward_ms)
            stats = summarise(offers, events)
            runs[policy] = events, stats
            print(f"{policy:13} {stats['offered']:8} {stats['accepted']:9} {stats['on_time']:8}"
                  f" {percent(stats['per_offer']):>10} {percent(stats['per_accepted']):>13}")
        if args.out:
            save(args.out, runs, settings, digest)
            print("Open", args.out / "replay.html")
    except (OSError, ValueError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
