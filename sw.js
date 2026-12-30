const CACHE = '30-seconds-shell-v3';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(['./icon-192.png', './icon-512.png', './manifest.webmanifest']))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('30-seconds-shell-') && key !== CACHE)
        .map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

// Always fetch the page fresh, just like the working Pool Kijken PWA.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;
  event.respondWith(
    fetch(event.request).catch(() => new Response(
      'Geen internetverbinding. Verbind opnieuw om 30 Seconds te openen.',
      {headers: {'Content-Type': 'text/plain;charset=utf-8'}}
    ))
  );
});
