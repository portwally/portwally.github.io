/* History lens: who ruled each part of Iberia at a few dates. Approximate: assigned by province (Portugal: district),
   with a latitude line where a medieval frontier ran through a province. Frontiers moved year by year; this shows the
   broad picture at each date, not exact borders. */
(() => {
const P = window.PT; if (!P) return;
const { MUNI, W, esc } = P;

const POL = {
  andalus: ['Al-Andalus', '#2f8f6a', tr('Muslim-ruled Iberia: the Caliphate of Córdoba until 1031, then taifa kingdoms, Almoravids and Almohads.', 'A Península sob domínio muçulmano: o Califado de Córdova até 1031, depois os reinos de taifas, os Almorávidas e os Almóadas.')],
  caliph: [tr('Caliphate of Córdoba', 'Califado de Córdova'), '#2f8f6a', tr('The Umayyad caliphate at its height under Almanzor, ruling most of the peninsula.', 'O califado omíada no seu auge, sob Almançor, dominando a maior parte da Península.')],
  granada: [tr('Emirate of Granada', 'Emirado de Granada'), '#4fb38a', tr('The last Muslim state in Iberia (1238–1492), under the Nasrid dynasty.', 'O último estado muçulmano da Península (1238–1492), sob a dinastia nacérida.')],
  leon: [tr('Kingdom of León', 'Reino de Leão'), '#7d5fc4', tr('Christian kingdom of the north-west; the County of Portugal was part of it until the 12th century.', 'Reino cristão do noroeste; o Condado Portucalense fez parte dele até ao século XII.')],
  castcounty: [tr('County of Castile', 'Condado de Castela'), '#c9563f', tr('Frontier county of the Kingdom of León, independent in practice; a kingdom from 1065.', 'Condado de fronteira do Reino de Leão, independente na prática; reino a partir de 1065.')],
  castile: [tr('Kingdom of Castile', 'Reino de Castela'), '#c9563f', tr('Castile; united for good with León in 1230 as the Crown of Castile.', 'Castela; unida definitivamente a Leão em 1230 como Coroa de Castela.')],
  ccastile: [tr('Crown of Castile', 'Coroa de Castela'), '#c9563f', tr('León and Castile united (1230), with Andalusia, Murcia and, from 1492, Granada and the Canary Islands.', 'Leão e Castela unidos (1230), com a Andaluzia, Múrcia e, a partir de 1492, Granada e as Canárias.')],
  navarre: [tr('Kingdom of Navarre', 'Reino de Navarra'), '#d6a23a', tr('Kingdom of Pamplona, later Navarre; its southern part was annexed by Castile in 1512.', 'Reino de Pamplona, mais tarde Navarra; a parte sul foi anexada por Castela em 1512.')],
  aragoncounty: [tr('County of Aragon', 'Condado de Aragão'), '#e0c04a', tr('Small Pyrenean county, a kingdom from 1035.', 'Pequeno condado pirenaico, reino a partir de 1035.')],
  catalan: [tr('Catalan counties', 'Condados catalães'), '#e8875a', tr('The County of Barcelona and its neighbours, the old Frankish March.', 'O Condado de Barcelona e os seus vizinhos, a antiga Marca franca.')],
  aragon: [tr('Crown of Aragon', 'Coroa de Aragão'), '#e8875a', tr('Aragon and the County of Barcelona joined in 1137; later Valencia, Majorca and lands across the Mediterranean.', 'Aragão e o Condado de Barcelona uniram-se em 1137; mais tarde Valência, Maiorca e terras por todo o Mediterrâneo.')],
  portugal: [tr('Kingdom of Portugal', 'Reino de Portugal'), '#3f9ad6', tr('Independent kingdom since 1139–1143 (Treaty of Zamora); its European borders have barely moved since 1297.', 'Reino independente desde 1139–1143 (Tratado de Zamora); as suas fronteiras europeias quase não mudaram desde 1297.')],
  union: [tr('Portugal (Iberian Union)', 'Portugal (União Ibérica)'), '#3f9ad6', tr('From 1580 to 1640 Portugal shared its king with Spain but kept its own laws, currency and empire.', 'De 1580 a 1640 Portugal partilhou o rei com Espanha, mas manteve as suas leis, moeda e império.')],
  spain: [tr('Spain', 'Espanha'), '#c9563f', tr('The Crowns of Castile and Aragon, merged into one kingdom by the Nueva Planta decrees (1707–1716).', 'As Coroas de Castela e Aragão, fundidas num só reino pelos decretos de Nueva Planta (1707–1716).')],
  frontier: [tr('Frontier lands', 'Terras de fronteira'), '#8a7d62', tr('Sparsely settled frontier between the Christian north and al-Andalus, raided by both sides.', 'Fronteira pouco povoada entre o norte cristão e o al-Andalus, alvo de incursões de ambos os lados.')],
  britain: [tr('Great Britain', 'Grã-Bretanha'), '#9a5fb0', tr('Gibraltar since 1704 (Treaty of Utrecht, 1713); Menorca 1708–1782 and again 1798–1802.', 'Gibraltar desde 1704 (Tratado de Utreque, 1713); Menorca em 1708–1782 e de novo em 1798–1802.')],
  uk: [tr('United Kingdom (Gibraltar)', 'Reino Unido (Gibraltar)'), '#9a5fb0', tr('British Overseas Territory since 1713; Spain claims sovereignty.', 'Território Britânico Ultramarino desde 1713; Espanha reivindica a soberania.')],
  andorra: ['Andorra', '#2b5fb8', tr('Co-principality since the Pareatges of 1278, shared by the Bishop of Urgell and the Count of Foix (now the French president).', 'Coprincipado desde os Pareatges de 1278, partilhado pelo Bispo de Urgel e pelo Conde de Foix (hoje o Presidente francês).')],
  guanche: [tr('Guanche chiefdoms', 'Chefaturas guanches'), '#a08a5a', tr('The native peoples of the Canary Islands, conquered by Castile between 1402 and 1496.', 'Os povos nativos das Canárias, conquistados por Castela entre 1402 e 1496.')],
  empty: [tr('Uninhabited', 'Desabitado'), '#55606a', tr('The Azores and Madeira were uninhabited until Portuguese settlement in the 1420s–1430s.', 'Os Açores e a Madeira estavam desabitados até ao povoamento português nas décadas de 1420–1430.')],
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
  key: 'history', label: tr('Kingdoms through time', 'Reinos ao longo do tempo'), short: tr('History', 'História'), group: 'History', cat: true, cats, catMap: {}, ver: String(year),
  desc: tr('Who ruled each part of Iberia at a few key dates. Approximate: drawn by province (district in Portugal), with a latitude line where a frontier crossed a province, so medieval frontiers look straighter and steadier than they were.', 'Quem governava cada parte da Península em algumas datas-chave. Aproximado: desenhado por província (distrito em Portugal), com uma linha de latitude onde uma fronteira atravessava uma província, por isso as fronteiras medievais parecem mais retas e estáveis do que foram.'),
  source: tr('Simplified from standard historical atlases of the Reconquista, the Iberian Union (1580–1640) and the Treaty of Utrecht (1713)', 'Simplificado a partir de atlas históricos de referência sobre a Reconquista, a União Ibérica (1580–1640) e o Tratado de Utreque (1713)'),
  cell: k => { const i = P.muni[k]; return i >= 0 ? table(year)[i] : null; },
  legendExtra: () => `<div class="hyrs">${YEARS.map(v => `<button data-y="${v}" class="${v === year ? 'on' : ''}">${v === 2025 ? tr('Today', 'Hoje') : v}</button>`).join('')}</div><p class="hnote">${esc(NOTE[year])}</p>`,
  legendWire: () => document.querySelectorAll('.hyrs [data-y]').forEach(b => b.onclick = () => { year = +b.dataset.y; L.ver = String(year); P.S.filter = null; P.setLens('history'); }),
};
const NOTE = {
  1000: tr('Almanzor\'s Caliphate of Córdoba at its height; the Christian kingdoms hold the north coast and the Duero valley.', 'O Califado de Córdova de Almançor no seu auge; os reinos cristãos dominam a costa norte e o vale do Douro.'),
  1150: tr('Portugal recognised as a kingdom (1143) and Lisbon taken (1147); Aragon and Barcelona joined (1137).', 'Portugal reconhecido como reino (1143) e Lisboa conquistada (1147); Aragão e Barcelona unidos (1137).'),
  1300: tr('Only the Emirate of Granada is left of al-Andalus; Portugal has reached its present borders (Treaty of Alcañices, 1297).', 'Do al-Andalus resta apenas o Emirado de Granada; Portugal atingiu as fronteiras atuais (Tratado de Alcanizes, 1297).'),
  1492: tr('Granada falls to the Catholic Monarchs; Castile and Aragon share rulers but stay separate crowns. Navarre is still independent.', 'Granada cai perante os Reis Católicos; Castela e Aragão partilham os monarcas, mas continuam coroas separadas. Navarra ainda é independente.'),
  1600: tr('The Iberian Union: Philip II of Spain also king of Portugal (1580–1640). Navarre has been part of Castile since 1515.', 'A União Ibérica: Filipe II de Espanha é também rei de Portugal (1580–1640). Navarra faz parte de Castela desde 1515.'),
  1750: tr('One Kingdom of Spain after the Nueva Planta decrees; Gibraltar and Menorca British; Olivenza still Portuguese (until 1801).', 'Um só Reino de Espanha após os decretos de Nueva Planta; Gibraltar e Menorca britânicos; Olivença ainda portuguesa (até 1801).'),
  2025: tr('Portugal, Spain, Andorra and Gibraltar (UK) today.', 'Portugal, Espanha, Andorra e Gibraltar (Reino Unido) hoje.'),
};
for (const c of cats) L.catMap[c.id] = c;
P.LENSES.push(L); P.PAL.history = ['#2f8f6a', '#7d5fc4', '#c9563f', '#d6a23a', '#e8875a', '#3f9ad6'];
if (!P.LGROUPS.includes('History')) P.LGROUPS.push('History');
const css = document.createElement('style');
css.textContent = '.hyrs{display:flex;flex-wrap:wrap;gap:4px;margin:2px 0 6px}.hyrs button{background:#120d09;border:1px solid var(--line);border-radius:14px;padding:5px 10px;min-height:32px;font:800 12px Cinzel,serif;color:inherit}.hyrs button.on{background:#5a4420;color:#fff}.hnote{color:#e2d6bb!important}';
document.head.appendChild(css);
})();
