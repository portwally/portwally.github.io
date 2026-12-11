/* Almanac: what every number, colour and symbol on the map means, and where it comes from. */
(() => {
const P = window.PT; if (!P) return;
const { D, MUNI, DIST, CITIES, T, esc, int, pct, fmtN, eur, ICON, W } = P;
window.PTX = window.PTX || {};
const NAT = D.national, M = D.meta;
let LJ = null, WT = null;
fetch('layers.json').then(r => r.json()).then(j => { LJ = window.trData ? trData(j) : j; }).catch(() => {});
fetch('wt.json').then(r => r.json()).then(j => { WT = window.trData ? trData(j) : j; }).catch(() => {});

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
const el = document.createElement('div'); el.id = 'alm'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', tr('Almanac', 'Almanaque'));
el.innerHTML = `<div class="win panel"><button class="close" aria-label="${tr('Close the Almanac', 'Fechar o Almanaque')}">✕</button><nav></nav><div class="bd"></div></div>`;
document.body.appendChild(el);

/* ---------- helpers ---------- */
const tbl = (head, rows, num = []) => `<table>${head ? `<thead><tr>${head.map((h, i) => `<th class="${num.includes(i) ? 'n' : ''}">${h}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${num.includes(i) ? 'n' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const link = (u, t = tr('link', 'ligação')) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : '';
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return tr('link', 'ligação'); } };
const land = []; for (let k = 0; k < P.N; k++) if (P.owner[k] >= 0) land.push(k);
const hexKm2 = 2.598 * W.grid.radius ** 2;
const GRP = { People: 'Pessoas', Prosperity: 'Prosperidade', 'Knowledge & work': 'Conhecimento e trabalho', 'Daily life': 'Quotidiano', 'Trade & energy': 'Comércio e energia', Land: 'Território', Climate: 'Clima', Culture: 'Cultura', Travel: 'Viagem', History: 'História' };
const grp = g => IS_PT && GRP[g] ? GRP[g] : g;
const PTYPE = { hydro: 'Hídrica', 'pumped hydro': 'Hídrica com bombagem', wind: 'Eólica', solar: 'Solar', gas: 'Gás natural', 'oil/gas': 'Fuelóleo/gás', oil: 'Fuelóleo', coal: 'Carvão', biomass: 'Biomassa', geothermal: 'Geotérmica', nuclear: 'Nuclear', 'solar thermal': 'Solar térmica' };
const STAT = { active: 'ativa', project: 'em projeto', operating: 'em funcionamento', closed: 'encerrada' };
const mineral = v => IS_PT ? String(v || '').replace(/\(not verified\)/, '(não verificado)').replace(/tungsten/, 'tungsténio').replace(/copper/g, 'cobre').replace(/lead/g, 'chumbo').replace(/zinc/g, 'zinco').replace(/lithium/, 'lítio').replace(/marble/, 'mármore') : v || '';
const CLC = { urban: '111, 112, 141, 142', industrial: '121–133', arable: '211, 212', rice: '213', vineyard: '221', orchard: '222', olive: '223', pasture: '231', mosaic: '241, 242, 243', montado: '244',
  broadleaf: '311', conifer: '312', mixedforest: '313', grass: '321', heath: '322', scrub: '323', transwood: '324', beach: '331', rock: '332, 335', sparse: '333', burnt: '334', wetland: '411–423', water: '511–523' };
const CLCD = IS_PT ? { urban: 'Tecido urbano contínuo e descontínuo, espaços verdes urbanos, desporto e lazer', industrial: 'Indústria e comércio, estradas e ferrovias, portos, aeroportos, minas, lixeiras, estaleiros',
  arable: 'Culturas temporárias de sequeiro e de regadio', rice: 'Arrozais', vineyard: 'Vinhas', orchard: 'Pomares e pequenos frutos', olive: 'Olivais', pasture: 'Pastagens',
  mosaic: 'Culturas anuais associadas a culturas permanentes, sistemas culturais complexos, agricultura com espaços naturais', montado: 'Sistemas agroflorestais: sobreiro e azinheira sobre culturas ou pastagens',
  broadleaf: 'Floresta de folhosas, que em Portugal é sobretudo eucalipto, sobreiro e azinheira', conifer: 'Floresta de resinosas, sobretudo pinheiro-bravo e pinheiro-manso', mixedforest: 'Floresta mista',
  grass: 'Vegetação herbácea natural', heath: 'Charnecas e matos', scrub: 'Vegetação esclerofila (matos)', transwood: 'Floresta aberta e vegetação arbustiva: floresta jovem ou em regeneração, muitas vezes depois de incêndios',
  beach: 'Praias, dunas e areais', rock: 'Rocha nua', sparse: 'Áreas com vegetação esparsa', burnt: 'Áreas ardidas (conforme o mapa de 2018)', wetland: 'Pauis, sapais, salinas, zonas entremarés', water: 'Rios, lagos, albufeiras, lagoas e estuários' }
  : { urban: 'Continuous and discontinuous urban fabric, green urban areas, sport and leisure', industrial: 'Industry and commerce, roads and rail, ports, airports, mines, dumps, construction sites',
  arable: 'Rain-fed and irrigated arable land', rice: 'Rice fields', vineyard: 'Vineyards', orchard: 'Fruit trees and berry plantations', olive: 'Olive groves', pasture: 'Pastures',
  mosaic: 'Annual crops with permanent crops, complex cultivation patterns, farmland with natural vegetation', montado: 'Agro-forestry: cork and holm oak over crops or pasture',
  broadleaf: 'Broad-leaved forest, which in Portugal is mostly eucalyptus, cork oak and holm oak', conifer: 'Coniferous forest, mostly maritime and stone pine', mixedforest: 'Mixed forest',
  grass: 'Natural grassland', heath: 'Moors and heathland', scrub: 'Sclerophyllous vegetation (matos)', transwood: 'Transitional woodland-shrub: young or regrowing forest, often after fires',
  beach: 'Beaches, dunes and sand', rock: 'Bare rock', sparse: 'Sparsely vegetated areas', burnt: 'Burnt areas (as mapped in 2018)', wetland: 'Inland marshes, salt marshes, salines, intertidal flats', water: 'Rivers, lakes, reservoirs, lagoons and estuaries' };

/* ---------- pages ---------- */
const PAGES = [
  ['about', tr('About this map', 'Sobre este mapa'), 'M4 5h6a2 2 0 012 2v12a2 2 0 00-2-2H4zM20 5h-6a2 2 0 00-2 2v12a2 2 0 012-2h6z'],
  ['yields', tr('Yields', 'Recursos'), 'M12 3l2.6 5.6 6.1.6-4.6 4.1 1.3 6L12 16.3 6.6 19.3l1.3-6L3.3 9.2l6.1-.6z'],
  ['places', tr('Districts & cities', 'Distritos e cidades'), 'M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z M12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z'],
  ['terrain', tr('Terrain', 'Relevo'), 'M2 20l7-11 4 6 3-4 6 9z'],
  ['lenses', tr('Lenses', 'Lentes'), 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z M12 15a3 3 0 100-6 3 3 0 000 6z'],
  ['layers', tr('Map layers', 'Camadas do mapa'), 'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5'],
  ['resources', tr('Resources', 'Recursos naturais'), 'M13 2L4 14h7l-1 8 9-12h-7z'],
  ['wonders', tr('Wonders', 'Maravilhas'), 'M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M2.5 10L12 3.5 21.5 10z'],
  ['advisors', tr('Advisors', 'Conselheiros'), 'M8 8a3 3 0 100-.01M16 8a3 3 0 100-.01M2 20c0-4 3-6 6-6s6 2 6 6M10 20c0-4 3-6 6-6s6 2 6 6'],
  ['sources', tr('Sources', 'Fontes'), 'M6 3h9l4 4v14H6z M14 3v5h5'],
  ['controls', tr('Controls', 'Controlos'), 'M6 8h12a4 4 0 014 4v2a4 4 0 01-4 4H6a4 4 0 01-4-4v-2a4 4 0 014-4z M7 11v4M5 13h4M16 12h.01M18 14h.01'],
];
const ico = d => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

const page = {
  about() {
    if (IS_PT) return `<h2>Sobre este mapa</h2>
<p>Isto é Portugal e Espanha reais, desenhados como o mapa-múndi de um jogo de estratégia por turnos. Nada é inventado: cada hexágono, estandarte e número vem de dados públicos, listados em <a href="#" data-go="sources">Fontes</a>. Quando um valor é uma estimativa ou uma escolha, a página di-lo onde ele aparece.</p>
<h3>Como foi construído</h3>
<p>A Península Ibérica é projetada numa grelha simples de longitude e latitude e dividida em ${int(land.length)} hexágonos de vértice para cima, com cerca de ${fx(hexKm2, 0)} km² cada (${fx(2 * W.grid.radius, 1)} km de vértice a vértice). Cada hexágono pertence ao município que está sob o seu centro, segundo os limites oficiais (CAOP em Portugal, IGN/CNIG em Espanha); assim, ${int(MUNI.length)} municípios e ${DIST.length} distritos, províncias e regiões autónomas ficam pintados no tabuleiro. Em Portugal, os poucos municípios demasiado pequenos para conter o centro de um hexágono recebem o hexágono mais próximo. Espanha tem mais de 8000 municípios, muitos menores do que um hexágono: esses são desenhados nos hexágonos do vizinho mais próximo, e o relatório desse vizinho enumera-os.</p>
<p>Os Açores e a Madeira aparecem em caixas no oceano, cada ilha com a sua forma real mas aproximadas entre si e ampliadas (Açores ×1,3, Madeira ×1,7), pelo que as distâncias dentro das caixas não estão à escala. As Canárias têm o mesmo tratamento na sua própria caixa, aproximadas mas à escala real. França, Andorra e o Norte de África aparecem esbatidos sob um nevoeiro de guerra, apenas como contexto.</p>
<h3>O que cada país tem</h3><p>Os dois países têm os Censos de 2021: idades, local de nascimento, escolaridade, desemprego, empregos por setor e profissões, do INE de Portugal e do INE de Espanha, além da população de 2021 a 2025. O INE espanhol não publica dados de escolaridade, trabalho ou emprego para municípios com menos de 50 residentes, e apenas quatro grandes setores para os de 50 a 500, que por isso aparecem a cinzento nas lentes de emprego. O rendimento é medido de forma diferente em cada país: por sujeito passivo em Portugal, por declaração de IRPF em Espanha (2024, AEAT; não disponível para o País Basco e Navarra, que têm sistemas fiscais próprios). PIB, remunerações, preços da habitação, rendas, comércio, eletricidade e deslocações pendulares estão no mapa apenas para Portugal.</p>
<p>As cidades portuguesas são as áreas metropolitanas de Lisboa e do Porto, com os seus limites oficiais NUTS III, mais os municípios isolados com dimensão suficiente para contar. Os estandartes mostram a população residente; os números abrangem toda a área metropolitana ou município, não apenas o centro histórico. As cidades espanholas são todos os municípios com mais de 100 000 residentes e todas as capitais de província, cada uma como um único município.</p>
<h3>O que pode fazer</h3>
<p>Passe o cursor sobre qualquer hexágono para ver o seu município; clique para um relatório completo. Clique num estandarte para ver a cidade e depois em <b>Abrir vista da cidade</b> para os seus cidadãos, bairros e economia. A barra de recursos no topo abre relatórios nacionais. As lentes voltam a colorir o mapa; as camadas do mapa acrescentam estradas, ferrovias, portos e aeroportos, as forças armadas, maravilhas, rotas comerciais e recursos naturais. Os <b>Conselheiros</b> (A) são dez painéis ligados ao mapa. A barra de endereço contém sempre uma ligação para o que está a ver.</p>
<p class="mut">Inspirado no usaciv, o mapa dos Estados Unidos como jogo de estratégia de Andrej Karpathy. Esta versão ibérica é um projeto independente, com os seus próprios dados e código.</p>`;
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
    return `<h2>${tr('Yields', 'Recursos')}</h2><p>${tr(
      'The strategy-game yields along the top are mapped onto real measures. Job-based yields count residents employed in a sector, counted where they live (Censos 2021, INE indicator 0012344), not where they work. Gold is GDP: output per year, counted where the work is done.',
      'Os recursos de jogo de estratégia no topo correspondem a medidas reais. Os recursos baseados em empregos contam os residentes empregados num setor, no local onde vivem (Censos 2021, indicador INE 0012344), não onde trabalham. O ouro é o PIB: a produção anual, contada onde o trabalho é feito.')}</p>` +
      tbl([tr('Yield', 'Recurso'), tr('What it measures', 'O que mede'), 'Portugal'], [[`<span class="ic">${ICON.density || ''}</span><b>${tr('Population', 'População')}</b>`, tr('Resident population, ', 'População residente, ') + esc(M.popYear) + tr(' (INE 0012355). Every map and table uses the census count, so places can be compared on the same footing.', ' (INE 0012355). Todos os mapas e tabelas usam a contagem dos Censos, para que os locais possam ser comparados nas mesmas condições.'), fmtN(NAT.pop)], ...rows,
        [`<span class="ic">${ICON.unemp || ''}</span><b>${tr('Unemployment', 'Desemprego')}</b>`, tr('Unemployed ÷ active population, Censos ', 'Desempregados ÷ população ativa, Censos ') + esc(M.censusYear) + tr('. The top-bar figure is the national rate.', '. O valor na barra do topo é a taxa nacional.'), pct(NAT.unemp)]], [2]) +
      (IS_PT ? `<h3>Comodidades e habitação</h3><p><b>Rendimento por sujeito passivo</b> é o rendimento bruto médio declarado por sujeito passivo de IRS (INE 0012748, ${esc(M.incomeYear)}). <b>Remuneração mensal</b> é o ganho médio mensal bruto por local de trabalho (INE 0012656). <b>Preços da habitação</b> são o valor mediano por m² das casas vendidas (${esc(M.houseYear)}); <b>rendas</b> são a renda mediana por m² dos novos contratos de arrendamento (${esc(M.rentYear)}), não publicada para municípios pequenos com poucos contratos.</p>
<p>Clique em qualquer recurso na barra do topo para o seu relatório nacional: totais por distrito, percentagens e as cidades no mapa.</p>`
      : `<h3>Amenities & housing</h3><p><b>Income per taxpayer</b> is mean gross income declared per IRS taxpayer (INE 0012748, ${esc(M.incomeYear)}). <b>Monthly earnings</b> are average gross monthly earnings by place of work (INE 0012656). <b>House prices</b> are the median value of dwellings sold per m² (${esc(M.houseYear)}); <b>rents</b> are the median rent per m² of new leases (${esc(M.rentYear)}), not published for small municipalities with few leases.</p>
<p>Click any yield in the top bar for its national report: totals by district, shares, and the cities on the map.</p>`);
  },
  places() {
    const nD = D.districts.length;
    const cityTbl = tbl([tr('City', 'Cidade'), tr('Population', 'População'), tr('Municipalities', 'Municípios')], CITIES.map(c => [esc(c.name), int(c.pop), String((c.munis || []).length)]), [1, 2]);
    if (IS_PT) return `<h2>Distritos e cidades</h2>
<p>Clique em qualquer hexágono para abrir o seu município; o painel tem ligação para o distrito, e a pesquisa também encontra distritos. Os números de um distrito são a soma dos seus municípios, ou uma média ponderada pela população para preços, rendimentos e taxas. As regiões autónomas da Madeira e dos Açores são tratadas como distritos. As posições (“#3 de ${nD}”) comparam os ${nD} distritos e regiões; 1 é o maior.</p>
<p>O <b>PIB</b> só é publicado para as ${(D.nuts3 || []).length} regiões NUTS III. Distritos, cidades e municípios recebem o PIB da sua região repartido pela população, pelo que o PIB por pessoa só difere entre regiões, nunca dentro de uma.</p>
<h3>Cidades no mapa</h3><p>Os estandartes mostram as ${CITIES.length} cidades, ordenadas por população. As áreas metropolitanas de Lisboa e do Porto agrupam os municípios que as compõem; as restantes são municípios isolados.</p>` + cityTbl +
      `<h3>Vista da cidade</h3><p>Cada cidade tem uma vista própria: os seus cidadãos em pictogramas (empregos, idades, deslocações, escolaridade), a evolução da população, os seus <b>bairros</b> (grupos de trabalhadores por setor, ordenados pela concentração nesse local), a economia comparada com Portugal e uma comparação lado a lado com qualquer outra cidade. Um quociente de localização de ×2 significa que um setor emprega ali uma percentagem de residentes duas vezes maior do que a nível nacional.</p>`;
    return `<h2>Districts & cities</h2>
<p>Click any hexagon to open its municipality; its panel links to the district, and search finds districts too. A district's numbers are summed from its municipalities, or population-weighted for prices, incomes and rates. The autonomous regions of Madeira and the Azores are treated as districts. Ranks (“#3 of ${nD}”) compare the ${nD} districts and regions; 1 is the largest.</p>
<p><b>GDP</b> is published only for the ${(D.nuts3 || []).length} NUTS III regions. Districts, cities and municipalities get their region's GDP shared out by population, so GDP per person only differs between regions, never inside one.</p>
<h3>Cities on the map</h3><p>Banners show the ${CITIES.length} cities, sorted by population. The Lisbon and Porto metropolitan areas group their member municipalities; the others are single municipalities.</p>` + cityTbl +
      `<h3>City view</h3><p>Each city has a city view: its citizens as pictograms (jobs, ages, commutes, education), its population trend, its <b>districts</b> (groups of workers by sector, ranked by how concentrated they are there), its economy against Portugal, and a side-by-side comparison with any other city. A location quotient of ×2 means a sector employs twice as large a share of residents there as nationally.</p>`;
  },
  terrain() {
    const cnt = {}; let tot = 0; for (const k of land) if (P.SUB && P.SUB[k]) for (const c of P.SUB[k]) { cnt[c] = (cnt[c] || 0) + 1; tot++; }
    const cls = Object.keys(CLC).filter(k => T[k]).sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0));
    const clsTbl = tbl([tr('Class', 'Classe'), tr('CORINE codes', 'Códigos CORINE'), tr('What it covers', 'O que abrange'), tr('Share of Portugal', 'Percentagem de Portugal')], cls.map(k => [`<span class="sw" style="background:${T[k].c}"></span>${esc(T[k].name)}`, CLC[k], esc(CLCD[k]), tot ? pct((cnt[k] || 0) / tot, 1) : '—']), [3]);
    if (IS_PT) return `<h2>Relevo</h2>
<p>Cada hexágono é dividido em sete partes, um centro e seis cunhas, e cada parte é amostrada uma vez para a ocupação do solo e outra para a altitude: ${int(tot)} amostras sobre Portugal. O mosaico é pintado parte a parte, e pequenos símbolos (árvores, linhas de vinha, pontos de oliveira, sulcos, casas) são desenhados a partir das mesmas amostras, pelo que um hexágono de pinhal e mato tem um aspeto diferente de um de vinhas.</p>
<h3>Ocupação do solo</h3><p>Da carta CORINE Land Cover 2018 do Copernicus (píxeis de 100 m, 44 classes), agrupada nas classes abaixo. A dica de um hexágono indica as suas três maiores. A CORINE ignora tudo o que tenha menos de 25 ha, pelo que aldeias pequenas e rios estreitos desaparecem. As partes costeiras que a CORINE marca como mar aberto recebem a classe terrestre principal do seu hexágono.</p>` + clsTbl +
      `<h3>Altitude e relevo</h3><p>A altitude é do SRTM de 90 m, amostrada nos mesmos sete pontos. As encostas são sombreadas a partir das diferenças de altitude dentro de cada hexágono, com luz de noroeste. As partes ficam rochosas acima de 750 m e cinzentas acima de 1350 m; os picos são desenhados acima de 1000 m e ganham neve acima de 1450 m. A dica de um hexágono nomeia o relevo pela altitude do seu centro:</p>` +
      tbl(null, [['Planícies', 'abaixo de 200 m'], ['Planaltos', '200–550 m'], ['Colinas', '550–950 m'], ['Montanhas', '950–1500 m'], ['Alta montanha', 'acima de 1500 m (Serra da Estrela, Pico)']]) +
      `<h3>Mar</h3><p>Os hexágonos de oceano são coloridos pela profundidade GEBCO 2020 no seu centro, da plataforma pouco profunda até à planície abissal para lá dos 4000 m, de modo que a plataforma continental e o canhão da Nazaré são visíveis. As caixas em redor das ilhas usam um sombreado costeiro mais simples.</p>`;
    return `<h2>Terrain</h2>
<p>Each hexagon is split into seven patches, a centre and six wedges, and each patch is sampled once for land cover and once for elevation: ${int(tot)} samples over Portugal. The tile is painted patch by patch, and small symbols (trees, vine rows, olive dots, furrows, houses) are drawn from the same samples, so a hexagon of pine and scrub looks different from one of vineyards.</p>
<h3>Land cover</h3><p>From the Copernicus CORINE Land Cover 2018 map (100 m pixels, 44 classes), grouped into the classes below. A hexagon's tooltip lists its three biggest. CORINE ignores anything under 25 ha, so small villages and narrow rivers disappear. Coastal patches that CORINE marks as open sea take their hexagon's main land class instead.</p>` + clsTbl +
      `<h3>Relief</h3><p>Elevation is SRTM 90 m, sampled at the same seven points. Slopes are shaded from the elevation differences inside each hexagon, lit from the north-west. Patches turn rocky above 750 m and grey above 1,350 m; peaks are drawn above 1,000 m and get snow caps above 1,450 m. A hexagon's tooltip names its relief by its centre elevation:</p>` +
      tbl(null, [['Lowlands', 'under 200 m'], ['Uplands', '200–550 m'], ['Hills', '550–950 m'], ['Mountains', '950–1,500 m'], ['High mountains', 'over 1,500 m (Serra da Estrela, Pico)']]) +
      `<h3>Sea</h3><p>Ocean hexagons are coloured by GEBCO 2020 depth at their centre, from shallow shelf to the abyssal plain beyond 4,000 m, so the continental shelf and the Nazaré canyon show. The insets around the islands use a simpler coastal shading.</p>`;
  },
  lenses() {
    return `<h2>${tr('Lenses', 'Lentes')}</h2>` + (IS_PT
      ? `<p>As lentes voltam a colorir cada hexágono segundo uma medida municipal: um hexágono recebe o valor do município a que pertence. As cores vão do percentil 2 ao percentil 98 dos municípios, e os valores para lá disso são desenhados com as cores dos extremos. A legenda mostra quantas pessoas vivem em cada valor; arraste sobre ela para mostrar no mapa apenas esse intervalo.</p><p>As três lentes mais usadas estão na barra inferior; o botão <b>Todas as lentes</b> abre as ${P.LENSES.length}, agrupadas como abaixo. Prima <kbd>L</kbd> para passar de uma a outra (<kbd>Shift</kbd>+<kbd>L</kbd> recua).</p>`
      : `<p>Lenses recolour every Portuguese hexagon by one municipal measure: a hexagon takes the value of the municipality it belongs to. Colours span the 2nd to 98th percentile of municipalities, and values beyond are drawn at the end colours. The legend shows how many people live at each value; drag across it to show only that range on the map.</p><p>The three most used lenses sit in the bottom bar; the <b>All lenses</b> button there opens all ${P.LENSES.length}, grouped as below. Press <kbd>L</kbd> to step through them (<kbd>Shift</kbd>+<kbd>L</kbd> goes back).</p>`) +
      P.LGROUPS.concat(P.LENSES.map(L => L.group).filter((g, i, a) => g && !P.LGROUPS.includes(g) && a.indexOf(g) === i)).map(g => { const ls = P.LENSES.filter(L => L.group === g); return ls.length ? `<h3>${esc(grp(g))}</h3>` + tbl([tr('Lens', 'Lente'), tr('What it shows', 'O que mostra'), tr('Colour range', 'Escala de cores')], ls.map(L => {
        if (L.cat || L.cell) return [`<span class="ic">${ICON[L.key] || ''}</span><b>${esc(L.label)}</b>`, `${esc(L.desc)}<div class="mut">${esc(L.source || '')}</div>`,
          `<span class="sw" style="width:64px;background:linear-gradient(90deg,${P.PAL[L.key].join(',')})"></span><div class="mut">${L.cat ? L.cats.length + tr(' categories', ' categorias') : tr('computed live', 'calculada no momento')}</div>`];
        const { lo, hi } = P.lensRange[L.key], n = MUNI.filter(m => m[L.key] != null).length;
        return [`<span class="ic">${ICON[L.key] || ''}</span><b>${esc(L.label)}</b>`, `${esc(L.desc)}<div class="mut">${esc(L.source)}${n < MUNI.length ? tr(` · no data for ${MUNI.length - n} municipalities (grey)`, ` · sem dados para ${MUNI.length - n} municípios (cinzento)`) : ''}</div>`,
          `<span class="sw" style="width:64px;background:linear-gradient(90deg,${P.PAL[L.key].join(',')})"></span><br>${esc(P.fmtLens(L, lo))} ${tr('to', 'a')} ${esc(P.fmtLens(L, hi))}<div class="mut">${L.scale === 'log' ? tr('logarithmic', 'logarítmica') : L.scale === 'div' ? tr('centred on zero', 'centrada no zero') : tr('linear', 'linear')}</div>`];
      }), [2]) : ''; }).join('') +
      `<h3>${tr('Advisor overlays', 'Camadas dos conselheiros')}</h3><p>${tr(
        'Each advisor tints the map with its own measure while its dashboard is open, coloured by rank so skewed figures still spread across the palette (each colour band holds the same number of municipalities). Population growth uses a red-to-green scale centred on zero instead.',
        'Cada conselheiro pinta o mapa com a sua própria medida enquanto o seu painel está aberto, colorido por posição para que valores muito assimétricos se distribuam pela paleta (cada faixa de cor tem o mesmo número de municípios). O crescimento da população usa, em vez disso, uma escala de vermelho a verde centrada no zero.')}</p>`;
  },
  layers() {
    const ly = PTX.layers || {}, on = k => ly[k] ? `<span class="chip">${tr('on', 'ligada')}</span>` : `<span class="chip">${tr('off', 'desligada')}</span>`;
    const PTS = D.points || {};
    const nRoadE = LJ ? LJ.roads.length : null, nRailE = LJ ? LJ.rail.length : null, nMil = LJ ? LJ.mil.length : null;
    const hl = tr(' hex links', ' ligações entre hexágonos');
    return `<h2>${tr('Map layers', 'Camadas do mapa')}</h2><p>${tr(
      'Open the <b>Map</b> button in the bottom bar (or press <kbd>M</kbd>) to show or hide each layer; your choice is remembered. Road and rail lines are snapped to the hexagon grid: a line runs between two neighbouring hexagons when the real road or track passes from one to the other, and bends smoothly through the hexagon centres. Icons that would sit under a city banner step aside and keep a thin leader line to their true spot.',
      'Abra o botão <b>Mapa</b> na barra inferior (ou prima <kbd>M</kbd>) para mostrar ou ocultar cada camada; a sua escolha fica guardada. As estradas e ferrovias estão ajustadas à grelha de hexágonos: uma linha liga dois hexágonos vizinhos quando a estrada ou via real passa de um para o outro, e curva suavemente pelos centros dos hexágonos. Os ícones que ficariam por baixo do estandarte de uma cidade afastam-se e mantêm uma linha fina até à sua posição real.')}</p>` +
      tbl([tr('Layer', 'Camada'), tr('What counts', 'O que conta'), tr('On the map', 'No mapa')], [
        [`<b>${tr('Roads', 'Estradas')}</b> ${on('roads')}`, tr('Motorways (thick) and trunk roads (thin), OpenStreetMap highway=motorway and highway=trunk.', 'Autoestradas (grossas) e estradas principais (finas), OpenStreetMap highway=motorway e highway=trunk.'), nRoadE != null ? int(nRoadE) + hl : '—'],
        [`<b>${tr('Railways', 'Ferrovias')}</b> ${on('rail')}`, tr('Main lines (thick) and branch and other lines, OpenStreetMap railway=rail, excluding sidings and yards.', 'Linhas principais (grossas) e ramais e outras linhas, OpenStreetMap railway=rail, sem desvios nem parques de manobras.'), nRailE != null ? int(nRailE) + hl : '—'],
        [`<b>${tr('Ports & airports', 'Portos e aeroportos')}</b> ${on('ports')}`, tr('The 14 commercial seaports, sized by cargo handled (AMT, 2025, mainland only), and 15 airports, sized by passengers (2023, the latest year with figures for every airport).', 'Os 14 portos comerciais, com tamanho pela carga movimentada (AMT, 2025, só continente), e 15 aeroportos, com tamanho pelos passageiros (2023, o último ano com valores para todos os aeroportos).'), tr(`${(PTS.ports || []).length} ports, ${(PTS.airports || []).length} airports`, `${(PTS.ports || []).length} portos, ${(PTS.airports || []).length} aeroportos`)],
        [`<b>${tr('Military', 'Defesa')}</b> ${on('military')}`, tr('Land tagged landuse=military in OpenStreetMap (hatched red), and the main air, naval, army, joint and NATO installations (shields, coloured by branch). Sites smaller than a hexagon are marked on the hexagon at their centre, so they look bigger than they are.', 'Terrenos marcados landuse=military no OpenStreetMap (tracejado a vermelho) e as principais instalações aéreas, navais, do exército, conjuntas e da NATO (escudos, coloridos por ramo). Locais menores do que um hexágono são marcados no hexágono do seu centro, pelo que parecem maiores do que são.'), `${nMil != null ? int(nMil) + tr(' hexagons, ', ' hexágonos, ') : ''}${(PTS.military || []).length}${tr(' installations', ' instalações')}`],
        [`<b>${tr('Wonders', 'Maravilhas')}</b> ${on('wonders')}`, tr('World Heritage sites, the most-visited monuments and museums, the largest universities, natural parks (shaded with their boundary) and natural landmarks. See <a href="#" data-go="wonders">Wonders</a>.', 'Locais Património Mundial, os monumentos e museus mais visitados, as maiores universidades, os parques naturais (sombreados com o seu limite) e monumentos naturais. Ver <a href="#" data-go="wonders">Maravilhas</a>.'), WT ? tr(`${WT.wonders.length + (D.sites || []).filter(s => s.kind === 'wonder').length} sites, ${Object.keys(WT.parks).length} parks`, `${WT.wonders.length + (D.sites || []).filter(s => s.kind === 'wonder').length} locais, ${Object.keys(WT.parks).length} parques`) : '—'],
        [`<b>${tr('Trade routes', 'Rotas comerciais')}</b> ${on('trade')}`, tr('Gold ribbons: the 15 largest road freight flows between regions (INE 2025, both directions summed). Coloured routes: the 12 largest trading partners, sized by exports plus imports, orange when mostly by road, blue dashed when mostly by sea.', 'Fitas douradas: os 15 maiores fluxos rodoviários de mercadorias entre regiões (INE 2025, soma dos dois sentidos). Rotas coloridas: os 12 maiores parceiros comerciais, com tamanho pelas exportações mais importações, laranja quando sobretudo por estrada, azul tracejado quando sobretudo por mar.'), WT ? tr(`${WT.domestic.length} flows, ${WT.intl.length} partners`, `${WT.domestic.length} fluxos, ${WT.intl.length} parceiros`) : '—'],
        [`<b>${tr('Resources', 'Recursos naturais')}</b> ${on('resources')}`, tr('Farming, fishing, mining and industrial landmarks, plus power plants and mines. See <a href="#" data-go="resources">Resources</a>.', 'Marcos agrícolas, piscatórios, mineiros e industriais, mais centrais elétricas e minas. Ver <a href="#" data-go="resources">Recursos naturais</a>.'), `${(D.sites || []).filter(s => s.kind !== 'wonder').length + (PTS.power || []).length + (PTS.mines || []).length}${tr(' sites', ' locais')}`],
      ], [2]) +
      `<p class="mut">${tr(
        'Trade routes leave Portugal through the gateway of their main transport mode (Caia for Spain, Vilar Formoso for the rest of Europe by road, Sines, Lisboa and Leixões by sea). That gateway is an editorial choice: INE records the mode, not the crossing.',
        'As rotas comerciais saem de Portugal pela porta de entrada do seu principal modo de transporte (Caia para Espanha, Vilar Formoso para o resto da Europa por estrada, Sines, Lisboa e Leixões por mar). Essa porta é uma escolha editorial: o INE regista o modo, não a passagem.')}</p>`;
  },
  resources() {
    const PTS = D.points || {}, R = (D.sites || []).filter(s => s.kind !== 'wonder'), PL = PTS.power || [];
    const by = {}; for (const p of PL) { const t = p.type; by[t] = by[t] || { n: 0, mw: 0, closed: 0 }; by[t].n++; by[t].mw += p.status === 'operating' ? (p.capacity_mw || 0) : 0; if (p.status !== 'operating') by[t].closed++; }
    return `<h2>${tr('Resources', 'Recursos naturais')}</h2><p>${tr(
      'Resources mark what Portugal grows, catches, digs and generates, on the hexagons where it happens. Press <kbd>R</kbd> or the <b>Resources</b> button (the gem) in the bottom bar to show or hide them; wonders have their own switch in the Map layers menu.',
      'Os recursos naturais assinalam o que Portugal cultiva, pesca, extrai e produz, nos hexágonos onde isso acontece. Prima <kbd>R</kbd> ou o botão <b>Recursos naturais</b> (a pedra preciosa) na barra inferior para os mostrar ou ocultar; as maravilhas têm o seu próprio interruptor no menu Camadas do mapa.')}</p>
<h3>${tr('Landmark resources', 'Recursos emblemáticos')}</h3>` + tbl([tr('Resource', 'Recurso'), tr('What it is', 'O que é')], R.map(s => [`<b>${esc(s.name)}</b>`, esc(s.desc || '')])) +
      `<h3>${tr('Power plants', 'Centrais elétricas')}</h3><p>${tr(
        `The ${PL.length} largest power stations: big dams and pumped storage, gas and former coal plants, and the largest wind, solar, biomass and geothermal sites. Icons are sized by capacity. Capacity, type and status come from OpenStreetMap tags and have not been checked plant by plant; the closed Sines and Pego coal plants are greyed out.`,
        `As ${PL.length} maiores centrais: grandes barragens e bombagem, centrais a gás e antigas centrais a carvão, e os maiores parques eólicos, solares, de biomassa e geotérmicos. Os ícones têm tamanho pela potência. Potência, tipo e estado vêm das etiquetas do OpenStreetMap e não foram verificados central a central; as centrais a carvão encerradas de Sines e do Pego aparecem a cinzento.`)}</p>` +
      tbl([tr('Type', 'Tipo'), tr('Plants', 'Centrais'), tr('Operating capacity', 'Potência em funcionamento')], Object.entries(by).sort((a, b) => b[1].mw - a[1].mw).map(([t, v]) => [esc(IS_PT && PTYPE[t] ? PTYPE[t] : t[0].toUpperCase() + t.slice(1)), String(v.n) + (v.closed ? tr(` (${v.closed} closed)`, ` (${v.closed} encerrada${v.closed > 1 ? 's' : ''})`) : ''), v.mw ? int(v.mw) + ' MW' : '—']), [1, 2]) +
      `<h3>${tr('Mines', 'Minas')}</h3>` + tbl([tr('Mine', 'Mina'), tr('Mineral', 'Mineral'), tr('Status', 'Estado')], (PTS.mines || []).map(m => [esc(m.name), esc(mineral(m.mineral)), esc(IS_PT && STAT[m.status] ? STAT[m.status] : m.status || '')]));
  },
  wonders() {
    const U = (D.sites || []).filter(s => s.kind === 'wonder'), w = WT ? WT.wonders : [];
    const cat = c => w.filter(x => x.category === c).sort((a, b) => (a.rank || 99) - (b.rank || 99));
    return `<h2>${tr('Wonders', 'Maravilhas')}</h2><p>${tr(
      'Wonders are what Portugal is famous for. World Heritage sites are always shown; the Wonders layer adds the most-visited monuments, the largest universities, the natural parks and natural landmarks.',
      'As maravilhas são aquilo pelo qual Portugal é famoso. Os locais Património Mundial aparecem sempre; a camada Maravilhas acrescenta os monumentos mais visitados, as maiores universidades, os parques naturais e os monumentos naturais.')}</p>
<h3>${tr('World Heritage', 'Património Mundial')}</h3>` + tbl([tr('Site', 'Local'), tr('Description', 'Descrição')], U.map(s => [`<b>${esc(s.name)}</b>`, esc(s.desc || '')])) +
      (w.length ? `<h3>${tr('Most-visited monuments', 'Monumentos mais visitados')}</h3><p class="mut">${tr(
        "Years and kinds of count differ, so treat the ranking as approximate: Pena's figure is the total for every Parques de Sintra monument, the Castelo de São Jorge's is rounded, and Livraria Lello's is the shop's own claim.",
        'Os anos e os tipos de contagem diferem, por isso a classificação é aproximada: o valor da Pena é o total de todos os monumentos dos Parques de Sintra, o do Castelo de São Jorge está arredondado e o da Livraria Lello é declarado pela própria livraria.')}</p>` +
        tbl(['#', tr('Monument', 'Monumento'), tr('Visitors', 'Visitantes'), tr('Year', 'Ano')], cat('monument').map(x => [x.rank ? String(x.rank) : '–', esc(x.name), x.metric != null ? int(x.metric) : '—', esc(String(x.year || ''))]), [0, 2, 3]) +
        `<h3>${tr('Universities', 'Universidades')}</h3>` + tbl(['#', tr('University', 'Universidade'), tr('Students', 'Estudantes'), tr('Year', 'Ano')], cat('university').map(x => [String(x.rank || ''), esc(x.name), x.metric != null ? int(x.metric) : '—', '2025/26']), [0, 2]) +
        `<h3>${tr('Natural parks', 'Parques naturais')}</h3><p class="mut">${tr(
          "Areas from ICNF's protected-area table; boundaries from OpenStreetMap, which agree with ICNF within about 2%. Peneda-Gerês is Portugal's only national park.",
          'Áreas da tabela de áreas protegidas do ICNF; limites do OpenStreetMap, que coincidem com o ICNF com uma diferença de cerca de 2%. A Peneda-Gerês é o único parque nacional de Portugal.')}</p>` +
        tbl([tr('Park', 'Parque'), tr('Area', 'Área')], cat('park').map(x => [esc(x.name), int(x.metric) + ' km²']), [1]) +
        `<h3>${tr('Natural landmarks', 'Monumentos naturais')}</h3>` + tbl([tr('Landmark', 'Monumento natural'), tr('Note', 'Nota')], cat('landmark').map(x => [esc(x.name), x.metric != null ? int(x.metric) + ' m' : ''])) : `<p class="mut">${tr('Loading…', 'A carregar…')}</p>`);
  },
  advisors() {
    const A = IS_PT ? [['Tesoureiro', 'Economia', 'PIB por região, empregos por setor, principais cidades', 'PIB por residente (estimativa regional)'], ['Guardião do lar', 'Prosperidade e habitação', 'rendimentos, remunerações, preços da habitação, rendas, desemprego', 'a medida pela qual ordena'],
      ['Mestre do comércio', 'Comércio', 'exportações e importações, portos, aeroportos, exportadores', 'exportações de bens por residente'], ['Ministro da energia', 'Energia e recursos', 'mix elétrico, centrais elétricas, consumo, minas', 'eletricidade consumida por residente'],
      ['Guardião dos censos', 'Pessoas', 'população, crescimento, idade, nascidos no estrangeiro', 'crescimento (vermelho–verde) ou a medida escolhida'], ['Sábio real', 'Conhecimento', 'diplomas, trabalhadores de ciência e tecnologia', 'percentagem com ensino superior'],
      ['Guardião das maravilhas', 'Cultura', 'Património Mundial, trabalhadores da cultura, empregos no turismo', 'empregos em alojamento e restauração'], ['Agrimensor-mor', 'Território', 'ocupação do solo, altitude, área', 'floresta, terra agrícola ou altitude'],
      ['General', 'Defesa', 'despesa com a defesa, efetivos, bases, onde vivem as forças armadas', 'percentagem das forças armadas entre os residentes empregados'], ['Cartógrafo', 'Explorador', 'quaisquer duas medidas num gráfico de dispersão e numa tabela', 'a coluna de ordenação']]
      : [['Treasurer', 'Economy', 'GDP by region, jobs by sector, leading cities', 'GDP per resident (regional estimate)'], ['Steward of the hearth', 'Prosperity & housing', 'incomes, earnings, house prices, rents, unemployment', 'the measure you rank by'],
      ['Master of trade', 'Commerce', 'exports and imports, ports, airports, exporters', 'goods exports per resident'], ['Minister of power', 'Energy & resources', 'electricity mix, power plants, consumption, mines', 'electricity used per resident'],
      ['Keeper of the census', 'People', 'population, growth, age, born abroad', 'growth (red–green) or the measure you pick'], ['Royal scholar', 'Knowledge', 'degrees, science and tech workers', 'share with a degree'],
      ['Keeper of wonders', 'Culture', 'World Heritage, culture workers, tourism jobs', 'jobs in hotels and restaurants'], ['Surveyor general', 'Land', 'land cover, elevation, area', 'forest, farmland or elevation'],
      ['General', 'Military', 'defence spending, personnel, bases, where the armed forces live', 'armed forces share of employed residents'], ['Cartographer', 'Explorer', 'any two measures as a scatter chart and table', 'the sort column']];
    return `<h2>${tr('Advisors', 'Conselheiros')}</h2><p>${tr(
      'Press <kbd>A</kbd> or the advisors button for the council: ten dashboards, each linked to the map both ways. Hover a row to light it up on the map with a gold beacon; hover the map to find a place in the charts; click to fly there or open its city view. While a dashboard is open, the map is tinted with its measure; a legend beside the panel names it and can switch it off.',
      'Prima <kbd>A</kbd> ou o botão dos conselheiros para abrir o conselho: dez painéis, cada um ligado ao mapa nos dois sentidos. Passe o cursor sobre uma linha para a iluminar no mapa com um farol dourado; passe o cursor sobre o mapa para encontrar um local nos gráficos; clique para voar até lá ou abrir a vista da cidade. Enquanto um painel está aberto, o mapa é pintado com a sua medida; uma legenda ao lado do painel indica-a e permite desligá-la.')}</p>` +
      tbl([tr('Advisor', 'Conselheiro'), tr('Dashboard', 'Painel'), tr('Covers', 'Abrange'), tr('Map tint', 'Cor do mapa')], A.map(([t, n, c, o]) => [esc(t), `<b>${esc(n)}</b>`, esc(c), esc(o)]));
  },
  sources() {
    const extra = [];
    if (LJ) extra.push({ what: tr('Map layers', 'Camadas do mapa'), src: LJ.source, url: 'https://www.openstreetmap.org/copyright' });
    if (WT) extra.push({ what: tr('Trade routes', 'Rotas comerciais'), src: WT.sources.trade }, { what: tr('Wonders', 'Maravilhas'), src: WT.sources.wonders });
    const all = D.sources.concat(extra.filter(e => !D.sources.some(s => s.what === e.what)));
    return `<h2>${tr('Sources', 'Fontes')}</h2><p>${tr(
      "Every number traces back to public data. Statistics come mostly from INE (Statistics Portugal), whose indicator codes are given so each figure can be looked up; geography from DGT, Copernicus, SRTM, GEBCO, Natural Earth and OpenStreetMap. INE data are reproduced under INE's terms of use; OpenStreetMap data are © OpenStreetMap contributors under the ODbL.",
      'Todos os números vêm de dados públicos. As estatísticas vêm sobretudo do INE (Instituto Nacional de Estatística), cujos códigos de indicador são indicados para que cada valor possa ser consultado; a geografia vem da DGT, Copernicus, SRTM, GEBCO, Natural Earth e OpenStreetMap. Os dados do INE são reproduzidos ao abrigo das condições de utilização do INE; os dados do OpenStreetMap são © contribuidores do OpenStreetMap, sob a licença ODbL.')}</p>` +
      tbl([tr('What', 'O quê'), tr('Source', 'Fonte'), ''], all.map(s => [`<b>${esc(s.what)}</b>`, esc(s.src), s.url ? link(s.url, host(s.url)) : '']));
  },
  controls() {
    const k = (...a) => a.map(x => `<kbd>${esc(x)}</kbd>`).join('');
    const rows = IS_PT ? [
      [`<b>Mover</b>`, ''], [k('Arrastar'), 'Deslocar o mapa'], [k('Roda do rato') + ' ou pinçar', 'Aproximar e afastar'], [k('Dois dedos'), 'Pinçar para fazer zoom, arrastar para deslocar (ecrã tátil)'], ['Minimapa', 'Clicar ou arrastar para mover a vista; rodar a roda do rato sobre ele para fazer zoom'], [k('N'), 'Mostrar ou ocultar o minimapa (ou o botão do mapa no canto superior esquerdo)'],
      [`<b>Explorar</b>`, ''], ['Passar o cursor sobre um hexágono', 'Município, relevo, ocupação do solo e estatísticas'], ['Clicar num hexágono ou estandarte', 'Abrir o município ou a cidade'], [k('/') + ' ' + k('Ctrl K'), 'Pesquisar cidades, municípios, distritos, maravilhas, parques, portos, aeroportos, centrais elétricas, minas e bases militares; ↑ ↓ e Enter para saltar'],
      [k('L') + ' ' + k('Shift L'), 'Lente seguinte / anterior'], ['Todas as lentes', 'O botão no fim da barra de lentes abre todas as lentes, agrupadas'], ['Legenda', 'Passar o cursor ou arrastar sobre a escala para mostrar só esse intervalo'], [k('R'), 'Mostrar ou ocultar os recursos naturais nos hexágonos (ou o botão da pedra preciosa)'], [k('M'), 'Camadas do mapa'],
      [`<b>Painéis</b>`, ''], [k('A'), 'Conselheiros'], [k('?'), 'Este Almanaque'], [k('Esc'), 'Fechar o Almanaque, a pesquisa, os conselheiros e depois o painel lateral']]
      : [
      [`<b>Move</b>`, ''], [k('Drag'), 'Pan the map'], [k('Scroll') + ' or pinch', 'Zoom in and out'], [k('Two fingers'), 'Pinch to zoom, drag to pan (touch)'], ['Minimap', 'Click or drag to move the view; scroll on it to zoom'], [k('N'), 'Show or hide the minimap (or the map button at the top left)'],
      [`<b>Explore</b>`, ''], ['Hover a hexagon', 'Municipality, terrain, land cover and statistics'], ['Click a hexagon or banner', 'Open the municipality or city'], [k('/') + ' ' + k('Ctrl K'), 'Search cities, municipalities, districts, wonders, parks, ports, airports, power plants, mines and military bases; ↑ ↓ and Enter to jump'],
      [k('L') + ' ' + k('Shift L'), 'Next / previous lens'], ['All lenses', 'The button at the end of the lens bar opens every lens, grouped'], ['Legend', 'Hover or drag the scale to show only that range'], [k('R'), 'Show or hide resources on the tiles (or the gem button)'], [k('M'), 'Map layers'],
      [`<b>Panels</b>`, ''], [k('A'), 'Advisors'], [k('?'), 'This Almanac'], [k('Esc'), 'Close the Almanac, search, advisors, then the side panel']];
    return `<h2>${tr('Controls', 'Controlos')}</h2>` + tbl(null, rows) +
      `<p class="mut">${tr('The link in the address bar reopens the current lens, city, advisor or Almanac page.', 'A ligação na barra de endereço reabre a lente, cidade, conselheiro ou página do Almanaque atual.')}</p>`;
  },
};


/* ---------- shell ---------- */
let cur = null;
function render(k) {
  cur = k;
  el.querySelector('nav').innerHTML = `<div class="ttl">${tr('Almanac', 'Almanaque')}</div><div class="sub">${tr('What every number means and where it comes from', 'O que significa cada número e de onde vem')}</div>` + PAGES.map(([id, n, d]) => `<button data-p="${id}" class="${id === k ? 'on' : ''}">${ico(d)}<span>${esc(n)}</span></button>`).join('');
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
