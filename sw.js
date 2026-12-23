/* indxgams kill-switch service worker.
   The site no longer uses a service worker. This file exists only so
   browsers still controlled by an old SW update to it, wipe every cache,
   unregister, and reload clients once into the clean online version. */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map((key) => caches.delete(key)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((client) => client.navigate(client.url));
  })());
});
