// Everyday Budget — SVG charts, drawn by hand, no library, no network.
// Trend line: average annual household spending 2021–2024 (BLS Table 2).
// Donut: the 50/30/20 split of a take-home pay, drawn from the live
// calculator values so the picture always matches the numbers.

import { TREND, fmtK } from './data.js';

export function trendChart() {
  const W = 640, H = 240, P = 34;
  const vs = TREND.map(t => t.v);
  const mn = Math.min(...vs), mx = Math.max(...vs);
  const X = i => P + i * (W - 2 * P) / (TREND.length - 1);
  const Y = v => H - P - (v - mn) / (mx - mn) * (H - 2 * P);
  const pts = TREND.map((t, i) => X(i) + ',' + Y(t.v)).join(' ');
  const dots = TREND.map((t, i) =>
    '<g class="dot" data-year="' + t.y + '" tabindex="0" role="button" aria-label="' + t.y + ' spending ' + fmtK(t.v) + '">' +
    '<circle class="hit" cx="' + X(i) + '" cy="' + Y(t.v) + '" r="16"/>' +
    '<circle cx="' + X(i) + '" cy="' + Y(t.v) + '" r="6" fill="#f97b6b" stroke="#fff" stroke-width="2"/>' +
    '<text x="' + X(i) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="#9a8f82">' + t.y + '</text>' +
    '<text x="' + X(i) + '" y="' + (Y(t.v) - 12) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#33302e">' + fmtK(t.v) + '</text>' +
    '</g>').join('');
  return '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto" role="img" aria-label="Average annual household spending 2021 to 2024">' +
    '<polyline points="' + pts + '" fill="none" stroke="#f97b6b" stroke-width="3" stroke-linecap="round"/>' + dots + '</svg>';
}

export function donut(n, w, s) {
  // n, w, s are the three shares in percent, adding to 100.
  // The ring starts at the top and runs clockwise: needs, wants, savings.
  const R = 70, C = 2 * Math.PI * R, cx = 90, cy = 90;
  const seg = (start, frac, color) => {
    const len = frac / 100 * C;
    const off = -start / 100 * C;
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + color +
      '" stroke-width="26" stroke-dasharray="' + len.toFixed(1) + ' ' + (C - len).toFixed(1) +
      '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
  };
  return '<svg viewBox="0 0 180 180" width="180" height="180" role="img" aria-label="50 30 20 split: needs ' + n + ' percent, wants ' + w + ' percent, savings ' + s + ' percent">' +
    seg(0, n, '#f97b6b') + seg(n, w, '#5fb98a') + seg(n + w, s, '#6aa9d8') +
    '<text x="90" y="86" text-anchor="middle" font-size="15" font-weight="700" fill="#3d362e">' + n + '/' + w + '/' + s + '</text>' +
    '<text x="90" y="106" text-anchor="middle" font-size="11" fill="#a08d7a">needs / wants / save</text></svg>';
}
