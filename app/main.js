// main.js — router, shared state and control wiring for NusaData.
// Hash routes: #/ overview · #/economy · #/population · #/regions · #/trade
// #/methodology · #/search?q=…  State: year, chart type, region filters.
import { viewOverview, viewEconomy, viewPopulation, viewRegions, viewTrade, viewMethodology, viewSearch } from "./views.js";
import { EXCHANGE_RATE_2024 } from "./data.js";

const root = document.getElementById("view");
const state = { year: 2024, chart: "bar", island: "", sort: "pop", q: "" };
let searchQuery = "";

const ROUTES = {
  "/": viewOverview,
  "/economy": viewEconomy,
  "/population": viewPopulation,
  "/regions": viewRegions,
  "/trade": viewTrade,
  "/methodology": viewMethodology,
  "/search": viewSearch,
};

function parseHash() {
  const raw = location.hash.replace(/^#/, "") || "/";
  const [path, query] = raw.split("?");
  const params = new URLSearchParams(query || "");
  return { path: path === "" ? "/" : path, q: params.get("q") || "" };
}

function render() {
  const { path, q } = parseHash();
  state.q = q;
  searchQuery = q;
  const view = ROUTES[path] || viewOverview;
  root.innerHTML = view(state);
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + path);
  });
  const box = document.getElementById("site-search");
  if (box && box.value !== searchQuery) box.value = searchQuery;
  wire();
  window.scrollTo(0, 0);
}

function fmtUSD(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

function wire() {
  // Year selector (overview + any page that has one).
  const yearSel = document.getElementById("year");
  if (yearSel) yearSel.addEventListener("change", () => { state.year = Number(yearSel.value); render(); });

  // Bar/line toggles.
  document.querySelectorAll(".chartbox .toggle button").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.chart = btn.dataset.type;
      render();
    });
  });

  // Region controls.
  const island = document.getElementById("island");
  if (island) island.addEventListener("change", () => { state.island = island.value; render(); });
  const sort = document.getElementById("sort");
  if (sort) sort.addEventListener("change", () => { state.sort = sort.value; render(); });
  const provQ = document.getElementById("prov-q");
  if (provQ) {
    provQ.addEventListener("input", () => { state.q = provQ.value; render(); });
    provQ.focus();
    provQ.setSelectionRange(provQ.value.length, provQ.value.length);
  }
  // Sortable table headers.
  document.querySelectorAll("th[data-sort]").forEach((th) => {
    th.style.cursor = "pointer";
    th.addEventListener("click", () => { state.sort = th.dataset.sort; render(); });
  });

  // Growth projector.
  const base = document.getElementById("calc-base");
  const rate = document.getElementById("calc-rate");
  const years = document.getElementById("calc-years");
  const out = document.getElementById("calc-out");
  function project() {
    if (!base || !out) return;
    const b = Number(base.value) || 0, r = Number(rate.value) || 0, n = Number(years.value) || 0;
    const future = b * Math.pow(1 + r / 100, n);
    out.textContent = `At ${r}% a year for ${n} year(s), ${fmtUSD(b)} per person becomes ${fmtUSD(future)} per person. (Compound growth; illustration only, not a forecast.)`;
  }
  [base, rate, years].forEach((el) => el && el.addEventListener("input", project));
  project();

  // Rupiah / dollar converter (fixed stated 2024 average rate).
  const idr = document.getElementById("fx-idr");
  const usd = document.getElementById("fx-usd");
  const fxOut = document.getElementById("fx-out");
  if (idr && usd && fxOut) {
    idr.addEventListener("input", () => {
      const v = Number(idr.value) || 0;
      usd.value = Math.round(v / EXCHANGE_RATE_2024);
      fxOut.textContent = `Rp ${v.toLocaleString("en-US")} = ${fmtUSD(v / EXCHANGE_RATE_2024)} at Rp ${EXCHANGE_RATE_2024.toLocaleString("en-US")} per US$ (2024 average).`;
    });
    usd.addEventListener("input", () => {
      const v = Number(usd.value) || 0;
      idr.value = Math.round(v * EXCHANGE_RATE_2024);
      fxOut.textContent = `${fmtUSD(v)} = Rp ${(v * EXCHANGE_RATE_2024).toLocaleString("en-US")} at Rp ${EXCHANGE_RATE_2024.toLocaleString("en-US")} per US$ (2024 average).`;
    });
  }
}

// Site search in the header.
const searchBox = document.getElementById("site-search");
const searchForm = document.getElementById("site-search-form");
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    location.hash = "#/search?q=" + encodeURIComponent(searchBox.value.trim());
  });
}

window.addEventListener("hashchange", render);
render();
