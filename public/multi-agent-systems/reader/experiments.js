// Controls, worked settings and descriptions for the 18 interactive figures.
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

const choice = (label, ...options) => ({ ...slider(label, 0, options.length - 1, 1), options });
const check = label => ({ type: "check", label });
const unit = [0, 0.25, 0.5, 0.75, 1];
const grid = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));

export const labs = {
  1: {
    title: "Delivery costs", model: "One packet per directed edge",
    controls: [slider("Agents", 1, 9, 1), slider("Exchanges", 0, 5, 1), choice("Network", "Chain", "Star", "Complete")],
    presets: [["Dispatch", 4, 2, 1], ["Broadcast", 4, 2, 2], ["Relay", 4, 2, 0]],
    view(n, rounds, topology) {
      const { calls, messages, tokens } = m.traffic(n, rounds, topology);
      const series = ["Chain", "Star", "Complete"].map((label, i) =>
        line(grid(9, j => [j + 1, m.traffic(j + 1, rounds, i).tokens / 1000]), ["guide", "alt", "main"][i], label));
      return chart({ Calls: calls, Deliveries: messages, Tokens: tokens },
        "One agent can spend the same " + tokens + " tokens in one call or fund " + Math.floor(tokens / 300) +
        " short calls with " + tokens % 300 + " tokens left.",
        panel("Agents", "Tokens (thousands)", [1, 3, 5, 7, 9], scale([m.traffic(9, rounds, 2).tokens / 1000]),
          series, [dot(n, tokens / 1000, "ink")]));
    }
  },
  2: {
    title: "Repeated errors", model: "Shared draw mixture",
    controls: [slider("Votes", 1, 51, 2), slider("Accuracy", 0.5, 0.95, 0.05), slider("Correlation", 0, 1, 0.05)],
    presets: [["Mixed", 3, 0.7, 0.5], ["Independent", 31, 0.7, 0], ["Copies", 31, 0.7, 1]],
    view(n, p, rho) {
      const win = m.majority(n, p, rho), limit = p === 0.5 ? p : 1 - rho * (1 - p);
      return chart({ Majority: pct(win), Limit: pct(limit), "Effective votes": fmt(n / (1 + (n - 1) * rho)) },
        "The horizontal line gives the large-team limit for this mixture.",
        panel("Odd team size", "Accuracy", [1, 11, 21, 31, 41, 51], [0.5, 0.6, 0.7, 0.8, 0.9, 1],
          [line(sample(1, 51, x => m.majority(Math.round(x), p, rho), 25), "main", "Vote"),
           line([[1, limit], [51, limit]], "alt", "Limit")], [dot(n, win)]));
    }
  },
  3: {
    title: "Stop at a lead", model: "Binary independent votes",
    controls: [slider("Accuracy", 0.5, 0.9, 0.05), slider("Lead", 1, 7, 1)],
    presets: [["Lead of two", 0.75, 2], ["Chance", 0.5, 5], ["Patient", 0.65, 6]],
    view(p, k) {
      const a = m.stopping(p, k), rows = grid(7, i => m.stopping(p, i + 1));
      return chart({ "Mean calls": fmt(a.mean), Error: pct(a.error), "Fixed error": pct(a.fixed) },
        "For equal expected cost, choose " + (a.low + 2) + " votes with probability " + pct(a.mix) +
        " and " + a.low + " otherwise, before reading any votes.",
        panel("Mean calls", "Error probability", scale(rows.map(r => r.mean)), [0, 0.1, 0.2, 0.3, 0.4, 0.5],
          [line(rows.map(r => [r.mean, r.error]), "main", "Sequential"),
           line(rows.map(r => [r.mean, r.fixed]), "alt", "Fixed mix")], [dot(a.mean, a.error), dot(a.mean, a.fixed, "alt")]));
    }
  },
  4: {
    title: "Who revises?", model: "Copying with a valid cue",
    controls: [slider("Initial share", 0, 1, 0.1), slider("Valid cue", 0, 0.5, 0.05), slider("Rounds", 0, 10, 1)],
    presets: [["Check", 0.6, 0.1, 2], ["Copy only", 0.6, 0, 6], ["Minority", 0.2, 0.2, 5]],
    view(p, pull, rounds) {
      const path = m.debate(p, pull, 10);
      return chart({ Initial: pct(p), Expected: pct(path[rounds]), Rounds: rounds },
        "The mean across repeated teams can stay fixed while individual teams converge.",
        panel("Revision round", "Expected correct share", [0, 2, 4, 6, 8, 10], unit,
          [line(path.map((v, i) => [i, v]), "main", "With cue"), line([[0, p], [10, p]], "alt", "Copy only")],
          [dot(rounds, path[rounds])]));
    }
  },
  5: {
    title: "When criticism hurts", model: "One revision",
    controls: [slider("Initial accuracy", 0, 1, 0.05), slider("Repair rate", 0, 1, 0.05), slider("Damage rate", 0, 1, 0.05)],
    presets: [["Review", 0.8, 0.4, 0.15], ["Break-even", 0.8, 0.4, 0.1], ["Weak start", 0.4, 0.4, 0.15]],
    view(p, repair, damage) {
      const r = m.revision(p, repair, damage);
      return chart({ Gained: pct(r.gained), Lost: pct(r.lost), Final: pct(r.final) },
        "Net change " + fmt(100 * (r.final - p), 1) + " percentage points. Points below the diagonal lose accuracy.",
        panel("Initial accuracy", "Final accuracy", unit, unit, [
          line([[0, repair], [1, 1 - damage]], "main", "Revised"),
          line([[0, 0], [1, 1]], "alt", "Break-even")], [dot(p, r.final)]));
    }
  },
  6: {
    title: "Challenge the vote", model: "Two against one",
    controls: [slider("Voter accuracy", 0.5, 0.95, 0.05), slider("Specificity", 0.5, 1, 0.05), slider("Sensitivity", 0.5, 1, 0.05)],
    presets: [["Fallible", 0.75, 0.9, 0.8], ["Exact", 0.75, 1, 1], ["Coin", 0.75, 0.5, 0.5]],
    view(p, s, t) {
      const r = m.proofVote(p, s, t);
      return chart({ "Before check": pct(1 - p), "After pass": pct(r.yes), "After fail": pct(r.no) },
        "The minority submission passes on " + pct(r.pass) + " of cases with this split.",
        panel("Specificity", "Minority probability", [0.5, 0.6, 0.7, 0.8, 0.9, 1], unit,
          [line(sample(0.5, 1, x => m.proofVote(p, x, t).yes), "main", "Pass"),
           line(sample(0.5, 1, x => m.proofVote(p, x, t).no), "alt", "Fail")],
          [dot(s, r.yes), dot(s, r.no, "alt")]));
    }
  },
  7: {
    title: "Audit the reviewer", model: "Automatic rejection",
    controls: [slider("Error rate", 0.01, 0.99, 0.01), slider("Sensitivity", 0.5, 1, 0.05), slider("Specificity", 0.5, 1, 0.05)],
    presets: [["Audit", 0.1, 0.9, 0.95], ["Rare errors", 0.01, 0.9, 0.95], ["Exact", 0.1, 1, 1]],
    view(e, t, s) {
      const r = m.judge(e, t, s);
      return chart({ Precision: pct(r.precision), "Missed / 1,000": fmt(1000 * r.missed, 1), "Overturned / 1,000": fmt(1000 * r.falseAlarm, 1) },
        "Counts are expectations per thousand submissions. Every flag overturns the submission.",
        panel("Fraction defective", "Precision of flags", [0.01, 0.25, 0.5, 0.75, 0.99], unit,
          [line(sample(0.01, 0.99, x => m.judge(x, t, s).precision), "main", "Reviewer"),
           line([[0.01, 0.01], [0.99, 0.99]], "alt", "Random flags")], [dot(e, r.precision)]));
    }
  },
  8: {
    title: "Defending a claim", model: "Grounded semantics",
    controls: ["A → B", "B → C", "C → D", "D → E", "E → D"].map(edge => check("Attack " + edge)),
    presets: [["Separate", 1, 1, 0, 1, 1], ["Connected", 1, 1, 1, 1, 1], ["No attacks", 0, 0, 0, 0, 0]],
    view(...flags) {
      const r = m.grounded(...flags), initial = m.grounded(1, 1, 0, 1, 1);
      const list = state => Object.keys(r.states).filter(a => r.states[a] === state).join(", ") || "None";
      const changed = Object.keys(r.states).filter(a => r.states[a] !== initial.states[a]);
      return chart({ Grounded: list("in"), Rejected: list("out"), Open: list("open") },
        "Changed since Separate: " + (changed.join(", ") || "none") + ".",
        { type: "attacks", edges: r.edges, states: r.states });
    }
  },
  9: {
    title: "Weigh three arguments", model: "DF-QuAD",
    controls: ["Root base", "Support A", "Support B", "Attack C"].map(name => slider(name, 0, 1, 0.1)),
    presets: [["Forecast", 0.5, 0.6, 0.5, 0.4], ["Balance", 0.5, 0.6, 0.5, 0.8], ["Saturated", 0.5, 1, 1, 0]],
    view(base, a, b, c) {
      const r = m.strength(base, a, b, c);
      return chart({ "Root strength": fmt(r.root, 3), "Quadratic energy": fmt(r.quadratic, 3) },
        "Full score minus score without each child: " + r.contributions.map((v, i) => "ABC"[i] + " " + fmt(v, 3)).join(", ") + ".",
        panel("Attack C", "Root strength", unit, unit,
          [line(sample(0, 1, x => m.strength(base, a, b, x).root, 100), "main", "DF-QuAD"),
           line([[0, base], [1, base]], "alt", "Base")], [dot(c, r.root)]));
    }
  },
  10: {
    title: "Three reports", model: "Independent sources",
    controls: ["A", "B", "C"].map(a => slider("Accuracy " + a, 0.5, 0.95, 0.05))
      .concat(["A", "B", "C"].map(a => check(a + " reports yes"))),
    presets: [["Dissent", 0.6, 0.6, 0.9, 1, 1, 0], ["Equal", 0.7, 0.7, 0.7, 1, 1, 0], ["Agreement", 0.8, 0.7, 0.9, 1, 1, 1]],
    view(a, b, c, ...votes) {
      const yes = votes.reduce((s, n) => s + n), prob = x => m.posterior(0.5, [a, b, x], votes);
      return chart({ "Yes votes": yes + " of 3", "Posterior yes": pct(prob(c)), Majority: yes >= 2 ? "Yes" : "No" },
        "With equal losses, choose yes above the dashed line and no below it.",
        panel("Accuracy of C", "Probability of yes", [0.5, 0.6, 0.7, 0.8, 0.95], unit,
          [line(sample(0.5, 0.95, prob, 45), "main", "Posterior"),
           line([[0.5, 0.5], [0.95, 0.5]], "alt", "Tie")], [dot(c, prob(c))]));
    }
  },
  11: {
    title: "Two positive reports", model: "Hidden observations",
    controls: [slider("Sensor accuracy", 0.5, 0.95, 0.05), slider("Relay fidelity", 0.5, 1, 0.05),
      choice("Origins", "Separate", "Shared")],
    presets: [["Shared", 0.8, 0.9, 1], ["Copies", 0.8, 1, 1], ["Independent", 0.8, 0.9, 0]],
    view(r, f, shared) {
      const v = m.relays(r, f, shared);
      return chart({ Exact: pct(v.exact), Independent: pct(v.naive), "Keep one": pct(v.once) },
        shared ? "Both relays read one sensor." : "Each relay has its own independent sensor.",
        panel("Relay fidelity", "Posterior probability", [0.5, 0.6, 0.7, 0.8, 0.9, 1], [0.5, 0.6, 0.7, 0.8, 0.9, 1],
          ["exact", "naive", "once"].map((key, i) => line(sample(0.5, 1, x => m.relays(r, x, shared)[key]),
            ["main", "alt", "guide"][i], ["Exact", "Independent", "Keep one"][i])), [dot(f, v.exact)]));
    }
  },
  12: {
    title: "Which record survives?", model: "Replacement and relay",
    controls: [slider("First accuracy", 0.5, 0.95, 0.05), slider("Correction", 0.5, 1, 0.05), check("Deliver stale copy")],
    presets: [["Replay", 0.8, 0.9, 1], ["No copy", 0.8, 0.9, 0], ["Withdrawal", 0.8, 0.5, 1]],
    view(old, correction, stale) {
      const r = m.timeline(old, correction, stale);
      const steps = values => values.flatMap((v, i) => i ? [[i, values[i - 1]], [i, v]] : [[0, v]]);
      return chart({ Revised: pct(r.exact[3]), Latest: pct(r.recent[3]), "Excess Brier": fmt(r.excess, 3) },
        "0 prior, 1 original, 2 correction, 3 " + (stale ? "stale relay." : "no further report."),
        panel("Event", "Probability of closure", [0, 1, 2, 3], unit,
          [line(steps(r.exact), "main", "Active record"), line(steps(r.recent), "alt", "Latest")],
          [dot(3, r.exact[3]), dot(3, r.recent[3], "alt", "open")]));
    }
  },
  13: {
    title: "Pass the correction", model: "Independent handoffs",
    controls: [slider("Agents", 2, 9, 1), slider("Share chance", 0, 1, 0.05),
      slider("Tries per link", 1, 5, 1), choice("Channel", "Open", "Chain")],
    presets: [["Relay", 4, 0.8, 1, 1], ["Direct", 4, 0.8, 1, 0], ["Repeat", 4, 0.8, 2, 1]],
    view(n, p, k, chain) {
      const prob = (x, type) => m.delivery(x, p, k, type);
      return chart({ Arrival: pct(prob(n, chain)), Handoffs: chain ? n - 1 : 1, "Tries per link": k },
        "Each link gets its own allowance. Other messages can use the open channel too.",
        panel("Agents including decider", "Pivotal fact delivered", [2, 3, 4, 5, 6, 7, 8, 9], unit,
          [line(grid(8, i => [i + 2, prob(i + 2, 1)]), "main", "Chain"),
           line([[2, prob(2, 0)], [9, prob(9, 0)]], "alt", "Open")], [dot(n, prob(n, chain), "ink")]));
    }
  },
  14: {
    title: "Buy the test?", model: "One point for success",
    controls: [slider("Prior", 0, 1, 0.05), slider("Test accuracy", 0.5, 1, 0.05), slider("Price", 0, 0.5, 0.025)],
    presets: [["Inspect", 0.7, 0.85, 0.05], ["Too sure", 0.9, 0.8, 0.05], ["Free", 0.5, 1, 0]],
    view(p, r, cost) {
      const v = m.information(p, r, cost);
      const region = r - cost > 0.5 + 1e-9 ? "Buy for priors strictly between " + fmt(1 - r + cost, 3) +
        " and " + fmt(r - cost, 3) + "." : "No prior gives a strict gain.";
      return chart({ Perfect: fmt(v.perfect, 3), Sample: fmt(v.sample, 3), Net: fmt(v.net, 3) }, region,
        panel("Prior probability", "Value before cost", unit, [0, 0.1, 0.2, 0.3, 0.4, 0.5],
          [line(sample(0, 1, x => m.information(x, r, cost).sample, 40), "main", "Value"),
           line([[0, cost], [1, cost]], "alt", "Price")], [dot(p, v.sample)]));
    }
  },
  15: {
    title: "Price a second opinion", model: "Stationary M/M/1 approximation",
    controls: [slider("Fraction reviewed", 0, 1, 0.05), slider("Arrivals per second", 0.05, 0.45, 0.05),
      slider("Deadline", 1, 20, 1, "s")],
    presets: [["Busy", 0.5, 0.4, 3], ["Slack", 0.5, 0.1, 15], ["Near capacity", 1, 0.45, 3]],
    view(q, arrival, deadline) {
      const run = x => m.timely(x, arrival, deadline), r = run(q);
      return chart({ Utilisation: pct(r.utilisation), "On time": pct(r.onTime), "Correct in time": fmt(r.correct, 1) },
        "Per 100 arrivals, " + fmt(run(0).correct, 1) + " would be correct in time without review.",
        panel("Fraction reviewed", "Answers per 100 arrivals", unit, [0, 20, 40, 60, 80, 100],
          [line(sample(0, 1, x => run(x).correct), "main", "Correct in time"),
           line([[0, 70], [1, 80]], "alt", "No deadline")], [dot(q, r.correct)]));
    }
  },
  16: {
    title: "Coordinate a lift", model: "Independent reinforcement",
    controls: [slider("Initial A", 0.1, 0.9, 0.05), slider("Initial B", 0.1, 0.9, 0.05), slider("Penalty", 0, 4, 0.25)],
    presets: [["Lift", 0.7, 0.6, 1], ["Wait", 0.7, 0.6, 3], ["Indifferent", 0.6, 0.6, 1]],
    view(a, b, penalty) {
      const history = m.coordinate(a, b, penalty), [x, y] = history.at(-1);
      const threshold = (2 + penalty) / (4 + penalty);
      return chart({ "A lifts": pct(x), "B lifts": pct(y), Threshold: pct(threshold) },
        "After 60 updates: " + (Math.min(x, y) > 0.99 ? "near joint lift." :
          Math.max(x, y) < 0.01 ? "near joint wait." : "neither pure equilibrium reached."),
        panel("Update", "Probability of lifting", [0, 15, 30, 45, 60], unit,
          [line(history.map(([p], i) => [i, p]), "main", "A"),
           line(history.map(([, p], i) => [i, p]), "alt", "B"),
           line([[0, threshold], [60, threshold]], "guide", "Indifference")]));
    }
  },
  17: {
    title: "Who still disagrees?", model: "Bounded confidence",
    controls: [slider("Radius", 0, 0.7, 0.02), choice("Population", "Original", "Reflected"), slider("Rounds", 1, 12, 1)],
    presets: [["Two camps", 0.1, 0, 4], ["Reflected", 0.1, 1, 4], ["All listen", 0.7, 1, 4]],
    view(radius, mirror, rounds) {
      const r = m.opinions(radius, mirror, rounds);
      const paths = grid(5, i => line(r.history.map((row, t) => [t, row[i]]), i < 3 ? "main" : "alt"));
      return chart({ Clusters: r.clusters, "Yes votes": r.yes + " of 5", Majority: r.yes >= 3 ? "Yes" : "No" },
        "Each path is one opinion. Coincident paths count as one cluster at the selected round.",
        panel("Round", "Support for the proposal", grid(rounds + 1, i => i).filter(i => rounds <= 6 || !(i % 2) || i === rounds),
          unit, [...paths, line([[0, 0.5], [rounds, 0.5]], "guide", "Vote threshold")]));
    }
  },
  18: {
    title: "A paired comparison", model: "Ten question families",
    controls: [slider("Budget", 1, 10, 1, "k tokens"), slider("Family spread", 0, 10, 1, "points")],
    presets: [["Small budget", 3, 10], ["Larger", 9, 10], ["Crossing", 5, 5]],
    view(budget, spread) {
      const r = m.comparison(budget, spread);
      return chart({ Vote: r.vote + "%", Team: r.team + "%", "Team − vote": fmt(r.delta, 1) + " pp" },
        "Paired 95% bootstrap interval: " + fmt(r.low, 1) + " to " + fmt(r.high, 1) + " percentage points.",
        panel("Budget (thousand tokens)", "Correct answers (%)", [1, 3, 5, 7, 10], [50, 60, 70, 80, 90, 100],
          [line(grid(10, i => [i + 1, m.comparison(i + 1, spread).vote]), "alt", "Vote"),
           line(grid(10, i => [i + 1, m.comparison(i + 1, spread).team]), "main", "Team")],
          [dot(budget, r.vote, "alt", "open"), dot(budget, r.team)]));
    }
  },
};
