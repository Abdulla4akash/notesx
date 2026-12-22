// The same SVG renderer runs at authoring time in Node and after input in NotesX.
// No embedded scripts, external assets, chart library or font downloads.
const escape = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const fixed = x => +x.toFixed(2);
const numeric = x => String(x).replace("-", "−");
const colours = { main: "var(--cn-a)", alt: "var(--cn-b)", guide: "var(--cn-dim)", ink: "var(--cn-ink)" };
const dashes = { main: "", alt: ' stroke-dasharray="7 4"', guide: ' stroke-dasharray="1.5 5"', ink: "" };
const label = (x, y, value, anchor = "middle", size = 12, weight = 450, colour = "var(--cn-dim)") =>
  `<text x="${fixed(x)}" y="${fixed(y)}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${colour}">${escape(value)}</text>`;
const rule = (x1, y1, x2, y2, colour = "var(--cn-rule)", width = 1, extra = "") =>
  `<path d="M${fixed(x1)} ${fixed(y1)} L${fixed(x2)} ${fixed(y2)}" stroke="${colour}" stroke-width="${width}"${extra}/>`;
const rect = (x, y, w, h, fill, opacity = 1, radius = 0) =>
  `<rect x="${fixed(x)}" y="${fixed(y)}" width="${fixed(w)}" height="${fixed(h)}" rx="${radius}" fill="${fill}" fill-opacity="${opacity}"/>`;
const title = text => label(3, 16, text, "start", 13, 600, colours.ink);

function legend(lines, width, y) {
  const entries = lines.filter(row => row.label);
  const rows = [];
  let row;
  for (const entry of entries) {
    const need = 36 + 6.7 * entry.label.length;
    if (!row || row.width + need > width) {
      row = { items: [], width: 0 };
      rows.push(row);
    }
    row.items.push({ ...entry, start: row.width });
    row.width += need;
  }
  let svg = "";
  for (const row of rows) {
    for (const { label: text, start, style } of row.items) {
      const x = (width - row.width) / 2 + start + 4;
      svg += rule(x, y, x + 19, y, colours[style], 2.6, dashes[style]);
      svg += label(x + 25, y + 4, text, "start");
    }
    y += 21;
  }
  return { svg, height: rows.length * 21 };
}

function graph(p, width, small) {
  const font = width < 420 ? 11 : 12;
  const left = 13 + font * 0.59 * Math.max(3, ...p.y.map(v => numeric(v).length));
  const right = width - 19, top = 34, bottom = top + (small ? 110 : width < 410 ? 156 : 192);
  const x = v => left + (right - left) * (v - p.x[0]) / (p.x.at(-1) - p.x[0]);
  const y = v => bottom - (bottom - top) * (v - p.y[0]) / (p.y.at(-1) - p.y[0]);
  let svg = title(p.yLabel);
  for (const tick of p.y) {
    svg += rule(left, y(tick), right, y(tick), tick === 0 ? colours.guide : "var(--cn-rule)");
    svg += label(left - 8, y(tick) + 4, numeric(tick), "end", font);
  }
  for (const tick of p.x) {
    svg += rule(x(tick), top, x(tick), bottom, "var(--cn-rule)", 0.8, ' stroke-dasharray="2 4"');
    svg += label(x(tick), bottom + 22, numeric(tick), "middle", font);
  }
  svg += label((left + right) / 2, bottom + 42, p.xLabel, "middle", 12, 550);
  for (const series of p.lines) {
    const d = series.points.map(([a, b], i) => `${i ? "L" : "M"}${fixed(x(a))} ${fixed(y(b))}`).join(" ");
    svg += `<path d="${d}" stroke="${colours[series.style]}" stroke-width="${series.style === "main" ? 2.8 : 2.3}" fill="none" stroke-linejoin="round" stroke-linecap="round"${dashes[series.style]}/>`;
  }
  for (const { x: a, y: b, style, shape } of p.marks) {
    const open = shape === "open";
    svg += `<circle cx="${fixed(x(a))}" cy="${fixed(y(b))}" r="4.7" stroke="${open ? colours[style] : "var(--surface)"}" stroke-width="${open ? 2.3 : 1.4}" fill="${open ? "var(--surface)" : colours[style]}"/>`;
  }
  const key = legend(p.lines, width, bottom + 64);
  return { svg: svg + key.svg, height: bottom + (key.height ? 58 + key.height : 51) };
}

function raster({ rows, cut }, width) {
  const top = 34, step = 14, left = 33, right = width - 15, bottom = top + 16 * step + 10;
  const x = t => left + (right - left) * t / 100;
  let svg = title("Trial");
  svg += label(right, 16, "Read by " + cut + " ms", "end", 12, 600, colours.main);
  svg += rect(left, top, x(cut) - left, bottom - top, colours.main, 0.075);
  for (let j = 0; j < rows.length; j++) {
    const y = top + (j + 0.5) * step + (j >= 8 ? 10 : 0);
    svg += label(left - 8, y + 4, (j < 8 ? "A" : "B") + (j % 8 + 1), "end", 11);
    svg += rule(left, y, right, y, "var(--cn-rule)", 0.7);
    for (const t of rows[j]) {
      svg += rule(x(t), y - 5, x(t), y + 5, t <= cut ? colours.main : colours.guide, t <= cut ? 3.1 : 2);
    }
  }
  svg += rule(x(cut), top - 4, x(cut), bottom + 3, colours.alt, 1.9, dashes.alt);
  for (const t of [0, 25, 50, 75, 100]) svg += label(x(t), bottom + 16, t);
  svg += label((left + right) / 2, bottom + 38, "Time from onset (ms)", "middle", 12, 550);
  return { svg, height: bottom + 46 };
}

function bars({ values, labels }, width) {
  const gap = (width - 40) / 3, bar = Math.min(72, gap * 0.56);
  const max = Math.max(1, ...values);
  const y = v => 47 + (max - v) / (max + 1) * 166;
  let svg = title("Prediction error (reward units)");
  for (const v of [-1, 0, 1, 2].filter(n => n <= max)) {
    svg += label(23, y(v) + 4, numeric(v), "end");
    svg += rule(31, y(v), width - 5, y(v), v ? "var(--cn-rule)" : colours.guide);
  }
  values.forEach((value, j) => {
    const x = 32 + (j + 0.5) * gap;
    const c = value < 0 ? colours.alt : colours.main;
    svg += rect(x - bar / 2, Math.min(y(0), y(value)), bar, Math.abs(y(0) - y(value)), c, 0.88, 2);
    svg += label(x, y(value) + (value < 0 ? 16 : -8), numeric(value.toFixed(4)), "middle", width < 340 ? 11 : 12, 600, c);
    svg += label(x, 249, labels[j], "middle", 12, 550);
  });
  return { svg, height: 261 };
}

function memoryGrid({ rows }, width) {
  const left = width < 400 ? 52 : 65, step = (width - left - 2) / 8;
  const names = ["A", "B", "Cue", "Result"];
  let svg = label(3, 19, "Unit", "start", 12, 550);
  for (let j = 0; j < 8; j++) svg += label(left + (j + 0.5) * step, 19, j + 1);
  rows.forEach((row, i) => {
    const y = 42 + 35 * i + (i >= 2 ? 11 : 0);
    svg += label(3, y + 5, names[i], "start", 12, i > 1 ? 650 : 500, colours.ink);
    row.forEach((sign, j) => {
      const x = left + j * step, colour = sign > 0 ? colours.main : colours.alt;
      svg += rect(x + 1, y - 14, step - 3, 28, colour, 0.12, 3);
      svg += label(x + step / 2 - 0.5, y + 6, sign > 0 ? "+" : "−", "middle", 18, 600, colour);
      if (i === 3 && sign !== rows[2][j]) svg += rule(x + 2, y + 14, x + step - 3, y + 14, colour, 2.5);
    });
  });
  svg += rule(2, 100, width - 2, 100);
  svg += label(width / 2, 198, "Underlined signs changed during recall", "middle", 11);
  return { svg, height: 210 };
}

const standaloneStyle = `<style>
svg {--cn-a:#146b69;--cn-b:#a04421;--cn-ink:#19272d;--cn-dim:#4c5c63;--cn-rule:#d4dddc;--surface:#fff}
@media(prefers-color-scheme:dark){svg{--cn-a:#80dcd3;--cn-b:#ffb28c;--cn-ink:#f0f2f2;--cn-dim:#bec9cd;--cn-rule:#3c4c54;--surface:#161c20}}
</style>`;

export function renderChart(lab, view, width = 720, standalone = false) {
  width = Math.max(222, Math.round(width));
  const description = Object.entries(view.stats).map(([key, value]) => key + " " + value).join(". ") + ". " + view.note;
  let body = "", height = standalone ? 44 : 0;
  if (standalone) {
    body += label(4, 22, lab.title, "start", 18, 650, colours.ink);
    body += label(width - 4, 22, lab.model, "end", 14);
  }
  for (const p of view.panels) {
    const pane = p.type === "raster" ? raster(p, width) : p.type === "bars" ? bars(p, width)
      : p.type === "memory" ? memoryGrid(p, width) : graph(p, width, view.panels.length > 1);
    body += `<g transform="translate(0 ${height})">${pane.svg}</g>`;
    height += pane.height + 5;
  }
  if (standalone) {
    body += rule(4, height, width - 4, height);
    const results = Object.entries(view.stats);
    results.forEach(([key, value], j) => {
      const x = 5 + j * width / results.length;
      body += label(x, height + 22, key, "start", 13);
      body += label(x, height + 45, value, "start", 17, 650, colours.main);
    });
    height += 57;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" class="cn-chart" role="img" aria-label="${escape(lab.title)}" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" font-family="system-ui, sans-serif">
<title>${escape(lab.title)}</title>
<desc>${escape(description)}</desc>
${standalone ? standaloneStyle + rect(0, 0, width, height, "var(--surface)") : ""}
${body}
</svg>`;
}
