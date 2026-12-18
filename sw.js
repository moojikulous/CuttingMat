// Cutting Mat offline cache. Change VERSION when you update any file.
const VERSION = "cutting-mat-v1";
const ASSETS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/favicon-32.png",
   "./fonts/barlow-condensed-latin-600-normal.woff2",  "./fonts/bricolage-grotesque-latin-400-normal.woff2",  "./fonts/bricolage-grotesque-latin-600-normal.woff2",  "./fonts/bricolage-grotesque-latin-800-normal.woff2",  "./fonts/courier-prime-latin-400-normal.woff2",  "./fonts/cutive-mono-latin-400-normal.woff2",  "./fonts/dm-serif-display-latin-400-normal.woff2",  "./fonts/kalam-latin-400-normal.woff2",  "./fonts/pinyon-script-latin-400-normal.woff2",  "./fonts/special-elite-latin-400-normal.woff2"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
    if (hit){ e.waitUntil(net); return hit; }
    const res = await net;
    if (res) return res;
    if (req.mode === "navigate") return (await cache.match("./index.html")) || Response.error();
    return Response.error();
  }));
});
