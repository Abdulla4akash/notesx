// Deterministic teaching models. Probabilities use the unit interval.

export function traffic(n, rounds, topology) {
  const calls = n * (1 + rounds);
  const messages = rounds * (n - 1) * [1, 2, n][topology];
  return { calls, messages, tokens: 300 * calls + 100 * messages };
}
