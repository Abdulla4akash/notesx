"""Replay the same vehicle-to-infrastructure offers under four placement rules."""

from dataclasses import dataclass
from itertools import groupby

from observations import SITES, Offer, read_offers
from queues import Server

POLICIES = ("ingress", "batch", "per_task", "round_robin")


@dataclass(frozen=True)
class Event:
    job: Offer
    target: str
    execution: str | None
    decision: str
    wait_ms: int
    latency_ms: int | None
    after: dict[str, int]

    @property
    def forwarded(self):
        return self.execution is not None and self.execution != self.job.ingress

    @property
    def on_time(self):
        return self.latency_ms is not None and self.latency_ms <= self.job.deadline_ms


def least_busy(servers):
    return min(servers, key=lambda site: (servers[site].busy, site))


def select(policy, ingress, servers, common, pointer):
    if policy == "ingress":
        return ingress, pointer
    if policy == "batch":
        return common, pointer
    if policy == "per_task":
        return least_busy(servers), pointer
    if policy == "round_robin":
        return tuple(servers)[pointer], (pointer + 1) % len(servers)
    raise ValueError("Unknown policy")


def replay(offers, policy="per_task", cap=4, gate=True, forward_ms=0):
    if policy not in POLICIES or cap < 1 or forward_ms < 0:
        raise ValueError("Check policy, cap and forwarding cost")
    ordered = sorted(offers, key=lambda job: job.key)
    if len(ordered) != len({job.key for job in ordered}):
        raise ValueError("Each job key must be unique")

    servers = {site: Server() for site in SITES}
    events = []
    pointer = 0
    reserved = served = 0
    for (second, _), group in groupby(ordered, key=lambda job: job.key[:2]):
        # Substeps order simultaneous jobs. Only a new second advances time.
        for queue in servers.values():
            served += queue.advance(1000 * second)
        common = least_busy(servers)
        for job in group:
            target, pointer = select(policy, job.ingress, servers, common, pointer)
            queue = servers[target]
            wait = queue.busy
            decision = queue.admit(job.work_ms, job.deadline_ms, cap, gate)
            execution = latency = None
            if decision == "accepted":
                reserved += job.work_ms
                execution = target
                extra = forward_ms if target != job.ingress else 0
                latency = wait + job.work_ms + extra
            after = {site: server.busy for site, server in servers.items()}
            if reserved != served + sum(after.values()):
                raise RuntimeError(f"Work disappeared or doubled at {job.key}")
            events.append(Event(job, target, execution, decision, wait, latency, after))
    return events


if __name__ == "__main__":
    for row in replay(read_offers()):
        print(row.job.vehicle, row.target, row.decision, row.after, row.latency_ms)
