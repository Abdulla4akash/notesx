import { labs } from "./experiments.js";
import { renderChart } from "./charts.js";

const host = document.querySelector("[data-cn-labs]");
const lab = labs[Number(document.querySelector(".cn-course")?.dataset.chapter)];
if (host && lab) mount(host, lab);

function mount(root, lab) {
  const figure = root.closest("article")?.querySelector(".cn-figure");
  const picture = figure?.querySelector("picture");
  const caption = figure?.querySelector("figcaption");
  const originalCaption = caption?.textContent;
  const initial = lab.presets[0].slice(1);
  const values = initial.slice();
  // All template fields come from the checked-in experiment definitions.
  root.classList.add("cn-experiment", "cn-interactive");
  root.setAttribute("role", "group");
  root.setAttribute("aria-labelledby", "cn-experiment-name");
  root.innerHTML = `
    <div class="cn-lab-title"><strong id="cn-experiment-name">${lab.title}</strong><span>${lab.model}</span></div>
    <div class="cn-presets" role="group" aria-label="Example settings">
      ${lab.presets.map(([name]) => `<button type="button">${name}</button>`).join("")}
    </div>
    <div class="cn-variables"></div>
    <div class="cn-canvas"></div>
    <div class="cn-measurements" role="status" aria-atomic="true"></div>`;
  const inputs = root.querySelector(".cn-variables");
  const canvas = root.querySelector(".cn-canvas");
  const output = root.querySelector(".cn-measurements");
  const buttons = [...root.querySelectorAll(".cn-presets button")];
  const sync = lab.controls.map((control, index) => {
    const id = "cn-parameter-" + index;
    const row = document.createElement("div");
    inputs.append(row);
    if (control.type === "bits") {
      row.setAttribute("role", "group");
      row.setAttribute("aria-labelledby", id);
      row.innerHTML = `<span id="${id}">${control.label}</span>
        <div class="cn-bitset">${Array.from({ length: 8 }, (_, j) =>
          `<button type="button" aria-label="Flip sign of unit ${j + 1}">${j + 1}</button>`).join("")}</div>`;
      const bits = [...row.querySelectorAll("button")];
      bits.forEach((button, j) => button.addEventListener("click", () => {
        values[index] ^= 1 << j;
        update();
      }));
      return () => bits.forEach((button, j) =>
        button.setAttribute("aria-pressed", String(Boolean(values[index] & (1 << j)))));
    }
    if (control.type === "check") {
      row.innerHTML = `<label class="cn-reverse"><input type="checkbox">${control.label}</label>`;
      const checkbox = row.querySelector("input");
      checkbox.addEventListener("change", () => {
        values[index] = Number(checkbox.checked);
        update();
      });
      return () => { checkbox.checked = Boolean(values[index]); };
    }
    row.className = "cn-parameter";
    row.innerHTML = `<label for="${id}">${control.label}</label>
      <input id="${id}" type="range" min="${control.min}" max="${control.max}" step="${control.step}">
      <output for="${id}" aria-live="off"></output>`;
    const slider = row.querySelector("input");
    const display = row.querySelector("output");
    slider.addEventListener("input", () => {
      values[index] = slider.valueAsNumber;
      update();
    });
    return () => {
      slider.value = values[index];
      const unit = Math.abs(values[index]) === 1 ? control.unit.replace(/^units/, "unit") : control.unit;
      const space = unit && unit !== "°" ? " " : "";
      const value = String(values[index]).replace("-", "−") + space + unit;
      display.value = value;
      slider.setAttribute("aria-valuetext", value);
    };
  });
  buttons.forEach((button, j) => button.addEventListener("click", () => {
    lab.presets[j].slice(1).forEach((v, k) => { values[k] = v; });
    update();
  }));

  let view, width;
  function draw() {
    width = canvas.clientWidth || 640;
    canvas.innerHTML = renderChart(lab, view, width);
  }
  function update() {
    view = lab.view(...values);
    sync.forEach(fn => fn());
    buttons.forEach((button, j) => button.setAttribute("aria-pressed",
      String(values.every((v, k) => v === lab.presets[j][k + 1]))));
    draw();
    output.innerHTML = `<dl>${Object.entries(view.stats).map(([label, value]) =>
      `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}</dl><p>${view.note}</p>`;
    if (caption) {
      caption.textContent = values.every((v, k) => v === initial[k]) ? originalCaption
        : originalCaption.replace("Figure 1.", "Figure 1. Initial settings.");
    }
  }
  // Replace the portable figure only after its interactive version has rendered.
  update();
  if (picture) {
    picture.replaceWith(root);
    figure.classList.add("cn-live");
    draw();
  }
  const observer = new ResizeObserver(() => {
    if (canvas.clientWidth && canvas.clientWidth !== width) draw();
  });
  observer.observe(canvas);
}
