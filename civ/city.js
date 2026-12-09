/* City view: a full city screen for a metro area or city, opened from its banner. */
(() => {
const P = window.PT; if (!P) return;
const { D, MUNI, CITIES, esc, fmtN, eur, pct, int } = P;
const NAT = D.national;
window.PTX = window.PTX || {};

/* ---------- styles ---------- */
const css = document.createElement('style');
css.textContent = `
#cv{position:fixed;left:10px;top:60px;bottom:10px;width:min(520px,calc(100vw - 20px));z-index:7;display:none;flex-direction:column;overflow:hidden}
#cv .hd{padding:16px 18px 10px;border-bottom:1px solid rgba(201,164,92,.25);position:relative}
#cv .kick{font:700 12px "Source Sans 3";letter-spacing:.14em;color:var(--gold);text-transform:uppercase}
#cv .nm{display:flex;align-items:center;gap:10px;margin:4px 0 2px;padding-right:40px}
#cv .nm b{font:800 30px/1 Cinzel,serif;color:var(--gold2)}
#cv .pill{font:700 13px "Source Sans 3";padding:3px 9px;border-radius:12px;color:#10161c}
#cv .full{color:var(--mute);font-size:14px}
#cv .tag{display:inline-flex;gap:6px;align-items:center;margin-top:8px;padding:4px 10px;border:1px solid var(--line);border-radius:14px;font:800 12px Cinzel,serif;color:var(--gold2);letter-spacing:.08em}
#cv .ranks{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:10px}
#cv .rk{text-align:center;background:rgba(0,0,0,.3);border:1px solid rgba(201,164,92,.22);border-radius:8px;padding:6px 2px}
#cv .rk strong{display:block;font:800 18px Cinzel,serif;color:var(--gold2)}
#cv .rk small{font-size:12px;color:var(--mute)}
#cv .tbs{display:flex;gap:4px;padding:8px 12px;border-bottom:1px solid rgba(201,164,92,.25);overflow-x:auto}
#cv .tbs button{flex:none;background:#120d09;border:1px solid var(--line);border-radius:16px;padding:7px 13px;min-height:36px;font:800 12px Cinzel,serif;letter-spacing:.08em}
#cv .tbs button.on{background:#5a4420;color:#fff}
#cv .bd{overflow:auto;padding:12px 18px 18px;flex:1}
#cv h5{font:800 15px Cinzel,serif;color:var(--gold);margin:18px 0 2px;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
#cv h5 small{font:400 12px "Source Sans 3";color:var(--mute)}
#cv .cap{font-size:13px;color:var(--mute);margin:0 0 8px}
.kp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.kp div{background:rgba(0,0,0,.28);border:1px solid rgba(201,164,92,.22);border-radius:8px;padding:8px 10px}
.kp strong{display:block;font:800 21px Cinzel,serif;color:var(--ink)}
.kp small{display:block;font-size:12px;color:var(--mute)}
.picto{display:flex;gap:6px;align-items:flex-end;flex-wrap:wrap}
.pg{display:flex;flex-direction:column;align-items:flex-start;min-width:0}
.pg .figs{display:flex;flex-wrap:wrap;gap:1px;max-width:100%}
.pg svg{width:15px;height:24px;flex:none}
.pg span{font-size:12px;color:var(--mute);line-height:1.2;margin-top:3px;max-width:9em}
.pg span b{color:var(--ink);font-weight:700}
.up{color:#8fe07f}.dn{color:#f0907a}
.dist{display:grid;grid-template-columns:40px minmax(0,1fr) auto;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(201,164,92,.15)}
.dist .ic{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--gold);background:#2a1f12}
.dist .ic svg{width:22px;height:22px}
.dist b{font:800 15px Cinzel,serif;color:var(--gold2)}
.dist small{display:block;color:var(--mute);font-size:13px}
.dist em{font-style:normal;font-weight:700;font-variant-numeric:tabular-nums}
.cmp td.n{font-variant-numeric:tabular-nums}
.cmp .bb{height:6px;border-radius:3px;background:var(--gold);margin-top:3px}
.cmp .bb.b2{background:#7fb3e8}
#cv select{font:16px "Source Sans 3";color:var(--ink);background:#120d09;border:1px solid var(--line);border-radius:8px;padding:8px 10px;min-height:44px;width:100%}
#cv tr[data-dico]{cursor:pointer}#cv tr[data-dico]:hover{background:rgba(255,220,150,.08)}
@media(max-width:760px){#cv{top:auto;height:62vh;left:6px;right:6px;width:auto;bottom:6px}#cv .nm b{font-size:22px}#cv .hd{padding:10px 14px 8px}#cv .full{display:none}#cv .tag{margin-top:4px}#cv .ranks{margin-top:6px}#cv .rk{padding:3px 2px}#cv .rk strong{font-size:15px}#cv .bd{padding:10px 14px 16px}}
`;
document.head.appendChild(css);

const el = document.createElement('div'); el.id = 'cv'; el.className = 'panel';
el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'City view');
document.body.appendChild(el);

/* ---------- helpers ---------- */
const sum = o => o ? Object.values(o).reduce((a, b) => a + (b || 0), 0) : 0;
const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cityBySlug = new Map(CITIES.map(c => [slug(c.name), c]));
const perPerson = o => o.gold && o.pop ? o.gold / o.pop : null;
const growth = o => o.popSeries && o.popSeries['2021'] && o.popSeries['2025'] ? o.popSeries['2025'] / o.popSeries['2021'] - 1 : null;
function rankOf(c, f) { const v = f(c); if (v == null) return '—'; return '#' + (1 + CITIES.filter(x => (f(x) ?? -Infinity) > v).length); }

/* largest-remainder rounding to n figures */
function figures(parts, n) {
  const tot = parts.reduce((a, p) => a + p.v, 0) || 1;
  const raw = parts.map(p => p.v / tot * n), fl = raw.map(Math.floor);
  let left = n - fl.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - fl[i], i]).sort((a, b) => b[0] - a[0]).slice(0, left).forEach(([, i]) => fl[i]++);
  return fl;
}
const PERSON = c => `<svg viewBox="0 0 10 16"><circle cx="5" cy="3" r="2.6" fill="${c}"/><path d="M1 16V9.5C1 7 2.6 6 5 6s4 1 4 3.5V16z" fill="${c}"/></svg>`;
const PCOL = ['#e7cf93', '#7fb3e8', '#9be07f', '#e8917f', '#c79be8', '#7fe0d0', '#e0e07f', '#e87fb8', '#f0b07a', '#a3c4f0'];
/* labels: [[key,label]] ; obj: counts ; nat: national counts */
function pictoRow(title, sub, labels, obj, natObj, n = 20) {
  if (!obj || !sum(obj)) return '';
  const parts = labels.map(([k, l]) => ({ k, l, v: obj[k] || 0 }));
  const tot = sum(obj), ntot = sum(natObj), fig = figures(parts, n);
  return `<h5>${esc(title)} <small>${esc(sub)} · each figure ≈ ${esc(fmtN(tot / n))}</small></h5><div class="picto">${parts.map((p, i) => {
    if (!fig[i] && p.v / tot < .005) return '';
    const sh = p.v / tot, ns = natObj ? (natObj[p.k] || 0) / ntot : null, r = ns ? sh / ns : 1;
    const mark = r >= 1.5 ? '<b class="up" title="At least 1.5× the national share">▲</b>' : r <= .67 && ns > .01 ? '<b class="dn" title="At most 0.67× the national share">▼</b>' : '';
    return `<div class="pg" title="${esc(p.l)}: ${int(p.v)} (${pct(sh)}; Portugal ${ns == null ? '—' : pct(ns)})"><div class="figs">${PERSON(PCOL[i % PCOL.length]).repeat(fig[i]) || '<svg viewBox="0 0 10 16"></svg>'}</div><span>${esc(p.l)}<br><b>${pct(sh, 0)}</b> ${mark}</span></div>`;
  }).join('')}</div>`;
}

/* ---------- districts (specialisations) ---------- */
const DISTRICTS = [
  { k: 'farm', name: 'Farmland', jobs: ['A'], icon: 'grain', desc: 'Agriculture, forestry and fishing' },
  { k: 'mine', name: 'Quarry', jobs: ['B'], icon: 'pick', desc: 'Mining and quarrying' },
  { k: 'ind', name: 'Industrial zone', jobs: ['C'], icon: 'gear', desc: 'Manufacturing' },
  { k: 'power', name: 'Waterworks & power', jobs: ['D', 'E'], icon: 'drop', desc: 'Energy, water and waste' },
  { k: 'build', name: 'Builders’ yard', jobs: ['F'], icon: 'stone', desc: 'Construction' },
  { k: 'market', name: 'Market', jobs: ['G'], icon: 'coin', desc: 'Retail and wholesale' },
  { k: 'harbour', name: 'Harbour & depot', jobs: ['H'], icon: 'anchor', desc: 'Transport and storage' },
  { k: 'inn', name: 'Hospitality quarter', jobs: ['I'], icon: 'bed', desc: 'Hotels and restaurants' },
  { k: 'campus', name: 'Campus', jobs: ['J', 'M'], icon: 'flask', desc: 'Information, professional and scientific services' },
  { k: 'bank', name: 'Counting house', jobs: ['K', 'L'], icon: 'coin', desc: 'Finance, insurance and real estate' },
  { k: 'admin', name: 'Service bureau', jobs: ['N', 'S'], icon: 'gear', desc: 'Administrative and other services' },
  { k: 'gov', name: 'Civic centre', jobs: ['O', 'U'], icon: 'temple', desc: 'Public administration' },
  { k: 'school', name: 'Schools', jobs: ['P'], icon: 'book', desc: 'Education' },
  { k: 'hosp', name: 'Hospital', jobs: ['Q'], icon: 'cross', desc: 'Health and social care' },
  { k: 'theatre', name: 'Theatre square', jobs: ['R'], icon: 'mask', desc: 'Arts, entertainment and recreation' },
];
const SVGI = {
  grain: '<path d="M12 22V4M12 8l-4-3M12 8l4-3M12 13l-4-3M12 13l4-3M12 18l-4-3M12 18l4-3" stroke="#e7cf93" stroke-width="2" fill="none"/>',
  pick: '<path d="M5 20L15 8M4 9c4-5 11-6 16-2" stroke="#e7cf93" stroke-width="2.2" fill="none"/>',
  gear: '<circle cx="12" cy="12" r="6" fill="none" stroke="#e7cf93" stroke-width="3" stroke-dasharray="3 2"/><circle cx="12" cy="12" r="2.5" fill="#e7cf93"/>',
  drop: '<path d="M12 3c4 6 6 9 6 12a6 6 0 01-12 0c0-3 2-6 6-12z" fill="#7fb3e8"/>',
  stone: '<path d="M4 19l2-9 7-5 7 5-1 9z" fill="#c9b79a"/>',
  coin: '<circle cx="12" cy="12" r="8" fill="#e0b23a"/><text x="12" y="16" font-size="10" text-anchor="middle" fill="#6b4a00" font-weight="700">€</text>',
  anchor: '<path d="M12 5v15M8 8h8M5 13c0 4 3 7 7 7s7-3 7-7" stroke="#e7cf93" stroke-width="2" fill="none"/><circle cx="12" cy="4" r="2" fill="#e7cf93"/>',
  bed: '<path d="M3 18V7M3 13h18v5M7 13v-3h6a3 3 0 013 3" stroke="#e7cf93" stroke-width="2" fill="none"/>',
  flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3" stroke="#6cb6ff" stroke-width="2" fill="none"/>',
  temple: '<path d="M3 9l9-5 9 5zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18" stroke="#e7cf93" stroke-width="2" fill="none"/>',
  book: '<path d="M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z" stroke="#e7cf93" stroke-width="1.8" fill="none"/>',
  cross: '<path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z" fill="#f08a8a"/>',
  mask: '<path d="M4 4h16v7c0 5-3.6 9-8 9s-8-4-8-9z" fill="#b58cff"/><path d="M8.5 14.5c2 2 5 2 7 0" stroke="#2a1840" stroke-width="1.6" fill="none"/>',
};
const NATJOBS = NAT.jobs, NATEMP = sum(NATJOBS);
function districtsOf(o) {
  const tot = sum(o.jobs) || 1;
  return DISTRICTS.map(d => {
    const v = d.jobs.reduce((a, k) => a + (o.jobs[k] || 0), 0), nv = d.jobs.reduce((a, k) => a + (NATJOBS[k] || 0), 0);
    return Object.assign({}, d, { v, share: v / tot, lq: nv ? (v / tot) / (nv / NATEMP) : 0 });
  });
}
function specialty(o) {
  const ds = districtsOf(o).filter(d => d.share > .02).sort((a, b) => b.lq - a.lq);
  if (!ds.length || ds[0].lq < 1.3) return { name: 'Diversified', icon: 'coin' };
  const names = { farm: 'Agrarian', mine: 'Mining', ind: 'Industrial', power: 'Utility', build: 'Builder', market: 'Trading', harbour: 'Logistics', inn: 'Tourist', campus: 'Knowledge', bank: 'Financial', admin: 'Services', gov: 'Administrative', school: 'Scholarly', hosp: 'Healing', theatre: 'Cultural' };
  return { name: names[ds[0].k], icon: ds[0].icon };
}

/* ---------- map overlay for the open city ---------- */
let cur = null, curDistricts = [], placed = [];
function placeDistricts(c) {
  // put the city's specialised districts on its hexes, nearest the centre first
  const idx = c.munis.map(d => P.muniIdx.get(d)).filter(i => i != null);
  const cells = [].concat(...idx.map(i => P.cellsOf[i]));
  const ax = c.x, ay = c.y;
  cells.sort((a, b) => Math.hypot(P.cx(a) - ax, P.cy(a) - ay) - Math.hypot(P.cx(b) - ax, P.cy(b) - ay));
  const ds = districtsOf(c).filter(d => d.share > .01).sort((a, b) => b.lq * Math.sqrt(b.share) - a.lq * Math.sqrt(a.share)).slice(0, Math.min(8, Math.max(3, Math.floor(cells.length / 2))));
  placed = []; const used = new Set();
  // spread them out: block cells within a radius that suits the city's size
  const gap = Math.max(6.5, Math.sqrt(cells.length) * 1.5);
  ds.forEach(d => {
    const k = cells.find(x => !used.has(x));
    if (k == null) return; used.add(k);
    for (const n of cells) if (Math.hypot(P.cx(n) - P.cx(k), P.cy(n) - P.cy(k)) < gap) used.add(n);
    placed.push({ k, d });
  });
}
const imgCache = {};
function iconImg(name) {
  if (imgCache[name]) return imgCache[name];
  const im = new Image(); im.src = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${SVGI[name]}</svg>`);
  im.onload = () => P.redraw(); imgCache[name] = im; return im;
}
P.HOOKS.under.push((ctx, x0, y0) => {
  if (!cur) return;
  const set = new Set(cur.munis.map(d => P.muniIdx.get(d)));
  ctx.save(); ctx.translate(x0, y0); ctx.scale(P.cam.z, P.cam.z);
  // dim everything else
  ctx.beginPath(); ctx.rect(-50, -50, P.W.width + 100, P.W.height + 100);
  for (const i of set) for (const k of P.cellsOf[i] || []) P.hexPath(ctx, P.cx(k), P.cy(k));
  ctx.fillStyle = 'rgba(6,12,22,.55)'; ctx.fill('evenodd');
  ctx.beginPath(); for (const i of set) for (const k of P.cellsOf[i] || []) P.hexPath(ctx, P.cx(k), P.cy(k));
  ctx.strokeStyle = 'rgba(255,233,168,.5)'; ctx.lineWidth = .6 / P.cam.z * 2; ctx.stroke();
  ctx.restore();
  const r = Math.max(9, Math.min(22, P.cam.z * 2.6));
  for (const p of placed) {
    const [sx, sy] = P.toScreen(P.cx(p.k), P.cy(p.k));
    ctx.fillStyle = '#2a1f12'; ctx.strokeStyle = '#e7cf93'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill(); ctx.stroke();
    const im = iconImg(p.d.icon); if (im.complete) ctx.drawImage(im, sx - r * .65, sy - r * .65, r * 1.3, r * 1.3);
    if (P.cam.z > 3) { ctx.font = '700 12px "Source Sans 3"'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(p.d.name, sx, sy + r + 3); ctx.fillStyle = '#f3ead6'; ctx.fillText(p.d.name, sx, sy + r + 3); }
  }
});

/* ---------- panel ---------- */
let tab = 'citizens', cmpWith = null;
function vsNat(v, n, f, higherGood = true) {
  if (v == null || n == null) return '';
  const up = v > n * 1.001, dn = v < n * .999;
  return `<span class="${up === higherGood ? 'up' : dn ? 'dn' : ''}">${up ? '▲' : dn ? '▼' : '='}</span> PT ${esc(f(n))}`;
}
/* ---------- Spain: population, income, land and climate (census detail not loaded yet) ---------- */
const NATES = D.nationalES || {};
const anchorOf = c => MUNI[P.muniIdx.get(c.anchor || c.munis[0])] || {};
const density = x => x.pop && x.area ? x.pop / x.area : null;
const LCAT = [['Built-up', ['urban', 'industrial'], '#b8b2a6'], ['Farmland', ['arable', 'rice', 'vineyard', 'orchard', 'olive', 'pasture', 'mosaic', 'montado'], '#d9c36a'],
  ['Forest', ['broadleaf', 'conifer', 'mixedforest'], '#5f9a4e'], ['Scrub and open land', null, '#9a8a62']];
function landMix(c) {
  const cnt = LCAT.map(() => 0); let t = 0;
  for (const d of c.munis) for (const k of P.cellsOf[P.muniIdx.get(d)] || []) for (const cl of P.SUB[k] || []) { t++; const i = LCAT.findIndex(x => x[1] && x[1].includes(cl)); cnt[i < 0 ? 3 : i]++; }
  return t ? LCAT.map((x, i) => [x[0], cnt[i] / t, x[2]]) : null;
}
const lensName = (key, v) => { const L = P.LENSES.find(l => l.key === key); return L && v != null ? P.fmtLens(L, v) : '—'; };
function climateRows(m) {
  return [['Mean temperature', m.tmean, v => v.toFixed(1) + ' °C'], ['Summer days (warmest month max)', m.tmaxw, v => v.toFixed(1) + ' °C'], ['Winter nights (coldest month min)', m.tminc, v => v.toFixed(1) + ' °C'], ['Rainfall', m.rain, v => int(v) + ' mm/yr']]
    .filter(r => r[1] != null).map(r => `<tr><td>${esc(r[0])}</td><td class="n">${esc(r[2](r[1]))}</td></tr>`).join('');
}
function rankIn(c, f, pool) { const v = f(c); if (v == null) return '—'; return '#' + (1 + pool.filter(x => (f(x) ?? -Infinity) > v).length); }
function bodyES(c) {
  const m = anchorOf(c);
  if (tab === 'overview') {
    const rows = [['Population', int(c.pop), int(NATES.pop), '2021'], ['Area', int(c.area) + ' km²', int(NATES.area) + ' km²', ''],
      ['Density', density(c) ? int(density(c)) + ' /km²' : '—', int(NATES.pop / NATES.area) + ' /km²', ''],
      ['Gross income per tax return', c.income ? '€' + int(c.income) : '—', NATES.income ? '€' + int(NATES.income) : '—', '2024'],
      ['Median income per return', m.incomeMedian ? '€' + int(m.incomeMedian) : '—', '', '2024'], ['Disposable income per return', m.incomeDisp ? '€' + int(m.incomeDisp) : '—', '', '2024']];
    let h = `<table><thead><tr><th></th><th class="n">${esc(c.name)}</th><th class="n">Spain</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}${r[3] ? ` <small style="color:var(--mute)">${esc(r[3])}</small>` : ''}</td><td class="n">${esc(r[1])}</td><td class="n">${esc(r[2])}</td></tr>`).join('')}</tbody></table>`;
    h += `<h5>Culture</h5><table><tbody><tr><td>Regional language</td><td class="n">${esc(lensName('lang', m.lang))}</td></tr><tr><td>Wine region</td><td class="n">${esc(lensName('wine', m.wine))}</td></tr></tbody></table>`;
    h += `<p class="cap" style="margin-top:12px">Population and area: Eurostat GISCO LAU 2021 (INE). Income: Spanish tax agency (AEAT), IRPF returns 2024. Census detail for Spain (ages, education, jobs, commuting) is not loaded yet, so this view has no districts or citizens tab.</p>`;
    return h;
  }
  if (tab === 'land') {
    const lm = landMix(c);
    let h = lm ? `<h5>Land cover <small>share of the city's hexagons, CORINE 2018</small></h5>` + lm.map(([l, v, col]) => `<div class="bar"><span>${esc(l)}</span><span><i style="width:${(100 * v).toFixed(1)}%;background:${col}"></i></span><span>${pct(v, 0)}</span></div>`).join('') : '';
    const cr = climateRows(m);
    if (cr) h += `<h5>Climate <small>normals 1981–2010</small></h5><table><tbody>${cr}</tbody></table>`;
    return h;
  }
  return '';
}

function render() {
  const c = cur; if (!c) return;
  if (c.country === 'ES') {
    const ES = CITIES.filter(x => x.country === 'ES'), tabs = [['overview', 'Overview'], ['land', 'Land & climate'], ['compare', 'Compare']];
    el.innerHTML = `<div class="hd"><button class="close" id="cvclose" aria-label="Close city view">✕</button>
      <div class="kick">City view · Spain</div>
      <div class="nm"><span class="pill" style="background:${P.distColor(c.district)}">${esc(fmtN(c.pop))}</span><b>${c.capital ? '★ ' : ''}${esc(c.name)}</b></div>
      <div class="full">${esc(c.full)}${P.distData.get(c.district) ? ', ' + esc(P.distData.get(c.district).name) : ''}</div>
      <div class="ranks">${[['Population', x => x.pop], ['Income', x => x.income], ['Density', density], ['Area', x => x.area]].map(([l, f]) => `<div class="rk" title="Rank among the ${ES.length} Spanish cities on the map"><strong>${rankIn(c, f, ES)}</strong><small>${l}</small></div>`).join('')}</div></div>
      <div class="tbs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-t="${k}" class="${k === tab ? 'on' : ''}" aria-selected="${k === tab}">${l.toUpperCase()}</button>`).join('')}</div>
      <div class="bd">${tab === 'compare' ? body(c) : bodyES(c)}</div>`;
    el.querySelector('#cvclose').onclick = close;
    el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
    const sel = el.querySelector('#cmpsel'); if (sel) sel.onchange = () => { cmpWith = sel.value; render(); };
    return;
  }
  const sp = specialty(c);
  const tabs = [['citizens', 'Citizens'], ['districts', 'Districts'], ['economy', 'Economy'], ['land', 'Land & climate'], ['compare', 'Compare']];
  el.innerHTML = `<div class="hd"><button class="close" id="cvclose" aria-label="Close city view">✕</button>
    <div class="kick">City view · ${esc(c.kind === 'metro' ? 'Metropolitan area' : 'Municipality')}</div>
    <div class="nm"><span class="pill" style="background:${P.distColor(c.district)}">${esc(fmtN(c.pop))}</span><b>${c.capital ? '★ ' : ''}${esc(c.name)}</b></div>
    <div class="full">${esc(c.full)}</div>
    <span class="tag"><svg viewBox="0 0 24 24" width="16" height="16">${SVGI[sp.icon]}</svg>${esc(sp.name.toUpperCase())}</span>
    <div class="ranks">${[['Population', x => x.pop], ['GDP', x => x.gold], ['GDP / person', perPerson], ['Growth', growth]].map(([l, f]) => `<div class="rk" title="Rank among the ${CITIES.length} cities on the map"><strong>${rankOf(c, f)}</strong><small>${l}</small></div>`).join('')}</div></div>
    <div class="tbs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-t="${k}" class="${k === tab ? 'on' : ''}" aria-selected="${k === tab}">${l.toUpperCase()}</button>`).join('')}</div>
    <div class="bd">${body(c)}</div>`;
  el.querySelector('#cvclose').onclick = close;
  el.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
  const sel = el.querySelector('#cmpsel'); if (sel) sel.onchange = () => { cmpWith = sel.value; render(); };
  el.querySelectorAll('tr[data-dico]').forEach(tr => {
    const i = P.muniIdx.get(tr.dataset.dico);
    tr.onmouseenter = () => { P.S.hl = new Set([i]); P.redraw(); };
    tr.onmouseleave = () => { P.S.hl = null; P.redraw(); };
    tr.onclick = () => { const m = MUNI[i]; P.flyTo(m.x, m.y, 7); };
  });
}
function body(c) {
  const L = D.labels || {};
  if (tab === 'land') return bodyES(c);
  if (tab === 'citizens') {
    const a65 = c.age ? (c.age.a65 || 0) / sum(c.age) : null, n65 = NAT.age ? NAT.age.a65 / sum(NAT.age) : null;
    const ab = c.born && c.born.total ? c.born.abroad / c.born.total : null, nab = NAT.born ? NAT.born.abroad / NAT.born.total : null;
    let h = `<div class="kp"><div><strong>${pct(a65, 0)}</strong><small>aged 65+</small><small>${vsNat(a65, n65, v => pct(v, 0), false)}</small></div>
      <div><strong>${pct(c.degrees, 0)}</strong><small>have a degree (21+)</small><small>${vsNat(c.degrees, NAT.degrees, v => pct(v, 0))}</small></div>
      <div><strong>${pct(ab, 0)}</strong><small>${esc(D.meta.bornLabel || 'born abroad')}</small><small>${vsNat(ab, nab, v => pct(v, 0))}</small></div></div>`;
    h += pictoRow('Workforce', 'by occupation', L.occ || [], c.occ, NAT.occ);
    h += pictoRow('Generations', 'by age', L.age || [], c.age, NAT.age);
    h += pictoRow('Commute', D.meta.commuteNote || 'how people get to work', L.commute || [], c.commute, NAT.commute);
    h += pictoRow('Education', D.meta.eduNote || 'highest level completed', L.edu || [], c.edu, NAT.edu);
    h += `<p class="cap" style="margin-top:12px">Censos 2021 (INE). Figures are rounded so each row adds up; hover a figure group for its exact share. ▲▼ = at least 1.5× or at most 0.67× Portugal's share.</p>`;
    h += trend(c);
    return h;
  }
  if (tab === 'districts') {
    const ds = districtsOf(c).filter(d => d.v > 0).sort((a, b) => b.lq - a.lq);
    let h = `<p class="cap">Every city has the same kinds of districts; what differs is how big they are. ×N compares the share of employed residents in each sector with Portugal's (location quotient). The leading districts are placed on the city's hexes.</p>`;
    h += ds.map(d => `<div class="dist"><span class="ic"><svg viewBox="0 0 24 24">${SVGI[d.icon]}</svg></span><span><b>${esc(d.name)}</b><small>${esc(d.desc)} · ${int(d.v)} workers · ${pct(d.share)}</small></span><em class="${d.lq >= 1.2 ? 'up' : d.lq <= .8 ? 'dn' : ''}">×${d.lq.toFixed(2)}</em></div>`).join('');
    h += members(c);
    return h;
  }
  if (tab === 'economy') {
    const rows = [
      ['GDP (estimate)', eur(c.gold), eur(NAT.gold), ''],
      ['GDP per person', perPerson(c) ? '€' + int(perPerson(c)) : '—', '€' + int(perPerson(NAT)), ''],
      ['Unemployment', pct(c.unemp), pct(NAT.unemp), ''],
      ['Gross income per taxpayer', c.income ? '€' + int(c.income) : '—', '€' + int(NAT.income), '2024'],
      ['Average monthly earnings', c.earnings ? '€' + int(c.earnings) : '—', NAT.earnings ? '€' + int(NAT.earnings) : '—', '2024, by workplace'],
      ['Purchasing power (PT = 100)', c.ipc ? c.ipc.toFixed(0) : '—', '100', '2023'],
      ['House prices, median €/m²', c.house ? '€' + int(c.house) : '—', NAT.house ? '€' + int(NAT.house) : '—', D.meta.houseYear || ''],
      ['New rents, median €/m²', c.rent ? '€' + c.rent.toFixed(2) : '—', NAT.rent ? '€' + NAT.rent.toFixed(2) : '—', D.meta.rentYear || ''],
    ];
    let h = `<table><thead><tr><th></th><th class="n">${esc(c.name)}</th><th class="n">Portugal</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}${r[3] ? ` <small style="color:var(--mute)">${esc(r[3])}</small>` : ''}</td><td class="n">${esc(r[1])}</td><td class="n">${esc(r[2])}</td></tr>`).join('')}</tbody></table>`;
    if (c.kind === 'metro') h += `<p class="cap">For areas of several municipalities, prices, rents, income and purchasing power are population-weighted averages of the municipal figures.</p>`;
    const J = D.jobLabels, tot = sum(c.jobs);
    const e = Object.entries(c.jobs).sort((a, b) => b[1] - a[1]);
    h += `<h5>Jobs by sector <small>employed residents, Censos 2021</small></h5>` + e.map(([k, v]) => { const lq = (v / tot) / ((NATJOBS[k] || 1) / NATEMP); return `<div class="bar"><span>${esc(J[k] || k)}</span><span><i style="width:${(100 * v / e[0][1]).toFixed(1)}%"></i></span><span>${pct(v / tot, 0)}${lq >= 1.3 ? ` <b class="up">×${lq.toFixed(1)}</b>` : ''}</span></div>`; }).join('');
    h += `<p class="cap" style="margin-top:10px">${esc(c.gdpNote || '')}</p>`;
    return h;
  }
  if (tab === 'compare') {
    const others = CITIES.filter(x => x !== c);
    const o = CITIES.find(x => x.name === cmpWith) || others.find(x => x.country === c.country) || others[0];
    const opts = [['Portugal', others.filter(x => (x.country || 'PT') === 'PT')], ['Spain', others.filter(x => x.country === 'ES')]].map(([g, xs]) => `<optgroup label="${g}">${[...xs].sort((a, b) => a.name.localeCompare(b.name)).map(x => `<option ${x === o ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</optgroup>`).join('');
    const mixed = c.country === 'ES' || o.country === 'ES';
    const am = anchorOf(c), bm = anchorOf(o), cl = (k) => x => (x === c ? am : bm)[k];
    const rowsX = [['Population', x => x.pop, int], ['Area', x => x.area, v => int(v) + ' km²'], ['Density', density, v => int(v) + ' /km²'],
      ['Income ' + (mixed ? '(PT per taxpayer, ES per tax return)' : 'per taxpayer'), x => x.income, v => '€' + int(v)],
      ['Mean temperature', cl('tmean'), v => v.toFixed(1) + ' °C'], ['Summer heat', cl('tmaxw'), v => v.toFixed(1) + ' °C'], ['Winter cold', cl('tminc'), v => v.toFixed(1) + ' °C'], ['Rainfall', cl('rain'), v => int(v) + ' mm']];
    const txt = [['Regional language', x => lensName('lang', (x === c ? am : bm).lang)], ['Wine region', x => lensName('wine', (x === c ? am : bm).wine)]];
    if (mixed) return `<label class="cap" for="cmpsel">Compare ${esc(c.name)} with</label><select id="cmpsel">${opts}</select>
      <table class="cmp" style="margin-top:10px"><thead><tr><th></th><th class="n">${esc(c.name)}</th><th class="n">${esc(o.name)}</th></tr></thead><tbody>${rowsX.map(([l, f, fm]) => {
        const a = f(c), b = f(o), mx = Math.max(Math.abs(a || 0), Math.abs(b || 0)) || 1;
        return `<tr><td>${esc(l)}</td><td class="n">${a == null ? '—' : esc(fm(a))}<div class="bb" style="width:${100 * Math.abs(a || 0) / mx}%"></div></td><td class="n">${b == null ? '—' : esc(fm(b))}<div class="bb b2" style="width:${100 * Math.abs(b || 0) / mx}%"></div></td></tr>`;
      }).join('')}${txt.map(([l, f]) => `<tr><td>${esc(l)}</td><td class="n">${esc(f(c))}</td><td class="n">${esc(f(o))}</td></tr>`).join('')}</tbody></table>
      <p class="cap" style="margin-top:8px">Spain has no census detail on this map yet, so a comparison with a Spanish city covers population, income, climate and culture. Income is measured differently in the two countries.</p>`;
    const rows = [['Population', x => x.pop, int], ['GDP (estimate)', x => x.gold, eur], ['GDP per person', perPerson, v => '€' + int(v)], ['Growth 2021–25', growth, v => (v >= 0 ? '+' : '') + pct(v)],
      ['Unemployment', x => x.unemp, v => pct(v)], ['Have a degree', x => x.degrees, v => pct(v, 0)], ['Income per taxpayer', x => x.income, v => '€' + int(v)],
      ['House €/m²', x => x.house, v => '€' + int(v)], ['Aged 65+', x => x.age ? x.age.a65 / sum(x.age) : null, v => pct(v, 0)], ['Science workers', x => x.sci, int], ['Culture workers', x => x.cult, int], ['Mean temperature', cl('tmean'), v => v.toFixed(1) + ' °C'], ['Rainfall', cl('rain'), v => int(v) + ' mm']];
    return `<label class="cap" for="cmpsel">Compare ${esc(c.name)} with</label><select id="cmpsel">${opts}</select>
      <table class="cmp" style="margin-top:10px"><thead><tr><th></th><th class="n">${esc(c.name)}</th><th class="n">${esc(o.name)}</th></tr></thead><tbody>${rows.map(([l, f, fm]) => {
        const a = f(c), b = f(o), mx = Math.max(Math.abs(a || 0), Math.abs(b || 0)) || 1;
        return `<tr><td>${esc(l)}</td><td class="n">${a == null ? '—' : esc(fm(a))}<div class="bb" style="width:${100 * Math.abs(a || 0) / mx}%"></div></td><td class="n">${b == null ? '—' : esc(fm(b))}<div class="bb b2" style="width:${100 * Math.abs(b || 0) / mx}%"></div></td></tr>`;
      }).join('')}</tbody></table>`;
  }
  return '';
}
function members(c) {
  const ms = c.munis.map(d => MUNI[P.muniIdx.get(d)]).filter(Boolean).sort((a, b) => b.pop - a.pop);
  return `<h5>Member municipalities (${ms.length})</h5><table><thead><tr><th>Municipality</th><th class="n">People</th><th class="n">/km²</th><th class="n">Income</th></tr></thead><tbody>${ms.map(m => `<tr data-dico="${esc(m.dico)}"><td>${esc(m.name)}</td><td class="n">${esc(fmtN(m.pop))}</td><td class="n">${m.density ? int(m.density) : '—'}</td><td class="n">${m.income ? '€' + esc(fmtN(m.income)) : '—'}</td></tr>`).join('')}</tbody></table><p class="cap">Hover a row to find it on the map; click to fly there.</p>`;
}
function trend(c) {
  const s = c.popSeries; if (!s) return '';
  const ys = Object.keys(s).sort(), vs = ys.map(y => s[y]); if (vs.some(v => v == null)) return '';
  const lo = Math.min(...vs), hi = Math.max(...vs), pad = (hi - lo) * .15 || hi * .01, W = 460, H = 120;
  const X = i => 30 + i * (W - 60) / (ys.length - 1), Y = v => 10 + (H - 34) * (1 - (v - lo + pad) / (hi - lo + 2 * pad));
  const g = growth(c);
  return `<h5>Population ${ys[0]}–${ys[ys.length - 1]} <small>${g == null ? '' : (g >= 0 ? '+' : '') + pct(g)}</small></h5>
  <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block"><path d="${vs.map((v, i) => (i ? 'L' : 'M') + X(i) + ' ' + Y(v)).join('')}" fill="none" stroke="#e7cf93" stroke-width="2.5"/>${vs.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="#1a140f" stroke="#e7cf93" stroke-width="2"><title>${ys[i]}: ${int(v)}</title></circle><text x="${X(i)}" y="${H - 6}" fill="#b9ab8c" font-size="12" text-anchor="middle">${ys[i]}</text>`).join('')}<text x="${X(0)}" y="${Y(vs[0]) - 9}" fill="#f3ead6" font-size="12" text-anchor="middle">${fmtN(vs[0])}</text><text x="${X(vs.length - 1)}" y="${Y(vs[vs.length - 1]) - 9}" fill="#f3ead6" font-size="12" text-anchor="middle">${fmtN(vs[vs.length - 1])}</text></svg>
  <p class="cap">INE annual estimates (31 Dec), built from administrative records since 2021. They run higher than the census count used elsewhere on this map, so compare years within this chart only.</p>`;
}

function open(c, push = true) {
  cur = c; cmpWith = null; if (c.jobs) placeDistricts(c); else placed = [];
  if (c.country === 'ES' && !['overview', 'land', 'compare'].includes(tab)) tab = 'overview';
  if (c.country !== 'ES' && tab === 'overview') tab = 'citizens';
  P.closeSheet(); P.hideTip();
  el.style.display = 'flex'; render();
  const narrow = P.VW < 760;
  const zArg = c.kind === 'metro' ? 5.5 : 8, zFinal = zArg * Math.min(P.VW / P.W.width, P.VH / P.W.height) * 1.1;
  const shift = narrow ? 0 : 260 / zFinal;
  P.flyTo(c.x - shift, c.y + (narrow ? 0.22 * P.VH / zFinal : 0), zArg);
  if (push) history.replaceState(null, '', '#city-' + slug(c.name));
  if (window.PTX.closeAdvisors) window.PTX.closeAdvisors(false);
}
function close() {
  cur = null; placed = []; el.style.display = 'none'; P.redraw();
  if (location.hash.startsWith('#city-')) history.replaceState(null, '', location.pathname + location.search);
}
window.PTX.openCityView = c => open(c);
window.PTX.closeCityView = close;
const prevRoute = window.PTX.route;
window.PTX.route = h => {
  if (h.startsWith('city-')) { const c = cityBySlug.get(h.slice(5)); if (c) { if (cur !== c) open(c, false); return true; } }
  else if (cur) close();
  return prevRoute ? prevRoute(h) : false;
};
addEventListener('keydown', e => { if (e.key === 'Escape' && cur && e.target.tagName !== 'INPUT') close(); });
window.PTX.cityHelpers = { districtsOf, specialty, slug, growth, perPerson, sum, figures, SVGI };
})();
