#!/usr/bin/env python3
"""Builds the Comboio Treck homepage in PT, EN, DE and ES.

    python3 Comboiotreck/_src/build.py

Writes index.html (pt), en.html, de.html and es.html, and the privacy policy and
legal notice (privacy[-en|-de|-es].html, imprint[-en|-de|-es].html; text in legal.py)
next to this folder.
Edit the text here, never the generated files. Screenshots: screenshots/web/<lang>/
(782x1700 JPEG, made from the app's DEBUG screenshot mode, see the app repo's
AppStore/tools/README.md).

Jekyll does not publish folders that start with "_", so this script stays
off the live site.
"""
from html import escape
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from footer_columns import FOOTER_COLUMNS  # noqa: E402
from legal import PRIVACY, IMPRINT, UPDATED  # noqa: E402

OUT = Path(__file__).resolve().parent.parent
LANGS = ["pt", "en", "de", "es"]
HOME = {"pt": "index.html", "en": "en.html", "de": "de.html", "es": "es.html"}
# privacy.html is the App Store's privacy link, so it stays (in Portuguese).
PRIV = {"pt": "privacy.html", "en": "privacy-en.html", "de": "privacy-de.html", "es": "privacy-es.html"}
IMPR = {"pt": "imprint.html", "en": "imprint-en.html", "de": "imprint-de.html", "es": "imprint-es.html"}
APP_STORE = "https://apps.apple.com/pt/app/comboio-treck/id6761027481"
CONTACT = "walter.tengler@gmail.com"
SITE = "https://portwally.com/Comboiotreck/"
OG_LOCALE = {"pt": "pt_PT", "en": "en_GB", "de": "de_DE", "es": "es_ES"}

# Spanish headings for the shared footer (the shared list has pt, en and de).
FOOTER_ES = {
    "Mac utilities and creative": "Utilidades y creatividad en Mac", "Retro on the Mac": "Retro en el Mac",
    "Portugal": "Portugal", "Europe and global": "Europa y mundo", "Utilities and planning": "Utilidades y planificación",
    "Games": "Juegos", "Apple IIgs": "Apple IIgs",
}
for col in FOOTER_COLUMNS:
    for heading, _ in col:
        heading.setdefault("es", FOOTER_ES[heading["en"]])

# ---------------------------------------------------------------------------
# Text. Values may contain HTML; they are inserted as written.
# stops: (screenshot, heading, text, [details])
# ---------------------------------------------------------------------------
T = {
"pt": dict(
    title="Comboio Treck - Comboios de Portugal e Espanha num mapa",
    description="Os comboios de Portugal e Espanha num só mapa: horários de mais de 1400 estações, comboios diretos de A para B, modo A Bordo e widget. App gratuita para iPhone e iPad.",
    keywords="comboios, CP, Renfe, horários, atrasos, mapa, estações, Alfa Pendular, Intercidades, AVE, Alvia, Portugal, Espanha, iPhone, app",
    nav_line="A app", nav_live="Tempo real", nav_sources="Fontes", nav_support="Suporte", nav_privacy="Privacidade",
    status="CP e Renfe · Portugal e Espanha",
    h1="Os comboios de Portugal e Espanha, num só mapa.",
    lede="Veja onde andam os comboios, consulte os horários de mais de 1400 estações, encontre comboios diretos de A para B e siga a sua viagem paragem a paragem.",
    meta="Gratuito · iPhone e iPad · português, inglês, espanhol e alemão",
    apple_alt="Descarregar na App Store",
    hero_alt="Mapa do Comboio Treck com os comboios em circulação em Portugal e Espanha",
    line_h="Uma viagem pela app",
    line_intro="Cada ecrã responde a uma pergunta de quem vai apanhar um comboio.",
    stops=[
        ("train", "Onde está o meu comboio?", "Toque num comboio no mapa e veja a rota completa: as estações por onde já passou, onde está agora e a que horas chega a cada paragem.",
         ["Atraso por paragem, quando há dados em tempo real", "A linha da rota desenhada no mapa", "Tipo de comboio e acessibilidade"]),
        ("station", "O que parte daqui?", "O quadro de cada estação, com partidas e chegadas, origem e destino, linha e tipo de comboio. O próximo comboio aparece primeiro, com a contagem decrescente.",
         ["Partidas, Chegadas ou Todos", "Os comboios que já passaram hoje", "Guarde a estação nas favoritas com a estrela"]),
        ("planner", "Como chego lá?", "Escolha duas estações e veja os comboios diretos que estão a circular ou vão partir, com horas, duração e, quando é conhecida, a linha de partida.",
         ["Em Portugal, o resto do dia segundo o horário da CP", "Também pode procurar pelo número do comboio"]),
        ("onboard", "Qual é a próxima paragem?", "Já dentro do comboio, a app pode reconhecê-lo pela sua localização e mostra a próxima paragem e a hora de chegada prevista.",
         ["A viagem no ecrã bloqueado e na Dynamic Island", "A localização em segundo plano só é usada durante a viagem"]),
        ("lines", "Por onde passa a linha?", "Ao aproximar o mapa, aparecem as linhas ferroviárias e as estações. Cada tipo de comboio tem a sua cor, e os filtros escondem o que não lhe interessa.",
         ["Linhas do OpenStreetMap", "Um ponto de interrogação marca as posições estimadas"]),
        ("search", "Onde fica a estação mais próxima?", "Pesquise qualquer estação, com ou sem acentos, veja as que estão perto de si e tenha as favoritas sempre no topo.",
         ["As favoritas também aparecem no widget", "Estações vistas recentemente"]),
        ("sources", "De onde vêm os dados?", "Toque na linha por baixo do número de comboios para ver todas as fontes, com ligações para cada uma.",
         ["A app diz sempre quando mostra horários previstos"]),
    ],
    live_h="O que é tempo real, e o que não é",
    live_intro="O Comboio Treck mostra sempre a melhor informação disponível e diz-lhe qual é.",
    live=[
        ("Espanha", "Posição, atraso e linha dos comboios da Renfe incluídos no seu serviço em tempo real."),
        ("Portugal", "Atrasos e linhas sempre que os dados em tempo real estão disponíveis. Quando não estão, a app mostra o horário oficial da CP, com a indicação <em>horários previstos, sem atrasos em tempo real</em>."),
        ("No mapa", "Quando um comboio não envia a sua posição, a app calcula-a a partir do horário e marca-a com um ponto de interrogação."),
    ],
    live_note="Em dias de greve ou de perturbações, o horário previsto pode mostrar comboios que não circulam. Confirme sempre junto do operador.",
    also_h="E ainda",
    also=[
        ("Widget", "As próximas partidas da sua estação favorita no ecrã principal ou no ecrã bloqueado."),
        ("Live Activity", "A próxima paragem e a contagem decrescente no ecrã bloqueado durante a viagem."),
        ("Sem conta", "Nada de registos. Um pequeno banner publicitário mantém a app gratuita."),
    ],
    src_h="Fontes de dados",
    sources=[
        ("Comboios Live / javou.pt", "Dados em tempo real dos comboios portugueses, quando disponíveis."),
        ("CP - Comboios de Portugal", "Horário oficial, publicado diariamente."),
        ("Renfe", "Horários, posições e atrasos dos comboios espanhóis."),
        ("OpenStreetMap", "As linhas ferroviárias no mapa (© colaboradores do OpenStreetMap, licença ODbL)."),
    ],
    disclaimer_short="O Comboio Treck é independente e não é afiliado, patrocinado nem autorizado pela CP, pela Renfe ou por qualquer outra entidade.",
    req_h="Requisitos", req=["iPhone com iOS 18.6 ou posterior", "iPad com iPadOS 18.6 ou posterior"],
    sup_h="Suporte",
    sup=f'<p>Questões ou sugestões? Escreva para <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Encontrou um comboio errado ou uma estação em falta? Diga qual e a que horas, e eu verifico.</p>",
    f_privacy="Política de Privacidade", f_imprint="Aviso Legal", f_more="Todas as apps", f_all="Todas as apps",
    rights="© 2026 Walter Tengler. Todos os direitos reservados.",
    disclaimer="Dados da CP, da Renfe, do Comboios Live / javou.pt e do OpenStreetMap. As informações podem conter erros e servem apenas de orientação.",
),
"en": dict(
    title="Comboio Treck - Trains of Portugal and Spain on one map",
    description="The trains of Portugal and Spain on one map: timetables for over 1,400 stations, direct trains from A to B, On Board mode and a widget. Free for iPhone and iPad.",
    keywords="trains, Portugal, Spain, CP, Renfe, timetable, delays, map, stations, Alfa Pendular, Intercidades, AVE, Alvia, iPhone, app",
    nav_line="The app", nav_live="Live data", nav_sources="Sources", nav_support="Support", nav_privacy="Privacy",
    status="CP and Renfe · Portugal and Spain",
    h1="The trains of Portugal and Spain, on one map.",
    lede="See where the trains are, check the timetables of more than 1,400 stations, find direct trains from A to B and follow your journey stop by stop.",
    meta="Free · iPhone and iPad · Portuguese, English, Spanish and German",
    apple_alt="Download on the App Store",
    hero_alt="Comboio Treck map with the trains running in Portugal and Spain",
    line_h="A journey through the app",
    line_intro="Each screen answers a question you have when you're about to catch a train.",
    stops=[
        ("train", "Where is my train?", "Tap a train on the map to see its whole route: the stations it has passed, where it is now and when it reaches each stop.",
         ["Delay at each stop, when live data is available", "The route drawn on the map", "Type of train and accessibility"]),
        ("station", "What leaves from here?", "The board of every station, with departures and arrivals, origin and destination, platform and type of train. The next train comes first, with a countdown.",
         ["Departures, Arrivals or All", "The trains that have already passed today", "Save the station as a favourite with the star"]),
        ("planner", "How do I get there?", "Choose two stations to see the direct trains running or about to leave, with times, duration and, when it's known, the departure platform.",
         ["In Portugal, the rest of the day from CP's timetable", "You can also search by train number"]),
        ("onboard", "What's the next stop?", "Once you're on board, the app can recognise your train from your location and shows the next stop and expected arrival time.",
         ["The journey on the Lock Screen and in the Dynamic Island", "Background location is only used during the journey"]),
        ("lines", "Where does the line go?", "Zoom in and the railway lines and stations appear. Every type of train has its own colour, and filters hide what you don't need.",
         ["Lines from OpenStreetMap", "A question mark marks estimated positions"]),
        ("search", "Where's the nearest station?", "Search any station, with or without accents, see the ones near you and keep your favourites at the top.",
         ["Favourites also appear in the widget", "Recently viewed stations"]),
        ("sources", "Where does the data come from?", "Tap the line under the train count to see every source, with a link to each one.",
         ["The app always tells you when it shows scheduled times"]),
    ],
    live_h="What's live, and what isn't",
    live_intro="Comboio Treck always shows the best information available and tells you which it is.",
    live=[
        ("Spain", "Position, delay and platform for the Renfe trains included in its live service."),
        ("Portugal", "Delays and platforms whenever live data is available. When it isn't, the app shows CP's official timetable, labelled <em>scheduled times, no live delays</em>."),
        ("On the map", "When a train doesn't send its position, the app works it out from the timetable and marks it with a question mark."),
    ],
    live_note="On strike days or during disruption, the timetable can show trains that aren't running. Always check with the operator.",
    also_h="Also",
    also=[
        ("Widget", "The next departures from your favourite station on your Home Screen or Lock Screen."),
        ("Live Activity", "The next stop and a countdown on the Lock Screen while you travel."),
        ("No account", "No sign-up. A small ad banner keeps the app free."),
    ],
    src_h="Data sources",
    sources=[
        ("Comboios Live / javou.pt", "Live data for Portuguese trains, when available."),
        ("CP - Comboios de Portugal", "Official timetable, published daily."),
        ("Renfe", "Timetables, positions and delays of Spanish trains."),
        ("OpenStreetMap", "The railway lines on the map (© OpenStreetMap contributors, ODbL licence)."),
    ],
    disclaimer_short="Comboio Treck is independent and is not affiliated with, sponsored by or authorised by CP, Renfe or any other organisation.",
    req_h="Requirements", req=["iPhone with iOS 18.6 or later", "iPad with iPadOS 18.6 or later"],
    sup_h="Support",
    sup=f'<p>Questions or ideas? Write to <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Found a wrong train or a missing station? Tell me which one and when, and I'll look into it.</p>",
    f_privacy="Privacy Policy", f_imprint="Legal Notice", f_more="All apps", f_all="All apps",
    rights="© 2026 Walter Tengler. All rights reserved.",
    disclaimer="Data from CP, Renfe, Comboios Live / javou.pt and OpenStreetMap. Information may contain errors and is for guidance only.",
),
"de": dict(
    title="Comboio Treck - Die Züge Portugals und Spaniens auf einer Karte",
    description="Die Züge Portugals und Spaniens auf einer Karte: Fahrpläne von über 1400 Bahnhöfen, Direktzüge von A nach B, Bordmodus und Widget. Kostenlos für iPhone und iPad.",
    keywords="Züge, Bahn, Portugal, Spanien, CP, Renfe, Fahrplan, Verspätung, Karte, Bahnhöfe, Alfa Pendular, AVE, iPhone, App",
    nav_line="Die App", nav_live="Echtzeit", nav_sources="Quellen", nav_support="Support", nav_privacy="Datenschutz",
    status="CP und Renfe · Portugal und Spanien",
    h1="Die Züge Portugals und Spaniens, auf einer Karte.",
    lede="Sehen Sie, wo die Züge sind, rufen Sie die Fahrpläne von mehr als 1400 Bahnhöfen ab, finden Sie Direktzüge von A nach B und verfolgen Sie Ihre Fahrt Halt für Halt.",
    meta="Kostenlos · iPhone und iPad · Portugiesisch, Englisch, Spanisch und Deutsch",
    apple_alt="Im App Store laden",
    hero_alt="Karte von Comboio Treck mit den fahrenden Zügen in Portugal und Spanien",
    line_h="Eine Fahrt durch die App",
    line_intro="Jeder Bildschirm beantwortet eine Frage, die man vor der Zugfahrt hat.",
    stops=[
        ("train", "Wo ist mein Zug?", "Tippen Sie auf einen Zug auf der Karte und sehen Sie die ganze Strecke: welche Bahnhöfe er passiert hat, wo er jetzt ist und wann er jeden Halt erreicht.",
         ["Verspätung an jedem Halt, wenn Echtzeitdaten vorliegen", "Die Strecke auf der Karte", "Zugtyp und Barrierefreiheit"]),
        ("station", "Was fährt hier ab?", "Die Tafel jedes Bahnhofs, mit Abfahrten und Ankünften, Start und Ziel, Gleis und Zugtyp. Der nächste Zug steht oben, mit Countdown.",
         ["Abfahrten, Ankünfte oder Alle", "Die Züge, die heute schon durchgefahren sind", "Mit dem Stern als Favorit speichern"]),
        ("planner", "Wie komme ich hin?", "Wählen Sie zwei Bahnhöfe und sehen Sie die Direktzüge, die fahren oder gleich abfahren, mit Zeiten, Dauer und, sofern bekannt, dem Abfahrtsgleis.",
         ["In Portugal der Rest des Tages nach dem Fahrplan der CP", "Auch die Suche nach der Zugnummer ist möglich"]),
        ("onboard", "Was ist der nächste Halt?", "Sind Sie im Zug, kann die App ihn anhand Ihres Standorts erkennen und zeigt den nächsten Halt und die voraussichtliche Ankunftszeit.",
         ["Die Fahrt auf dem Sperrbildschirm und in der Dynamic Island", "Standort im Hintergrund nur während der Fahrt"]),
        ("lines", "Wo verläuft die Strecke?", "Beim Heranzoomen erscheinen die Bahnstrecken und Bahnhöfe. Jeder Zugtyp hat seine eigene Farbe, Filter blenden aus, was Sie nicht brauchen.",
         ["Strecken aus OpenStreetMap", "Ein Fragezeichen kennzeichnet geschätzte Positionen"]),
        ("search", "Wo ist der nächste Bahnhof?", "Suchen Sie jeden Bahnhof, mit oder ohne Akzente, sehen Sie die Bahnhöfe in Ihrer Nähe und behalten Sie Ihre Favoriten oben.",
         ["Favoriten erscheinen auch im Widget", "Zuletzt angesehene Bahnhöfe"]),
        ("sources", "Woher kommen die Daten?", "Tippen Sie auf die Zeile unter der Zuganzahl, um alle Quellen mit Links zu sehen.",
         ["Die App sagt immer, wenn sie Fahrplanzeiten zeigt"]),
    ],
    live_h="Was Echtzeit ist, und was nicht",
    live_intro="Comboio Treck zeigt immer die besten verfügbaren Daten und sagt, welche es sind.",
    live=[
        ("Spanien", "Position, Verspätung und Gleis der Renfe-Züge, die im Echtzeitdienst von Renfe enthalten sind."),
        ("Portugal", "Verspätungen und Gleise, sobald Echtzeitdaten verfügbar sind. Wenn nicht, zeigt die App den offiziellen Fahrplan der CP mit dem Hinweis <em>Fahrplanzeiten, keine Echtzeit-Verspätungen</em>."),
        ("Auf der Karte", "Sendet ein Zug keine Position, berechnet die App sie aus dem Fahrplan und markiert sie mit einem Fragezeichen."),
    ],
    live_note="An Streiktagen oder bei Störungen kann der Fahrplan Züge zeigen, die nicht fahren. Prüfen Sie es immer beim Betreiber.",
    also_h="Außerdem",
    also=[
        ("Widget", "Die nächsten Abfahrten Ihres Lieblingsbahnhofs auf dem Home-Bildschirm oder dem Sperrbildschirm."),
        ("Live-Aktivität", "Der nächste Halt und ein Countdown auf dem Sperrbildschirm während der Fahrt."),
        ("Kein Konto", "Keine Anmeldung. Ein kleines Werbebanner hält die App kostenlos."),
    ],
    src_h="Datenquellen",
    sources=[
        ("Comboios Live / javou.pt", "Echtzeitdaten der portugiesischen Züge, sofern verfügbar."),
        ("CP - Comboios de Portugal", "Offizieller Fahrplan, täglich veröffentlicht."),
        ("Renfe", "Fahrpläne, Positionen und Verspätungen der spanischen Züge."),
        ("OpenStreetMap", "Die Bahnstrecken auf der Karte (© OpenStreetMap-Mitwirkende, ODbL-Lizenz)."),
    ],
    disclaimer_short="Comboio Treck ist unabhängig und weder mit der CP, der Renfe noch einer anderen Organisation verbunden, noch von ihnen gesponsert oder autorisiert.",
    req_h="Voraussetzungen", req=["iPhone mit iOS 18.6 oder neuer", "iPad mit iPadOS 18.6 oder neuer"],
    sup_h="Support",
    sup=f'<p>Fragen oder Ideen? Schreiben Sie an <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Einen falschen Zug oder einen fehlenden Bahnhof gefunden? Sagen Sie mir, welchen und wann, dann sehe ich nach.</p>",
    f_privacy="Datenschutzerklärung", f_imprint="Impressum", f_more="Alle Apps", f_all="Alle Apps",
    rights="© 2026 Walter Tengler. Alle Rechte vorbehalten.",
    disclaimer="Daten von CP, Renfe, Comboios Live / javou.pt und OpenStreetMap. Die Angaben können Fehler enthalten und dienen nur zur Orientierung.",
),
"es": dict(
    title="Comboio Treck - Los trenes de España y Portugal en un mapa",
    description="Los trenes de España y Portugal en un solo mapa: horarios de más de 1400 estaciones, trenes directos de A a B, modo A bordo y widget. Gratis para iPhone y iPad.",
    keywords="trenes, Renfe, CP, horarios, retrasos, mapa, estaciones, AVE, Alvia, Avlo, Alfa Pendular, España, Portugal, iPhone, app",
    nav_line="La app", nav_live="Tiempo real", nav_sources="Fuentes", nav_support="Soporte", nav_privacy="Privacidad",
    status="Renfe y CP · España y Portugal",
    h1="Los trenes de España y Portugal, en un solo mapa.",
    lede="Mira dónde están los trenes, consulta los horarios de más de 1400 estaciones, encuentra trenes directos de A a B y sigue tu viaje parada a parada.",
    meta="Gratis · iPhone y iPad · portugués, inglés, español y alemán",
    apple_alt="Descargar en el App Store",
    hero_alt="Mapa de Comboio Treck con los trenes en circulación en España y Portugal",
    line_h="Un viaje por la app",
    line_intro="Cada pantalla responde a una pregunta de quien va a coger un tren.",
    stops=[
        ("train", "¿Dónde está mi tren?", "Toca un tren en el mapa y mira la ruta completa: las estaciones por las que ya ha pasado, dónde está ahora y a qué hora llega a cada parada.",
         ["Retraso en cada parada, cuando hay datos en tiempo real", "La ruta dibujada en el mapa", "Tipo de tren y accesibilidad"]),
        ("station", "¿Qué sale de aquí?", "El panel de cada estación, con salidas y llegadas, origen y destino, vía y tipo de tren. El próximo tren aparece primero, con cuenta atrás.",
         ["Salidas, Llegadas o Todos", "Los trenes que ya han pasado hoy", "Guarda la estación en favoritas con la estrella"]),
        ("planner", "¿Cómo llego?", "Elige dos estaciones y mira los trenes directos que circulan o están a punto de salir, con horas, duración y, cuando se conoce, la vía de salida.",
         ["En Portugal, el resto del día según el horario de CP", "También puedes buscar por número de tren"]),
        ("onboard", "¿Cuál es la próxima parada?", "Ya en el tren, la app puede reconocerlo por tu ubicación y muestra la próxima parada y la hora de llegada prevista.",
         ["El viaje en la pantalla bloqueada y en la Dynamic Island", "La ubicación en segundo plano solo se usa durante el viaje"]),
        ("lines", "¿Por dónde pasa la línea?", "Al acercar el mapa aparecen las líneas ferroviarias y las estaciones. Cada tipo de tren tiene su color, y los filtros ocultan lo que no te interesa.",
         ["Líneas de OpenStreetMap", "Un signo de interrogación marca las posiciones estimadas"]),
        ("search", "¿Dónde está la estación más cercana?", "Busca cualquier estación, con o sin tildes, mira las que tienes cerca y ten tus favoritas siempre arriba.",
         ["Las favoritas también aparecen en el widget", "Estaciones vistas recientemente"]),
        ("sources", "¿De dónde vienen los datos?", "Toca la línea bajo el número de trenes para ver todas las fuentes, con un enlace a cada una.",
         ["La app siempre avisa cuando muestra horarios previstos"]),
    ],
    live_h="Qué es tiempo real, y qué no",
    live_intro="Comboio Treck muestra siempre la mejor información disponible y te dice cuál es.",
    live=[
        ("España", "Posición, retraso y vía de los trenes de Renfe incluidos en su servicio en tiempo real."),
        ("Portugal", "Retrasos y vías siempre que los datos en tiempo real estén disponibles. Cuando no lo están, la app muestra el horario oficial de CP, con el aviso <em>horarios previstos, sin retrasos en tiempo real</em>."),
        ("En el mapa", "Cuando un tren no envía su posición, la app la calcula a partir del horario y la marca con un signo de interrogación."),
    ],
    live_note="En días de huelga o de incidencias, el horario previsto puede mostrar trenes que no circulan. Confírmalo siempre con el operador.",
    also_h="Y además",
    also=[
        ("Widget", "Las próximas salidas de tu estación favorita en la pantalla de inicio o en la pantalla bloqueada."),
        ("Live Activity", "La próxima parada y una cuenta atrás en la pantalla bloqueada durante el viaje."),
        ("Sin cuenta", "Sin registros. Un pequeño banner publicitario mantiene la app gratuita."),
    ],
    src_h="Fuentes de datos",
    sources=[
        ("Renfe", "Horarios, posiciones y retrasos de los trenes españoles."),
        ("Comboios Live / javou.pt", "Datos en tiempo real de los trenes portugueses, cuando están disponibles."),
        ("CP - Comboios de Portugal", "Horario oficial, publicado a diario."),
        ("OpenStreetMap", "Las líneas ferroviarias del mapa (© colaboradores de OpenStreetMap, licencia ODbL)."),
    ],
    disclaimer_short="Comboio Treck es independiente y no está afiliada, patrocinada ni autorizada por Renfe, CP ni ninguna otra entidad.",
    req_h="Requisitos", req=["iPhone con iOS 18.6 o posterior", "iPad con iPadOS 18.6 o posterior"],
    sup_h="Soporte",
    sup=f'<p>¿Preguntas o ideas? Escribe a <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>¿Has visto un tren erróneo o falta una estación? Dime cuál y a qué hora, y lo reviso.</p>",
    f_privacy="Política de Privacidad", f_imprint="Aviso Legal", f_more="Todas las apps", f_all="Todas las apps",
    rights="© 2026 Walter Tengler. Todos los derechos reservados.",
    disclaimer="Datos de Renfe, CP, Comboios Live / javou.pt y OpenStreetMap. La información puede contener errores y es solo orientativa.",
),
}

# ---------------------------------------------------------------------------
# Templates
# ---------------------------------------------------------------------------
LOGO = ('<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#0f2e22"/>'
        '<path d="M10 7h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z" fill="#f4f1e8"/>'
        '<path d="M9.5 11h13v4h-13z" fill="#0f2e22"/><circle cx="11.5" cy="18.5" r="1.4" fill="#e8a317"/><circle cx="20.5" cy="18.5" r="1.4" fill="#e8a317"/>'
        '<path d="M11 22l-2.5 4M21 22l2.5 4" stroke="#f4f1e8" stroke-width="1.6" stroke-linecap="round"/></svg>')
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700&family=Source+Sans+3:wght@400;600&display=swap">')


def head(lang, title=None, description=None, pages=HOME, noindex=False):
    t = T[lang]
    title = title or t["title"]
    description = description or t["description"]
    alt = "\n".join(f'    <link rel="alternate" hreflang="{l}" href="{pages[l]}">' for l in LANGS)
    page = pages[lang]
    robots = '\n    <meta name="robots" content="noindex">' if noindex else ""
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<link rel="canonical" href="{SITE}{'' if page == 'index.html' else page}">
    <title>{escape(title)}</title>
    <meta name="keywords" content="{escape(t['keywords'])}">
    <meta name="description" content="{escape(description)}">
    <meta name="author" content="Walter Tengler">{robots}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Comboio Treck">
    <meta property="og:title" content="{escape(title)}">
    <meta property="og:description" content="{escape(description)}">
    <meta property="og:url" content="{SITE}{page}">
    <meta property="og:locale" content="{OG_LOCALE[lang]}">
    <meta property="og:image" content="{SITE}banner.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#0f2e22">
    {FONTS}
    <link rel="stylesheet" href="site.css">
    <link rel="icon" type="image/png" href="screenshots/web/icon.png">
{alt}
    <script data-goatcounter="https://portwally.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>"""


def header(lang, pages=HOME):
    t = T[lang]
    langs = " · ".join(f"<strong>{l.upper()}</strong>" if l == lang else f'<a href="{pages[l]}" hreflang="{l}">{l.upper()}</a>'
                       for l in LANGS)
    h = HOME[lang]
    return f"""
    <header class="wrap top">
        <a class="brand" href="{h}">{LOGO}Comboio Treck</a>
        <nav>
            <a href="{h}#line">{t['nav_line']}</a>
            <a href="{h}#live">{t['nav_live']}</a>
            <a href="{h}#sources">{t['nav_sources']}</a>
            <a href="{h}#support">{t['nav_support']}</a>
            <a href="{PRIV[lang]}">{t['nav_privacy']}</a>
            <span class="lang">{langs}</span>
        </nav>
    </header>"""


def footer(lang):
    t = T[lang]
    cols = []
    for col in FOOTER_COLUMNS:
        groups = "\n".join(
            f'                    <h4>{escape(hd[lang])}</h4>\n                    <p>' + "".join(f'<a href="{u}">{escape(n)}</a>' for u, n in links) + "</p>"
            for hd, links in col)
        cols.append(f"                <div>\n{groups}\n                </div>")
    return f"""
    <footer>
        <div class="wrap">
            <nav class="fcols" aria-label="{t['f_more']}">
{chr(10).join(cols)}
            </nav>
            <div class="fbottom">
                <div><a href="{HOME[lang]}#support">{t['nav_support']}</a><a href="{PRIV[lang]}">{t['f_privacy']}</a><a href="{IMPR[lang]}">{t['f_imprint']}</a><a href="../">{t['f_all']}</a></div>
                <div>{t['rights']}</div>
            </div>
            <p class="disclaimer">{t['disclaimer']}</p>
        </div>
    </footer>
</body>
</html>
"""


def badge(lang):
    return (f'<a class="badge" href="{APP_STORE}" ping="/ping"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" '
            f'alt="{T[lang]["apple_alt"]}" width="150" height="50"></a>')


def phone(lang, name, alt, lazy=True):
    loading = ' loading="lazy"' if lazy else ""
    return f'<div class="phone"><img src="screenshots/web/{lang}/{name}.jpg" alt="{escape(alt)}" width="782" height="1700"{loading}></div>'


def home(lang):
    t = T[lang]
    stops = []
    for i, (img, h, p, details) in enumerate(t["stops"], 1):
        li = "".join(f"<li>{d}</li>" for d in details)
        stops.append(f"""            <article class="stop">
                <div class="mark" aria-hidden="true"><span>{i:02d}</span></div>
                <div class="text">
                    <h3>{h}</h3>
                    <p>{p}</p>
                    <ul>{li}</ul>
                </div>
                {phone(lang, img, h)}
            </article>""")
    live = "\n".join(f"                <div><dt>{h}</dt><dd>{p}</dd></div>" for h, p in t["live"])
    also = "\n".join(f"                <div><dt>{h}</dt><dd>{p}</dd></div>" for h, p in t["also"])
    sources = "\n".join(f"                <div><dt>{h}</dt><dd>{p}</dd></div>" for h, p in t["sources"])
    req = "".join(f"<li>{r}</li>" for r in t["req"])
    return head(lang) + header(lang) + f"""

    <main>
        <section class="wrap hero">
            <div>
                <p class="status">{t['status']}</p>
                <h1>{t['h1']}</h1>
                <p class="lede">{t['lede']}</p>
                {badge(lang)}
                <p class="meta">{t['meta']}</p>
            </div>
            {phone(lang, "map", t["hero_alt"], lazy=False)}
        </section>

        <section class="sec" id="line">
            <div class="wrap">
                <h2>{t['line_h']}</h2>
                <p class="intro">{t['line_intro']}</p>
                <div class="route">
{chr(10).join(stops)}
                </div>
            </div>
        </section>

        <section class="sec band" id="live">
            <div class="wrap split">
                <div>
                    <h2>{t['live_h']}</h2>
                    <p class="intro">{t['live_intro']}</p>
                </div>
                <div>
                    <dl class="facts">
{live}
                    </dl>
                    <p class="note">{t['live_note']}</p>
                </div>
            </div>
        </section>

        <section class="sec" id="also">
            <div class="wrap split">
                <div><h2>{t['also_h']}</h2></div>
                <dl class="facts">
{also}
                </dl>
            </div>
        </section>

        <section class="sec ruled" id="sources">
            <div class="wrap split">
                <div>
                    <h2>{t['src_h']}</h2>
                    <p class="intro">{t['disclaimer_short']}</p>
                </div>
                <dl class="facts">
{sources}
                </dl>
            </div>
        </section>

        <section class="sec ruled" id="support">
            <div class="wrap split">
                <div><h2>{t['req_h']}</h2><ul class="plain">{req}</ul>{badge(lang)}</div>
                <div><h2>{t['sup_h']}</h2>{t['sup']}</div>
            </div>
        </section>
    </main>
""" + footer(lang)


def legal(lang, doc, pages, updated=True):
    d = doc[lang]
    parts = []
    for h, blocks in d["sections"]:
        body = "".join(f"<ul>{''.join(f'<li>{i}</li>' for i in b[1])}</ul>" if isinstance(b, tuple) else f"<p>{b}</p>" for b in blocks)
        parts.append(f"            <section>\n                <h2>{h}</h2>\n                {body}\n            </section>")
    date = f'<p class="updated">{d["updated"]}: {UPDATED[lang]}</p>' if updated else ""
    intro = f'<p class="lede">{d["intro"]}</p>' if d.get("intro") else ""
    return head(lang, d["title"], d.get("intro", d["title"])[:300], pages, noindex=True) + header(lang, pages) + f"""

    <main class="wrap legal">
        <h1>{d['h1']}</h1>
        {date}
        {intro}
{chr(10).join(parts)}
    </main>
""" + footer(lang)


if __name__ == "__main__":
    for lang in LANGS:
        (OUT / HOME[lang]).write_text(home(lang), encoding="utf-8")
        (OUT / PRIV[lang]).write_text(legal(lang, PRIVACY, PRIV), encoding="utf-8")
        (OUT / IMPR[lang]).write_text(legal(lang, IMPRINT, IMPR, updated=False), encoding="utf-8")
        print("wrote", HOME[lang], PRIV[lang], IMPR[lang])
