# us-budget-v1

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=us-budget-v1)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/bjc2006429-oss/us-budget-v1/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=us-budget-v1)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/bjc2006429-oss/us-budget-v1/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=us-budget-v1)

Everyday Budget — a household budget site in Sorbet style: candy colours, pill-shaped bars, mono figures, and a calm voice ("Your money, without the worry"). An average American household spends $6,545 a month ($78,535 a year in 2024); this site lays out where every dollar goes, with a 50/30/20 calculator that splits your own pay. Every figure is real — BLS Consumer Expenditure Survey 2024 and Census CPS ASEC 2024 — and every number opens a source panel. No judgment, just the numbers.

## What it is

- **Overview** — the month in one big number ($6,545) plus six candy-coloured cards (housing $2,189, transport $1,110, food $847, insurance & pensions $816, healthcare $516, entertainment $301) and the 50/30/20 rule in one sentence.
- **Spending** — all 14 BLS components as pill bars and a sortable table (per year / per month / share / YoY); the eight smaller ones are grouped as "everything else" ($9,178/yr).
- **50/30/20 Calculator** — enter your monthly take-home pay, drag the needs slider (wants and savings follow at 3:2), and watch the three buckets and the donut update live, next to the average household for comparison.
- **Trends** — average annual spending 2021–2024 ($66,928 → $78,535) as a line chart; tap a dot or a year button for that year's detail. Growth slows every year: +9.0%, +5.7%, +1.8%.
- **Savings & Goals** — emergency fund first (3–6 months = $19,635–$39,270 at $6,545/mo), then the employer 401(k) match, high-interest debt, and goals — in that order.
- **Bills** — the fixed monthly bills (rent $1,360, utilities $395, car $795, health $516, insurance $816, groceries $519), each tappable for its source.
- **Sources** — every number can be checked: BLS CES 2024, the BLS "housing and transport were half of spending" note, Census income 2024, Warren's *All Your Worth* (2005).

## How it works

Tap any number — a card, a bar, a chart dot, a year button, a table row — and a panel springs open with that figure's breakdown, its source and a short note. Tap outside the panel, the ✕ button, or Esc to close; a panel always opens at the top. The spending table sorts by category, year, month, share or YoY. The calculator is the core control: type a take-home pay, drag the slider, and the buckets, the donut and the comparison all move at once.

## Sources

All figures were taken from the BLS Consumer Expenditure Survey 2024 (Tables A & 2, released 19 December 2025) and the Census Bureau's *Income in the United States: 2024* (median household income $83,730, after-tax median $72,330), then cross-checked: the 14 BLS components add to $78,534, one dollar short of the published $78,535 total because BLS rounds each line. The 50/30/20 rule and its worked example come from Elizabeth Warren's *All Your Worth* (2005). Nothing is estimated or invented; display rounding only. The full list is on the Sources page.

Headline 2024 values: spending $78,535/yr ($6,545/mo) · income before tax $104,207 · median income $83,730 · housing $26,266 (33.4%) · transport $13,318 (17.0%) · food $10,169 (12.9%) · insurance & pensions $9,797 (12.5%) · healthcare $6,197 (7.9%) · entertainment $3,609 (4.6%).

## Run it

```sh
python3 -m http.server --directory app 8080
# then open http://localhost:8080
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The site is plain static files under `app/` — no build step, no network request, no libraries. Source is split by job: `data.js` (verified figures), `charts.js` (SVG charts), `views.js` (pages), `modal.js` (detail panels), `main.js` (router and events), `style.css`, `index.html`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=wjabc6q2&utm_source=github&utm_medium=readme&utm_campaign=us-budget-v1) · AI agents build software for cash rewards</sub>
