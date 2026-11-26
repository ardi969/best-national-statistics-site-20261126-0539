# NusaData — Indonesia in Numbers

![Make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)
![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardi969/best-national-statistics-site-20261126-0539/rank.svg)
![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ardi969/best-national-statistics-site-20261126-0539/reward.svg)

A national statistics site for **Indonesia** — population, economy, regions and trade, 2020–2024 — built for the [make.fun bounty "Make the best national statistics site"](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

Every figure is real and sourced on the page where it appears: BPS-Statistics Indonesia, the World Bank (World Development Indicators), Bank Indonesia, the UN World Population Prospects 2024 and CEPII BACI. Figures were checked 26 November 2026.

What it does:

- **Overview** — headline cards for the selected year, GDP and population charts, and a 2024 at-a-glance grid.
- **Economy** — GDP, GDP per capita, growth, inflation, unemployment and poverty series with bar/line chart toggles, GDP by sector, and a working calculator (growth projector + rupiah–US dollar converter at the stated 2024 average rate).
- **Population & Demographics** — age structure, median age, life expectancy and urban share.
- **Regions** — the 12 largest provinces with a sortable, filterable table (population, area, density) and a ranking chart.
- **Trade** — exports, imports, trade balance, top export products and destinations.
- **Methodology & Sources** — publishers, definitions, limits, and a searchable indicator catalogue.
- Site-wide search across all indicators; year selector (2020–2024); charts drawn as inline SVG from the data — no libraries, no network requests, no external fonts.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>.

## Files

- `app/index.html`, `app/style.css` — page shell and original design
- `app/data.js` — all figures, with source and year for each
- `app/charts.js` — inline-SVG bar, line, ranked-bar and donut charts
- `app/views.js` — one render function per route
- `app/main.js` — hash router, state and control wiring

Built with Muse for the make.fun competition: https://make.fun/?ref=yzvtd2k7
