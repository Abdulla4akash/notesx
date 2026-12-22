// All voltages in mV, times in ms, capacitance in pF and conductances in nS.
// Positive current is inward. A threshold crossing is a readout, never a reset.
const capacitance = 200;
const leak = 10;
export const rest = -70;
export const threshold = -50;
export const duration = 40;
export const horizon = duration * 2;

export function simulate(excitation, inhibition, delay) {
  if (![excitation, inhibition, delay].every(Number.isFinite) ||
      excitation < 0 || inhibition < 0 || delay < 0 || delay > duration) {
    throw new RangeError("Expected nonnegative conductances and a delay in [0, 40] ms.");
  }

  // Exact solution on each interval. E_E = 0, E_I = E_L = rest.
  let peak = rest;
  let crossing = null;
  let initial = rest;
  const segments = [];
  function interval(start, end, e, i) {
    if (end <= start) return;
    const total = leak + e + i;
    const target = (leak + i) * rest / total;
    const tau = capacitance / total;
    const v0 = initial;
    const voltage = t => target + (v0 - target) * Math.exp(-(t - start) / tau);
    const last = voltage(end);

    // Every segment is monotone. Extrema are endpoints, and there can be
    // at most one upward crossing per segment, independent of the plot grid.
    peak = Math.max(peak, last);
    if (crossing === null && v0 < threshold && last >= threshold && target > threshold) {
      crossing = start + tau * Math.log((target - v0) / (target - threshold));
    }
    segments.push({ end, voltage });
    initial = last;
  }
  interval(0, delay, excitation, 0);
  interval(delay, duration, excitation, inhibition);
  interval(duration, delay + duration, 0, inhibition);
  interval(delay + duration, horizon, 0, 0);

  function at(t) {
    if (!Number.isFinite(t) || t < 0 || t > horizon) throw new RangeError("Time outside plot");
    return segments.find(segment => t <= segment.end).voltage(t);
  }
  return { peak, crossing, at };
}
