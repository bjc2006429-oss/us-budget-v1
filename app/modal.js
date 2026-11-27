// Everyday Budget — the detail panel (bottom sheet).
// Rules carried over from the national-statistics site, which were
// tested on a phone: every time a panel opens it starts at the top
// (scrollTop = 0, no scrollIntoView anywhere — that was the cause of
// the "shared scrolling" bug); tapping the dimmed backdrop or the ✕
// closes it; Esc closes it too.

import { SPEND, DETAILS, TREND, TREND_GROWTH, fmt } from './data.js';

const backdrop = document.getElementById('backdrop');
const panel = document.getElementById('panel');

function sheet(title, rows, src, note) {
  panel.innerHTML = '<div class="xbar"><button class="x" id="xBtn" aria-label="Close">✕</button></div>' +
    '<div class="body" id="sheetBody"><h3>' + title + '</h3>' +
    (note ? '<p style="margin:0 0 6px;color:var(--muted);font-size:14px">' + note + '</p>' : '') +
    rows.map(r => '<div class="kv"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>').join('') +
    '<div class="src">Source: ' + src + '</div></div>';
  const body = document.getElementById('sheetBody');
  // Always start at the top, whatever panel was open before: the panel
  // never inherits the previous panel's scroll position.
  body.scrollTop = 0;
  backdrop.classList.add('on');
  document.getElementById('xBtn').onclick = closeModal;
}

export function openModal(id, year) {
  if (year != null) { openYear(year); return; }
  const s = SPEND.find(x => x.id === id);
  if (s) {
    const rows = s.rows.map(r => [r[0], r[1]])
      .concat([['Per year', fmt(s.yr)], ['Per month', fmt(s.mo)], ['Share of spending', s.sh + '%'], ['Change vs 2023', s.yoy]]);
    sheet(s.emoji + ' ' + s.name, rows, s.src, s.note);
    return;
  }
  const d = DETAILS[id];
  if (d) sheet(d.t, d.rows, d.src, d.note);
}

function openYear(y) {
  const t = TREND.find(x => x.y === y);
  const i = TREND.indexOf(t);
  const prev = TREND[i - 1];
  const chg = prev ? TREND_GROWTH[y] : '—';
  sheet('📈 ' + y, [
    ['Average annual spending', fmt(t.v)],
    ['Change vs previous year', chg],
    ['Housing', fmt(t.housing)],
    ['Transportation', fmt(t.transport)],
    ['Food', fmt(t.food)],
  ], 'BLS · CES 2024, Table 2',
  y === 2024 ? '2024 grew only 1.8% — the slowest of the three years.' :
  y === 2021 ? 'The post-pandemic rebound year: spending jumped 9.0%.' : '');
}

export function closeModal() {
  backdrop.classList.remove('on');
}

backdrop.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
