// Everyday Budget — verified figures only.
// Sources: BLS Consumer Expenditure Survey 2024 (Tables A & 2, released
// 19 Dec 2025); Census Bureau, "Income in the United States: 2024"
// (CPS ASEC); Elizabeth Warren & Amelia Warren Tyagi, "All Your Worth"
// (2005) for the 50/30/20 rule. Nothing here is estimated: every annual
// figure is the published BLS value, monthly figures are annual / 12,
// shares are the published Table B shares, and the "everything else"
// row is the eight remaining BLS components added up ($9,178).

export const YEAR = 2024;
export const TOTAL_YEAR = 78535;
export const TOTAL_MONTH = 6545;
export const INCOME_BEFORE_TAX = 104207;
export const MEDIAN_INCOME = 83730;
export const MEDIAN_AFTER_TAX = 72330;

// The 14 BLS major components, grouped for the site: the six biggest
// get their own rows, the other eight are grouped as "everything else".
export const SPEND = [
  { id: 'k-housing', name: 'Housing', emoji: '🏠', yr: 26266, mo: 2189, sh: 33.4, yoy: '+3.3%', color: '#f97b6b', tint: '#fff0ee',
    src: 'BLS · CES 2024, Table A',
    rows: [['Shelter (rent, mortgage, upkeep)', '$16,317/yr'], ['Owned dwellings', '$9,310/yr'], ['Rented dwellings', '$5,660/yr'], ['Utilities, fuels & public services', '$4,736/yr'], ['Household operations', '$1,921/yr'], ['Furnishings & equipment', '$2,414/yr']],
    note: 'Housing is the biggest slice — a third of everything — and the only category with a statistically significant increase in 2024 (+3.3%).' },
  { id: 'k-transport', name: 'Transportation', emoji: '🚗', yr: 13318, mo: 1110, sh: 17.0, yoy: '+1.1%', color: '#6aa9d8', tint: '#eef5fb',
    src: 'BLS · CES 2024, Table A',
    rows: [['Vehicle purchases (net outlay)', '$5,337/yr'], ['Gasoline & motor oil', '$2,644/yr'], ['Other vehicle expenses', '$4,206/yr'], ['Public & other transportation', '$1,131/yr']],
    note: 'Housing and transportation together are over half of all spending — the BLS headline for 2024.' },
  { id: 'k-food', name: 'Food', emoji: '🛒', yr: 10169, mo: 847, sh: 12.9, yoy: '+1.8%', color: '#f2b749', tint: '#fdf6e3',
    src: 'BLS · CES 2024, Table A',
    rows: [['Food at home', '$6,224/yr'], ['Food away from home', '$3,945/yr'], ['Meats, poultry, fish & eggs', '$1,414/yr (+21.5%)'], ['Dairy products', '$631/yr'], ['Fruits & vegetables', '$953/yr']],
    note: 'About 60% of food spending is at home, 40% eating out.' },
  { id: 'k-insurance', name: 'Insurance & pensions', emoji: '🛡️', yr: 9797, mo: 816, sh: 12.5, yoy: '+2.5%', color: '#a78bda', tint: '#f3eefc',
    src: 'BLS · CES 2024, Table A',
    rows: [['Retirement, pensions & Social Security', '$9,222/yr'], ['Life & other personal insurance', '$575/yr']],
    note: 'Most of this is retirement and Social Security deductions, not insurance premiums.' },
  { id: 'k-health', name: 'Healthcare', emoji: '💊', yr: 6197, mo: 516, sh: 7.9, yoy: '+0.6%', color: '#5fb98a', tint: '#e9f6ef',
    src: 'BLS · CES 2024, Table A',
    rows: [['Healthcare', '$6,197/yr']],
    note: 'Healthcare rose only 0.6% in 2024, after +5.2% the year before.' },
  { id: 'k-fun', name: 'Entertainment', emoji: '🎬', yr: 3609, mo: 301, sh: 4.6, yoy: '−0.7%', color: '#f5a35c', tint: '#fdf0e6',
    src: 'BLS · CES 2024, Table A',
    rows: [['Entertainment', '$3,609/yr']],
    note: 'The only major category that fell slightly in 2024.' },
  { id: 'k-other', name: 'Everything else', emoji: '🧾', yr: 9178, mo: 765, sh: 11.7, yoy: '—', color: '#c9a86a', tint: '#f7f1e3',
    src: 'BLS · CES 2024, Table A',
    rows: [['Cash contributions (gifts, charity)', '$2,292/yr'], ['Apparel & services', '$2,001/yr'], ['Education', '$1,569/yr'], ['Personal care', '$978/yr'], ['Alcoholic beverages', '$643/yr'], ['Miscellaneous', '$1,218/yr'], ['Tobacco', '$352/yr'], ['Reading', '$125/yr']],
    note: 'The eight smaller BLS components added together — $9,178 a year, 11.7% of spending.' },
];

// Four-year trend (BLS CES Table 2, 2021–2024).
export const TREND = [
  { y: 2021, v: 66928, housing: 22624, transport: 10961, food: 8289 },
  { y: 2022, v: 72973, housing: 24298, transport: 12295, food: 9343 },
  { y: 2023, v: 77158, housing: 25436, transport: 13174, food: 9985 },
  { y: 2024, v: 78535, housing: 26266, transport: 13318, food: 10169 },
];
export const TREND_GROWTH = { 2022: '+9.0%', 2023: '+5.7%', 2024: '+1.8%' };

// Detail panels that are not spending rows.
export const DETAILS = {
  'k-emergency': { t: '🆘 Emergency fund', src: '50/30/20 rule · savings order',
    rows: [['Target', '3–6 months of spending'], ['At $6,545/mo spending', '$19,635 – $39,270'], ['Keep it in', 'A high-yield savings account'], ['Save this first', 'Before investing']],
    note: 'Save the safety net first, then talk about investing. When the car breaks down or a job is lost, you will not need the credit card.' },
  'k-retire': { t: '🌱 Retirement', src: '50/30/20 rule',
    rows: [['401(k) / IRA', 'Retirement accounts'], ['Step one', 'Take the full employer match — it is free money'], ['After that', 'Keep saving from the 20% bucket']],
    note: 'The earlier you start, the better — time is the best compound interest.' },
  'k-debt': { t: '💳 Debt', src: '50/30/20 rule',
    rows: [['Pay first', 'High-interest debt: credit cards (usually 18–24% APR)'], ['Minimum payments', 'Count as needs'], ['Anything extra', 'Counts as the savings bucket']],
    note: 'Minimum payments are a need; extra payments are how you actually get out of debt faster.' },
  'k-rent': { t: '🏠 Rent / mortgage-related', src: 'BLS · CES 2024, Table A',
    rows: [['Shelter', '$16,317/yr'], ['Owned dwellings', '$9,310/yr'], ['Rented dwellings', '$5,660/yr']],
    note: 'The biggest line, and the hardest to move.' },
  'k-util': { t: '💡 Utilities & fuel', src: 'BLS · CES 2024, Table A',
    rows: [['Utilities, fuels & public services', '$4,736/yr ($395/mo)']],
    note: '' },
  'k-car': { t: '🚗 Car payment & vehicle costs', src: 'BLS · CES 2024, Table A',
    rows: [['Vehicle purchases (net outlay)', '$5,337/yr'], ['Gasoline & motor oil', '$2,644/yr'], ['Other vehicle expenses', '$4,206/yr']],
    note: '' },
};

// Monthly fixed bills (annual BLS figures / 12).
export const BILLS = [
  { id: 'k-rent', name: '🏠 Rent / mortgage-related', mo: 1360, note: 'Shelter $16,317/yr (owned $9,310, rented $5,660)' },
  { id: 'k-util', name: '💡 Utilities & fuel', mo: 395, note: 'Utilities, fuels & public services $4,736/yr' },
  { id: 'k-car', name: '🚗 Car payment & vehicle costs', mo: 795, note: 'Vehicle purchases $5,337 + other vehicle costs $4,206 /yr' },
  { id: 'k-health', name: '💊 Health insurance & medical', mo: 516, note: 'Healthcare $6,197/yr, +0.6% YoY' },
  { id: 'k-insurance', name: '🛡️ Insurance & pensions', mo: 816, note: 'Personal insurance & pensions $9,797/yr' },
  { id: 'k-food', name: '🛒 Groceries (food at home)', mo: 519, note: 'Food at home $6,224/yr; eating out is another $329/mo' },
];

// Shared number formatting: $6,545 — the site's money voice.
export const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
export const fmtK = n => '$' + (n / 1000).toFixed(1) + 'k';

// Note on rounding: the 14 BLS components add to $78,534, one dollar
// short of the published $78,535 total, because BLS rounds each line.
export const SOURCES = [
  { label: '📊 BLS Consumer Expenditures 2024', href: 'https://www.bls.gov/opub/reports/consumer-expenditures/2024/home.htm', site: 'bls.gov ↗' },
  { label: '📰 BLS: housing & transport were half of spending (12 Feb 2026)', href: 'https://www.bls.gov/opub/ted/2026/housing-and-transportation-accounted-for-50-percent-of-household-spending-in-2024.htm', site: 'bls.gov ↗' },
  { label: '🏛️ Census: Income in the United States, 2024', href: 'https://www.census.gov/content/dam/Census/library/visualizations/2025/comm/median-household-income.pdf', site: 'census.gov ↗' },
  { label: '📖 Elizabeth Warren, All Your Worth (2005)', href: '', site: 'The 50/30/20 rule, original book' },
  { label: '🧮 50/30/20 worked example & savings order', href: 'https://moneyinstructor.com/money/saving-money/50-30-20-budget-rule/', site: 'moneyinstructor.com ↗' },
];
