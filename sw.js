const CACHE_NAME = "mvg-inventar-cache-v1";
const ASSETS = [
  "./inventar_mvg.html",
  "./manifest.json",
  "./icon.svg",
  "./logo.jpg"
];

// Beim Installieren alle App-Dateien lokal cachen
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

// Alte Caches aufräumen
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Offline-First: erst im Cache schauen, sonst aus dem Netz laden
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});