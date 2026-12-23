/* indxgams service worker.
   Bump CACHE on every deploy that changes app.js/styles.css/index.html,
   otherwise cache-first assets can go stale against fresh HTML. */
const CACHE = 'indxgams-v3';
const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/app.js',
  './assets/theme-init.js',
  './assets/styles.css',
  './assets/hero-768.webp',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;

  const isPage = event.request.mode === 'navigate';
  const isData = url.pathname.endsWith('/games.json');
  const isCode = /\.(?:js|css)$/.test(url.pathname);

  if (isPage || isData) {
    // Network first, fall back to cache when offline.
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          return res;
        })
        .catch(() => caches.match(event.request).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  if (isCode) {
    // Stale-while-revalidate: instant from cache, refreshed in background,
    // so a new deploy never pairs fresh HTML with stale JS/CSS for long.
    event.respondWith(
      caches.match(event.request).then((hit) => {
        const network = fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return res;
        }).catch(() => hit);
        return hit || network;
      })
    );
    return;
  }

  // Images and other static assets: cache first, then network (and store).
  event.respondWith(
    caches.match(event.request).then((hit) => {
      if (hit) return hit;
      return fetch(event.request).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(event.request, copy));
        }
        return res;
      });
    })
  );
});
