/* The looks of the TileTown page: a small switcher, fixed at the bottom
   right (as on the TileTown 2 page) - the blueprint, the 1989 magazine ad,
   the 1995 home page. */
(function () {
    var looks = [
        { file: 'index.html', name: 'Blueprint' },
        { file: 'ad.html', name: '1989 ad' },
        { file: 'index2.html', name: '1995' }
    ];
    var here = location.pathname.split('/').pop() || 'index.html';
    var css = document.createElement('style');
    css.textContent =
        '.tt-switch{position:fixed;right:12px;bottom:12px;z-index:9999;display:flex;align-items:center;gap:2px;' +
        'padding:4px;background:rgba(18,18,22,.92);border:1px solid rgba(255,255,255,.25);border-radius:999px;' +
        'box-shadow:0 6px 20px rgba(0,0,0,.4);font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.3px}' +
        '.tt-switch span{color:#bbb;padding:0 8px 0 10px}' +
        '.tt-switch a{color:#fff;text-decoration:none;padding:7px 11px;border-radius:999px}' +
        '.tt-switch a:hover{background:rgba(255,255,255,.14)}' +
        '.tt-switch a:focus-visible{outline:2px solid #ffd23f;outline-offset:1px}' +
        '.tt-switch a[aria-current]{background:#ffd23f;color:#111}' +
        '@media (max-width:480px){.tt-switch span{display:none}.tt-switch{right:8px;bottom:8px}}' +
        '@media print{.tt-switch{display:none}}';
    document.head.appendChild(css);
    var nav = document.createElement('nav');
    nav.className = 'tt-switch';
    nav.setAttribute('aria-label', 'Page design');
    nav.innerHTML = '<span>Design</span>' + looks.map(function (l) {
        var cur = l.file === here;
        return '<a href="' + l.file + '"' + (cur ? ' aria-current="page"' : '') + '>' + l.name + '</a>';
    }).join('');
    document.body.appendChild(nav);
})();
