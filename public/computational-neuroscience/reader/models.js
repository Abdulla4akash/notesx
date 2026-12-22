// Pure, deterministic teaching models. Inputs use the units printed in the notes.
// No DOM, rendering, random sampling or external data are used here.

// 02. Monovalent potassium. Inside minus outside, current positive inwards.
export function potassium(external, voltage) {
  if (external <= 0) throw new RangeError("Concentration must be positive");
  const reversal = 1000 * 8.314 * 310 / 96485 * Math.log(external / 140);
  const currentAt = v => 5 * (reversal - v);
  return { reversal, currentAt, current: currentAt(voltage) };
}

// 03. Analytic first passage, not thresholding on the plotting grid.
export function lif(current, hold, horizon = 120) {
  if (current < 0 || hold < 0) throw new RangeError("Nonnegative drive and hold required");
  const rest = -65, threshold = -50, tau = 20, target = rest + current / 10;
  const first = target > threshold ? tau * Math.log((target - rest) / (target - threshold)) : Infinity;
  const interval = first + hold;
  const voltage = t => target + (rest - target) * Math.exp(-t / tau);
  const trace = [[0, rest]], spikes = [];
  for (let start = 0; start < horizon; start += interval) {
    const end = Math.min(horizon, start + first);
    for (let t = start + 0.5; t < end; t += 0.5) trace.push([t, voltage(t - start)]);
    if (start + first > horizon) {
      trace.push([end, voltage(end - start)]);
      break;
    }
    spikes.push(end);
    trace.push([end, threshold], [end, rest], [Math.min(horizon, end + hold), rest]);
  }
  return { first, target, threshold, spikes, trace, rate: 1000 / interval };
}

// 04. Constructed latencies, in ms. The late-spike distribution is identical.
export const trials = [12, 16, 18, 21, 23, 27, 33, 57, 43, 47, 50, 54, 59, 63, 67, 28]
  .map((first, i) => [first, [78, 83, 89, 94, 82, 87, 91, 85][i % 8]]);

export function detect(cut) {
  const hits = trials.slice(0, 8).filter(([t]) => t <= cut).length;
  const falseAlarms = trials.slice(8).filter(([t]) => t <= cut).length;
  return { hits, falseAlarms, correct: hits + 8 - falseAlarms };
}

// 05. Search each monotone interval. A coarse sign scan misses tangencies.
export function dynamics(gain, bias) {
  const flow = x => Math.tanh(gain * x + bias) - x;
  const turns = gain > 1 ? [-1, 1].map(sign =>
    (sign * Math.acosh(Math.sqrt(gain)) - bias) / gain).filter(x => Math.abs(x) < 1) : [];
  const edges = [-1, ...turns, 1];
  const roots = [];
  function add(x) {
    const slope = gain * (1 - x * x) - 1;
    const kind = Math.abs(slope) > 1e-8 ? (slope < 0 ? "stable" : "unstable")
      : gain === 1 ? "critical" : "fold";
    roots.push({ x, slope, kind });
  }
  for (let i = 1; i < edges.length; i++) {
    let lo = edges[i - 1], hi = edges[i];
    if (Math.abs(flow(lo)) < 1e-12) add(lo);
    if (Math.abs(flow(lo)) < 1e-12 || Math.abs(flow(hi)) < 1e-12 || flow(lo) * flow(hi) >= 0) continue;
    const increasing = flow(lo) < 0;
    for (let k = 0; k < 54; k++) {
      const centre = (lo + hi) / 2;
      if ((flow(centre) < 0) === increasing) lo = centre;
      else hi = centre;
    }
    add(bias === 0 && edges[i - 1] < 0 && edges[i] > 0 ? 0 : (lo + hi) / 2);
  }
  return { flow, roots };
}

// 06. Local pair window. The schematic rule has no branch at exact coincidence.
export function timing(dt) {
  if (dt === 0) return null;
  return (dt > 0 ? 0.010 : -0.012) * Math.exp(-Math.abs(dt) / 20);
}

// 07. Step response r(t) = r* - exp(A t/τ) r*. For 0 ≤ a < 2 the
// traceless part of A squares to -ω² I. Use the real sine/cosine form.
export function circuit(a, h) {
  if (a < 0 || a >= 2) throw new RangeError("Requires 0 ≤ a < 2");
  const e = -h / (2 - a), i = e + h;
  const alpha = (a - 2) / 2, omega = Math.sqrt(2 - a - alpha ** 2);
  function at(ms) {
    const t = ms / 10, envelope = Math.exp(alpha * t);
    const c = Math.cos(omega * t), s = Math.sin(omega * t) / omega;
    return [e - envelope * (e * c + (a * e / 2 - i) * s),
            i - envelope * (i * c + (e - a * i / 2) * s)];
  }
  return { e, i, at };
}

// 08. Use the limiting value 0 log 0 = 0, including deterministic channels.
export function entropy(p) {
  if (p < 0 || p > 1) throw new RangeError("Invalid probability");
  return p === 0 || p === 1 ? 0 : -p * Math.log2(p) - (1 - p) * Math.log2(1 - p);
}
export function channel(p, flip) {
  const q = p * (1 - flip) + (1 - p) * flip;
  const remaining = entropy(flip);
  const information = p === 0 || p === 1 ? 0 : Math.max(0, entropy(q) - remaining);
  return { q, remaining, information };
}

// 09. The integral of a normalised Gaussian over a disc, widths 1° and 3°.
export function retina(radius, strength) {
  const fraction = (r, width) => -Math.expm1(-0.5 * (r / width) ** 2);
  const drive = r => fraction(r, 1) - strength * fraction(r, 3);
  const best = strength === 0 ? Infinity : Math.sqrt(Math.max(0, 2.25 * Math.log(9 / strength)));
  return { centre: fraction(radius, 1), surround: strength * fraction(radius, 3),
    value: drive(radius), drive, best };
}

// 10. Independent Gaussian measurements of one height, locally uniform prior.
export function combine(visualSD, hapticSD) {
  if (visualSD <= 0 || hapticSD <= 0) throw new RangeError("Expected positive standard deviations");
  const v = visualSD ** -2, h = hapticSD ** -2;
  const visualWeight = v / (v + h);
  const mean = (48 * v + 54 * h) / (v + h), sd = 1 / Math.sqrt(v + h);
  const normal = (m, s) => x => Math.exp(-0.5 * ((x - m) / s) ** 2) / (Math.sqrt(2 * Math.PI) * s);
  return { visualWeight, mean, sd, visual: normal(48, visualSD), haptic: normal(54, hapticSD),
    posterior: normal(mean, sd) };
}

// 11. TD(0) learns C before D on each rewarded trial. The onset reference stays 0.
export function prediction(completed, reward) {
  let cue = 0, delay = 0;
  for (let n = 0; n < completed; n++) {
    cue += 0.5 * (0.9 * delay - cue);
    delay += 0.5 * (1 - delay);
  }
  return { cue, delay, errors: [0.9 * cue, 0.9 * delay - cue, reward - delay] };
}

// 12. One bit per corrupted position. Ties retain their old state.
export const patterns = [[1, 1, 1, 1, -1, -1, -1, -1], [1, 1, -1, -1, 1, 1, -1, -1]];
const dot = (a, b) => a.reduce((sum, x, j) => sum + x * b[j], 0);
const weights = patterns[0].map((_, i) => patterns[0].map((_, j) =>
  i === j ? 0 : patterns.reduce((sum, x) => sum + x[i] * x[j], 0) / 8));
export const energy = state => -dot(state, weights.map(row => dot(row, state))) / 2;
export function memory(mask, reverse = false) {
  const order = patterns[0].map((_, j) => reverse ? 7 - j : j);
  const cue = patterns[0].map((s, j) => mask & (1 << j) ? -s : s);
  const state = [...cue], history = [energy(state)];
  let changed;
  do {
    changed = false;
    for (const i of order) {
      const field = dot(weights[i], state);
      if (field * state[i] < 0) {
        state[i] = -state[i];
        history.push(energy(state));
        changed = true;
      }
    }
  } while (changed);
  const a = dot(patterns[0], state) / 8, b = dot(patterns[1], state) / 8;
  const match = a === 1 ? "A" : a === -1 ? "−A" : b === 1 ? "B" : b === -1 ? "−B" : "Other";
  return { cue, state, history, initial: dot(patterns[0], cue) / 8, a, b, match };
}

// 13. Symmetric boundaries, σ = 1 evidence unit/√s, nondecision time 0.3 s.
export function decision(v, bound) {
  const upper = 1 / (1 + Math.exp(-2 * v * bound));
  const duration = v === 0 ? bound ** 2 : bound * Math.tanh(v * bound) / v;
  return { upper, duration, reaction: duration + 0.3 };
}

// 14. Controllers see a one-step-old measurement. Only the predictor uses
// its previous command. An unobserved displacement arrives at update 5.
export function reach(gain, disturbance) {
  function run(predict) {
    let previous = 10, current = 10, lastCommand = 0;
    const path = [current];
    for (let n = 1; n <= 16; n++) {
      const estimate = previous + (predict ? lastCommand : 0);
      const command = -gain * estimate;
      previous = current;
      current += command + (n === 5 ? disturbance : 0);
      path.push(current);
      lastCommand = command;
    }
    return path;
  }
  return { delayed: run(false), predicted: run(true) };
}

// 15. Population R² under a test-set shift with the training coefficient frozen.
export function scores(rho, variance) {
  const stimulus = (1.6 * rho - 0.64) / (1 + variance);
  return { stimulus, movement: 1 / (1 + variance), matching: (1 + rho) / 2 };
}
