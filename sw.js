// Bolamga — Ovozlar olami service worker.
// Caches the app shell (page, manifest, icons) so the app opens offline.
// Animal sounds stay on the network: they come from other sites and are too
// large to cache here.
const CACHE = 'bolamga-v18';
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
  './assets/images/sonlar/1.webp',
  './assets/images/sonlar/2.webp',
  './assets/images/sonlar/3.webp',
  './assets/images/sonlar/4.webp',
  './assets/images/sonlar/5.webp',
  './assets/images/sonlar/6.webp',
  './assets/images/sonlar/7.webp',
  './assets/images/sonlar/8.webp',
  './assets/images/sonlar/9.webp',
  './assets/images/sonlar/10.webp',
  './assets/audio/sozlar/suv.mp3',
  './assets/audio/sozlar/sut.mp3',
  './assets/audio/sozlar/choy.mp3',
  './assets/audio/sozlar/non.mp3',
  './assets/audio/sozlar/qoshiq.mp3',
  './assets/audio/sozlar/olma.mp3',
  './assets/audio/sozlar/osh.mp3',
  './assets/audio/sozlar/tuxum.mp3',
  './assets/audio/sozlar/banan.mp3',
  './assets/audio/sozlar/stakan.mp3',
  './assets/audio/sozlar/koz.mp3',
  './assets/audio/sozlar/quloq.mp3',
  './assets/audio/sozlar/burun.mp3',
  './assets/audio/sozlar/qol.mp3',
  './assets/audio/sozlar/oyoq.mp3',
  './assets/images/sozlar/suv.webp',
  './assets/images/sozlar/sut.webp',
  './assets/images/sozlar/choy.webp',
  './assets/images/sozlar/non.webp',
  './assets/images/sozlar/qoshiq.webp',
  './assets/images/sozlar/olma.webp',
  './assets/images/sozlar/osh.webp',
  './assets/images/sozlar/tuxum.webp',
  './assets/images/sozlar/banan.webp',
  './assets/images/sozlar/stakan.webp',
  './assets/images/sozlar/koz.webp',
  './assets/images/sozlar/quloq.webp',
  './assets/images/sozlar/burun.webp',
  './assets/images/sozlar/qol.webp',
  './assets/images/sozlar/oyoq.webp',
  './assets/audio/sozlar/shar.mp3',
  './assets/images/sozlar/shar.webp'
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
