const CACHE_NAME = 'offline-music-v1';
const ASSETS = ['./', './index.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  if (e.request.url.includes('/search') || e.request.url.includes('/download')) return;
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
