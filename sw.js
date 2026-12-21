// Bolamga — Ovozlar olami service worker.
// Caches the app shell (page, manifest, icons) so the app opens offline.
// Animal sounds stay on the network: they come from other sites and are too
// large to cache here.
const CACHE = 'bolamga-v5';
const ASSETS = [
  './index.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-192.png',
  './assets/icon-maskable-512.png',
  './assets/audio/sonlar/1.mp3',
  './assets/audio/sonlar/2.mp3',
  './assets/audio/sonlar/3.mp3',
  './assets/audio/sonlar/4.mp3',
  './assets/audio/sonlar/5.mp3',
  './assets/audio/sonlar/6.mp3',
  './assets/audio/sonlar/7.mp3',
  './assets/audio/sonlar/8.mp3',
  './assets/audio/sonlar/9.mp3',
  './assets/audio/sonlar/10.mp3',
  './assets/audio/sonlar/20.mp3',
  './assets/audio/sonlar/30.mp3',
  './assets/audio/sonlar/40.mp3',
  './assets/audio/sonlar/50.mp3',
  './assets/audio/sonlar/60.mp3',
  './assets/audio/sonlar/70.mp3',
  './assets/audio/sonlar/80.mp3',
  './assets/audio/sonlar/90.mp3',
  './assets/audio/sonlar/100.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // Only handle same-origin requests; sounds from other domains go straight
  // to the network.
  if (url.origin !== self.location.origin) return;

  // Network first, fall back to cache when offline.
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }))
  );
});
