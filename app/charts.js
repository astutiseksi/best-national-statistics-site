// Nusantara in Numbers — hand-drawn SVG charts.
// No chart library: each function takes plain data and returns an SVG string
// with axes, gridlines, labels and a <title> so the figure stays readable
// without colour alone. All charts scale with their container (viewBox).

const INK = '#33404f';
const GRID = '#dde3ea';
const RED = '#b5341f';
const TEAL = '#0e7a6d';
const GOLD = '#c07f13';
const BLUE = '#2563a8';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(value) {
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const unit = value / pow;
  const step = unit <= 1 ? 1 : unit <= 2 ? 2 : unit <= 2.5 ? 2.5 : unit <= 5 ? 5 : 10;
  return step * pow;
}

// A line chart for a yearly series: {year, value} points.
export function lineChart(series, options = {}) {
  const w = 640, h = 300, padL = 52, padR = 14, padT = 16, padB = 34;
  const colour = options.colour || RED;
  const values = series.map((p) => p.value);
  let min = Math.min(...values, 0);
  let max = niceMax(Math.max(...values));
  if (options.min !== undefined) min = options.min;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (i / (series.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let grid = '';
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="${GRID}"/>` +
      `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="${INK}">${v.toFixed(options.decimals ?? 0)}</text>`;
  }
  if (min < 0) grid += `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" stroke="${INK}" stroke-width="1"/>`;
  const step = Math.ceil(series.length / 6);
  let labels = '';
  series.forEach((p, i) => {
    if (i % step === 0 || i === series.length - 1) {
      labels += `<text x="${x(i)}" y="${h - 12}" text-anchor="middle" font-size="11" fill="${INK}">${p.year}</text>`;
    }
  });
  const path = series.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const dots = series.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.value)}" r="3.2" fill="${colour}"><title>${p.year}: ${p.value}${options.suffix || ''}</title></circle>`).join('');
  const last = series[series.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(options.title || 'Line chart')}" class="chart">` +
    grid + labels +
    `<path d="${path}" fill="none" stroke="${colour}" stroke-width="2.4" stroke-linejoin="round"/>` + dots +
    `<text x="${x(series.length - 1)}" y="${y(last.value) - 10}" text-anchor="end" font-size="12" font-weight="700" fill="${colour}">${last.value}${options.suffix || ''}</text></svg>`;
}

// Horizontal bars for shares or amounts, sorted as given.
export function barChart(rows, options = {}) {
  const rowH = 27, w = 640, padL = options.labelWidth || 215, padR = 56;
  const h = rows.length * rowH + 12;
  const max = niceMax(Math.max(...rows.map((r) => r.value)));
  const iw = w - padL - padR;
  const colour = options.colour || TEAL;
  let body = '';
  rows.forEach((r, i) => {
    const top = 6 + i * rowH;
    const bw = Math.max(2, (r.value / max) * iw);
    body += `<text x="${padL - 10}" y="${top + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.name)}</text>` +
      `<rect x="${padL}" y="${top + 3}" width="${bw.toFixed(1)}" height="15" rx="3" fill="${r.colour || colour}"><title>${esc(r.name)}: ${r.value}${options.suffix || ''}</title></rect>` +
      `<text x="${padL + bw + 7}" y="${top + 15}" font-size="12" font-weight="600" fill="${INK}">${r.value}${options.suffix || ''}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(options.title || 'Bar chart')}" class="chart">${body}</svg>`;
}

// A donut for parts of a whole; rows are {name, share} in percent.
export function donutChart(rows, options = {}) {
  const size = 300, cx = size / 2, cy = size / 2, r = 118, inner = 68;
  const palette = ['#b5341f', '#0e7a6d', '#2563a8', '#c07f13', '#6b4fa1', '#4d7c0f', '#a03d63', '#0f766e', '#7c5a1e', '#5b6b7c'];
  let angle = -Math.PI / 2;
  let paths = '';
  rows.forEach((row, i) => {
    const sweep = (row.share / 100) * Math.PI * 2;
    const a0 = angle, a1 = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (radius, a) => `${(cx + radius * Math.cos(a)).toFixed(1)},${(cy + radius * Math.sin(a)).toFixed(1)}`;
    paths += `<path d="M${p(r, a0)} A${r},${r} 0 ${large} 1 ${p(r, a1)} L${p(inner, a1)} A${inner},${inner} 0 ${large} 0 ${p(inner, a0)} Z" fill="${palette[i % palette.length]}"><title>${esc(row.name)}: ${row.share}%</title></path>`;
    angle = a1;
  });
  const legend = rows.map((row, i) =>
    `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span>${esc(row.name)} — <strong>${row.share}%</strong></li>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="${esc(options.title || 'Donut chart')}" class="chart donut">${paths}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="17" font-weight="700" fill="${INK}">${esc(options.centre || '')}</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="${INK}">${esc(options.centreSub || '')}</text></svg>` +
    `<ul class="legend">${legend}</ul></div>`;
}

// A population pyramid: male bars grow left, female bars grow right.
export function pyramidChart(labels, male, female) {
  const rowH = 19, w = 640, mid = w / 2, pad = 44;
  const h = labels.length * rowH + 26;
  const max = niceMax(Math.max(...male, ...female));
  const half = (w / 2) - pad - 34;
  let body = '';
  labels.forEach((label, i) => {
    const top = 4 + i * rowH;
    const mw = (male[i] / max) * half, fw = (female[i] / max) * half;
    body += `<rect x="${(mid - 30 - mw).toFixed(1)}" y="${top}" width="${mw.toFixed(1)}" height="13" fill="${BLUE}"><title>Men aged ${label}: ${male[i]} million</title></rect>` +
      `<rect x="${mid + 30}" y="${top}" width="${fw.toFixed(1)}" height="13" fill="${RED}"><title>Women aged ${label}: ${female[i]} million</title></rect>` +
      `<text x="${mid}" y="${top + 11}" text-anchor="middle" font-size="10.5" fill="${INK}">${label}</text>`;
  });
  const axis = `<text x="${mid - 34}" y="${h - 4}" text-anchor="end" font-size="11" font-weight="700" fill="${BLUE}">Men</text>` +
    `<text x="${mid + 34}" y="${h - 4}" font-size="11" font-weight="700" fill="${RED}">Women</text>` +
    `<text x="${w - 6}" y="${h - 4}" text-anchor="end" font-size="11" fill="${INK}">millions per age group</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Population pyramid by age and sex" class="chart">${body}${axis}</svg>`;
}

// Grouped pairs of bars (exports vs imports per partner).
export function pairedBars(rows) {
  const rowH = 34, w = 640, padL = 108, padR = 52;
  const h = rows.length * rowH + 30;
  const max = niceMax(Math.max(...rows.flatMap((r) => [r.exports, r.imports])));
  const iw = w - padL - padR;
  let body = '';
  rows.forEach((r, i) => {
    const top = 4 + i * rowH;
    const ew = Math.max(2, (r.exports / max) * iw), iw2 = Math.max(2, (r.imports / max) * iw);
    body += `<text x="${padL - 10}" y="${top + 19}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.country)}</text>` +
      `<rect x="${padL}" y="${top}" width="${ew.toFixed(1)}" height="11" rx="2" fill="${TEAL}"><title>Exports to ${esc(r.country)}: US$ ${r.exports} bn</title></rect>` +
      `<rect x="${padL}" y="${top + 14}" width="${iw2.toFixed(1)}" height="11" rx="2" fill="${GOLD}"><title>Imports from ${esc(r.country)}: US$ ${r.imports} bn</title></rect>` +
      `<text x="${padL + ew + 6}" y="${top + 10}" font-size="11" fill="${INK}">${r.exports}</text>` +
      `<text x="${padL + iw2 + 6}" y="${top + 24}" font-size="11" fill="${INK}">${r.imports}</text>`;
  });
  body += `<text x="${padL}" y="${h - 4}" font-size="11" fill="${INK}"><tspan fill="${TEAL}" font-weight="700">■</tspan> exports   <tspan fill="${GOLD}" font-weight="700">■</tspan> imports — US$ billion, 2024</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Exports and imports by trading partner" class="chart">${body}</svg>`;
}
