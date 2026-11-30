// Kill-switch service worker. Installed PWAs poll /sw.js for updates; when they
// pick this one up it wipes every cache, unregisters itself and reloads open
// tabs so they show the sunset page instead of the stale cached app.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      clients.forEach((c) => c.navigate(c.url));
    })(),
  );
});

// Never serve anything from cache; always go to the network.
self.addEventListener('fetch', () => {});

// Old push subscriptions are dead; ignore any stray pushes.
self.addEventListener('push', () => {});
