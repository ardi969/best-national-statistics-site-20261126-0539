// charts.js — small inline-SVG chart builders. No library, no network.
// All charts are drawn from the numbers passed in, with readable axes.

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function niceMax(v) {
  if (v <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return m * p;
}

function niceMin(v) {
  if (v >= 0) return 0;
  const p = Math.pow(10, Math.floor(Math.log10(Math.abs(v))));
  const n = Math.abs(v) / p;
  const m = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return -m * p;
}

// Vertical bar chart. points: [{label, value}], fmt formats a value.
export function barChart(points, fmt, opts = {}) {
  const W = opts.width || 640, H = opts.height || 300;
  const padL = 58, padR = 12, padT = 14, padB = 34;
  const vals = points.map((p) => p.value);
  const lo = niceMin(Math.min(...vals)), hi = niceMax(Math.max(...vals));
  const iw = W - padL - padR, ih = H - padT - padB;
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  const bw = Math.min(64, (iw / points.length) * 0.58);
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart" class="chart">`;
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    out += `<line x1="${padL}" y1="${y(v)}" x2="${W - padR}" y2="${y(v)}" class="grid"/>`;
    out += `<text x="${padL - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  out += `<line x1="${padL}" y1="${y(0)}" x2="${W - padR}" y2="${y(0)}" class="axisline"/>`;
  points.forEach((p, i) => {
    const cx = padL + (iw * (i + 0.5)) / points.length;
    const top = y(Math.max(p.value, 0)), bot = y(Math.min(p.value, 0));
    const neg = p.value < 0;
    out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bot - top).toFixed(1)}" rx="3" class="${neg ? "bar neg" : "bar"}"><title>${esc(p.label)}: ${esc(fmt(p.value))}</title></rect>`;
    out += `<text x="${cx.toFixed(1)}" y="${(top - 6).toFixed(1)}" class="vlabel" text-anchor="middle">${esc(fmt(p.value))}</text>`;
    out += `<text x="${cx.toFixed(1)}" y="${H - 12}" class="axis" text-anchor="middle">${esc(p.label)}</text>`;
  });
  return out + "</svg>";
}

// Line chart with dots. points: [{label, value}]
export function lineChart(points, fmt, opts = {}) {
  const W = opts.width || 640, H = opts.height || 300;
  const padL = 58, padR = 18, padT = 18, padB = 34;
  const vals = points.map((p) => p.value);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
  const pad = (hi - lo) * 0.12;
  lo = niceMin(lo - pad); hi = niceMax(hi + pad);
  const iw = W - padL - padR, ih = H - padT - padB;
  const x = (i) => padL + (iw * i) / (points.length - 1);
  const y = (v) => padT + ih - ((v - lo) / (hi - lo)) * ih;
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart" class="chart">`;
  for (let i = 0; i <= 4; i++) {
    const v = lo + ((hi - lo) * i) / 4;
    out += `<line x1="${padL}" y1="${y(v)}" x2="${W - padR}" y2="${y(v)}" class="grid"/>`;
    out += `<text x="${padL - 8}" y="${y(v) + 4}" class="axis" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  const d = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ");
  out += `<path d="${d}" class="line" fill="none"/>`;
  points.forEach((p, i) => {
    out += `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="5" class="dot"><title>${esc(p.label)}: ${esc(fmt(p.value))}</title></circle>`;
    out += `<text x="${x(i).toFixed(1)}" y="${(y(p.value) - 11).toFixed(1)}" class="vlabel" text-anchor="middle">${esc(fmt(p.value))}</text>`;
    out += `<text x="${x(i).toFixed(1)}" y="${H - 12}" class="axis" text-anchor="middle">${esc(p.label)}</text>`;
  });
  return out + "</svg>";
}

// Horizontal bars for ranked lists. items: [{label, value, fmt}]
export function hbarChart(items, fmt, opts = {}) {
  const W = opts.width || 640;
  const rowH = opts.rowHeight || 34;
  const padL = opts.labelWidth || 190, padR = 64, padT = 8;
  const H = padT + items.length * rowH + 8;
  const max = Math.max(...items.map((i) => i.value), 1);
  const colors = ["#0e7490", "#155e75", "#1d4ed8", "#0369a1", "#0f766e", "#b45309", "#6d28d9", "#be185d"];
  let out = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ranked bars" class="chart">`;
  items.forEach((it, i) => {
    const y = padT + i * rowH;
    const w = ((W - padL - padR) * it.value) / max;
    const c = colors[i % colors.length];
    out += `<text x="${padL - 10}" y="${y + 19}" class="axis" text-anchor="end">${esc(it.label)}</text>`;
    out += `<rect x="${padL}" y="${y + 6}" width="${Math.max(2, w).toFixed(1)}" height="18" rx="3" fill="${c}"><title>${esc(it.label)}: ${esc(fmt(it.value))}</title></rect>`;
    out += `<text x="${(padL + Math.max(2, w) + 8).toFixed(1)}" y="${y + 20}" class="vlabel">${esc(fmt(it.value))}</text>`;
  });
  return out + "</svg>";
}

// Donut chart for shares. items: [{label, value}]
export function donutChart(items, fmt) {
  const size = 240, cx = 120, cy = 120, r = 88, inner = 58;
  const colors = ["#0e7490", "#1d4ed8", "#0f766e", "#b45309", "#be185d", "#475569"];
  const total = items.reduce((a, b) => a + b.value, 0) || 1;
  let angle = -Math.PI / 2;
  let paths = "";
  items.forEach((it, i) => {
    const frac = it.value / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const x3 = cx + inner * Math.cos(a2), y3 = cy + inner * Math.sin(a2);
    const x4 = cx + inner * Math.cos(angle), y4 = cy + inner * Math.sin(angle);
    paths += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${inner},${inner} 0 ${large} 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${colors[i % colors.length]}"><title>${esc(it.label)}: ${esc(fmt(it.value))}</title></path>`;
    angle = a2;
  });
  let legend = "";
  items.forEach((it, i) => {
    legend += `<div class="legend-row"><span class="swatch" style="background:${colors[i % colors.length]}"></span><span>${esc(it.label)}</span><strong>${esc(fmt(it.value))}</strong></div>`;
  });
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Share chart" class="donut">${paths}<text x="${cx}" y="${cy - 2}" class="donut-big" text-anchor="middle">${esc(fmt(total))}</text><text x="${cx}" y="${cy + 18}" class="donut-small" text-anchor="middle">total</text></svg><div class="legend">${legend}</div></div>`;
}
