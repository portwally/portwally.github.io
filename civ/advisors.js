/* Advisors: a council of dashboards on the real economy of Portugal, Spain or both, linked to the map. */
(() => {
const P = window.PT; if (!P) return;
const { D, MUNI, esc, fmtN, eur, pct, int } = P;
/* scope: PT, ES or IB (all), shared with the top bar's country button (P.S.nation).
   Both countries have their 2021 census; GDP, earnings, housing, trade, electricity and the military are Portugal only. */
const NAME = { PT: 'Portugal', ES: 'Spain', IB: 'Iberia' };
const sc = () => P.S.nation || 'IB';
const ctry = o => o.country || 'PT';
const inSc = o => sc() === 'IB' || ctry(o) === sc();
const NATPT = D.national, NATES = D.nationalES || {}, H = window.PTX.cityHelpers || {};
let CITIES = [], DISTS = [], NAT = NATPT;
function natOf() {
  if (sc() === 'PT') return NATPT; if (sc() === 'ES') return NATES;
  const mic = D.districts.filter(d => d.code === 'AD' || d.code === 'GI');
  return { pop: (NATPT.pop || 0) + (NATES.pop || 0) + mic.reduce((a, d) => a + (d.pop || 0), 0), area: (NATPT.area || 0) + (NATES.area || 0) + mic.reduce((a, d) => a + (d.area || 0), 0) };
}
function scope() { CITIES = P.CITIES.filter(inSc); DISTS = D.districts.filter(inSc); NAT = natOf(); }
scope();
const PC = () => CITIES.filter(c => ctry(c) === 'PT'), PD = () => DISTS.filter(d => ctry(d) === 'PT');
const distWord = () => sc() === 'PT' ? 'district' : sc() === 'ES' ? 'province' : 'district or province';
const distHead = () => sc() === 'PT' ? 'district' : sc() === 'ES' ? 'province' : 'district and province';
/* Portugal-only sections: a note in Spain, a badge in Iberia */
const nope = what => `<div class="nope"><b>${esc(what)}:</b> only on the map for Portugal. Spain's GDP, trade and similar statistics are not on this map. Switch to Portugal or All above to see them.</div>`;
const ptOnly = html => sc() === 'ES' ? '' : sc() === 'IB' ? html.replace('</h3>', ' <span class="po">Portugal only</span></h3>') : html;
/* a district/province value: its own figure, else the population-weighted mean of its municipalities */
function dval(d, f) {
  const v = f(d); if (v != null) return v;
  let a = 0, w = 0; for (const m of MUNI) if (P.dcode(m.dico) === d.code) { const x = f(m); if (x != null && m.pop) { a += x * m.pop; w += m.pop; } }
  return w ? a / w : null;
}
const sum = o => o ? Object.values(o).reduce((a, b) => a + (b || 0), 0) : 0;
const perPerson = o => o.gold && o.pop ? o.gold / o.pop : null;
const growth = o => o.popSeries && o.popSeries['2021'] && o.popSeries['2025'] ? o.popSeries['2025'] / o.popSeries['2021'] - 1 : null;
const share65 = o => o.age && sum(o.age) ? o.age.a65 / sum(o.age) : null;
const abroad = o => o.born && o.born.total ? o.born.abroad / o.born.total : null;
const muniOfDist = code => MUNI.map((m, i) => [m, i]).filter(([m]) => P.dcode(m.dico) === code).map(([, i]) => i);
const muniIdxs = list => list.map(d => P.muniIdx.get(d)).filter(i => i != null);

/* ---------- styles ---------- */
const css = document.createElement('style');
css.textContent = `
#adv .scope{display:flex;gap:6px;align-items:center;padding:7px 12px;border-bottom:1px solid rgba(201,164,92,.25);font:700 12px "Source Sans 3";letter-spacing:.1em;color:var(--gold);text-transform:uppercase}
#adv .scope .seg{margin:0}
#adv .scope .seg button{min-height:32px;padding:4px 12px;font:700 13px "Source Sans 3";letter-spacing:0;text-transform:none}
#adv .po{display:inline-block;vertical-align:3px;margin-left:6px;font:700 10px "Source Sans 3";letter-spacing:.1em;text-transform:uppercase;color:#1a140f;background:#7fb3e8;border-radius:8px;padding:2px 7px}
#adv .nope{margin:14px 0;padding:10px 12px;border:1px dashed rgba(201,164,92,.45);border-radius:8px;color:#d8ccb0;font-size:14px}
#advmap{position:fixed;top:62px;left:582px;z-index:7;display:none;padding:8px 12px;max-width:300px;font-size:13px}
#advmap label{display:flex;gap:6px;align-items:center;cursor:pointer}
#advmap .gr{height:9px;border-radius:4px;margin:7px 0 3px}
#advmap .tk{display:flex;justify-content:space-between;color:#d8ccb0;font-size:12px}
#advmap .nt{color:#9d917a;font-size:11px;margin-top:3px}
@media (max-width:900px){#advmap{left:auto;right:10px;top:auto;bottom:66px;max-width:min(300px,calc(100vw - 20px))}}
#adv{position:fixed;left:10px;top:60px;bottom:10px;width:min(560px,calc(100vw - 20px));z-index:8;display:none;flex-direction:column;overflow:hidden}
#adv .bar0{display:flex;gap:6px;align-items:center;padding:8px 10px;border-bottom:1px solid rgba(201,164,92,.25);overflow-x:auto}
#adv .bar0 button.ab{flex:none;width:40px;height:40px;border-radius:50%;border:2px solid #5a4630;background:radial-gradient(#3a2d20,#1a140f);display:grid;place-items:center;padding:0}
#adv .bar0 button.ab.on{border-color:var(--gold2);box-shadow:0 0 0 2px rgba(231,207,147,.25)}
#adv .bar0 svg{width:20px;height:20px}
#adv .bar0 .close{position:static;margin-left:auto;flex:none}
#adv .bd{overflow:auto;padding:14px 18px 22px;flex:1}
#adv .kick{font:700 12px "Source Sans 3";letter-spacing:.14em;color:var(--gold);text-transform:uppercase}
#adv h2{font:800 28px/1.1 Cinzel,serif;color:var(--gold2);margin:2px 0 4px}
#adv h3{font:800 18px Cinzel,serif;color:var(--gold2);margin:22px 0 2px}
#adv .lead{color:#e2d6bb;margin:0 0 12px}
#adv .cap{font-size:13px;color:var(--mute);margin:2px 0 8px}
#adv .sect{font:700 12px "Source Sans 3";letter-spacing:.14em;color:var(--gold);margin:18px 0 8px;text-transform:uppercase}
.card{display:grid;grid-template-columns:64px minmax(0,1fr);gap:14px;align-items:center;width:100%;text-align:left;background:rgba(0,0,0,.25);border:1px solid rgba(201,164,92,.3);border-radius:10px;padding:12px 14px;margin-bottom:8px}
.card:hover{border-color:var(--gold2);background:rgba(255,220,150,.06)}
.card .em{width:60px;height:60px;border-radius:50%;border:3px solid var(--gold);background:radial-gradient(#5a4420,#241b13);display:grid;place-items:center}
.card .em svg{width:30px;height:30px}
.card small{display:block;font:700 11px "Source Sans 3";letter-spacing:.14em;color:var(--gold)}
.card b{display:block;font:800 20px Cinzel,serif;color:var(--gold2)}
.card span{color:var(--mute);font-size:14px}
.kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.kpis div{background:rgba(0,0,0,.28);border:1px solid rgba(201,164,92,.22);border-radius:8px;padding:8px 10px}
.kpis small{display:block;font:700 11px "Source Sans 3";letter-spacing:.1em;color:var(--gold);text-transform:uppercase}
.kpis strong{display:block;font:800 21px Cinzel,serif}
.kpis em{font-style:normal;font-size:12px;color:var(--mute)}
.bl{display:grid;grid-template-columns:minmax(0,9.5em) minmax(0,1fr) 5.2em;gap:8px;align-items:center;font-size:14px;padding:4px 4px;border-radius:5px}
.bl[data-h]{cursor:pointer}.bl[data-h]:hover,.bl.hot{background:rgba(255,220,150,.1)}
.bl i{display:block;height:10px;border-radius:5px;background:var(--gold)}
.bl span:last-child{text-align:right;font-variant-numeric:tabular-nums}
.bl .lb{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.seg{display:flex;gap:4px;flex-wrap:wrap;margin:6px 0 8px}
.seg button{background:#120d09;border:1px solid var(--line);border-radius:16px;padding:6px 12px;min-height:36px;font-size:14px}
.seg button.on{background:#5a4420;color:#fff}
#adv table tr[data-h]{cursor:pointer}#adv table tr[data-h]:hover{background:rgba(255,220,150,.08)}
#adv select{font:16px "Source Sans 3";color:var(--ink);background:#120d09;border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-height:44px;max-width:100%}
#adv .row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}
#adv .tog{display:flex;align-items:center;gap:8px;margin:8px 0;font-size:14px;min-height:36px}
#adv .tog input{width:20px;height:20px;accent-color:#c9a45c}
#adv .src{margin-top:22px;padding-top:10px;border-top:1px solid rgba(201,164,92,.25);font-size:13px;color:var(--mute)}
#adv svg.sc{width:100%;height:auto;display:block;background:rgba(0,0,0,.2);border-radius:8px}
#adv svg.sc circle{cursor:pointer}
@media(max-width:760px){#adv{top:auto;height:64vh;left:6px;right:6px;width:auto;bottom:6px}}
`;
document.head.appendChild(css);
const el = document.createElement('div'); el.id = 'adv'; el.className = 'panel'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Advisors');
document.body.appendChild(el);

/* ---------- emblems ---------- */
const G = (p, c = '#e7cf93') => `<svg viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const EMB = {
  council: G('<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-4 3-6 6-6s6 2 6 6M10 20c0-4 3-6 6-6s6 2 6 6"/>'),
  economy: G('<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2.5 10L12 3.5 21.5 10z"/>'),
  prosperity: G('<path d="M3 11l9-7 9 7v10H3z"/><path d="M12 13v5M10 14.5h3.5a1.5 1.5 0 010 3H10"/>'),
  people: G('<circle cx="12" cy="7" r="3.5"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7"/>'),
  knowledge: G('<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z"/>'),
  culture: G('<path d="M4 4h16v7c0 5-3.6 9-8 9s-8-4-8-9z"/><path d="M8.5 14.5c2 2 5 2 7 0M9 9h.01M15 9h.01"/>'),
  land: G('<path d="M2 20l7-11 4 6 3-4 6 9z"/>'),
  explorer: G('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
  energy: G('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'),
  commerce: G('<path d="M12 3v18M5 7h14M7 7l-3 7a3 3 0 006 0zM17 7l-3 7a3 3 0 006 0z"/>'),
  military: G('<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12l2 2 4-4"/>'),
};
const ADV = [
  { k: 'economy', t: 'Treasurer', n: 'Economy', d: 'Who makes what: GDP by region, the sectors people work in, and the cities that lead.', g: 'Wealth and work' },
  { k: 'prosperity', t: 'Steward of the hearth', n: 'Prosperity & housing', d: 'Incomes, earnings, house prices and rents, and where work is scarce.', g: 'Wealth and work' },
  { k: 'commerce', t: 'Master of trade', n: 'Commerce', d: 'Exports and imports, the busiest ports and airports.', g: 'Wealth and work' },
  { k: 'energy', t: 'Minister of power', n: 'Energy & resources', d: 'Where the power comes from, who uses it, and what lies underground.', g: 'Wealth and work' },
  { k: 'people', t: 'Keeper of the census', n: 'People', d: 'Where people live, where the country grows and empties, how old and how new.', g: 'People and land' },
  { k: 'knowledge', t: 'Royal scholar', n: 'Knowledge', d: 'Degrees, universities and the science and tech workforce.', g: 'People and land' },
  { k: 'culture', t: 'Keeper of wonders', n: 'Culture', d: 'World Heritage wonders, the arts workforce and the tourist economy.', g: 'People and land' },
  { k: 'land', t: 'Surveyor general', n: 'Land', d: 'Mountains, plains and woodland: what the hexes are made of.', g: 'People and land' },
  { k: 'military', t: 'General', n: 'Military', d: 'Bases, branches and defence spending, and where the armed forces live.', g: 'Defence' },
  { k: 'explorer', t: 'Cartographer', n: 'Explorer', d: 'Any level, any two numbers: a scatter chart and a sortable table.', g: 'Your own questions' },
];

/* ---------- map link: overlay tint, highlight, beacon, circles ---------- */
let circles = null, ovl = null, beacon = null;
const muniPath = MUNI.map((m, i) => { const p = new Path2D(); for (const k of P.cellsOf[i] || []) P.hexPath(p, P.cx(k), P.cy(k), 1.01); return p; });
const SEQ = ['#2a1b4a', '#4b2a74', '#7a3a86', '#b04f7c', '#dd7a5e', '#f1b04c', '#f7e27a'];
const DIV = ['#b8362e', '#e07a5f', '#f3d9b1', '#9fd38a', '#3f9a4a'];
const lerpPal = (pal, t) => { t = Math.max(0, Math.min(1, t)); const x = t * (pal.length - 1), i = Math.min(pal.length - 2, Math.floor(x)), f = x - i; const h = s => [1, 3, 5].map(j => parseInt(s.slice(j, j + 2), 16)); const a = h(pal[i]), b = h(pal[i + 1]); return `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * f)).join(',')})`; };
/* a municipal map overlay: colour by percentile so skewed figures still spread across the palette */
function mkOvl(label, f, fmt, opt = {}) {
  const vals = MUNI.map(m => { if (!inSc(m)) return null; const v = f(m); return v == null || !isFinite(v) ? null : v; });
  const sorted = vals.filter(v => v != null).sort((a, b) => a - b); if (sorted.length < 5) return null;
  const q = t => sorted[Math.min(sorted.length - 1, Math.floor(t * (sorted.length - 1)))];
  let tOf, ticks;
  if (opt.div) { const m = Math.max(Math.abs(q(.03)), Math.abs(q(.97))) || 1; tOf = v => .5 + v / (2 * m); ticks = [-m, 0, m]; }
  else { tOf = v => { let lo = 0, hi = sorted.length - 1; while (lo < hi) { const md = (lo + hi) >> 1; if (sorted[md] < v) lo = md + 1; else hi = md; } return lo / (sorted.length - 1); }; ticks = [q(0), q(.5), q(1)]; }
  const fills = vals.map(v => v == null ? null : lerpPal(opt.div ? DIV : SEQ, tOf(v)));
  return { label, fmt, fills, ticks, div: !!opt.div, note: opt.note || (opt.div ? '' : 'colours by rank: each band holds the same number of municipalities') };
}
const chip = document.createElement('div'); chip.id = 'advmap'; chip.className = 'panel'; document.body.appendChild(chip);
function renderChip() {
  if (!ovl || el.style.display !== 'flex') { chip.style.display = 'none'; return; }
  const pal = ovl.div ? DIV : SEQ;
  chip.style.display = 'block';
  chip.innerHTML = `<label><input type="checkbox" ${st.ovl ? 'checked' : ''}> <b>On the map:</b> ${esc(ovl.label)}</label>` + (st.ovl ? `<div class="gr" style="background:linear-gradient(90deg,${pal.join(',')})"></div><div class="tk">${ovl.ticks.map(v => `<span>${esc(ovl.fmt(v))}</span>`).join('')}</div>${ovl.note ? `<div class="nt">${esc(ovl.note)}</div>` : ''}` : '');
  chip.querySelector('input').onchange = e => { st.ovl = e.target.checked; renderChip(); P.redraw(); };
}
P.HOOKS.under.unshift((ctx, x0, y0) => {
  if (el.style.display !== 'flex') return;
  const z = P.cam.z;
  ctx.save(); ctx.translate(x0, y0); ctx.scale(z, z);
  if (ovl && st.ovl) { ctx.globalAlpha = .78; ovl.fills.forEach((f, i) => { if (f) { ctx.fillStyle = f; ctx.fill(muniPath[i]); } }); ctx.globalAlpha = 1; }
  if (P.S.hl && P.S.hl.size) { // dim everything outside the hovered group
    const pth = new Path2D(); pth.rect(-1e4, -1e4, 2e4 + P.W.width, 2e4 + P.W.height); for (const i of P.S.hl) pth.addPath(muniPath[i]);
    ctx.fillStyle = 'rgba(8,6,4,.45)'; ctx.fill(pth, 'evenodd');
  }
  ctx.restore();
});
/* the beacon: a gold ring with a name tag on the thing hovered in the dashboard; pulses twice, then rests */
P.HOOKS.over.push(ctx => {
  if (!beacon || el.style.display !== 'flex') return;
  const [x, y] = P.toScreen(beacon.x, beacon.y), t = (performance.now() - beacon.t0) / 1400, live = t < 2 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ph = live ? t % 1 : .35;
  ctx.strokeStyle = `rgba(255,211,106,${1 - ph})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 10 + ph * 22, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#ffd36a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.stroke();
  ctx.font = '700 13px "Source Sans 3"'; const w = ctx.measureText(beacon.name).width + 14;
  const bx = Math.max(4, Math.min(P.VW - w - 4, x - w / 2)), by = y - 40;
  ctx.fillStyle = 'rgba(26,18,10,.92)'; ctx.strokeStyle = '#ffd36a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, w, 22, 6) : ctx.rect(bx, by, w, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff3c4'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(beacon.name, bx + 7, by + 11);
  if (live) requestAnimationFrame(P.redraw);
});
P.HOOKS.under.push(ctx => {
  if (!circles) return;
  const base = Math.min(P.VW / P.W.width, P.VH / P.W.height);
  for (const c of circles) {
    const [x, y] = P.toScreen(c.x, c.y), r = c.r * Math.sqrt(P.cam.z / base);
    if (x < -r || y < -r || x > P.VW + r || y > P.VH + r) continue;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = c.fill; ctx.globalAlpha = .72; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = c.hot ? '#fff' : 'rgba(20,12,4,.8)'; ctx.lineWidth = c.hot ? 2.5 : 1; ctx.stroke();
  }
});
const hl = idxs => { P.S.hl = idxs && idxs.length ? new Set(idxs) : null; P.redraw(); };
function bindHover(root) {
  root.querySelectorAll('[data-h]').forEach(n => {
    const [kind, id] = n.dataset.h.split(':');
    const idxs = kind === 'm' ? [P.muniIdx.get(id)] : kind === 'd' ? muniOfDist(id) : kind === 'c' ? muniIdxs((CITIES.find(c => c.name === id) || { munis: [] }).munis) : kind === 'n' ? MUNI.map((m, i) => [m, i]).filter(([m]) => m.nuts3code === id).map(([, i]) => i) : [];
    n.onmouseenter = () => {
      let bx = null, by = null, name = (n.querySelector('.lb') || n.querySelector('td:nth-child(2)') || n).textContent.trim();
      if (kind === 'p') { const c = (circles || []).find(c => c.id === id); if (c) { bx = c.x; by = c.y; name = c.tip ? c.tip.name : name; } }
      else if (kind === 'c') { const c = CITIES.find(x => x.name === id); if (c) { bx = c.x; by = c.y; name = c.name; } }
      else { const ms = idxs.map(i => [MUNI[i], (P.cellsOf[i] || []).length]).filter(([m, w]) => m && w); const tw = ms.reduce((a, [, w]) => a + w, 0); if (tw) { bx = ms.reduce((a, [m, w]) => a + m.x * w, 0) / tw; by = ms.reduce((a, [m, w]) => a + m.y * w, 0) / tw; } }
      if (name.length > 48) name = name.slice(0, 46) + '…';
      beacon = bx == null ? null : { x: bx, y: by, name, t0: performance.now() };
      hl(idxs); if (circles) circles.forEach(c => c.hot = c.id === id); P.redraw();
    };
    n.onmouseleave = () => { beacon = null; hl(null); if (circles) circles.forEach(c => c.hot = false); P.redraw(); };
    n.onclick = () => {
      if (kind === 'p') { const c = (circles || []).find(c => c.id === id); if (c) P.flyTo(c.x, c.y, 6); return; }
      if (kind === 'c') { const c = CITIES.find(x => x.name === id); if (c && window.PTX.openCityView) { close(); window.PTX.openCityView(c); } return; }
      if (kind === 'm') { const i = P.muniIdx.get(id), m = MUNI[i]; P.flyTo(m.x, m.y, 6); return; }
      const ms = idxs.map(i => MUNI[i]).filter(Boolean); if (!ms.length) return;
      const x = ms.reduce((a, m) => a + m.x * (m.cells || 1), 0) / ms.reduce((a, m) => a + (m.cells || 1), 0), y = ms.reduce((a, m) => a + m.y * (m.cells || 1), 0) / ms.reduce((a, m) => a + (m.cells || 1), 0);
      P.flyTo(x, y, kind === 'n' ? 3 : 2.2);
    };
  });
}
/* hovering the map finds the municipality in the dashboard */
const cv = document.getElementById('map');
cv.addEventListener('pointermove', () => {
  if (el.style.display !== 'flex') return;
  const k = P.S.hover, i = k >= 0 ? P.muni[k] : -1, m = MUNI[i];
  el.querySelectorAll('.hot').forEach(n => n.classList.remove('hot'));
  if (!m) return;
  const keys = ['m:' + m.dico, 'd:' + P.dcode(m.dico), 'n:' + m.nuts3code];
  for (const c of CITIES) if (c.munis.includes(m.dico)) keys.push('c:' + c.name);
  el.querySelectorAll('[data-h]').forEach(n => { if (keys.includes(n.dataset.h)) n.classList.add('hot'); });
});

cv.addEventListener('pointermove', e => {
  if (el.style.display !== 'flex' || !circles || e.pointerType !== 'mouse') return;
  const base = Math.min(P.VW / P.W.width, P.VH / P.W.height);
  const hit = circles.filter(c => c.tip).find(c => { const [x, y] = P.toScreen(c.x, c.y); return Math.hypot(x - e.clientX, y - e.clientY) <= c.r * Math.sqrt(P.cam.z / base) + 2; });
  if (!hit) return;
  const t = hit.tip, rows = [['Type', t.kind || t.type || t.branch], ['Capacity', t.capacity_mw && int(t.capacity_mw) + ' MW'], ['Status', t.status], ['Cargo', t.cargo_tonnes && fmtN(t.cargo_tonnes) + ' t'], ['Containers', t.containers_teu && fmtN(t.containers_teu) + ' TEU'], ['Passengers', t.passengers && int(t.passengers)], ['Year', t.year || t.year_opened]].filter(r => r[1]);
  P.showTip(`<b>${esc(t.name)}</b>${rows.map(([a, b]) => `<div class="r"><span>${esc(a)}</span><span>${esc(b)}</span></div>`).join('')}${t.note ? `<div style="margin-top:4px;font-size:13px">${esc(t.note)}</div>` : ''}`, e.clientX, e.clientY);
});
/* ---------- widgets ---------- */
const kpis = list => `<div class="kpis">${list.map(([l, v, s]) => `<div><small>${esc(l)}</small><strong>${esc(v)}</strong><em>${esc(s || '')}</em></div>`).join('')}</div>`;
function barList(items, fmt, color) {
  const mx = Math.max(...items.map(x => Math.abs(x.v) || 0), 1e-9);
  return items.map(x => `<div class="bl" ${x.h ? `data-h="${esc(x.h)}"` : ''}><span class="lb" title="${esc(x.l)}">${esc(x.l)}</span><span><i style="width:${(100 * Math.abs(x.v || 0) / mx).toFixed(1)}%;background:${x.c || color || 'var(--gold)'}"></i></span><span>${esc(fmt(x.v))}</span></div>`).join('');
}
const segs = (id, opts, on) => `<div class="seg" data-seg="${id}">${opts.map(([k, l]) => `<button data-v="${k}" class="${k === on ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>`;
const src = s => `<div class="src">Sources: ${esc(s)}</div>`;
const munisRank = (f, n = 10, dir = -1, filter = () => true) => MUNI.filter(m => inSc(m) && f(m) != null && filter(m)).sort((a, b) => dir * (f(a) - f(b))).slice(0, n);
const ramp = (t, a = [80, 60, 140], b = [250, 210, 90]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t)))).join(',')})`;

/* per-advisor UI state */
const st = { ovl: true, landOvl: 'forest', econRank: 'gold', econSector: 'campus', prosp: 'income', people: 'growth', circles: true, exLevel: 'munis', exX: 'degrees', exY: 'income', exSort: 'pop', trade: 'ports' };

/* ---------- dashboards ---------- */
const PTS = D.points || {};
const pointCircles = (list, rf, color, pre) => list.filter(p => p.x != null).map((p, i) => ({ id: pre + i, x: p.x, y: p.y, r: rf(p), fill: typeof color === 'function' ? color(p) : color, tip: p }));
const BR = { air: '#7fb3e8', navy: '#5a7fd6', army: '#9bc27a', joint: '#e7cf93', nato: '#c79be8' };
const PW = { nuclear: '#c6e05a', hydro: '#4fa3e0', 'pumped hydro': '#2f6fc0', gas: '#e8873a', oil: '#a07850', wind: '#bfe6f0', solar: '#f5cd55', 'solar thermal': '#f0a040', biomass: '#8fbf5a', geothermal: '#e8917f', coal: '#7a6e60', other: '#b9ab8c' };
let WON = [];
const shortName = n => String(n || '').replace(/^(Central|Centro Produtor|Aproveitamento|Parque|Barragem|Usina)( (Termoel[ée]trica|Hidroel[ée]trica|de Ciclo Combinado|Hidroel[ée]ctrico|E[óo]lico|Solar|Fotovoltaic[oa]|Geot[ée]rmica|a Biomassa))?( (de|do|da|dos|das))? /i, '');
const pwType = t => PW[String(t || '').toLowerCase()] ? String(t).toLowerCase() : 'other';
const legend = (map, labels) => `<p class="cap">${Object.entries(map).filter(([k]) => !labels || labels.includes(k)).map(([k, c]) => `<span style="display:inline-block;width:11px;height:11px;border-radius:50%;background:${c};vertical-align:-1px"></span> ${esc(k)}`).join(' &nbsp; ')}</p>`;
const DASH = {
  military() {
    const MIL = (PTS.military || []).filter(inSc), MN = D.militaryNat || {};
    if (!MIL.length) { circles = null; ovl = null; return nope('Military bases, personnel and defence spending'); }
    circles = pointCircles(MIL, () => 7, p => BR[p.branch] || '#e7cf93', 'mil');
    const af = m => m.occ ? m.occ.o0 : null, afShare = m => m.occ && sum(m.occ) ? m.occ.o0 / sum(m.occ) : null;
    ovl = mkOvl('armed forces as a share of employed residents (2021)', afShare, v => pct(v, 1));
    const byBranch = {}; MIL.forEach(p => byBranch[p.branch] = (byBranch[p.branch] || 0) + 1);
    const pers = MN.personnel || {};
    return (sc() === 'IB' ? `<p class="cap">Bases, personnel and spending are on the map for Portugal only so far.</p>` : '') +
      kpis([['Defence spending', MN.spend_eur ? eur(MN.spend_eur) : '—', MN.spend_year ? MN.spend_year + (MN.spend_pct_gdp ? ' · ' + MN.spend_pct_gdp.toFixed(2) + '% of GDP' : '') : ''],
      ['Active personnel', pers.total ? int(pers.total) : '—', pers.year || ''], ['Installations', String(MIL.length), 'on the map']]) +
      (Object.keys(pers).filter(k => !['total', 'year', 'source'].includes(k) && pers[k]).length > 1 ? `<h3>Personnel by branch</h3>` + barList(Object.entries(pers).filter(([k, v]) => typeof v === 'number' && k !== 'total').map(([k, v]) => ({ l: k[0].toUpperCase() + k.slice(1), v, c: BR[k === 'army' ? 'army' : k === 'navy' ? 'navy' : 'air'] })), int) : '') +
      `<h3>Bases and installations</h3><p class="cap">Hover to find one on the map; click to fly there.</p>` + legend(BR) +
      ['air', 'navy', 'army', 'joint', 'nato'].filter(b => byBranch[b]).map(b => `<div class="sect">${esc({ air: 'Air force', navy: 'Navy', army: 'Army', joint: 'Joint', nato: 'NATO & allies' }[b])}</div>` +
        MIL.map((p, i) => [p, i]).filter(([p]) => p.branch === b).map(([p, i]) => `<div class="bl" data-h="p:mil${i}" style="grid-template-columns:minmax(0,1fr) auto"><span class="lb">${esc(p.name)}</span><span style="color:var(--mute);font-size:13px">${esc(p.kind || '')}</span></div>`).join('')).join('') +
      `<h3>Where the armed forces live</h3><p class="cap">Residents working in the armed forces (occupation group 0), Censos 2021, by home municipality.</p>` +
      barList(munisRank(af, 12).map(m => ({ l: m.name, v: af(m), h: 'm:' + m.dico })), int, '#9bc27a') +
      `<h3>Most military municipalities</h3><p class="cap">Armed forces as a share of employed residents.</p>` +
      barList(munisRank(afShare, 12, -1, m => (m.employed || 0) > 2000).map(m => ({ l: m.name, v: afShare(m), h: 'm:' + m.dico })), v => pct(v), '#9bc27a') +
      src((MN.sources || []).join('; ') + (MN.sources ? '; ' : '') + 'installation locations from Wikidata / Wikipedia; INE Censos 2021 occupation (0012344).');
  },
  commerce() {
    const PO = (PTS.ports || []).filter(inSc).sort((a, b) => (b.cargo_tonnes || 0) - (a.cargo_tonnes || 0)), AI = (PTS.airports || []).filter(inSc).sort((a, b) => (b.passengers || 0) - (a.passengers || 0));
    if (sc() === 'ES' && st.trade === 'exports') st.trade = 'ports';
    const mode = st.trade || 'ports';
    const mxP = Math.max(...PO.map(p => p.cargo_tonnes || 0), 1), mxA = Math.max(...AI.map(p => p.passengers || 0), 1), mxE = Math.max(...MUNI.map(m => m.exports || 0), 1);
    circles = mode === 'ports' ? pointCircles(PO, p => 4 + 26 * Math.sqrt((p.cargo_tonnes || 0) / mxP), p => ctry(p) === 'ES' ? '#d98a5a' : '#5a9fd6', 'port')
      : mode === 'airports' ? pointCircles(AI, p => 4 + 26 * Math.sqrt((p.passengers || 0) / mxA), '#e7cf93', 'air')
      : MUNI.filter(m => m.exports && m.cells).map(m => ({ id: m.dico, x: m.x, y: m.y, r: 2 + 24 * Math.sqrt(m.exports / mxE), fill: '#8fe07f' }));
    const CN = D.commerceNat || {};
    const exPP = o => o.exports && o.pop ? o.exports / o.pop : null;
    ovl = mkOvl(`goods exports per resident (${CN.year || ''}, by firm head office)`, m => m.exports != null && m.pop ? m.exports / m.pop : null, v => '€' + fmtN(v));
    const tot = (xs, k) => xs.reduce((a, p) => a + (p[k] || 0), 0);
    const head = sc() === 'PT' ? kpis([['Exports of goods', eur(CN.exports), CN.year || ''], ['Imports of goods', eur(CN.imports), CN.year || ''], ['Balance', CN.exports && CN.imports ? (CN.exports >= CN.imports ? '+' : '−') + eur(Math.abs(CN.exports - CN.imports)) : '—', 'goods only']])
      : kpis([['Port cargo', fmtN(tot(PO, 'cargo_tonnes')) + ' t', PO.length + ' ports on the map'], ['Containers', fmtN(tot(PO, 'containers_teu')) + ' TEU', '2025'], ['Air passengers', fmtN(tot(AI, 'passengers')), AI.length + ' airports']]) +
        (sc() === 'IB' ? `<p class="cap">Exports and imports of goods are on the map for Portugal only (${esc(eur(CN.exports))} exported in ${esc(CN.year || '')}).</p>` : '');
    const portCap = [sc() !== 'ES' ? 'Portugal: mainland ports, 2025, rounded figures from the AMT port market report; no per-port cargo figures for the island ports or Portimão.' : '',
      sc() !== 'PT' ? 'Spain: 2025 totals for each port authority (Puertos del Estado), placed at its main harbour; some authorities run several harbours.' : ''].filter(Boolean).join(' ');
    return head +
      segs('trade', [['ports', 'Seaports'], ['airports', 'Airports']].concat(sc() === 'ES' ? [] : [['exports', 'Exporters']]), mode) +
      (mode === 'ports' ? `<h3>Seaports by cargo</h3><p class="cap">Circle area = tonnes handled.${sc() === 'IB' ? ' Blue: Portugal, orange: Spain.' : ''}</p>` + barList(PO.map((p, i) => ({ l: p.name, v: p.cargo_tonnes, h: 'p:port' + i, c: ctry(p) === 'ES' ? '#d98a5a' : '#5a9fd6' })), v => v ? fmtN(v) + ' t' : '—') + `<p class="cap">${esc(portCap)}</p>` +
        (PO.some(p => p.containers_teu) ? `<h3>Containers</h3>` + barList(PO.filter(p => p.containers_teu).sort((a, b) => b.containers_teu - a.containers_teu).map(p => ({ l: p.name, v: p.containers_teu, h: 'p:port' + PO.indexOf(p), c: ctry(p) === 'ES' ? '#d98a5a' : '#5a9fd6' })), v => fmtN(v) + ' TEU') : '') +
        (PO.some(p => p.cruise_passengers) ? `<h3>Cruise passengers</h3>` + barList(PO.filter(p => p.cruise_passengers).sort((a, b) => b.cruise_passengers - a.cruise_passengers).slice(0, 12).map(p => ({ l: p.name, v: p.cruise_passengers, h: 'p:port' + PO.indexOf(p), c: '#c79be8' })), fmtN) : '') : '') +
      (mode === 'airports' ? `<h3>Airports by passengers</h3><p class="cap">Circle area = passengers.</p>` + barList(AI.map((p, i) => ({ l: p.name + (p.iata ? ' (' + p.iata + ')' : ''), v: p.passengers, h: 'p:air' + i })), v => v ? fmtN(v) : '—') +
        `<p class="cap">${sc() !== 'ES' ? 'Portugal: passengers in ' + esc((AI.find(p => ctry(p) === 'PT') || {}).year || '') + ', the latest year with figures for every airport. ' : ''}${sc() !== 'PT' ? 'Spain: Aena, final figures for 2025.' : ''}</p>` : '') +
      (mode === 'exports' ? `<h3>Biggest exporting municipalities</h3><p class="cap">Goods exported by companies based there (INE, ${esc(CN.year || '')}). Head-office location can inflate some places.</p>` +
        barList(munisRank(m => m.exports, 15).map(m => ({ l: m.name, v: m.exports, h: 'm:' + m.dico })), eur, '#8fe07f') +
        `<h3>Exports per person by district</h3>` + barList(PD().filter(d => exPP(d)).sort((a, b) => exPP(b) - exPP(a)).map(d => ({ l: d.name, v: exPP(d), h: 'd:' + d.code })), v => '€' + int(v), '#8fe07f') : '') +
      ptOnly(`<h3>Trade by city</h3>` + barList(PC().filter(c => c.exports).sort((a, b) => b.exports - a.exports).slice(0, 12).map(c => ({ l: c.name, v: c.exports, h: 'c:' + c.name })), eur, '#8fe07f')) +
      src([sc() !== 'ES' ? (CN.sources || []).concat(PTS.portSources || [], PTS.airportSources || []).join('; ') || 'INE international trade statistics; Portuguese port and airport authorities' : '',
        sc() !== 'PT' ? 'Puertos del Estado, Anuario Estadístico 2025; Aena, tráfico de pasajeros 2025 (datos definitivos)' : ''].filter(Boolean).join('; ') + '.');
  },
  energy() {
    const PL = (PTS.power || []).filter(inSc).sort((a, b) => (b.capacity_mw || 0) - (a.capacity_mw || 0)), EN = D.energyNat || {}, MI = (PTS.mines || []).filter(inSc);
    const mx = Math.max(...PL.map(p => p.capacity_mw || 0), 1);
    circles = pointCircles(PL, p => 3 + 20 * Math.sqrt((p.capacity_mw || 0) / mx), p => p.status === 'closed' ? 'rgba(120,110,100,.6)' : PW[pwType(p.type)], 'pw');
    const cap = {}; PL.filter(p => p.status !== 'closed').forEach(p => cap[pwType(p.type)] = (cap[pwType(p.type)] || 0) + (p.capacity_mw || 0));
    const pp = o => o.elec && o.pop ? o.elec / o.pop : null;
    const mix = EN.mix || {}, capTot = Object.values(cap).reduce((a, b) => a + b, 0), capTop = Object.entries(cap).sort((a, b) => b[1] - a[1])[0];
    ovl = mkOvl(`electricity used per resident (${D.meta.elecYear || ''})`, pp, v => fmtN(v) + ' kWh');
    return (sc() === 'PT' ? kpis([['Renewable share', EN.renewable_share != null ? pct(EN.renewable_share > 1 ? EN.renewable_share / 100 : EN.renewable_share, 0) : '—', 'of electricity, ' + (EN.year || '')], ['Electricity used', D.national.elec ? (D.national.elec / 1e9).toFixed(1) + ' TWh' : EN.consumption_gwh ? (EN.consumption_gwh / 1000).toFixed(1) + ' TWh' : '—', D.meta.elecYear || EN.year || ''], ['Per person', pp(D.national) ? int(pp(D.national)) + ' kWh' : '—', 'per resident']])
      : kpis([['Capacity on the map', fmtN(capTot) + ' MW', 'plants still running'], ['Plants', String(PL.length), 'large plants on the map'], ['Biggest source', capTop ? capTop[0] : '—', capTop ? pct(capTop[1] / capTot, 0) + ' of mapped capacity' : '']])) +
      ptOnly(Object.keys(mix).length ? `<h3>Where the power comes from</h3><p class="cap">Share of mainland Portugal's electricity consumption met by each source, ${esc(EN.year || '')} (REN's convention; net imports derived).</p>` + barList(Object.entries(mix).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ l: k[0].toUpperCase() + k.slice(1), v, c: PW[pwType(k)] || '#b9ab8c' })), v => EN.mix_unit === 'GWh' ? int(v) + ' GWh' : pct(v > 1 ? v / 100 : v, 0)) : '') +
      `<h3>Power plants</h3><p class="cap">Circle area = capacity. Closed plants are grey. Hover to find one; click to fly there.${sc() !== 'PT' ? ' Spain shows the larger plants only (nuclear, and big hydro, wind, solar and thermal plants), from OpenStreetMap.' : ''}</p>` + legend(PW, Object.keys(cap).concat(PL.some(p => p.status === 'closed') ? ['coal'] : [])) +
      barList(PL.slice(0, 60).map((p, i) => ({ l: shortName(p.name) + ' · ' + pwType(p.type) + (p.status === 'closed' ? ' (closed)' : ''), v: p.capacity_mw, h: 'p:pw' + i, c: p.status === 'closed' ? '#6b6259' : PW[pwType(p.type)] })), v => v ? int(v) + ' MW' : '—') +
      (PL.length > 60 ? `<p class="cap">The 60 largest of ${PL.length}; all are on the map.</p>` : '') +
      `<h3>Capacity on the map by type</h3>` + barList(Object.entries(cap).sort((a, b) => b[1] - a[1]).map(([k, v]) => ({ l: k, v, c: PW[k] })), v => int(v) + ' MW') +
      ptOnly(`<h3>Biggest electricity users per person</h3><p class="cap">kWh per resident, ${esc(D.meta.elecYear || '')}; industry drives the top of the list.</p>` +
        barList(munisRank(pp, 12).map(m => ({ l: m.name, v: pp(m), h: 'm:' + m.dico })), v => int(v) + ' kWh', '#f5cd55')) +
      ptOnly(MUNI.some(m => m.elecInd) ? `<h3>Industrial electricity</h3>` + barList(munisRank(m => m.elecInd, 10).map(m => ({ l: m.name, v: m.elecInd, h: 'm:' + m.dico })), v => int(v / 1e6) + ' GWh', '#e8873a') : '') +
      (MI.length ? `<h3>Mines</h3>` + MI.map(p => `<div class="bl" style="grid-template-columns:minmax(0,1fr) auto"><span class="lb">${esc(p.name)}</span><span style="color:var(--mute);font-size:13px">${esc([p.mineral, p.status].filter(Boolean).join(' · '))}</span></div>`).join('') : '') +
      src([sc() !== 'ES' ? (EN.sources || []).concat(PTS.powerSources || []).join('; ') || 'REN; DGEG via INE; plant locations from Wikidata / Wikipedia' : '', sc() !== 'PT' ? 'Spanish plants: OpenStreetMap contributors (power=plant), ODbL' : ''].filter(Boolean).join('; ') + '.');
  },
  economy() {
    if (sc() === 'ES') {
      circles = null; ovl = mkOvl('gross income per tax return (2024)', m => m.income, v => '€' + int(v));
      const cs = CITIES.slice().sort((a, b) => (b.income || 0) - (a.income || 0));
      const jobs = Object.entries(NATES.jobs || {}).sort((a, b) => b[1] - a[1]), J = D.jobLabels, tot = sum(NATES.jobs);
      const dsel = (H.districtsOf ? H.districtsOf(NATES) : []).filter(d => d.v > 0);
      const spec = CITIES.filter(c => c.jobs).map(c => ({ c, d: (H.districtsOf(c).find(x => x.k === st.econSector) || {}) })).sort((a, b) => (b.d.lq || 0) - (a.d.lq || 0));
      return nope('GDP by region and by city') +
        kpis([['Income per tax return', '€' + int(NATES.income), '2024, Spain'], ['Employed', fmtN(NATES.employed), 'Censo 2021'], ['Top sector', jobs.length ? J[jobs[0][0]] : '—', jobs.length ? pct(jobs[0][1] / tot) + ' of jobs' : '']]) +
        `<h3>Cities by income</h3><p class="cap">Mean gross income per IRPF tax return, 2024. Without GDP this is the best measure of wealth here; the map is tinted by it.</p>` +
        barList(cs.map(c => ({ l: c.name, v: c.income, h: 'c:' + c.name })), v => v ? '€' + int(v) : '—') +
        `<h3>Where people work</h3><p class="cap">Employed residents by sector, Censo de Población 2021.</p>` +
        barList(jobs.map(([k, v]) => ({ l: J[k] || k, v })), v => pct(v / tot)) +
        `<h3>Who specialises in what</h3><p class="cap">Location quotient: a city's share of employed residents in a sector ÷ Spain's share. ×2 = twice as concentrated.</p>` +
        `<select data-sel="econSector" aria-label="Sector">${dsel.map(d => `<option value="${d.k}" ${d.k === st.econSector ? 'selected' : ''}>${esc(d.name)} (${esc(d.desc)})</option>`).join('')}</select>` +
        barList(spec.slice(0, 12).map(x => ({ l: x.c.name, v: x.d.lq || 0, h: 'c:' + x.c.name })), v => '×' + v.toFixed(2)) +
        src('Agencia Tributaria (AEAT), IRPF statistics by municipality, 2024; INE, Censo de Población 2021 (employed by CNAE section, 69962 and 69992).');
    }
    const CS = PC(), N0 = NATPT;
    const jobs = Object.entries(N0.jobs).sort((a, b) => b[1] - a[1]), J = D.jobLabels, tot = sum(N0.jobs);
    const nuts = (D.nuts3 || []).slice().sort((a, b) => b.gdp - a.gdp);
    const rk = st.econRank, f = rk === 'gold' ? (c => c.gold) : rk === 'pp' ? perPerson : (c => c.gold / (sum(c.jobs) || 1));
    const cs = CS.slice().sort((a, b) => f(b) - f(a));
    const dsel = (H.districtsOf ? H.districtsOf(N0) : []).filter(d => d.v > 0);
    ovl = mkOvl(`GDP per resident (${D.meta.gdpYear}, regional estimate)`, perPerson, v => '€' + fmtN(v), { note: 'each municipality carries its NUTS III region’s GDP per person' });
    const spec = CS.map(c => ({ c, d: (H.districtsOf(c).find(x => x.k === st.econSector) || {}) })).sort((a, b) => (b.d.lq || 0) - (a.d.lq || 0));
    if (st.circles) {
      const pp = CS.map(perPerson), lo = Math.min(...pp), hi = Math.max(...pp), mx = Math.max(...CS.map(c => c.gold));
      circles = CS.map(c => ({ id: c.name, x: c.x, y: c.y, r: 4 + 30 * Math.sqrt(c.gold / mx), fill: ramp((perPerson(c) - lo) / (hi - lo)) }));
    } else circles = null;
    return (sc() === 'IB' ? `<div class="nope">GDP is only on the map for Portugal, so this dashboard shows Portugal. For Spain, switch to Spain above: it ranks cities by income and shows Spain's jobs.</div>` : '') +
      kpis([['GDP ' + D.meta.gdpYear, eur(N0.gold), 'current prices'], ['Per person', '€' + int(perPerson(N0)), 'GDP ÷ census residents'], ['Top sector', J[jobs[0][0]], pct(jobs[0][1] / tot) + ' of jobs']]) +
      `<h3>GDP by region</h3><p class="cap">The 26 NUTS III regions (2024 map) are the smallest units Portugal publishes GDP for. Hover a region to light it up; click to fly there.</p>` +
      barList(nuts.map(n => ({ l: n.name, v: n.gdp, h: 'n:' + n.code })), eur) +
      `<h3>Where people work</h3><p class="cap">Employed residents by sector, Censos 2021. GDP by industry is not published below the national level, so this uses jobs.</p>` +
      barList(jobs.map(([k, v]) => ({ l: J[k] || k, v })), v => pct(v / tot)) +
      `<h3>Leading cities</h3><label class="tog"><input type="checkbox" data-tog="circles" ${st.circles ? 'checked' : ''}> Show GDP circles on the map (area = GDP, colour = GDP per person, purple low to gold high)</label>` +
      segs('econRank', [['gold', 'Largest GDP'], ['pp', 'GDP per person']], rk) +
      `<table><thead><tr><th>#</th><th>City</th><th class="n">GDP</th><th class="n">Per person</th></tr></thead><tbody>${cs.map((c, i) => `<tr data-h="c:${esc(c.name)}"><td>${i + 1}</td><td>${esc(c.name)}</td><td class="n">${esc(eur(c.gold))}</td><td class="n">€${esc(int(perPerson(c)))}</td></tr>`).join('')}</tbody></table>
      <p class="cap">City GDP is an estimate: each municipality gets its region's GDP by population, so per-person figures only differ between regions.</p>` +
      `<h3>Who specialises in what</h3><p class="cap">Location quotient: a city's share of employed residents in a sector ÷ Portugal's share. ×2 = twice as concentrated.</p>` +
      `<select data-sel="econSector" aria-label="Sector">${dsel.map(d => `<option value="${d.k}" ${d.k === st.econSector ? 'selected' : ''}>${esc(d.name)} (${esc(d.desc)})</option>`).join('')}</select>` +
      barList(spec.slice(0, 12).map(x => ({ l: x.c.name, v: x.d.lq || 0, h: 'c:' + x.c.name })), v => '×' + v.toFixed(2)) +
      src('INE regional accounts 0014131 (GDP 2024, provisional); Censos 2021 employed population by CAE section 0012344.');
  },
  prosperity() {
    const OPTS = {
      PT: { income: ['Income per taxpayer', m => m.income, v => '€' + int(v), 'INE 0012748, mean gross declared income per IRS taxpayer, 2024'],
        earnings: ['Monthly earnings', m => m.earnings, v => '€' + int(v), 'INE 0012656, average gross monthly earnings, 2024, by place of work'],
        ipc: ['Purchasing power', m => m.ipc, v => v.toFixed(0), 'INE 0014580, purchasing power per capita, Portugal = 100, 2023'],
        house: ['House €/m²', m => m.house, v => '€' + int(v), 'INE, median value of dwelling sales per m², ' + (D.meta.houseYear || '')],
        rent: ['Rent €/m²', m => m.rent, v => '€' + v.toFixed(2), 'INE, median rent per m² of new leases, ' + (D.meta.rentYear || '')],
        unemp: ['Unemployment', m => m.unemp, v => pct(v), 'INE Censos 2021, unemployed ÷ active'] },
      ES: { income: ['Income per tax return', m => m.income, v => '€' + int(v), 'Agencia Tributaria (AEAT), mean gross income per IRPF return, 2024'],
        median: ['Median income', m => m.incomeMedian, v => '€' + int(v), 'AEAT, median gross income per IRPF return, 2024'],
        disp: ['Disposable income', m => m.incomeDisp, v => '€' + int(v), 'AEAT, mean disposable income per IRPF return, 2024'],
        unemp: ['Unemployment', m => m.unemp, v => pct(v), 'INE, Censo de Población 2021, unemployed ÷ active (16+)'] },
      IB: { income: ['Income (PT per taxpayer, ES per tax return)', m => m.income, v => '€' + int(v), 'Portugal: INE 0012748, income per IRS taxpayer, 2024; Spain: AEAT, income per IRPF return, 2024. The two are measured differently, so compare with care'],
        unemp: ['Unemployment', m => m.unemp, v => pct(v), 'Censuses 2021: INE Portugal (Censos) and INE Spain (Censo de Población), unemployed ÷ active'] },
    }[sc()];
    if (!OPTS[st.prosp]) st.prosp = 'income';
    const [lab, f, fm, s] = OPTS[st.prosp];
    circles = null;
    ovl = mkOvl(lab.toLowerCase(), f, fm);
    const top = munisRank(f, 10, -1), bot = munisRank(f, 10, 1);
    const ds = DISTS.map(d => ({ d, v: dval(d, f) })).filter(x => x.v != null).sort((a, b) => b.v - a.v);
    const head = sc() === 'PT' ? kpis([['Income per taxpayer', '€' + int(NATPT.income), '2024, Portugal'], ['House prices', NATPT.house ? '€' + int(NATPT.house) + '/m²' : '—', D.meta.houseYear || ''], ['Unemployment', pct(NATPT.unemp), 'Censos 2021']])
      : sc() === 'ES' ? kpis([['Income per tax return', '€' + int(NATES.income), '2024, Spain'], ['Unemployment', pct(NATES.unemp), 'Censo 2021'], ['Highest', top[0] ? fm(f(top[0])) : '—', top[0] ? top[0].name : '']])
      : kpis([['Portugal', '€' + int(NATPT.income), 'income per taxpayer, 2024'], ['Spain', '€' + int(NATES.income), 'income per tax return, 2024'], ['House prices', NATPT.house ? '€' + int(NATPT.house) + '/m²' : '—', 'Portugal only']]);
    return head +
      `<h3>Rank the municipalities</h3>` + segs('prosp', Object.entries(OPTS).map(([k, v]) => [k, v[0]]), st.prosp) +
      `<p class="cap">The map is tinted by the measure you pick here.${sc() === 'ES' ? ' House prices, rents and earnings are on the map for Portugal only.' : sc() === 'IB' ? ' Earnings, purchasing power, house prices and rents are on the map for Portugal only: switch to Portugal above to rank by them.' : ''}</p>` +
      `<div class="row2"><div><div class="sect">Highest</div>${barList(top.map(m => ({ l: m.name, v: f(m), h: 'm:' + m.dico })), fm)}</div><div><div class="sect">Lowest</div>${barList(bot.map(m => ({ l: m.name, v: f(m), h: 'm:' + m.dico, c: '#8a7d68' })), fm)}</div></div>` +
      `<h3>By ${distHead()}</h3>` + barList(ds.map(({ d, v }) => ({ l: d.name, v, h: 'd:' + d.code })), fm) +
      `<p class="cap">${distWord()[0].toUpperCase() + distWord().slice(1)} figures are population-weighted averages of municipal values where no official figure exists.</p>` + src(s + '.');
  },
  people() {
    const OPTS = { growth: ['Growth 2021–25', growth, v => (v >= 0 ? '+' : '') + pct(v)], old: ['Aged 65+', share65, v => pct(v, 0)], abroad: [D.meta.bornLabel ? D.meta.bornLabel[0].toUpperCase() + D.meta.bornLabel.slice(1) : 'Born abroad', abroad, v => pct(v, 0)], density: ['Density', m => m.density || (m.pop && m.area ? m.pop / m.area : null), v => int(v) + '/km²'] };
    if (!OPTS[st.people]) st.people = 'density';
    const [lab, f, fm] = OPTS[st.people];
    circles = null;
    ovl = mkOvl(lab.toLowerCase(), f, fm, { div: st.people === 'growth', note: st.people === 'growth' ? 'red shrank, green grew' : undefined });
    const g = growth(NATPT), gE = growth(NATES);
    const ageN = sc() === 'PT' ? NATPT.age : sc() === 'ES' ? NATES.age : Object.fromEntries(Object.keys(NATPT.age || {}).map(k => [k, (NATPT.age[k] || 0) + ((NATES.age || {})[k] || 0)]));
    return (sc() === 'PT' ? kpis([['Population', fmtN(NATPT.pop), 'Censos 2021'], ['Growth 2021–25', g == null ? '—' : (g >= 0 ? '+' : '') + pct(g), 'INE annual estimates'], ['Aged 65+', pct(share65(NATPT), 0), 'Censos 2021']])
      : sc() === 'ES' ? kpis([['Population', fmtN(NATES.pop), '2021'], ['Growth 2021–25', gE == null ? '—' : (gE >= 0 ? '+' : '') + pct(gE), 'INE padrón, 1 January'], ['Aged 65+', pct(share65(NATES), 0), 'Censo 2021']])
      : kpis([['Population', fmtN(NAT.pop), sc() === 'ES' ? '2021' : '2021 (Andorra 2021, Gibraltar 2016)'], ['Area', int(NAT.area) + ' km²', ''], ['Density', int(NAT.pop / NAT.area) + ' /km²', '']])) +
      `<h3>Population by ${distHead()}</h3>` + barList(DISTS.slice().sort((a, b) => b.pop - a.pop).map(d => ({ l: d.name, v: d.pop, h: 'd:' + d.code })), int) +
      `<h3>Rank the municipalities</h3>` + segs('people', Object.entries(OPTS).map(([k, v]) => [k, v[0]]), st.people) +
      `<p class="cap">The map is tinted by the measure you pick here.</p>` +
      `<div class="row2"><div><div class="sect">Highest</div>${barList(munisRank(f, 10, -1).map(m => ({ l: m.name, v: f(m), h: 'm:' + m.dico })), fm)}</div><div><div class="sect">Lowest</div>${barList(munisRank(f, 10, 1).map(m => ({ l: m.name, v: f(m), h: 'm:' + m.dico, c: '#8a7d68' })), fm)}</div></div>` +
      `<h3>Generations</h3><p class="cap">Residents by age, census 2021.</p>` + barList((D.labels.age || []).map(([k, l]) => ({ l, v: ageN[k] / sum(ageN) })), v => pct(v, 0)) +
      (sc() !== 'ES' ? `<p class="cap">Portugal's growth uses INE's annual population estimates (31 December), which come from administrative records since 2021 and run higher than the census count used elsewhere; compare years within that series only.</p>` : '') +
      (sc() !== 'PT' ? `<p class="cap">Spain's growth uses INE's official municipal register (padrón) figures for 1 January.</p>` : '') +
      src([sc() !== 'ES' ? 'INE Censos 2021 (0012355 population by age, place of birth); INE annual estimates 0012918' : '', sc() !== 'PT' ? 'Spain: INE population via Eurostat GISCO LAU 2021; INE Censo de Población 2021 (68536 age, place of birth); INE padrón 29005' : ''].filter(Boolean).join('; ') + '.');
  },
  knowledge() {
    const sciShare = o => o.sci && sum(o.jobs) ? o.sci / sum(o.jobs) : null;
    const age = sc() === 'PT' ? '21+' : sc() === 'ES' ? '25+' : 'PT 21+, ES 25+';
    ovl = mkOvl(`residents ${age} with a degree (2021)`, m => m.degrees, v => pct(v, 0));
    const N0 = sc() === 'ES' ? NATES : NATPT;
    return (sc() === 'IB' ? kpis([['Degrees, Portugal', pct(NATPT.degrees, 0), 'residents 21+, 2021'], ['Degrees, Spain', pct(NATES.degrees, 0), 'residents 25+, 2021'], ['Science & tech workers', fmtN((NATPT.sci || 0) + (NATES.sci || 0)), 'ICT + professional (J + M)']])
      : kpis([['Have a degree', pct(N0.degrees, 0), `residents ${age}, 2021`], ['Science & tech workers', fmtN(N0.sci), 'ICT + professional (J + M)'], ['Share of jobs', pct(sciShare(N0)), 'census 2021']])) +
      `<h3>Degrees by ${distHead()}</h3>` + barList(DISTS.filter(d => d.degrees != null).sort((a, b) => b.degrees - a.degrees).map(d => ({ l: d.name, v: d.degrees, h: 'd:' + d.code })), v => pct(v, 0)) +
      `<h3>Most educated municipalities</h3>` + barList(munisRank(m => m.degrees, 12).map(m => ({ l: m.name, v: m.degrees, h: 'm:' + m.dico })), v => pct(v, 0)) +
      (sc() === 'IB' ? `<p class="cap">Portugal counts residents aged 21+, Spain those aged 25+ (INE Spain's municipal age bands do not split at 21), so Spain's shares are a little higher than a 21+ count would give.</p>` : '') +
      `<h3>Science & tech hubs</h3><p class="cap">Share of employed residents in information & communication and professional, scientific & technical services.</p>` +
      barList(CITIES.filter(c => sciShare(c) != null).sort((a, b) => sciShare(b) - sciShare(a)).map(c => ({ l: c.name, v: sciShare(c), h: 'c:' + c.name })), v => pct(v)) +
      `<button class="cvbtn" data-lens="degrees" style="margin-top:14px">Show the degrees lens <span>›</span></button>` +
      src([sc() !== 'ES' ? 'INE Censos 2021: 0012316 (higher education, 21+), 0012344 (employed by CAE section)' : '', sc() !== 'PT' ? 'INE Censo de Población 2021: 66600, 66620, 66623 (education), 69962, 69992 (employed by CNAE section)' : ''].filter(Boolean).join('; ') + '.');
  },
  culture() {
    WON = (D.sites || []).filter(s => s.kind === 'wonder' && inSc(s));
    const tour = o => o.jobs && sum(o.jobs) ? (o.jobs.I || 0) / sum(o.jobs) : null;
    ovl = mkOvl('jobs in hotels & restaurants (2021)', tour, v => pct(v, 1));
    // regional languages by population, from the languages lens data
    const LG = D.langs || {}, lname = new Map((LG.langs || []).map(l => [l.id, l.name])), lpop = {};
    for (const m of MUNI) if (inSc(m)) { const id = (LG.munis || {})[m.dico]; if (id) lpop[id] = (lpop[id] || 0) + (m.pop || 0); }
    const wines = ((D.wine || {}).regions || []).filter(r => sc() === 'IB' || r.country === sc());
    return (sc() !== 'IB' ? kpis([['Wonders', String(WON.length), 'World Heritage sites on the map'], ['Culture workers', fmtN(NAT.cult), 'arts & recreation (R)'], ['Hospitality jobs', fmtN(NAT.jobs.I), 'hotels & restaurants (I)']])
      : kpis([['Wonders', String(WON.length), 'World Heritage sites on the map'], ['Languages', String(Object.keys(lpop).length), 'traditional, by municipality'], ['Wine regions', String(wines.length), 'protected designations']])) +
      `<h3>Wonders of ${NAME[sc()]}</h3><p class="cap">Click a wonder to fly to it.</p>` +
      WON.map((s, i) => `<div class="bl" data-site="${i}" style="grid-template-columns:minmax(0,1fr) auto;cursor:pointer"><span class="lb"><b style="font-family:Cinzel,serif;color:var(--gold2)">${esc(s.name)}</b></span><span style="color:var(--mute);font-size:13px">${esc(((s.desc || '').match(/\d{4}/) || [''])[0])}</span></div>`).join('') +
      (Object.keys(lpop).length > 1 ? `<h3>Languages</h3><p class="cap">Residents by the traditional language of their municipality (bilingual areas count once, under the regional language).</p>` +
        barList(Object.entries(lpop).sort((a, b) => b[1] - a[1]).map(([id, v]) => ({ l: lname.get(id) || id, v })), fmtN, '#c79be8') +
        `<button class="cvbtn" data-lens="lang" style="margin-top:10px">Show the languages lens <span>›</span></button>` : '') +
      `<h3>Tourist economies</h3><p class="cap">Share of employed residents in hotels & restaurants${sc() !== 'PT' ? ' (Spain: municipalities of 500+ residents, the smallest INE publishes by sector)' : ''}.</p>` +
        barList(munisRank(tour, 12).map(m => ({ l: m.name, v: tour(m), h: 'm:' + m.dico })), v => pct(v)) +
      `<h3>Arts & recreation workers by city</h3>` + barList(CITIES.filter(c => c.cult != null).sort((a, b) => b.cult - a.cult).slice(0, 12).map(c => ({ l: c.name, v: c.cult, h: 'c:' + c.name })), int) +
      `<button class="cvbtn" data-lens="wine" style="margin-top:14px">Show the wine regions lens <span>›</span></button>` +
      src('UNESCO World Heritage List' + (sc() !== 'ES' ? '; INE Censos 2021 employed population by CAE section (0012344)' : '') + (sc() !== 'PT' ? '; INE Censo de Población 2021 employed by CNAE section (69962, 69992)' : '') + '; regional language laws (see the languages lens).');
  },
  land() {
    const cells = []; for (let k = 0; k < P.N; k++) if (P.owner[k] >= 0 && inSc(MUNI[P.muni[k]] || {})) cells.push(k);
    const cnt = {}; for (const k of cells) cnt[P.terr[k]] = (cnt[P.terr[k]] || 0) + 1;
    const top = cells.slice().sort((a, b) => P.elev[b] - P.elev[a]).slice(0, 10);
    const byD = {}; for (const k of cells) { const m = MUNI[P.muni[k]]; if (!m) continue; const d = P.dcode(m.dico); (byD[d] = byD[d] || []).push(P.elev[k]); }
    const hist = new Array(18).fill(0); for (const k of cells) hist[Math.min(17, Math.floor(P.elev[k] / 200))]++;
    while (hist.length > 6 && !hist[hist.length - 1]) hist.pop();
    const area = DISTS.slice().sort((a, b) => b.area - a.area);
    const SUB = P.SUB || [], FOREST = new Set(['broadleaf', 'conifer', 'mixedforest']), FARM = new Set(['arable', 'rice', 'vineyard', 'orchard', 'olive', 'pasture', 'mosaic', 'montado']);
    const share = set => m => { const i = P.muniIdx.get(m.dico), cs = P.cellsOf[i] || []; let n = 0, t = 0; for (const k of cs) if (SUB[k]) for (const c of SUB[k]) { t++; if (set.has(c)) n++; } return t ? n / t : null; };
    const meanEl = m => { const cs = P.cellsOf[P.muniIdx.get(m.dico)] || []; return cs.length ? cs.reduce((a, k) => a + P.elev[k], 0) / cs.length : null; };
    const LO = { forest: ['forest cover (CORINE 2018)', share(FOREST), v => pct(v, 0)], farm: ['farmland, vines, olives & montado', share(FARM), v => pct(v, 0)], elev: ['mean elevation', meanEl, v => int(v) + ' m'] };
    ovl = mkOvl(...LO[st.landOvl]);
    const covN = {}; let covT = 0; for (const k of cells) if (SUB[k]) for (const c of SUB[k]) { covN[c] = (covN[c] || 0) + 1; covT++; }
    const last = hist.length - 1;
    return kpis([['Area', int(NAT.area) + ' km²', sc() === 'PT' ? 'INE / DGT' : sc() === 'ES' ? 'INE via GISCO' : 'official areas'], ['Hexes', int(cells.length), '≈ ' + Math.round(2.598 * P.W.grid.radius ** 2) + ' km² each'], ['Highest hex', int(P.elev[top[0]]) + ' m', (MUNI[P.muni[top[0]]] || {}).name || '']]) +
      `<h3>Map overlay</h3>` + segs('landOvl', [['forest', 'Forest'], ['farm', 'Farmland'], ['elev', 'Elevation']], st.landOvl) +
      `<h3>What the land is made of</h3><p class="cap">Share of ${NAME[sc()]}'s sample points in each CORINE Land Cover 2018 class (seven per hexagon).</p>` +
      barList(Object.entries(covT ? covN : cnt).sort((a, b) => b[1] - a[1]).map(([t, v]) => ({ l: P.T[t].name, v: v / (covT || cells.length), c: P.T[t].c })), v => pct(v, 0)) +
      `<h3>Elevation</h3>` + barList(hist.map((v, i) => ({ l: i === last ? int(i * 200) + ' m +' : `${int(i * 200)}–${int(i * 200 + 200)} m`, v: v / cells.length })), v => pct(v, 0)) +
      `<h3>Highest hexes</h3>` + barList(top.map(k => { const m = MUNI[P.muni[k]] || {}; return { l: m.name || '', v: P.elev[k], h: 'm:' + m.dico }; }), v => int(v) + ' m', '#a9a197') +
      `<h3>Mean elevation by ${distHead()}</h3>` + barList(DISTS.filter(d => byD[d.code]).map(d => ({ l: d.name, v: byD[d.code].reduce((a, b) => a + b, 0) / byD[d.code].length, h: 'd:' + d.code })).sort((a, b) => b.v - a.v), v => int(v) + ' m', '#8f9157') +
      `<h3>Area by ${distHead()}</h3>` + barList(area.map(d => ({ l: d.name, v: d.area, h: 'd:' + d.code })), v => int(v) + ' km²') +
      src('Copernicus CORINE Land Cover 2018; SRTM 90 m via OpenTopoData; ' + (sc() !== 'ES' ? 'INE / DGT areas (0011866); CAOP boundaries' : '') + (sc() === 'IB' ? '; ' : '') + (sc() !== 'PT' ? 'Eurostat GISCO LAU 2021 boundaries and areas' : '') + '.');
  },
  explorer() {
    const incL = sc() === 'PT' ? 'Income per taxpayer' : sc() === 'ES' ? 'Income per tax return' : 'Income (PT taxpayer / ES return)';
    const ALLCOLS = [['pop', 'Population', int], ['area', 'Area km²', v => int(v)], ['density', 'Density /km²', v => int(v)], ['gold', 'GDP (estimate)', eur], ['gdppp', 'GDP per person', v => '€' + int(v)], ['unemp', 'Unemployment', v => pct(v)],
      ['degrees', 'Degree share', v => pct(v, 0)], ['income', incL, v => '€' + int(v)], ['incomeMedian', 'Median income per return', v => '€' + int(v)], ['incomeDisp', 'Disposable income per return', v => '€' + int(v)], ['earnings', 'Monthly earnings', v => '€' + int(v)], ['ipc', 'Purchasing power', v => v.toFixed(0)],
      ['house', 'House €/m²', v => '€' + int(v)], ['rent', 'Rent €/m²', v => '€' + v.toFixed(2)], ['growth', 'Growth 2021–25', v => pct(v)], ['old', 'Aged 65+', v => pct(v, 0)], ['abroad', 'Born abroad', v => pct(v, 0)],
      ['exports', 'Exports of goods', eur], ['elecpp', 'Electricity kWh/person', v => int(v)], ['military', 'Armed forces residents', int],
      ['sci', 'Science workers', int], ['cult', 'Culture workers', int], ['food', 'Farm workers', int], ['prod', 'Production workers', int],
      ['tmean', 'Mean temperature °C', v => v.toFixed(1)], ['tmaxw', 'Summer highs °C', v => v.toFixed(1)], ['tminc', 'Winter lows °C', v => v.toFixed(1)], ['rain', 'Rainfall mm', v => int(v)]];
    const val = (o, k) => k === 'gdppp' ? perPerson(o) : k === 'growth' ? growth(o) : k === 'old' ? share65(o) : k === 'abroad' ? abroad(o) : k === 'elecpp' ? (o.elec && o.pop ? o.elec / o.pop : null) : k === 'military' ? (o.occ ? o.occ.o0 : null) : k === 'density' ? (o.density || (o.pop && o.area ? o.pop / o.area : null)) : k === 'income' || k === 'incomeMedian' || k === 'incomeDisp' ? (o[k] ?? null) : (o[k] ?? null);
    const lvl = st.exLevel, rows = lvl === 'munis' ? MUNI.filter(m => inSc(m) && m.cells !== 0).map(m => ({ o: m, h: 'm:' + m.dico, n: m.name })) : lvl === 'dists' ? DISTS.map(d => ({ o: d, h: 'd:' + d.code, n: d.name })) : CITIES.map(c => ({ o: c, h: 'c:' + c.name, n: c.name }));
    // only the measures this level and scope have figures for
    const COLS = ALLCOLS.filter(([k]) => rows.filter(r => val(r.o, k) != null).length >= 3);
    const has = k => COLS.some(c => c[0] === k);
    if (!has(st.exX)) st.exX = has('density') ? 'density' : COLS[0][0];
    if (!has(st.exY)) st.exY = has('income') ? 'income' : COLS[1][0];
    if (!has(st.exSort)) st.exSort = 'pop';
    const cx = COLS.find(c => c[0] === st.exX), cy = COLS.find(c => c[0] === st.exY);
    const pts = rows.filter(r => val(r.o, st.exX) != null && val(r.o, st.exY) != null);
    const xs = pts.map(r => val(r.o, st.exX)), ys = pts.map(r => val(r.o, st.exY));
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), Wd = 520, Hd = 320, pad = 44;
    const X = v => pad + (v - x0) / ((x1 - x0) || 1) * (Wd - pad - 12), Y = v => Hd - pad + 8 - (v - y0) / ((y1 - y0) || 1) * (Hd - pad - 16);
    const pmax = Math.max(...pts.map(r => r.o.pop || 0));
    const n = xs.length, mx = xs.reduce((a, b) => a + b, 0) / n, my = ys.reduce((a, b) => a + b, 0) / n;
    const r = xs.reduce((a, x, i) => a + (x - mx) * (ys[i] - my), 0) / Math.sqrt(xs.reduce((a, x) => a + (x - mx) ** 2, 0) * ys.reduce((a, y) => a + (y - my) ** 2, 0));
    const sorted = rows.slice().sort((a, b) => (val(b.o, st.exSort) ?? -Infinity) - (val(a.o, st.exSort) ?? -Infinity));
    const opt = sel => COLS.map(([k, l]) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${esc(l)}</option>`).join('');
    const colOf = o => P.distColor(o.dico ? P.dcode(o.dico) : o.district || o.code);
    const many = sc() !== 'PT' && lvl === 'munis';
    circles = null;
    { const c = COLS.find(x => x[0] === st.exSort); const dv = new Map(DISTS.map(d => [d.code, val(d, st.exSort)]));
      ovl = lvl === 'cities' ? null : mkOvl((lvl === 'dists' ? distWord() + ' ' : '') + c[1].toLowerCase() + ' (the sort column)', m => lvl === 'dists' ? dv.get(P.dcode(m.dico)) : val(m, st.exSort), c[2]); }
    const shown = lvl === 'munis' ? 60 : 99;
    return `<p class="lead">Pick a level and two numbers. Each dot is a place, sized by population; hover to find it on the map, click to go there. The lists only offer measures that ${esc(NAME[sc()])} has figures for.</p>` +
      segs('exLevel', [['munis', 'Municipalities'], ['dists', sc() === 'PT' ? 'Districts' : sc() === 'ES' ? 'Provinces' : 'Districts & provinces'], ['cities', 'Cities']], lvl) +
      `<div class="row2"><label class="cap">Across (x)<br><select data-sel="exX">${opt(st.exX)}</select></label><label class="cap">Up (y)<br><select data-sel="exY">${opt(st.exY)}</select></label></div>` +
      (pts.length ? `<svg class="sc" viewBox="0 0 ${Wd} ${Hd}"><line x1="${pad}" y1="${Hd - pad + 8}" x2="${Wd - 10}" y2="${Hd - pad + 8}" stroke="#5a4630"/><line x1="${pad}" y1="8" x2="${pad}" y2="${Hd - pad + 8}" stroke="#5a4630"/>
        <text x="${pad}" y="${Hd - 12}" fill="#b9ab8c" font-size="12">${esc(cx[2](x0))}</text><text x="${Wd - 10}" y="${Hd - 12}" fill="#b9ab8c" font-size="12" text-anchor="end">${esc(cx[2](x1))}</text>
        <text x="${(Wd + pad) / 2}" y="${Hd - 12}" fill="#e7cf93" font-size="13" text-anchor="middle">${esc(cx[1])} →</text>
        <text x="${pad - 6}" y="${Hd - pad + 8}" fill="#b9ab8c" font-size="12" text-anchor="end">${esc(cy[2](y0))}</text><text x="${pad - 6}" y="18" fill="#b9ab8c" font-size="12" text-anchor="end">${esc(cy[2](y1))}</text>
        <text x="${pad + 8}" y="22" fill="#e7cf93" font-size="13">↑ ${esc(cy[1])}</text>
        ${pts.sort((a, b) => (b.o.pop || 0) - (a.o.pop || 0)).map(p => `<circle data-h="${esc(p.h)}" cx="${X(val(p.o, st.exX)).toFixed(1)}" cy="${Y(val(p.o, st.exY)).toFixed(1)}" r="${((many ? 1.5 : 3) + 13 * Math.sqrt((p.o.pop || 0) / pmax)).toFixed(1)}" fill="${colOf(p.o)}" fill-opacity=".7" stroke="#1a140f" stroke-width="${many ? .4 : 1}"><title>${esc(p.n)}: ${esc(cx[2](val(p.o, st.exX)))}, ${esc(cy[2](val(p.o, st.exY)))}</title></circle>`).join('')}</svg>
      <p class="cap">${pts.length} places · correlation r = ${isFinite(r) ? r.toFixed(2) : '—'} (population-unweighted)</p>` : `<p class="cap">No place has both figures.</p>`) +
      `<h3>Table</h3><label class="cap">Sort by <select data-sel="exSort">${opt(st.exSort)}</select></label>
      <div class="scroll"><table><thead><tr><th>#</th><th>Place</th><th class="n">${esc(COLS.find(c => c[0] === st.exSort)[1])}</th><th class="n">${esc(cx[1])}</th><th class="n">${esc(cy[1])}</th></tr></thead><tbody>${sorted.slice(0, shown).map((rw, i) => {
        const f = k => { const c = COLS.find(x => x[0] === k), v = val(rw.o, k); return v == null ? '—' : c[2](v); };
        return `<tr data-h="${esc(rw.h)}"><td>${i + 1}</td><td>${esc(rw.n)}</td><td class="n">${esc(f(st.exSort))}</td><td class="n">${esc(f(st.exX))}</td><td class="n">${esc(f(st.exY))}</td></tr>`; }).join('')}</tbody></table></div>
      ${rows.length > shown ? `<p class="cap">Showing the first ${shown} of ${int(rows.length)}; change the sort to see others.</p>` : ''}` +
      src((sc() !== 'ES' ? 'All INE indicators listed under Help → Sources' : '') + (sc() === 'IB' ? '; ' : '') + (sc() !== 'PT' ? 'Spain: INE population via GISCO LAU 2021, INE Censo de Población 2021 and padrón, AEAT IRPF 2024' : '') + '; climate: CHELSA 1981–2010.');
  },
};

/* ---------- council & shell ---------- */
let curK = null;
function council() {
  circles = null; ovl = null;
  const groups = [...new Set(ADV.map(a => a.g))];
  return `<div class="kick">Your council</div><h2>Advisors</h2><p class="lead">Each advisor opens a dashboard on one part of ${sc() === 'IB' ? 'Iberia' : NAME[sc()]}'s real economy. Hover anything to see it on the map, hover the map to find it in the charts, and click to drill in.</p>` +
    (sc() !== 'PT' ? `<p class="cap">Both countries have their 2021 census (ages, birthplace, education, work and jobs). GDP, earnings, housing, trade, electricity and the military are Portugal only; advisors say so where it matters.</p>` : '') +
    groups.map(g => `<div class="sect">${esc(g)}</div>` + ADV.filter(a => a.g === g).map(a => `<button class="card" data-adv="${a.k}"><span class="em">${EMB[a.k]}</span><span><small>${esc(a.t.toUpperCase())}</small><b>${esc(a.n)}</b><span>${esc(a.d)}</span></span></button>`).join('')).join('') +
    `<p class="cap" style="margin-top:14px">Portugal: public data from INE (Statistics Portugal): Censos 2021, regional accounts, population estimates, trade, electricity, tax, earnings and housing statistics; plus port, airport, grid and defence sources, UNESCO and SRTM. Spain: INE via Eurostat GISCO, the tax agency (AEAT), Aena, Puertos del Estado, OpenStreetMap and regional language laws. Each dashboard lists its sources at the bottom.</p>`;
}
const SCOPES = [['PT', 'Portugal'], ['ES', 'Spain'], ['IB', 'All']];
function render(k) {
  curK = k; scope();
  const a = ADV.find(x => x.k === k);
  el.innerHTML = `<div class="bar0"><button class="ab ${!a ? 'on' : ''}" data-adv="council" title="All advisors" aria-label="All advisors">${EMB.council}</button>${ADV.map(x => `<button class="ab ${x.k === k ? 'on' : ''}" data-adv="${x.k}" title="${esc(x.n)}" aria-label="${esc(x.n)}">${EMB[x.k]}</button>`).join('')}<button class="close" id="advclose" aria-label="Close advisors">✕</button></div>
    <div class="scope"><span>Country</span><div class="seg" role="radiogroup" aria-label="Country">${SCOPES.map(([v, l]) => `<button role="radio" aria-checked="${v === sc()}" data-nat="${v}" class="${v === sc() ? 'on' : ''}">${l}</button>`).join('')}</div></div>
    <div class="bd">${a ? `<div style="display:flex;gap:14px;align-items:center;margin-bottom:12px"><span class="card" style="display:contents"><span class="em">${EMB[a.k]}</span></span><div><div class="kick">${esc(a.t)}</div><h2>${esc(a.n)}</h2></div></div><p class="lead">${esc(a.d)}</p>` + DASH[k]() : council()}</div>`;
  el.querySelector('#advclose').onclick = () => close();
  el.querySelectorAll('[data-adv]').forEach(b => b.onclick = () => go(b.dataset.adv === 'council' ? null : b.dataset.adv));
  el.querySelectorAll('[data-seg]').forEach(s => s.querySelectorAll('button').forEach(b => b.onclick = () => { st[s.dataset.seg] = b.dataset.v; rerender(); }));
  el.querySelectorAll('[data-sel]').forEach(s => s.onchange = () => { st[s.dataset.sel] = s.value; rerender(); });
  el.querySelectorAll('[data-tog]').forEach(c => c.onchange = () => { st[c.dataset.tog] = c.checked; rerender(); });
  el.querySelectorAll('[data-lens]').forEach(b => b.onclick = () => P.setLens(b.dataset.lens));
  el.querySelectorAll('[data-site]').forEach(b => { const s = WON[+b.dataset.site]; if (s) b.onclick = () => P.flyTo(s.x, s.y, 7); });
  el.querySelectorAll('[data-nat]').forEach(b => b.onclick = () => { if (P.setNation) P.setNation(b.dataset.nat); else { P.S.nation = b.dataset.nat; rerender(); } });
  bindHover(el);
  beacon = null; renderChip();
  P.redraw();
}
function rerender() { const top = el.querySelector('.bd').scrollTop; render(curK); el.querySelector('.bd').scrollTop = top; }
function go(k, push = true) {
  if (window.PTX.closeCityView && document.getElementById('cv') && document.getElementById('cv').style.display === 'flex') window.PTX.closeCityView();
  P.closeSheet(); el.style.display = 'flex'; render(k); el.querySelector('.bd').scrollTop = 0;
  if (push) history.replaceState(null, '', '#advisor-' + (k || 'council'));
}
function close(clearHash = true) {
  el.style.display = 'none'; circles = null; ovl = null; beacon = null; hl(null); curK = null; renderChip();
  if (clearHash && location.hash.startsWith('#advisor-')) history.replaceState(null, '', location.pathname + location.search);
}
document.getElementById('advisorsBtn').onclick = () => el.style.display === 'flex' ? close() : go(null);
window.PTX.closeAdvisors = close;
/* the top bar's country button and this panel's switch share P.S.nation */
window.PTX.onNation = () => { scope(); if (el.style.display === 'flex') rerender(); };
/* for the share image: the tint on the map now, if any */
window.PTX.ovlInfo = () => (ovl && st.ovl && el.style.display === 'flex') ? { label: ovl.label, pal: ovl.div ? DIV : SEQ, ticks: ovl.ticks.map(v => ovl.fmt(v)), note: ovl.note, advisor: curK } : null;
const prevRoute = window.PTX.route;
window.PTX.route = h => {
  if (h.startsWith('advisor-')) { const k = h.slice(8); go(ADV.some(a => a.k === k) ? k : null, false); return true; }
  if (el.style.display === 'flex' && !h.startsWith('city-')) close(false);
  return prevRoute ? prevRoute(h) : false;
};
addEventListener('keydown', e => { if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return; if (e.key === 'Escape' && el.style.display === 'flex') close(); if (e.key.toLowerCase() === 'a' && !e.metaKey && !e.ctrlKey) (el.style.display === 'flex' ? close() : go(null)); });
})();
