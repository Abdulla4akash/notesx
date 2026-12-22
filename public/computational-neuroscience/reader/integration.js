import { simulate, horizon, duration, threshold } from "./conductance.js";

const lab = document.querySelector("[data-cn-integration]");
if (lab) initialise(lab);

function initialise(el) {
  const controls = [
    ["e", "Excitatory conductance", 10, 5, "nS"],
    ["i", "Inhibitory conductance", 20, 10, "nS"],
    ["delay", "Inhibitory delay", 40, 0, "ms"]
  ];
  const presets = [
    ["Excitation alone", 5, 0, 0],
    ["Together", 5, 10, 0],
    ["Inhibition 30 ms late", 5, 10, 30]
  ];
  el.classList.add("cn-experiment");
  el.innerHTML = `
    <div class="cn-lab-title"><strong>Input integration</strong><span>Single-compartment model</span></div>
    <div class="cn-presets" role="group" aria-label="Compare input timings">
      ${presets.map(([label]) => `<button type="button">${label}</button>`).join("")}
    </div>
    <div class="cn-controls">
      ${controls.map(([key, name, max, value, unit]) => `
        <label for="cn-${key}">${name}</label>
        <input type="range" min="0" max="${max}" step="1" value="${value}" id="cn-${key}">
        <output for="cn-${key}">${value} ${unit}</output>`).join("")}
    </div>
    <svg class="cn-plot" role="img" aria-label="Passive membrane voltage over 80 milliseconds" aria-describedby="cn-result"></svg>
    <div class="cn-key">
      <span>Selected inputs</span><span>Excitation alone</span><span>Threshold</span>
    </div>
    <div class="cn-result" id="cn-result" role="status" aria-atomic="true"></div>`;

  const sliders = [...el.querySelectorAll("input")];
  const outputs = [...el.querySelectorAll("output")];
  const buttons = [...el.querySelectorAll("button")];
  const plot = el.querySelector("svg");
  const result = el.querySelector(".cn-result");

  function render() {
    const values = sliders.map(input => input.valueAsNumber);
    const [e, i, delay] = values;
    const model = simulate(e, i, delay);
    const baseline = simulate(e, 0, 0);
    sliders.forEach((input, k) => {
      const value = values[k] + " " + controls[k][4];
      input.setAttribute("aria-valuetext", value);
      outputs[k].value = value;
    });
    buttons.forEach((button, k) => {
      const selected = values.every((value, n) => value === presets[k][n + 1]);
      button.setAttribute("aria-pressed", String(selected));
    });

    const width = Math.max(236, Math.round(plot.getBoundingClientRect().width));
    const height = width < 400 ? 252 : 274;
    const x = t => 40 + (width - 57) * t / horizon;
    const y = mv => 67 + (height - 111) * (-30 - mv) / 40;
    const line = response => {
      const points = [];
      for (let k = 0; k <= 4 * horizon; ++k) {
        const t = k / 4;
        points.push(x(t).toFixed(2) + "," + y(response.at(t)).toFixed(2));
      }
      return points.join(" ");
    };
    const marker = model.crossing;
    plot.setAttribute("viewBox", `0 0 ${width} ${height}`);
    plot.innerHTML = `
      <g class="cn-axis" text-anchor="end">
        <text x="30" y="16">E</text><text x="30" y="35">I</text>
        <text x="30" y="54">mV</text>
        ${[0,1].map(k => `<line x1="${x(0)}" x2="${x(horizon)}" y1="${12+19*k}" y2="${12+19*k}" class="cn-grid"/>`).join("")}
        ${e ? `<rect class="cn-e" x="${x(0)}" y="8" width="${x(duration)-x(0)}" height="8" rx="2"/>` : ""}
        ${i ? `<rect class="cn-i" x="${x(delay)}" y="27" width="${x(duration)-x(0)}" height="8" rx="2"/>` : ""}
        ${[-30, -40, -50, -60, -70].map(mv => `
          <text x="31" y="${y(mv)+4}">−${-mv}</text>
          <line x1="${x(0)}" y1="${y(mv)}" x2="${x(horizon)}" y2="${y(mv)}" class="${mv === threshold ? 'cn-threshold' : 'cn-grid'}"/>`).join("")}
      </g>
      <g text-anchor="middle" class="cn-axis">
        ${[0, 20, 40, 60, 80].map(t => `
          <line x1="${x(t)}" y1="50" x2="${x(t)}" y2="${y(-70)}" class="cn-grid"/>
          <text x="${x(t)}" y="${height - 24}">${t}</text>`).join("")}
        <text x="${x(40)}" y="${height - 4}">Time (ms)</text>
      </g>
      <polyline class="cn-alone" points="${line(baseline)}"/>
      <polyline class="cn-trace" points="${line(model)}"/>
      ${marker !== null ? `<circle cx="${x(marker)}" cy="${y(threshold)}" r="4.5" class="cn-cross"/>` : ""}`;
    const peak = model.peak.toFixed(1).replace("-", "−");
    const time = marker === null ? "Below threshold" : "First crossing at " + marker.toFixed(2) + " ms";
    let cause;
    if (e === 0) cause = "At rest the inhibitory current is zero, even when its channels are open.";
    else if (i === 0) cause = "With no inhibition the two traces coincide.";
    else if (marker !== null && delay >= marker) cause = "The first crossing occurs before inhibition can change the voltage.";
    else if (marker !== null) cause = "Excitation still reaches threshold despite inhibition.";
    else if (baseline.crossing !== null) cause = "The same excitation alone would reach threshold. Inhibition prevents the crossing.";
    else cause = "Even excitation alone stays below threshold.";
    result.innerHTML = `<strong>Peak ${peak} mV</strong><span>${time}</span><p>${cause}</p>`;
  }
  buttons.forEach((button, k) => button.addEventListener("click", () => {
    sliders.forEach((input, j) => { input.value = presets[k][j + 1]; });
    render();
  }));
  el.addEventListener("input", render);
  render();
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    if (entry.contentRect.width === lastWidth) return;
    lastWidth = entry.contentRect.width;
    render();
  }).observe(plot);
}
