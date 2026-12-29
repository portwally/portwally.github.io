"use strict";
// Background map: OpenFreeMap vector data drawn by MapLibre with our own light and dark colours.
// If that can't load or the device has no WebGL, plain OpenStreetMap images are used.
const addBasemap = (() => {
  const FILES = [
    ["https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.css", "sha256-qx5w1Z7EBGW65+cDDaLzzPKBM/1QLmK9WY7vut/XpzI="],
    ["https://unpkg.com/maplibre-gl@5.24.2/dist/maplibre-gl.js", "sha256-6ZgdNFWrBbxJPxG37BYUjURFM1ci3B9I7/uKvM+Jbbk="],
    ["https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/leaflet-maplibre-gl.js", "sha256-Hmz4yz61/ZCYeaob82o4P7UGyaWy27+rq85lopTdH8s="]
  ];
  const CREDIT = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">&copy; OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  const LIGHT = { land: "#f5f4f0", water: "#c8d9e4", border: "#a9a79f", state: "#d3d1c9", road: "#dedbd2", text: "#4d5563", minor: "#6b7280" };
  const DARK = { land: "#28303b", water: "#111820", border: "#566275", state: "#3a4452", road: "#3a4452", text: "#b9c3d1", minor: "#8f9bac" };

  function style(dark) {
    const c = dark ? DARK : LIGHT;
    const line = (id, from, minzoom, filter, colour, width, dash) => ({
      id, type: "line", source: "map", "source-layer": from, minzoom, filter,
      paint: { "line-color": colour, "line-width": width, ...(dash && { "line-dasharray": dash }) }
    });
    const label = (id, minzoom, maxzoom, filter, colour, size, bold) => ({
      id, type: "symbol", source: "map", "source-layer": "place", minzoom, maxzoom, filter,
      layout: {
        "text-field": ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name:latin"], ["get", "name"]],
        "text-font": [bold ? "Noto Sans Bold" : "Noto Sans Regular"], "text-size": size, "text-max-width": 7,
        "text-padding": 6, "symbol-sort-key": ["coalesce", ["get", "rank"], 99]
      },
      paint: { "text-color": colour, "text-halo-color": c.land, "text-halo-width": 1.2 }
    });
    const is = k => ["==", ["get", "class"], k], zoom = (...stops) => ["interpolate", ["linear"], ["zoom"], ...stops];
    return {
      version: 8, glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: { map: { type: "vector", url: "https://tiles.openfreemap.org/planet" } },
      layers: [
        { id: "land", type: "background", paint: { "background-color": c.land } },
        { id: "water", type: "fill", source: "map", "source-layer": "water", filter: ["!=", ["get", "brunnel"], "tunnel"], paint: { "fill-color": c.water } },
        line("rivers", "waterway", 6, ["!=", ["get", "brunnel"], "tunnel"], c.water, 1),
        line("roads", "transportation", 6, ["match", ["get", "class"], ["motorway", "trunk", "primary"], true, false], c.road, zoom(6, 0.6, 11, 2)),
        line("states", "boundary", 4, ["all", ["==", ["get", "admin_level"], 4], ["!=", ["get", "maritime"], 1]], c.state, 0.8, [3, 2]),
        // sea borders are left out: they would look like plate boundaries
        line("countries", "boundary", 0, ["all", ["==", ["get", "admin_level"], 2], ["!=", ["get", "maritime"], 1], ["!", ["has", "claimed_by"]]], c.border, zoom(0, 0.5, 6, 1.4)),
        label("town", 8, 13, ["match", ["get", "class"], ["town", "village"], true, false], c.minor, 11),
        label("city", 4, 13, is("city"), c.minor, zoom(4, 10, 10, 14)),
        label("country", 0, 8, is("country"), c.text, zoom(0, 9, 2, 11, 6, 15), true)
      ]
    };
  }

  const load = ([url, integrity]) => new Promise((ok, fail) => {
    const css = url.endsWith(".css"), e = document.createElement(css ? "link" : "script");
    e.integrity = integrity; e.crossOrigin = ""; e.onload = ok; e.onerror = () => fail(new Error(url));
    if (css) { e.rel = "stylesheet"; e.href = url; } else { e.async = false; e.src = url; } // fetched together, run in order
    document.head.append(e);
  });

  // MapLibre reads its style and paints only when the browser hands it an animation frame. A covered or embedded
  // window can count as visible and still get none, which left flat land colour without sea, borders or names.
  // So when no frame comes within a quarter second, a timer stands in for it.
  function framesOrTimer() {
    const request = window.requestAnimationFrame.bind(window), cancel = window.cancelAnimationFrame.bind(window), timers = new Map();
    const drop = id => { cancel(id); clearTimeout(timers.get(id)); timers.delete(id); };
    window.requestAnimationFrame = f => {
      const id = request(t => { drop(id); f(t); });
      timers.set(id, setTimeout(() => { if (!document.hidden) { drop(id); f(performance.now()); } }, 250));
      return id;
    };
    window.cancelAnimationFrame = drop;
  }

  return function addBasemap(map, dark) {
    let layer = null, plain = false;
    framesOrTimer();
    const usePlain = () => {
      if (plain) return;
      plain = true;
      if (layer) {
        map.off(layer.getEvents(), layer); // stays connected if the layer failed while starting
        try { map.removeLayer(layer); } catch { /* it never started */ }
        layer.getContainer()?.remove();
        map.attributionControl.removeAttribution(CREDIT);
      }
      layer = null;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        className: "osm", maxZoom: 12, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
      }).addTo(map);
    };
    (async () => {
      await Promise.all(FILES.map(load));
      layer = L.maplibreGL({ style: style(dark), attributionControl: { customAttribution: CREDIT } });
      layer.addTo(map);
      const gl = layer.getMaplibreMap();
      let ready = false;
      gl.once("load", () => { ready = true; });
      gl.on("error", e => { if (!ready && !/\/fonts\//.test(e.error?.url || "")) setTimeout(usePlain); });
    })().catch(usePlain);
    return { setDark(d) { dark = d; layer?.getMaplibreMap().setStyle(style(d)); } };
  };
})();
