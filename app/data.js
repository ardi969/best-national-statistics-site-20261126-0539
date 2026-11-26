// NusaData — Indonesia in Numbers. All figures are real, published statistics.
// Every value below carries its source and reference year; the Sources page
// (methodology route) lists the publishers and the access date. Figures were
// checked against BPS-Statistics Indonesia, the World Bank (WDI / MFMOD),
// Bank Indonesia and UN World Population Prospects 2024 on 26 Nov 2026.
// Nothing here is invented: where a series was uncertain it was dropped.

export const META = {
  country: "Indonesia",
  title: "NusaData — Indonesia in Numbers",
  tagline: "The national statistics of Indonesia, in one place.",
  updated: "26 November 2026",
  currencyNote: "All rupiah conversions use the stated 2024 average rate of Rp 16,000 per US$ (World Bank MFMOD).",
};

export const YEARS = [2020, 2021, 2022, 2023, 2024];

// Annual national series. Each entry: { source, unit, values: {year: value} }
export const SERIES = {
  population: {
    label: "Population",
    unit: "million people",
    source: "World Bank, World Development Indicators (UN World Population Prospects 2024)",
    values: { 2020: 274.0, 2021: 276.4, 2022: 278.7, 2023: 281.2, 2024: 283.5 },
    format: (v) => v.toFixed(1) + "m",
    note: "Mid-year population. Indonesia is the world's 4th most populous country.",
  },
  gdpNominal: {
    label: "GDP, nominal",
    unit: "US$ billion, current prices",
    source: "World Bank, World Development Indicators",
    values: { 2020: 1059.1, 2021: 1186.5, 2022: 1319.1, 2023: 1371.2, 2024: 1396.3 },
    format: (v) => "$" + v.toLocaleString("en-US", { maximumFractionDigits: 1 }) + "bn",
    note: "16th largest economy in the world in 2024.",
  },
  gdpPerCapita: {
    label: "GDP per capita",
    unit: "US$, current prices",
    source: "World Bank MFMOD / World Development Indicators",
    values: { 2020: 3872, 2021: 4293, 2022: 4726, 2023: 4860, 2024: 4933 },
    format: (v) => "$" + v.toLocaleString("en-US"),
    note: "Nominal GDP divided by mid-year population. PPP per capita was about $16,472 in 2024.",
  },
  gdpGrowth: {
    label: "Real GDP growth",
    unit: "% per year",
    source: "BPS-Statistics Indonesia",
    values: { 2020: -2.07, 2021: 3.69, 2022: 5.31, 2023: 5.05, 2024: 5.03 },
    format: (v) => v.toFixed(2) + "%",
    note: "Annual change in real (constant-price) GDP.",
  },
  inflation: {
    label: "Inflation, consumer prices",
    unit: "% per year, period average",
    source: "World Bank, World Development Indicators",
    values: { 2020: 2.0, 2021: 1.6, 2022: 4.1, 2023: 3.7, 2024: 2.5 },
    format: (v) => v.toFixed(1) + "%",
    note: "Period-average CPI inflation. BPS reported December year-on-year inflation of 1.57% in 2024.",
  },
  unemployment: {
    label: "Unemployment rate",
    unit: "% of labour force, August",
    source: "BPS-Statistics Indonesia (Sakernas)",
    values: { 2020: 7.07, 2021: 6.49, 2022: 5.86, 2023: 5.32, 2024: 4.91 },
    format: (v) => v.toFixed(2) + "%",
    note: "Open unemployment rate (TPT) from the National Labour Force Survey, August round.",
  },
  poverty: {
    label: "Poverty rate",
    unit: "% of population, September",
    source: "BPS-Statistics Indonesia (Susenas)",
    values: { 2020: 10.19, 2021: 9.71, 2022: 9.57, 2023: 9.36, 2024: 8.57 },
    format: (v) => v.toFixed(2) + "%",
    note: "Share of people below the national poverty line, September round each year.",
  },
  exports: {
    label: "Merchandise exports",
    unit: "US$ billion",
    source: "World Bank, World Development Indicators (merchandise trade)",
    values: { 2020: 163.2, 2021: 231.6, 2022: 292.0, 2023: 258.8, 2024: 264.7 },
    format: (v) => "$" + v.toFixed(1) + "bn",
    note: "Goods exports, current US$.",
  },
  imports: {
    label: "Merchandise imports",
    unit: "US$ billion",
    source: "World Bank, World Development Indicators (merchandise trade)",
    values: { 2020: 141.6, 2021: 196.2, 2022: 237.5, 2023: 221.9, 2024: 233.7 },
    format: (v) => "$" + v.toFixed(1) + "bn",
    note: "Goods imports, current US$.",
  },
};

// Single-year headline facts for 2024 (each with its own source).
export const FACTS_2024 = [
  { label: "Population", value: "283.5m", sub: "4th in the world", source: "World Bank WDI, 2024" },
  { label: "GDP, nominal", value: "$1.40tn", sub: "16th largest economy", source: "World Bank WDI, 2024" },
  { label: "GDP per capita", value: "$4,933", sub: "PPP: about $16,472", source: "World Bank, 2024" },
  { label: "Real GDP growth", value: "5.03%", sub: "BPS, 2024", source: "BPS-Statistics Indonesia, 2024" },
  { label: "Inflation (avg)", value: "2.5%", sub: "period average CPI", source: "World Bank WDI, 2024" },
  { label: "Unemployment", value: "4.91%", sub: "August 2024", source: "BPS (Sakernas), 2024" },
  { label: "Poverty rate", value: "8.57%", sub: "September 2024", source: "BPS (Susenas), 2024" },
  { label: "Trade surplus", value: "$31.0bn", sub: "exports $264.7bn, imports $233.7bn", source: "World Bank / Bank Indonesia, 2024" },
  { label: "Life expectancy", value: "71.3 yrs", sub: "women 73.4, men 69.2", source: "World Bank WDI, 2024" },
  { label: "Urban population", value: "58.8%", sub: "about 167m people", source: "UN WPP 2024" },
  { label: "Median age", value: "30.1 yrs", sub: "fertility 2.11 births/woman", source: "UN WPP 2024" },
  { label: "Provinces", value: "38", sub: "17,000+ islands, capital Jakarta", source: "BPS, mid-2024" },
];

// Age structure, 2024 (UN World Population Prospects 2024).
export const AGE_2024 = [
  { group: "0–14 years", share: 24.6, note: "Children" },
  { group: "15–64 years", share: 68.1, note: "Working age" },
  { group: "65+ years", share: 7.3, note: "Older adults" },
];

// GDP by sector, 2024 — approximate shares of GDP (BPS / World Bank).
export const SECTORS_2024 = [
  { sector: "Manufacturing", share: 19.0 },
  { sector: "Wholesale & retail trade", share: 12.9 },
  { sector: "Agriculture, forestry & fishing", share: 11.9 },
  { sector: "Construction", share: 10.1 },
  { sector: "Mining & quarrying", share: 8.4 },
  { sector: "All other sectors", share: 37.7 },
];

// Top export product groups, 2024 (CEPII BACI, shares of goods exports).
export const EXPORT_PRODUCTS_2024 = [
  { product: "Mineral fuels & oils", share: 20.8 },
  { product: "Animal & vegetable fats and oils", share: 11.7 },
  { product: "Iron & steel", share: 8.6 },
  { product: "Electrical machinery", share: 6.4 },
  { product: "Machinery & mechanical appliances", share: 5.9 },
  { product: "All other products", share: 46.6 },
];

// Top export destinations, 2024 (no values: ranking only, CEPII BACI / BPS).
export const EXPORT_PARTNERS_2024 = [
  "China", "United States", "Japan", "India", "Singapore",
  "Malaysia", "South Korea", "Philippines", "Thailand", "Viet Nam",
];

// Provinces: mid-2024 population (BPS, millions) and land area (km², BPS).
// 12 largest by population; density is computed from these two figures.
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", island: "Java", pop: 50.35, area: 37045 },
  { name: "East Java", capital: "Surabaya", island: "Java", pop: 41.81, area: 47803 },
  { name: "Central Java", capital: "Semarang", island: "Java", pop: 37.89, area: 34337 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", pop: 15.59, area: 72461 },
  { name: "Banten", capital: "Serang", island: "Java", pop: 11.83, area: 9662 },
  { name: "Jakarta", capital: "Jakarta", island: "Java", pop: 10.68, area: 661 },
  { name: "South Sulawesi", capital: "Makassar", island: "Sulawesi", pop: 9.46, area: 45330 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatra", pop: 9.42, area: 35376 },
  { name: "South Sumatra", capital: "Palembang", island: "Sumatra", pop: 8.84, area: 91592 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", pop: 6.73, area: 89936 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", pop: 5.84, area: 42120 },
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", pop: 5.55, area: 56835 },
];

// Indicator catalogue for search (name, route, description, source).
export const INDICATORS = [
  { name: "Population", route: "#/population", desc: "Total population 2020–2024 and age structure", source: "World Bank WDI" },
  { name: "GDP, nominal", route: "#/economy", desc: "Gross domestic product in current US dollars", source: "World Bank WDI" },
  { name: "GDP per capita", route: "#/economy", desc: "GDP per person, nominal and PPP", source: "World Bank" },
  { name: "Real GDP growth", route: "#/economy", desc: "Annual real GDP growth, 2020–2024", source: "BPS" },
  { name: "Inflation", route: "#/economy", desc: "Consumer price inflation, period average", source: "World Bank WDI" },
  { name: "Unemployment rate", route: "#/economy", desc: "Open unemployment, August round", source: "BPS (Sakernas)" },
  { name: "Poverty rate", route: "#/economy", desc: "Share below the national poverty line", source: "BPS (Susenas)" },
  { name: "Life expectancy", route: "#/population", desc: "Life expectancy at birth, 71.3 years in 2024", source: "World Bank WDI" },
  { name: "Urban population", route: "#/population", desc: "Share of people living in urban areas", source: "UN WPP 2024" },
  { name: "Median age", route: "#/population", desc: "Median age and fertility", source: "UN WPP 2024" },
  { name: "Exports", route: "#/trade", desc: "Merchandise exports and top products", source: "World Bank WDI" },
  { name: "Imports", route: "#/trade", desc: "Merchandise imports", source: "World Bank WDI" },
  { name: "Trade balance", route: "#/trade", desc: "Goods trade surplus, $31.0bn in 2024", source: "World Bank / Bank Indonesia" },
  { name: "Provinces", route: "#/regions", desc: "Population, area and density of the 12 largest provinces", source: "BPS, mid-2024" },
  { name: "GDP by sector", route: "#/economy", desc: "Manufacturing, trade, agriculture and more", source: "BPS / World Bank" },
  { name: "Age structure", route: "#/population", desc: "Shares aged 0–14, 15–64 and 65+", source: "UN WPP 2024" },
];

export const SOURCES = [
  { publisher: "BPS-Statistics Indonesia", what: "GDP growth, unemployment (Sakernas), poverty (Susenas), provincial populations", site: "bps.go.id" },
  { publisher: "World Bank — World Development Indicators", what: "Population, GDP, GDP per capita, inflation, life expectancy, merchandise trade", site: "data.worldbank.org" },
  { publisher: "World Bank MFMOD", what: "GDP per capita series and 2024 average exchange rate (Rp 16,000/US$)", site: "worldbank.org" },
  { publisher: "Bank Indonesia", what: "2024 trade balance: US$31.04bn surplus (BPS data)", site: "bi.go.id" },
  { publisher: "United Nations — World Population Prospects 2024", what: "Age structure, median age (30.1), fertility (2.11), urban share (58.8%)", site: "population.un.org" },
  { publisher: "CEPII BACI", what: "Top export product shares and destination ranking, 2024", site: "cepii.fr" },
];

export const EXCHANGE_RATE_2024 = 16000; // Rp per US$, 2024 average (World Bank MFMOD)
