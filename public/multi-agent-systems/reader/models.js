// Deterministic teaching models. Probabilities use the unit interval.

export function traffic(n, rounds, topology) {
  const calls = n * (1 + rounds);
  const messages = rounds * (n - 1) * [1, 2, n][topology];
  return { calls, messages, tokens: 300 * calls + 100 * messages };
}

export function majority(n, p, rho = 0) {
  // Adding two voters changes the outcome only near a one-vote margin.
  let win = p, central = 1;
  for (let j = 1; j <= (n - 1) / 2; j++) {
    central *= (4 - 2 / j) * p * (1 - p);
    win += (p - 0.5) * central;
  }
  return rho * p + (1 - rho) * win;
}
