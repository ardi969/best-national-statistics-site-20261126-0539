// views.js — one render function per route. Each view is built from data.js
// and charts.js, so every number on screen comes from a sourced figure.
import { YEARS, SERIES, FACTS_2024, AGE_2024, SECTORS_2024, EXPORT_PRODUCTS_2024, EXPORT_PARTNERS_2024, PROVINCES, INDICATORS, SOURCES, EXCHANGE_RATE_2024 } from "./data.js";
import { barChart, lineChart, hbarChart, donutChart } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function points(key) {
  return YEARS.map((y) => ({ label: String(y), value: SERIES[key].values[y] }));
}
function sourceLine(key) {
  const s = SERIES[key];
  return `<p class="src">Source: ${esc(s.source)} · ${esc(s.unit)}</p>`;
}
function chartToggle(key, chart) {
  return `<div class="chartbox" data-chart="${key}">
    <div class="chart-head"><h3>${esc(SERIES[key].label)}</h3>
    <div class="toggle" role="group" aria-label="Chart type">
      <button data-type="bar" class="${chart === "bar" ? "on" : ""}">Bars</button>
      <button data-type="line" class="${chart === "line" ? "on" : ""}">Line</button>
    </div></div>
    ${chart === "line" ? lineChart(points(key), SERIES[key].format) : barChart(points(key), SERIES[key].format)}
    ${sourceLine(key)}<p class="note">${esc(SERIES[key].note)}</p></div>`;
}
function statCard(f) {
  return `<article class="card"><div class="card-label">${esc(f.label)}</div><div class="card-value">${esc(f.value)}</div><div class="card-sub">${esc(f.sub)}</div><div class="card-src">${esc(f.source)}</div></article>`;
}
function yearTable(keys) {
  const rows = YEARS.map((y) => `<tr><th scope="row">${y}</th>${keys.map((k) => `<td>${esc(SERIES[k].format(SERIES[k].values[y]))}</td>`).join("")}</tr>`).join("");
  return `<table class="data"><thead><tr><th>Year</th>${keys.map((k) => `<th>${esc(SERIES[k].label)}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>`;
}

export function viewOverview(state) {
  const y = state.year;
  const hero = [
    { label: "Population", value: SERIES.population.format(SERIES.population.values[y]), sub: "million people, " + y, source: SERIES.population.source },
    { label: "GDP, nominal", value: SERIES.gdpNominal.format(SERIES.gdpNominal.values[y]), sub: "current US$, " + y, source: SERIES.gdpNominal.source },
    { label: "GDP per capita", value: SERIES.gdpPerCapita.format(SERIES.gdpPerCapita.values[y]), sub: "current US$, " + y, source: SERIES.gdpPerCapita.source },
    { label: "Real GDP growth", value: SERIES.gdpGrowth.format(SERIES.gdpGrowth.values[y]), sub: "year on year, " + y, source: SERIES.gdpGrowth.source },
  ];
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · National statistics · ${esc(String(y))}</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, regions and trade — the headline statistics of the world's fourth most populous country, with every figure sourced and every series running 2020–2024.</p>
    <div class="yearpick"><label for="year">Year</label>
      <select id="year">${YEARS.map((yr) => `<option value="${yr}" ${yr === y ? "selected" : ""}>${yr}</option>`).join("")}</select>
      <span class="hint">Change the year — the cards below update.</span></div>
  </section>
  <section class="grid4">${hero.map(statCard).join("")}</section>
  <section class="twocol">
    ${chartToggle("gdpNominal", state.chart)}
    ${chartToggle("population", state.chart)}
  </section>
  <section>
    <h2>At a glance — 2024</h2>
    <div class="grid4">${FACTS_2024.map(statCard).join("")}</div>
  </section>
  <section class="twocol">
    <div class="panel"><h3>Where people live</h3>
      <p>Java holds about 56% of Indonesians on about 7% of the land. West Java alone has more people than most European countries.</p>
      <p><a class="btn" href="#/regions">Explore the provinces →</a></p></div>
    <div class="panel"><h3>How the economy earns</h3>
      <p>Manufacturing is the largest sector at about 19% of GDP; goods exports reached $264.7bn in 2024, a $31.0bn surplus.</p>
      <p><a class="btn" href="#/trade">See trade in detail →</a></p></div>
  </section>
  <p class="src">All figures checked 26 November 2026. See <a href="#/methodology">Methodology &amp; Sources</a> for publishers and definitions.</p>`;
}

export function viewEconomy(state) {
  return `
  <section class="hero"><p class="eyebrow">Economy</p><h1>The economy, 2020–2024</h1>
  <p class="lede">Indonesia recovered from the 2020 pandemic contraction to steady growth of about 5% a year, reaching a nominal GDP of $1.40 trillion in 2024.</p></section>
  <section class="grid4">
    ${statCard({ label: "GDP, nominal (" + state.year + ")", value: SERIES.gdpNominal.format(SERIES.gdpNominal.values[state.year]), sub: "current US$", source: SERIES.gdpNominal.source })}
    ${statCard({ label: "GDP per capita (" + state.year + ")", value: SERIES.gdpPerCapita.format(SERIES.gdpPerCapita.values[state.year]), sub: "current US$", source: SERIES.gdpPerCapita.source })}
    ${statCard({ label: "Real GDP growth (" + state.year + ")", value: SERIES.gdpGrowth.format(SERIES.gdpGrowth.values[state.year]), sub: "year on year", source: SERIES.gdpGrowth.source })}
    ${statCard({ label: "Inflation (" + state.year + ")", value: SERIES.inflation.format(SERIES.inflation.values[state.year]), sub: "period average CPI", source: SERIES.inflation.source })}
  </section>
  <section class="twocol">
    ${chartToggle("gdpGrowth", state.chart)}
    ${chartToggle("gdpPerCapita", state.chart)}
  </section>
  <section class="twocol">
    ${chartToggle("inflation", state.chart)}
    ${chartToggle("unemployment", state.chart)}
  </section>
  <section>
    <h2>GDP by sector, 2024</h2>
    <p>Approximate shares of GDP. Manufacturing leads, followed by trade and agriculture.</p>
    ${donutChart(SECTORS_2024.map((s) => ({ label: s.sector, value: s.share })), (v) => v.toFixed(1) + "%")}
    <p class="src">Source: BPS-Statistics Indonesia / World Bank, 2024 (approximate shares).</p>
  </section>
  <section>
    <h2>Key series, 2020–2024</h2>
    ${yearTable(["gdpNominal", "gdpPerCapita", "gdpGrowth", "inflation", "unemployment", "poverty"])}
    <p class="src">Sources: World Bank WDI for GDP, GDP per capita and inflation; BPS for growth, unemployment (Sakernas, August) and poverty (Susenas, September).</p>
  </section>
  <section class="panel"><h2>Calculator — growth projector &amp; rupiah converter</h2>
    <p>Project GDP per capita at a chosen annual growth rate, and convert between rupiah and US dollars at the stated 2024 average rate of <strong>Rp ${EXCHANGE_RATE_2024.toLocaleString("en-US")} per US$</strong> (World Bank MFMOD).</p>
    <div class="calc">
      <label>GDP per capita today (US$) <input id="calc-base" type="number" value="4933" min="0" step="1"></label>
      <label>Annual growth (%) <input id="calc-rate" type="number" value="5" min="-20" max="30" step="0.1"></label>
      <label>Years ahead <input id="calc-years" type="number" value="5" min="1" max="30" step="1"></label>
      <p class="calc-out" id="calc-out"></p>
    </div>
    <div class="calc">
      <label>Rupiah (Rp) <input id="fx-idr" type="number" value="16000000" min="0" step="1000"></label>
      <label>US dollars ($) <input id="fx-usd" type="number" value="1000" min="0" step="1"></label>
      <p class="calc-out" id="fx-out">Rp 16,000,000 = $1,000 at Rp 16,000 per US$ (2024 average).</p>
    </div>
  </section>`;
}

export function viewPopulation(state) {
  return `
  <section class="hero"><p class="eyebrow">Population &amp; Demographics</p><h1>283.5 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. Its population is young — median age 30.1 — and increasingly urban.</p></section>
  <section class="grid4">
    ${statCard({ label: "Population, 2024", value: "283.5m", sub: "+0.82% on 2023", source: "World Bank WDI / UN WPP 2024" })}
    ${statCard({ label: "Median age, 2024", value: "30.1 yrs", sub: "UN medium variant", source: "UN WPP 2024" })}
    ${statCard({ label: "Life expectancy, 2024", value: "71.3 yrs", sub: "women 73.4 · men 69.2", source: "World Bank WDI" })}
    ${statCard({ label: "Urban share, 2024", value: "58.8%", sub: "about 167m people", source: "UN WPP 2024" })}
  </section>
  <section class="twocol">
    ${chartToggle("population", state.chart)}
    <div class="chartbox"><div class="chart-head"><h3>Age structure, 2024</h3></div>
      ${hbarChart(AGE_2024.map((a) => ({ label: a.group, value: a.share })), (v) => v.toFixed(1) + "%", { labelWidth: 120 })}
      <p class="src">Source: UN World Population Prospects 2024.</p>
      <p class="note">68.1% of Indonesians are of working age (15–64). The fertility rate was 2.11 births per woman in 2024.</p></div>
  </section>
  <section>
    <h2>Population by year</h2>
    ${yearTable(["population"])}
    <p class="src">Source: World Bank, World Development Indicators (UN World Population Prospects 2024). BPS's own mid-2024 projection is 281.6 million; the two series differ by projection method.</p>
  </section>
  <section class="panel"><h2>Reading the numbers</h2>
    <p>Population growth has slowed to under 1% a year. The working-age share is near its peak, which is why the 2020s are often called Indonesia's demographic dividend decade — but it only pays off if jobs keep pace: unemployment was 4.91% in August 2024 (BPS).</p>
  </section>`;
}

export function viewRegions(state) {
  const sorted = [...PROVINCES].sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "density") return b.pop * 1000000 / b.area - a.pop * 1000000 / a.area;
    if (state.sort === "area") return b.area - a.area;
    return b.pop - a.pop;
  }).filter((p) => !state.island || p.island === state.island)
    .filter((p) => p.name.toLowerCase().includes(state.q.toLowerCase()));
  const rows = sorted.map((p, i) => {
    const density = (p.pop * 1000000) / p.area;
    return `<tr><td>${i + 1}</td><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td><td>${p.pop.toFixed(2)}</td><td>${p.area.toLocaleString("en-US")}</td><td>${Math.round(density).toLocaleString("en-US")}</td></tr>`;
  }).join("");
  return `
  <section class="hero"><p class="eyebrow">Regions</p><h1>Provinces: where Indonesia lives</h1>
  <p class="lede">Indonesia has 38 provinces. The 12 largest hold most of the population — three of them on Java each have more people than many countries.</p></section>
  <section class="controls">
    <label>Island <select id="island"><option value="">All islands</option>${["Java", "Sumatra", "Sulawesi"].map((is) => `<option ${state.island === is ? "selected" : ""}>${is}</option>`).join("")}</select></label>
    <label>Sort by <select id="sort">
      <option value="pop" ${state.sort === "pop" ? "selected" : ""}>Population (largest first)</option>
      <option value="density" ${state.sort === "density" ? "selected" : ""}>Density (highest first)</option>
      <option value="area" ${state.sort === "area" ? "selected" : ""}>Area (largest first)</option>
      <option value="name" ${state.sort === "name" ? "selected" : ""}>Name (A–Z)</option>
    </select></label>
    <label>Search province <input id="prov-q" type="search" placeholder="e.g. Java" value="${esc(state.q)}"></label>
  </section>
  <section>
    ${hbarChart(PROVINCES.slice(0, 8).map((p) => ({ label: p.name, value: p.pop })), (v) => v.toFixed(1) + "m", { labelWidth: 130 })}
    <p class="src">Population, millions, mid-2024. Source: BPS-Statistics Indonesia.</p>
  </section>
  <section>
    <h2>Twelve largest provinces, mid-2024</h2>
    <p>${sorted.length} province(s) shown. Click a column header to sort.</p>
    <table class="data sortable"><thead><tr>
      <th>#</th><th data-sort="name">Province</th><th>Capital</th><th>Island</th>
      <th data-sort="pop">Population (m)</th><th data-sort="area">Area (km²)</th><th data-sort="density">Density (/km²)</th>
    </tr></thead><tbody>${rows || `<tr><td colspan="7">No province matches that search.</td></tr>`}</tbody></table>
    <p class="src">Source: BPS-Statistics Indonesia, mid-2024 populations and areas. Density is population ÷ area, computed on this page.</p>
  </section>
  <section class="panel"><h2>Java's weight</h2>
    <p>Java's six provinces — West Java, East Java, Central Java, Banten, Jakarta and Yogyakarta — hold about 156.9 million people, roughly 56% of the country, on an island smaller than the UK's land area plus a little. Jakarta, the capital, packs 10.68 million people into 661 km²: about 16,165 people per km².</p>
  </section>`;
}

export function viewTrade(state) {
  const y = state.year;
  const bal = SERIES.exports.values[y] - SERIES.imports.values[y];
  return `
  <section class="hero"><p class="eyebrow">Trade</p><h1>Trading with the world</h1>
  <p class="lede">Indonesia has run a goods trade surplus every year since 2020. In 2024 it exported $264.7bn of goods and imported $233.7bn — a surplus of $31.0bn.</p></section>
  <section class="grid4">
    ${statCard({ label: "Exports (" + y + ")", value: SERIES.exports.format(SERIES.exports.values[y]), sub: "merchandise, current US$", source: SERIES.exports.source })}
    ${statCard({ label: "Imports (" + y + ")", value: SERIES.imports.format(SERIES.imports.values[y]), sub: "merchandise, current US$", source: SERIES.imports.source })}
    ${statCard({ label: "Trade balance (" + y + ")", value: (bal >= 0 ? "+$" : "−$") + Math.abs(bal).toFixed(1) + "bn", sub: bal >= 0 ? "surplus" : "deficit", source: "World Bank WDI; Bank Indonesia" })}
    ${statCard({ label: "Top export partner", value: "China", sub: "$68.0bn of exports, 2024", source: "CEPII BACI" })}
  </section>
  <section class="twocol">
    ${chartToggle("exports", state.chart)}
    ${chartToggle("imports", state.chart)}
  </section>
  <section>
    <h2>What Indonesia sells, 2024</h2>
    ${donutChart(EXPORT_PRODUCTS_2024.map((p) => ({ label: p.product, value: p.share })), (v) => v.toFixed(1) + "%")}
    <p class="src">Source: CEPII BACI, shares of goods exports, 2024. Mineral fuels alone are about a fifth of exports.</p>
  </section>
  <section class="twocol">
    <div class="panel"><h2>Top export destinations, 2024</h2>
      <ol class="ranked">${EXPORT_PARTNERS_2024.map((p, i) => `<li><span>${i + 1}. ${esc(p)}</span></li>`).join("")}</ol>
      <p class="src">Ranking: CEPII BACI / BPS, 2024.</p></div>
    <div class="panel"><h2>Trade by year</h2>
      ${yearTable(["exports", "imports"])}
      <p class="src">Source: World Bank WDI, merchandise trade, current US$.</p></div>
  </section>`;
}

export function viewMethodology() {
  return `
  <section class="hero"><p class="eyebrow">Methodology &amp; Sources</p><h1>How these numbers are made</h1>
  <p class="lede">Every figure on this site names its publisher and year on the page where it appears. This page collects the publishers, the definitions, and the limits.</p></section>
  <section>
    <h2>Sources</h2>
    <table class="data"><thead><tr><th>Publisher</th><th>What it supplied</th><th>Site</th></tr></thead>
    <tbody>${SOURCES.map((s) => `<tr><td>${esc(s.publisher)}</td><td>${esc(s.what)}</td><td>${esc(s.site)}</td></tr>`).join("")}</tbody></table>
    <p class="src">Figures checked and accessed 26 November 2026.</p>
  </section>
  <section class="twocol">
    <div class="panel"><h2>Definitions</h2>
      <ul>
        <li><strong>GDP, nominal</strong> — the market value of all final goods and services, in current US dollars (World Bank).</li>
        <li><strong>Real GDP growth</strong> — change in GDP at constant prices (BPS).</li>
        <li><strong>Unemployment</strong> — open unemployment rate, share of the labour force without work and seeking it (BPS Sakernas, August).</li>
        <li><strong>Poverty rate</strong> — share of people below the national poverty line (BPS Susenas, September).</li>
        <li><strong>Life expectancy</strong> — years a newborn would live if current death rates stayed the same (World Bank).</li>
      </ul></div>
    <div class="panel"><h2>Limits &amp; notes</h2>
      <ul>
        <li>Figures are revised by their publishers; later releases may differ slightly.</li>
        <li>Population has two honest answers: BPS's mid-2024 projection is 281.6m; the UN/World Bank series used here gives 283.5m. Methods differ; both are labelled where used.</li>
        <li>Sector shares for 2024 are approximate.</li>
        <li>The calculator's exchange rate is the 2024 average (Rp 16,000/US$); the live rate differs.</li>
        <li>This is an independent reference site, not affiliated with BPS, the World Bank or the UN.</li>
      </ul></div>
  </section>
  <section>
    <h2>All indicators</h2>
    <table class="data"><thead><tr><th>Indicator</th><th>Where to find it</th><th>Source</th></tr></thead>
    <tbody>${INDICATORS.map((i) => `<tr><td><a href="${i.route}">${esc(i.name)}</a></td><td>${esc(i.desc)}</td><td>${esc(i.source)}</td></tr>`).join("")}</tbody></table>
  </section>`;
}

export function viewSearch(state) {
  const q = state.q.trim().toLowerCase();
  const hits = q ? INDICATORS.filter((i) => (i.name + " " + i.desc + " " + i.source).toLowerCase().includes(q)) : INDICATORS;
  return `
  <section class="hero"><p class="eyebrow">Search</p><h1>${q ? `Results for “${esc(state.q.trim())}”` : "Search all indicators"}</h1>
  <p class="lede">${hits.length} indicator(s) found.</p></section>
  <section><table class="data"><thead><tr><th>Indicator</th><th>What it measures</th><th>Source</th></tr></thead>
  <tbody>${hits.map((i) => `<tr><td><a href="${i.route}">${esc(i.name)}</a></td><td>${esc(i.desc)}</td><td>${esc(i.source)}</td></tr>`).join("") || `<tr><td colspan="3">No indicator matches. Try “GDP”, “poverty” or “trade”.</td></tr>`}</tbody></table></section>`;
}
