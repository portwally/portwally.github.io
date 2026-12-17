#!/usr/bin/env python3
"""Builds the Fire homepage in 7 languages.

    python3 Fire/_src/build.py

Writes Fire/index.html (English) and Fire/<lang>/index.html for de, es, fr,
it, pt and el. Edit the text in texts.py and the layout here, never the
generated files. The privacy and imprint pages are hand-written and keep
style.css; these pages use site.css (same layout as the Alerta homepage).

Screenshots: Fire/screenshots/web/<lang>/ (8 screens from the app's DEBUG
screenshot mode, -FireShot <scene>, plus set-*.jpg crops of the Settings
screen).

Jekyll does not publish folders that start with "_", so this stays off the
live site.

Footer: Fire's footer is checked hard by .github/check-footers.sh. Every
href="../X/" on Fire/index.html must equal the apps on the root index.html
(minus Fire). When an app joins the start page, add it to FOOTER_COLUMNS in
texts.py, rebuild, and run the check.
"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from texts import T, FOOTER_COLUMNS, CONTACT  # noqa: E402

OUT = Path(__file__).resolve().parent.parent
LANGS = ["en", "de", "es", "fr", "it", "pt", "el"]
SITE = "https://portwally.com/Fire/"
APP_STORE = "https://apps.apple.com/us/app/eu-fires/id6758920580"
PLAY = "https://play.google.com/store/apps/details?id=com.waltertengler.fire"
OG_LOCALE = {"en": "en_GB", "de": "de_DE", "es": "es_ES", "fr": "fr_FR", "it": "it_IT", "pt": "pt_PT", "el": "el_GR"}

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Public+Sans:wght@600;700;800&display=swap">')
FLAME = ('<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">'
         '<stop offset="0" stop-color="#ff9a3c"/><stop offset="1" stop-color="#d9342b"/></linearGradient></defs>'
         '<path d="M16 2c1.2 5.2 6.6 7.6 8.6 12.6 2.6 6.4-1.6 15.4-8.6 15.4S4.8 23.6 7 17.4c1-2.8 2.8-4.4 3.4-7.4 1.6 1.6 2.2 3.4 2.2 5.4C14.8 12 16.4 7.6 16 2z" fill="url(#fg)"/>'
         '<path d="M16 17c.6 2.2 3.4 3.4 3.4 6.2a3.4 3.4 0 0 1-6.8 0c0-1.6.8-2.6 1.6-3.6.4 1 .9 1.4 1.4 1.6-.4-1.6-.2-3 .4-4.2z" fill="#fff"/></svg>')

# Small line icons for the settings headings, keyed by the screenshot name.
_I = '<span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">{}</svg></span>'
_S = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'
SET_ICONS = {
    "account": _I.format(f'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" {_S}/>'),
    "notifications": _I.format(f'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4Zm4 4h4" {_S}/>'),
    "places": _I.format(f'<path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z" {_S}/><circle cx="12" cy="11" r="2" fill="currentColor"/>'),
    "radius": _I.format(f'<circle cx="12" cy="12" r="8" {_S} stroke-dasharray="3 3"/><circle cx="12" cy="12" r="2" fill="currentColor"/>'),
    "controls": _I.format(f'<rect x="7" y="3" width="10" height="18" rx="5" {_S}/><circle cx="12" cy="8" r="1.5" fill="currentColor"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="16" r="1.5" fill="currentColor"/>'),
    "spread": _I.format(f'<ellipse cx="13" cy="12" rx="8" ry="5" {_S}/><circle cx="7" cy="12" r="1.8" fill="currentColor"/>'),
    "about": _I.format(f'<circle cx="12" cy="12" r="9" {_S}/><path d="M12 11v6M12 7.5v.01" {_S}/>'),
}


def base(lang):
    """Relative path from the page to the Fire folder."""
    return "" if lang == "en" else "../"


def page_url(lang):
    return SITE if lang == "en" else f"{SITE}{lang}/"


def head(lang):
    t = T[lang]
    b = base(lang)
    alt = "\n".join(f'    <link rel="alternate" hreflang="{l}" href="{page_url(l)}">' for l in LANGS)
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<link rel="canonical" href="{page_url(lang)}">
    <title>{escape(t['title'])}</title>
    <meta name="keywords" content="{escape(t['keywords'])}">
    <meta name="description" content="{escape(t['description'])}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Fire">
    <meta property="og:title" content="{escape(t['title'])}">
    <meta property="og:description" content="{escape(t['description'])}">
    <meta property="og:url" content="{page_url(lang)}">
    <meta property="og:locale" content="{OG_LOCALE[lang]}">
    <meta property="og:image" content="{SITE}Fire%20Hero%20image.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="theme-color" content="#1d1712">
    {FONTS}
    <link rel="stylesheet" href="{b}site.css">
    <link rel="icon" type="image/png" href="{b}Fire Hero image.png">
{alt}
    <link rel="alternate" hreflang="x-default" href="{SITE}">
    <script data-goatcounter="https://portwally.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>"""


def lang_href(here, there):
    if here == there:
        return None
    if here == "en":
        return f"{there}/"
    return "../" if there == "en" else f"../{there}/"


def header(lang):
    t = T[lang]
    langs = " · ".join(f"<strong>{l.upper()}</strong>" if l == lang else f'<a href="{lang_href(lang, l)}" hreflang="{l}">{l.upper()}</a>'
                       for l in LANGS)
    return f"""
    <div class="tape" role="presentation"></div>
    <header class="wrap top">
        <a class="brand" href="./">{FLAME}Fire</a>
        <nav>
            <a href="#screens">{t['nav_screens']}</a>
            <a href="#settings">{t['nav_settings']}</a>
            <a href="privacy.html">{t['nav_privacy']}</a>
            <a href="#support">{t['nav_support']}</a>
            <span class="lang">{langs}</span>
        </nav>
    </header>"""


def footer(lang):
    t = T[lang]
    up = "../" + base(lang)
    cols = []
    for col in FOOTER_COLUMNS:
        groups = "\n".join(
            f'                    <h4>{escape(h[lang])}</h4>\n                    <p>'
            + "".join(f'<a href="{up}{u.replace(" ", "%20")}">{escape(n)}</a>' for u, n in links) + "</p>"
            for h, links in col)
        cols.append(f"                <div>\n{groups}\n                </div>")
    return f"""
    <footer>
        <div class="wrap">
            <nav class="fcols" aria-label="{t['f_all']}">
{chr(10).join(cols)}
            </nav>
            <div class="fbottom">
                <div><a href="#support">{t['nav_support']}</a><a href="privacy.html">{t['f_privacy']}</a><a href="imprint.html">{t['f_imprint']}</a><a href="{up}">{t['f_all']}</a></div>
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
    play = f"https://play.google.com/intl/en_us/badges/static/images/badges/{lang}_badge_web_generic.png"
    return f"""<div class="badges">
                <a href="{APP_STORE}" ping="/ping"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" alt="{t['apple_alt']}" width="144" height="48"></a>
                <a href="{PLAY}" class="play" ping="/ping"><img src="{play}" alt="{t['play_alt']}" width="181" height="70"></a>
            </div>"""


def phone(lang, name, alt, lazy=True):
    loading = ' loading="lazy"' if lazy else ""
    return (f'<div class="phone"><img src="{base(lang)}screenshots/web/{lang}/{name}.jpg" alt="{escape(alt)}" '
            f'width="782" height="1700"{loading}></div>')


def home(lang):
    t = T[lang]
    b = base(lang)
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
                <div class="card"><img src="{b}screenshots/web/{lang}/set-{img}.jpg" alt="{escape(t['set_alt'] + ': ' + h)}" loading="lazy"></div>
                <div>
                    <h3>{SET_ICONS[img]}{h}</h3>
                    <p class="lead">{lead}</p>
                    <dl>{dl}</dl>
                </div>
            </article>""")
    sources = "\n".join(f"                <div><b>{h}</b><p>{p}</p></div>" for h, p in t["sources"])
    req = "".join(f"<li>{r}</li>" for r in t["req"])
    sup = t["sup"].replace("{CONTACT}", CONTACT)
    return (head(lang) + header(lang) + f"""

    <main>
        <section class="wrap hero">
            <div>
                <span class="status"><i></i>{t['status']}</span>
                <h1>{t['h1']}</h1>
                <p class="lede">{t['lede']}</p>
                {badges(lang)}
                <p class="meta">{t['meta']}</p>
            </div>
            {phone(lang, "europe", t["hero_alt"], lazy=False)}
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
                <div><h2>{t['sup_h']}</h2>{sup}</div>
            </div>
        </section>
    </main>
""" + footer(lang))


if __name__ == "__main__":
    for lang in LANGS:
        path = OUT / "index.html" if lang == "en" else OUT / lang / "index.html"
        path.write_text(home(lang), encoding="utf-8")
        print("wrote", path.relative_to(OUT))
