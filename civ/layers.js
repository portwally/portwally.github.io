/* Map layers: roads, railways, ports & airports, military, wonders, trade routes and resources. */
(() => {
  const PT = window.PT; if (!PT) return;
  const { W, D, cx, cy, HOOKS, redraw, esc } = PT;
  window.PTX = window.PTX || {};
  const ON = { roads: true, rail: true, ports: true, military: false, wonders: true, trade: false, resources: true };
  try { Object.assign(ON, JSON.parse(localStorage.getItem('pt-layers') || '{}')); } catch (e) {}
  let L = null;
  fetch('layers.json').then(r => r.json()).then(j => { if (window.trData) trData(j); L = prep(j); travelGraph(j); redraw(); }).catch(() => {});

  /* ---------- travel-time lens: fastest time from a chosen city to every hexagon ----------
     Hexagons are nodes; neighbours are joined at local-road speed, and motorway, trunk-road or railway edges at their
     own speeds. One map unit is about one kilometre. Islands without a fixed link are left out (no ferries). */
  const SPD = { car: { base: 50, 1: 110, 2: 85 }, rail: { base: 50, 1: 120, 2: 70 } };
  const TR = { origin: null, mode: 'car', hrs: null, g: null };
  function travelGraph(j) {
    const C = W.grid.cols, own = PT.owner, NN = own.length;
    const nb = (k, d) => { const c = k % C, r = Math.floor(k / C), odd = r % 2; const t = [[odd ? c + 1 : c, r - 1], [c + 1, r], [odd ? c + 1 : c, r + 1], [odd ? c : c - 1, r + 1], [c - 1, r], [odd ? c : c - 1, r - 1]][d]; return t[0] < 0 || t[0] >= C || t[1] < 0 || t[1] * C + t[0] >= NN ? -1 : t[1] * C + t[0]; };
    const fast = { car: new Map(), rail: new Map() }, key = (a, b) => a < b ? a * 1e6 + b : b * 1e6 + a;
    for (const [a, b, c] of j.roads) { const k = key(a, b); if (!fast.car.has(k) || fast.car.get(k) > c) fast.car.set(k, c); }
    for (const [a, b, c] of j.rail) { const k = key(a, b); if (!fast.rail.has(k) || fast.rail.get(k) > c) fast.rail.set(k, c); }
    TR.g = { nb, fast, key, NN };
    if (TR.origin == null) { const m = PT.CITIES.find(c => c.name === 'Madrid') || PT.CITIES[0]; setOrigin(m, true); }
  }
  function cityCell(c) {
    const ms = new Set(c.munis.map(d => PT.muniIdx.get(d))); let best = -1, bd = 1e9;
    for (const i of ms) for (const k of PT.cellsOf[i] || []) { const d = Math.hypot(cx(k) - c.x, cy(k) - c.y); if (d < bd) { bd = d; best = k; } }
    return best;
  }
  function computeTravel() {
    const G = TR.g; if (!G || TR.origin == null) return;
    const own = PT.owner, S = SPD[TR.mode], F = G.fast[TR.mode], hrs = new Float64Array(G.NN).fill(Infinity);
    // binary heap of [time, cell]
    const hp = [], push = (t, k) => { hp.push([t, k]); let i = hp.length - 1; while (i) { const p = (i - 1) >> 1; if (hp[p][0] <= hp[i][0]) break; [hp[p], hp[i]] = [hp[i], hp[p]]; i = p; } };
    const pop = () => { const top = hp[0], last = hp.pop(); if (hp.length) { hp[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < hp.length && hp[l][0] < hp[m][0]) m = l; if (r < hp.length && hp[r][0] < hp[m][0]) m = r; if (m === i) break; [hp[m], hp[i]] = [hp[i], hp[m]]; i = m; } } return top; };
    hrs[TR.origin] = 0; push(0, TR.origin);
    while (hp.length) {
      const [t, k] = pop(); if (t > hrs[k]) continue;
      for (let d = 0; d < 6; d++) {
        const n = G.nb(k, d); if (n < 0 || own[n] < 0) continue;
        const cls = F.get(G.key(k, n)), v = cls ? S[cls] : S.base, nt = t + Math.hypot(cx(n) - cx(k), cy(n) - cy(k)) / v;
        if (nt < hrs[n]) { hrs[n] = nt; push(nt, n); }
      }
    }
    TR.hrs = hrs; TL.ver = TR.origin + TR.mode;
    let mx = 0; for (let k = 0; k < G.NN; k++) if (isFinite(hrs[k]) && hrs[k] > mx) mx = hrs[k];
    TL.range = { lo: 0, hi: Math.max(1, Math.ceil(mx)) };
  }
  function setOrigin(c, show = true) {
    TR.city = c; TR.origin = cityCell(c); computeTravel();
    if (show && PT.S.lens === 'travel') PT.setLens('travel'); else if (PT.S.lens === 'travel') redraw();
  }
  const cityOpts = () => [...PT.CITIES].sort((a, b) => a.name.localeCompare(b.name)).map(c => `<option value="${esc(c.name)}"${TR.city === c ? ' selected' : ''}>${esc(c.name)}</option>`).join('');
  const TL = {
    key: 'travel', label: tr('Travel time', 'Tempo de viagem'), short: tr('Travel', 'Viagem'), group: 'Travel', fmt: 'hrs', range: { lo: 0, hi: 10 }, ver: '',
    desc: tr('Fastest time from the chosen city to every hexagon, by car on motorways, trunk roads and local roads, or by train on the railway network with local roads to and from the stations. A rough model: no traffic, ferries or timetables.', 'Tempo mais rápido da cidade escolhida até cada hexágono, de carro por autoestradas, estradas principais e estradas locais, ou de comboio pela rede ferroviária, com estradas locais de e para as estações. Um modelo aproximado: sem trânsito, ferries nem horários.'),
    source: tr('Road and rail network from OpenStreetMap; speeds: motorway 110 km/h, trunk road 85, main railway 120, other railway 70, local roads 50', 'Rede rodoviária e ferroviária do OpenStreetMap; velocidades: autoestrada 110 km/h, estrada principal 85, linha ferroviária principal 120, outras linhas 70, estradas locais 50'),
    none: tr('No road or rail link (island)', 'Sem ligação rodoviária ou ferroviária (ilha)'),
    cell: k => { const h = TR.hrs; return h && isFinite(h[k]) ? h[k] : null; },
    tOf: v => Math.max(0, Math.min(1, v / TL.range.hi)),
    subtitle: () => (TR.city ? tr('from ', 'a partir de ') + TR.city.name : '') + (TR.mode === 'rail' ? tr(' by train', ' de comboio') : tr(' by car', ' de carro')),
    legendExtra: () => `<div class="trv"><label>${tr('From', 'A partir de')} <select id="trvfrom">${cityOpts()}</select></label><span class="seg"><button data-m="car" class="${TR.mode === 'car' ? 'on' : ''}">${tr('Car', 'Carro')}</button><button data-m="rail" class="${TR.mode === 'rail' ? 'on' : ''}">${tr('Train', 'Comboio')}</button></span></div>`,
    legendWire: () => {
      const sel = document.getElementById('trvfrom'); if (sel) sel.onchange = () => setOrigin(PT.CITIES.find(c => c.name === sel.value));
      document.querySelectorAll('.trv [data-m]').forEach(b => b.onclick = () => { TR.mode = b.dataset.m; computeTravel(); PT.setLens('travel'); });
    },
  };
  PT.LENSES.push(TL); PT.PAL.travel = ['#fff3b0', '#f9c74f', '#f8961e', '#e8573a', '#c23a6b', '#8f4bc9', '#5a6fd6', '#3f8fc0'];
  window.PTX.travelFrom = c => { setOrigin(c, false); PT.setLens('travel'); };
  const trvCss = document.createElement('style');
  trvCss.textContent = '.trv{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:0 0 8px}.trv select{max-width:180px}.trv .seg{display:inline-flex;border:1px solid var(--line);border-radius:14px;overflow:hidden}.trv .seg button{background:#120d09;border:0;padding:5px 12px;font:700 12px "Source Sans 3";color:inherit;min-height:30px}.trv .seg button.on{background:#5a4420;color:#fff}';
  document.head.appendChild(trvCss);
  let WT = null;
  fetch('wt.json').then(r => r.json()).then(j => {
    if (window.trData) trData(j);
    j.parkPath = new Path2D(); j.parkEdge = new Path2D(); j.parkCells = new Map(); j.parkLbl = [];
    const C = W.grid.cols, Rr = W.grid.radius, VX = [], VY = [];
    for (let i = 0; i < 6; i++) { const a = (60 * i - 90) * Math.PI / 180; VX.push(Math.cos(a) * Rr); VY.push(Math.sin(a) * Rr); }
    const nbr = (k, d) => { const c = k % C, r = Math.floor(k / C), odd = r % 2; const t = [[odd ? c + 1 : c, r - 1], [c + 1, r], [odd ? c + 1 : c, r + 1], [odd ? c : c - 1, r + 1], [c - 1, r], [odd ? c : c - 1, r - 1]][d]; return t[0] < 0 || t[0] >= C ? -1 : t[1] * C + t[0]; };
    for (const [id, cells] of Object.entries(j.parks)) {
      const set = new Set(cells); let sx = 0, sy = 0;
      for (const k of cells) {
        PT.hexPath(j.parkPath, cx(k), cy(k), 1.01); j.parkCells.set(k, id); sx += cx(k); sy += cy(k);
        for (let d = 0; d < 6; d++) if (!set.has(nbr(k, d))) { const a = d, b = (d + 1) % 6; j.parkEdge.moveTo(cx(k) + VX[a], cy(k) + VY[a]); j.parkEdge.lineTo(cx(k) + VX[b], cy(k) + VY[b]); }
      }
      const w = j.wonders.find(x => x.id === id); if (w && cells.length) j.parkLbl.push([w.name.replace(/^Parque (Natural|Nacional) d[aoe]s? ?/, '').replace(/^Parque Natural /, ''), sx / cells.length, sy / cells.length]);
    }
    j.maxKt = Math.max(...j.domestic.map(d => d.kt)); j.maxTot = Math.max(...j.intl.map(d => d.tot));
    WT = j; redraw();
  }).catch(() => {});

  // roads and railways: drop the redundant side of every triangle (dense hex graphs otherwise form a grid),
  // chain the rest into long lines per class, nudge each node off the hex centre and smooth with Chaikin
  const COLS0 = PT.W.grid.cols;
  function graph(edges, seed) {
    const key = (a, b) => a < b ? a * 1e6 + b : b * 1e6 + a;
    const E = new Map(), adj = new Map();
    const link = (a, b) => { if (!adj.has(a)) adj.set(a, new Set()); adj.get(a).add(b); };
    // never draw a road or railway onto a sea hexagon
    const own = PT.owner, sea = k => own[k] === -2;
    const coast = k => { const c = k % COLS0, r = Math.floor(k / COLS0), odd = r % 2; for (const [dc, dr] of (odd ? [[1, -1], [1, 0], [1, 1], [0, 1], [-1, 0], [0, -1]] : [[0, -1], [1, 0], [0, 1], [-1, 1], [-1, 0], [-1, -1]])) { const nc = c + dc, nr = r + dr; if (nc >= 0 && nr >= 0 && nc < COLS0 && nr * COLS0 < own.length && sea(nr * COLS0 + nc)) return true; } return false; };
    edges = edges.filter(([a, b]) => !sea(a) && !sea(b));
    for (const [a, b, c] of edges) { const k = key(a, b); if (!E.has(k) || E.get(k) > c) E.set(k, c); link(a, b); link(b, a); }
    for (const [a, b, c] of [...edges].sort((x, y) => y[2] - x[2])) {
      const k = key(a, b); if (!E.has(k)) continue;
      for (const n of adj.get(a)) {
        if (n === b) continue;
        const c1 = E.get(key(a, n)), c2 = E.get(key(n, b));
        if (c1 != null && c2 != null && c1 <= c && c2 <= c) { E.delete(k); adj.get(a).delete(b); adj.get(b).delete(a); break; }
      }
    }
    const R = PT.W.grid.radius, h = k => { let x = ((k + seed) * 2654435761) >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return (x >>> 0) / 4294967296; };
    // a small wiggle so lines look hand-drawn; none on coastal hexagons, so smoothing never swings a line out to sea
    const P = k => coast(k) ? [cx(k), cy(k)] : [cx(k) + (h(k) - .5) * R * .55, cy(k) + (h(k + 99991) - .5) * R * .55];
    const paths = [new Path2D(), new Path2D(), new Path2D()];
    for (const cls of [1, 2]) {
      const g = new Map(); for (const [k, c] of E) if (c === cls) { const a = Math.floor(k / 1e6), b = k % 1e6; if (!g.has(a)) g.set(a, []); if (!g.has(b)) g.set(b, []); g.get(a).push(b); g.get(b).push(a); }
      const used = new Set(), chains = [];
      const walk = (a, b) => { const ch = [a, b]; used.add(key(a, b)); let prev = a, cur = b; while (g.get(cur).length === 2) { const nx = g.get(cur)[0] === prev ? g.get(cur)[1] : g.get(cur)[0]; if (used.has(key(cur, nx))) break; used.add(key(cur, nx)); ch.push(nx); prev = cur; cur = nx; } return ch; };
      for (const [a, nbs] of g) if (nbs.length !== 2) for (const b of nbs) if (!used.has(key(a, b))) chains.push(walk(a, b));
      for (const [a, nbs] of g) for (const b of nbs) if (!used.has(key(a, b))) chains.push(walk(a, b)); // loops
      for (const ch of chains) {
        let pts = ch.map(P);
        for (let it = 0; it < 3; it++) { const o = [pts[0]]; for (let i = 0; i < pts.length - 1; i++) { const [p, q] = [pts[i], pts[i + 1]]; o.push([p[0] * .75 + q[0] * .25, p[1] * .75 + q[1] * .25], [p[0] * .25 + q[0] * .75, p[1] * .25 + q[1] * .75]); } o.push(pts[pts.length - 1]); pts = o; }
        const path = paths[cls]; path.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) path.lineTo(pts[i][0], pts[i][1]);
      }
    }
    return paths;
  }
  function prep(j) {
    const mil = new Path2D(), milCells = j.mil.map(m => m[0]);
    for (const k of milCells) PT.hexPath(mil, cx(k), cy(k), .96);
    return { roads: graph(j.roads, 7), rail: graph(j.rail, 31337), mil, milCells, milNames: j.milNames, milOf: new Map(j.mil.map(m => [m[0], j.milNames[m[1]]])), source: j.source };
  }
  const BR = { air: '#7cc4ff', navy: '#4f7fe0', army: '#9bbf5a', joint: '#e7cf93', nato: '#d9a3ff' };

  HOOKS.under.unshift((ctx, x0, y0) => {
    if (!L) return;
    const z = PT.cam.z, px = 1 / z;
    ctx.save(); ctx.translate(x0, y0); ctx.scale(z, z); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (ON.military) {
      ctx.fillStyle = 'rgba(150,30,25,.33)'; ctx.fill(L.mil);
      ctx.save(); ctx.clip(L.mil); ctx.strokeStyle = 'rgba(255,190,160,.35)'; ctx.lineWidth = .9 * px; ctx.beginPath();
      for (const k of L.milCells) { const x = cx(k), y = cy(k); for (let i = -4; i <= 4; i += 1.6) { ctx.moveTo(x + i - 4, y + 4); ctx.lineTo(x + i + 4, y - 4); } }
      ctx.stroke(); ctx.restore();
      ctx.strokeStyle = 'rgba(255,120,100,.8)'; ctx.lineWidth = 1.2 * px; ctx.stroke(L.mil);
    }
    const RW = PT.W.grid.radius * z; // hex radius on screen
    if (ON.rail) {
      for (const c of [2, 1]) {
        const ww = Math.max(c === 1 ? 1 : .8, RW * (c === 1 ? .03 : .022));
        if (RW > 60) { ctx.strokeStyle = 'rgba(40,30,15,.25)'; ctx.lineWidth = ww * 4 * px; ctx.stroke(L.rail[c]); ctx.strokeStyle = 'rgba(160,145,120,.55)'; ctx.lineWidth = ww * 3.4 * px; ctx.stroke(L.rail[c]); }
        ctx.strokeStyle = 'rgba(25,15,8,.85)'; ctx.lineWidth = ww * 2.6 * px; ctx.setLineDash([ww * .7 * px, ww * 2.2 * px]); ctx.stroke(L.rail[c]);
        ctx.setLineDash([]); ctx.strokeStyle = c === 1 ? '#3a2a1c' : 'rgba(58,42,28,.8)'; ctx.lineWidth = ww * px; ctx.stroke(L.rail[c]);
        if (RW > 60) { ctx.strokeStyle = 'rgba(200,200,205,.55)'; ctx.lineWidth = ww * .3 * px; ctx.stroke(L.rail[c]); }
      }
    }
    if (ON.roads) {
      const w1 = Math.max(1.6, RW * .062), w2 = Math.max(1.1, RW * .04);
      ctx.strokeStyle = 'rgba(30,20,5,.18)'; ctx.save(); ctx.translate(Math.min(3, w1 * .15) * px, Math.min(3, w1 * .2) * px);
      ctx.lineWidth = (w2 * 1.3 + 1) * px; ctx.stroke(L.roads[2]); ctx.lineWidth = (w1 * 1.3 + 1) * px; ctx.stroke(L.roads[1]); ctx.restore();
      ctx.strokeStyle = 'rgba(70,50,20,.6)'; ctx.lineWidth = (w2 + Math.max(1.2, w2 * .3)) * px; ctx.stroke(L.roads[2]);
      ctx.lineWidth = (w1 + Math.max(1.4, w1 * .3)) * px; ctx.stroke(L.roads[1]);
      ctx.strokeStyle = '#e2cf9c'; ctx.lineWidth = w2 * px; ctx.stroke(L.roads[2]);
      ctx.strokeStyle = '#f2e0a8'; ctx.lineWidth = w1 * px; ctx.stroke(L.roads[1]);
      if (w1 > 5) { ctx.strokeStyle = 'rgba(255,250,230,.55)'; ctx.lineWidth = w1 * .45 * px; ctx.stroke(L.roads[1]); ctx.strokeStyle = 'rgba(255,250,235,.5)'; ctx.lineWidth = w2 * .4 * px; ctx.stroke(L.roads[2]); }
      if (w1 > 7) { ctx.strokeStyle = 'rgba(150,120,60,.7)'; ctx.lineWidth = Math.max(1, w1 * .07) * px; ctx.setLineDash([w1 * .7 * px, w1 * .6 * px]); ctx.stroke(L.roads[1]); ctx.setLineDash([]); }
    }
    ctx.restore();
    if (ON.military) {
      const pts = (D.points && D.points.military) || [];
      const r = Math.max(5, Math.min(11, z * 2)); const boxes = [];
      for (const p of pts) {
        if (p.x == null) continue;
        const [x, y] = PT.toScreen(p.x, p.y); if (x < -20 || y < -20 || x > PT.VW + 20 || y > PT.VH + 20) continue;
        ctx.beginPath(); ctx.moveTo(x - r, y - r * .9); ctx.lineTo(x + r, y - r * .9); ctx.lineTo(x + r, y); ctx.quadraticCurveTo(x + r, y + r * .8, x, y + r * 1.2); ctx.quadraticCurveTo(x - r, y + r * .8, x - r, y); ctx.closePath();
        ctx.fillStyle = '#2a1410'; ctx.fill(); ctx.strokeStyle = BR[p.branch] || '#e7cf93'; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.fillStyle = BR[p.branch] || '#e7cf93'; ctx.beginPath(); ctx.arc(x, y, r * .35, 0, 7); ctx.fill();
        if (z > 5) {
          ctx.font = '600 11px "Source Sans 3"'; const tw = ctx.measureText(p.name).width, bx = [x + r + 2, y - 8, x + r + 6 + tw, y + 8];
          if (!boxes.some(q => bx[0] < q[2] && bx[2] > q[0] && bx[1] < q[3] && bx[3] > q[1])) {
            boxes.push(bx); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(p.name, x + r + 4, y); ctx.fillStyle = '#ffe0d8'; ctx.fillText(p.name, x + r + 4, y);
          }
        }
        p._sx = x; p._sy = y; p._r = r;
      }
    }
  });

  /* ---------- badge sites: ports, airports, power plants, mines ---------- */
  const PTS = D.points || {};
  const PWG = { hydro: 'drop', 'pumped hydro': 'drop', wind: 'turbine', solar: 'sun', gas: 'flame', 'oil/gas': 'flame', oil: 'flame', coal: 'factory', biomass: 'leaf', geothermal: 'flame', nuclear: 'atom', 'solar thermal': 'sun' };
  const PWC = { hydro: '#3fa7d6', 'pumped hydro': '#2b6fd6', wind: '#bfe3f0', solar: '#f2c94c', gas: '#e8873a', 'oil/gas': '#c9763a', oil: '#a8653a', coal: '#6f655b', biomass: '#7fb069', geothermal: '#d65a5a', nuclear: '#c6e05a', 'solar thermal': '#f0a040' };
  const near = (a, b, d) => Math.hypot(a.x - b.x, a.y - b.y) < d;
  const resSites = (D.sites || []).filter(s => s.kind !== 'wonder');
  const maxCargo = Math.max(1, ...(PTS.ports || []).map(p => p.cargo_tonnes || 0));
  const maxPax = Math.max(1, ...(PTS.airports || []).map(p => p.passengers || 0));
  const maxMW = Math.max(1, ...(PTS.power || []).map(p => p.capacity_mw || 0));
  const fmt = v => v >= 1e6 ? fx(v / 1e6, v >= 1e7 ? 0 : 1) + tr('M', ' M') : v >= 1e3 ? Math.round(v / 1e3) + tr('k', ' mil') : String(Math.round(v));
  const PTYPE = { hydro: 'hídrica', 'pumped hydro': 'hídrica com bombagem', wind: 'eólica', solar: 'solar', gas: 'a gás natural', 'oil/gas': 'a fuelóleo/gás', oil: 'a fuelóleo', coal: 'a carvão', biomass: 'a biomassa', geothermal: 'geotérmica', nuclear: 'nuclear', 'solar thermal': 'solar térmica' };
  const PSTAT = { operating: 'em funcionamento', closed: 'encerrada', construction: 'em construção', 'under construction': 'em construção', planned: 'planeada', decommissioned: 'desativada', disused: 'desativada', abandoned: 'abandonada', active: 'ativa', inactive: 'inativa', project: 'em projeto' };
  const MKIND = { 'air base': 'base aérea', 'naval base': 'base naval', 'training area': 'campo de treino', base: 'base', barracks: 'quartel', 'firing range': 'carreira de tiro', airfield: 'aeródromo', headquarters: 'quartel-general', school: 'escola', depot: 'depósito', range: 'carreira de tiro', 'army base': 'base do exército', port: 'porto', radar: 'radar', academy: 'academia', hq: 'quartel-general', regiment: 'regimento' };
  const enumPT = (M, v) => IS_PT && v != null && M[String(v).toLowerCase()] ? M[String(v).toLowerCase()] : v;
  function badgeItems() {
    const out = [];
    if (ON.ports) {
      for (const p of PTS.ports || []) if (p.x != null) out.push({ p, kind: 'port', g: 'anchor', ring: '#7cc4ff', bg: '#10263d', t: p.cargo_tonnes ? Math.sqrt(p.cargo_tonnes / maxCargo) : 0, min: p.cargo_tonnes > 5e6 ? 0 : 1.6,
        tip: `<b>${esc(p.name)}</b><div class="mut">${tr('Seaport', 'Porto marítimo')}</div>` + (p.cargo_tonnes ? `<div class="r"><span>${tr('Cargo', 'Carga')} ${esc(String(p.year || ''))}</span><span>${fmt(p.cargo_tonnes)} t</span></div>` : '') + (p.containers_teu ? `<div class="r"><span>${tr('Containers', 'Contentores')}</span><span>${fmt(p.containers_teu)} TEU</span></div>` : '') + (!p.cargo_tonnes && p.note ? `<div class="mut">${esc(p.note)}</div>` : '') });
      for (const p of PTS.airports || []) if (p.x != null) out.push({ p, kind: 'air', g: 'plane', ring: '#e7cf93', bg: '#2a2010', t: p.passengers ? Math.sqrt(p.passengers / maxPax) : 0, min: p.passengers > 2e6 ? 0 : 1.8,
        tip: `<b>${esc(p.name)}${p.iata ? ' (' + esc(p.iata) + ')' : ''}</b><div class="mut">${tr('Airport', 'Aeroporto')}</div>` + (p.passengers ? `<div class="r"><span>${tr('Passengers', 'Passageiros')} ${esc(String(p.year || ''))}</span><span>${fmt(p.passengers)}</span></div>` : '') });
    }
    if (ON.wonders && WT) {
      const LG = { lm_cabo_roca: 'lighthouse', lm_pico: 'mountain', lm_sete_cidades: 'lake', lm_portas_rodao: 'mountain', lm_fisgas_ermelo: 'drop' };
      const CAT = { monument: ['museum', '#e7cf93', '#3a2a10', tr('Monument or museum', 'Monumento ou museu')], university: ['univ', '#b9c7ff', '#1c2040', tr('University', 'Universidade')], park: ['tree', '#8fd07a', '#16280f', tr('Natural park', 'Parque natural')], landmark: ['wave', '#9fdcf0', '#10283a', tr('Natural landmark', 'Monumento natural')] };
      for (const w of WT.wonders) {
        const [g, ring, bg, kl] = CAT[w.category] || CAT.monument;
        const rk = w.rank || 13, big = w.category === 'park' ? w.metric > 600 : rk <= 4;
        out.push({ p: w, kind: 'wonder', g: w.category === 'landmark' ? (LG[w.id] || (/benagil|nazar/i.test(w.id + w.name) ? 'wave' : 'mountain')) : g, ring, bg,
          t: w.category === 'park' ? Math.sqrt((w.metric || 200) / 900) : Math.max(.15, 1 - (rk - 1) / 12), min: big ? 0 : w.category === 'landmark' ? 1.6 : 1.3,
          tip: `<b>${esc(w.name)}</b><div class="mut">${kl}${w.rank && w.category !== 'landmark' ? ' · #' + w.rank + (w.category === 'park' ? tr(' by area', ' por área') : w.category === 'university' ? tr(' by students', ' por estudantes') : tr(' by visitors', ' por visitantes')) : ''}</div>` +
            (w.metric != null ? `<div class="r"><span>${esc(w.metric_label === 'area_km2' ? tr('Area', 'Área') : w.category === 'university' ? tr('Students', 'Estudantes') : w.category === 'landmark' ? tr('Elevation', 'Altitude') : tr('Visitors', 'Visitantes'))}${w.year && w.category !== 'landmark' && w.category !== 'park' ? ' ' + esc(String(w.year)) : ''}</span><span>${w.metric_label === 'area_km2' ? Math.round(w.metric).toLocaleString(LOC) + ' km²' : w.category === 'landmark' ? Math.round(w.metric).toLocaleString(LOC) + ' m' : fmt(w.metric)}</span></div>` : '') +
            (w.category === 'monument' && /combined|all/i.test(w.metric_label || '') ? `<div class="mut">${esc(IS_PT && w.metric_label === 'visits (all Parques de Sintra monuments combined)' ? 'visitas (todos os monumentos dos Parques de Sintra em conjunto)' : w.metric_label)}</div>` : '') });
      }
    }
    if (ON.resources) {
      for (const p of PTS.power || []) if (p.x != null && !resSites.some(s => near(s, p, 4))) out.push({ p, kind: 'power', g: PWG[p.type] || 'gear', ring: p.status === 'operating' ? (PWC[p.type] || '#ccc') : '#777', bg: '#1d1a14', t: p.capacity_mw ? Math.sqrt(p.capacity_mw / maxMW) : 0, min: p.capacity_mw > 400 ? 1.1 : 2.2, dim: p.status !== 'operating',
        tip: `<b>${esc(p.name)}</b><div class="mut">${IS_PT ? 'Central ' + esc(enumPT(PTYPE, p.type)) : esc(p.type) + ' power plant'}${p.status !== 'operating' ? ' · ' + esc(enumPT(PSTAT, p.status)) : ''}</div>` + (p.capacity_mw ? `<div class="r"><span>${tr('Capacity', 'Potência')}</span><span>${Math.round(p.capacity_mw).toLocaleString(LOC)} MW</span></div>` : '') + (p.operator ? `<div class="r"><span>${tr('Operator', 'Operador')}</span><span>${esc(p.operator)}</span></div>` : '') });
      for (const p of PTS.mines || []) if (p.x != null && !resSites.some(s => near(s, p, 4))) out.push({ p, kind: 'mine', g: 'pick', ring: '#c9a27a', bg: '#22180f', t: .4, min: 1.1,
        tip: `<b>${esc(p.name)}</b><div class="mut">${tr('Mine', 'Mina')} · ${esc(IS_PT ? String(p.mineral || '').replace(/\(not verified\)/, '(não verificado)').replace(/^tungsten/, 'tungsténio').replace(/^copper/, 'cobre').replace(/^lithium/, 'lítio').replace(/^gold/, 'ouro').replace(/^marble/, 'mármore').replace(/^zinc/, 'zinco').replace(/^tin/, 'estanho').replace(/^salt/, 'sal').replace(/^granite/, 'granito').replace(/^uranium/, 'urânio').replace(/^iron/, 'ferro').replace(/lead/g, 'chumbo').replace(/copper/g, 'cobre').replace(/zinc/g, 'zinco') : p.mineral || '')}</div>${p.status ? `<div class="r"><span>${tr('Status', 'Estado')}</span><span>${esc(enumPT(PSTAT, p.status))}</span></div>` : ''}` });
    }
    return out;
  }
  /* ---------- parks (wonders layer) and trade routes ---------- */
  let tradeHits = [];
  const fmtE = v => IS_PT ? (v >= 1e9 ? fx(v / 1e9, 1) + ' mM€' : Math.round(v / 1e6) + ' M€') : '€' + (v >= 1e9 ? (v / 1e9).toFixed(1) + 'B' : Math.round(v / 1e6) + 'M');
  HOOKS.under.push((ctx, x0, y0) => {
    tradeHits = [];
    if (!WT) return;
    const z = PT.cam.z;
    if (ON.wonders) {
      ctx.save(); ctx.translate(x0, y0); ctx.scale(z, z);
      ctx.fillStyle = 'rgba(150,240,110,.22)'; ctx.fill(WT.parkPath);
      ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(10,30,5,.7)'; ctx.lineWidth = 4.4 / z; ctx.stroke(WT.parkEdge);
      ctx.setLineDash([5 / z, 3 / z]); ctx.strokeStyle = '#b8f59a'; ctx.lineWidth = 2.4 / z; ctx.stroke(WT.parkEdge); ctx.setLineDash([]);
      ctx.restore();
      if (z > 2.2) { ctx.font = 'italic 700 12px "Source Sans 3"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; for (const [n, x, y] of WT.parkLbl) { const [sx, sy] = PT.toScreen(x, y); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(10,25,5,.8)'; ctx.strokeText(n, sx, sy + 18); ctx.fillStyle = '#d6ffc2'; ctx.fillText(n, sx, sy + 18); } }
    }
    if (!ON.trade) return;
    const boxes = [], label = (txt, x, y, col, info, force) => {
      ctx.font = '700 12px "Source Sans 3"'; const w = ctx.measureText(txt).width + 12, h = 20;
      const top = PT.VW < 900 ? 124 : 64, clash = (bx, by) => boxes.some(q => bx < q[0] + q[2] + 2 && bx + w + 2 > q[0] && by < q[1] + q[3] + 2 && by + h + 2 > q[1]);
      let bx = Math.max(4, Math.min(PT.VW - w - 4, x - w / 2)), by = Math.max(top, Math.min(PT.VH - h - 70, y - h / 2));
      if (clash(bx, by)) {
        if (!force) return;
        let ok = false; for (let i = 1; i < 12 && !ok; i++) for (const dy of [i * (h + 3), -i * (h + 3)]) { const ny = by + dy; if (ny >= top && ny <= PT.VH - h - 70 && !clash(bx, ny)) { by = ny; ok = true; break; } }
      }
      boxes.push([bx, by, w, h]);
      ctx.fillStyle = 'rgba(24,16,8,.9)'; ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by, w, h, 6) : ctx.rect(bx, by, w, h); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(txt, bx + 6, by + h / 2);
      tradeHits.push({ x: bx, y: by, w, h, info });
    };
    const curve = (a, b, bend) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1]; return [mx - dy * bend, my + dx * bend]; };
    ctx.lineCap = 'round';
    // international: from the gateway out towards the partner, widest first
    const MC = { road: '#e8873a', sea: '#5ab0e0', air: '#e7cf93', rail: '#c9a27a' };
    const fan = {}; const intl = WT.intl.slice().sort((a, b) => b.tot - a.tot);
    const ends = [];
    for (const r of intl) {
      const n = fan[r.gw] = (fan[r.gw] || 0) + 1;
      const ang = r.bear * Math.PI / 180, len = 95 + n * 9;
      const g = r.g, e = [g[0] + Math.cos(ang) * len, g[1] + Math.sin(ang) * len];
      const [sx, sy] = PT.toScreen(...g), [ex, ey] = PT.toScreen(...e), c = curve([sx, sy], [ex, ey], .12 * (n % 2 ? 1 : -1));
      const w = 2 + 13 * Math.sqrt(r.tot / WT.maxTot);
      ctx.strokeStyle = 'rgba(20,10,4,.55)'; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(c[0], c[1], ex, ey); ctx.stroke();
      ctx.strokeStyle = MC[r.mode] || '#e7cf93'; ctx.globalAlpha = .8; ctx.lineWidth = w; ctx.setLineDash(r.mode === 'sea' ? [w * 1.6, w * .9] : []); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1;
      ends.push([r, ex, ey]);
    }
    // domestic road freight between regions
    for (const d of WT.domestic.slice().sort((a, b) => b.kt - a.kt)) {
      const [ax, ay] = PT.toScreen(...d.pa), [bx, by] = PT.toScreen(...d.pb), c = curve([ax, ay], [bx, by], .16);
      const w = 1.5 + 10 * Math.sqrt(d.kt / WT.maxKt);
      ctx.strokeStyle = 'rgba(20,10,4,.6)'; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.quadraticCurveTo(c[0], c[1], bx, by); ctx.stroke();
      ctx.strokeStyle = 'rgba(242,201,76,.85)'; ctx.lineWidth = w; ctx.stroke();
      d._m = [(ax + 2 * c[0] + bx) / 4, (ay + 2 * c[1] + by) / 4];
    }
    for (const d of WT.domestic.slice().sort((a, b) => b.kt - a.kt)) if (z > 1.3) label(`${fx(d.kt / 1000, 1)} Mt`, d._m[0], d._m[1], '#f2c94c',
      `<b>${esc(d.a)} ↔ ${esc(d.b)}</b><div class="mut">${tr('Road freight between regions', 'Transporte rodoviário de mercadorias entre regiões')}, ${WT.year}, ${tr('both directions', 'ambos os sentidos')}</div><div class="r"><span>${tr('Goods moved', 'Mercadorias transportadas')}</span><span>${fx(d.kt / 1000, 2)} ${tr('million t', 'milhões de t')}</span></div>`);
    for (const [r, ex, ey] of ends) label(`${r.name} ${fmtE(r.tot)}`, ex, ey, MC[r.mode] || '#e7cf93',
      `<b>${esc(r.name)}</b><div class="mut">${tr('Trade in goods', 'Comércio de bens')}, ${WT.year}</div><div class="r"><span>${tr('Exports', 'Exportações')}</span><span>${fmtE(r.ex)}</span></div><div class="r"><span>${tr('Imports', 'Importações')}</span><span>${fmtE(r.im)}</span></div>` +
      `<div class="r"><span>${tr('By road / sea / air', 'Rodovia / mar / ar')}</span><span>${[r.road, r.sea, r.air].map(v => Math.round(v * 100) + '%').join(' / ')}</span></div><div class="mut">${IS_PT ? `Desenhado através de ${esc(r.gw)}, a principal porta de entrada para o seu principal modo de transporte (uma escolha editorial, não um dado).` : `Drawn through ${esc(r.gw)}, the main way in for its main transport mode (an editorial choice, not data).`}</div>`, true);
  });

  let badges = [];
  HOOKS.under.push(ctx => {
    const z = PT.cam.z; badges = [];
    for (const b of badgeItems()) {
      if (z < b.min) continue;
      let [x, y] = PT.toScreen(b.p.x, b.p.y); if (x < -20 || y < -20 || x > PT.VW + 20 || y > PT.VH + 20) continue;
      const r = Math.max(6, Math.min(15, z * 2.2)) * (.72 + .5 * b.t);
      // step aside from city banners, landmark circles and badges already placed, with a leader line back to the true spot
      const x0 = x, y0 = y, d = r * 2.3, BB = PT.bannerBoxes || [];
      const hit = (px, py) => BB.some(q => px + r > q[0] && px - r < q[0] + q[2] && py + r > q[1] && py - r < q[1] + q[3]) ||
        badges.some(q => Math.hypot(q.x - px, q.y - py) < q.r + r + 1) || (PT.SITES || []).some(q => q._r && Math.hypot(q._sx - px, q._sy - py) < q._r + r + 1);
      let fx = x, fy = y;
      for (const [ox, oy] of [[0, 0], [0, d], [d, 0], [-d, 0], [d * .7, d * .7], [-d * .7, d * .7], [0, -d], [0, d * 2], [d * 2, 0], [-d * 2, 0]]) if (!hit(x + ox, y + oy)) { fx = x + ox; fy = y + oy; break; }
      x = fx; y = fy;
      if (x !== x0 || y !== y0) { ctx.strokeStyle = 'rgba(255,240,200,.7)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.fillStyle = b.ring; ctx.beginPath(); ctx.arc(x0, y0, 2.2, 0, 7); ctx.fill(); }
      ctx.globalAlpha = b.dim ? .6 : 1;
      ctx.beginPath(); if (b.kind === 'port' || b.kind === 'air') { ctx.roundRect ? ctx.roundRect(x - r, y - r, 2 * r, 2 * r, r * .35) : ctx.rect(x - r, y - r, 2 * r, 2 * r); } else ctx.arc(x, y, r, 0, 7);
      ctx.fillStyle = b.bg; ctx.fill(); ctx.strokeStyle = b.ring; ctx.lineWidth = 1.6; ctx.stroke();
      PT.glyph(b.g, x, y, r * .6); ctx.globalAlpha = 1;
      badges.push({ x, y, r, b });
    }
  });

  // hover tooltip for installations and military areas
  const cv = document.getElementById('map');
  cv.addEventListener('mousemove', e => {
    const bh = badges.find(q => Math.hypot(e.clientX - q.x, e.clientY - q.y) < q.r + 2);
    if (bh) { setTimeout(() => PT.showTip(bh.b.tip, e.clientX, e.clientY), 0); return; }
    const th = tradeHits.find(q => e.clientX >= q.x && e.clientX <= q.x + q.w && e.clientY >= q.y && e.clientY <= q.y + q.h);
    if (th) { setTimeout(() => PT.showTip(th.info, e.clientX, e.clientY), 0); return; }
    if (WT && ON.wonders) { const k = PT.S.hover, id = k >= 0 && WT.parkCells.get(k); const w = id && WT.wonders.find(x => x.id === id); if (w) setTimeout(() => { const t = document.getElementById('tip'); if (t && t.style.display === 'block' && !t.innerHTML.includes(tr('Natural park', 'Parque natural'))) t.insertAdjacentHTML('beforeend', `<div class="r"><span>${tr('Protected area', 'Área protegida')}</span><span>${esc(w.name.replace(/^Parque (Natural|Nacional) d[aoe]s? /, ''))}</span></div>`); }, 0); }
    if (!L || !ON.military) return;
    const pts = (D.points && D.points.military) || [];
    const hit = pts.find(p => p._sx != null && Math.hypot(e.clientX - p._sx, e.clientY - p._sy) < p._r + 3);
    if (hit) { setTimeout(() => PT.showTip(`<b>${esc(hit.name)}</b><div class="mut">${esc(hit.branch === 'nato' ? tr('NATO', 'NATO') : hit.branch === 'joint' ? tr('Joint', 'Conjunto') : hit.branch === 'air' ? tr('Air Force', 'Força Aérea') : hit.branch === 'navy' ? tr('Navy', 'Marinha') : tr('Army', 'Exército'))} · ${esc(enumPT(MKIND, hit.kind || ''))}</div>${hit.note ? `<div class="mut">${esc(hit.note)}</div>` : ''}`, e.clientX, e.clientY), 0); }
  });

  // dock button + popover
  const menu = document.createElement('div'); menu.id = 'layermenu'; menu.className = 'panel'; menu.hidden = true;
  document.body.appendChild(menu);
  const st = document.createElement('style');
  st.textContent = `#layermenu{position:fixed;right:10px;bottom:64px;z-index:7;padding:10px 12px;min-width:220px}
#layermenu h4{margin:0 0 6px;font:700 12px Cinzel,serif;letter-spacing:.12em;color:var(--gold2,#e7cf93)}
#layermenu label{display:flex;align-items:center;gap:10px;padding:6px 2px;cursor:pointer;font-weight:600}
#layermenu label small{display:block;font-weight:400;color:#b9ab8c;font-size:11.5px}
#layermenu input{accent-color:#c9a45c;width:16px;height:16px}
#layermenu .sw{width:26px;height:10px;border-radius:3px;flex:none}
#layermenu .src{margin-top:6px;font-size:11px;color:#9d917a}
#dock .cnt{background:#c9a45c;color:#241b13;border-radius:8px;padding:0 6px;font-size:11px;font-weight:800}`;
  document.head.appendChild(st);
  const ITEMS = [
    ['roads', tr('Roads', 'Estradas'), tr('Motorways and main trunk roads', 'Autoestradas e estradas principais'), 'linear-gradient(#f3dfa2,#f3dfa2) center/100% 4px no-repeat'],
    ['rail', tr('Railways', 'Ferrovias'), tr('Main and branch lines', 'Linhas principais e ramais'), 'repeating-linear-gradient(90deg,#1a0f08 0 2px,transparent 2px 6px),linear-gradient(#3a2a1c,#3a2a1c) center/100% 3px no-repeat'],
    ['ports', tr('Ports & airports', 'Portos e aeroportos'), tr('Seaports by cargo, airports by passengers', 'Portos marítimos por carga, aeroportos por passageiros'), 'linear-gradient(90deg,#7cc4ff 0 50%,#e7cf93 50%)'],
    ['military', tr('Military', 'Defesa'), tr('Military land and the 45 bases', 'Terrenos militares e as 45 bases'), 'repeating-linear-gradient(45deg,rgba(150,30,25,.8) 0 3px,rgba(255,150,130,.6) 3px 5px)'],
    ['wonders', tr('Wonders', 'Maravilhas'), tr('World Heritage, top monuments, universities, parks', 'Património Mundial, principais monumentos, universidades, parques'), 'radial-gradient(circle,#e7cf93 0 40%,#3a2a10 45%)'],
    ['trade', tr('Trade routes', 'Rotas comerciais'), tr('Biggest freight flows and trading partners', 'Maiores fluxos de mercadorias e parceiros comerciais'), 'linear-gradient(90deg,rgba(242,201,76,.2),#f2c94c)'],
    ['resources', tr('Resources', 'Recursos naturais'), tr('Wine, cork, olives, fish, mines and power plants', 'Vinho, cortiça, azeitona, pesca, minas e centrais elétricas'), 'radial-gradient(circle,#9fd08a 0 40%,#1d2a1a 45%)'],
  ];
  function renderMenu() {
    menu.innerHTML = `<h4>${tr('MAP LAYERS', 'CAMADAS DO MAPA')}</h4>` + ITEMS.map(([k, t, s, bg]) => `<label><input type="checkbox" data-k="${k}" ${ON[k] ? 'checked' : ''}><span class="sw" style="background:${bg}"></span><span>${t}<small>${s}</small></span></label>`).join('') + `<div class="src">${esc(L ? L.source : tr('OpenStreetMap contributors', 'Contribuidores do OpenStreetMap'))}</div>`;
  }
  menu.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; ON[k] = e.target.checked; try { localStorage.setItem('pt-layers', JSON.stringify(ON)); } catch (er) {} PT.renderDock && PT.renderDock(); redraw(); });
  PTX.dockExtra = () => `<button data-a="layers" title="${tr('Map layers: roads, railways, military (M)', 'Camadas do mapa: estradas, ferrovias, defesa (M)')}"><svg viewBox="0 0 24 24"><path d="M12 3l10 5-10 5L2 8z" fill="currentColor"/><path d="M2 12l10 5 10-5M2 16l10 5 10-5" stroke="currentColor" stroke-width="2" fill="none"/></svg><span>${tr('Map', 'Mapa')}</span><b class="cnt">${Object.values(ON).filter(Boolean).length}</b></button>`;
  PTX.toggleLayers = force => { menu.hidden = force != null ? !force : !menu.hidden; if (!menu.hidden) renderMenu(); };
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !e.target.closest('[data-a=layers]')) menu.hidden = true; });
  document.addEventListener('keydown', e => { if (e.target.matches('input,textarea,select')) return; if (e.key.toLowerCase() === 'm' && !e.metaKey && !e.ctrlKey) PTX.toggleLayers(); if (e.key === 'Escape') menu.hidden = true; });
  PTX.layers = ON;
  PTX.setLayer = (k, v) => { if (ON[k] === v) return; ON[k] = v; try { localStorage.setItem('pt-layers', JSON.stringify(ON)); } catch (er) {} if (!menu.hidden) renderMenu(); PT.renderDock && PT.renderDock(); redraw(); };
  PTX.toggleLandmarks = () => { const v = !(ON.wonders || ON.resources); ON.wonders = ON.resources = v; try { localStorage.setItem('pt-layers', JSON.stringify(ON)); } catch (er) {} if (!menu.hidden) renderMenu(); redraw(); };
  PTX.toggleResources = () => { PTX.setLayer('resources', !ON.resources); (PT.toast || (() => {}))(ON.resources ? tr('Resources shown', 'Recursos naturais visíveis') : tr('Resources hidden', 'Recursos naturais ocultos')); };
  PT.renderDock && PT.renderDock();
})();
