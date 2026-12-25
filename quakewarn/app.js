"use strict";
const API = "https://earthquake.usgs.gov/";
const DAY = 86400, REFRESH_MS = 60000;
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem("qw-" + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem("qw-" + k, JSON.stringify(v)); } catch { /* full or blocked */ } }
};

// ?at=2025-02-05 shows a past week instead of the live one
const atParam = new URLSearchParams(location.search).get("at");
const at = /^\d{4}-\d{2}-\d{2}$/.test(atParam || "") && Date.parse(atParam + "T00:00:00Z") < Date.now()
  ? Date.parse(atParam + "T00:00:00Z") / 1000 : null;
const now = () => at || Date.now() / 1000;

let quakes = [], episodes = [], detector = null, bigQuakes = null, bigFetched = 0;
let here = null, updated = 0, problem = "", known = null, selected = null, detectorError = "";

/* ---------- map ---------- */
const map = L.map("map", { worldCopyJump: true, minZoom: 2, preferCanvas: true, zoomControl: false }).setView([20, 10], 2);
L.control.zoom({ position: "topright" }).addTo(map);
L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 12, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> | Quakes: USGS'
}).addTo(map);
const regionLayer = L.layerGroup().addTo(map), quakeLayer = L.layerGroup().addTo(map);
const legend = L.control({ position: "bottomright" });
legend.onAdd = () => {
  const d = el("div", "legend");
  for (const [v, t, ring] of [["--hour", "Last hour"], ["--day", "Last 24 hours"], ["--week", "Older"], ["--swarm", "Unusual swarm", 1], ["--after", "Aftershocks", 1]]) {
    const row = el("div"), i = el("i", ring && "ring");
    i.style[ring ? "borderColor" : "background"] = `var(${v})`;
    row.append(i, t); d.append(row);
  }
  return d;
};
legend.addTo(map);

/* ---------- text helpers ---------- */
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
function ago(t) {
  const s = Math.max(0, now() - t);
  if (s < 90) return "just now";
  if (s < 5400) return `${Math.round(s / 60)} min ago`;
  if (s < 36 * 3600) return `${plural(Math.round(s / 3600), "hour")} ago`;
  return `${plural(Math.round(s / DAY), "day")} ago`;
}
const when = t => new Date(t * 1000).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });
const ageClass = t => now() - t < 3600 ? "hour" : now() - t < DAY ? "day" : "week";
const region = p => (p || "Unknown location").replace(/^.*? km [NSEW]+ of /, "").replace(/^\d{4} (.*) Earthquake$/i, "$1");
function normally(perWeek) {
  if (perWeek <= 0.0025) return "fewer than 1 in ten years";
  for (const [f, unit] of [[1, "week"], [4.35, "month"], [52.2, "year"]]) if (perWeek * f >= 0.95) return `about ${Math.round(perWeek * f)} per ${unit}`;
  return `about 1 every ${Math.max(2, Math.round(1 / (perWeek * 52.2)))} years`;
}

/* ---------- data ---------- */
async function getJSON(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(45000) });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}
const parse = g => g.features.filter(f => f.properties.type === "earthquake" && f.properties.mag != null).map(f => ({
  id: f.id, t: f.properties.time / 1000, mag: Math.round(f.properties.mag * 10) / 10, place: f.properties.place || "",
  lon: f.geometry.coordinates[0], lat: f.geometry.coordinates[1], depth: f.geometry.coordinates[2]
})).sort((a, b) => a.t - b.t);
const query = (from, to, mag) => getJSON(`${API}fdsnws/event/1/query?format=geojson&eventtype=earthquake&minmagnitude=${mag}` +
  `&starttime=${new Date(from * 1000).toISOString().slice(0, 19)}&endtime=${new Date(to * 1000).toISOString().slice(0, 19)}`).then(parse);

// Large quakes from before this week decide whether activity is an aftershock sequence.
// A quake below M6 only matters for about a month, so older ones are not requested.
async function loadBig() {
  if (bigQuakes && (at || Date.now() - bigFetched < 6 * 3600e3)) return;
  const n = now(), [old, fresh] = await Promise.all([query(n - 807 * DAY, n - 40 * DAY, 6), query(n - 40 * DAY, n, 5.5)]);
  bigQuakes = [...old, ...fresh]; bigFetched = Date.now();
  if (!at) store.set("big", { bigQuakes, bigFetched });
}

let busy = false;
async function refresh() {
  if (busy) return;
  busy = true;
  try {
    const [q, big] = await Promise.allSettled([
      at ? query(at - 7 * DAY, at, 2.5) : getJSON(API + "earthquakes/feed/v1.0/summary/2.5_week.geojson").then(parse), loadBig()]);
    if (q.status === "fulfilled") {
      quakes = q.value; updated = Date.now(); problem = "";
      if (!at) store.set("quakes", { quakes, updated });
    } else problem = navigator.onLine ? "USGS data is not reachable right now" : "You are offline";
    if (big.status === "rejected" && !bigQuakes) problem ||= "Older large quakes could not be loaded, so aftershocks may be shown as swarms";
    analyse(); draw();
  } finally { busy = false; }
}

function analyse() {
  if (!detector) return;
  const n = now(), week = quakes.filter(q => q.t > n - 7 * DAY && q.t <= n);
  const from = week.length ? week[0].t : n;
  episodes = detector.detect(week, (bigQuakes || []).filter(b => b.t < from && b.t < n - 6.9 * DAY))
    .map(ep => ({ ...ep, info: detector.describe(ep, week, n) })).filter(ep => ep.info.quakes.length)
    .sort((a, b) => (a.label === "swarm" ? 0 : 1) - (b.label === "swarm" ? 0 : 1) || b.last - a.last);
  episodes.forEach(ep => { ep.name = region(ep.info.largest.place); });
  if (selected) selected = episodes.find(ep => overlaps(ep, selected)) || null;
  if (!at && updated && !problem) notifyNew();
}
const overlaps = (a, b) => [...a.nodes].some(n => (b.nodes.has ? b.nodes.has(n) : b.nodes.includes(n)));

/* ---------- alerts while the page is open ---------- */
function notifyNew() {
  const cutoff = now() - 14 * DAY, before = known;
  known = (known || []).filter(k => k.last > cutoff);
  const fresh = [];
  for (const ep of episodes) {
    const k = known.find(x => overlaps(ep, x));
    if (!k) { known.push({ nodes: [...ep.nodes], last: ep.last, level: ep.topLevel }); fresh.push([ep, false]); continue; }
    if (ep.topLevel >= 3 * k.level) { k.level = ep.topLevel; fresh.push([ep, true]); }
    k.nodes = [...new Set([...k.nodes, ...ep.nodes])]; k.last = Math.max(k.last, ep.last);
  }
  store.set("known", known);
  if (!before || !$("alerts").checked || !fresh.length) return; // the first visit is not news
  const [ep, more] = fresh[0];
  const title = more ? `Activity is increasing: ${ep.name}` : `${ep.label === "swarm" ? "Unusual activity" : "Aftershocks"}: ${ep.name}`;
  const text = `${plural(ep.info.n7, "quake")} in 7 days, normally ${normally(ep.info.rate)}.` + (fresh.length > 1 ? ` And ${plural(fresh.length - 1, "more region")}.` : "");
  toast(`${title}. ${text}`, () => selectEpisode(ep));
  beep();
  try { if (Notification.permission === "granted") new Notification(title, { body: text + " This is not a prediction." }); } catch { /* not supported here */ }
}
let toastTimer;
function toast(text, onclick) {
  const t = $("toast"); t.textContent = text; t.hidden = false;
  t.onclick = () => { t.hidden = true; onclick && onclick(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 20000);
}
let audio;
function beep() {
  try {
    audio ||= new AudioContext(); audio.resume();
    [0, 0.25].forEach(d => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d;
      o.frequency.value = 660; g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.2);
    });
  } catch { /* no sound available */ }
}

/* ---------- drawing ---------- */
const filtered = () => {
  const m = +$("f-mag").value, d = +$("f-time").value, r = here ? +$("f-dist").value : 0, n = now();
  return quakes.filter(q => q.mag >= m && q.t > n - d * DAY && (!r || QuakeDetector.km(here[0], here[1], q.lat, q.lon) <= r));
};
const copies = [-360, 0, 360]; // so nothing is cut off at the date line

function draw() { drawStatus(); drawQuakes(); drawEpisodes(); }

function drawStatus() {
  const s = $("status");
  s.className = problem ? "bad" : "";
  if (at) s.textContent = problem || `${plural(quakes.length, "quake")} of M2.5+ in this week`;
  else s.textContent = problem ? problem + (updated ? `. Showing data from ${when(updated / 1000)}` : "") : `Live from USGS, updated ${new Date(updated).toLocaleTimeString([], { timeStyle: "short" })}`;
}

function popup(q) {
  const d = el("div", "popup"), dl = el("dl");
  d.append(el("h3", "", `M ${q.mag.toFixed(1)}, ${q.place || "unknown location"}`));
  const rows = [["Time", `${when(q.t)} (${ago(q.t)})`], ["Depth", q.depth == null ? "unknown" : `${Math.round(q.depth)} km`], ["Position", `${q.lat.toFixed(2)}, ${q.lon.toFixed(2)}`]];
  if (here) rows.push(["From you", `${Math.round(QuakeDetector.km(here[0], here[1], q.lat, q.lon))} km`]);
  for (const [k, v] of rows) dl.append(el("dt", "", k), el("dd", "", v));
  const a = el("a", "", "Details at USGS"); a.href = `${API}earthquakes/eventpage/${encodeURIComponent(q.id)}`; a.target = "_blank"; a.rel = "noopener";
  d.append(dl, a);
  return d;
}

// Not tied to a map dot, so it stays open when the dots are redrawn every minute
const openQuake = (q, shift) => L.popup({ maxWidth: 260 }).setLatLng([q.lat, q.lon + shift]).setContent(popup(q)).openOn(map);

function drawQuakes() {
  const list = filtered();
  quakeLayer.clearLayers();
  const colour = { hour: css("--hour"), day: css("--day"), week: css("--week") };
  for (const q of list) for (const c of copies)
    L.circleMarker([q.lat, q.lon + c], { radius: Math.max(3, 1.7 ** (q.mag - 1.6)), color: "#fff", weight: 1, fillColor: colour[ageClass(q.t)], fillOpacity: 0.8 })
      .on("click", () => openQuake(q, c)).addTo(quakeLayer);
  const top = list.reduce((a, b) => (!a || b.mag > a.mag ? b : a), null);
  $("summary").textContent = list.length ? `${plural(list.length, "quake")}, largest M ${top.mag.toFixed(1)}${list.length > 300 ? ". The list shows the latest 300." : ""}` : "No quakes match these filters.";
  $("quakes").replaceChildren(...list.slice(-300).reverse().map(q => {
    const li = el("li"), b = el("button"), t = el("span");
    t.append(q.place || "Unknown location", el("small", "", `${ago(q.t)}, ${q.depth == null ? "depth unknown" : Math.round(q.depth) + " km deep"}`));
    b.append(el("span", "mag " + ageClass(q.t), q.mag.toFixed(1)), t);
    b.onclick = () => { map.setView([q.lat, q.lon], Math.max(map.getZoom(), 6), { animate: false }); openQuake(q, 0); };
    li.append(b); return li;
  }));
  drawRegions();
}

function circleOf(ep) { // centre and size of the affected area, safe across the date line
  const qs = ep.info.quakes, lon0 = qs[0].lon, wrap = x => ((x - lon0 + 540) % 360) - 180 + lon0;
  const lat = qs.reduce((s, q) => s + q.lat, 0) / qs.length, lon = qs.reduce((s, q) => s + wrap(q.lon), 0) / qs.length;
  return { lat, lon, r: Math.max(100, 30 + Math.max(...qs.map(q => QuakeDetector.km(lat, lon, q.lat, q.lon)))) };
}

function selectEpisode(ep) {
  selected = ep; showTab("unusual"); drawEpisodes();
  const c = circleOf(ep), d = c.r / 111, w = d / Math.max(0.1, Math.cos(c.lat * Math.PI / 180));
  if ($("f-time").value !== "7") { $("f-time").value = "7"; drawQuakes(); }
  map.fitBounds([[c.lat - d, c.lon - w], [c.lat + d, c.lon + w]], { padding: [30, 30], maxZoom: 8 });
}

function drawEpisodes() {
  drawRegions();
  $("count").textContent = episodes.length ? `(${episodes.length})` : "";
  if (detectorError || !detector || !updated) {
    $("episodes").replaceChildren(el("p", "empty", detectorError || (updated || !problem ? "Loading…" : "No data yet.")));
    return;
  }
  if (!episodes.length) $("episodes").replaceChildren(el("p", "empty", "No region is unusually active right now."));
  else $("episodes").replaceChildren(...episodes.map(ep => {
    const i = ep.info, b = el("button", `episode ${ep.label}${ep === selected ? " on" : ""}`), quiet = now() - i.quakes[0].t > 2 * DAY;
    const kind = ep.label === "swarm" ? "Unusual swarm" : `Aftershocks of M ${Math.max(ep.main.mag, i.largest.mag).toFixed(1)}`;
    b.append(el("div", "kind", kind + (quiet ? ", now quiet" : "")), el("h2", "", ep.name),
      el("p", "", `${plural(i.n7, "quake")} in 7 days, ${i.n24} in the last 24 hours. Normally ${normally(i.rate)}.`),
      el("p", "dim", `Counts M${i.mc.toFixed(1)}+ within 100 km. Largest M ${i.largest.mag.toFixed(1)}, latest ${ago(i.quakes[0].t)}.`));
    b.onclick = () => selectEpisode(ep);
    return b;
  }));
}

function drawRegions() {
  regionLayer.clearLayers();
  for (const ep of episodes) {
    const c = circleOf(ep), colour = css(ep.label === "swarm" ? "--swarm" : "--after");
    // true size when zoomed in, but never too small to notice on the world map
    const px = c.r / (40075 * Math.cos(c.lat * Math.PI / 180) / (256 * 2 ** map.getZoom()));
    for (const k of copies) L.circleMarker([c.lat, c.lon + k], { radius: Math.max(16, px), color: colour, weight: ep === selected ? 4 : 2.5, dashArray: "6 5", fill: false })
      .on("click", () => selectEpisode(ep)).addTo(regionLayer).bringToFront();
  }
}

/* ---------- controls ---------- */
function showTab(name) {
  for (const t of ["unusual", "recent"]) { $(t).hidden = t !== name; $("tab-" + t).setAttribute("aria-selected", t === name); }
}
$("tab-unusual").onclick = () => showTab("unusual");
$("tab-recent").onclick = () => showTab("recent");
$("f-mag").onchange = $("f-time").onchange = drawQuakes;
$("f-dist").onchange = () => {
  if ($("f-dist").value === "0" || here) return drawQuakes();
  const fail = () => { $("f-dist").value = "0"; toast("Your location is not available, so the distance filter is off."); drawQuakes(); };
  if (!navigator.geolocation) return fail();
  navigator.geolocation.getCurrentPosition(p => { here = [p.coords.latitude, p.coords.longitude]; drawQuakes(); }, fail, { timeout: 10000, maximumAge: 600000 });
};
$("alerts").checked = !!store.get("alerts");
$("alerts").onchange = async () => {
  const on = $("alerts").checked; store.set("alerts", on);
  if (!on) return;
  beep();
  let ok = false;
  try { ok = (await Notification.requestPermission()) === "granted"; } catch { /* not supported */ }
  toast(ok ? "Alerts are on while this page is open." : "Alerts will appear on this page with a sound. System notifications are not allowed.");
};
map.on("zoomend", drawRegions);
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);

/* ---------- start ---------- */
if (at) {
  $("f-time").value = "7"; $("replay").hidden = false; $("alerts").parentElement.hidden = true;
  $("replay").append(`Past week ending ${new Date(at * 1000).toLocaleDateString([], { dateStyle: "long", timeZone: "UTC" })}. `);
  const a = el("a", "", "Back to live"); a.href = location.pathname; $("replay").append(a);
} else {
  known = store.get("known");
  const q = store.get("quakes"), b = store.get("big");
  if (b) ({ bigQuakes, bigFetched } = b);
  if (q) { ({ quakes, updated } = q); draw(); }
}
fetch("data/baseline.json").then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(b => { detector = QuakeDetector.createDetector(b); })
  .catch(() => { detectorError = "The file with normal quake rates could not be loaded, so unusual activity can't be shown."; })
  .then(refresh);
if (!at) {
  setInterval(refresh, REFRESH_MS);
  addEventListener("online", refresh);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - updated > REFRESH_MS) refresh(); });
}
