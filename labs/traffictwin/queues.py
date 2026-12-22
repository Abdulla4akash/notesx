"""A first-in, first-out server. All times are integer milliseconds."""

from collections import deque


class Server:
    def __init__(self):
        self.ends = deque()
        self.now = 0

    @property
    def busy(self):
        return self.ends[-1] - self.now if self.ends else 0

    def advance(self, now):
        if now < self.now:
            raise ValueError("Time cannot move backwards")
        served = min(self.busy, now - self.now)
        while self.ends and self.ends[0] <= now:
            self.ends.popleft()
        self.now = now
        return served

    def admit(self, work, deadline, cap, gate=True):
        """The optional screen checks only existing workload at this server."""
        if min(work, deadline, cap) < 1:
            raise ValueError("Work, deadline and cap must be positive")
        if gate and self.busy >= deadline:
            return "gate"
        if len(self.ends) >= cap:
            return "full"
        self.ends.append(self.now + self.busy + work)
        return "accepted"


if __name__ == "__main__":
    server = Server()
    for _ in range(3):
        decision = server.admit(30, 60, cap=4)
        print(decision, server.busy, list(server.ends))
    print("served", server.advance(1000), "remaining", server.busy)
