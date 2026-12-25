/* Unusual-activity detector. A port of detection/detector.py; detection/parity_test.py checks
   that both give identical results. Quakes are {t (seconds), lat, lon, mag, place, id, depth}. */
(function (root) {
  "use strict";
  const DAY = 86400, WEEK = 7 * DAY, RAD = Math.PI / 180;

  function km(a, b, c, d) {
    const h = Math.sin((c - a) * RAD / 2) ** 2 +
      Math.cos(a * RAD) * Math.cos(c * RAD) * Math.sin((d - b) * RAD / 2) ** 2;
    return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function createDetector(base) {
    const step = base.step, radius = base.radiusKm, rows = Math.trunc(180 / step);
    const rowLat = i => -90 + (i + 0.5) * step;
    const ncol = Array.from({ length: rows }, (_, i) =>
      Math.max(1, Math.round(360 * Math.cos(rowLat(i) * RAD) / step)));
    const pos = (i, j) => [rowLat(i), -180 + (j + 0.5) * 360 / ncol[i]];
    const posOf = key => pos(...key.split(",").map(Number));
    const as = base.aftershock;
    const reachKm = m => 10 ** (as.kmExp[0] + as.kmExp[1] * m) + as.kmExtra;
    const reachS = m => 10 ** (as.daysExp[0] + as.daysExp[1] * m) * DAY;

    function nodesNear(lat, lon) {
      const out = [], di = Math.trunc(radius / (111.2 * step)) + 1, r0 = Math.trunc((lat + 90) / step);
      for (let i = Math.max(0, r0 - di); i < Math.min(rows, r0 + di + 1); i++) {
        const w = 360 / ncol[i], widthKm = Math.max(1e-6, 111.2 * w * Math.cos(rowLat(i) * RAD));
        const dj = Math.min(Math.floor(ncol[i] / 2), Math.trunc(radius / widthKm) + 1);
        const c = Math.trunc((lon + 180) / w), seen = new Set();
        for (let k = -dj; k <= dj; k++) {
          const j = ((c + k) % ncol[i] + ncol[i]) % ncol[i];
          if (seen.has(j)) continue;
          seen.add(j);
          if (km(lat, lon, ...pos(i, j)) <= radius) out.push(i + "," + j);
        }
      }
      return out.sort((a, b) => { // fixed order, so results never depend on the lookup
        const [ai, aj] = a.split(",").map(Number), [bi, bj] = b.split(",").map(Number);
        return ai - bi || aj - bj;
      });
    }

    /* quakes: time-ordered, one week. earlierBig: time-ordered M5.5+ from before that week. */
    function detect(quakes, earlierBig) {
      const big = earlierBig.slice(), win = new Map(), episodes = [];
      let active = [];
      for (const e of quakes) {
        if (e.mag >= as.mainMin) big.push(e);
        for (const n of nodesNear(e.lat, e.lon)) {
          const [mc, rate, t24, t7] = base.points[n] || base.default;
          if (e.mag < mc) continue;
          if (!win.has(n)) win.set(n, []);
          const w = win.get(n);
          w.push(e);
          while (w[0].t <= e.t - WEEK) w.shift();
          const n7 = w.length, n24 = n7 >= t24 ? w.filter(x => x.t > e.t - DAY).length : 0;
          if (n7 < t7 && n24 < t24) continue;
          const level = Math.max(n7 / t7, n24 / t24), p = posOf(n);
          active = active.filter(ep => e.t - ep.last <= base.merge.days * DAY);
          let ep = active.find(x => x.nodes.has(n)) || active.find(x =>
            [...x.nodes].some(q => km(...p, ...posOf(q)) <= base.merge.km) ||
            (x.main && km(...p, x.main.lat, x.main.lon) <= reachKm(x.main.mag)));
          if (!ep) {
            let main = null;
            for (let i = big.length - 1; i >= 0; i--) {
              const b = big[i], age = e.t - b.t;
              if (age > 800 * DAY) break;
              if (age <= reachS(b.mag) && km(...p, b.lat, b.lon) <= reachKm(b.mag) &&
                  w.filter(x => x.t >= b.t).length >= as.share * n7 && (!main || b.mag > main.mag)) main = b;
            }
            ep = { start: e.t, last: e.t, nodes: new Set([n]), label: main ? "aftershocks" : "swarm", main,
                   n24, n7, level, alerts: 1, topLevel: level };
            episodes.push(ep); active.push(ep);
          } else {
            ep.nodes.add(n); ep.last = e.t;
            ep.topLevel = Math.max(ep.topLevel, level);
            if (level >= base.merge.escalation * ep.level) { ep.level = level; ep.alerts++; }
          }
        }
      }
      return episodes;
    }

    /* Numbers to show for an episode, as of `now`: taken at its busiest grid point. */
    function describe(ep, quakes, now) {
      let best = null;
      const inside = new Map();
      for (const n of ep.nodes) {
        const [mc, rate] = base.points[n] || base.default, p = posOf(n);
        const w = quakes.filter(q => q.mag >= mc && q.t > now - WEEK && q.t <= now &&
          Math.abs(q.lat - p[0]) < 1.5 && km(...p, q.lat, q.lon) <= radius);
        w.forEach(q => inside.set(q.id, q));
        if (!best || w.length > best.n7)
          best = { n7: w.length, n24: w.filter(q => q.t > now - DAY).length, rate, mc };
      }
      const list = [...inside.values()].sort((a, b) => b.t - a.t);
      return { ...best, quakes: list, largest: list.reduce((a, b) => (!a || b.mag > a.mag ? b : a), null) };
    }
    return { detect, describe, nodesNear, posOf, pointCount: ncol.reduce((a, b) => a + b, 0) };
  }

  const api = { createDetector, km };
  if (typeof module !== "undefined") module.exports = api; else root.QuakeDetector = api;
})(typeof window === "undefined" ? globalThis : window);
