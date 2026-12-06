// Offline support: app files cache-first; photos cached as they're seen.
const APP = "granada-app-v14";
const PHOTOS = "photos-v1";
const FILES = ["./", "index.html", "styles.css", "app.js", "data-places.js", "data-food.js", "data-trip.js", "data-photos.js", "data-shops.js", "vi-trip.js", "vi-places.js", "vi-food-shops.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "vendor/pdfjs/pdf.min.mjs", "vendor/pdfjs/pdf.worker.min.mjs"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(APP).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== APP && k !== PHOTOS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname.endsWith("wikimedia.org")) {
    e.respondWith(caches.open(PHOTOS).then(async c => {
      const hit = await c.match(e.request.url);
      if (hit) return hit;
      try { const r = await fetch(e.request); c.put(e.request.url, r.clone()); return r; } catch { return Response.error(); }
    }));
    return;
  }
  if (url.origin === location.origin) {
    // network-first so updates show up when online, cache when offline
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(APP).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("index.html"))));
  }
});
