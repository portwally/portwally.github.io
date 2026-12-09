/* History lens: who ruled each part of Iberia at a few dates. Approximate: assigned by province (Portugal: district),
   with a latitude line where a medieval frontier ran through a province. Frontiers moved year by year; this shows the
   broad picture at each date, not exact borders. */
(() => {
const P = window.PT; if (!P) return;
const { MUNI, W, esc } = P;

const POL = {
  andalus: ['Al-Andalus', '#2f8f6a', 'Muslim-ruled Iberia: the Caliphate of Córdoba until 1031, then taifa kingdoms, Almoravids and Almohads.'],
  caliph: ['Caliphate of Córdoba', '#2f8f6a', 'The Umayyad caliphate at its height under Almanzor, ruling most of the peninsula.'],
  granada: ['Emirate of Granada', '#4fb38a', 'The last Muslim state in Iberia (1238–1492), under the Nasrid dynasty.'],
  leon: ['Kingdom of León', '#7d5fc4', 'Christian kingdom of the north-west; the County of Portugal was part of it until the 12th century.'],
  castcounty: ['County of Castile', '#c9563f', 'Frontier county of the Kingdom of León, independent in practice; a kingdom from 1065.'],
  castile: ['Kingdom of Castile', '#c9563f', 'Castile; united for good with León in 1230 as the Crown of Castile.'],
  ccastile: ['Crown of Castile', '#c9563f', 'León and Castile united (1230), with Andalusia, Murcia and, from 1492, Granada and the Canary Islands.'],
  navarre: ['Kingdom of Navarre', '#d6a23a', 'Kingdom of Pamplona, later Navarre; its southern part was annexed by Castile in 1512.'],
  aragoncounty: ['County of Aragon', '#e0c04a', 'Small Pyrenean county, a kingdom from 1035.'],
  catalan: ['Catalan counties', '#e8875a', 'The County of Barcelona and its neighbours, the old Frankish March.'],
  aragon: ['Crown of Aragon', '#e8875a', 'Aragon and the County of Barcelona joined in 1137; later Valencia, Majorca and lands across the Mediterranean.'],
  portugal: ['Kingdom of Portugal', '#3f9ad6', 'Independent kingdom since 1139–1143 (Treaty of Zamora); its European borders have barely moved since 1297.'],
  union: ['Portugal (Iberian Union)', '#3f9ad6', 'From 1580 to 1640 Portugal shared its king with Spain but kept its own laws, currency and empire.'],
  spain: ['Spain', '#c9563f', 'The Crowns of Castile and Aragon, merged into one kingdom by the Nueva Planta decrees (1707–1716).'],
  frontier: ['Frontier lands', '#8a7d62', 'Sparsely settled frontier between the Christian north and al-Andalus, raided by both sides.'],
  britain: ['Great Britain', '#9a5fb0', 'Gibraltar since 1704 (Treaty of Utrecht, 1713); Menorca 1708–1782 and again 1798–1802.'],
  uk: ['United Kingdom (Gibraltar)', '#9a5fb0', 'British Overseas Territory since 1713; Spain claims sovereignty.'],
  andorra: ['Andorra', '#2b5fb8', 'Co-principality since the Pareatges of 1278, shared by the Bishop of Urgell and the Count of Foix (now the French president).'],
  guanche: ['Guanche chiefdoms', '#a08a5a', 'The native peoples of the Canary Islands, conquered by Castile between 1402 and 1496.'],
  empty: ['Uninhabited', '#55606a', 'The Azores and Madeira were uninhabited until Portuguese settlement in the 1420s–1430s.'],
};
const YEARS = [1000, 1150, 1300, 1492, 1600, 1750, 2025];

// province of a municipality: Spain ES + 2 digits; Portugal: district code (2 digits, 31–49 islands); AD, GI
const prov = m => m.dico.startsWith('ES') ? m.dico.slice(2, 4) : m.dico === 'AD' || m.dico === 'GI' ? m.dico : m.dico.slice(0, 2);
const [X0, Y0] = P.project(0, 40), [X1, Y1] = P.project(1, 41), KX = X1 - X0, KY = Y1 - Y0;
const lonlat = m => [(m.x - X0) / KX, 40 + (m.y - Y0) / KY];
const G = { galicia: ['15', '27', '32', '36'], basque: ['01', '20', '48'], catalonia: ['08', '17', '25', '43'], valencia: ['03', '12', '46'],
  andalusia: ['04', '11', '14', '18', '21', '23', '29', '41'], canaries: ['35', '38'] };
const has = (g, p) => G[g].includes(p);
const ptIslands = p => +p >= 31 && +p <= 49; // Madeira 31–32, Azores 41–49
const PT_N_DOURO = ['16', '03', '13', '17', '04'];                 // Viana, Braga, Porto, Vila Real, Bragança
const PT_S_TEJO = ['15', '07', '02', '12', '08'];                  // Setúbal, Évora, Beja, Portalegre, Faro

function polity(m, y) {
  const p = prov(m), es = m.dico.startsWith('ES'), [lon, lat] = lonlat(m);
  if (p === 'AD') return y >= 1300 ? 'andorra' : y >= 1150 ? 'aragon' : 'catalan';
  if (p === 'GI') return y >= 1750 ? (y === 2025 ? 'uk' : 'britain') : y >= 1492 ? 'ccastile' : y >= 1300 ? 'granada' : y >= 1150 ? 'andalus' : 'caliph';
  if (!es) { // Portugal
    if (ptIslands(p)) return y >= 1492 ? (y === 1600 ? 'union' : 'portugal') : 'empty';
    if (y === 1000) return PT_N_DOURO.includes(p) ? 'leon' : 'caliph';
    if (y === 1150) return PT_S_TEJO.includes(p) ? 'andalus' : 'portugal';
    return y === 1600 ? 'union' : 'portugal';
  }
  if (has('canaries', p)) return y >= 1492 ? (y >= 1750 ? 'spain' : 'ccastile') : 'guanche';
  if (p === '51') return y >= 1750 ? 'spain' : y >= 1492 ? (y === 1600 ? 'union' : 'portugal') : y === 1000 ? 'caliph' : 'andalus';     // Ceuta: Portuguese 1415–1640
  if (p === '52') return y >= 1600 ? (y >= 1750 ? 'spain' : 'ccastile') : y === 1000 ? 'caliph' : 'andalus';                                // Melilla: Castilian from 1497
  if (m.dico === 'ES06095' && y >= 1300 && y < 1750) return y === 1600 ? 'union' : 'portugal';                      // Olivenza: Portuguese 1297–1801
  if (y >= 1750) return p === '07' && lon > 3.75 && y === 1750 ? 'britain' : 'spain';                               // Menorca British in 1750
  if (y === 1000) {
    if (has('galicia', p) || ['33', '24', '49', '34'].includes(p)) return 'leon';
    if (['39', '09', '01'].includes(p)) return 'castcounty';
    if (['31', '26', '20', '48'].includes(p)) return 'navarre';
    if (p === '22' && lat > 42.25) return 'aragoncounty';
    if ((['08', '17'].includes(p) && lon > 1.7) || (p === '25' && lat > 42.0)) return 'catalan';
    if (['47', '37', '40', '05', '42'].includes(p)) return lat > 41.55 && p === '47' ? 'leon' : 'frontier';
    return 'caliph';
  }
  if (y === 1150) {
    if (has('galicia', p) || ['33', '24', '49', '37'].includes(p)) return 'leon';
    if (['39', '09', '34', '47', '42', '40', '05', '28', '19', '45', '26'].includes(p)) return 'castile';
    if (p === '13' && lat > 38.9) return 'castile';
    if (['31'].includes(p) || has('basque', p)) return 'navarre';
    if (['22', '50'].includes(p) || has('catalonia', p)) return 'aragon';
    return 'andalus';
  }
  if (y === 1300) {
    if (['18', '29', '04'].includes(p) || (p === '11' && lon > -5.6 && lat < 36.5)) return 'granada';
    if (p === '31') return 'navarre';
    if (['22', '50', '44', '07'].includes(p) || has('catalonia', p) || has('valencia', p)) return 'aragon';
    return 'ccastile';
  }
  // 1492 and 1600
  if (p === '31') return y === 1492 ? 'navarre' : 'ccastile';
  if (['22', '50', '44', '07'].includes(p) || has('catalonia', p) || has('valencia', p)) return 'aragon';
  return 'ccastile';
}

let year = 1300;
const memo = {};
function table(y) {
  if (memo[y]) return memo[y];
  const t = MUNI.map(m => m.x == null ? null : polity(m, y));
  return (memo[y] = t);
}
const cats = Object.entries(POL).map(([id, [name, col, desc]]) => ({ id, name, col, desc }));
const L = {
  key: 'history', label: 'Kingdoms through time', short: 'History', group: 'History', cat: true, cats, catMap: {}, ver: String(year),
  desc: 'Who ruled each part of Iberia at a few key dates. Approximate: drawn by province (district in Portugal), with a latitude line where a frontier crossed a province, so medieval frontiers look straighter and steadier than they were.',
  source: 'Simplified from standard historical atlases of the Reconquista, the Iberian Union (1580–1640) and the Treaty of Utrecht (1713)',
  cell: k => { const i = P.muni[k]; return i >= 0 ? table(year)[i] : null; },
  legendExtra: () => `<div class="hyrs">${YEARS.map(v => `<button data-y="${v}" class="${v === year ? 'on' : ''}">${v === 2025 ? 'Today' : v}</button>`).join('')}</div><p class="hnote">${esc(NOTE[year])}</p>`,
  legendWire: () => document.querySelectorAll('.hyrs [data-y]').forEach(b => b.onclick = () => { year = +b.dataset.y; L.ver = String(year); P.S.filter = null; P.setLens('history'); }),
};
const NOTE = {
  1000: 'Almanzor\'s Caliphate of Córdoba at its height; the Christian kingdoms hold the north coast and the Duero valley.',
  1150: 'Portugal recognised as a kingdom (1143) and Lisbon taken (1147); Aragon and Barcelona joined (1137).',
  1300: 'Only the Emirate of Granada is left of al-Andalus; Portugal has reached its present borders (Treaty of Alcañices, 1297).',
  1492: 'Granada falls to the Catholic Monarchs; Castile and Aragon share rulers but stay separate crowns. Navarre is still independent.',
  1600: 'The Iberian Union: Philip II of Spain also king of Portugal (1580–1640). Navarre has been part of Castile since 1515.',
  1750: 'One Kingdom of Spain after the Nueva Planta decrees; Gibraltar and Menorca British; Olivenza still Portuguese (until 1801).',
  2025: 'Portugal, Spain, Andorra and Gibraltar (UK) today.',
};
for (const c of cats) L.catMap[c.id] = c;
P.LENSES.push(L); P.PAL.history = ['#2f8f6a', '#7d5fc4', '#c9563f', '#d6a23a', '#e8875a', '#3f9ad6'];
if (!P.LGROUPS.includes('History')) P.LGROUPS.push('History');
const css = document.createElement('style');
css.textContent = '.hyrs{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.hyrs button{background:#120d09;border:1px solid var(--line);border-radius:14px;padding:5px 10px;min-height:32px;font:800 12px Cinzel,serif;color:inherit}.hyrs button.on{background:#5a4420;color:#fff}.hnote{color:#e2d6bb!important}';
document.head.appendChild(css);
})();
