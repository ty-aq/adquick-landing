/* =====================================================================
 * AdQuick × Analytics landing — interactive layer.
 *
 * - Leaflet (Carto Light tiles) map with 25 Hwy 101 billboards
 * - Live KPI strip + filterable sidebar
 * - Chart.js: audience indexing, daily impressions, cross-media CPM
 *
 * Depends on data.js (BOARDS, FORMAT_COLORS, INDEXES, DAILY_*, MEDIA_CPM…)
 * ===================================================================== */

const $ = (sel) => document.querySelector(sel);
const fmtN = (n) =>
  n >= 1e6 ? (n / 1e6).toFixed(1) + "M" :
  n >= 1e3 ? (n / 1e3).toFixed(0) + "K" : String(n);
const fmt$ = (n) => "$" + Math.round(n).toLocaleString();

const state = { format: "all", selectedId: null };

// ── 1. Map ────────────────────────────────────────────────────────
const map = L.map("map", { zoomControl: true, attributionControl: true })
  .setView([37.55, -122.15], 10);

L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
  attribution: '&copy; <a href="https://carto.com/">CARTO</a> · &copy; OpenStreetMap',
  subdomains: "abcd",
  maxZoom: 19,
}).addTo(map);

const markersById = new Map();
function makeMarker(b) {
  const icon = L.divIcon({
    className: "bb-marker",
    html: `<div style="width:12px;height:12px;border-radius:50%;
      background:${FORMAT_COLORS[b.fmt]};border:2px solid #fff;
      box-shadow:0 1px 3px rgba(0,0,0,0.3);"></div>`,
    iconSize: [16, 16], iconAnchor: [8, 8],
  });
  const m = L.marker([b.lat, b.lng], { icon });
  m.bindPopup(`
    <strong>${b.adv === "Available" ? b.code : b.adv}</strong>
    ${b.fmt} ${b.sz} · ${b.dir}<br>
    ${b.city} — ${b.cross}<br>
    <span style="color:#888">${fmtN(b.imp)} impr/mo · $${b.cpm.toFixed(2)} CPM</span>
  `);
  m.on("click", () => selectBoard(b.id));
  return m;
}
BOARDS.forEach((b) => {
  const m = makeMarker(b);
  m.addTo(map);
  markersById.set(b.id, m);
});

// ── 2. KPI strip + sidebar ────────────────────────────────────────
function filterBoards() {
  return BOARDS.filter((b) => state.format === "all" || b.fmt === state.format);
}

function renderKPI(rows) {
  const totalImp = rows.reduce((s, b) => s + b.imp, 0);
  const wtdCPM = totalImp ? rows.reduce((s, b) => s + b.cpm * b.imp, 0) / totalImp : 0;
  const avgReach = rows.length ? rows.reduce((s, b) => s + b.reach, 0) / rows.length : 0;
  const avgFreq = rows.length ? rows.reduce((s, b) => s + b.freq, 0) / rows.length : 0;
  const avgADT  = rows.length ? rows.reduce((s, b) => s + b.adt, 0) / rows.length : 0;
  const totalRev = rows.reduce((s, b) => s + b.rate, 0);

  $("#previewKpis").innerHTML = `
    <div class="kpi"><div class="kpi-val">${fmtN(totalImp)}</div><div class="kpi-lbl">Monthly Impr</div></div>
    <div class="kpi"><div class="kpi-val good">$${wtdCPM.toFixed(2)}</div><div class="kpi-lbl">Wtd CPM</div></div>
    <div class="kpi"><div class="kpi-val">${avgReach.toFixed(0)}%</div><div class="kpi-lbl">Avg Reach</div></div>
    <div class="kpi"><div class="kpi-val">${avgFreq.toFixed(1)}x</div><div class="kpi-lbl">Frequency</div></div>
    <div class="kpi"><div class="kpi-val">${fmtN(avgADT)}</div><div class="kpi-lbl">Avg ADT</div></div>
    <div class="kpi"><div class="kpi-val">${fmt$(totalRev)}</div><div class="kpi-lbl">Monthly Rev</div></div>
  `;
}

function renderCards(rows) {
  $("#sideCount").textContent = rows.length;
  const list = $("#cardList");
  list.innerHTML = "";
  rows.forEach((b) => {
    const row = document.createElement("div");
    row.className = "card-row" + (state.selectedId === b.id ? " active" : "");
    row.innerHTML = `
      <div class="card-mark" style="background:${FORMAT_COLORS[b.fmt]}"></div>
      <div class="card-body">
        <div class="card-adv">${b.adv === "Available" ? b.code : b.adv}</div>
        <div class="card-loc">${b.city} · ${b.cross} · ${b.fmt} ${b.dir}</div>
        <div class="card-stats">
          <span><b>${fmtN(b.imp)}</b> impr</span>
          <span><b>$${b.cpm.toFixed(2)}</b> CPM</span>
          <span><b>${b.reach}%</b> reach</span>
        </div>
      </div>
    `;
    row.onclick = () => selectBoard(b.id);
    list.appendChild(row);
  });
}

function selectBoard(id) {
  state.selectedId = state.selectedId === id ? null : id;
  const b = BOARDS.find((x) => x.id === id);
  if (b && state.selectedId) {
    map.setView([b.lat, b.lng], 12, { animate: true });
    markersById.get(b.id)?.openPopup();
  }
  render();
}

function render() {
  const rows = filterBoards();
  renderKPI(rows);
  renderCards(rows);
  const visible = new Set(rows.map((b) => b.id));
  markersById.forEach((m, id) => {
    const has = map.hasLayer(m);
    if (visible.has(id) && !has) m.addTo(map);
    if (!visible.has(id) && has) map.removeLayer(m);
  });
}

$("#fmtSelect").addEventListener("change", (e) => {
  state.format = e.target.value;
  render();
});

// ── 3. Charts ────────────────────────────────────────────────────
Chart.defaults.font.family = '"DM Sans", system-ui, sans-serif';
Chart.defaults.font.size = 11;
Chart.defaults.color = "#3D4A5F";
Chart.defaults.borderColor = "#F0F1F4";

let chartIndex, chartDaily, chartCPM;

function buildCharts() {
  chartIndex = new Chart($("#chartIndex"), {
    type: "bar",
    data: {
      labels: INDEXES.map((i) => i.label),
      datasets: [{
        label: "Index vs US",
        data: INDEXES.map((i) => i.idx),
        backgroundColor: INDEXES.map((i) =>
          i.idx >= 200 ? "#1F8A65" :
          i.idx >= 150 ? "#4A90E2" : "#7B64B8"),
        borderRadius: 4,
      }],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          suggestedMin: 0, suggestedMax: 260,
          grid: {
            color: (ctx) => ctx.tick.value === 100 ? "#0F1B2C44" : "#F0F1F4",
            lineWidth: (ctx) => ctx.tick.value === 100 ? 1.5 : 1,
          },
        },
        y: { ticks: { font: { size: 11 } } },
      },
    },
  });

  chartDaily = new Chart($("#chartDaily"), {
    type: "line",
    data: {
      labels: DAILY_DATES,
      datasets: [{
        label: "Daily impressions (M)",
        data: DAILY_IMP,
        borderColor: "#C85898",
        backgroundColor: "rgba(200,88,152,0.15)",
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { callback: (v) => v + "M" } },
        x: { ticks: { maxRotation: 0, autoSkip: true, autoSkipPadding: 12 } },
      },
    },
  });

  chartCPM = new Chart($("#chartCPM"), {
    type: "bar",
    data: {
      labels: MEDIA_CPM.map((m) => m.m),
      datasets: [{
        label: "CPM ($)",
        data: MEDIA_CPM.map((m) => m.v),
        backgroundColor: MEDIA_CPM.map((m) =>
          m.m.includes("101") ? "#4A90E2" : "#D6DCE3"),
        borderRadius: 4,
      }],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { ticks: { callback: (v) => "$" + v } } },
    },
  });
}

// ── 4. Boot ──────────────────────────────────────────────────────
render();

// Charts only render when their wrappers have layout — lazy-build
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      requestAnimationFrame(() => requestAnimationFrame(buildCharts));
      obs.disconnect();
    }
  });
}, { rootMargin: "200px 0px" });

const featSection = document.querySelector(".features");
if (featSection) obs.observe(featSection);
else buildCharts();
