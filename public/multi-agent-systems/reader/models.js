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

export function stopping(p, k) {
  const error = 1 / (1 + (p / (1 - p)) ** k);
  const mean = p === 0.5 ? k * k : k * (1 - 2 * error) / (2 * p - 1);
  const low = Math.max(1, 2 * Math.floor((mean - 1) / 2) + 1);
  const mix = (mean - low) / 2;
  const fixed = 1 - ((1 - mix) * majority(low, p) + mix * majority(low + 2, p));
  return { error, mean, fixed, low, mix };
}

export function debate(p, pull, rounds) {
  // Propagate the mean, since the conditional expectation is affine.
  const shares = [p];
  for (let t = 0; t < rounds; t++) {
    const current = shares.at(-1);
    shares.push(current + pull * (1 - current));
  }
  return shares;
}

export function revision(p, repair, damage) {
  const gained = (1 - p) * repair, lost = p * damage;
  return { gained, lost, final: p + gained - lost };
}

export function proofVote(p, specificity, sensitivity) {
  // A two-to-one vote leaves minority mass 1-p under symmetric errors.
  const pass = (1 - p) * sensitivity + p * (1 - specificity);
  return { pass, yes: (1 - p) * sensitivity / pass, no: (1 - p) * (1 - sensitivity) / (1 - pass) };
}

export function judge(error, sensitivity, specificity) {
  const caught = error * sensitivity, falseAlarm = (1 - error) * (1 - specificity);
  return { precision: caught / (caught + falseAlarm), missed: error - caught, falseAlarm };
}

export function grounded(...flags) {
  const nodes = [..."ABCDE"];
  const edges = ["AB", "BC", "CD", "DE", "ED"].filter((_, i) => flags[i]).map(e => [...e]);
  const targets = set => new Set(edges.filter(([a]) => set.has(a)).map(([, b]) => b));
  let accepted = new Set();
  for (;;) {
    const defeated = targets(accepted);
    const next = new Set(nodes.filter(b => edges.every(([a, c]) => c !== b || defeated.has(a))));
    if (next.size === accepted.size) {
      const states = Object.fromEntries(nodes.map(a => [a, accepted.has(a) ? "in" : defeated.has(a) ? "out" : "open"]));
      return { edges, states, accepted: [...accepted] };
    }
    accepted = next;
  }
}

export function strength(base, first, second, attack) {
  const score = (a, b, c) => {
    const net = 1 - (1 - a) * (1 - b) - c;
    return base + net * (net >= 0 ? 1 - base : base);
  };
  const root = score(first, second, attack);
  const net = first + second - attack;
  const quadratic = base + (net >= 0 ? 1 - base : -base) * net ** 2 / (1 + net ** 2);
  return { root, quadratic, contributions: [root - score(0, second, attack),
    root - score(first, 0, attack), root - score(first, second, 0)] };
}

export function posterior(prior, accuracies, positive) {
  const logit = p => Math.log(p / (1 - p));
  const odds = accuracies.reduce((sum, r, i) => sum + (positive[i] ? 1 : -1) * logit(r), logit(prior));
  return 1 / (1 + Math.exp(-odds));
}

export function relays(r, f, shared) {
  const single = r * f + (1 - r) * (1 - f);
  const naive = single ** 2 / (single ** 2 + (1 - single) ** 2);
  const joint = (r * f ** 2 + (1 - r) * (1 - f) ** 2) / (f ** 2 + (1 - f) ** 2);
  return { exact: shared ? joint : naive, naive, once: single };
}

export function timeline(old, correction, stale) {
  const exact = [0.5, old, 1 - correction, 1 - correction];
  const recent = [...exact];
  if (stale) recent[3] = old;
  return { exact, recent, excess: (recent[3] - exact[3]) ** 2 };
}

export function delivery(n, share, attempts, chain) {
  const link = 1 - (1 - share) ** attempts;
  return link ** (chain ? n - 1 : 1);
}

export function information(prior, accuracy, cost) {
  const current = Math.max(prior, 1 - prior);
  const positive = Math.max(prior * accuracy, (1 - prior) * (1 - accuracy));
  const negative = Math.max(prior * (1 - accuracy), (1 - prior) * accuracy);
  const sample = Math.max(0, positive + negative - current);
  return { perfect: 1 - current, sample, net: sample - cost };
}

export function timely(q, arrival, deadline) {
  const rate = 1 / (1 + q), accuracy = 0.7 + 0.1 * q;
  if (arrival >= rate) throw new RangeError("No stationary queue");
  const onTime = -Math.expm1(-(rate - arrival) * deadline);
  return { utilisation: arrival / rate, accuracy, onTime, correct: 100 * accuracy * onTime };
}

export function coordinate(a, b, penalty, steps = 60) {
  const history = [[a, b]];
  const update = (p, partner) => p + 0.15 * p * (1 - p) * ((4 + penalty) * partner - penalty - 2);
  for (let i = 0; i < steps; i++) {
    [a, b] = [update(a, b), update(b, a)];
    history.push([a, b]);
  }
  return history;
}

export function opinions(radius, mirror, rounds) {
  let values = [0.12, 0.2, 0.28, 0.72, 0.78].map(x => mirror ? 0.84 - x : x);
  const history = [values];
  for (let t = 0; t < rounds; t++) {
    values = values.map(x => {
      const near = values.filter(y => Math.abs(x - y) <= radius + 1e-12);
      return near.reduce((sum, y) => sum + y, 0) / near.length;
    });
    history.push(values);
  }
  const clusters = new Set(values.map(x => x.toFixed(9))).size;
  return { history, clusters, yes: values.filter(x => x > 0.5 + 1e-12).length };
}

export function comparison(budget, spread) {
  const vote = 60 + 2 * budget, team = 50 + 4 * budget;
  const delta = team - vote;
  // Five clusters per stratum. K high-effect clusters in a resample is Bin(10, 1/2).
  function quantile(prob) {
    let ways = 1, cumulative = 0;
    for (let k = 0; k <= 10; k++) {
      cumulative += ways;
      if (cumulative >= prob * 1024) return delta + (k - 5) * spread / 5;
      ways *= (10 - k) / (k + 1);
    }
  }
  return { vote, team, delta, low: quantile(0.025), high: quantile(0.975) };
}
