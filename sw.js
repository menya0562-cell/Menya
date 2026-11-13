/* Menya service worker: installable app, fast repeat opens, safe for live streams */
const VERSION = "menya-v5";
const SHELL = ["/", "/manifest.json", "/icon-192.png", "/icon-512.png", "/logo-mark-preview.png"];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(VERSION)
      .then(c => Promise.allSettled(SHELL.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  /* never touch streams, Firebase, radio/TV lists or any other website */
  if (u.origin !== location.origin) return;
  if (r.headers.has("range")) return;

  /* pages: always try the network first so updates show up, fall back to the saved page offline */
  if (r.mode === "navigate") {
    e.respondWith(
      fetch(r)
        .then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put("/", copy)); }
          return res;
        })
        .catch(() => caches.match("/").then(m => m || new Response("You are offline.", { status: 503, headers: { "Content-Type": "text/plain" } })))
    );
    return;
  }

  /* icons and images: show the saved copy instantly, refresh it in the background */
  if (/\.(png|ico|svg|webp|jpg|jpeg|json)$/i.test(u.pathname)) {
    e.respondWith(
      caches.match(r, { ignoreSearch: true }).then(hit => {
        const net = fetch(r).then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(r, copy)); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
  }
});
