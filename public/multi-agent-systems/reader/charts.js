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

function attacks(p, width) {
  const right = width - 36, mid = width / 2;
  const positions = { A: [36, 51], B: [mid, 51], C: [right, 51], D: [right, 167], E: [mid, 167] };
  let svg = title("Attack graph");
  for (const [a, b] of p.edges) {
    const [x, y] = positions[a], [u, v] = positions[b];
    const angle = Math.atan2(v - y, u - x) * 180 / Math.PI;
    const offset = p.edges.some(([i, j]) => i === b && j === a) ? 6 : 0;
    const length = Math.hypot(v - y, u - x) - 21;
    svg += `<g transform="translate(${x} ${y}) rotate(${angle}) translate(0 ${offset})">` +
      rule(21, 0, length, 0, colours.ink, 1.7) +
      `<path d="M${length} 0 l-8 -4 v8z" fill="${colours.ink}"/></g>`;
  }
  for (const [a, [x, y]] of Object.entries(positions)) {
    const state = p.states[a], paint = colours[state === "in" ? "main" : state === "out" ? "alt" : "guide"];
    svg += `<circle cx="${x}" cy="${y}" r="19" fill="var(--surface)" stroke="${paint}" stroke-width="2"/>`;
    svg += label(x, y + 5, a, "middle", 15, 650, paint);
    svg += label(x, y + 35, state, "middle", 12, 550, paint);
  }
  return { svg, height: 212 };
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
    const pane = p.type === "attacks" ? attacks(p, width) : graph(p, width, view.panels.length > 1);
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
