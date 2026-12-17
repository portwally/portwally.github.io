#!/usr/bin/env python3
"""Builds the Alerta homepage and changelog in PT, EN and DE.

    python3 Alerta/_src/build.py

Writes index.html, en.html, de.html, changelog.html, changelog-en.html and
changelog-de.html next to this folder. Edit the text here, never the generated
files. To add a release, put a new entry at the top of LOG.

Jekyll does not publish folders that start with "_", so this script stays
off the live site.
"""
from html import escape
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent

LANGS = ["pt", "en", "de"]
HOME = {"pt": "index.html", "en": "en.html", "de": "de.html"}
CHANGELOG = {"pt": "changelog.html", "en": "changelog-en.html", "de": "changelog-de.html"}

APP_STORE = "https://apps.apple.com/us/app/alerta/id6759662896"
PLAY = "https://play.google.com/store/apps/details?id=com.waltertengler.alerta"
CONTACT = "walter.tengler@gmail.com"

# Footer: every app on the site, in the same columns as the start page and the
# other app pages (since 2026-12-16). When an app joins the start page, add it
# here too, then run .github/check-footers.sh. Alerta itself is left out.
FOOTER_COLUMNS = [
    [
        ({'pt': 'Utilitários e criatividade no Mac', 'en': 'Mac utilities and creative', 'de': 'Mac-Tools und Kreatives'}, [
            ('../CyanHero/', 'CyanHero'), ('../cianodose/', 'CianoDose'), ('../Aichive/', 'Aichive'), ('../coresdoamor/', 'Cores do Amor'),
            ('../FCPXClean/', 'Render Sweep'), ('../EasyDup/', 'EasyDup'), ('../ExifEasy/', 'ExifEasy'), ('../File Vortex/', 'File Vortex'),
            ('../SlimPix/', 'SlimPix'), ('../Scanora/', 'Scanora'), ('../Adsensemonitor/', 'AdSense Monitor'), ('../Wallys Manager/', "Wally's Manager"),
            ('../Screen2Store/', 'Screen2Store'),
        ]),
        ({'pt': 'Retro no Mac', 'en': 'Retro on the Mac', 'de': 'Retro auf dem Mac'}, [
            ('../RetroTV/', 'Retro TV'), ('../RetroTube/', 'Retro Tube'), ('../RetroGraphicsConverter/', 'Retro Graphics'), ('../Bitpast/', 'BitPast'),
            ('../GSRemap/', 'GS Remap'), ('../AppleIIASCIIArt/', '1977 ASCII Art'), ('../RetroBrowse/', 'Retro Browse'), ('../EmuBuddy/', 'EmuBuddy'),
            ('../Demos/', 'IIgs Demos'),
        ]),
    ],
    [
        ({'pt': 'Portugal', 'en': 'Portugal', 'de': 'Portugal'}, [
            ('../Bomba/', 'Bomba'), ('../Comboiotreck/', 'Comboiotreck'), ('../climaviva/', 'Clima Viva'), ('../Fluvio/', 'Fluvio'),
            ('../Fugiu/', 'Fugiu!'), ('../Pibup/', 'PIBUP'), ('../CertificadoEnergetico/', 'Certificado Energético'), ('../SOSIberico/', 'SOS Ibérica'),
            ('../Cuida24/', 'Cuida24'),
        ]),
        ({'pt': 'Europa e mundo', 'en': 'Europe and global', 'de': 'Europa und weltweit'}, [
            ('../Fire/', 'Fire'), ('../EUEnergyMonitor/', 'EU Energy Monitor'), ('../Terramoto/', 'Terramoto'), ('../Bomba/abastece.html', 'Abastece'),
            ('../MissileTag/', 'Missile Tag'),
        ]),
    ],
    [
        ({'pt': 'Utilidades e planeamento', 'en': 'Utilities and planning', 'de': 'Werkzeuge und Planung'}, [
            ('../Sobrium/', 'Sobrium'), ('../emergengy-reminder/', 'Emergency Reminder'),
        ]),
        ({'pt': 'Jogos', 'en': 'Games', 'de': 'Spiele'}, [
            ('../Flipside/', 'Flipside'), ('../MilkyWaySim/', 'Milky Way Sim'),
        ]),
    ],
    [
        ({'pt': 'Apple IIgs', 'en': 'Apple IIgs', 'de': 'Apple IIgs'}, [
            ('../TheCans/', 'The Cans'), ('../64can/', 'C64Can'), ('../petcan/', 'PETCan'), ('../vic20can/', 'VIC20Can'),
            ('../zx81can/', 'ZX81Can'), ('../128Can/', 'C128Can'), ('../5200can/', '5200Can'), ('../2600Can/', '2600Can'),
            ('../GSLauncher/', 'GSLauncher'), ('../GSCommander/', 'GS Commander'), ('../MegaconvertGS/', 'MegaconvertGS'), ('../Conquer-GS/', 'Conquer GS'),
            ('../Conquer3/', 'Conquer 3: Sandstorm'), ('../Conquer4/', 'Conquer 4: Mirage'), ('../warcon/', 'WARCON'), ('../iron-front/', 'Iron Front'),
            ('../orbweaver/', 'Orbweaver'), ('../GTApple/', 'Grand Theft Apple'), ('../Terra%20Incognita/', 'Terra Incognita'), ('../Gaivota/', 'GAIVOTA'),
            ('../Theos/', 'Theos'), ('../TenthSun/', 'Tenth Sun'), ('../Hyperhaul/', 'Hyperhaul'), ('../TileTown/', 'TileTown'),
            ('../TileTown%202/', 'TileTown 2'),
        ]),
    ],
]

# ---------------------------------------------------------------------------
# Text. Values may contain HTML; they are inserted as written.
# ---------------------------------------------------------------------------
T = {
"pt": dict(
    title="Alerta - Ocorrências de Proteção Civil em Tempo Real",
    keywords="proteção civil, incêndios, acidentes, sismos, terramotos, IPMA, Portugal, alertas, emergência, bombeiros, ANEPC, fogos, reportes cidadãos, comunidade, iOS app, Android app",
    description="Acompanhe ocorrências de proteção civil e sismos em Portugal em tempo real. Receba alertas quando surgem novos eventos perto de si e reporte incidentes na sua zona.",
    nav_new="Novidades", nav_privacy="Privacidade", nav_support="Suporte", nav_screens="Ecrãs", nav_settings="Definições",
    status="Dados oficiais da ANEPC, do IPMA e da APA",
    h1="Avisos de proteção civil para a sua zona, no seu telemóvel.",
    lede="Veja todas as ocorrências da ANEPC e os sismos do IPMA num mapa em tempo real. Quando surge algo novo perto de si, ou dos locais que lhe importam, a Alerta avisa-o de imediato.",
    meta="Gratuito · iPhone, iPad, Mac e Android · 8 idiomas",
    play_badge="https://play.google.com/intl/en_us/badges/static/images/badges/pt_badge_web_generic.png",
    play_alt="Disponível no Google Play", apple_alt="Descarregar na App Store",
    hero_alt="Mapa da Alerta com as ocorrências ativas em Portugal",
    step="Passo",
    steps=[
        ("Defina a sua área", "Um raio à volta de onde está, distritos inteiros, ou locais que escolher, como a casa dos seus pais."),
        ("Escolha o que quer saber", "Incêndios, acidentes, inundações, quedas de árvores, sismos acima de uma magnitude. Só o que lhe interessa."),
        ("Receba o aviso", "Uma notificação com o tipo de ocorrência, a distância a que está e o local exato."),
    ],
    app_h="Os ecrãs da app",
    app_intro="Tudo o que a proteção civil publica, organizado para ser lido depressa, mesmo num momento de stress.",
    screens=[
        ("incident", "Cada ocorrência, em detalhe", "Onde é, desde quando, em que estado está e quantos operacionais, veículos e meios aéreos estão no local, com a cronologia desde o despacho."),
        ("legend", "Cada fase de um incêndio", "A legenda explica todas as cores e símbolos do mapa, do despacho do 1.º alerta à vigilância, e as queimas controladas com símbolo próprio."),
        ("radius", "Alertas perto de si", "Escolha o raio à volta de onde está, de 1 a 300 km, e os tipos de ocorrência de que quer ser avisado."),
        ("areas", "Siga distritos inteiros", "Receba todas as ocorrências de até cinco distritos ou comandos sub-regionais, esteja onde estiver."),
        ("report", "Reporte o que vê", "Árvore caída, estrada cortada, falta de luz: escolha o tipo, marque o local e junte uma foto. Um operador revê cada reporte."),
        ("earthquakes", "Sismos em Portugal e no mundo", "Dados do IPMA para o Continente, a Madeira e os Açores, e do USGS para o resto do mundo, com histórico de 24 horas, 7 ou 30 dias."),
        ("stats", "O país em números", "Ocorrências ativas, operacionais, veículos e meios aéreos, com gráficos de 24 horas, 30 dias ou um ano, e por tipo."),
        ("map", "Todas as ocorrências num só mapa", "Toque num botão do mapa para ver para que serve. Mantenha-o premido para voltar a ver a explicação."),
    ],
    set_h="Definições, uma a uma",
    set_intro="A Alerta só o avisa do que escolher. Aqui está cada opção do ecrã Definições e o que faz.",
    set_nav="Secções das definições",
    set_alt="Definições da Alerta",
    sets=[
        ("conta", "account", "Conta e Círculo de Segurança", "Não precisa de conta para ver o mapa nem para receber alertas.", [
            ("Iniciar sessão", "", "Com Apple ou Google. Dá-lhe um nível de reputação nos reportes, de Civil a Mítico, e é necessária para o Círculo de Segurança."),
            ("Círculo de Segurança", "", "Partilhe a sua posição com família e amigos, envie um SOS ou diga que está em segurança. Quem está no círculo é avisado se houver uma ocorrência perto de si."),
        ]),
        ("raio", "radius", "Raio de alerta", "Receba notificações de ocorrências dentro deste raio.", [
            ("Raio de alerta", "1 a 300 km", "O círculo à volta da sua posição. Tudo o que surgir lá dentro gera uma notificação."),
            ("Tipos de ocorrência", "18 tipos", "Escolha o que vê no mapa e de que é avisado: incêndios, queimas controladas, acidentes, inundações, quedas de árvores e outros. “Outros” (operações e logística) começa desligado."),
            ("Legenda do mapa", "", "Todas as cores e símbolos do mapa explicados."),
        ]),
        ("locais", "places", "Meus Locais", "Vigie a sua casa mesmo quando estiver de férias.", [
            ("Meus Locais", "", "Acrescente sítios além de onde está, como a casa dos pais ou a casa de férias. Recebe alertas para eles esteja onde estiver."),
        ]),
        ("zonas", "areas", "Alertas por zona", "Receba todas as ocorrências nos distritos ou comandos sub-regionais que segue, esteja onde estiver.", [
            ("Alertas por zona", "até 5 zonas", "Siga distritos inteiros ou comandos sub-regionais da ANEPC. Uma zona grande pode significar muitos alertas por dia: use os Tipos de ocorrência para os limitar."),
        ]),
        ("notificacoes", "notifications", "Notificações", "Enviamos o seu ponto de monitorização e raio para o nosso servidor para que receba alertas mesmo com a aplicação fechada.", [
            ("Alertas de ocorrências", "", "O interruptor principal. Desligado, a Alerta não envia nenhuma notificação de ocorrências."),
            ("Atualizar localização automaticamente", "", "A sua zona de alertas acompanha-o sempre que abre a app."),
            ("Atualizar localização em segundo plano", "", "Mantém a sua zona de alertas atualizada quando viaja, mesmo com a app fechada."),
            ("Alertas de grandes ocorrências", "", "Um aviso nacional quando uma ocorrência mobiliza muitos meios, em qualquer ponto do país: várias vezes por mês na época de incêndios."),
            ("Avisos à população", "", "Avisos oficiais da ANEPC para todo o país, como chuva forte ou perigo de incêndio. Toque no aviso para abrir o documento oficial."),
            ("Notificar relatos de utilizadores", "", "Reportes da comunidade perto de si."),
            ("Incluir polícia e radar", "", "Controlos policiais e radares de velocidade reportados por utilizadores."),
            ("Som de alerta", "", "Escolha o som das notificações da Alerta."),
        ]),
        ("sismos", "earthquakes", "Alertas de sismos", "Dados do IPMA para Portugal e do USGS para o resto do mundo.", [
            ("Alertas de sismos", "", "Ligue para ser avisado de sismos."),
            ("Magnitude mínima", "", "Só sismos a partir desta magnitude. Abaixo de M 2.5 raramente são sentidos."),
            ("Distância máxima", "1000 a 10 000 km", "Só sismos a esta distância de si. “Sem limite” inclui o mundo inteiro."),
        ]),
        ("meteo", "weather", "Avisos meteorológicos", "Fonte: MeteoAlarm, a rede dos serviços meteorológicos europeus.", [
            ("Mostrar avisos meteorológicos", "", "Mostra no mapa os avisos amarelo, laranja e vermelho em vigor."),
            ("Notificações meteorológicas", "", "Uma notificação quando é emitido um novo aviso para a sua zona."),
        ]),
        ("dados", "data", "Dados e Sobre", "De onde vêm os dados e quando foram atualizados.", [
            ("Intervalo de atualização", "120 a 900 s", "De quanto em quanto tempo o mapa vai buscar dados novos enquanto a app está aberta. Os alertas não dependem disto: chegam do servidor."),
            ("Fonte de dados e Última atualização", "", "Mostra que os dados vêm da ANEPC e há quanto tempo foram lidos. Se a ANEPC deixar de publicar, o mapa avisa."),
            ("Atualizar agora", "", "Vai buscar os dados de imediato."),
            ("Versão e Fonte de dados", "", "A versão da app e uma ligação para o site da ANEPC."),
        ]),
    ],
    src_h="De onde vêm os dados",
    src_intro="Fontes públicas e oficiais, consultadas automaticamente.",
    sources=[
        ("ANEPC", "Autoridade Nacional de Emergência e Proteção Civil. Ocorrências em todo o território, verificadas a cada 10 minutos, e os Avisos à População."),
        ("IPMA", "Instituto Português do Mar e da Atmosfera. Sismos no Continente, na Madeira e nos Açores."),
        ("USGS", "Serviço Geológico dos Estados Unidos. Sismos no resto do mundo."),
        ("APA", "Agência Portuguesa do Ambiente. Níveis dos rios e alertas de cheia nas estações hidrométricas."),
        ("MeteoAlarm", "Avisos meteorológicos oficiais da rede europeia EUMETNET."),
        ("Comunidade", "Reportes de utilizadores, moderados por operadores e sempre assinalados como tal."),
    ],
    notice="A Alerta é uma app informativa e não substitui os canais oficiais. Em caso de emergência, ligue <strong>112</strong>.",
    req_h="Requisitos",
    req=["iOS 18.0 ou posterior", "iPadOS 18.0 ou posterior", "macOS 15.0 ou posterior", "Android 8.0 ou posterior"],
    sup_h="Suporte",
    sup=f'<p>Questões ou sugestões? Escreva para <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>A Alerta usa dados oficiais da proteção civil portuguesa. A sua localização nunca sai do dispositivo sem o seu consentimento.</p>",
    f_privacy="Política de Privacidade", f_terms="Termos de Utilização", f_imprint="Aviso Legal",
    f_more="Todas as apps", f_all="Todas as apps",
    rights="© 2026 Walter Tengler. Todos os direitos reservados.",
    disclaimer="Dados fornecidos pela ANEPC, pelo IPMA, pelo USGS, pela APA e pelo MeteoAlarm. Esta app destina-se apenas a fins informativos e não deve ser utilizada como única fonte para decisões de emergência.",
    cl_title="Novidades da Alerta",
    cl_desc="O que mudou em cada versão da Alerta.",
    cl_h1="Novidades",
    cl_intro="O que mudou em cada versão da Alerta para iPhone, iPad e Mac. A versão Android recebe as mesmas funcionalidades, com numeração própria.",
    chip={"new": "Novo", "imp": "Melhorado", "fix": "Corrigido"},
),
"en": dict(
    title="Alerta — Real-Time Civil Protection Incidents",
    keywords="civil protection, fires, accidents, earthquakes, IPMA, Portugal, alerts, emergency, firefighters, ANEPC, citizen reports, community, iOS app, Android app",
    description="Track civil protection incidents and earthquakes in Portugal in real time. Get alerts when something new happens near you, and report incidents in your area.",
    nav_new="What's new", nav_privacy="Privacy", nav_support="Support", nav_screens="Screens", nav_settings="Settings",
    status="Official data from ANEPC, IPMA and APA",
    h1="Civil protection alerts for your area, on your phone.",
    lede="See every ANEPC incident and IPMA earthquake on a live map. When something new happens near you, or near the places you care about, Alerta tells you right away.",
    meta="Free · iPhone, iPad, Mac and Android · 8 languages",
    play_badge="https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png",
    play_alt="Get it on Google Play", apple_alt="Download on the App Store",
    hero_alt="Alerta map with active incidents across Portugal",
    step="Step",
    steps=[
        ("Set your area", "A radius around where you are, whole districts, or places you choose, like your parents' home."),
        ("Choose what you want to know", "Fires, accidents, floods, fallen trees, earthquakes above a magnitude. Only what matters to you."),
        ("Get the alert", "A notification with the type of incident, how far away it is and exactly where."),
    ],
    app_h="The app's screens",
    app_intro="Everything civil protection publishes, laid out to be read quickly, even under stress.",
    screens=[
        ("incident", "Every incident, in detail", "Where it is, since when, what state it's in and how many personnel, vehicles and aircraft are on the scene, with a timeline since dispatch."),
        ("legend", "Every stage of a fire", "The legend explains every colour and symbol on the map, from the first-alert dispatch to observation, and controlled burns with their own symbol."),
        ("radius", "Alerts near you", "Choose the radius around where you are, from 1 to 300 km, and which incident types you want to hear about."),
        ("areas", "Follow whole districts", "Get every incident in up to five districts or sub-regional commands, wherever you are."),
        ("report", "Report what you see", "A fallen tree, a blocked road, a power cut: pick the type, mark the spot and add a photo. An operator reviews every report."),
        ("earthquakes", "Earthquakes in Portugal and worldwide", "IPMA data for mainland Portugal, Madeira and the Azores, and USGS data for the rest of the world, with history for 24 hours, 7 or 30 days."),
        ("stats", "The country in numbers", "Active incidents, personnel, vehicles and aircraft, with charts for 24 hours, 30 days or a year, and by type."),
        ("map", "Every incident on one map", "Tap a map button to see what it does. Press and hold it to see the explanation again."),
    ],
    set_h="Settings, one by one",
    set_intro="Alerta only tells you about what you choose. Here is every option on the Settings screen and what it does.",
    set_nav="Settings sections",
    set_alt="Alerta settings",
    sets=[
        ("account", "account", "Account and Safety Circle", "You don't need an account to see the map or to get alerts.", [
            ("Sign in", "", "With Apple or Google. It gives you a reputation level for your reports, from Civilian to Mythic, and you need it for the Safety Circle."),
            ("Safety Circle", "", "Share your location with family and friends, send an SOS or tell them you're safe. People in your circle are told when there is an incident near you."),
        ]),
        ("radius", "radius", "Alert radius", "Receive notifications for incidents within this radius.", [
            ("Alert radius", "1 to 300 km", "The circle around your location. Anything that appears inside it sends a notification."),
            ("Occurrence types", "18 types", "Choose what you see on the map and what you're alerted about: fires, controlled burns, accidents, floods, fallen trees and more. “Other” (operations and logistics) starts switched off."),
            ("Map legend", "", "Every colour and symbol on the map explained."),
        ]),
        ("places", "places", "My Places", "Keep watching your home even while you're on holiday.", [
            ("My Places", "", "Add places other than where you are, like your parents' home or a holiday house. You get alerts for them wherever you are."),
        ]),
        ("areas", "areas", "Area alerts", "Get every occurrence in the districts or sub-regional commands you follow, wherever you are.", [
            ("Area alerts", "up to 5 areas", "Follow whole districts or ANEPC sub-regional commands. A large area can mean many alerts a day: use Occurrence types to limit them."),
        ]),
        ("notifications", "notifications", "Notifications", "We send your monitoring point and radius to our server so you receive alerts even when the app is closed.", [
            ("Incident alerts", "", "The main switch. When it's off, Alerta sends no incident notifications at all."),
            ("Auto-update my location", "", "Your alert area follows you whenever you open the app."),
            ("Update my location in the background", "", "Keeps your alert area up to date while you travel, even when the app is closed."),
            ("Major incident alerts", "", "A nationwide alert when an incident draws a large response, anywhere in the country: several times a month during fire season."),
            ("Warnings to the population", "", "Official ANEPC warnings for the whole country, such as heavy rain or fire danger. Tap a warning to open the official document."),
            ("Push citizen reports", "", "Community reports near you."),
            ("Include police & radar", "", "Police checkpoints and speed radars reported by users."),
            ("Alert sound", "", "Choose the sound of Alerta's notifications."),
        ]),
        ("earthquakes", "earthquakes", "Earthquake alerts", "IPMA data for Portugal and USGS data for the rest of the world.", [
            ("Earthquake alerts", "", "Switch on to be alerted about earthquakes."),
            ("Minimum magnitude", "", "Only earthquakes from this magnitude up. Anything weaker than M 2.5 is rarely felt."),
            ("Max distance", "1000 to 10,000 km", "Only earthquakes within this distance of you. “Off” includes the whole world."),
        ]),
        ("weather", "weather", "Weather warnings", "Source: MeteoAlarm, the network of Europe's weather services.", [
            ("Show weather warnings", "", "Shows the yellow, orange and red warnings in force on the map."),
            ("Weather notifications", "", "A notification when a new warning is issued for your area."),
        ]),
        ("data", "data", "Data and About", "Where the data comes from and when it was last updated.", [
            ("Refresh interval", "120 to 900 s", "How often the map fetches new data while the app is open. Alerts don't depend on it: they come from the server."),
            ("Data source and Last updated", "", "Shows that the data comes from ANEPC and how long ago it was read. If ANEPC stops publishing, the map tells you."),
            ("Refresh now", "", "Fetches the data straight away."),
            ("Version and Data provider", "", "The app's version and a link to the ANEPC website."),
        ]),
    ],
    src_h="Where the data comes from",
    src_intro="Public, official sources, checked automatically.",
    sources=[
        ("ANEPC", "Portugal's National Authority for Emergency and Civil Protection. Incidents nationwide, checked every 10 minutes, and the Warnings to the Population."),
        ("IPMA", "Portuguese Institute for Sea and Atmosphere. Earthquakes in mainland Portugal, Madeira and the Azores."),
        ("USGS", "United States Geological Survey. Earthquakes in the rest of the world."),
        ("APA", "Portuguese Environment Agency. River levels and flood alerts at the gauging stations."),
        ("MeteoAlarm", "Official weather warnings from the European EUMETNET network."),
        ("Community", "Reports from users, moderated by operators and always marked as such."),
    ],
    notice="Alerta is for information only and does not replace official channels. In an emergency, call <strong>112</strong>.",
    req_h="Requirements",
    req=["iOS 18.0 or later", "iPadOS 18.0 or later", "macOS 15.0 or later", "Android 8.0 or later"],
    sup_h="Support",
    sup=f'<p>Questions or feedback? Email <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Alerta uses official data from Portuguese civil protection. Your location never leaves your device without your consent.</p>",
    f_privacy="Privacy Policy", f_terms="Terms of Use", f_imprint="Imprint",
    f_more="All apps", f_all="All apps",
    rights="© 2026 Walter Tengler. All rights reserved.",
    disclaimer="Data provided by ANEPC, IPMA, USGS, APA and MeteoAlarm. This app is for information only and should not be used as the only source for emergency decisions.",
    cl_title="What's New in Alerta",
    cl_desc="What changed in each version of Alerta.",
    cl_h1="What's new",
    cl_intro="What changed in each version of Alerta for iPhone, iPad and Mac. The Android version gets the same features, with its own version numbers.",
    chip={"new": "New", "imp": "Improved", "fix": "Fixed"},
),
"de": dict(
    title="Alerta — Zivilschutz-Vorfälle in Echtzeit",
    keywords="Zivilschutz, Brände, Unfälle, Erdbeben, IPMA, Portugal, Warnungen, Notfall, Feuerwehr, ANEPC, Bürgermeldungen, Community, iOS-App, Android-App",
    description="Verfolgen Sie Zivilschutz-Vorfälle und Erdbeben in Portugal in Echtzeit. Erhalten Sie Warnungen, wenn in Ihrer Nähe etwas passiert, und melden Sie Vorfälle in Ihrer Umgebung.",
    nav_new="Neuigkeiten", nav_privacy="Datenschutz", nav_support="Support", nav_screens="Bildschirme", nav_settings="Einstellungen",
    status="Offizielle Daten von ANEPC, IPMA und APA",
    h1="Zivilschutz-Warnungen für Ihre Gegend, auf Ihrem Handy.",
    lede="Sehen Sie alle Einsätze der ANEPC und alle Erdbeben des IPMA auf einer Live-Karte. Wenn in Ihrer Nähe oder an Orten, die Ihnen wichtig sind, etwas passiert, warnt Alerta Sie sofort.",
    meta="Kostenlos · iPhone, iPad, Mac und Android · 8 Sprachen",
    play_badge="https://play.google.com/intl/en_us/badges/static/images/badges/de_badge_web_generic.png",
    play_alt="Jetzt bei Google Play", apple_alt="Laden im App Store",
    hero_alt="Alerta-Karte mit aktiven Einsätzen in Portugal",
    step="Schritt",
    steps=[
        ("Gebiet festlegen", "Ein Radius um Ihren Standort, ganze Distrikte oder Orte Ihrer Wahl, etwa das Haus Ihrer Eltern."),
        ("Auswählen, was Sie wissen wollen", "Brände, Unfälle, Überschwemmungen, umgestürzte Bäume, Erdbeben ab einer Magnitude. Nur was Sie betrifft."),
        ("Warnung erhalten", "Eine Mitteilung mit der Art des Einsatzes, der Entfernung und dem genauen Ort."),
    ],
    app_h="Die Bildschirme der App",
    app_intro="Alles, was der Zivilschutz veröffentlicht, so aufbereitet, dass man es auch unter Stress schnell erfasst.",
    screens=[
        ("incident", "Jeder Einsatz im Detail", "Wo, seit wann, in welchem Stadium und wie viele Einsatzkräfte, Fahrzeuge und Luftfahrzeuge vor Ort sind, mit dem Verlauf seit der Alarmierung."),
        ("legend", "Jede Phase eines Brandes", "Die Legende erklärt alle Farben und Symbole der Karte, von der Erstalarmierung bis zur Überwachung, und kontrollierte Abbrennungen mit eigenem Symbol."),
        ("radius", "Warnungen in Ihrer Nähe", "Wählen Sie den Radius um Ihren Standort, von 1 bis 300 km, und die Ereignistypen, vor denen Sie gewarnt werden wollen."),
        ("areas", "Ganze Distrikte verfolgen", "Erhalten Sie alle Einsätze in bis zu fünf Distrikten oder Unterregionalkommandos, egal wo Sie sind."),
        ("report", "Melden, was Sie sehen", "Ein umgestürzter Baum, eine gesperrte Straße, ein Stromausfall: Typ wählen, Ort markieren, Foto anhängen. Jede Meldung wird von einem Moderator geprüft."),
        ("earthquakes", "Erdbeben in Portugal und weltweit", "IPMA-Daten für das Festland, Madeira und die Azoren, dazu USGS-Daten für den Rest der Welt, mit Verlauf über 24 Stunden, 7 oder 30 Tage."),
        ("stats", "Das Land in Zahlen", "Aktive Einsätze, Einsatzkräfte, Fahrzeuge und Luftfahrzeuge, mit Diagrammen für 24 Stunden, 30 Tage oder ein Jahr, auch nach Typ."),
        ("map", "Alle Einsätze auf einer Karte", "Tippen Sie auf einen Kartenknopf, um zu sehen, wofür er ist. Halten Sie ihn gedrückt, um die Erklärung erneut zu sehen."),
    ],
    set_h="Die Einstellungen, eine nach der anderen",
    set_intro="Alerta warnt Sie nur vor dem, was Sie auswählen. Hier ist jede Option des Einstellungen-Bildschirms und was sie bewirkt.",
    set_nav="Abschnitte der Einstellungen",
    set_alt="Alerta-Einstellungen",
    sets=[
        ("konto", "account", "Konto und Sicherheitskreis", "Für die Karte und die Warnungen brauchen Sie kein Konto.", [
            ("Anmelden", "", "Mit Apple oder Google. Damit erhalten Sie eine Reputationsstufe für Ihre Meldungen, von Zivilist bis Mythisch, und Sie brauchen es für den Sicherheitskreis."),
            ("Sicherheitskreis", "", "Teilen Sie Ihren Standort mit Familie und Freunden, senden Sie ein SOS oder melden Sie, dass Sie in Sicherheit sind. Ihr Kreis erfährt es, wenn es in Ihrer Nähe einen Einsatz gibt."),
        ]),
        ("radius", "radius", "Alarmradius", "Benachrichtigungen für Vorfälle in diesem Radius erhalten.", [
            ("Alarmradius", "1 bis 300 km", "Der Kreis um Ihren Standort. Alles, was darin auftaucht, löst eine Benachrichtigung aus."),
            ("Ereignistypen", "18 Typen", "Wählen Sie, was Sie auf der Karte sehen und wovor Sie gewarnt werden: Brände, kontrollierte Abbrennungen, Unfälle, Überschwemmungen, umgestürzte Bäume und mehr. „Sonstige“ (Einsatzlogistik) ist anfangs ausgeschaltet."),
            ("Kartenlegende", "", "Alle Farben und Symbole der Karte erklärt."),
        ]),
        ("orte", "places", "Meine Orte", "Behalten Sie Ihr Zuhause auch im Urlaub im Blick.", [
            ("Meine Orte", "", "Fügen Sie Orte außer Ihrem Standort hinzu, etwa das Haus der Eltern oder die Ferienwohnung. Sie erhalten Warnungen für diese Orte, egal wo Sie sind."),
        ]),
        ("gebiete", "areas", "Gebietsalarme", "Erhalten Sie alle Ereignisse in den Distrikten oder Unterregionalkommandos, denen Sie folgen, egal wo Sie sind.", [
            ("Gebietsalarme", "bis zu 5 Gebiete", "Folgen Sie ganzen Distrikten oder Unterregionalkommandos der ANEPC. Ein großes Gebiet kann viele Warnungen am Tag bedeuten: Begrenzen Sie sie mit den Ereignistypen."),
        ]),
        ("benachrichtigungen", "notifications", "Benachrichtigungen", "Wir senden Ihren Standort und den Radius an unseren Server, damit Sie Warnungen auch bei geschlossener App erhalten.", [
            ("Einsatzwarnungen", "", "Der Hauptschalter. Ausgeschaltet sendet Alerta keine Einsatzbenachrichtigungen."),
            ("Standort automatisch aktualisieren", "", "Ihr Warngebiet folgt Ihnen, sobald Sie die App öffnen."),
            ("Standort im Hintergrund aktualisieren", "", "Hält Ihr Warngebiet auf Reisen aktuell, auch wenn die App geschlossen ist."),
            ("Warnungen bei Großschadenslagen", "", "Eine landesweite Warnung, wenn ein Einsatz sehr viele Kräfte bindet, egal wo im Land: in der Waldbrandsaison mehrmals im Monat."),
            ("Warnungen an die Bevölkerung", "", "Offizielle Warnungen der ANEPC für das ganze Land, etwa bei Starkregen oder Waldbrandgefahr. Tippen Sie auf eine Warnung, um das offizielle Dokument zu öffnen."),
            ("Bürgermeldungen pushen", "", "Meldungen der Community in Ihrer Nähe."),
            ("Polizei & Radar einbeziehen", "", "Von Nutzern gemeldete Polizeikontrollen und Radarfallen."),
            ("Alarmton", "", "Wählen Sie den Ton der Alerta-Benachrichtigungen."),
        ]),
        ("erdbeben", "earthquakes", "Erdbeben-Warnungen", "IPMA-Daten für Portugal und USGS-Daten für den Rest der Welt.", [
            ("Erdbeben-Warnungen", "", "Einschalten, um vor Erdbeben gewarnt zu werden."),
            ("Mindestmagnitude", "", "Nur Erdbeben ab dieser Magnitude. Beben unter M 2.5 sind selten spürbar."),
            ("Maximale Entfernung", "1000 bis 10 000 km", "Nur Erdbeben innerhalb dieser Entfernung. „Kein Limit“ schließt die ganze Welt ein."),
        ]),
        ("wetter", "weather", "Wetterwarnungen", "Quelle: MeteoAlarm, das Netz der europäischen Wetterdienste.", [
            ("Wetterwarnungen anzeigen", "", "Zeigt die geltenden gelben, orangen und roten Warnungen auf der Karte."),
            ("Wetterbenachrichtigungen", "", "Eine Benachrichtigung, wenn für Ihre Gegend eine neue Warnung herausgegeben wird."),
        ]),
        ("daten", "data", "Daten und Über", "Woher die Daten kommen und wann sie zuletzt aktualisiert wurden.", [
            ("Aktualisierungsintervall", "120 bis 900 s", "Wie oft die Karte neue Daten holt, während die App geöffnet ist. Die Warnungen hängen nicht davon ab: Sie kommen vom Server."),
            ("Datenquelle und Zuletzt aktualisiert", "", "Zeigt, dass die Daten von der ANEPC stammen und wie alt sie sind. Veröffentlicht die ANEPC nichts mehr, weist die Karte darauf hin."),
            ("Jetzt aktualisieren", "", "Holt die Daten sofort."),
            ("Version und Datenanbieter", "", "Die Version der App und ein Link zur Website der ANEPC."),
        ]),
    ],
    src_h="Woher die Daten kommen",
    src_intro="Öffentliche, offizielle Quellen, automatisch abgefragt.",
    sources=[
        ("ANEPC", "Portugals nationale Behörde für Notfälle und Zivilschutz. Einsätze im ganzen Land, alle 10 Minuten abgefragt, und die Warnungen an die Bevölkerung."),
        ("IPMA", "Portugiesisches Institut für Meer und Atmosphäre. Erdbeben auf dem Festland, auf Madeira und den Azoren."),
        ("USGS", "Geologischer Dienst der USA. Erdbeben im Rest der Welt."),
        ("APA", "Portugiesische Umweltagentur. Flusspegel und Hochwasseralarme an den Messstationen."),
        ("MeteoAlarm", "Offizielle Wetterwarnungen des europäischen Netzes EUMETNET."),
        ("Community", "Meldungen von Nutzern, von Moderatoren geprüft und immer als solche gekennzeichnet."),
    ],
    notice="Alerta dient nur zur Information und ersetzt keine offiziellen Kanäle. Im Notfall wählen Sie die <strong>112</strong>.",
    req_h="Voraussetzungen",
    req=["iOS 18.0 oder neuer", "iPadOS 18.0 oder neuer", "macOS 15.0 oder neuer", "Android 8.0 oder neuer"],
    sup_h="Support",
    sup=f'<p>Fragen oder Feedback? Schreiben Sie an <a href="mailto:{CONTACT}">{CONTACT}</a>.</p>'
        "<p>Alerta nutzt offizielle Daten des portugiesischen Zivilschutzes. Ihr Standort verlässt das Gerät nie ohne Ihre Zustimmung.</p>",
    f_privacy="Datenschutzerklärung", f_terms="Nutzungsbedingungen", f_imprint="Impressum",
    f_more="Alle Apps", f_all="Alle Apps",
    rights="© 2026 Walter Tengler. Alle Rechte vorbehalten.",
    disclaimer="Daten von ANEPC, IPMA, USGS, APA und MeteoAlarm. Diese App dient nur zur Information und sollte nicht die einzige Grundlage für Entscheidungen im Notfall sein.",
    cl_title="Neuigkeiten in Alerta",
    cl_desc="Was sich in jeder Version von Alerta geändert hat.",
    cl_h1="Neuigkeiten",
    cl_intro="Was sich in jeder Version von Alerta für iPhone, iPad und Mac geändert hat. Die Android-Version erhält dieselben Funktionen, mit eigener Versionsnummer.",
    chip={"new": "Neu", "imp": "Verbessert", "fix": "Behoben"},
),
}

# ---------------------------------------------------------------------------
# Changelog, newest first. Each item: (kind, {lang: text}); kind is new/imp/fix.
# Version labels that are words (Summer, Spring, Launch) group older releases.
# ---------------------------------------------------------------------------
LOG = [
    dict(v={"pt": "4.3", "en": "4.3", "de": "4.3"},
         d={"pt": "novembro 2026", "en": "November 2026", "de": "November 2026"},
         t={"pt": "Alertas que o acompanham", "en": "Alerts that follow you", "de": "Warnungen, die Ihnen folgen"},
         items=[
            ("new", {"pt": "Opcional: a Alerta mantém a sua zona de alertas atualizada em segundo plano, mesmo com a app fechada, para quando viaja.",
                     "en": "Optional: Alerta keeps your alert area up to date in the background, even with the app closed, for when you travel.",
                     "de": "Optional: Alerta hält Ihr Warngebiet im Hintergrund aktuell, auch bei geschlossener App, damit es Sie auf Reisen begleitet."}),
            ("new", {"pt": "Aviso no mapa quando os dados da ANEPC têm mais de uma hora.",
                     "en": "A notice on the map when ANEPC data is more than an hour old.",
                     "de": "Ein Hinweis auf der Karte, wenn die ANEPC-Daten älter als eine Stunde sind."}),
            ("new", {"pt": "Pergunta de confirmação antes de fechar um reporte.",
                     "en": "A confirmation before you close a report.",
                     "de": "Eine Rückfrage, bevor Sie eine Meldung schließen."}),
            ("new", {"pt": "Escolhas de privacidade para anúncios, nos países onde a lei as exige.",
                     "en": "Privacy choices for ads, in the countries where the law requires them.",
                     "de": "Datenschutz-Einstellungen für Werbung in den Ländern, in denen das Gesetz sie verlangt."}),
         ]),
    dict(v={"pt": "4.2", "en": "4.2", "de": "4.2"},
         d={"pt": "16 de outubro de 2026", "en": "16 October 2026", "de": "16. Oktober 2026"},
         t={"pt": "Legenda do mapa", "en": "Map legend", "de": "Kartenlegende"},
         items=[
            ("new", {"pt": "Uma legenda explica todas as cores e símbolos do mapa.",
                     "en": "A legend explains every colour and symbol on the map.",
                     "de": "Eine Legende erklärt alle Farben und Symbole der Karte."}),
            ("imp", {"pt": "O mapa de sismos abre centrado na sua posição.",
                     "en": "The earthquake map opens centred on your location.",
                     "de": "Die Erdbebenkarte öffnet sich zentriert auf Ihren Standort."}),
         ]),
    dict(v={"pt": "4.1", "en": "4.1", "de": "4.1"},
         d={"pt": "14 de outubro de 2026", "en": "14 October 2026", "de": "14. Oktober 2026"},
         t={"pt": "Queimas controladas", "en": "Controlled burns", "de": "Kontrollierte Abbrennungen"},
         items=[
            ("new", {"pt": "Queimas e queimadas aparecem como tipo próprio, separadas dos incêndios.",
                     "en": "Controlled and agricultural burns are their own type, separate from fires.",
                     "de": "Kontrollierte und landwirtschaftliche Abbrennungen sind ein eigener Typ, getrennt von Bränden."}),
            ("imp", {"pt": "Os botões do mapa abrem as opções para o lado, sem tapar o mapa.",
                     "en": "Map buttons open their options to the side, so they don't cover the map.",
                     "de": "Die Kartenknöpfe öffnen ihre Optionen seitlich und verdecken die Karte nicht mehr."}),
         ]),
    dict(v={"pt": "4.0.2", "en": "4.0.2", "de": "4.0.2"},
         d={"pt": "6 de outubro de 2026", "en": "6 October 2026", "de": "6. Oktober 2026"},
         t={"pt": "Ajuda nos controlos do mapa", "en": "Help for map controls", "de": "Hilfe zu den Kartenknöpfen"},
         items=[
            ("imp", {"pt": "Ao primeiro toque, ou com um toque longo, cada botão do mapa explica o que faz.",
                     "en": "On first tap, or with a long press, each map button explains what it does.",
                     "de": "Beim ersten Tippen oder bei langem Drücken erklärt jeder Kartenknopf, was er tut."}),
         ]),
    dict(v={"pt": "4.0.1", "en": "4.0.1", "de": "4.0.1"},
         d={"pt": "22 de setembro de 2026", "en": "22 September 2026", "de": "22. September 2026"},
         t={"pt": "Menos ruído", "en": "Less noise", "de": "Weniger Rauschen"},
         items=[
            ("imp", {"pt": "Rescaldos passam a tipo próprio, desligado por defeito.",
                     "en": "Fire mop-up is now its own type, off by default.",
                     "de": "Nachlöscharbeiten sind ein eigener Typ, standardmäßig ausgeblendet."}),
            ("imp", {"pt": "O tipo “Outro” fica escondido por defeito.",
                     "en": "The “Other” type is hidden by default.",
                     "de": "Der Typ „Sonstiges“ ist standardmäßig ausgeblendet."}),
            ("imp", {"pt": "Alertas de polícia e radar ligados por defeito.",
                     "en": "Police and speed camera alerts are on by default.",
                     "de": "Warnungen zu Polizei und Radarkontrollen sind standardmäßig an."}),
         ]),
    dict(v={"pt": "4.0", "en": "4.0", "de": "4.0"},
         d={"pt": "16 de setembro de 2026", "en": "16 September 2026", "de": "16. September 2026"},
         t={"pt": "Alertas por zona e grandes ocorrências", "en": "Area alerts and major incidents", "de": "Gebietsalarme und Großeinsätze"},
         items=[
            ("new", {"pt": "Siga distritos inteiros ou comandos sub-regionais da ANEPC, além do seu raio.",
                     "en": "Follow whole districts or ANEPC sub-regional commands, as well as your radius.",
                     "de": "Folgen Sie ganzen Distrikten oder Unterregionalkommandos der ANEPC, zusätzlich zu Ihrem Radius."}),
            ("new", {"pt": "Alerta nacional para grandes ocorrências, que pode desativar nas Definições.",
                     "en": "A nationwide alert for major incidents, which you can turn off in Settings.",
                     "de": "Eine landesweite Warnung bei Großeinsätzen, abschaltbar in den Einstellungen."}),
            ("new", {"pt": "Um olho assinala ocorrências em vigilância.",
                     "en": "An eye marks incidents under observation.",
                     "de": "Ein Auge kennzeichnet Einsätze unter Beobachtung."}),
            ("imp", {"pt": "Nível de gravidade em vez do código de estado da ANEPC, e incêndios com as cores de estado habituais.",
                     "en": "A severity level instead of ANEPC's status code, and fires in the familiar status colours.",
                     "de": "Ein Schweregrad statt des ANEPC-Statuscodes, und Brände in den gewohnten Statusfarben."}),
            ("fix", {"pt": "Estados de ocorrência que às vezes apareciam com o nome errado.",
                     "en": "Incident statuses that sometimes showed the wrong name.",
                     "de": "Einsatzstatus, die manchmal falsch benannt waren."}),
         ]),
    dict(v={"pt": "3.5.2", "en": "3.5.2", "de": "3.5.2"},
         d={"pt": "12 de agosto de 2026", "en": "12 August 2026", "de": "12. August 2026"},
         t={"pt": "Escolha o que vê", "en": "Choose what you see", "de": "Wählen Sie, was Sie sehen"},
         items=[
            ("new", {"pt": "Escolha que tipos de ocorrência vê no mapa e de quais recebe alertas.",
                     "en": "Choose which incident types you see on the map and which ones alert you.",
                     "de": "Wählen Sie, welche Einsatztypen Sie auf der Karte sehen und bei welchen Sie gewarnt werden."}),
            ("fix", {"pt": "Alertas antigos já não se repetem ao abrir a app.",
                     "en": "Old alerts no longer repeat when you open the app.",
                     "de": "Alte Warnungen wiederholen sich beim Öffnen der App nicht mehr."}),
         ]),
    dict(v={"pt": "Verão", "en": "Summer", "de": "Sommer"},
         d={"pt": "julho de 2026", "en": "July 2026", "de": "Juli 2026"},
         t={"pt": "Mais idiomas e Meus Locais", "en": "More languages and My Places", "de": "Mehr Sprachen und Meine Orte"},
         items=[
            ("new", {"pt": "Espanhol, francês, italiano, polaco e neerlandês, além de português, inglês e alemão.",
                     "en": "Spanish, French, Italian, Polish and Dutch, alongside Portuguese, English and German.",
                     "de": "Spanisch, Französisch, Italienisch, Polnisch und Niederländisch, zusätzlich zu Portugiesisch, Englisch und Deutsch."}),
            ("new", {"pt": "Meus Locais: receba alertas para a casa dos seus pais ou a sua aldeia.",
                     "en": "My Places: get alerts for your parents' home or your village.",
                     "de": "Meine Orte: Warnungen für das Haus Ihrer Eltern oder Ihr Dorf."}),
            ("imp", {"pt": "O tamanho dos ícones reflete os meios no terreno.",
                     "en": "Icon size reflects the resources on the ground.",
                     "de": "Die Symbolgröße zeigt, wie viele Kräfte vor Ort sind."}),
            ("fix", {"pt": "Reportes de outros utilizadores que não apareciam no mapa.",
                     "en": "Reports from other users that didn't appear on the map.",
                     "de": "Meldungen anderer Nutzer, die nicht auf der Karte erschienen."}),
         ]),
    dict(v={"pt": "Primavera", "en": "Spring", "de": "Frühling"},
         d={"pt": "abril e maio de 2026", "en": "April and May 2026", "de": "April und Mai 2026"},
         t={"pt": "Reportes da comunidade", "en": "Community reports", "de": "Bürgermeldungen"},
         items=[
            ("new", {"pt": "Reporte incidentes com foto, com 10 níveis de reputação, de Civil a Mítico.",
                     "en": "Report incidents with a photo, with 10 reputation levels from Civilian to Mythic.",
                     "de": "Melden Sie Vorfälle mit Foto, mit 10 Reputationsstufen von Zivilist bis Mythisch."}),
            ("new", {"pt": "Círculo de Segurança: partilhe a sua posição com família e amigos.",
                     "en": "Safety Circle: share your location with family and friends.",
                     "de": "Sicherheitskreis: Teilen Sie Ihren Standort mit Familie und Freunden."}),
            ("new", {"pt": "Histórico de sismos de 7 e 30 dias, mais estatísticas e estatísticas por distrito.",
                     "en": "7- and 30-day earthquake history, more statistics and statistics by district.",
                     "de": "Erdbebenverlauf über 7 und 30 Tage, mehr Statistiken und Statistiken nach Distrikt."}),
            ("imp", {"pt": "Dados lidos diretamente da ANEPC.",
                     "en": "Data read directly from ANEPC.",
                     "de": "Daten direkt von der ANEPC."}),
         ]),
    dict(v={"pt": "Lançamento", "en": "Launch", "de": "Start"},
         d={"pt": "fevereiro de 2026", "en": "February 2026", "de": "Februar 2026"},
         t={"pt": "A primeira versão", "en": "The first version", "de": "Die erste Version"},
         items=[
            ("new", {"pt": "Mapa de ocorrências em tempo real, estatísticas com histórico e avisos meteorológicos.",
                     "en": "A live incident map, statistics with history, and weather warnings.",
                     "de": "Eine Live-Karte der Einsätze, Statistiken mit Verlauf und Wetterwarnungen."}),
         ]),
]

# ---------------------------------------------------------------------------
# Templates
# ---------------------------------------------------------------------------
SHIELD = ('<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 4 6.5v9C4 23 9.3 28.4 16 30c6.7-1.6 12-7 12-14.5v-9L16 2z" fill="#e8552b"/>'
          '<path d="M16 9c2.6 3 4 5 4 7.5a4 4 0 0 1-8 0c0-1.4.6-2.4 1.5-3.4.2 1.3.9 2 1.7 2.2-.3-2.2.1-4.3.8-6.3z" fill="#fff"/></svg>')
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Public+Sans:wght@600;700;800&display=swap">')
# Small line icons for the settings headings, keyed by the screenshot name.
_I = '<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">{}</svg></span>'
_S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
SET_ICONS = {
    "account": _I.format(f'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" {_S}/>'),
    "radius": _I.format(f'<circle cx="12" cy="12" r="8" {_S} stroke-dasharray="3 3"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'),
    "places": _I.format(f'<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" {_S}/><circle cx="12" cy="11" r="2" fill="currentColor"/>'),
    "areas": _I.format(f'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z M9 4v14 M15 6v14" {_S}/>'),
    "notifications": _I.format(f'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4Zm4 4h4" {_S}/>'),
    "earthquakes": _I.format(f'<path d="M2 12h4l2-6 4 12 3-9 2 3h5" {_S}/>'),
    "weather": _I.format(f'<path d="M7 17h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 17Z" {_S}/>'),
    "data": _I.format(f'<path d="M4 20a8 8 0 0 1 16 0M8 20a4 4 0 0 1 8 0" {_S}/><circle cx="12" cy="20" r="1.5" fill="currentColor"/>'),
}
HTML_LANG = {"pt": "pt", "en": "en", "de": "de"}
# Absolute base for share previews (Facebook, WhatsApp, X...): og:image must be absolute.
SITE = "https://portwally.com/Alerta/"
OG_LOCALE = {"pt": "pt_PT", "en": "en_GB", "de": "de_DE"}


def head(lang, title, description, pages, keywords=None):
    alt = "\n".join(f'    <link rel="alternate" hreflang="{l}" href="{pages[l]}">' for l in LANGS)
    kw = f'\n    <meta name="keywords" content="{escape(keywords)}">' if keywords else ""
    return f"""<!DOCTYPE html>
<html lang="{HTML_LANG[lang]}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<link rel="canonical" href="{SITE}{'' if pages[lang] == 'index.html' else pages[lang]}">
    <title>{escape(title)}</title>{kw}
    <meta name="description" content="{escape(description)}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Alerta">
    <meta property="og:title" content="{escape(title)}">
    <meta property="og:description" content="{escape(description)}">
    <meta property="og:url" content="{SITE}{pages[lang]}">
    <meta property="og:locale" content="{OG_LOCALE[lang]}">
    <meta property="og:image" content="{SITE}share-{lang}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="Alerta">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="{SITE}share-{lang}.jpg">
    <meta name="theme-color" content="#14213d">
    {FONTS}
    <link rel="stylesheet" href="site.css">
    <link rel="icon" type="image/png" href="Alerta Banner Hero.png">
{alt}
    <script data-goatcounter="https://portwally.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>"""


def header(lang, pages, current):
    t = T[lang]
    langs = " · ".join(f"<strong>{l.upper()}</strong>" if l == lang else f'<a href="{pages[l]}" hreflang="{l}">{l.upper()}</a>'
                       for l in LANGS)
    cur = ' aria-current="page"'
    return f"""
    <div class="tape" role="presentation"></div>
    <header class="wrap top">
        <a class="brand" href="{HOME[lang]}">{SHIELD}Alerta</a>
        <nav>
            <a href="{HOME[lang]}#screens">{t['nav_screens']}</a>
            <a href="{HOME[lang]}#settings">{t['nav_settings']}</a>
            <a href="{CHANGELOG[lang]}"{cur if current == 'changelog' else ''}>{t['nav_new']}</a>
            <a href="privacy.html">{t['nav_privacy']}</a>
            <a href="{HOME[lang]}#support">{t['nav_support']}</a>
            <span class="lang">{langs}</span>
        </nav>
    </header>"""


def footer(lang):
    t = T[lang]
    cols = []
    for col in FOOTER_COLUMNS:
        groups = "\n".join(
            f'                    <h4>{escape(h[lang])}</h4>\n                    <p>' + "".join(f'<a href="{u}">{escape(n)}</a>' for u, n in links) + "</p>"
            for h, links in col)
        cols.append(f"                <div>\n{groups}\n                </div>")
    return f"""
    <footer>
        <div class="wrap">
            <nav class="fcols" aria-label="{t['f_more']}">
{chr(10).join(cols)}
            </nav>
            <div class="fbottom">
                <div><a href="{CHANGELOG[lang]}">{t['nav_new']}</a><a href="{HOME[lang]}#support">{t['nav_support']}</a><a href="privacy.html">{t['f_privacy']}</a><a href="terms.html">{t['f_terms']}</a><a href="imprint.html">{t['f_imprint']}</a><a href="../">{t['f_all']}</a></div>
                <div>{t['rights']}</div>
            </div>
            <p class="disclaimer">{t['disclaimer']}</p>
        </div>
    </footer>
</body>
</html>
"""


def badges(lang):
    t = T[lang]
    return f"""<div class="badges">
                <a href="{APP_STORE}" ping="/ping"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="{t['apple_alt']}" width="144" height="48"></a>
                <a href="{PLAY}" class="play" ping="/ping"><img src="{t['play_badge']}" alt="{t['play_alt']}" width="181" height="70"></a>
            </div>"""


def phone(lang, name, alt, lazy=True):
    loading = ' loading="lazy"' if lazy else ""
    return f'<div class="phone"><img src="screenshots/web/{lang}/{name}.jpg" alt="{escape(alt)}" width="782" height="1700"{loading}></div>'


def home(lang):
    t = T[lang]
    steps = "\n".join(
        f'                <li><div class="n">{t["step"]} {i}</div><h3>{h}</h3><p>{p}</p></li>'
        for i, (h, p) in enumerate(t["steps"], 1))
    screens = "\n".join(
        f'                <figure>{phone(lang, img, h)}<h3>{h}</h3><p>{p}</p></figure>'
        for img, h, p in t["screens"])
    toc = "".join(f'<a href="#{sid}">{h}</a>' for sid, _, h, _, _ in t["sets"])
    sets = []
    for sid, img, h, lead, items in t["sets"]:
        dl = "".join(f'<div><dt>{n}{f"<small>{m}</small>" if m else ""}</dt><dd>{d}</dd></div>' for n, m, d in items)
        sets.append(f"""            <article class="set" id="{sid}">
                <div class="card"><img src="screenshots/web/{lang}/set-{img}.jpg" alt="{escape(t['set_alt'] + ': ' + h)}" loading="lazy"></div>
                <div>
                    <h3>{SET_ICONS[img]}{h}</h3>
                    <p class="lead">{lead}</p>
                    <dl>{dl}</dl>
                </div>
            </article>""")
    sources = "\n".join(f"                <div><b>{h}</b><p>{p}</p></div>" for h, p in t["sources"])
    req = "".join(f"<li>{r}</li>" for r in t["req"])
    return (head(lang, t["title"], t["description"], HOME, t["keywords"]) + header(lang, HOME, "home") + f"""

    <main>
        <section class="wrap hero">
            <div>
                <span class="status"><i></i>{t['status']}</span>
                <h1>{t['h1']}</h1>
                <p class="lede">{t['lede']}</p>
                {badges(lang)}
                <p class="meta">{t['meta']}</p>
            </div>
            {phone(lang, "map", t["hero_alt"], lazy=False)}
        </section>

        <section class="steps">
            <ol class="wrap">
{steps}
            </ol>
        </section>

        <section class="sec" id="screens">
            <div class="wrap">
            <h2>{t['app_h']}</h2>
            <p class="intro">{t['app_intro']}</p>
            <div class="screens">
{screens}
            </div>
            </div>
        </section>

        <section class="sec setsec" id="settings">
            <div class="wrap">
            <h2>{t['set_h']}</h2>
            <p class="intro">{t['set_intro']}</p>
            <nav class="toc" aria-label="{t['set_nav']}">{toc}</nav>
{chr(10).join(sets)}
            </div>
        </section>

        <section class="sec band">
            <div class="wrap">
            <h2>{t['src_h']}</h2>
            <p class="intro">{t['src_intro']}</p>
            <div class="grid">
{sources}
            </div>
            <p class="notice">{t['notice']}</p>
            </div>
        </section>

        <section class="sec" id="support">
            <div class="wrap two">
                <div><h2>{t['req_h']}</h2><ul>{req}</ul></div>
                <div><h2>{t['sup_h']}</h2>{t['sup']}</div>
            </div>
        </section>
    </main>
""" + footer(lang))


def changelog(lang):
    t = T[lang]
    entries = []
    for e in LOG:
        items = "".join(f'<li><span class="chip {k}">{t["chip"][k]}</span>{escape(txt[lang])}</li>' for k, txt in e["items"])
        entries.append(f"""            <li>
                <div class="v"><b>{escape(e['v'][lang])}</b>{escape(e['d'][lang])}</div>
                <h2>{escape(e['t'][lang])}</h2>
                <ul>{items}</ul>
            </li>""")
    return (head(lang, t["cl_title"], t["cl_desc"], CHANGELOG) + header(lang, CHANGELOG, "changelog") + f"""

    <main>
        <section class="wrap cl-head">
            <h1>{t['cl_h1']}</h1>
            <p>{t['cl_intro']}</p>
        </section>
        <section class="wrap sec" style="padding-top:40px">
            <ol class="timeline">
{chr(10).join(entries)}
            </ol>
            {badges(lang)}
        </section>
    </main>
""" + footer(lang))


if __name__ == "__main__":
    for lang in LANGS:
        (OUT / HOME[lang]).write_text(home(lang), encoding="utf-8")
        (OUT / CHANGELOG[lang]).write_text(changelog(lang), encoding="utf-8")
        print("wrote", HOME[lang], CHANGELOG[lang])
