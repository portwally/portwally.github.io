"""Privacy policy and legal notice of Comboio Treck, in PT, EN, DE and ES.

Rewritten on 2026-12-17 to match the app as it is (AdMob ads with Google's
consent form, data from CP, Renfe and Comboios Live, location only on the
device). Each section: (heading, [paragraphs or ("ul", [items])]).
"""
CONTACT = "walter.tengler@gmail.com"
UPDATED = {"pt": "17 de dezembro de 2026", "en": "17 December 2026", "de": "17. Dezember 2026", "es": "17 de diciembre de 2026"}
GOOGLE_PRIVACY = "https://policies.google.com/privacy"
GOOGLE_PARTNERS = "https://policies.google.com/technologies/partner-sites"

PRIVACY = {
"pt": dict(
    title="Política de Privacidade - Comboio Treck",
    h1="Política de Privacidade",
    updated="Última atualização",
    intro="O Comboio Treck é uma app gratuita para iPhone e iPad, feita por Walter Tengler. Esta política explica que dados a app usa, para quê e quem os recebe. Em resumo: a app não tem contas, não envia a sua localização para lado nenhum e eu não recolho dados pessoais. A publicidade, fornecida pela Google, é a única exceção, e é explicada abaixo.",
    sections=[
        ("Quem é o responsável", [f"Walter Tengler, contacto: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>. Mais dados no <a href=\"imprint.html\">Aviso Legal</a>."]),
        ("Localização", [
            "Se o permitir, a app usa a localização do seu dispositivo para:",
            ("ul", ["mostrar a sua posição no mapa e as estações perto de si;",
                    "reconhecer o comboio em que viaja (modo A Bordo);",
                    "durante uma viagem reconhecida, manter atualizada a Live Activity no ecrã bloqueado. Só nesse caso a localização é usada em segundo plano, e termina quando a viagem acaba."]),
            "A localização é processada apenas no seu dispositivo. Não é enviada para nenhum servidor, nem para mim, e não é guardada. Pode desativá-la a qualquer momento nas Definições do iPhone.",
        ]),
        ("Dados de comboios", [
            "Para mostrar comboios e horários, a app descarrega dados públicos destes serviços:",
            ("ul", ["CP - Comboios de Portugal (publico.cp.pt): horário oficial;",
                    "Renfe (renfe.com): horários, posições e atrasos dos comboios espanhóis;",
                    "Comboios Live (comboios.ruicosta.pt): dados em tempo real dos comboios portugueses."]),
            "Como em qualquer ligação à internet, estes servidores recebem o endereço IP do seu dispositivo e o nome da app. A app não lhes envia mais nada: nem a localização, nem identificadores, nem as suas estações favoritas.",
        ]),
        ("Dados guardados no dispositivo", [
            "As suas estações favoritas e recentes, os filtros do mapa e uma cópia do horário e das estações ficam guardados apenas no seu dispositivo, partilhados entre a app e o widget. São apagados quando apaga a app.",
        ]),
        ("Publicidade (Google AdMob)", [
            "Um pequeno banner publicitário mantém a app gratuita. Os anúncios são fornecidos pela Google através do Google AdMob.",
            "No Espaço Económico Europeu, no Reino Unido e na Suíça, a app mostra primeiro o formulário de consentimento da Google. Pode aceitar anúncios personalizados, recusá-los ou escolher finalidades, e mudar a escolha mais tarde no botão de privacidade do ecrã Procurar.",
            "Para mostrar e medir anúncios, a Google pode recolher dados como o endereço IP, o modelo e a versão do dispositivo, interações com os anúncios e, conforme o seu consentimento, identificadores de publicidade. A app não pede permissão para o seguir noutras apps e sites.",
            f"A Google trata estes dados como responsável própria. Mais informação: <a href=\"{GOOGLE_PRIVACY}\">Política de Privacidade da Google</a> e <a href=\"{GOOGLE_PARTNERS}\">como a Google usa dados de sites e apps parceiros</a>.",
        ]),
        ("O que a app não faz", [("ul", [
            "Não tem contas nem registo.",
            "Não usa ferramentas de análise ou de rastreio próprias.",
            "Não vende nem partilha dados pessoais, e eu não recebo dados pessoais seus.",
        ])]),
        ("Os seus direitos", [
            "Como não guardo dados pessoais seus, não há dados meus para consultar ou apagar. Pode mudar o consentimento para anúncios na app, desativar a localização nas Definições e apagar todos os dados locais apagando a app. Quanto aos dados tratados pela Google, pode exercer os seus direitos junto da Google. Tem também o direito de apresentar reclamação à autoridade de proteção de dados, em Portugal a CNPD.",
        ]),
        ("Crianças", ["A app não se destina especificamente a crianças e não recolhe conscientemente dados de crianças."]),
        ("Este site", ["Ao visitar portwally.com aplica-se a <a href=\"../privacy.html\">política de privacidade do site</a>."]),
        ("Alterações", ["Se esta política mudar, a nova versão é publicada nesta página com nova data."]),
        ("Contacto", [f"Questões sobre privacidade: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>."]),
    ],
),
"en": dict(
    title="Privacy Policy - Comboio Treck",
    h1="Privacy Policy",
    updated="Last updated",
    intro="Comboio Treck is a free app for iPhone and iPad, made by Walter Tengler. This policy explains which data the app uses, what for and who receives it. In short: the app has no accounts, never sends your location anywhere, and I don't collect personal data. Advertising, provided by Google, is the only exception, and it's explained below.",
    sections=[
        ("Who is responsible", [f"Walter Tengler, contact: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>. More details in the <a href=\"imprint-en.html\">Legal Notice</a>."]),
        ("Location", [
            "If you allow it, the app uses your device's location to:",
            ("ul", ["show your position on the map and the stations near you;",
                    "recognise the train you're on (On Board mode);",
                    "during a recognised journey, keep the Live Activity on the Lock Screen up to date. Only then is location used in the background, and it stops when the journey ends."]),
            "Location is processed only on your device. It's never sent to any server, including mine, and it isn't stored. You can turn it off at any time in your iPhone's Settings.",
        ]),
        ("Train data", [
            "To show trains and timetables, the app downloads public data from these services:",
            ("ul", ["CP - Comboios de Portugal (publico.cp.pt): official timetable;",
                    "Renfe (renfe.com): timetables, positions and delays of Spanish trains;",
                    "Comboios Live (comboios.ruicosta.pt): live data for Portuguese trains."]),
            "As with any internet connection, these servers receive your device's IP address and the app's name. The app sends them nothing else: no location, no identifiers, no favourite stations.",
        ]),
        ("Data stored on your device", [
            "Your favourite and recent stations, the map filters and a copy of the timetable and stations are stored only on your device, shared between the app and its widget. They are removed when you delete the app.",
        ]),
        ("Advertising (Google AdMob)", [
            "A small ad banner keeps the app free. The ads are provided by Google through Google AdMob.",
            "In the European Economic Area, the UK and Switzerland, the app first shows Google's consent form. You can accept personalised ads, refuse them or choose purposes, and change your choice later with the privacy button on the Search screen.",
            "To show and measure ads, Google may collect data such as your IP address, device model and version, interactions with ads and, depending on your consent, advertising identifiers. The app doesn't ask for permission to track you across other apps and websites.",
            f"Google processes this data as an independent controller. More information: <a href=\"{GOOGLE_PRIVACY}\">Google Privacy Policy</a> and <a href=\"{GOOGLE_PARTNERS}\">how Google uses data from partner sites and apps</a>.",
        ]),
        ("What the app doesn't do", [("ul", [
            "No accounts, no sign-up.",
            "No analytics or tracking tools of its own.",
            "It doesn't sell or share personal data, and I receive no personal data about you.",
        ])]),
        ("Your rights", [
            "As I don't store personal data about you, there's nothing of mine to access or delete. You can change your ad consent in the app, turn off location in Settings and remove all local data by deleting the app. For data processed by Google, you can exercise your rights with Google. You also have the right to complain to a data protection authority; in Portugal this is the CNPD.",
        ]),
        ("Children", ["The app isn't aimed at children and doesn't knowingly collect data from children."]),
        ("This website", ["When you visit portwally.com, the <a href=\"../privacy.html\">website's privacy policy</a> applies."]),
        ("Changes", ["If this policy changes, the new version is published on this page with a new date."]),
        ("Contact", [f"Privacy questions: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>."]),
    ],
),
"de": dict(
    title="Datenschutzerklärung - Comboio Treck",
    h1="Datenschutzerklärung",
    updated="Zuletzt aktualisiert",
    intro="Comboio Treck ist eine kostenlose App für iPhone und iPad von Walter Tengler. Diese Erklärung beschreibt, welche Daten die App verwendet, wofür und wer sie erhält. Kurz gesagt: Die App hat keine Konten, sendet Ihren Standort nirgendwohin, und ich erhebe keine personenbezogenen Daten. Die einzige Ausnahme ist die Werbung von Google, die unten erklärt wird.",
    sections=[
        ("Verantwortlicher", [f"Walter Tengler, Kontakt: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>. Weitere Angaben im <a href=\"imprint-de.html\">Impressum</a>."]),
        ("Standort", [
            "Wenn Sie es erlauben, verwendet die App den Standort Ihres Geräts, um:",
            ("ul", ["Ihre Position auf der Karte und Bahnhöfe in Ihrer Nähe zu zeigen;",
                    "den Zug zu erkennen, in dem Sie fahren (Bordmodus);",
                    "während einer erkannten Fahrt die Live-Aktivität auf dem Sperrbildschirm aktuell zu halten. Nur dann wird der Standort im Hintergrund verwendet, und das endet mit der Fahrt."]),
            "Der Standort wird nur auf Ihrem Gerät verarbeitet. Er wird an keinen Server gesendet, auch nicht an mich, und nicht gespeichert. Sie können ihn jederzeit in den Einstellungen des iPhones ausschalten.",
        ]),
        ("Zugdaten", [
            "Um Züge und Fahrpläne anzuzeigen, lädt die App öffentliche Daten von diesen Diensten:",
            ("ul", ["CP - Comboios de Portugal (publico.cp.pt): offizieller Fahrplan;",
                    "Renfe (renfe.com): Fahrpläne, Positionen und Verspätungen der spanischen Züge;",
                    "Comboios Live (comboios.ruicosta.pt): Echtzeitdaten der portugiesischen Züge."]),
            "Wie bei jeder Internetverbindung erhalten diese Server die IP-Adresse Ihres Geräts und den Namen der App. Sonst sendet ihnen die App nichts: keinen Standort, keine Kennungen, keine Lieblingsbahnhöfe.",
        ]),
        ("Auf dem Gerät gespeicherte Daten", [
            "Ihre Lieblings- und zuletzt angesehenen Bahnhöfe, die Kartenfilter sowie eine Kopie des Fahrplans und der Bahnhöfe werden nur auf Ihrem Gerät gespeichert und zwischen App und Widget geteilt. Sie werden gelöscht, wenn Sie die App löschen.",
        ]),
        ("Werbung (Google AdMob)", [
            "Ein kleines Werbebanner hält die App kostenlos. Die Anzeigen stellt Google über Google AdMob bereit.",
            "Im Europäischen Wirtschaftsraum, im Vereinigten Königreich und in der Schweiz zeigt die App zuerst das Einwilligungsformular von Google. Sie können personalisierte Anzeigen annehmen, ablehnen oder Zwecke auswählen und Ihre Wahl später über die Datenschutz-Taste im Bildschirm Suchen ändern.",
            "Um Anzeigen auszuliefern und zu messen, kann Google Daten wie Ihre IP-Adresse, Gerätemodell und -version, Interaktionen mit Anzeigen und, je nach Einwilligung, Werbekennungen erheben. Die App fragt nicht um Erlaubnis, Sie über andere Apps und Websites hinweg zu verfolgen.",
            f"Google verarbeitet diese Daten als eigenständiger Verantwortlicher. Mehr dazu: <a href=\"{GOOGLE_PRIVACY}\">Datenschutzerklärung von Google</a> und <a href=\"{GOOGLE_PARTNERS}\">wie Google Daten von Partner-Websites und -Apps verwendet</a>.",
        ]),
        ("Was die App nicht tut", [("ul", [
            "Keine Konten, keine Anmeldung.",
            "Keine eigenen Analyse- oder Tracking-Werkzeuge.",
            "Sie verkauft oder teilt keine personenbezogenen Daten, und ich erhalte keine personenbezogenen Daten über Sie.",
        ])]),
        ("Ihre Rechte", [
            "Da ich keine personenbezogenen Daten über Sie speichere, gibt es bei mir nichts einzusehen oder zu löschen. Sie können die Einwilligung für Werbung in der App ändern, den Standort in den Einstellungen ausschalten und alle lokalen Daten durch Löschen der App entfernen. Für die Daten, die Google verarbeitet, können Sie Ihre Rechte bei Google geltend machen. Außerdem haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde zu beschweren; in Portugal ist das die CNPD.",
        ]),
        ("Kinder", ["Die App richtet sich nicht an Kinder und erhebt nicht wissentlich Daten von Kindern."]),
        ("Diese Website", ["Beim Besuch von portwally.com gilt die <a href=\"../privacy.html\">Datenschutzerklärung der Website</a>."]),
        ("Änderungen", ["Ändert sich diese Erklärung, wird die neue Fassung auf dieser Seite mit neuem Datum veröffentlicht."]),
        ("Kontakt", [f"Fragen zum Datenschutz: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>."]),
    ],
),
"es": dict(
    title="Política de Privacidad - Comboio Treck",
    h1="Política de Privacidad",
    updated="Última actualización",
    intro="Comboio Treck es una app gratuita para iPhone y iPad, hecha por Walter Tengler. Esta política explica qué datos usa la app, para qué y quién los recibe. En resumen: la app no tiene cuentas, no envía tu ubicación a ningún sitio y yo no recojo datos personales. La publicidad, proporcionada por Google, es la única excepción, y se explica más abajo.",
    sections=[
        ("Responsable", [f"Walter Tengler, contacto: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>. Más datos en el <a href=\"imprint-es.html\">Aviso Legal</a>."]),
        ("Ubicación", [
            "Si lo permites, la app usa la ubicación de tu dispositivo para:",
            ("ul", ["mostrar tu posición en el mapa y las estaciones cercanas;",
                    "reconocer el tren en el que viajas (modo A bordo);",
                    "durante un viaje reconocido, mantener actualizada la Live Activity en la pantalla bloqueada. Solo entonces se usa la ubicación en segundo plano, y termina al acabar el viaje."]),
            "La ubicación se procesa solo en tu dispositivo. No se envía a ningún servidor, tampoco a mí, y no se guarda. Puedes desactivarla en cualquier momento en los Ajustes del iPhone.",
        ]),
        ("Datos de trenes", [
            "Para mostrar trenes y horarios, la app descarga datos públicos de estos servicios:",
            ("ul", ["Renfe (renfe.com): horarios, posiciones y retrasos de los trenes españoles;",
                    "CP - Comboios de Portugal (publico.cp.pt): horario oficial;",
                    "Comboios Live (comboios.ruicosta.pt): datos en tiempo real de los trenes portugueses."]),
            "Como en cualquier conexión a internet, estos servidores reciben la dirección IP de tu dispositivo y el nombre de la app. La app no les envía nada más: ni la ubicación, ni identificadores, ni tus estaciones favoritas.",
        ]),
        ("Datos guardados en el dispositivo", [
            "Tus estaciones favoritas y recientes, los filtros del mapa y una copia del horario y de las estaciones se guardan solo en tu dispositivo, compartidos entre la app y el widget. Se borran al eliminar la app.",
        ]),
        ("Publicidad (Google AdMob)", [
            "Un pequeño banner publicitario mantiene la app gratuita. Los anuncios los proporciona Google mediante Google AdMob.",
            "En el Espacio Económico Europeo, el Reino Unido y Suiza, la app muestra primero el formulario de consentimiento de Google. Puedes aceptar anuncios personalizados, rechazarlos o elegir finalidades, y cambiar tu elección más tarde con el botón de privacidad de la pantalla Buscar.",
            "Para mostrar y medir anuncios, Google puede recoger datos como tu dirección IP, el modelo y la versión del dispositivo, las interacciones con los anuncios y, según tu consentimiento, identificadores de publicidad. La app no pide permiso para rastrearte en otras apps y sitios web.",
            f"Google trata estos datos como responsable independiente. Más información: <a href=\"{GOOGLE_PRIVACY}\">Política de Privacidad de Google</a> y <a href=\"{GOOGLE_PARTNERS}\">cómo usa Google los datos de sitios y apps asociados</a>.",
        ]),
        ("Lo que la app no hace", [("ul", [
            "Sin cuentas ni registro.",
            "Sin herramientas propias de análisis o rastreo.",
            "No vende ni comparte datos personales, y yo no recibo datos personales tuyos.",
        ])]),
        ("Tus derechos", [
            "Como no guardo datos personales tuyos, no hay nada mío que consultar o borrar. Puedes cambiar el consentimiento para anuncios en la app, desactivar la ubicación en Ajustes y borrar todos los datos locales eliminando la app. Para los datos que trata Google, puedes ejercer tus derechos ante Google. También tienes derecho a reclamar ante una autoridad de protección de datos; en España es la AEPD y en Portugal la CNPD.",
        ]),
        ("Menores", ["La app no está dirigida a menores y no recoge conscientemente datos de menores."]),
        ("Este sitio web", ["Al visitar portwally.com se aplica la <a href=\"../privacy.html\">política de privacidad del sitio</a>."]),
        ("Cambios", ["Si esta política cambia, la nueva versión se publica en esta página con una nueva fecha."]),
        ("Contacto", [f"Preguntas sobre privacidad: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>."]),
    ],
),
}

IMPRINT = {
"pt": dict(
    title="Aviso Legal - Comboio Treck", h1="Aviso Legal",
    sections=[
        ("Responsável", [f"Walter Tengler<br>Email: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>"]),
        ("Dados apresentados", [
            "Os dados de comboios vêm da CP - Comboios de Portugal, da Renfe e do Comboios Live (javou.pt). As linhas ferroviárias vêm dos colaboradores do OpenStreetMap, licença Open Database License (ODbL).",
            "O Comboio Treck é independente e não é afiliado, patrocinado nem autorizado pela CP, pela Renfe ou por qualquer outra entidade. Não garanto que os dados estejam corretos, completos ou atualizados. Confirme sempre junto do operador.",
        ]),
        ("Responsabilidade pelo conteúdo", ["O conteúdo da app e deste site foi feito com o máximo cuidado, mas não posso garantir que esteja correto, completo ou atualizado."]),
        ("Direitos de autor", ["© 2026 Walter Tengler. Todos os direitos reservados."]),
    ],
),
"en": dict(
    title="Legal Notice - Comboio Treck", h1="Legal Notice",
    sections=[
        ("Responsible", [f"Walter Tengler<br>Email: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>"]),
        ("Data shown", [
            "Train data comes from CP - Comboios de Portugal, Renfe and Comboios Live (javou.pt). Railway lines come from OpenStreetMap contributors under the Open Database License (ODbL).",
            "Comboio Treck is independent and is not affiliated with, sponsored by or authorised by CP, Renfe or any other organisation. I don't guarantee that the data is correct, complete or up to date. Always check with the operator.",
        ]),
        ("Liability for content", ["The content of the app and this website was made with great care, but I can't guarantee that it is correct, complete or up to date."]),
        ("Copyright", ["© 2026 Walter Tengler. All rights reserved."]),
    ],
),
"de": dict(
    title="Impressum - Comboio Treck", h1="Impressum",
    sections=[
        ("Verantwortlich", [f"Walter Tengler<br>E-Mail: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>"]),
        ("Angezeigte Daten", [
            "Die Zugdaten stammen von CP - Comboios de Portugal, Renfe und Comboios Live (javou.pt). Die Bahnstrecken stammen von den OpenStreetMap-Mitwirkenden unter der Open Database License (ODbL).",
            "Comboio Treck ist unabhängig und weder mit der CP, der Renfe noch einer anderen Organisation verbunden, noch von ihnen gesponsert oder autorisiert. Ich übernehme keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität der Daten. Prüfen Sie sie immer beim Betreiber.",
        ]),
        ("Haftung für Inhalte", ["Die Inhalte der App und dieser Website wurden mit größter Sorgfalt erstellt. Für ihre Richtigkeit, Vollständigkeit und Aktualität kann ich jedoch keine Gewähr übernehmen."]),
        ("Urheberrecht", ["© 2026 Walter Tengler. Alle Rechte vorbehalten."]),
    ],
),
"es": dict(
    title="Aviso Legal - Comboio Treck", h1="Aviso Legal",
    sections=[
        ("Responsable", [f"Walter Tengler<br>Email: <a href=\"mailto:{CONTACT}\">{CONTACT}</a>"]),
        ("Datos mostrados", [
            "Los datos de trenes proceden de Renfe, CP - Comboios de Portugal y Comboios Live (javou.pt). Las líneas ferroviarias proceden de los colaboradores de OpenStreetMap, bajo la Open Database License (ODbL).",
            "Comboio Treck es independiente y no está afiliada, patrocinada ni autorizada por Renfe, CP ni ninguna otra entidad. No garantizo que los datos sean correctos, completos o actuales. Confírmalos siempre con el operador.",
        ]),
        ("Responsabilidad por el contenido", ["El contenido de la app y de este sitio se ha hecho con el máximo cuidado, pero no puedo garantizar que sea correcto, completo o actual."]),
        ("Derechos de autor", ["© 2026 Walter Tengler. Todos los derechos reservados."]),
    ],
),
}
