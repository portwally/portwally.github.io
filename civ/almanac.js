/* Almanac: what every number, colour and symbol on the map means, and where it comes from. */
(() => {
const P = window.PT; if (!P) return;
const { D, MUNI, DIST, CITIES, T, esc, int, pct, fmtN, eur, ICON, W } = P;
window.PTX = window.PTX || {};
const NAT = D.national, M = D.meta;
let LJ = null, WT = null;
fetch('layers.json').then(r => r.json()).then(j => { LJ = j; }).catch(() => {});
fetch('wt.json').then(r => r.json()).then(j => { WT = j; }).catch(() => {});

const css = document.createElement('style');
css.textContent = `
#alm{position:fixed;inset:0;z-index:21;background:rgba(5,8,14,.65);display:none;place-items:center;padding:14px}
#alm .win{width:min(1040px,100%);height:min(760px,calc(100vh - 28px));display:grid;grid-template-columns:220px minmax(0,1fr);overflow:hidden;position:relative}
#alm nav{border-right:1px solid rgba(201,164,92,.25);padding:16px 10px;overflow:auto;background:rgba(0,0,0,.18)}
#alm nav .ttl{font:800 20px Cinzel,serif;color:var(--gold2);padding:0 8px 4px}
#alm nav .sub{font-size:12px;color:#9d917a;padding:0 8px 12px}
#alm nav button{display:flex;align-items:center;gap:8px;width:100%;text-align:left;background:none;border:1px solid transparent;border-radius:7px;padding:8px 10px;font-weight:600;color:#e2d6bb;min-height:38px}
#alm nav button.on{background:linear-gradient(#7a5f2c,#4a3818);border-color:var(--gold2);color:#fff6dc}
#alm nav button:hover:not(.on){border-color:#5a4630}
#alm .bd{overflow:auto;padding:22px 28px 40px}
#alm h2{margin:0 0 8px;font:800 28px/1.1 Cinzel,serif;color:var(--gold2)}
#alm h3{font:800 16px Cinzel,serif;color:var(--gold);margin:22px 0 8px;letter-spacing:.04em}
#alm p,#alm li{color:#e2d6bb;max-width:75ch;line-height:1.5}
#alm .mut{color:#9d917a;font-size:13px}
#alm a{color:var(--gold2)}
#alm table{border-collapse:collapse;width:100%;margin:6px 0 4px;font-size:14px}
#alm td,#alm th{border-bottom:1px solid rgba(201,164,92,.16);padding:7px 8px;vertical-align:top;text-align:left}
#alm th{color:#b9ab8c;font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase}
#alm td.n,#alm th.n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
#alm .sw{display:inline-block;width:14px;height:14px;border-radius:3px;vertical-align:-2px;margin-right:6px;border:1px solid rgba(0,0,0,.4)}
#alm .ic{display:inline-grid;place-items:center;width:22px;height:22px;vertical-align:-6px;margin-right:6px;color:var(--gold2)}
#alm .ic svg{width:18px;height:18px}
#alm kbd{display:inline-block;min-width:22px;padding:1px 6px;border:1px solid #6a5438;border-bottom-width:2px;border-radius:5px;background:#241b13;font:600 12px "Source Sans 3";text-align:center;margin-right:3px;color:#f3ead6}
#alm .close{position:absolute;right:12px;top:10px;z-index:2}
#alm .chip{display:inline-block;border:1px solid #5a4630;border-radius:12px;padding:1px 8px;font-size:12px;color:#d8ccb0;margin:0 4px 4px 0}
@media (max-width:760px){#alm{padding:0}#alm .win{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);height:100%;border-radius:0}
 #alm nav{display:flex;gap:4px;overflow-x:auto;border-right:0;border-bottom:1px solid rgba(201,164,92,.25);padding:8px 50px 8px 8px;scroll-padding:0 56px 0 8px}#alm nav .ttl,#alm nav .sub{display:none}
 #alm nav button{width:auto;flex:none;white-space:nowrap}#alm .bd{padding:16px 16px 40px}#alm h2{font-size:23px}#alm table{font-size:13px}}
`;
document.head.appendChild(css);
const el = document.createElement('div'); el.id = 'alm'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Almanac');
el.innerHTML = '<div class="win panel"><button class="close" aria-label="Close the Almanac">✕</button><nav></nav><div class="bd"></div></div>';
document.body.appendChild(el);

/* ---------- helpers ---------- */
const tbl = (head, rows, num = []) => `<table>${head ? `<thead><tr>${head.map((h, i) => `<th class="${num.includes(i) ? 'n' : ''}">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${num.includes(i) ? 'n' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const link = (u, t = 'link') => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : '';
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return 'link'; } };
const land = []; for (let k = 0; k < P.N; k++) if (P.owner[k] >= 0) land.push(k);
const hexKm2 = 2.598 * W.grid.radius ** 2;
const CLC = { urban: '111, 112, 141, 142', industrial: '121–133', arable: '211, 212', rice: '213', vineyard: '221', orchard: '222', olive: '223', pasture: '231', mosaic: '241, 242, 243', montado: '244',
  broadleaf: '311', conifer: '312', mixedforest: '313', grass: '321', heath: '322', scrub: '323', transwood: '324', beach: '331', rock: '332, 335', sparse: '333', burnt: '334', wetland: '411–423', water: '511–523' };
const CLCD = { urban: 'Continuous and discontinuous urban fabric, green urban areas, sport and leisure', industrial: 'Industry and commerce, roads and rail, ports, airports, mines, dumps, construction sites',
  arable: 'Rain-fed and irrigated arable land', rice: 'Rice fields', vineyard: 'Vineyards', orchard: 'Fruit trees and berry plantations', olive: 'Olive groves', pasture: 'Pastures',
  mosaic: 'Annual crops with permanent crops, complex cultivation patterns, farmland with natural vegetation', montado: 'Agro-forestry: cork and holm oak over crops or pasture',
  broadleaf: 'Broad-leaved forest, which in Portugal is mostly eucalyptus, cork oak and holm oak', conifer: 'Coniferous forest, mostly maritime and stone pine', mixedforest: 'Mixed forest',
  grass: 'Natural grassland', heath: 'Moors and heathland', scrub: 'Sclerophyllous vegetation (matos)', transwood: 'Transitional woodland-shrub: young or regrowing forest, often after fires',
  beach: 'Beaches, dunes and sand', rock: 'Bare rock', sparse: 'Sparsely vegetated areas', burnt: 'Burnt areas (as mapped in 2018)', wetland: 'Inland marshes, salt marshes, salines, intertidal flats', water: 'Rivers, lakes, reservoirs, lagoons and estuaries' };

/* ---------- pages ---------- */
const PAGES = [
  ['about', 'About this map', 'M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z'],
  ['yields', 'Yields', 'M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6L3.3 9.2l6.1-.6z'],
  ['places', 'Districts & cities', 'M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z M12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  ['terrain', 'Terrain', 'M2 20l7-11 4 6 3-4 6 9z'],
  ['lenses', 'Lenses', 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z'],
  ['layers', 'Map layers', 'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5'],
  ['resources', 'Resources', 'M13 2L4 14h7l-1 8 9-12h-7z'],
  ['wonders', 'Wonders', 'M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2.5 10L12 3.5 21.5 10z'],
  ['advisors', 'Advisors', 'M8 8a3 3 0 100-.01M16 8a3 3 0 100-.01M2 20c0-4 3-6 6-6s6 2 6 6M10 20c0-4 3-6 6-6s6 2 6 6'],
  ['sources', 'Sources', 'M6 3h9l4 4v14H6z M14 3v5h5'],
  ['controls', 'Controls', 'M6 8h12a4 4 0 014 4v2a4 4 0 01-4 4H6a4 4 0 01-4-4v-2a4 4 0 014-4z M7 11v4M5 13h4M16 12h.01M18 14h.01'],
];
const ico = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

const page = {
  about() {
    return `<h2>About this map</h2>
<p>This is the real Portugal and Spain, drawn like the world map of a turn-based strategy game. Nothing is invented: every hexagon, banner and number comes from public data, listed under <a href="#" data-go="sources">Sources</a>. Where a figure is an estimate or a judgement, the page says so where it is shown.</p>
<h3>How it's built</h3>
<p>The Iberian Peninsula is projected on a simple longitude–latitude grid and cut into ${int(land.length)} pointy-top hexagons of about ${hexKm2.toFixed(0)} km² each (${(2 * W.grid.radius).toFixed(1)} km corner to corner). Each hexagon belongs to the municipality under its centre, using the official boundaries (CAOP for Portugal, IGN/CNIG for Spain), so ${int(MUNI.length)} municipalities and ${DIST.length} districts, provinces and autonomous regions are painted on the board. In Portugal, the few municipalities too small for a hexagon centre are given the nearest hexagon. Spain has more than 8,000 municipalities, many smaller than one hexagon: those are drawn on the hexagons of the neighbour nearest to them, and that neighbour's report lists them.</p>
<p>The Azores and Madeira are drawn as insets in the ocean, each island kept in its true shape but moved closer together and enlarged (the Azores ×1.3, Madeira ×1.7), so distances inside the insets are not to scale. The Canary Islands get the same treatment in their own box, pulled closer together but at true scale. France, Andorra and North Africa are shown dimmed under a fog of war, for context only.</p>
<h3>What each country has</h3><p>Both countries come with their 2021 census: ages, place of birth, education, unemployment, jobs by sector and occupations, from INE Portugal and INE Spain, plus population for 2021–2025. INE Spain publishes no education, work or job figures for municipalities under 50 residents, and only four broad sectors for those of 50–500, so those show grey on the job lenses. Income is measured differently in each country: per taxpayer in Portugal, per tax return in Spain (2024, AEAT; not available for the Basque Country and Navarre, which run their own tax systems). GDP, earnings, house prices, rents, trade, electricity and commuting are on the map for Portugal only.</p>
<p>Portugal's cities are the Lisbon and Porto metropolitan areas, using their official NUTS III boundaries, plus single municipalities large enough to matter. Their banners show resident population; their numbers cover the whole metro or municipality, not just the historic centre. Spain's cities are every municipality of 100,000+ residents plus all provincial capitals, each as a single municipality.</p>
<h3>What you can do</h3>
<p>Hover any hexagon for its municipality; click it for a full report. Click a banner for the city, then <b>Open city view</b> for its citizens, districts and economy. The resource bar along the top opens national reports. Lenses recolour the map; map layers add roads, railways, ports and airports, the armed forces, wonders, trade routes and resources. The <b>Advisors</b> (A) are ten dashboards linked to the map. The address bar always holds a link to what you're looking at.</p>
<p class="mut">Inspired by usaciv, Andrej Karpathy's map of the United States as a strategy game. This Iberian version is an independent build with its own data pipeline and code.</p>`;
  },
  yields() {
    const rows = D.yields.map(y => [`<span class="ic">${ICON[y.key] || ''}</span><b>${esc(y.label)}</b>`, esc(y.desc), esc(y.key === 'gold' ? eur(NAT.gold) : fmtN(NAT[y.key]))]);
    return `<h2>Yields</h2><p>The strategy-game yields along the top are mapped onto real measures. Job-based yields count residents employed in a sector, counted where they live (Censos 2021, INE indicator 0012344), not where they work. Gold is GDP: output per year, counted where the work is done.</p>` +
      tbl(['Yield', 'What it measures', 'Portugal'], [[`<span class="ic">${ICON.density || ''}</span><b>Population</b>`, 'Resident population, ' + esc(M.popYear) + ' (INE 0012355). Every map and table uses the census count, so places can be compared on the same footing.', fmtN(NAT.pop)], ...rows,
        [`<span class="ic">${ICON.unemp || ''}</span><b>Unemployment</b>`, 'Unemployed ÷ active population, Censos ' + esc(M.censusYear) + '. The top-bar figure is the national rate.', pct(NAT.unemp)]], [2]) +
      `<h3>Amenities & housing</h3><p><b>Income per taxpayer</b> is mean gross income declared per IRS taxpayer (INE 0012748, ${esc(M.incomeYear)}). <b>Monthly earnings</b> are average gross monthly earnings by place of work (INE 0012656). <b>House prices</b> are the median value of dwellings sold per m² (${esc(M.houseYear)}); <b>rents</b> are the median rent per m² of new leases (${esc(M.rentYear)}), not published for small municipalities with few leases.</p>
<p>Click any yield in the top bar for its national report: totals by district, shares, and the cities on the map.</p>`;
  },
  places() {
    const nD = D.districts.length;
    return `<h2>Districts & cities</h2>
<p>Click any hexagon to open its municipality; its panel links to the district, and search finds districts too. A district's numbers are summed from its municipalities, or population-weighted for prices, incomes and rates. The autonomous regions of Madeira and the Azores are treated as districts. Ranks (“#3 of ${nD}”) compare the ${nD} districts and regions; 1 is the largest.</p>
<p><b>GDP</b> is published only for the ${(D.nuts3 || []).length} NUTS III regions. Districts, cities and municipalities get their region's GDP shared out by population, so GDP per person only differs between regions, never inside one.</p>
<h3>Cities on the map</h3><p>Banners show the ${CITIES.length} cities, sorted by population. The Lisbon and Porto metropolitan areas group their member municipalities; the others are single municipalities.</p>` +
      tbl(['City', 'Population', 'Municipalities'], CITIES.map(c => [esc(c.name), int(c.pop), String((c.munis || []).length)]), [1, 2]) +
      `<h3>City view</h3><p>Each city has a city view: its citizens as pictograms (jobs, ages, commutes, education), its population trend, its <b>districts</b> (groups of workers by sector, ranked by how concentrated they are there), its economy against Portugal, and a side-by-side comparison with any other city. A location quotient of ×2 means a sector employs twice as large a share of residents there as nationally.</p>`;
  },
  terrain() {
    const cnt = {}; let tot = 0; for (const k of land) if (P.SUB && P.SUB[k]) for (const c of P.SUB[k]) { cnt[c] = (cnt[c] || 0) + 1; tot++; }
    const cls = Object.keys(CLC).filter(k => T[k]).sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0));
    return `<h2>Terrain</h2>
<p>Each hexagon is split into seven patches, a centre and six wedges, and each patch is sampled once for land cover and once for elevation: ${int(tot)} samples over Portugal. The tile is painted patch by patch, and small symbols (trees, vine rows, olive dots, furrows, houses) are drawn from the same samples, so a hexagon of pine and scrub looks different from one of vineyards.</p>
<h3>Land cover</h3><p>From the Copernicus CORINE Land Cover 2018 map (100 m pixels, 44 classes), grouped into the classes below. A hexagon's tooltip lists its three biggest. CORINE ignores anything under 25 ha, so small villages and narrow rivers disappear. Coastal patches that CORINE marks as open sea take their hexagon's main land class instead.</p>` +
      tbl(['Class', 'CORINE codes', 'What it covers', 'Share of Portugal'], cls.map(k => [`<span class="sw" style="background:${T[k].c}"></span>${esc(T[k].name)}`, CLC[k], esc(CLCD[k]), tot ? pct((cnt[k] || 0) / tot, 1) : '—']), [3]) +
      `<h3>Relief</h3><p>Elevation is SRTM 90 m, sampled at the same seven points. Slopes are shaded from the elevation differences inside each hexagon, lit from the north-west. Patches turn rocky above 750 m and grey above 1,350 m; peaks are drawn above 1,000 m and get snow caps above 1,450 m. A hexagon's tooltip names its relief by its centre elevation:</p>` +
      tbl(null, [['Lowlands', 'under 200 m'], ['Uplands', '200–550 m'], ['Hills', '550–950 m'], ['Mountains', '950–1,500 m'], ['High mountains', 'over 1,500 m (Serra da Estrela, Pico)']]) +
      `<h3>Sea</h3><p>Ocean hexagons are coloured by GEBCO 2020 depth at their centre, from shallow shelf to the abyssal plain beyond 4,000 m, so the continental shelf and the Nazaré canyon show. The insets around the islands use a simpler coastal shading.</p>`;
  },
  lenses() {
    return `<h2>Lenses</h2><p>Lenses recolour every Portuguese hexagon by one municipal measure: a hexagon takes the value of the municipality it belongs to. Colours span the 2nd to 98th percentile of municipalities, and values beyond are drawn at the end colours. The legend shows how many people live at each value; drag across it to show only that range on the map.</p><p>The three most used lenses sit in the bottom bar; the <b>All lenses</b> button there opens all ${P.LENSES.length}, grouped as below. Press <kbd>L</kbd> to step through them (<kbd>Shift</kbd>+<kbd>L</kbd> goes back).</p>` +
      P.LGROUPS.map(g => { const ls = P.LENSES.filter(L => L.group === g); return ls.length ? `<h3>${esc(g)}</h3>` + tbl(['Lens', 'What it shows', 'Colour range'], ls.map(L => {
        if (L.cat || L.cell) return [`<span class="ic">${ICON[L.key] || ''}</span><b>${esc(L.label)}</b>`, `${esc(L.desc)}<div class="mut">${esc(L.source || '')}</div>`,
          `<span class="sw" style="width:64px;background:linear-gradient(90deg,${P.PAL[L.key].join(',')})"></span><div class="mut">${L.cat ? L.cats.length + ' categories' : 'computed live'}</div>`];
        const { lo, hi } = P.lensRange[L.key], n = MUNI.filter(m => m[L.key] != null).length;
        return [`<span class="ic">${ICON[L.key] || ''}</span><b>${esc(L.label)}</b>`, `${esc(L.desc)}<div class="mut">${esc(L.source)}${n < MUNI.length ? ` · no data for ${MUNI.length - n} municipalities (grey)` : ''}</div>`,
          `<span class="sw" style="width:64px;background:linear-gradient(90deg,${P.PAL[L.key].join(',')})"></span><br>${esc(P.fmtLens(L, lo))} to ${esc(P.fmtLens(L, hi))}<div class="mut">${L.scale === 'log' ? 'logarithmic' : L.scale === 'div' ? 'centred on zero' : 'linear'}</div>`];
      }), [2]) : ''; }).join('') +
      `<h3>Advisor overlays</h3><p>Each advisor tints the map with its own measure while its dashboard is open, coloured by rank so skewed figures still spread across the palette (each colour band holds the same number of municipalities). Population growth uses a red-to-green scale centred on zero instead.</p>`;
  },
  layers() {
    const ly = PTX.layers || {}, on = k => ly[k] ? '<span class="chip">on</span>' : '<span class="chip">off</span>';
    const PTS = D.points || {};
    const nRoadE = LJ ? LJ.roads.length : null, nRailE = LJ ? LJ.rail.length : null, nMil = LJ ? LJ.mil.length : null;
    return `<h2>Map layers</h2><p>Open the <b>Map</b> button in the bottom bar (or press <kbd>M</kbd>) to show or hide each layer; your choice is remembered. Road and rail lines are snapped to the hexagon grid: a line runs between two neighbouring hexagons when the real road or track passes from one to the other, and bends smoothly through the hexagon centres. Icons that would sit under a city banner step aside and keep a thin leader line to their true spot.</p>` +
      tbl(['Layer', 'What counts', 'On the map'], [
        [`<b>Roads</b> ${on('roads')}`, 'Motorways (thick) and trunk roads (thin), OpenStreetMap highway=motorway and highway=trunk.', nRoadE != null ? int(nRoadE) + ' hex links' : '—'],
        [`<b>Railways</b> ${on('rail')}`, 'Main lines (thick) and branch and other lines, OpenStreetMap railway=rail, excluding sidings and yards.', nRailE != null ? int(nRailE) + ' hex links' : '—'],
        [`<b>Ports & airports</b> ${on('ports')}`, 'The 14 commercial seaports, sized by cargo handled (AMT, 2025, mainland only), and 15 airports, sized by passengers (2023, the latest year with figures for every airport).', `${(PTS.ports || []).length} ports, ${(PTS.airports || []).length} airports`],
        [`<b>Military</b> ${on('military')}`, 'Land tagged landuse=military in OpenStreetMap (hatched red), and the main air, naval, army, joint and NATO installations (shields, coloured by branch). Sites smaller than a hexagon are marked on the hexagon at their centre, so they look bigger than they are.', `${nMil != null ? int(nMil) + ' hexagons, ' : ''}${(PTS.military || []).length} installations`],
        [`<b>Wonders</b> ${on('wonders')}`, 'World Heritage sites, the most-visited monuments and museums, the largest universities, natural parks (shaded with their boundary) and natural landmarks. See <a href="#" data-go="wonders">Wonders</a>.', WT ? `${WT.wonders.length + (D.sites || []).filter(s => s.kind === 'wonder').length} sites, ${Object.keys(WT.parks).length} parks` : '—'],
        [`<b>Trade routes</b> ${on('trade')}`, 'Gold ribbons: the 15 largest road freight flows between regions (INE 2025, both directions summed). Coloured routes: the 12 largest trading partners, sized by exports plus imports, orange when mostly by road, blue dashed when mostly by sea.', WT ? `${WT.domestic.length} flows, ${WT.intl.length} partners` : '—'],
        [`<b>Resources</b> ${on('resources')}`, 'Farming, fishing, mining and industrial landmarks, plus power plants and mines. See <a href="#" data-go="resources">Resources</a>.', `${(D.sites || []).filter(s => s.kind !== 'wonder').length + (PTS.power || []).length + (PTS.mines || []).length} sites`],
      ], [2]) +
      `<p class="mut">Trade routes leave Portugal through the gateway of their main transport mode (Caia for Spain, Vilar Formoso for the rest of Europe by road, Sines, Lisboa and Leixões by sea). That gateway is an editorial choice: INE records the mode, not the crossing.</p>`;
  },
  resources() {
    const PTS = D.points || {}, R = (D.sites || []).filter(s => s.kind !== 'wonder'), PL = PTS.power || [];
    const by = {}; for (const p of PL) { const t = p.type; by[t] = by[t] || { n: 0, mw: 0, closed: 0 }; by[t].n++; by[t].mw += p.status === 'operating' ? (p.capacity_mw || 0) : 0; if (p.status !== 'operating') by[t].closed++; }
    return `<h2>Resources</h2><p>Resources mark what Portugal grows, catches, digs and generates, on the hexagons where it happens. Press <kbd>R</kbd> or the <b>Resources</b> button (the gem) in the bottom bar to show or hide them; wonders have their own switch in the Map layers menu.</p>
<h3>Landmark resources</h3>` + tbl(['Resource', 'What it is'], R.map(s => [`<b>${esc(s.name)}</b>`, esc(s.desc || '')])) +
      `<h3>Power plants</h3><p>The ${PL.length} largest power stations: big dams and pumped storage, gas and former coal plants, and the largest wind, solar, biomass and geothermal sites. Icons are sized by capacity. Capacity, type and status come from OpenStreetMap tags and have not been checked plant by plant; the closed Sines and Pego coal plants are greyed out.</p>` +
      tbl(['Type', 'Plants', 'Operating capacity'], Object.entries(by).sort((a, b) => b[1].mw - a[1].mw).map(([t, v]) => [esc(t[0].toUpperCase() + t.slice(1)), String(v.n) + (v.closed ? ` (${v.closed} closed)` : ''), v.mw ? int(v.mw) + ' MW' : '—']), [1, 2]) +
      `<h3>Mines</h3>` + tbl(['Mine', 'Mineral', 'Status'], (PTS.mines || []).map(m => [esc(m.name), esc(m.mineral || ''), esc(m.status || '')]));
  },
  wonders() {
    const U = (D.sites || []).filter(s => s.kind === 'wonder'), w = WT ? WT.wonders : [];
    const cat = c => w.filter(x => x.category === c).sort((a, b) => (a.rank || 99) - (b.rank || 99));
    return `<h2>Wonders</h2><p>Wonders are what Portugal is famous for. World Heritage sites are always shown; the Wonders layer adds the most-visited monuments, the largest universities, the natural parks and natural landmarks.</p>
<h3>World Heritage</h3>` + tbl(['Site', 'Description'], U.map(s => [`<b>${esc(s.name)}</b>`, esc(s.desc || '')])) +
      (w.length ? `<h3>Most-visited monuments</h3><p class="mut">Years and kinds of count differ, so treat the ranking as approximate: Pena's figure is the total for every Parques de Sintra monument, the Castelo de São Jorge's is rounded, and Livraria Lello's is the shop's own claim.</p>` +
        tbl(['#', 'Monument', 'Visitors', 'Year'], cat('monument').map(x => [x.rank ? String(x.rank) : '–', esc(x.name), x.metric != null ? int(x.metric) : '—', esc(String(x.year || ''))]), [0, 2, 3]) +
        `<h3>Universities</h3>` + tbl(['#', 'University', 'Students', 'Year'], cat('university').map(x => [String(x.rank || ''), esc(x.name), x.metric != null ? int(x.metric) : '—', '2025/26']), [0, 2]) +
        `<h3>Natural parks</h3><p class="mut">Areas from ICNF's protected-area table; boundaries from OpenStreetMap, which agree with ICNF within about 2%. Peneda-Gerês is Portugal's only national park.</p>` +
        tbl(['Park', 'Area'], cat('park').map(x => [esc(x.name), int(x.metric) + ' km²']), [1]) +
        `<h3>Natural landmarks</h3>` + tbl(['Landmark', 'Note'], cat('landmark').map(x => [esc(x.name), x.metric != null ? int(x.metric) + ' m' : ''])) : '<p class="mut">Loading…</p>');
  },
  advisors() {
    const A = [['Treasurer', 'Economy', 'GDP by region, jobs by sector, leading cities', 'GDP per resident (regional estimate)'], ['Steward of the hearth', 'Prosperity & housing', 'incomes, earnings, house prices, rents, unemployment', 'the measure you rank by'],
      ['Master of trade', 'Commerce', 'exports and imports, ports, airports, exporters', 'goods exports per resident'], ['Minister of power', 'Energy & resources', 'electricity mix, power plants, consumption, mines', 'electricity used per resident'],
      ['Keeper of the census', 'People', 'population, growth, age, born abroad', 'growth (red–green) or the measure you pick'], ['Royal scholar', 'Knowledge', 'degrees, science and tech workers', 'share with a degree'],
      ['Keeper of wonders', 'Culture', 'World Heritage, culture workers, tourism jobs', 'jobs in hotels and restaurants'], ['Surveyor general', 'Land', 'land cover, elevation, area', 'forest, farmland or elevation'],
      ['General', 'Military', 'defence spending, personnel, bases, where the armed forces live', 'armed forces share of employed residents'], ['Cartographer', 'Explorer', 'any two measures as a scatter chart and table', 'the sort column']];
    return `<h2>Advisors</h2><p>Press <kbd>A</kbd> or the advisors button for the council: ten dashboards, each linked to the map both ways. Hover a row to light it up on the map with a gold beacon; hover the map to find a place in the charts; click to fly there or open its city view. While a dashboard is open, the map is tinted with its measure; a legend beside the panel names it and can switch it off.</p>` +
      tbl(['Advisor', 'Dashboard', 'Covers', 'Map tint'], A.map(([t, n, c, o]) => [esc(t), `<b>${esc(n)}</b>`, esc(c), esc(o)]));
  },
  sources() {
    const extra = [];
    if (LJ) extra.push({ what: 'Map layers', src: LJ.source, url: 'https://www.openstreetmap.org/copyright' });
    if (WT) extra.push({ what: 'Trade routes', src: WT.sources.trade }, { what: 'Wonders', src: WT.sources.wonders });
    const all = D.sources.concat(extra.filter(e => !D.sources.some(s => s.what === e.what)));
    return `<h2>Sources</h2><p>Every number traces back to public data. Statistics come mostly from INE (Statistics Portugal), whose indicator codes are given so each figure can be looked up; geography from DGT, Copernicus, SRTM, GEBCO, Natural Earth and OpenStreetMap. INE data are reproduced under INE's terms of use; OpenStreetMap data are © OpenStreetMap contributors under the ODbL.</p>` +
      tbl(['What', 'Source', ''], all.map(s => [`<b>${esc(s.what)}</b>`, esc(s.src), s.url ? link(s.url, host(s.url)) : '']));
  },
  controls() {
    const k = (...a) => a.map(x => `<kbd>${esc(x)}</kbd>`).join('');
    return `<h2>Controls</h2>` + tbl(null, [
      [`<b>Move</b>`, ''], [k('Drag'), 'Pan the map'], [k('Scroll') + ' or pinch', 'Zoom in and out'], [k('Two fingers'), 'Pinch to zoom, drag to pan (touch)'], ['Minimap', 'Click or drag to move the view; scroll on it to zoom'], [k('N'), 'Show or hide the minimap (or the map button at the top left)'],
      [`<b>Explore</b>`, ''], ['Hover a hexagon', 'Municipality, terrain, land cover and statistics'], ['Click a hexagon or banner', 'Open the municipality or city'], [k('/') + ' ' + k('Ctrl K'), 'Search cities, municipalities, districts, wonders, parks, ports, airports, power plants, mines and military bases; ↑ ↓ and Enter to jump'],
      [k('L') + ' ' + k('Shift L'), 'Next / previous lens'], ['All lenses', 'The button at the end of the lens bar opens every lens, grouped'], ['Legend', 'Hover or drag the scale to show only that range'], [k('R'), 'Show or hide resources on the tiles (or the gem button)'], [k('M'), 'Map layers'],
      [`<b>Panels</b>`, ''], [k('A'), 'Advisors'], [k('?'), 'This Almanac'], [k('Esc'), 'Close the Almanac, search, advisors, then the side panel']]) +
      `<p class="mut">The link in the address bar reopens the current lens, city, advisor or Almanac page.</p>`;
  },
};

/* ---------- shell ---------- */
let cur = null;
function render(k) {
  cur = k;
  el.querySelector('nav').innerHTML = `<div class="ttl">Almanac</div><div class="sub">What every number means and where it comes from</div>` + PAGES.map(([id, n, d]) => `<button data-p="${id}" class="${id === k ? 'on' : ''}">${ico(d)}<span>${esc(n)}</span></button>`).join('');
  el.querySelector('.bd').innerHTML = page[k]();
  el.querySelector('.bd').scrollTop = 0;
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => go(b.dataset.p));
  el.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); go(a.dataset.go); });
}
function go(k = 'about', push = true) {
  if (!page[k]) k = 'about';
  el.style.display = 'grid'; render(k);
  if (push) history.replaceState(null, '', '#almanac-' + k);
  setTimeout(() => { const b = el.querySelector('nav .on'); b && b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); el.querySelector('.close').focus({ preventScroll: true }); }, 0);
}
function close(clear = true) { el.style.display = 'none'; cur = null; if (clear && location.hash.startsWith('#almanac')) history.replaceState(null, '', location.pathname + location.search); }
el.querySelector('.close').onclick = () => close();
el.addEventListener('click', e => { if (e.target === el) close(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape' && cur) { e.stopImmediatePropagation(); close(); return; }
  if (e.target.matches && e.target.matches('input,textarea,select')) return;
  if (e.key === '?') { e.preventDefault(); cur ? close() : go('about'); }
}, true);
PTX.openAlmanac = go; PTX.closeAlmanac = close;
const prev = PTX.route;
PTX.route = h => {
  if (h === 'almanac' || h.startsWith('almanac-')) { go(h.slice(8) || 'about', false); return true; }
  if (cur) close(false);
  return prev ? prev(h) : false;
};
})();
