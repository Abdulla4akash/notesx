// Controls, worked settings and descriptions for the 14 interactive figures.
// A preset is [label, ...input values] in control order. The first one defines
// the static illustration as well as the initial state in the reader.
import * as m from "./models.js";

const slider = (label, min, max, step, unit = "") => ({ label, min, max, step, unit });
const fmt = (x, digits = 2) => (Math.abs(x) < 0.5 * 10 ** -digits ? 0 : x)
  .toFixed(digits).replace("-", "−");
const pct = x => fmt(x * 100, 1) + "%";
const line = (points, style = "main", label = "") => ({ points, style, label });
const dot = (x, y, style = "main", shape = "solid") => ({ x, y, style, shape });
const sample = (lo, hi, fn, n = 120) => Array.from({ length: n + 1 }, (_, j) => {
  const x = lo + j / n * (hi - lo);
  return [x, fn(x)];
});
const panel = (xLabel, yLabel, x, y, lines, marks = []) => ({ xLabel, yLabel, x, y, lines, marks });
const chart = (stats, note, ...panels) => ({ stats, note, panels });
function scale(values, min = 0) {
  const lo = Math.min(0, ...values), hi = Math.max(min, ...values);
  const step = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 4, 5, 10, 20, 25, 50, 100]
    .find(size => (hi - lo) / size <= 5) ?? 200;
  const a = Math.floor(lo / step), b = Math.ceil(hi / step);
  return Array.from({ length: Math.max(2, b - a + 1) }, (_, j) => +((a + j) * step).toFixed(4));
}

export const labs = {
  2: {
    title: "Potassium current", model: "Single ion · 310 K",
    controls: [slider("External K⁺", 2, 16, 0.5, "mM"), slider("Clamp voltage", -120, -40, 1, "mV")],
    presets: [["Initial bath", 4, -80], ["Double external K⁺", 8, -80], ["Near reversal", 4, -95]],
    view(k, v) {
      const { reversal, currentAt, current } = m.potassium(k, v);
      return chart({ "Reversal": fmt(reversal, 2) + " mV", "Channel current": fmt(current, 2) + " pA" },
        "K⁺ moves " + (current > 0 ? "inwards" : current < 0 ? "outwards" : "equally in both directions") +
        ". The clamp supplies " + fmt(-current) + " pA to balance this channel.",
        panel("Clamp voltage (mV)", "Inward K⁺ current (pA)", [-120, -100, -80, -60, -40],
          [-400, -200, 0, 200, 400], [line(sample(-120, -40, currentAt, 1), "main", "5 nS channel")],
          [dot(reversal, 0, "main", "open"), dot(v, current, "alt")]));
    }
  },
  3: {
    title: "Spike train", model: "Leaky integrate-and-fire",
    controls: [slider("Injected current", 0, 400, 5, "pA"), slider("Refractory hold", 0, 12, 1, "ms")],
    presets: [["Regular firing", 200, 2], ["Critical current", 150, 2], ["Long hold", 200, 10]],
    view(current, hold) {
      const r = m.lif(current, hold);
      const description = current === 150 ? "The asymptote equals threshold. No finite crossing occurs."
        : current < 150 ? "The equilibrium lies below threshold."
        : "Without a reset the voltage would approach " + fmt(r.target, 1) + " mV.";
      return chart({ "First spike": isFinite(r.first) ? fmt(r.first) + " ms" : "None",
        "Steady rate": fmt(r.rate) + " Hz", "Spikes in 120 ms": r.spikes.length }, description,
        panel("Time (ms)", "Voltage (mV)", [0, 30, 60, 90, 120], [-65, -60, -55, -50, -45],
          [line(r.trace, "main", "Voltage"), line([[0, -50], [120, -50]], "alt", "Threshold")],
          r.spikes.map(t => dot(t, -50, "main"))));
    }
  },
  4: {
    title: "First-spike decoder", model: "16 synthetic trials",
    controls: [slider("Decision time", 0, 100, 1, "ms")],
    presets: [["Early readout", 40], ["Before all spikes", 5], ["Full window", 100]],
    view(cut) {
      const { hits, falseAlarms, correct } = m.detect(cut);
      return chart({ "A detected": hits + " / 8", "B misread as A": falseAlarms + " / 8",
        "Accuracy": pct(correct / 16) }, "A spike by " + cut + " ms counts as A. The rule classifies " +
        correct + " of 16 trials correctly.", { type: "raster", rows: m.trials, cut });
    }
  },
  5: {
    title: "Fixed points", model: "One-dimensional rate model",
    controls: [slider("Recurrent gain", 0, 2, 0.02), slider("Input bias", -0.4, 0.4, 0.01)],
    presets: [["Two attractors", 1.5, 0], ["Slow decay", 0.98, 0], ["Critical gain", 1, 0], ["Switch", 1.5, 0.21]],
    view(w, b) {
      const { flow, roots } = m.dynamics(w, b);
      const points = sample(-1, 1, flow, 240);
      const stable = roots.filter(r => r.kind === "stable" || r.kind === "critical");
      const limit = [0.1, 0.25, 0.5, 0.75, 1, 1.5].find(y => points.every(p => Math.abs(p[1]) < y + 1e-9));
      const note = roots.some(r => r.kind === "critical") ? "Zero linear slope. The cubic term still restores the origin."
        : roots.length > 1 ? "The open circle separates the two basins. A change of sign in the velocity determines the direction of motion."
        : "Local relaxation time near the attractor is " + fmt(-20 / stable[0].slope, 1) + " ms.";
      return chart({ "Attracting states": stable.map(r => fmt(r.x, 3)).join(", "),
        "Repelling state": roots.filter(r => r.kind === "unstable").map(r => fmt(r.x, 3)).join(", ") || "None" }, note,
        panel("State x", "Scaled velocity τ dx/dt", [-1, -0.5, 0, 0.5, 1], [-limit, -limit / 2, 0, limit / 2, limit],
          [line(points)], roots.map(r => r.kind === "unstable" ? dot(r.x, 0, "alt", "open") : dot(r.x, 0))));
    }
  },
  6: {
    title: "Spike pairing", model: "Illustrative pair rule",
    controls: [slider("Somatic separation", -40, 40, 1, "ms"), slider("Axonal delay", 0, 20, 1, "ms")],
    presets: [["Short delay", 10, 2], ["Long delay", 10, 14], ["Coincidence", 10, 10]],
    view(s, d) {
      const dt = s - d, dw = m.timing(dt);
      const marks = [dot(0, -0.012, "alt", "open"), dot(0, 0.010, "main", "open")];
      if (dt !== 0) marks.push(dot(dt, dw, "ink"));
      return chart({ "Local Δt": fmt(dt, 0) + " ms",
        "Change per pair": dw === null ? "Undefined" : (dw > 0 ? "+" : "") + fmt(dw, 5) },
        dt === 0 ? "Neither branch defines a change at exact coincidence."
          : dt > 0 ? "Arrival precedes the postsynaptic event. This pair strengthens the connection."
          : "The postsynaptic event precedes arrival. This pair weakens the connection.",
        panel("Local separation (ms)", "Weight change Δw", [-60, -30, 0, 30, 60], [-0.012, -0.006, 0, 0.006, 0.012],
          [line(sample(0, 60, t => m.timing(t) ?? 0.01), "main", "Potentiation"),
           line(sample(-60, 0, t => m.timing(t) ?? -0.012), "alt", "Depression")], marks));
    }
  },
  7: {
    title: "Inhibitory stimulation", model: "Linearised E–I network",
    controls: [slider("Recurrent gain a", 0, 1.6, 0.05), slider("Inhibitory drive h", 0.5, 4, 0.5, "Hz")],
    presets: [["Strong feedback", 1.2, 2], ["Weaker recurrence", 0.6, 2], ["Crossover", 1, 2]],
    view(a, h) {
      const { at, e, i } = m.circuit(a, h);
      const traces = [0, 1].map(j => sample(0, 200, t => at(t)[j], 400));
      return chart({ "Steady excitation": fmt(e) + " Hz", "Steady inhibition": fmt(i) + " Hz" },
        "Inhibition initially rises, then settles " + (a > 1 ? "below" : a < 1 ? "above" : "at") + " baseline.",
        panel("Time from step (ms)", "Change in rate (Hz)", [0, 50, 100, 150, 200],
          scale(traces.flat().map(p => p[1])),
          [line(traces[0], "main", "Excitatory"), line(traces[1], "alt", "Inhibitory")]));
    }
  },
  8: {
    title: "Binary channel", model: "Independent label flips",
    controls: [slider("Stimulus prior p", 0, 1, 0.05), slider("Flip probability ε", 0, 1, 0.005)],
    presets: [["10% errors", 0.5, 0.1], ["Spike raster", 0.5, 0.125], ["Rare stimulus", 0.1, 0.1], ["Inverted", 0.5, 1]],
    view(p, flip) {
      const { q, remaining, information } = m.channel(p, flip);
      return chart({ "Mutual information": fmt(information, 3) + " bits", "Output entropy": fmt(m.entropy(q), 3) + " bits",
        "Noise entropy": fmt(remaining, 3) + " bits" },
        "The literal label is correct on " + pct(1 - flip) + " of trials. Input entropy is " + fmt(m.entropy(p), 3) + " bits.",
        panel("Flip probability ε", "Information (bits per trial)", [0, 0.25, 0.5, 0.75, 1], [0, 0.25, 0.5, 0.75, 1],
          [line(sample(0, 1, e => m.channel(p, e).information, 200))], [dot(flip, information, "alt")]));
    }
  },
  9: {
    title: "A growing disc", model: "Difference of Gaussians",
    controls: [slider("Disc radius", 0, 12, 0.1, "°"), slider("Surround strength k", 0, 1.5, 0.05)],
    presets: [["Equal total weights", 2, 1], ["Centre only", 2, 0], ["Wide disc", 10, 1.25]],
    view(r, k) {
      const { value, drive, centre, surround, best } = m.retina(r, k);
      return chart({ "Net drive": fmt(value, 3), "Centre": fmt(centre, 3), "Weighted surround": fmt(surround, 3) },
        isFinite(best) ? "The maximum occurs at radius " + fmt(best) + "°. Very large discs approach " + fmt(1 - k) + "."
          : "Without a surround, the drive rises monotonically towards 1.",
        panel("Disc radius (degrees)", "Linear drive", [0, 3, 6, 9, 12], [-0.5, 0, 0.5, 1],
          [line(sample(0, 12, drive))], [dot(r, value, "alt")]));
    }
  },
  10: {
    title: "Cue combination", model: "Independent Gaussian cues",
    controls: [slider("Visual standard deviation", 1, 8, 0.5, "mm"), slider("Haptic standard deviation", 1, 8, 0.5, "mm")],
    presets: [["Reliable vision", 2, 4], ["Equal precision", 4, 4], ["Reliable touch", 6, 2]],
    view(v, h) {
      const r = m.combine(v, h);
      return chart({ "Posterior mean": fmt(r.mean) + " mm", "Posterior SD": fmt(r.sd) + " mm", "Visual weight": pct(r.visualWeight) },
        "The visual cue is 48 mm and touch indicates 54 mm. The narrower likelihood receives more weight when the widths differ.",
        panel("Height (mm)", "Density (per mm)", [30, 40, 50, 60, 70], scale([r.posterior(r.mean)]),
          [line(sample(30, 70, r.visual, 240), "alt", "Vision"), line(sample(30, 70, r.haptic, 240), "guide", "Touch"),
           line(sample(30, 70, r.posterior, 240), "main", "Combined")], [dot(r.mean, r.posterior(r.mean))]));
    }
  },
  11: {
    title: "A reward probe", model: "TD(0) · α = 0.5 · γ = 0.9",
    controls: [slider("Completed rewarded trials", 0, 20, 1), slider("Reward on probe", 0, 2, 0.5, "units")],
    presets: [["Omission", 2, 0], ["Delivery", 2, 1], ["First reward", 0, 1], ["Well predicted", 15, 1]],
    view(n, reward) {
      const { cue, delay, errors } = m.prediction(n, reward);
      return chart({ "Value of C": fmt(cue, 4), "Value of D": fmt(delay, 4), "Outcome error": fmt(errors[2], 4) },
        "Onset error " + fmt(errors[0], 4) + " and delay error " + fmt(errors[1], 4) + " precede the probe outcome.",
        { type: "bars", labels: ["Cue onset", "Delay", "Outcome"], values: errors });
    }
  },
  12: {
    title: "Associative recall", model: "Eight-unit Hopfield network",
    controls: [{ type: "bits", label: "Flip cue positions" }, { type: "check", label: "Visit units from 8 to 1" }],
    presets: [["One error", 1, 0], ["Two errors", 3, 0], ["Reverse order", 3, 1], ["Clear errors", 0, 0]],
    view(mask, reverse) {
      const r = m.memory(mask, reverse);
      return chart({ "Recovered": r.match, "Overlap with A": fmt(r.initial) + " → " + fmt(r.a),
        "Energy": fmt(r.history[0]) + " → " + fmt(r.history.at(-1)) },
        "Visiting " + (reverse ? "8 to 1" : "1 to 8") + " produces " + (r.history.length - 1) +
        (r.history.length === 2 ? " sign change." : " sign changes.") + " Final overlap with B is " + fmt(r.b) + ".",
        { type: "memory", rows: [...m.patterns, r.cue, r.state] });
    }
  },
  13: {
    title: "Evidence and choice", model: "Symmetric drift–diffusion",
    controls: [slider("Signed drift", -3, 3, 0.1, "units/s"), slider("Boundary B", 0.25, 1.5, 0.05, "units")],
    presets: [["Baseline", 1, 1], ["Less cautious", 1, 0.5], ["Stronger evidence", 2, 1], ["No drift", 0, 1]],
    view(v, b) {
      const r = m.decision(v, b);
      const plot = (key, name, ticks, style) => panel("Signed drift (units/s)", name, [-3, -1.5, 0, 1.5, 3], ticks,
        [line(sample(-3, 3, x => m.decision(x, b)[key]), style)], [dot(v, r[key], style)]);
      return chart({ "Upper choice": pct(r.upper), "Mean decision": fmt(r.duration, 3) + " s",
        "Mean reaction": fmt(r.reaction, 3) + " s" },
        "Reaction time includes 0.300 s for encoding and movement. The upper choice is " +
          (v > 0 ? "favoured." : v < 0 ? "less likely." : "as likely as the lower choice."),
        plot("upper", "Probability of upper choice", [0, 0.5, 1], "main"),
        plot("reaction", "Mean reaction time (s)", scale([m.decision(0, b).reaction]), "alt"));
    }
  },
  14: {
    title: "Delayed correction", model: "One-step feedback delay",
    controls: [slider("Feedback gain k", 0, 1.25, 0.05), slider("Displacement at step 5", -5, 5, 1, "cm")],
    presets: [["Damped", 0.8, 0], ["High gain", 1.2, 0], ["Unexpected push", 0.8, 4]],
    view(k, w) {
      const { delayed, predicted } = m.reach(k, w);
      const trace = a => a.map((x, j) => [j, x]);
      return chart({ "Delayed at step 2": fmt(delayed[2]) + " cm", "Predictive at step 2": fmt(predicted[2]) + " cm" },
        "At step 16 the residuals are " + fmt(delayed[16]) + " cm with delayed feedback and " +
        fmt(predicted[16]) + " cm with prediction.",
        panel("Update", "Displacement from target (cm)", [0, 4, 8, 12, 16], scale([...delayed, ...predicted]),
          [line(trace(predicted), "main", "Predictive"), line(trace(delayed), "alt", "Delayed")],
          w === 0 ? [] : [dot(5, predicted[5]), dot(5, delayed[5], "alt")]));
    }
  },
  15: {
    title: "Generalisation under a shift", model: "Frozen linear predictors",
    controls: [slider("Test correlation ρ", -1, 1, 0.05), slider("Noise variance ν", 0, 2, 0.05)],
    presets: [["Decoupled", 0, 0.25], ["Like training", 0.8, 0.25], ["Reversed", -0.8, 0.25]],
    view(rho, variance) {
      const r = m.scores(rho, variance);
      return chart({ "Stimulus R²": fmt(r.stimulus, 3), "Movement R²": fmt(r.movement, 3),
        "Matching signs": pct(r.matching) },
        "The frozen stimulus predictor " + (Math.abs(r.stimulus) < 1e-8 ? "ties" : r.stimulus > 0 ? "outperforms" : "underperforms") +
        " the test mean baseline. The training correlation stays at 0.8.",
        panel("Test correlation ρ", "Test R²", [-1, -0.5, 0, 0.5, 1], [-2.5, -2, -1, 0, 1],
          [line(sample(-1, 1, x => m.scores(x, variance).stimulus, 1), "main", "Stimulus"),
           line([[-1, r.movement], [1, r.movement]], "alt", "Movement")],
          [dot(rho, r.stimulus), dot(rho, r.movement, "alt")]));
    }
  }
};
