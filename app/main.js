// Everyday Budget — entry point.
// Hash router (Overview, Spending, Calculator, Trends, Savings & Goals,
// Bills, Sources) plus one delegated click handler for everything
// interactive: detail panels, chart dots and year buttons, the sortable
// spending table, and the calculator. Only a route change scrolls back
// to the top; control clicks keep the visitor where they are.

import { ROUTES, TITLES, sortState, setSort } from './views.js';
import { openModal, closeModal } from './modal.js';
import { donut } from './charts.js';
import { fmt } from './data.js';

const app = document.getElementById('app');

function render(toTop) {
  const r = (location.hash || '#/').replace(/^#\/?/, '').split('/')[0];
  const fn = ROUTES[r] || ROUTES[''];
  app.innerHTML = fn();
  document.querySelectorAll('#nav a').forEach(a => a.classList.toggle('on', a.dataset.r === r));
  document.title = 'Everyday Budget — ' + (TITLES[r] || 'Overview');
  // The calculator's inputs are re-created on every render, so its
  // listeners must be wired again after each one.
  if (r === 'calculator') wireCalc();
  if (toTop) {
    try { window.scrollTo(0, 0); } catch (e) { /* headless environments may lack scrolling */ }
  }
}

// The calculator: take-home pay in, three buckets out. The "needs"
// slider moves wants and savings at a 3:2 ratio, so the three shares
// always add to 100. The donut redraws with the same numbers.
function calc() {
  const th = Math.max(0, +(document.getElementById('takehome').value || 0));
  const n = +document.getElementById('rN').value;
  const w = Math.round((100 - n) * 0.6);
  const s = 100 - n - w;
  document.getElementById('pN').textContent = n + '%';
  document.getElementById('pW').textContent = w + '%';
  document.getElementById('pS').textContent = s + '%';
  document.getElementById('oN').textContent = fmt(th * n / 100);
  document.getElementById('oW').textContent = fmt(th * w / 100);
  document.getElementById('oS').textContent = fmt(th * s / 100);
  document.getElementById('donut').innerHTML = donut(n, w, s);
  document.getElementById('compare').innerHTML =
    '<div class="kv"><span>Your needs bucket <b>' + fmt(th * n / 100) + '</b></span><span>Average household: housing + transport + food <b>' + fmt(2189 + 1110 + 847) + '</b></span></div>' +
    '<div class="kv"><span>Your savings bucket <b>' + fmt(th * s / 100) + '</b></span><span>Average household: insurance &amp; pensions <b>' + fmt(816) + '</b></span></div>' +
    '<div class="note" style="margin-top:8px">Average household monthly spending is ' + fmt(6545) + '. If your needs bucket is far above ' + fmt(4146) + ' (housing + transport + food), rent or a car payment is likely pulling it up.</div>';
}

function wireCalc() {
  document.getElementById('takehome').addEventListener('input', calc);
  document.getElementById('rN').addEventListener('input', calc);
  calc();
}

document.addEventListener('click', e => {
  const st = e.target.closest('[data-open]');
  if (st) { openModal(st.dataset.open, st.dataset.year ? Number(st.dataset.year) : null); return; }
  const yb = e.target.closest('[data-year]');
  if (yb) { openModal(null, Number(yb.dataset.year)); return; }
  const th = e.target.closest('[data-sort]');
  if (th) {
    const k = th.dataset.sort;
    if (k === sortState.key) setSort(k, sortState.dir === 'desc' ? 'asc' : 'desc');
    else setSort(k, k === 'name' ? 'asc' : 'desc');
    render(false);
    return;
  }
});

// Keyboard: Enter or Space on a focused card, row, dot or year button
// opens its panel, like a click; Enter or Space on a sortable header
// sorts, like a click.
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const st = e.target.closest && e.target.closest('[data-open]');
  if (st) { e.preventDefault(); openModal(st.dataset.open, st.dataset.year ? Number(st.dataset.year) : null); return; }
  const yb = e.target.closest && e.target.closest('[data-year]');
  if (yb) { e.preventDefault(); openModal(null, Number(yb.dataset.year)); return; }
  const th = e.target.closest && e.target.closest('[data-sort]');
  if (th) {
    e.preventDefault();
    const k = th.dataset.sort;
    if (k === sortState.key) setSort(k, sortState.dir === 'desc' ? 'asc' : 'desc');
    else setSort(k, k === 'name' ? 'asc' : 'desc');
    render(false);
  }
});

window.addEventListener('hashchange', () => render(true));
render(true);

// Keep the closer reachable for inline handlers and tests.
window.__closeModal = closeModal;
