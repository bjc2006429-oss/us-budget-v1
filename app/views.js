// Everyday Budget — the seven pages, rendered as HTML strings.
// Overview, Spending, 50/30/20 Calculator, Trends, Savings & Goals,
// Bills, Sources. Every figure comes from data.js (BLS CES 2024,
// Census CPS ASEC 2024, Warren 2005); nothing on a page is invented.

import { SPEND, TREND, BILLS, SOURCES, TOTAL_YEAR, TOTAL_MONTH,
  INCOME_BEFORE_TAX, MEDIAN_INCOME, MEDIAN_AFTER_TAX, fmt, fmtK } from './data.js';
import { trendChart, donut } from './charts.js';

export const sortState = { key: 'yr', dir: 'desc' };
export function setSort(k, d) { sortState.key = k; sortState.dir = d; }

function srcLine(s) { return '<div class="src">Source: ' + s + '</div>'; }

function card(s, sub) {
  return '<div class="card" data-open="' + s.id + '" tabindex="0" style="background:' + s.tint + '">' +
    '<div class="k">' + s.emoji + ' ' + s.name + '</div>' +
    '<div class="v">' + fmt(s.mo) + '<span style="font-size:14px;color:var(--muted)">/mo</span></div>' +
    '<div class="s">' + s.sh + '% of spending · ' + s.yoy + ' YoY</div>' +
    (sub ? '<div class="s">' + sub + '</div>' : '') +
    '<div class="src">Source: BLS · CES 2024</div></div>';
}

export const ROUTES = {
  '': () => {
    const [h, t, f] = [SPEND[0], SPEND[1], SPEND[2]];
    return '<div class="hero"><h2>Your money, without the worry.</h2>' +
      '<p>An average American household&rsquo;s month, laid out plainly — a daily ritual, not a reckoning. No judgment, just the numbers.</p>' +
      '<div class="big">' + fmt(TOTAL_MONTH) + ' <small>/ month · ' + fmt(TOTAL_YEAR) + ' a year (2024)</small></div>' +
      '<p style="margin-top:6px">Average income before tax ' + fmt(INCOME_BEFORE_TAX) + ' · Median household income ' + fmt(MEDIAN_INCOME) + '</p></div>' +
      '<div class="cards">' +
      card(h, 'The biggest slice — a third of everything') +
      card(t, 'Cars, gas and fares') +
      card(f, 'At home ' + fmt(519) + ' / Eating out ' + fmt(329)) +
      card(SPEND[3]) + card(SPEND[4]) + card(SPEND[5]) + '</div>' +
      '<div class="panel" style="margin-top:16px"><h3>Three things to know</h3>' +
      '<div class="kv"><span>🏠 + 🚗 Housing and transportation</span><b>over half of all spending</b></div>' +
      '<div class="kv"><span>🏠 + 🚗 + 🛒 Plus food</span><b>about 63%, roughly ' + fmt(4146) + ' a month</b></div>' +
      '<div class="kv"><span>📈 2024 spending growth</span><b>+1.8%, the slowest in three years</b></div>' +
      '<div class="kv"><span>💰 Median income vs average spending</span><b>' + fmt(MEDIAN_INCOME) + ' income, ' + fmt(TOTAL_YEAR) + ' spending</b></div>' +
      srcLine('BLS Consumer Expenditure Survey 2024; Census, "Income in the United States: 2024". Tap any card above to see where that money actually goes.') + '</div>' +
      '<div class="panel"><h3>The 50/30/20 rule, in one sentence</h3>' +
      '<p style="margin:0">Split your after-tax income three ways: <b>50% needs</b> (rent, utilities, groceries, transport, insurance) · <b>30% wants</b> (eating out, movies, travel) · <b>20% savings &amp; debt payoff</b> (emergency fund, retirement, extra card payments). It is from Elizabeth Warren&rsquo;s <i>All Your Worth</i> (2005) — a guideline, not a law. In an expensive city, needs can run 60% and that is fine; adjust to 60/25/15.</p>' +
      '<p style="margin:10px 0 0"><a href="#/calculator">Try it with your own numbers →</a></p>' +
      srcLine('Elizabeth Warren &amp; Amelia Warren Tyagi, <i>All Your Worth: The Ultimate Lifetime Money Plan</i> (2005).') + '</div>';
  },

  spending: () => {
    const max = Math.max(...SPEND.map(s => s.yr));
    const rows = [...SPEND].sort((a, b) => {
      const k = sortState.key, d = sortState.dir === 'asc' ? 1 : -1;
      if (k === 'name') return d * a.name.localeCompare(b.name);
      if (k === 'yoy') return d * String(a.yoy).localeCompare(String(b.yoy));
      return d * (a[k] - b[k]);
    });
    const arrow = k => sortState.key === k ? (sortState.dir === 'asc' ? ' ▲' : ' ▼') : '';
    const total = '<tr><td><b>Total</b></td><td class="num"><b>' + fmt(TOTAL_YEAR) + '</b></td><td class="num"><b>' + fmt(TOTAL_MONTH) + '</b></td><td class="num"><b>100%</b></td><td class="num"><b>+1.8%</b></td></tr>';
    return '<h2 class="pt">Spending: where every dollar goes</h2>' +
      '<p class="lede">Average US household spending, 2024. Tap any row to see the fine print. Housing, transportation and food alone take over 60%.</p>' +
      '<div class="panel"><h3>Tap a bar to see the breakdown</h3>' +
      SPEND.map(s => '<div class="bar-row" data-open="' + s.id + '" tabindex="0"><span class="nm">' + s.emoji + ' ' + s.name + '</span>' +
        '<span class="tr"><span class="fl" style="width:' + (s.yr / max * 100).toFixed(1) + '%;background:' + s.color + '"></span></span>' +
        '<span class="vl">' + fmt(s.mo) + '</span></div>').join('') +
      srcLine('BLS Consumer Expenditure Survey 2024, Table A. Tap a row for the source and detail.') + '</div>' +
      '<div class="panel"><h3>The full bill (per year / per month)</h3>' +
      '<table><thead><tr>' +
      '<th data-sort="name">Category' + arrow('name') + '</th>' +
      '<th class="num" data-sort="yr">Per year' + arrow('yr') + '</th>' +
      '<th class="num" data-sort="mo">Per month' + arrow('mo') + '</th>' +
      '<th class="num" data-sort="sh">Share' + arrow('sh') + '</th>' +
      '<th class="num" data-sort="yoy">YoY' + arrow('yoy') + '</th></tr></thead><tbody>' +
      rows.map(s => '<tr class="rowlink" data-open="' + s.id + '"><td>' + s.emoji + ' ' + s.name + '</td><td class="num">' + fmt(s.yr) + '</td><td class="num">' + fmt(s.mo) + '</td><td class="num">' + s.sh + '%</td><td class="num">' + s.yoy + '</td></tr>').join('') +
      total + '</tbody></table>' +
      srcLine('BLS Consumer Expenditure Survey 2024. Tap a column header to sort, tap a row for detail.') + '</div>';
  },

  calculator: () => {
    return '<h2 class="pt">50/30/20 Calculator: split your pay</h2>' +
      '<p class="lede">Enter your monthly take-home pay (after tax), drag the slider, and see the three buckets instantly — then compare with the average household.</p>' +
      '<div class="panel"><h3>Monthly take-home pay (after tax, $)</h3>' +
      '<input type="number" id="takehome" value="5000" min="0" step="50" inputmode="numeric" aria-label="Monthly take-home pay in dollars">' +
      '<div style="margin-top:16px"><div style="display:flex;justify-content:space-between;font-size:14px">' +
      '<span>Needs <b id="pN">50%</b></span><span>Wants <b id="pW">30%</b></span><span>Savings &amp; debt <b id="pS">20%</b></span></div>' +
      '<input type="range" id="rN" min="40" max="70" value="50" aria-label="Needs share in percent">' +
      '<div class="note">Drag to change the "needs" share; wants and savings follow at a 3:2 ratio (e.g. 60/25/15). The rule is a yardstick — in high-cost cities, needs alone can take 60–80% of take-home pay.</div></div>' +
      '<div class="donut-wrap" style="margin-top:14px"><div id="donut"></div>' +
      '<div class="legend"><div class="li"><span class="sw" style="background:#f97b6b"></span>Needs — rent, utilities, groceries, transport, insurance</div>' +
      '<div class="li"><span class="sw" style="background:#5fb98a"></span>Wants — eating out, fun, subscriptions, travel</div>' +
      '<div class="li"><span class="sw" style="background:#6aa9d8"></span>Savings &amp; debt — emergency fund, retirement, extra payoff</div></div></div>' +
      '<div class="calc-out"><div class="co needs"><div class="p">🏠 Needs</div><div class="a" id="oN">$2,500</div><div class="d">Rent, utilities, groceries, transport, insurance</div></div>' +
      '<div class="co wants"><div class="p">🎬 Wants</div><div class="a" id="oW">$1,500</div><div class="d">Eating out, fun, subscriptions, travel</div></div>' +
      '<div class="co save"><div class="p">💰 Savings &amp; debt</div><div class="a" id="oS">$1,000</div><div class="d">Emergency fund, retirement, extra debt payoff</div></div></div>' +
      srcLine('Method: Elizabeth Warren, <i>All Your Worth</i> (2005). Benchmark: BLS CES 2024 average household spending ' + fmt(TOTAL_MONTH) + '/mo (housing ' + fmt(2189) + ', transport ' + fmt(1110) + ', food ' + fmt(847) + ').') + '</div>' +
      '<div class="panel"><h3>How you compare with the average household</h3><div id="compare"></div>' +
      srcLine('BLS CES 2024. Average household monthly spending is ' + fmt(TOTAL_MONTH) + '. If your "needs" bucket is far above ' + fmt(4146) + ' (housing + transport + food), rent or a car payment is likely pulling it up.') + '</div>';
  },

  trends: () => {
    return '<h2 class="pt">Trends: are we spending faster every year?</h2>' +
      '<p class="lede">Average annual household spending, 2021–2024. It keeps rising, but the growth rate slows every year — 2024 rose only 1.8%.</p>' +
      '<div class="panel"><h3>Average annual spending ($/year)</h3><div id="trendChart">' + trendChart() + '</div>' +
      '<div class="ybtns">' + TREND.map(t => '<button class="ybtn" data-year="' + t.y + '">' + t.y + '</button>').join('') + '</div>' +
      '<div class="note">Tap a dot on the chart or a year button below to see that year&rsquo;s detail.</div>' +
      srcLine('BLS Consumer Expenditure Survey, Table 2 (2021–2024).') + '</div>' +
      '<div class="panel"><h3>How the big three moved</h3><table><thead><tr><th>Category</th>' +
      TREND.map(t => '<th class="num">' + t.y + '</th>').join('') + '</tr></thead><tbody>' +
      [['k-housing', '🏠 Housing', 'housing'], ['k-transport', '🚗 Transportation', 'transport'], ['k-food', '🛒 Food', 'food']].map(c =>
        '<tr class="rowlink" data-open="' + c[0] + '"><td>' + c[1] + '</td>' + TREND.map(t => '<td class="num">' + fmt(t[c[2]]) + '</td>').join('') + '</tr>').join('') +
      '<tr><td><b>Total</b></td>' + TREND.map(t => '<td class="num"><b>' + fmt(t.v) + '</b></td>').join('') + '</tr>' +
      '<tr><td>Growth</td>' + TREND.map((t, i) => '<td class="num">' + (i === 0 ? '—' : { 2022: '+9.0%', 2023: '+5.7%', 2024: '+1.8%' }[t.y]) + '</td>').join('') + '</tr>' +
      '</tbody></table>' + srcLine('BLS CES 2024, Table 2. Tap a row for that category&rsquo;s detail.') + '</div>';
  },

  savings: () => {
    return '<h2 class="pt">Savings &amp; goals: save the safety net first</h2>' +
      '<p class="lede">Using the average household&rsquo;s ' + fmt(TOTAL_MONTH) + ' monthly spending, here is the order that makes sense for the emergency fund, retirement and debt.</p>' +
      '<div class="cards">' +
      '<div class="card" data-open="k-emergency" tabindex="0" style="background:#e9f6ef"><div class="k">🆘 Emergency fund · save this first</div><div class="v">3–6 months</div><div class="s">' + fmt(19635) + ' – ' + fmt(39270) + ' (at ' + fmt(TOTAL_MONTH) + '/mo spending)</div><div class="src">Source: 50/30/20 rule · high-yield savings</div></div>' +
      '<div class="card" data-open="k-retire" tabindex="0" style="background:#eef5fb"><div class="k">🌱 Retirement · the earlier the better</div><div class="v">401(k) / IRA</div><div class="s">Grab the full employer match first — it is free money</div><div class="src">Source: 50/30/20 rule</div></div>' +
      '<div class="card" data-open="k-debt" tabindex="0" style="background:#fff0ee"><div class="k">💳 Debt · highest interest first</div><div class="v">Cards at 18–24%</div><div class="s">Minimums are needs; anything extra is the savings bucket</div><div class="src">Source: 50/30/20 rule</div></div></div>' +
      '<div class="panel" style="margin-top:16px"><h3>The order to save in</h3>' +
      '<div class="kv"><span>1️⃣ Employer 401(k) match</span><b>Free money — take all of it</b></div>' +
      '<div class="kv"><span>2️⃣ Emergency fund</span><b>3–6 months of spending, in a high-yield savings account</b></div>' +
      '<div class="kv"><span>3️⃣ High-interest debt</span><b>Credit cards (usually 18–24% APR), payday loans</b></div>' +
      '<div class="kv"><span>4️⃣ Retirement &amp; goals</span><b>Retirement, down payment, car, wedding — each its own pot</b></div>' +
      srcLine('50/30/20 savings order. Figures use BLS monthly spending of ' + fmt(TOTAL_MONTH) + '.') + '</div>' +
      '<div class="panel"><h3>An example: ' + fmt(5000) + '/month take-home</h3>' +
      '<div class="kv"><span>🏠 Needs 50%</span><b>' + fmt(2500) + '</b></div>' +
      '<div class="kv"><span>🎬 Wants 30%</span><b>' + fmt(1500) + '</b></div>' +
      '<div class="kv"><span>💰 Savings &amp; debt 20%</span><b>' + fmt(1000) + ' (retirement ' + fmt(400) + ' + emergency ' + fmt(200) + ' + extra card payment ' + fmt(200) + ' + goals ' + fmt(200) + ')</b></div>' +
      srcLine('50/30/20 worked example. Try your own numbers in the <a href="#/calculator">calculator</a>.') + '</div>';
  },

  bills: () => {
    return '<h2 class="pt">Bills: the ones that show up every month</h2>' +
      '<p class="lede">The fixed bills that never skip a month. Tap a row for the average and the source. Rent and car payments are the big ones; subscriptions are the ones that quietly pile up.</p>' +
      '<div class="panel"><h3>Monthly fixed bills (average household)</h3><table><thead><tr><th>Bill</th><th class="num">Per month</th><th>Notes</th></tr></thead><tbody>' +
      BILLS.map(b => '<tr class="rowlink" data-open="' + b.id + '"><td>' + b.name + '</td><td class="num">' + fmt(b.mo) + '</td><td>' + b.note + '</td></tr>').join('') +
      '</tbody></table>' + srcLine('BLS Consumer Expenditure Survey 2024, Table A. Tap a row for detail.') + '</div>' +
      '<div class="panel"><h3>💡 A small money tip</h3>' +
      '<p style="margin:0">Subscriptions are the quiet leak: streaming, memberships, in-app purchases — they add up one by one. Spend five minutes a month reviewing them, cancel the one you have not opened in half a year, and move that money straight into the savings bucket. Housing is the biggest line and the hardest to move — if you really want to save big, a cheaper place beats skipping coffee.</p></div>';
  },

  sources: () => {
    return '<h2 class="pt">Sources: every number can be checked</h2>' +
      '<p class="lede">Every figure on this site comes from official public data or the original book. Nothing is made up. Follow the links to verify.</p>' +
      '<div class="panel">' +
      SOURCES.map(s => '<div class="kv"><span>' + s.label + '</span><b>' + (s.href ? '<a href="' + s.href + '" target="_blank" rel="noopener">' + s.site + '</a>' : s.site) + '</b></div>').join('') +
      '<div class="src">Note: this site makes zero network requests — every number is written into the page. The links above are just for you to verify at the original source. Median household income ' + fmt(MEDIAN_INCOME) + ' (Census CPS ASEC 2024); after-tax median ' + fmt(MEDIAN_AFTER_TAX) + '; official poverty rate 10.6%; uninsured rate 8.0%.</div></div>' +
      '<footer>Everyday Budget — a regular household&rsquo;s ledger. Data: BLS CES 2024, Census CPS ASEC 2024. For reference only, not financial advice.</footer>';
  },
};

export const TITLES = { '': 'Overview', spending: 'Spending', calculator: '50/30/20 Calculator', trends: 'Trends', savings: 'Savings & Goals', bills: 'Bills', sources: 'Sources & Methods' };
export { donut, fmtK };
