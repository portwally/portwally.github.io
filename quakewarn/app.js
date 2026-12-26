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
let small = [], smallFetched = 0, smallProblem = false; // all sizes from USGS and EMSC, only loaded when needed
let here = null, hereDot = null, updated = 0, problem = "", known = null, selected = null, detectorError = "";

/* ---------- map ---------- */
const narrow = () => $("map").clientWidth < 600; // a phone may zoom out one step further, to see most of the world
const map = L.map("map", { worldCopyJump: true, minZoom: narrow() ? 1 : 2, maxZoom: 12, preferCanvas: true, zoomControl: false }).setView([20, 10], narrow() ? 1 : 2);
map.on("resize", () => map.setMinZoom(narrow() ? 1 : 2));
L.control.zoom({ position: "topright" }).addTo(map);
map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>').addAttribution("Quakes: USGS, EMSC").addAttribution("Plates: Bird 2003");
const darkMode = matchMedia("(prefers-color-scheme: dark)");
const basemap = addBasemap(map, darkMode.matches);
map.createPane("plates").style.zIndex = 350; // under the dots
map.createPane("pulse").style.zIndex = 390;
const plateLayer = L.layerGroup().addTo(map), pulseLayer = L.layerGroup().addTo(map);
const regionLayer = L.layerGroup().addTo(map), quakeLayer = L.layerGroup().addTo(map);
const legend = L.control({ position: "bottomright" });
legend.onAdd = () => {
  const d = el("div", "legend");
  for (const [v, t, ring] of [["--hour", "Last hour"], ["--day", "Last 24 hours"], ["--week", "Older"], ["--swarm", "Unusual swarm", 1], ["--after", "Aftershocks", 1], ["--plate", "Plate boundary", 2]]) {
    const row = el("div"), i = el("i", ["", "ring", "line"][ring || 0]);
    i.style[ring === 1 ? "borderColor" : "background"] = `var(${v})`;
    row.append(i, t); d.append(row);
  }
  return d;
};
legend.addTo(map);

const copies = [-360, 0, 360]; // so nothing is cut off at the date line
let plates = [];
function drawPlates() {
  plateLayer.clearLayers();
  for (const c of copies) L.polyline(plates.map(l => l.map(([lat, lon]) => [lat, lon + c])),
    { pane: "plates", interactive: false, color: css("--plate"), weight: 1.1, opacity: 0.6 }).addTo(plateLayer);
}
fetch("data/plates.json").then(r => r.json()).then(p => { plates = p; drawPlates(); }).catch(() => { /* the map works without them */ });

// The first view shows as many of the listed quakes as fit. After that the map is only moved on request.
let viewSet = false;
map.on("dragstart zoomstart keydown", () => { viewSet = true; });
function openingView() {
  const list = filtered();
  if (viewSet || !list.length) return;
  const half = Math.min(180, map.getSize().x / (256 * 2 ** map.getZoom()) * 180 - 8);
  let best = null;
  for (let lon = -180; lon < 180; lon += 5) {
    const off = list.map(q => Math.abs((q.lon - lon + 540) % 360 - 180)), n = off.filter(o => o <= half).length, sum = off.reduce((s, o) => s + o, 0);
    if (!best || n > best.n || (n === best.n && sum < best.sum)) best = { lon, n, sum };
  }
  map.setView([20, best.lon], map.getZoom(), { animate: false });
  viewSet = true;
}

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

// USGS records few small quakes outside the US, so EMSC fills the gaps. This is for the list and map only:
// the unusual-activity check needs one source with even coverage and uses USGS alone.
const titleCase = s => s.toLowerCase().replace(/(^|[\s\-.,(])\p{L}/gu, c => c.toUpperCase()).replace(/ (Of|The|And|Off|Near) /g, c => c.toLowerCase());
const parseEmsc = g => g.features.filter(f => /^[ks]e$/.test(f.properties.evtype) && f.properties.mag != null).map(({ properties: p }) => ({
  id: p.unid, emsc: true, t: Date.parse(p.time) / 1000, mag: Math.round(p.mag * 10) / 10,
  place: titleCase(p.flynn_region || ""), lon: p.lon, lat: p.lat, depth: p.depth
})).sort((a, b) => a.t - b.t);
const needSmall = () => here || +$("f-mag").value < 2.5;
function merge(first, second) { // both time-ordered; the same quake in both lists is kept once
  const out = first.slice();
  let i = 0;
  for (const q of second) {
    while (i < first.length && first[i].t < q.t - 60) i++;
    let same = false;
    for (let k = i; k < first.length && first[k].t <= q.t + 60 && !same; k++)
      same = first[k].id === q.id || QuakeDetector.km(first[k].lat, first[k].lon, q.lat, q.lon) < 150;
    if (!same) out.push(q);
  }
  return out.sort((a, b) => a.t - b.t);
}
async function loadSmall() {
  if (smallFetched && (at || Date.now() - smallFetched < 5 * 60e3)) return;
  smallFetched = Date.now();
  const n = now(), iso = t => new Date(t * 1000).toISOString().slice(0, 19);
  const [us, eu] = await Promise.allSettled([
    at ? query(n - 7 * DAY, n, 1) : getJSON(API + "earthquakes/feed/v1.0/summary/1.0_week.geojson").then(parse),
    getJSON(`https://www.seismicportal.eu/fdsnws/event/1/query?format=json&minmag=1&limit=20000&start=${iso(n - 7 * DAY)}&end=${iso(n)}`).then(parseEmsc)]);
  smallProblem = us.status === "rejected" || eu.status === "rejected";
  if (smallProblem) smallFetched = Date.now() - 4 * 60e3; // try again in a minute
  if (us.status === "fulfilled" || eu.status === "fulfilled") small = merge(us.value || [], eu.value || []);
}

let busy = false;
async function refresh() {
  if (busy) return;
  busy = true;
  try {
    const [q, big] = await Promise.allSettled([
      at ? query(at - 7 * DAY, at, 2.5) : getJSON(API + "earthquakes/feed/v1.0/summary/2.5_week.geojson").then(parse), loadBig(), needSmall() && loadSmall()]);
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
  const list = (needSmall() ? merge(quakes, small) : quakes).filter(q => q.mag >= m && q.t > n - d * DAY);
  if (!here) return list.reverse(); // newest first
  for (const q of list) q.away = distance(q);
  return list.filter(q => !r || q.away <= r).sort((a, b) => a.away - b.away);
};
const distance = q => QuakeDetector.km(here[0], here[1], q.lat, q.lon);
const kmText = d => `${d < 10 ? d.toFixed(1) : Math.round(d).toLocaleString()} km`;
function draw() { drawStatus(); drawQuakes(); drawEpisodes(); openingView(); }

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
  if (here) rows.push(["From you", kmText(distance(q))]);
  for (const [k, v] of rows) dl.append(el("dt", "", k), el("dd", "", v));
  const a = el("a", "", q.emsc ? "Details at EMSC" : "Details at USGS");
  a.href = (q.emsc ? "https://www.seismicportal.eu/eventdetails.html?unid=" : `${API}earthquakes/eventpage/`) + encodeURIComponent(q.id); a.target = "_blank"; a.rel = "noopener";
  d.append(dl, a);
  return d;
}

// Not tied to a map dot, so it stays open when the dots are redrawn every minute
const showQuake = q => { viewSet = true; map.setView([q.lat, q.lon], Math.max(map.getZoom(), 6), { animate: false }); openQuake(q, 0); };
const badge = q => el("span", `mag s${Math.min(6, Math.max(2, Math.floor(q.mag)))} ${ageClass(q.t)}`, q.mag.toFixed(1));
const openQuake = (q, shift) => L.popup({ maxWidth: 260 }).setLatLng([q.lat, q.lon + shift]).setContent(popup(q)).openOn(map);

function drawQuakes() {
  const list = filtered();
  quakeLayer.clearLayers(); pulseLayer.clearLayers();
  const colour = { hour: css("--hour"), day: css("--day"), week: css("--week") };
  for (const q of [...list].sort((a, b) => a.t - b.t)) for (const c of q.mag < 2.5 ? [0] : copies)
    L.circleMarker([q.lat, q.lon + c], { radius: Math.max(3, 1.7 ** (q.mag - 1.6)), color: "#fff", weight: 1, fillColor: colour[ageClass(q.t)], fillOpacity: 0.85 })
      .on("click", () => openQuake(q, c)).addTo(quakeLayer);
  for (const q of list) if (ageClass(q.t) === "hour") for (const c of copies) {
    const size = 2 * Math.max(9, 1.7 ** (q.mag - 1.6) + 4);
    L.marker([q.lat, q.lon + c], { pane: "pulse", interactive: false, keyboard: false, icon: L.divIcon({ className: "pulse", iconSize: [size, size], html: "<i></i>" }) }).addTo(pulseLayer);
  }
  const top = list.reduce((a, b) => (!a || b.mag > a.mag ? b : a), null);
  $("summary").textContent = list.length ? `${plural(list.length, "quake")}, largest M ${top.mag.toFixed(1)}${list.length > 300 ? `. The list shows the ${here ? "nearest" : "latest"} 300.` : ""}` : "No quakes match these filters.";
  if (needSmall() && smallProblem) $("summary").textContent += " Some small quakes could not be loaded.";
  $("quakes").replaceChildren(...list.slice(0, 300).map(q => {
    const li = el("li"), b = el("button"), t = el("span");
    if (here) t.append(el("span", "away", kmText(q.away) + " away"), document.createElement("br"));
    t.append(q.place || "Unknown location", el("small", "", `${ago(q.t)}, ${q.depth == null ? "depth unknown" : Math.round(q.depth) + " km deep"}`));
    b.append(badge(q), t);
    b.onclick = () => showQuake(q);
    li.append(b); return li;
  }));
  drawRegions();
}

function circleOf(ep) { // centre and size of the affected area, safe across the date line
  const qs = ep.info.quakes, lon0 = qs[0].lon, wrap = x => ((x - lon0 + 540) % 360) - 180 + lon0;
  const lat = qs.reduce((s, q) => s + q.lat, 0) / qs.length, lon = qs.reduce((s, q) => s + wrap(q.lon), 0) / qs.length;
  return { lat, lon, r: Math.max(100, 30 + Math.max(...qs.map(q => QuakeDetector.km(lat, lon, q.lat, q.lon)))) };
}

// Nothing unusual: say so, and show the strongest quake of the day for interest
function quietCard() {
  const p = el("p", "empty", "No region is unusually active right now.");
  const top = quakes.filter(q => q.t > now() - DAY && q.t <= now()).reduce((a, b) => (!a || b.mag > a.mag ? b : a), null);
  if (!top) return [p];
  const b = el("button", "strongest"), t = el("span");
  t.append(el("span", "over", "Strongest quake of the last 24 hours"), el("strong", "", top.place || "Unknown location"),
    el("small", "", `${ago(top.t)}, ${top.depth == null ? "depth unknown" : Math.round(top.depth) + " km deep"}`));
  b.append(badge(top), t); b.onclick = () => showQuake(top);
  return [p, b];
}

function selectEpisode(ep) {
  viewSet = true;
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
  if (!episodes.length) $("episodes").replaceChildren(...quietCard());
  else $("episodes").replaceChildren(...episodes.map(ep => {
    const i = ep.info, b = el("button", `episode ${ep.label}${ep === selected ? " on" : ""}`), quiet = now() - i.quakes[0].t > 2 * DAY;
    const kind = ep.label === "swarm" ? "Unusual swarm" : `Aftershocks of M ${Math.max(ep.main.mag, i.largest.mag).toFixed(1)}`;
    b.append(el("div", "kind", kind + (quiet ? ", now quiet" : "")), el("h2", "", ep.name),
      el("p", "", `${plural(i.n7, "quake")} in 7 days, ${i.n24} in the last 24 hours. Normally ${normally(i.rate)}.`),
      el("p", "dim", `Counts M${i.mc.toFixed(1)}+ within 100 km. Largest M ${i.largest.mag.toFixed(1)}, latest ${ago(i.quakes[0].t)}.${here ? ` About ${kmText(Math.min(...i.quakes.map(distance)))} from you.` : ""}`));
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
async function filterChanged() {
  drawQuakes();
  if (needSmall() && !smallFetched) { $("summary").textContent = "Loading small quakes…"; await loadSmall(); drawQuakes(); }
}
$("f-mag").onchange = $("f-time").onchange = $("f-dist").onchange = filterChanged;

async function setHere(pos) { // pos = [lat, lon], or null to switch it off
  viewSet = true; here = pos; store.set("near", !!pos);
  $("locate").textContent = pos ? "Stop using my location" : "Show quakes near me";
  $("locate").setAttribute("aria-pressed", !!pos);
  $("l-dist").hidden = !pos;
  if (hereDot) { hereDot.remove(); hereDot = null; }
  if (pos) {
    $("f-mag").value = "1"; $("f-time").value = "7";
    hereDot = L.marker(pos, { icon: L.divIcon({ className: "me", iconSize: [18, 18] }), title: "You are here", alt: "You are here" }).addTo(map);
    map.setView(pos, 6, { animate: false });
  } else { $("f-mag").value = "2.5"; $("f-dist").value = "0"; }
  drawEpisodes();
  await filterChanged();
}
function locate() {
  const b = $("locate"), fail = e => {
    b.disabled = false; b.textContent = "Show quakes near me";
    toast(e && e.code === 1 ? "Location is blocked. Allow it for this site in your browser or phone settings, then try again." : "Your location could not be found. Please try again.");
  };
  if (!navigator.geolocation) return fail();
  b.disabled = true; b.textContent = "Finding your location…";
  navigator.geolocation.getCurrentPosition(p => { b.disabled = false; setHere([p.coords.latitude, p.coords.longitude]); }, fail, { timeout: 15000, maximumAge: 600000 });
}
$("locate").onclick = () => here ? setHere(null) : locate();
// Next visit: switch it on again, but only if the browser won't have to ask
if (store.get("near")) navigator.permissions?.query({ name: "geolocation" }).then(p => { if (p.state === "granted") { showTab("recent"); locate(); } }).catch(() => {});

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
darkMode.addEventListener("change", () => { basemap.setDark(darkMode.matches); drawPlates(); draw(); });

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
