"""Text for the Fire homepage (build.py). One dict per language."""

CONTACT = "walter.tengler@gmail.com"  # rewritten to info@portwally.com on the server

# Footer: every app on the site, in the same columns as the other app pages.
# Fire's footer is checked hard by .github/check-footers.sh: the set of
# href="../X/" on Fire/index.html must equal the root index.html minus Fire.
# Paths are relative to the portwally.com root; build.py adds ../ or ../../.
FOOTER_COLUMNS = [
    [
        ({'en': 'Mac utilities and creative', 'de': 'Mac-Tools und Kreatives', 'es': 'Utilidades y creatividad en el Mac', 'fr': 'Utilitaires et création sur Mac', 'it': 'Utility e creatività su Mac', 'pt': 'Utilitários e criatividade no Mac', 'el': 'Εργαλεία και δημιουργία στο Mac'}, [
            ('CyanHero/', 'CyanHero'), ('cianodose/', 'CianoDose'), ('Aichive/', 'Aichive'), ('coresdoamor/', 'Cores do Amor'),
            ('FCPXClean/', 'Render Sweep'), ('EasyDup/', 'EasyDup'), ('ExifEasy/', 'ExifEasy'), ('File Vortex/', 'File Vortex'),
            ('SlimPix/', 'SlimPix'), ('Scanora/', 'Scanora'), ('Adsensemonitor/', 'AdSense Monitor'), ('Wallys Manager/', "Wally's Manager"),
            ('Screen2Store/', 'Screen2Store'),
        ]),
        ({'en': 'Retro on the Mac', 'de': 'Retro auf dem Mac', 'es': 'Retro en el Mac', 'fr': 'Rétro sur Mac', 'it': 'Retro su Mac', 'pt': 'Retro no Mac', 'el': 'Ρετρό στο Mac'}, [
            ('RetroTV/', 'Retro TV'), ('RetroTube/', 'Retro Tube'), ('RetroGraphicsConverter/', 'Retro Graphics'), ('Bitpast/', 'BitPast'),
            ('GSRemap/', 'GS Remap'), ('AppleIIASCIIArt/', '1977 ASCII Art'), ('RetroBrowse/', 'Retro Browse'), ('EmuBuddy/', 'EmuBuddy'),
            ('Demos/', 'IIgs Demos'),
        ]),
    ],
    [
        ({'en': 'Portugal', 'de': 'Portugal', 'es': 'Portugal', 'fr': 'Portugal', 'it': 'Portogallo', 'pt': 'Portugal', 'el': 'Πορτογαλία'}, [
            ('Alerta/', 'Alerta'), ('Bomba/', 'Bomba'), ('Comboiotreck/', 'Comboiotreck'), ('climaviva/', 'Clima Viva'),
            ('Fluvio/', 'Fluvio'), ('Fugiu/', 'Fugiu!'), ('Pibup/', 'PIBUP'), ('CertificadoEnergetico/', 'Certificado Energético'),
            ('SOSIberico/', 'SOS Ibérica'), ('Cuida24/', 'Cuida24'),
        ]),
        ({'en': 'Europe and global', 'de': 'Europa und weltweit', 'es': 'Europa y el mundo', 'fr': 'Europe et monde', 'it': 'Europa e mondo', 'pt': 'Europa e mundo', 'el': 'Ευρώπη και κόσμος'}, [
            ('EUEnergyMonitor/', 'EU Energy Monitor'), ('Terramoto/', 'Terramoto'), ('Bomba/abastece.html', 'Abastece'), ('MissileTag/', 'Missile Tag'),
        ]),
    ],
    [
        ({'en': 'Utilities and planning', 'de': 'Werkzeuge und Planung', 'es': 'Utilidades y planificación', 'fr': 'Outils et planification', 'it': 'Strumenti e pianificazione', 'pt': 'Utilidades e planeamento', 'el': 'Εργαλεία και προγραμματισμός'}, [
            ('Sobrium/', 'Sobrium'), ('emergengy-reminder/', 'Emergency Reminder'),
        ]),
        ({'en': 'Games', 'de': 'Spiele', 'es': 'Juegos', 'fr': 'Jeux', 'it': 'Giochi', 'pt': 'Jogos', 'el': 'Παιχνίδια'}, [
            ('Flipside/', 'Flipside'), ('MilkyWaySim/', 'Milky Way Sim'),
        ]),
    ],
    [
        ({'en': 'Apple IIgs', 'de': 'Apple IIgs', 'es': 'Apple IIgs', 'fr': 'Apple IIgs', 'it': 'Apple IIgs', 'pt': 'Apple IIgs', 'el': 'Apple IIgs'}, [
            ('TheCans/', 'The Cans'), ('64can/', 'C64Can'), ('petcan/', 'PETCan'), ('vic20can/', 'VIC20Can'),
            ('zx81can/', 'ZX81Can'), ('128Can/', 'C128Can'), ('5200can/', '5200Can'), ('2600Can/', '2600Can'),
            ('GSLauncher/', 'GSLauncher'), ('GSCommander/', 'GS Commander'), ('MegaconvertGS/', 'MegaconvertGS'), ('Conquer-GS/', 'Conquer GS'),
            ('Conquer3/', 'Conquer 3: Sandstorm'), ('Conquer4/', 'Conquer 4: Mirage'), ('warcon/', 'WARCON'), ('iron-front/', 'Iron Front'),
            ('orbweaver/', 'Orbweaver'), ('GTApple/', 'Grand Theft Apple'), ('Terra%20Incognita/', 'Terra Incognita'), ('Gaivota/', 'GAIVOTA'),
            ('Theos/', 'Theos'), ('TenthSun/', 'Tenth Sun'), ('Hyperhaul/', 'Hyperhaul'), ('TileTown/', 'TileTown'),
            ('TileTown%202/', 'TileTown 2'),
        ]),
    ],
]

T = {}

# Each language: hero, three steps, 8 screens (scene, title, text), the
# Settings sections (anchor, crop name, title, lead, [(option, range, text)]),
# data sources, requirements, support and footer strings. Option names are
# the app's own labels in that language (Localizable.xcstrings).
REQ = {
    "en": ["iOS 18.6 or later", "iPadOS 18.6 or later", "macOS 15.6 or later", "Android 8.0 or later"],
}

T["en"] = dict(
    title="Fire — Wildfires across Europe, live from satellites",
    keywords="wildfire map, forest fire, fire alerts, NASA FIRMS, VIIRS, Copernicus EFFIS, fire weather index, Portugal, ANEPC, Europe, smoke, iPhone app, Android app",
    description="Follow wildfires across Europe in real time with NASA satellite data, Copernicus EFFIS and Portugal's civil protection. Get an alert when a fire is detected near you.",
    nav_screens="Screens", nav_settings="Settings", nav_privacy="Privacy", nav_support="Support",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Wildfires across Europe, on your phone.",
    lede="Fire shows every fire NASA's satellites detect, the official fires of Portugal's civil protection and the fire danger for every region. When a fire breaks out near you, or near a place you care about, you get an alert.",
    meta="Free · iPhone, iPad, Mac and Android · 20 languages",
    play_alt="Get it on Google Play", apple_alt="Download on the App Store",
    hero_alt="Fire map of Europe with active fires and fire danger",
    step="Step",
    steps=[
        ("Set your area", "A radius of 5 to 300 km around where you are, plus places you choose, like a holiday home."),
        ("Satellites keep watch", "NASA's VIIRS satellites scan Europe several times a day. In Portugal, the official civil protection feed is used."),
        ("Get the alert", "A notification with the country, the source and how far away the fire is, even when the app is closed."),
    ],
    app_h="The app's screens",
    app_intro="From a single hotspot to the whole continent: what the satellites see, how dangerous the weather is, and where a fire may go next.",
    screens=[
        ("fire", "Every detection, in detail", "Where it is, which satellite and instrument saw it, when, and how intense it burns. Fires in Portugal also show firefighters, vehicles and aircraft."),
        ("spread", "Where a fire may go", "A spread forecast for 1, 3 and 6 hours from the live wind, with wind arrows across the visible map."),
        ("fwi", "Fire danger for every region", "The Copernicus EFFIS Fire Weather Index on the map, on the official six-class scale from low to very extreme."),
        ("satellite", "Real satellite imagery", "Switch between map, satellite and NASA's cloud view to see smoke plumes, burn scars and the weather."),
        ("report", "Report a fire you see", "Pick the type, add a photo and a few words. Others can confirm your report or flag it as false."),
        ("stats", "Statistics by country", "Active fires, intensity and fire power for all of Europe or a single country, with Portugal in detail."),
        ("settings", "Alerts when fire is near you", "Switch on fire alerts, set your radius and add the places you want to keep an eye on."),
        ("europe", "All of Europe on one map", "Every hotspot the satellites see, grouped as you zoom out. Tap any button on the right to see what it does."),
    ],
    set_h="Settings, one by one",
    set_intro="Fire only alerts you about the area you choose. Here is every option on the Settings screen and what it does.",
    set_nav="Settings sections",
    set_alt="Fire settings",
    sets=[
        ("account", "account", "Account and Safety Circle", "You don't need an account to see fires or to get alerts.", [
            ("Sign in", "", "With Apple or Google. You need it to report fires, and accurate reports build up your reputation."),
            ("Safety Circle", "", "Share your location with family and friends, see them on the map and know when one of them is near a fire."),
        ]),
        ("notifications", "notifications", "Notifications", "Server-driven alerts for fires near you. Your monitoring point and chosen radius are sent to our server, so you get a push notification even when the app is closed.", [
            ("Fire Alerts", "", "The main switch for alerts. In Portugal they come from the official ANEPC feed; elsewhere from NASA satellite detections, which must show up twice before an alert is sent."),
            ("Permission", "", "Shows whether your phone allows Fire to send notifications, with a shortcut to switch it on."),
        ]),
        ("places", "places", "My Places and map legend", "Keep watching your home even while you're on holiday.", [
            ("My Places", "", "Add places other than where you are, like your parents' home or a holiday house, each with its own radius. You get alerts for them wherever you are."),
            ("Map legend", "", "What every colour and symbol on the map means."),
        ]),
        ("radius", "radius", "Alert Preferences", "Notifications are triggered for fires inside this radius around your monitoring point.", [
            ("Alert Radius", "5 to 300 km", "The circle around your monitoring point, in steps of 5 km."),
            ("Auto-update my location", "", "The monitoring point follows you when you move more than 2 km."),
            ("Alert Sound", "", "Choose the sound of Fire's notifications."),
        ]),
        ("controls", "controls", "Map controls", "A quick reference for the buttons along the right edge of the map.", [
            ("My location", "", "Centres the map on where you are."),
            ("Alert radius", "", "Shows or hides the circle of your alert area."),
            ("Fire spread forecast", "", "Projects how each fire may spread over the next hours, from wind and weather."),
            ("Wind layer", "", "Live wind direction and speed across the map."),
            ("IPMA fire risk", "Portugal", "Today's official fire-risk map from IPMA."),
            ("Burnt area", "", "Terrain that has already burnt in recent fires."),
            ("Refresh", "", "Fetches all fire data again straight away."),
            ("Report fire", "", "Send a report about a fire you can see."),
        ]),
        ("spread", "spread", "Fire Spread Forecast", "How the forecast on the map is calculated.", [
            ("Elliptical spread model", "", "Based on published wildfire research (Alexander 1985, Anderson 1983). The fire spreads fastest downwind (head fire), more slowly sideways and slowest against the wind."),
            ("Ellipse shape", "", "The stronger the wind, the longer the ellipse: nearly round in calm air, a long teardrop in strong wind."),
            ("Weather data", "", "Wind, humidity and soil moisture come live from Open-Meteo. It is an estimate: terrain and fuel matter too."),
        ]),
        ("about", "about", "About", "Where the data comes from.", [
            ("Version", "", "The version of the app installed."),
            ("Data sources", "", "Links to NASA FIRMS, Copernicus EFFIS, ANEPC and Open-Meteo."),
        ]),
    ],
    src_h="Where the data comes from",
    src_intro="Public scientific and official sources, read automatically.",
    sources=[
        ("NASA FIRMS", "Active fires from the VIIRS sensors on the NOAA-20 and NOAA-21 satellites, usually within about 3 hours of a pass."),
        ("Copernicus EFFIS", "The European Forest Fire Information System: the Fire Weather Index and burnt areas."),
        ("ANEPC", "Portugal's National Authority for Emergency and Civil Protection: official fires with firefighters, vehicles and aircraft."),
        ("IPMA", "Portuguese Institute for Sea and Atmosphere: the daily fire-risk map for Portugal."),
        ("Open-Meteo", "Live wind, humidity and soil moisture for the spread forecast and the wind layer."),
        ("Community", "Fire reports from users, which others can confirm or flag as false."),
    ],
    notice="Fire is for information only and does not replace official channels. In an emergency, call <strong>112</strong>.",
    req_h="Requirements",
    sup_h="Support",
    sup='<p>Questions or feedback? Email <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>No account is needed to see fires or get alerts. Your location only leaves your device when alerts are on.</p>",
    f_privacy="Privacy Policy", f_imprint="Imprint", f_all="All apps",
    rights="© 2026 Walter Tengler. All rights reserved.",
    disclaimer="Data provided by NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA and Open-Meteo. This app is for information only and should not be used as the only source for emergency decisions.",
)

REQ["de"] = ["iOS 18.6 oder neuer", "iPadOS 18.6 oder neuer", "macOS 15.6 oder neuer", "Android 8.0 oder neuer"]
T["de"] = dict(
    title="Fire — Waldbrände in ganz Europa, live per Satellit",
    keywords="Waldbrand Karte, Waldbrände, Brandwarnung, NASA FIRMS, VIIRS, Copernicus EFFIS, Waldbrandgefahr, Portugal, ANEPC, Europa, Rauch, iPhone App, Android App",
    description="Verfolgen Sie Waldbrände in ganz Europa in Echtzeit mit NASA-Satellitendaten, Copernicus EFFIS und dem portugiesischen Zivilschutz. Mit Warnung, wenn in Ihrer Nähe ein Brand erkannt wird.",
    nav_screens="Bildschirme", nav_settings="Einstellungen", nav_privacy="Datenschutz", nav_support="Support",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Waldbrände in ganz Europa, auf Ihrem Handy.",
    lede="Fire zeigt jeden Brand, den die NASA-Satelliten erkennen, die offiziellen Brände des portugiesischen Zivilschutzes und die Brandgefahr für jede Region. Bricht in Ihrer Nähe ein Feuer aus, oder in der Nähe eines Ortes, der Ihnen wichtig ist, werden Sie gewarnt.",
    meta="Kostenlos · iPhone, iPad, Mac und Android · 20 Sprachen",
    play_alt="Jetzt bei Google Play", apple_alt="Laden im App Store",
    hero_alt="Fire-Karte von Europa mit aktiven Bränden und Brandgefahr",
    step="Schritt",
    steps=[
        ("Gebiet festlegen", "Ein Radius von 5 bis 300 km um Ihren Standort, dazu Orte Ihrer Wahl, etwa die Ferienwohnung."),
        ("Satelliten halten Wache", "Die VIIRS-Satelliten der NASA erfassen Europa mehrmals am Tag. In Portugal kommen die offiziellen Daten des Zivilschutzes dazu."),
        ("Warnung erhalten", "Eine Benachrichtigung mit Land, Quelle und Entfernung des Brandes, auch wenn die App geschlossen ist."),
    ],
    app_h="Die Bildschirme der App",
    app_intro="Vom einzelnen Hotspot bis zum ganzen Kontinent: was die Satelliten sehen, wie gefährlich das Wetter ist und wohin sich ein Brand ausbreiten könnte.",
    screens=[
        ("fire", "Jede Erkennung im Detail", "Wo, welcher Satellit und welches Instrument, wann und wie stark es brennt. Brände in Portugal zeigen zusätzlich Einsatzkräfte, Fahrzeuge und Luftfahrzeuge."),
        ("spread", "Wohin sich ein Brand ausbreiten könnte", "Eine Ausbreitungsprognose für 1, 3 und 6 Stunden aus dem aktuellen Wind, mit Windpfeilen auf der ganzen Karte."),
        ("fwi", "Brandgefahr für jede Region", "Der Fire Weather Index von Copernicus EFFIS auf der Karte, in der offiziellen Skala mit sechs Stufen von gering bis extrem hoch."),
        ("satellite", "Echte Satellitenbilder", "Wechseln Sie zwischen Karte, Satellit und der Wolkenansicht der NASA, um Rauchfahnen, Brandnarben und das Wetter zu sehen."),
        ("report", "Melden, was Sie sehen", "Typ wählen, Foto und ein paar Worte dazu. Andere können Ihre Meldung bestätigen oder als falsch markieren."),
        ("stats", "Statistiken nach Land", "Aktive Brände, Intensität und Brandleistung für ganz Europa oder ein einzelnes Land, Portugal im Detail."),
        ("settings", "Warnungen bei Feuer in Ihrer Nähe", "Feuer-Alarme einschalten, Radius festlegen und Orte hinzufügen, die Sie im Blick behalten wollen."),
        ("europe", "Ganz Europa auf einer Karte", "Jeder Hotspot, den die Satelliten sehen, beim Herauszoomen zusammengefasst. Tippen Sie auf einen Knopf rechts, um zu sehen, wofür er ist."),
    ],
    set_h="Die Einstellungen, eine nach der anderen",
    set_intro="Fire warnt Sie nur für das Gebiet, das Sie wählen. Hier ist jede Option des Einstellungen-Bildschirms und was sie bewirkt.",
    set_nav="Abschnitte der Einstellungen",
    set_alt="Fire-Einstellungen",
    sets=[
        ("konto", "account", "Konto und Sicherheitskreis", "Für die Karte und die Warnungen brauchen Sie kein Konto.", [
            ("Anmelden", "", "Mit Apple oder Google. Nötig, um Brände zu melden; zutreffende Meldungen steigern Ihre Reputation."),
            ("Sicherheitskreis", "", "Teilen Sie Ihren Standort mit Familie und Freunden, sehen Sie sie auf der Karte und erfahren Sie, wenn jemand von ihnen in der Nähe eines Brandes ist."),
        ]),
        ("benachrichtigungen", "notifications", "Benachrichtigungen", "Server-gesteuerte Warnungen vor Bränden in Ihrer Nähe. Ihr Überwachungspunkt und der gewählte Radius werden an unseren Server gesendet, damit Sie auch bei geschlossener App eine Push-Benachrichtigung erhalten.", [
            ("Feuer-Alarme", "", "Der Hauptschalter. In Portugal stammen die Warnungen aus den offiziellen ANEPC-Daten, anderswo aus NASA-Satellitenerkennungen, die zweimal auftauchen müssen, bevor eine Warnung verschickt wird."),
            ("Berechtigung", "", "Zeigt, ob Ihr Telefon Fire Benachrichtigungen erlaubt, mit einer Abkürzung zum Einschalten."),
        ]),
        ("orte", "places", "Meine Orte und Kartenlegende", "Behalten Sie Ihr Zuhause auch im Urlaub im Blick.", [
            ("Meine Orte", "", "Fügen Sie Orte außer Ihrem Standort hinzu, etwa das Haus der Eltern oder die Ferienwohnung, jeden mit eigenem Radius. Sie erhalten Warnungen dafür, egal wo Sie sind."),
            ("Kartenlegende", "", "Was jede Farbe und jedes Symbol auf der Karte bedeutet."),
        ]),
        ("radius", "radius", "Alarm-Einstellungen", "Benachrichtigungen gibt es für Brände in diesem Radius um Ihren Überwachungspunkt.", [
            ("Alarm-Radius", "5 bis 300 km", "Der Kreis um Ihren Überwachungspunkt, in Schritten von 5 km."),
            ("Standort automatisch aktualisieren", "", "Der Überwachungspunkt folgt Ihnen, sobald Sie sich mehr als 2 km bewegen."),
            ("Alarm-Ton", "", "Wählen Sie den Ton der Fire-Benachrichtigungen."),
        ]),
        ("steuerung", "controls", "Karten-Steuerung", "Kurzübersicht der Knöpfe am rechten Kartenrand.", [
            ("Mein Standort", "", "Zentriert die Karte auf Ihren Standort."),
            ("Warnradius", "", "Blendet den Kreis Ihres Warngebiets ein oder aus."),
            ("Brandausbreitungs-Prognose", "", "Zeigt, wie sich jeder Brand in den nächsten Stunden ausbreiten könnte, nach Wind und Wetter."),
            ("Wind-Ebene", "", "Aktuelle Windrichtung und -geschwindigkeit auf der Karte."),
            ("IPMA-Brandrisiko", "Portugal", "Die offizielle Tageskarte des Brandrisikos von IPMA."),
            ("Verbrannte Fläche", "", "Gelände, das bei jüngsten Bränden bereits verbrannt ist."),
            ("Aktualisieren", "", "Lädt alle Branddaten sofort neu."),
            ("Brand melden", "", "Melden Sie einen Brand, den Sie sehen."),
        ]),
        ("ausbreitung", "spread", "Brandausbreitungsprognose", "Wie die Prognose auf der Karte berechnet wird.", [
            ("Elliptisches Ausbreitungsmodell", "", "Nach veröffentlichter Waldbrandforschung (Alexander 1985, Anderson 1983). Mit dem Wind breitet sich das Feuer am schnellsten aus (Kopffeuer), seitlich langsamer, gegen den Wind am langsamsten."),
            ("Form der Ellipse", "", "Je stärker der Wind, desto länger die Ellipse: bei Windstille fast rund, bei starkem Wind eine lange Tropfenform."),
            ("Wetterdaten", "", "Wind, Luftfeuchte und Bodenfeuchte kommen live von Open-Meteo. Es bleibt eine Schätzung: Gelände und Brennstoff spielen mit."),
        ]),
        ("ueber", "about", "Über", "Woher die Daten kommen.", [
            ("Version", "", "Die installierte Version der App."),
            ("Datenquellen", "", "Links zu NASA FIRMS, Copernicus EFFIS, ANEPC und Open-Meteo."),
        ]),
    ],
    src_h="Woher die Daten kommen",
    src_intro="Öffentliche wissenschaftliche und offizielle Quellen, automatisch abgerufen.",
    sources=[
        ("NASA FIRMS", "Aktive Brände von den VIIRS-Sensoren der Satelliten NOAA-20 und NOAA-21, meist etwa 3 Stunden nach dem Überflug."),
        ("Copernicus EFFIS", "Das Europäische Waldbrand-Informationssystem: Fire Weather Index und verbrannte Flächen."),
        ("ANEPC", "Portugals nationale Behörde für Notfälle und Zivilschutz: offizielle Brände mit Einsatzkräften, Fahrzeugen und Luftfahrzeugen."),
        ("IPMA", "Portugiesisches Institut für Meer und Atmosphäre: die tägliche Brandrisikokarte für Portugal."),
        ("Open-Meteo", "Aktueller Wind, Luftfeuchte und Bodenfeuchte für die Ausbreitungsprognose und die Wind-Ebene."),
        ("Community", "Brandmeldungen von Nutzern, die andere bestätigen oder als falsch markieren können."),
    ],
    notice="Fire dient nur der Information und ersetzt keine offiziellen Kanäle. Im Notfall wählen Sie <strong>112</strong>.",
    req_h="Voraussetzungen",
    sup_h="Support",
    sup='<p>Fragen oder Feedback? Schreiben Sie an <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Für die Karte und die Warnungen brauchen Sie kein Konto. Ihr Standort verlässt das Gerät nur, wenn die Warnungen eingeschaltet sind.</p>",
    f_privacy="Datenschutzerklärung", f_imprint="Impressum", f_all="Alle Apps",
    rights="© 2026 Walter Tengler. Alle Rechte vorbehalten.",
    disclaimer="Daten von NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA und Open-Meteo. Diese App dient nur der Information und sollte nicht die einzige Grundlage für Entscheidungen im Notfall sein.",
)

REQ["es"] = ["iOS 18.6 o posterior", "iPadOS 18.6 o posterior", "macOS 15.6 o posterior", "Android 8.0 o posterior"]
T["es"] = dict(
    title="Fire — Incendios en toda Europa, en directo por satélite",
    keywords="mapa de incendios, incendios forestales, alertas de incendio, NASA FIRMS, VIIRS, Copernicus EFFIS, índice meteorológico de incendios, Portugal, ANEPC, Europa, humo, app iPhone, app Android",
    description="Sigue los incendios forestales de toda Europa en tiempo real con datos de satélite de la NASA, Copernicus EFFIS y la Protección Civil de Portugal. Recibe una alerta cuando se detecta un incendio cerca de ti.",
    nav_screens="Pantallas", nav_settings="Ajustes", nav_privacy="Privacidad", nav_support="Soporte",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Los incendios de toda Europa, en tu móvil.",
    lede="Fire muestra cada incendio que detectan los satélites de la NASA, los incendios oficiales de la Protección Civil de Portugal y el peligro de incendio en cada región. Si se declara un fuego cerca de ti, o cerca de un lugar que te importa, recibes una alerta.",
    meta="Gratis · iPhone, iPad, Mac y Android · 20 idiomas",
    play_alt="Disponible en Google Play", apple_alt="Descargar en el App Store",
    hero_alt="Mapa de Europa en Fire con incendios activos y peligro de incendio",
    step="Paso",
    steps=[
        ("Define tu zona", "Un radio de 5 a 300 km alrededor de donde estés, y los lugares que elijas, como una casa de vacaciones."),
        ("Los satélites vigilan", "Los satélites VIIRS de la NASA observan Europa varias veces al día. En Portugal se usan además los datos oficiales de Protección Civil."),
        ("Recibe la alerta", "Una notificación con el país, la fuente y la distancia del incendio, incluso con la app cerrada."),
    ],
    app_h="Las pantallas de la app",
    app_intro="De un solo foco a todo el continente: lo que ven los satélites, lo peligroso que es el tiempo y hacia dónde puede avanzar un incendio.",
    screens=[
        ("fire", "Cada detección, en detalle", "Dónde está, qué satélite e instrumento la vieron, cuándo y con qué intensidad arde. Los incendios en Portugal muestran además bomberos, vehículos y medios aéreos."),
        ("spread", "Hacia dónde puede ir un incendio", "Una previsión de propagación a 1, 3 y 6 horas según el viento actual, con flechas de viento en todo el mapa."),
        ("fwi", "El peligro de incendio en cada región", "El índice meteorológico de incendios de Copernicus EFFIS en el mapa, con la escala oficial de seis niveles, de bajo a extremo."),
        ("satellite", "Imágenes reales de satélite", "Cambia entre mapa, satélite y la vista de nubes de la NASA para ver columnas de humo, zonas quemadas y el tiempo."),
        ("report", "Informa de un incendio que veas", "Elige el tipo, añade una foto y unas palabras. Otros pueden confirmar tu aviso o marcarlo como falso."),
        ("stats", "Estadísticas por país", "Incendios activos, intensidad y potencia del fuego en toda Europa o en un solo país, con Portugal en detalle."),
        ("settings", "Alertas cuando hay fuego cerca", "Activa las alertas de incendio, elige tu radio y añade los lugares que quieres vigilar."),
        ("europe", "Toda Europa en un mapa", "Cada foco que ven los satélites, agrupado al alejar el mapa. Toca un botón de la derecha para ver para qué sirve."),
    ],
    set_h="Los ajustes, uno a uno",
    set_intro="Fire solo te avisa de la zona que elijas. Aquí tienes cada opción de la pantalla Ajustes y lo que hace.",
    set_nav="Secciones de los ajustes",
    set_alt="Ajustes de Fire",
    sets=[
        ("cuenta", "account", "Cuenta y Círculo de Seguridad", "No necesitas cuenta para ver los incendios ni para recibir alertas.", [
            ("Iniciar sesión", "", "Con Apple o Google. Es necesario para informar de incendios, y los avisos acertados aumentan tu reputación."),
            ("Círculo de Seguridad", "", "Comparte tu ubicación con familia y amigos, velos en el mapa y entérate cuando alguno esté cerca de un incendio."),
        ]),
        ("notificaciones", "notifications", "Notificaciones", "Alertas gestionadas por el servidor para incendios cerca de ti. Tu punto de seguimiento y el radio elegido se envían a nuestro servidor para que recibas una notificación incluso con la app cerrada.", [
            ("Alertas de incendio", "", "El interruptor principal. En Portugal las alertas vienen de los datos oficiales de ANEPC; en el resto, de las detecciones de satélite de la NASA, que deben aparecer dos veces antes de enviar una alerta."),
            ("Permiso", "", "Indica si tu teléfono permite a Fire enviar notificaciones, con un acceso directo para activarlo."),
        ]),
        ("lugares", "places", "Mis Lugares y leyenda del mapa", "Vigila tu casa incluso durante las vacaciones.", [
            ("Mis Lugares", "", "Añade otros lugares además de donde estás, como la casa de tus padres o una casa de vacaciones, cada uno con su radio. Recibes alertas de ellos estés donde estés."),
            ("Leyenda del mapa", "", "Qué significa cada color y cada símbolo del mapa."),
        ]),
        ("radio", "radius", "Preferencias de alerta", "Las notificaciones se activan para incendios dentro de este radio alrededor de tu punto de seguimiento.", [
            ("Radio de alerta", "5 a 300 km", "El círculo alrededor de tu punto de seguimiento, en pasos de 5 km."),
            ("Actualizar mi ubicación automáticamente", "", "El punto de seguimiento te acompaña cuando te desplazas más de 2 km."),
            ("Sonido de alerta", "", "Elige el sonido de las notificaciones de Fire."),
        ]),
        ("controles", "controls", "Controles del mapa", "Referencia rápida de los botones del borde derecho del mapa.", [
            ("Mi ubicación", "", "Centra el mapa en donde estás."),
            ("Radio de alerta", "", "Muestra u oculta el círculo de tu zona de alerta."),
            ("Pronóstico de propagación", "", "Proyecta cómo puede propagarse cada incendio en las próximas horas, según el viento y el tiempo."),
            ("Capa de viento", "", "Dirección y velocidad del viento en tiempo real sobre el mapa."),
            ("Riesgo de incendio IPMA", "Portugal", "El mapa oficial diario de riesgo de incendio del IPMA."),
            ("Área quemada", "", "Terreno ya quemado en incendios recientes."),
            ("Actualizar", "", "Vuelve a descargar al momento todos los datos de incendios."),
            ("Reportar incendio", "", "Envía un aviso de un incendio que veas."),
        ]),
        ("propagacion", "spread", "Pronóstico de propagación del fuego", "Cómo se calcula la previsión del mapa.", [
            ("Modelo elíptico de propagación", "", "Basado en investigación publicada sobre incendios forestales (Alexander 1985, Anderson 1983). El fuego avanza más rápido a favor del viento (frente), más despacio por los flancos y lo más lento contra el viento."),
            ("Forma de la elipse", "", "Cuanto más fuerte el viento, más alargada la elipse: casi redonda en calma, una lágrima larga con viento fuerte."),
            ("Datos meteorológicos", "", "Viento, humedad y humedad del suelo llegan en directo de Open-Meteo. Es una estimación: el terreno y el combustible también cuentan."),
        ]),
        ("acerca", "about", "Acerca de", "De dónde vienen los datos.", [
            ("Versión", "", "La versión instalada de la app."),
            ("Fuentes de datos", "", "Enlaces a NASA FIRMS, Copernicus EFFIS, ANEPC y Open-Meteo."),
        ]),
    ],
    src_h="De dónde vienen los datos",
    src_intro="Fuentes científicas y oficiales públicas, consultadas automáticamente.",
    sources=[
        ("NASA FIRMS", "Incendios activos de los sensores VIIRS de los satélites NOAA-20 y NOAA-21, normalmente unas 3 horas después de cada paso."),
        ("Copernicus EFFIS", "El Sistema Europeo de Información sobre Incendios Forestales: el índice meteorológico de incendios y las áreas quemadas."),
        ("ANEPC", "La Autoridad Nacional de Emergencia y Protección Civil de Portugal: incendios oficiales con bomberos, vehículos y medios aéreos."),
        ("IPMA", "El Instituto Portugués del Mar y la Atmósfera: el mapa diario de riesgo de incendio de Portugal."),
        ("Open-Meteo", "Viento, humedad y humedad del suelo en directo para la previsión de propagación y la capa de viento."),
        ("Comunidad", "Avisos de incendio de los usuarios, que otros pueden confirmar o marcar como falsos."),
    ],
    notice="Fire es solo informativa y no sustituye a los canales oficiales. En caso de emergencia, llama al <strong>112</strong>.",
    req_h="Requisitos",
    sup_h="Soporte",
    sup='<p>¿Preguntas o comentarios? Escribe a <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>No necesitas cuenta para ver incendios ni recibir alertas. Tu ubicación solo sale del dispositivo cuando las alertas están activadas.</p>",
    f_privacy="Política de privacidad", f_imprint="Aviso legal", f_all="Todas las apps",
    rights="© 2026 Walter Tengler. Todos los derechos reservados.",
    disclaimer="Datos de NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA y Open-Meteo. Esta app es solo informativa y no debe ser la única fuente para decisiones de emergencia.",
)

REQ["fr"] = ["iOS 18.6 ou ultérieur", "iPadOS 18.6 ou ultérieur", "macOS 15.6 ou ultérieur", "Android 8.0 ou ultérieur"]
T["fr"] = dict(
    title="Fire — Les feux de forêt en Europe, en direct par satellite",
    keywords="carte des incendies, feux de forêt, alerte incendie, NASA FIRMS, VIIRS, Copernicus EFFIS, indice forêt météo, Portugal, ANEPC, Europe, fumée, app iPhone, app Android",
    description="Suivez les feux de forêt dans toute l'Europe en temps réel grâce aux satellites de la NASA, à Copernicus EFFIS et à la Protection civile portugaise. Recevez une alerte quand un incendie est détecté près de chez vous.",
    nav_screens="Écrans", nav_settings="Paramètres", nav_privacy="Confidentialité", nav_support="Assistance",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Les feux de forêt de toute l'Europe, sur votre téléphone.",
    lede="Fire affiche chaque incendie détecté par les satellites de la NASA, les incendies officiels de la Protection civile portugaise et le danger d'incendie de chaque région. Quand un feu se déclare près de vous, ou près d'un lieu qui compte pour vous, vous êtes alerté.",
    meta="Gratuit · iPhone, iPad, Mac et Android · 20 langues",
    play_alt="Disponible sur Google Play", apple_alt="Télécharger dans l'App Store",
    hero_alt="Carte de l'Europe dans Fire avec les incendies actifs et le danger d'incendie",
    step="Étape",
    steps=[
        ("Choisissez votre zone", "Un rayon de 5 à 300 km autour de vous, et les lieux de votre choix, comme une maison de vacances."),
        ("Les satellites veillent", "Les satellites VIIRS de la NASA observent l'Europe plusieurs fois par jour. Au Portugal, les données officielles de la Protection civile s'y ajoutent."),
        ("Recevez l'alerte", "Une notification avec le pays, la source et la distance de l'incendie, même quand l'app est fermée."),
    ],
    app_h="Les écrans de l'app",
    app_intro="D'un seul foyer au continent entier : ce que voient les satellites, à quel point la météo est dangereuse et où un feu peut aller.",
    screens=[
        ("fire", "Chaque détection en détail", "Où, quel satellite et quel instrument l'ont vue, quand et avec quelle intensité. Les incendies au Portugal indiquent aussi pompiers, véhicules et moyens aériens."),
        ("spread", "Où un feu peut aller", "Une prévision de propagation à 1, 3 et 6 heures selon le vent actuel, avec des flèches de vent sur toute la carte."),
        ("fwi", "Le danger d'incendie dans chaque région", "L'indice forêt météo de Copernicus EFFIS sur la carte, selon l'échelle officielle à six classes, de faible à extrême."),
        ("satellite", "De vraies images satellite", "Passez de la carte au satellite et à la vue nuages de la NASA pour voir panaches de fumée, cicatrices de brûlis et météo."),
        ("report", "Signalez un incendie", "Choisissez le type, ajoutez une photo et quelques mots. Les autres peuvent confirmer votre signalement ou le marquer comme faux."),
        ("stats", "Statistiques par pays", "Incendies actifs, intensité et puissance du feu pour toute l'Europe ou un seul pays, avec le Portugal en détail."),
        ("settings", "Des alertes quand un feu est proche", "Activez les alertes incendie, réglez votre rayon et ajoutez les lieux à surveiller."),
        ("europe", "Toute l'Europe sur une carte", "Chaque foyer vu par les satellites, regroupé quand vous dézoomez. Touchez un bouton à droite pour voir à quoi il sert."),
    ],
    set_h="Les paramètres, un par un",
    set_intro="Fire ne vous alerte que pour la zone que vous choisissez. Voici chaque option de l'écran Paramètres et ce qu'elle fait.",
    set_nav="Sections des paramètres",
    set_alt="Paramètres de Fire",
    sets=[
        ("compte", "account", "Compte et Cercle de sécurité", "Pas besoin de compte pour voir les incendies ni pour recevoir des alertes.", [
            ("Se connecter", "", "Avec Apple ou Google. Nécessaire pour signaler un incendie ; les signalements exacts font grandir votre réputation."),
            ("Cercle de sécurité", "", "Partagez votre position avec famille et amis, voyez-les sur la carte et sachez quand l'un d'eux est près d'un incendie."),
        ]),
        ("notifications", "notifications", "Notifications", "Des alertes pilotées par le serveur pour les incendies près de chez vous. Votre point de surveillance et le rayon choisi sont envoyés à notre serveur pour recevoir une notification même quand l'app est fermée.", [
            ("Alertes incendie", "", "L'interrupteur principal. Au Portugal, les alertes viennent des données officielles de l'ANEPC ; ailleurs, des détections satellite de la NASA, qui doivent apparaître deux fois avant l'envoi d'une alerte."),
            ("Autorisation", "", "Indique si votre téléphone autorise Fire à envoyer des notifications, avec un raccourci pour l'activer."),
        ]),
        ("lieux", "places", "Mes Lieux et légende de la carte", "Surveillez votre domicile même pendant vos vacances.", [
            ("Mes Lieux", "", "Ajoutez d'autres lieux que votre position, comme la maison de vos parents ou une maison de vacances, chacun avec son rayon. Vous recevez des alertes pour eux où que vous soyez."),
            ("Légende de la carte", "", "Ce que signifient chaque couleur et chaque symbole de la carte."),
        ]),
        ("rayon", "radius", "Préférences d'alerte", "Les notifications se déclenchent pour les incendies dans ce rayon autour de votre point de surveillance.", [
            ("Rayon d'alerte", "5 à 300 km", "Le cercle autour de votre point de surveillance, par pas de 5 km."),
            ("Mettre à jour ma position automatiquement", "", "Le point de surveillance vous suit dès que vous vous déplacez de plus de 2 km."),
            ("Son d'alerte", "", "Choisissez le son des notifications de Fire."),
        ]),
        ("commandes", "controls", "Commandes de la carte", "Aide-mémoire pour les boutons situés sur le bord droit de la carte.", [
            ("Ma position", "", "Centre la carte sur l'endroit où vous êtes."),
            ("Rayon d'alerte", "", "Affiche ou masque le cercle de votre zone d'alerte."),
            ("Prévision de propagation", "", "Projette comment chaque feu peut se propager dans les prochaines heures, selon le vent et la météo."),
            ("Couche de vent", "", "Direction et vitesse du vent en temps réel sur la carte."),
            ("Risque incendie IPMA", "Portugal", "La carte quotidienne officielle du risque incendie de l'IPMA."),
            ("Surface brûlée", "", "Les terrains déjà brûlés lors d'incendies récents."),
            ("Actualiser", "", "Télécharge à nouveau toutes les données d'incendies, tout de suite."),
            ("Signaler un incendie", "", "Envoyez un signalement pour un incendie que vous voyez."),
        ]),
        ("propagation", "spread", "Prévision de propagation du feu", "Comment la prévision de la carte est calculée.", [
            ("Modèle de propagation elliptique", "", "Fondé sur la recherche publiée sur les feux de forêt (Alexander 1985, Anderson 1983). Le feu avance le plus vite sous le vent (front), plus lentement sur les flancs et le plus lentement contre le vent."),
            ("Forme de l'ellipse", "", "Plus le vent est fort, plus l'ellipse s'allonge : presque ronde par temps calme, une longue goutte par vent fort."),
            ("Données météo", "", "Vent, humidité et humidité du sol viennent en direct d'Open-Meteo. C'est une estimation : le relief et la végétation comptent aussi."),
        ]),
        ("apropos", "about", "À propos", "D'où viennent les données.", [
            ("Version", "", "La version installée de l'app."),
            ("Sources de données", "", "Des liens vers NASA FIRMS, Copernicus EFFIS, l'ANEPC et Open-Meteo."),
        ]),
    ],
    src_h="D'où viennent les données",
    src_intro="Des sources scientifiques et officielles publiques, consultées automatiquement.",
    sources=[
        ("NASA FIRMS", "Les incendies actifs vus par les capteurs VIIRS des satellites NOAA-20 et NOAA-21, en général environ 3 heures après chaque passage."),
        ("Copernicus EFFIS", "Le Système européen d'information sur les feux de forêt : l'indice forêt météo et les surfaces brûlées."),
        ("ANEPC", "L'Autorité nationale des urgences et de la protection civile du Portugal : les incendies officiels avec pompiers, véhicules et moyens aériens."),
        ("IPMA", "L'Institut portugais de la mer et de l'atmosphère : la carte quotidienne du risque incendie au Portugal."),
        ("Open-Meteo", "Vent, humidité et humidité du sol en direct pour la prévision de propagation et la couche de vent."),
        ("Communauté", "Les signalements d'incendie des utilisateurs, que d'autres peuvent confirmer ou marquer comme faux."),
    ],
    notice="Fire est fournie à titre d'information et ne remplace pas les canaux officiels. En cas d'urgence, appelez le <strong>112</strong>.",
    req_h="Configuration requise",
    sup_h="Assistance",
    sup='<p>Une question, une remarque ? Écrivez à <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Pas besoin de compte pour voir les incendies ou recevoir des alertes. Votre position ne quitte l'appareil que lorsque les alertes sont activées.</p>",
    f_privacy="Politique de confidentialité", f_imprint="Mentions légales", f_all="Toutes les apps",
    rights="© 2026 Walter Tengler. Tous droits réservés.",
    disclaimer="Données fournies par NASA FIRMS, Copernicus EFFIS, l'ANEPC, l'IPMA et Open-Meteo. Cette app est fournie à titre d'information et ne doit pas être la seule source pour des décisions d'urgence.",
)

REQ["it"] = ["iOS 18.6 o successivo", "iPadOS 18.6 o successivo", "macOS 15.6 o successivo", "Android 8.0 o successivo"]
T["it"] = dict(
    title="Fire — Incendi in tutta Europa, in diretta dai satelliti",
    keywords="mappa incendi, incendi boschivi, allerta incendi, NASA FIRMS, VIIRS, Copernicus EFFIS, indice meteorologico di incendio, Portogallo, ANEPC, Europa, fumo, app iPhone, app Android",
    description="Segui gli incendi boschivi in tutta Europa in tempo reale con i dati satellitari della NASA, Copernicus EFFIS e la Protezione Civile portoghese. Ricevi un avviso quando viene rilevato un incendio vicino a te.",
    nav_screens="Schermate", nav_settings="Impostazioni", nav_privacy="Privacy", nav_support="Supporto",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Gli incendi di tutta Europa, sul tuo telefono.",
    lede="Fire mostra ogni incendio rilevato dai satelliti della NASA, gli incendi ufficiali della Protezione Civile portoghese e il pericolo d'incendio in ogni regione. Quando scoppia un fuoco vicino a te, o vicino a un luogo a cui tieni, ricevi un avviso.",
    meta="Gratis · iPhone, iPad, Mac e Android · 20 lingue",
    play_alt="Disponibile su Google Play", apple_alt="Scarica su App Store",
    hero_alt="Mappa dell'Europa in Fire con incendi attivi e pericolo d'incendio",
    step="Passo",
    steps=[
        ("Scegli la tua zona", "Un raggio da 5 a 300 km intorno a te, più i luoghi che scegli, come una casa per le vacanze."),
        ("I satelliti vegliano", "I satelliti VIIRS della NASA osservano l'Europa più volte al giorno. In Portogallo si aggiungono i dati ufficiali della Protezione Civile."),
        ("Ricevi l'avviso", "Una notifica con il paese, la fonte e la distanza dell'incendio, anche con l'app chiusa."),
    ],
    app_h="Le schermate dell'app",
    app_intro="Da un singolo focolaio all'intero continente: cosa vedono i satelliti, quanto è pericoloso il tempo e dove può andare un incendio.",
    screens=[
        ("fire", "Ogni rilevamento nel dettaglio", "Dove si trova, quale satellite e strumento l'hanno visto, quando e con che intensità brucia. Gli incendi in Portogallo mostrano anche vigili del fuoco, veicoli e mezzi aerei."),
        ("spread", "Dove può andare un incendio", "Una previsione di propagazione a 1, 3 e 6 ore dal vento attuale, con frecce del vento su tutta la mappa."),
        ("fwi", "Il pericolo d'incendio in ogni regione", "L'indice meteorologico di incendio di Copernicus EFFIS sulla mappa, sulla scala ufficiale a sei classi, da basso a estremo."),
        ("satellite", "Vere immagini satellitari", "Passa da mappa a satellite e alla vista nuvole della NASA per vedere colonne di fumo, cicatrici bruciate e il meteo."),
        ("report", "Segnala un incendio", "Scegli il tipo, aggiungi una foto e qualche parola. Gli altri possono confermare la tua segnalazione o indicarla come falsa."),
        ("stats", "Statistiche per paese", "Incendi attivi, intensità e potenza del fuoco per tutta l'Europa o un singolo paese, con il Portogallo nel dettaglio."),
        ("settings", "Avvisi quando c'è un fuoco vicino", "Attiva gli avvisi incendio, scegli il raggio e aggiungi i luoghi da tenere d'occhio."),
        ("europe", "Tutta l'Europa su una mappa", "Ogni focolaio visto dai satelliti, raggruppato quando allontani la mappa. Tocca un pulsante a destra per vedere a cosa serve."),
    ],
    set_h="Le impostazioni, una per una",
    set_intro="Fire ti avvisa solo per la zona che scegli. Ecco ogni opzione della schermata Impostazioni e cosa fa.",
    set_nav="Sezioni delle impostazioni",
    set_alt="Impostazioni di Fire",
    sets=[
        ("account", "account", "Account e Cerchio di sicurezza", "Non serve un account per vedere gli incendi né per ricevere avvisi.", [
            ("Accedi", "", "Con Apple o Google. Serve per segnalare incendi; le segnalazioni corrette fanno crescere la tua reputazione."),
            ("Cerchio di sicurezza", "", "Condividi la tua posizione con famiglia e amici, vedili sulla mappa e sappi quando uno di loro è vicino a un incendio."),
        ]),
        ("notifiche", "notifications", "Notifiche", "Avvisi gestiti dal server per gli incendi vicino a te. Il tuo punto di monitoraggio e il raggio scelto vengono inviati al nostro server, così ricevi una notifica anche con l'app chiusa.", [
            ("Avvisi incendio", "", "L'interruttore principale. In Portogallo gli avvisi arrivano dai dati ufficiali dell'ANEPC; altrove dai rilevamenti satellitari della NASA, che devono comparire due volte prima che parta un avviso."),
            ("Autorizzazione", "", "Indica se il telefono consente a Fire di inviare notifiche, con una scorciatoia per attivarle."),
        ]),
        ("luoghi", "places", "I Miei Luoghi e legenda della mappa", "Tieni d'occhio casa tua anche in vacanza.", [
            ("I Miei Luoghi", "", "Aggiungi luoghi oltre alla tua posizione, come la casa dei genitori o una casa per le vacanze, ognuno con il suo raggio. Ricevi avvisi ovunque tu sia."),
            ("Legenda della mappa", "", "Cosa significano ogni colore e ogni simbolo della mappa."),
        ]),
        ("raggio", "radius", "Preferenze avvisi", "Le notifiche partono per gli incendi entro questo raggio intorno al tuo punto di monitoraggio.", [
            ("Raggio di avviso", "da 5 a 300 km", "Il cerchio intorno al tuo punto di monitoraggio, a passi di 5 km."),
            ("Aggiorna automaticamente la mia posizione", "", "Il punto di monitoraggio ti segue quando ti sposti di più di 2 km."),
            ("Suono avviso", "", "Scegli il suono delle notifiche di Fire."),
        ]),
        ("controlli", "controls", "Controlli della mappa", "Riferimento rapido per i pulsanti sul lato destro della mappa.", [
            ("La mia posizione", "", "Centra la mappa su dove ti trovi."),
            ("Raggio di allerta", "", "Mostra o nasconde il cerchio della tua area di avviso."),
            ("Previsione di propagazione", "", "Proietta come può propagarsi ogni incendio nelle prossime ore, in base a vento e meteo."),
            ("Strato del vento", "", "Direzione e velocità del vento in tempo reale sulla mappa."),
            ("Rischio incendi IPMA", "Portogallo", "La mappa giornaliera ufficiale IPMA del rischio incendi."),
            ("Area bruciata", "", "Il terreno già bruciato in incendi recenti."),
            ("Aggiorna", "", "Ricarica subito tutti i dati sugli incendi."),
            ("Segnala incendio", "", "Invia una segnalazione per un incendio che vedi."),
        ]),
        ("propagazione", "spread", "Previsione di propagazione dell'incendio", "Come viene calcolata la previsione sulla mappa.", [
            ("Modello di propagazione ellittico", "", "Basato sulla ricerca pubblicata sugli incendi boschivi (Alexander 1985, Anderson 1983). Il fuoco avanza più veloce sottovento (fronte), più lento sui fianchi e più lento ancora controvento."),
            ("Forma dell'ellisse", "", "Più forte è il vento, più l'ellisse si allunga: quasi rotonda con aria calma, una lunga goccia con vento forte."),
            ("Dati meteo", "", "Vento, umidità e umidità del suolo arrivano in diretta da Open-Meteo. È una stima: contano anche terreno e vegetazione."),
        ]),
        ("info", "about", "Info", "Da dove arrivano i dati.", [
            ("Versione", "", "La versione installata dell'app."),
            ("Fonti dei dati", "", "Link a NASA FIRMS, Copernicus EFFIS, ANEPC e Open-Meteo."),
        ]),
    ],
    src_h="Da dove arrivano i dati",
    src_intro="Fonti scientifiche e ufficiali pubbliche, consultate automaticamente.",
    sources=[
        ("NASA FIRMS", "Incendi attivi dai sensori VIIRS dei satelliti NOAA-20 e NOAA-21, di solito circa 3 ore dopo ogni passaggio."),
        ("Copernicus EFFIS", "Il Sistema europeo di informazione sugli incendi boschivi: l'indice meteorologico di incendio e le aree bruciate."),
        ("ANEPC", "L'Autorità nazionale per le emergenze e la protezione civile del Portogallo: incendi ufficiali con vigili del fuoco, veicoli e mezzi aerei."),
        ("IPMA", "L'Istituto portoghese del mare e dell'atmosfera: la mappa giornaliera del rischio incendi in Portogallo."),
        ("Open-Meteo", "Vento, umidità e umidità del suolo in diretta per la previsione di propagazione e lo strato del vento."),
        ("Comunità", "Segnalazioni di incendi degli utenti, che altri possono confermare o indicare come false."),
    ],
    notice="Fire ha solo scopo informativo e non sostituisce i canali ufficiali. In caso di emergenza chiama il <strong>112</strong>.",
    req_h="Requisiti",
    sup_h="Supporto",
    sup='<p>Domande o suggerimenti? Scrivi a <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Non serve un account per vedere gli incendi o ricevere avvisi. La tua posizione lascia il dispositivo solo quando gli avvisi sono attivi.</p>",
    f_privacy="Informativa sulla privacy", f_imprint="Note legali", f_all="Tutte le app",
    rights="© 2026 Walter Tengler. Tutti i diritti riservati.",
    disclaimer="Dati forniti da NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA e Open-Meteo. Questa app ha solo scopo informativo e non deve essere l'unica fonte per decisioni di emergenza.",
)

REQ["pt"] = ["iOS 18.6 ou posterior", "iPadOS 18.6 ou posterior", "macOS 15.6 ou posterior", "Android 8.0 ou posterior"]
T["pt"] = dict(
    title="Fire — Incêndios em toda a Europa, em direto por satélite",
    keywords="mapa de incêndios, incêndios florestais, alertas de incêndio, NASA FIRMS, VIIRS, Copernicus EFFIS, índice meteorológico de incêndio, Portugal, ANEPC, Proteção Civil, Europa, fumo, app iPhone, app Android",
    description="Acompanhe os incêndios florestais em toda a Europa em tempo real com dados de satélite da NASA, Copernicus EFFIS e a Proteção Civil. Receba um alerta quando é detetado um incêndio perto de si.",
    nav_screens="Ecrãs", nav_settings="Definições", nav_privacy="Privacidade", nav_support="Suporte",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Os incêndios de toda a Europa, no seu telemóvel.",
    lede="A Fire mostra cada incêndio que os satélites da NASA detetam, as ocorrências oficiais da Proteção Civil e o perigo de incêndio em cada região. Quando surge um fogo perto de si, ou perto de um lugar que lhe é querido, recebe um alerta.",
    meta="Grátis · iPhone, iPad, Mac e Android · 20 idiomas",
    play_alt="Disponível no Google Play", apple_alt="Descarregar na App Store",
    hero_alt="Mapa da Europa na Fire com incêndios ativos e perigo de incêndio",
    step="Passo",
    steps=[
        ("Defina a sua zona", "Um raio de 5 a 300 km à volta de onde está, e os locais que escolher, como uma casa de férias."),
        ("Os satélites vigiam", "Os satélites VIIRS da NASA observam a Europa várias vezes por dia. Em Portugal juntam-se os dados oficiais da Proteção Civil."),
        ("Receba o alerta", "Uma notificação com o país, a fonte e a distância do incêndio, mesmo com a app fechada."),
    ],
    app_h="Os ecrãs da app",
    app_intro="De um único foco ao continente inteiro: o que os satélites veem, quão perigoso está o tempo e para onde um incêndio pode avançar.",
    screens=[
        ("fire", "Cada deteção, em detalhe", "Onde é, que satélite e instrumento a viram, quando e com que intensidade arde. Os incêndios em Portugal mostram também operacionais, veículos e meios aéreos."),
        ("spread", "Para onde um incêndio pode ir", "Uma previsão de propagação a 1, 3 e 6 horas a partir do vento atual, com setas de vento em todo o mapa."),
        ("fwi", "O perigo de incêndio em cada região", "O índice meteorológico de incêndio do Copernicus EFFIS no mapa, na escala oficial de seis classes, de reduzido a máximo."),
        ("satellite", "Imagens reais de satélite", "Alterne entre mapa, satélite e a vista de nuvens da NASA para ver colunas de fumo, áreas ardidas e o tempo."),
        ("report", "Reporte um incêndio que veja", "Escolha o tipo, junte uma foto e umas palavras. Outros podem confirmar o seu reporte ou assinalá-lo como falso."),
        ("stats", "Estatísticas por país", "Incêndios ativos, intensidade e potência do fogo em toda a Europa ou num só país, com Portugal em detalhe."),
        ("settings", "Alertas quando há fogo perto de si", "Ligue os alertas de fogo, escolha o raio e acrescente os locais que quer vigiar."),
        ("europe", "Toda a Europa num só mapa", "Cada foco que os satélites veem, agrupado quando afasta o mapa. Toque num botão à direita para ver para que serve."),
    ],
    set_h="Definições, uma a uma",
    set_intro="A Fire só o avisa da zona que escolher. Aqui está cada opção do ecrã Definições e o que faz.",
    set_nav="Secções das definições",
    set_alt="Definições da Fire",
    sets=[
        ("conta", "account", "Conta e Círculo de Segurança", "Não precisa de conta para ver os incêndios nem para receber alertas.", [
            ("Iniciar sessão", "", "Com Apple ou Google. É necessária para reportar incêndios, e os reportes certeiros aumentam a sua reputação."),
            ("Círculo de Segurança", "", "Partilhe a sua posição com família e amigos, veja-os no mapa e saiba quando algum está perto de um incêndio."),
        ]),
        ("notificacoes", "notifications", "Notificações", "Alertas geridos pelo servidor para incêndios perto de si. O seu ponto de monitorização e o raio escolhido são enviados para o nosso servidor, para receber uma notificação mesmo com a app fechada.", [
            ("Alertas de fogo", "", "O interruptor principal. Em Portugal os alertas vêm dos dados oficiais da ANEPC; no resto da Europa, das deteções de satélite da NASA, que têm de aparecer duas vezes antes de seguir um alerta."),
            ("Permissão", "", "Mostra se o telemóvel deixa a Fire enviar notificações, com um atalho para as ligar."),
        ]),
        ("locais", "places", "Meus Locais e legenda do mapa", "Vigie a sua casa mesmo quando estiver de férias.", [
            ("Meus Locais", "", "Acrescente locais além de onde está, como a casa dos pais ou uma casa de férias, cada um com o seu raio. Recebe alertas para eles esteja onde estiver."),
            ("Legenda do mapa", "", "O que significa cada cor e cada símbolo do mapa."),
        ]),
        ("raio", "radius", "Preferências de alerta", "As notificações são acionadas para incêndios dentro deste raio à volta do seu ponto de monitorização.", [
            ("Raio de alerta", "5 a 300 km", "O círculo à volta do seu ponto de monitorização, em passos de 5 km."),
            ("Atualizar a minha localização automaticamente", "", "O ponto de monitorização acompanha-o quando se desloca mais de 2 km."),
            ("Som de alerta", "", "Escolha o som das notificações da Fire."),
        ]),
        ("controlos", "controls", "Controlos do mapa", "Referência rápida para os botões na extremidade direita do mapa.", [
            ("A minha localização", "", "Centra o mapa onde está."),
            ("Raio de alerta", "", "Mostra ou oculta o círculo da sua zona de alerta."),
            ("Previsão de propagação", "", "Projeta como cada incêndio se pode propagar nas próximas horas, com base no vento e na meteorologia."),
            ("Camada de vento", "", "Direção e velocidade do vento em tempo real no mapa."),
            ("Risco de incêndio IPMA", "Portugal", "O mapa diário oficial de risco de incêndio do IPMA."),
            ("Área ardida", "", "O terreno já ardido em incêndios recentes."),
            ("Atualizar", "", "Vai buscar de imediato todos os dados de incêndios."),
            ("Reportar incêndio", "", "Envie um reporte de um incêndio que veja."),
        ]),
        ("propagacao", "spread", "Previsão de propagação do fogo", "Como é calculada a previsão no mapa.", [
            ("Modelo de propagação elíptico", "", "Baseado em investigação publicada sobre incêndios florestais (Alexander 1985, Anderson 1983). O fogo avança mais depressa a favor do vento (cabeça), mais devagar pelos flancos e mais devagar ainda contra o vento."),
            ("Forma da elipse", "", "Quanto mais forte o vento, mais comprida a elipse: quase redonda com tempo calmo, uma lágrima longa com vento forte."),
            ("Dados meteorológicos", "", "Vento, humidade e humidade do solo chegam em direto do Open-Meteo. É uma estimativa: o terreno e o combustível também contam."),
        ]),
        ("sobre", "about", "Sobre", "De onde vêm os dados.", [
            ("Versão", "", "A versão instalada da app."),
            ("Fontes de dados", "", "Ligações para NASA FIRMS, Copernicus EFFIS, ANEPC e Open-Meteo."),
        ]),
    ],
    src_h="De onde vêm os dados",
    src_intro="Fontes científicas e oficiais públicas, consultadas automaticamente.",
    sources=[
        ("NASA FIRMS", "Incêndios ativos dos sensores VIIRS dos satélites NOAA-20 e NOAA-21, normalmente cerca de 3 horas depois de cada passagem."),
        ("Copernicus EFFIS", "O Sistema Europeu de Informação sobre Incêndios Florestais: o índice meteorológico de incêndio e as áreas ardidas."),
        ("ANEPC", "Autoridade Nacional de Emergência e Proteção Civil: ocorrências oficiais com operacionais, veículos e meios aéreos."),
        ("IPMA", "Instituto Português do Mar e da Atmosfera: o mapa diário de risco de incêndio para Portugal."),
        ("Open-Meteo", "Vento, humidade e humidade do solo em direto para a previsão de propagação e a camada de vento."),
        ("Comunidade", "Reportes de incêndio dos utilizadores, que outros podem confirmar ou assinalar como falsos."),
    ],
    notice="A Fire é apenas informativa e não substitui os canais oficiais. Em caso de emergência, ligue <strong>112</strong>.",
    req_h="Requisitos",
    sup_h="Suporte",
    sup='<p>Dúvidas ou sugestões? Escreva para <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Não precisa de conta para ver incêndios nem receber alertas. A sua localização só sai do dispositivo quando os alertas estão ligados.</p>",
    f_privacy="Política de Privacidade", f_imprint="Aviso legal", f_all="Todas as apps",
    rights="© 2026 Walter Tengler. Todos os direitos reservados.",
    disclaimer="Dados fornecidos pela NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA e Open-Meteo. Esta app é apenas informativa e não deve ser a única fonte para decisões em emergência.",
)

REQ["el"] = ["iOS 18.6 ή νεότερο", "iPadOS 18.6 ή νεότερο", "macOS 15.6 ή νεότερο", "Android 8.0 ή νεότερο"]
T["el"] = dict(
    title="Fire — Πυρκαγιές σε όλη την Ευρώπη, ζωντανά από δορυφόρους",
    keywords="χάρτης πυρκαγιών, δασικές πυρκαγιές, ειδοποιήσεις πυρκαγιάς, NASA FIRMS, VIIRS, Copernicus EFFIS, δείκτης κινδύνου πυρκαγιάς, Ελλάδα, Ευρώπη, καπνός, εφαρμογή iPhone, εφαρμογή Android",
    description="Παρακολουθήστε τις δασικές πυρκαγιές σε όλη την Ευρώπη σε πραγματικό χρόνο με δορυφορικά δεδομένα της NASA, το Copernicus EFFIS και την Πολιτική Προστασία της Πορτογαλίας. Λάβετε ειδοποίηση όταν εντοπίζεται πυρκαγιά κοντά σας.",
    nav_screens="Οθόνες", nav_settings="Ρυθμίσεις", nav_privacy="Απόρρητο", nav_support="Υποστήριξη",
    status="NASA FIRMS · Copernicus EFFIS · ANEPC",
    h1="Οι πυρκαγιές όλης της Ευρώπης, στο κινητό σας.",
    lede="Το Fire δείχνει κάθε πυρκαγιά που εντοπίζουν οι δορυφόροι της NASA, τις επίσημες πυρκαγιές της Πολιτικής Προστασίας της Πορτογαλίας και τον κίνδυνο πυρκαγιάς σε κάθε περιοχή. Όταν ξεσπά φωτιά κοντά σας, ή κοντά σε ένα μέρος που σας ενδιαφέρει, λαμβάνετε ειδοποίηση.",
    meta="Δωρεάν · iPhone, iPad, Mac και Android · 20 γλώσσες",
    play_alt="Διαθέσιμο στο Google Play", apple_alt="Λήψη από το App Store",
    hero_alt="Χάρτης της Ευρώπης στο Fire με ενεργές πυρκαγιές και κίνδυνο πυρκαγιάς",
    step="Βήμα",
    steps=[
        ("Ορίστε την περιοχή σας", "Μια ακτίνα 5 έως 300 χλμ. γύρω από το σημείο όπου βρίσκεστε, συν μέρη της επιλογής σας, όπως ένα εξοχικό."),
        ("Οι δορυφόροι παρακολουθούν", "Οι δορυφόροι VIIRS της NASA σαρώνουν την Ευρώπη αρκετές φορές την ημέρα. Στην Πορτογαλία προστίθενται τα επίσημα δεδομένα της Πολιτικής Προστασίας."),
        ("Λάβετε την ειδοποίηση", "Μια ειδοποίηση με τη χώρα, την πηγή και την απόσταση της πυρκαγιάς, ακόμη και με κλειστή την εφαρμογή."),
    ],
    app_h="Οι οθόνες της εφαρμογής",
    app_intro="Από ένα μόνο θερμό σημείο μέχρι ολόκληρη την ήπειρο: τι βλέπουν οι δορυφόροι, πόσο επικίνδυνος είναι ο καιρός και πού μπορεί να πάει μια φωτιά.",
    screens=[
        ("fire", "Κάθε εντοπισμός, αναλυτικά", "Πού βρίσκεται, ποιος δορυφόρος και ποιο όργανο τον είδαν, πότε και πόσο έντονα καίει. Οι πυρκαγιές στην Πορτογαλία δείχνουν επίσης πυροσβέστες, οχήματα και εναέρια μέσα."),
        ("spread", "Πού μπορεί να πάει μια φωτιά", "Πρόβλεψη εξάπλωσης για 1, 3 και 6 ώρες από τον τρέχοντα άνεμο, με βέλη ανέμου σε όλο τον χάρτη."),
        ("fwi", "Ο κίνδυνος πυρκαγιάς σε κάθε περιοχή", "Ο δείκτης καιρικού κινδύνου πυρκαγιάς του Copernicus EFFIS στον χάρτη, στην επίσημη κλίμακα έξι κατηγοριών, από χαμηλό έως ακραίο."),
        ("satellite", "Πραγματικές δορυφορικές εικόνες", "Εναλλάξτε χάρτη, δορυφόρο και την προβολή νεφών της NASA για να δείτε στήλες καπνού, καμένες εκτάσεις και τον καιρό."),
        ("report", "Αναφέρετε μια φωτιά που βλέπετε", "Επιλέξτε τύπο, προσθέστε μια φωτογραφία και λίγα λόγια. Οι άλλοι μπορούν να επιβεβαιώσουν την αναφορά σας ή να τη σημειώσουν ως ψευδή."),
        ("stats", "Στατιστικά ανά χώρα", "Ενεργές πυρκαγιές, ένταση και ισχύς φωτιάς για όλη την Ευρώπη ή για μία χώρα, με την Πορτογαλία αναλυτικά."),
        ("settings", "Ειδοποιήσεις όταν η φωτιά είναι κοντά", "Ενεργοποιήστε τις ειδοποιήσεις πυρκαγιάς, ορίστε την ακτίνα και προσθέστε τα μέρη που θέλετε να παρακολουθείτε."),
        ("europe", "Όλη η Ευρώπη σε έναν χάρτη", "Κάθε θερμό σημείο που βλέπουν οι δορυφόροι, ομαδοποιημένο όταν απομακρύνετε τον χάρτη. Πατήστε ένα κουμπί δεξιά για να δείτε τι κάνει."),
    ],
    set_h="Οι ρυθμίσεις, μία προς μία",
    set_intro="Το Fire σας ειδοποιεί μόνο για την περιοχή που επιλέγετε. Εδώ είναι κάθε επιλογή της οθόνης Ρυθμίσεις και τι κάνει.",
    set_nav="Ενότητες ρυθμίσεων",
    set_alt="Ρυθμίσεις του Fire",
    sets=[
        ("logariasmos", "account", "Λογαριασμός και Κύκλος Ασφαλείας", "Δεν χρειάζεστε λογαριασμό για να βλέπετε πυρκαγιές ή να λαμβάνετε ειδοποιήσεις.", [
            ("Σύνδεση", "", "Με Apple ή Google. Χρειάζεται για να αναφέρετε πυρκαγιές, και οι σωστές αναφορές αυξάνουν τη φήμη σας."),
            ("Κύκλος Ασφαλείας", "", "Μοιραστείτε την τοποθεσία σας με οικογένεια και φίλους, δείτε τους στον χάρτη και μάθετε όταν κάποιος βρίσκεται κοντά σε πυρκαγιά."),
        ]),
        ("eidopoiiseis", "notifications", "Ειδοποιήσεις", "Ειδοποιήσεις μέσω διακομιστή για πυρκαγιές κοντά σας. Το σημείο παρακολούθησης και η ακτίνα που επιλέξατε στέλνονται στον διακομιστή μας, ώστε να λαμβάνετε ειδοποίηση ακόμη και με κλειστή την εφαρμογή.", [
            ("Ειδοποιήσεις πυρκαγιάς", "", "Ο κεντρικός διακόπτης. Στην Πορτογαλία οι ειδοποιήσεις προέρχονται από τα επίσημα δεδομένα της ANEPC· αλλού από δορυφορικούς εντοπισμούς της NASA, που πρέπει να εμφανιστούν δύο φορές πριν σταλεί ειδοποίηση."),
            ("Άδεια", "", "Δείχνει αν το τηλέφωνο επιτρέπει στο Fire να στέλνει ειδοποιήσεις, με συντόμευση για να την ενεργοποιήσετε."),
        ]),
        ("topothesies", "places", "Οι Τοποθεσίες μου και υπόμνημα χάρτη", "Παρακολουθήστε το σπίτι σας ακόμη και στις διακοπές.", [
            ("Οι Τοποθεσίες μου", "", "Προσθέστε μέρη πέρα από το σημείο όπου βρίσκεστε, όπως το σπίτι των γονιών σας ή ένα εξοχικό, το καθένα με τη δική του ακτίνα. Λαμβάνετε ειδοποιήσεις όπου κι αν είστε."),
            ("Υπόμνημα χάρτη", "", "Τι σημαίνει κάθε χρώμα και κάθε σύμβολο του χάρτη."),
        ]),
        ("aktina", "radius", "Προτιμήσεις ειδοποιήσεων", "Οι ειδοποιήσεις ενεργοποιούνται για πυρκαγιές μέσα σε αυτή την ακτίνα γύρω από το σημείο παρακολούθησής σας.", [
            ("Ακτίνα ειδοποίησης", "5 έως 300 χλμ.", "Ο κύκλος γύρω από το σημείο παρακολούθησής σας, σε βήματα των 5 χλμ."),
            ("Αυτόματη ενημέρωση τοποθεσίας", "", "Το σημείο παρακολούθησης σας ακολουθεί όταν μετακινείστε πάνω από 2 χλμ."),
            ("Ήχος ειδοποίησης", "", "Επιλέξτε τον ήχο των ειδοποιήσεων του Fire."),
        ]),
        ("elegxos", "controls", "Στοιχεία ελέγχου χάρτη", "Σύντομη αναφορά για τα κουμπιά στη δεξιά πλευρά του χάρτη.", [
            ("Η τοποθεσία μου", "", "Κεντράρει τον χάρτη εκεί όπου βρίσκεστε."),
            ("Ακτίνα ειδοποίησης", "", "Εμφανίζει ή κρύβει τον κύκλο της περιοχής ειδοποιήσεων."),
            ("Πρόβλεψη εξάπλωσης", "", "Δείχνει πώς μπορεί να εξαπλωθεί κάθε πυρκαγιά τις επόμενες ώρες, βάσει ανέμου και καιρού."),
            ("Επίπεδο ανέμου", "", "Κατεύθυνση και ταχύτητα ανέμου σε πραγματικό χρόνο στον χάρτη."),
            ("Κίνδυνος πυρκαγιάς IPMA", "Πορτογαλία", "Ο επίσημος ημερήσιος χάρτης κινδύνου πυρκαγιάς του IPMA."),
            ("Καμένη περιοχή", "", "Εκτάσεις που έχουν ήδη καεί σε πρόσφατες πυρκαγιές."),
            ("Ανανέωση", "", "Κατεβάζει ξανά αμέσως όλα τα δεδομένα πυρκαγιών."),
            ("Αναφορά πυρκαγιάς", "", "Στείλτε αναφορά για μια φωτιά που βλέπετε."),
        ]),
        ("exaplosi", "spread", "Πρόβλεψη εξάπλωσης πυρκαγιάς", "Πώς υπολογίζεται η πρόβλεψη στον χάρτη.", [
            ("Ελλειπτικό μοντέλο εξάπλωσης", "", "Βασίζεται σε δημοσιευμένη έρευνα για τις δασικές πυρκαγιές (Alexander 1985, Anderson 1983). Η φωτιά προχωρά πιο γρήγορα με τον άνεμο (μέτωπο), πιο αργά στα πλάγια και πιο αργά απ' όλα κόντρα στον άνεμο."),
            ("Σχήμα της έλλειψης", "", "Όσο πιο δυνατός ο άνεμος, τόσο πιο μακριά η έλλειψη: σχεδόν στρογγυλή σε άπνοια, μακρύ δάκρυ με δυνατό άνεμο."),
            ("Μετεωρολογικά δεδομένα", "", "Άνεμος, υγρασία και υγρασία εδάφους έρχονται ζωντανά από το Open-Meteo. Είναι εκτίμηση: μετρούν και το έδαφος και η καύσιμη ύλη."),
        ]),
        ("schetika", "about", "Σχετικά", "Από πού προέρχονται τα δεδομένα.", [
            ("Έκδοση", "", "Η εγκατεστημένη έκδοση της εφαρμογής."),
            ("Πηγές δεδομένων", "", "Σύνδεσμοι προς NASA FIRMS, Copernicus EFFIS, ANEPC και Open-Meteo."),
        ]),
    ],
    src_h="Από πού προέρχονται τα δεδομένα",
    src_intro="Δημόσιες επιστημονικές και επίσημες πηγές, που διαβάζονται αυτόματα.",
    sources=[
        ("NASA FIRMS", "Ενεργές πυρκαγιές από τους αισθητήρες VIIRS των δορυφόρων NOAA-20 και NOAA-21, συνήθως περίπου 3 ώρες μετά από κάθε διέλευση."),
        ("Copernicus EFFIS", "Το Ευρωπαϊκό Σύστημα Πληροφοριών για τις Δασικές Πυρκαγιές: ο δείκτης καιρικού κινδύνου πυρκαγιάς και οι καμένες εκτάσεις."),
        ("ANEPC", "Η Εθνική Αρχή Έκτακτης Ανάγκης και Πολιτικής Προστασίας της Πορτογαλίας: επίσημες πυρκαγιές με πυροσβέστες, οχήματα και εναέρια μέσα."),
        ("IPMA", "Το Πορτογαλικό Ινστιτούτο Θάλασσας και Ατμόσφαιρας: ο ημερήσιος χάρτης κινδύνου πυρκαγιάς για την Πορτογαλία."),
        ("Open-Meteo", "Ζωντανά δεδομένα ανέμου, υγρασίας και υγρασίας εδάφους για την πρόβλεψη εξάπλωσης και το επίπεδο ανέμου."),
        ("Κοινότητα", "Αναφορές πυρκαγιών από χρήστες, που άλλοι μπορούν να επιβεβαιώσουν ή να σημειώσουν ως ψευδείς."),
    ],
    notice="Το Fire είναι μόνο ενημερωτικό και δεν αντικαθιστά τα επίσημα κανάλια. Σε έκτακτη ανάγκη καλέστε το <strong>112</strong>.",
    req_h="Απαιτήσεις",
    sup_h="Υποστήριξη",
    sup='<p>Ερωτήσεις ή σχόλια; Γράψτε στο <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Δεν χρειάζεστε λογαριασμό για να βλέπετε πυρκαγιές ή να λαμβάνετε ειδοποιήσεις. Η τοποθεσία σας φεύγει από τη συσκευή μόνο όταν οι ειδοποιήσεις είναι ενεργές.</p>",
    f_privacy="Πολιτική απορρήτου", f_imprint="Νομικές πληροφορίες", f_all="Όλες οι εφαρμογές",
    rights="© 2026 Walter Tengler. Με την επιφύλαξη παντός δικαιώματος.",
    disclaimer="Δεδομένα από NASA FIRMS, Copernicus EFFIS, ANEPC, IPMA και Open-Meteo. Η εφαρμογή είναι μόνο ενημερωτική και δεν πρέπει να αποτελεί τη μόνη πηγή για αποφάσεις έκτακτης ανάγκης.",
)

for _l, _r in REQ.items():
    T[_l]["req"] = _r
