// Weltquiz service worker: makes the app installable and playable offline.
// The app page itself is fetched network-first (so updates arrive), everything
// else (libraries, map data, flags, fonts) is cache-first.
const VERSION = "weltquiz-v1";
const CORE = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png"
];
const DATA = [
  "https://cdnjs.cloudflare.com/ajax/libs/d3/7.9.0/d3.min.js",
  "https://cdnjs.cloudflare.com/ajax/libs/topojson/3.0.2/topojson.min.js",
  "https://cdn.jsdelivr.net/npm/@amcharts/amcharts5-geodata@5.1.4/worldHigh.js",
  "https://cdn.jsdelivr.net/npm/@amcharts/amcharts5-geodata@5.1.4/worldUltra.js",
  "https://cdn.jsdelivr.net/npm/country-flag-icons@1.5.13/string/3x2/+esm",
  "https://fonts.googleapis.com/css2?family=Sora:wght@500;700&family=Inter:wght@400;500;600&display=swap"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

// Pre-load map, flag and library data so every game works offline after the first visit.
// The page asks for this once the worker is running; files already cached are skipped.
async function precacheData() {
  const cache = await caches.open(VERSION);
  await Promise.all(DATA.map(async u => {
    if (await cache.match(u)) return;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 60000);
      const res = await fetch(new Request(u, { mode: "cors" }), { signal: ctrl.signal });
      clearTimeout(t);
      if (res.ok) await cache.put(u, res);
    } catch (e) {}
  }));
}
self.addEventListener("message", event => {
  if (event.data === "precache") event.waitUntil(precacheData());
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // The app page: network first, fall back to the cached copy when offline.
  if (req.mode === "navigate" || (url.origin === location.origin && url.pathname.endsWith("/index.html"))) {
    event.respondWith((async () => {
      const cache = await caches.open(VERSION);
      try {
        const fresh = await fetch(req);
        if (fresh.ok) cache.put("index.html", fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match("index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // Everything else: cache first, then network (and remember it).
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req, { ignoreVary: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok || res.type === "opaque") cache.put(req, res.clone());
      return res;
    } catch (e) {
      return hit || Response.error();
    }
  })());
});
