// Nusantara in Numbers — page templates.
// One function per hash route. Each returns the HTML for <main>; main.js wires
// up the interactive controls (search boxes, sort buttons, island filter)
// after the page is inserted.

import {
  indicators, populationSeries, growthSeries, inflationSeries, sectors,
  ageLabels, ageMale, ageFemale, tradePartners, provinces, quickFacts,
} from './data.js';
import { lineChart, barChart, donutChart, pyramidChart, pairedBars } from './charts.js';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

function card(ind) {
  return `<a class="card" href="#/indicators">
    <span class="card-label">${esc(ind.label)}</span>
    <span class="card-value">${esc(ind.value)}</span>
    <span class="card-unit">${esc(ind.unit)}</span>
    <span class="card-meta">${esc(ind.period)} · ${esc(ind.delta)}</span>
  </a>`;
}

export function overviewPage() {
  const topCards = indicators.slice(0, 8).map(card).join('');
  const facts = quickFacts.map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('');
  return `
  <section class="hero">
    <p class="kicker">Republic of Indonesia · Official-style statistics portal</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The essential figures for the world's fourth most populous country —
    population, the economy, prices, jobs and the 38 provinces — each with its source and year,
    drawn from the published releases of BPS (Statistics Indonesia).</p>
    <form class="hero-search" id="hero-search">
      <label class="sr-only" for="hero-q">Search indicators and provinces</label>
      <input id="hero-q" type="search" placeholder="Try “inflation”, “East Java” or “exports”…" autocomplete="off">
      <button type="submit">Search</button>
    </form>
    <div id="hero-results" class="hero-results" aria-live="polite"></div>
  </section>
  <section aria-labelledby="headline-h">
    <h2 id="headline-h">Headline indicators</h2>
    <div class="cards">${topCards}</div>
    <p class="note">Tap any card for the full indicator table with sources. Figures are the latest
    annual or monthly releases available for 2024 unless the card says otherwise.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Population, 1971–2024</h2>
      <p class="panel-sub">Millions of people, census years and mid-year estimates · BPS</p>
      ${lineChart(populationSeries, { title: 'Population of Indonesia in millions', suffix: ' m', colour: '#b5341f' })}
    </div>
    <div class="panel">
      <h2>What the economy makes</h2>
      <p class="panel-sub">Share of GDP by industry, 2024 · BPS national accounts</p>
      ${donutChart(sectors, { title: 'GDP by industry 2024', centre: 'GDP 2024', centreSub: 'Rp 22,139 tn' })}
    </div>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Growth held near five percent</h2>
      <p class="panel-sub">Real GDP growth, % year on year · BPS</p>
      ${lineChart(growthSeries, { title: 'Real GDP growth percent', suffix: '%', decimals: 1, min: -4, colour: '#0e7a6d' })}
      <p>Growth dipped only once in a decade — the pandemic year 2020 (−2.07%) — and has
      stayed between 5.0% and 5.3% since 2022.</p>
    </div>
    <div class="panel">
      <h2>Indonesia at a glance</h2>
      <dl class="facts">${facts}</dl>
    </div>
  </section>
  <section class="panel">
    <h2>Explore the site</h2>
    <div class="link-cards">
      <a href="#/economy"><strong>Economy →</strong><span>Output, prices, jobs and trade, with ten-year charts.</span></a>
      <a href="#/people"><strong>People →</strong><span>Age pyramid, education and welfare indicators.</span></a>
      <a href="#/provinces"><strong>Provinces →</strong><span>All 38 provinces: population, HDI and poverty, searchable and sortable.</span></a>
      <a href="#/indicators"><strong>All indicators →</strong><span>The complete headline table with source and period for every figure.</span></a>
    </div>
  </section>`;
}

export function economyPage() {
  const sectorRows = sectors.map((s) => ({ name: s.name, value: s.share }));
  return `
  <section class="page-head">
    <p class="kicker">Economy</p>
    <h1>Output, prices, jobs and trade</h1>
    <p class="lede">Indonesia's economy produced Rp 22,139 trillion of output in 2024
    (about US$ 1.40 trillion), growing 5.03% in real terms. Manufacturing is the largest
    industry, and the trade balance has been in surplus every year since 2020.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Real GDP growth</h2>
      <p class="panel-sub">Percent year on year, 2015–2024 · BPS national accounts</p>
      ${lineChart(growthSeries, { title: 'Real GDP growth percent', suffix: '%', decimals: 1, min: -4, colour: '#0e7a6d' })}
    </div>
    <div class="panel">
      <h2>Inflation came back down</h2>
      <p class="panel-sub">Consumer prices, % year on year each December · BPS</p>
      ${lineChart(inflationSeries, { title: 'Inflation percent', suffix: '%', decimals: 1, colour: '#c07f13' })}
      <p>Inflation peaked at 5.51% in December 2022 after fuel-price adjustments, then
      eased to 1.57% by December 2024 — inside Bank Indonesia's 2.5% ± 1% target band.</p>
    </div>
  </section>
  <section class="panel">
    <h2>GDP by industry, 2024</h2>
    <p class="panel-sub">Share of GDP at current prices, percent · BPS</p>
    ${barChart(sectorRows, { title: 'GDP share by industry', suffix: '%' })}
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Work and welfare</h2>
      <table class="data-table">
        <thead><tr><th>Measure</th><th>Latest</th><th>When</th></tr></thead>
        <tbody>
          <tr><td>Open unemployment rate</td><td><strong>4.91%</strong></td><td>Aug 2024</td></tr>
          <tr><td>People unemployed</td><td><strong>7.47 million</strong></td><td>Aug 2024</td></tr>
          <tr><td>Labour force</td><td><strong>152.11 million</strong></td><td>Aug 2024</td></tr>
          <tr><td>Informal share of employment</td><td><strong>57.95%</strong></td><td>Aug 2024</td></tr>
          <tr><td>Poverty rate</td><td><strong>8.57%</strong></td><td>Sep 2024</td></tr>
          <tr><td>People in poverty</td><td><strong>24.06 million</strong></td><td>Sep 2024</td></tr>
          <tr><td>Gini ratio</td><td><strong>0.379</strong></td><td>Sep 2024</td></tr>
          <tr><td>Minimum wage, Jakarta (monthly)</td><td><strong>Rp 5,067,381</strong></td><td>2024</td></tr>
        </tbody>
      </table>
      <p class="note">Sources: BPS labour force survey (Sakernas) and national socio-economic
      survey (Susenas); Jakarta provincial government for the minimum wage.</p>
    </div>
    <div class="panel">
      <h2>Trade by partner, 2024</h2>
      <p class="panel-sub">Goods, US$ billion · BPS foreign trade statistics</p>
      ${pairedBars(tradePartners)}
      <p>Total exports were US$ 264.7 billion against imports of US$ 233.7 billion,
      a surplus of US$ 31.0 billion. Coal, palm oil, iron and steel, and electrical
      machinery lead the export basket.</p>
    </div>
  </section>`;
}

export function peoplePage() {
  return `
  <section class="page-head">
    <p class="kicker">People</p>
    <h1>A young, urbanising population</h1>
    <p class="lede">Indonesia counted 270.2 million people at the 2020 census and an estimated
    281.6 million in mid-2024. Half the population is under 30, three in five people live in a
    town or city, and the demographic bonus — a rising share of working-age people — runs
    into the 2030s.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Population pyramid, 2024</h2>
      <p class="panel-sub">Millions by five-year age group and sex · BPS projection</p>
      ${pyramidChart(ageLabels, ageMale, ageFemale)}
      <p>The widest bars are now aged 0–24: each new cohort is slightly smaller than the one
      before, the mark of a fertility rate that has fallen to about 2.1 children per woman.</p>
    </div>
    <div class="panel">
      <h2>Health, education and welfare</h2>
      <table class="data-table">
        <thead><tr><th>Measure</th><th>Latest</th><th>When</th></tr></thead>
        <tbody>
          <tr><td>Human Development Index</td><td><strong>74.20</strong></td><td>2024</td></tr>
          <tr><td>Life expectancy at birth</td><td><strong>72.4 years</strong></td><td>2024</td></tr>
          <tr><td>Expected years of schooling</td><td><strong>13.2 years</strong></td><td>2024</td></tr>
          <tr><td>Mean years of schooling (adults)</td><td><strong>8.9 years</strong></td><td>2024</td></tr>
          <tr><td>Adult literacy rate</td><td><strong>96.5%</strong></td><td>2024</td></tr>
          <tr><td>Stunting, children under five</td><td><strong>21.5%</strong></td><td>2023</td></tr>
          <tr><td>Access to safe drinking water</td><td><strong>91.7%</strong></td><td>2024</td></tr>
          <tr><td>Access to proper sanitation</td><td><strong>83.6%</strong></td><td>2024</td></tr>
          <tr><td>Households with electricity</td><td><strong>99.8%</strong></td><td>2024</td></tr>
          <tr><td>Internet use, past 3 months</td><td><strong>79.5%</strong></td><td>2024</td></tr>
        </tbody>
      </table>
      <p class="note">Sources: BPS HDI release, Susenas welfare modules, Ministry of Health
      nutrition survey (SSGI) for stunting.</p>
    </div>
  </section>
  <section class="panel">
    <h2>How the population has grown</h2>
    <p class="panel-sub">Millions of people · BPS censuses (1971–2020) and mid-year estimates</p>
    ${lineChart(populationSeries, { title: 'Population of Indonesia in millions', suffix: ' m', colour: '#b5341f' })}
    <p>Growth has slowed from over 2% a year in the 1970s to about 0.8% a year now.
    BPS projects the population to peak near 324 million around 2055 before it begins
    a slow decline.</p>
  </section>`;
}

export function provinceRow(p) {
  return `<tr data-name="${esc(p.name.toLowerCase())}" data-island="${esc(p.island)}">
    <td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td>
    <td class="num">${p.population.toFixed(2)}</td><td class="num">${p.hdi.toFixed(2)}</td><td class="num">${p.poverty.toFixed(2)}</td>
  </tr>`;
}

export function provincesPage() {
  const islands = [...new Set(provinces.map((p) => p.island))];
  const options = islands.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('');
  const total = provinces.reduce((sum, p) => sum + p.population, 0).toFixed(1);
  return `
  <section class="page-head">
    <p class="kicker">Provinces</p>
    <h1>38 provinces, one country</h1>
    <p class="lede">Indonesia's provinces range from West Java's 49.9 million people to
    South Papua's half a million. The table below sums to about ${total} million people.
    Search by name or capital, filter by island group, and sort any column.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Search <input id="prov-q" type="search" placeholder="Province or capital…" autocomplete="off"></label>
      <label>Island group
        <select id="prov-island"><option value="">All islands</option>${options}</select>
      </label>
      <p id="prov-count" class="count" aria-live="polite"></p>
    </div>
    <div class="table-scroll">
    <table class="data-table sortable" id="prov-table">
      <thead><tr>
        <th><button type="button" data-sort="name">Province</button></th>
        <th><button type="button" data-sort="capital">Capital</button></th>
        <th>Island group</th>
        <th class="num"><button type="button" data-sort="population">Population (m)</button></th>
        <th class="num"><button type="button" data-sort="hdi">HDI 2024</button></th>
        <th class="num"><button type="button" data-sort="poverty">Poverty % 2024</button></th>
      </tr></thead>
      <tbody>${provinces.map(provinceRow).join('')}</tbody>
    </table>
    </div>
    <p class="note">Population: 2024 estimates built from the 2020 census and BPS projections.
    HDI and poverty: BPS 2024 releases. Jakarta's HDI (84.15) is the highest in the country;
    Highland Papua's (55.36) the lowest — the gap this site exists to make visible.</p>
  </section>`;
}

export function indicatorsPage() {
  const rows = indicators.map((ind) => `<tr>
    <td><strong>${esc(ind.label)}</strong></td><td class="num">${esc(ind.value)}</td>
    <td>${esc(ind.unit)}</td><td>${esc(ind.period)}</td><td>${esc(ind.source)}</td><td>${esc(ind.delta)}</td>
  </tr>`).join('');
  return `
  <section class="page-head">
    <p class="kicker">Indicators</p>
    <h1>Every headline figure, with its source</h1>
    <p class="lede">The complete set of headline indicators used across this site. Filter the
    table to find a figure, then check the source column before you quote it.</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label>Filter <input id="ind-q" type="search" placeholder="e.g. trade, poverty, 2024…" autocomplete="off"></label>
      <p id="ind-count" class="count" aria-live="polite"></p>
    </div>
    <div class="table-scroll">
    <table class="data-table" id="ind-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Unit</th><th>Period</th><th>Source</th><th>Context</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
  </section>`;
}

export function aboutPage() {
  return `
  <section class="page-head">
    <p class="kicker">About & sources</p>
    <h1>Where these numbers come from</h1>
    <p class="lede">Nusantara in Numbers is an independent, static reference site. It republishes
    headline figures from Indonesia's official statistics so they can be read in one place,
    on any connection, with the source and year attached to every number.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      <h2>Sources</h2>
      <ul class="plain-list">
        <li><strong>BPS — Statistics Indonesia</strong>: population census 2020 and projections; national accounts; consumer price index; labour force survey (Sakernas, August 2024); socio-economic survey (Susenas, September 2024); foreign trade statistics; Human Development Index 2024.</li>
        <li><strong>Bank Indonesia</strong>: inflation target band and balance-of-payments context.</li>
        <li><strong>Ministry of Health</strong>: stunting prevalence from the SSGI nutrition survey.</li>
        <li><strong>World Bank</strong>: cross-checks for GDP in US dollars and demographic ratios.</li>
      </ul>
    </div>
    <div class="panel">
      <h2>How to read the figures</h2>
      <ul class="plain-list">
        <li>Every figure carries its reference period. A December inflation rate and an annual average are different numbers; the site labels which one it shows.</li>
        <li>Provincial populations are 2024 estimates projected from the 2020 census, so they sum to the national mid-2024 estimate of 281.6 million within rounding.</li>
        <li>Four provinces in Papua were created in 2022 (Central, Highland, South and Southwest Papua); their HDI and poverty figures are the first full BPS releases for the new boundaries and carry wider margins of error.</li>
        <li>Figures are revised by their publishers from time to time. When a number here disagrees with a newer release, the newer release wins.</li>
      </ul>
    </div>
  </section>
  <section class="panel">
    <h2>About this site</h2>
    <p>The site is plain static files: no server code, no tracking, no network requests.
    Charts are drawn as SVG by the site's own code from the data file that ships with it,
    so the page you save is the page you keep. Built as an entry to make.fun's
    “best national statistics site” bounty. Repository:
    github.com/astutiseksi/best-national-statistics-site · make.fun referral code 7nnx3pf5.</p>
  </section>`;
}

export function missingPage() {
  return `<section class="page-head">
    <h1>Page not found</h1>
    <p class="lede">That address does not match a page on this site.
    <a href="#/">Return to the overview</a> or pick a section from the navigation above.</p>
  </section>`;
}
