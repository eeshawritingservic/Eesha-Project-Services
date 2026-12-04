/* Eesha Writing Services — service worker (offline + installable app).
   When you change index.html, bump VERSION so installed apps pick up the new copy. */
const VERSION = 'eesha-v2';
const SHELL = [
  './', './index.html', './mobile.html', './desktop.html', './policies.html',
  './styles.css', './app.js', './data.js', './manifest.webmanifest', './poster.jpg',
  './icons/icon-192.png', './icons/icon-512.png', './icons/favicon.png', './icons/logo.svg',
  './icons/qr.png', './icons/qr-mobile.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // Daily updates + pages: network first so new content shows immediately, cache as fallback offline.
  const networkFirst = req.mode === 'navigate' || req.url.includes('updates.json');
  if (networkFirst) {
    e.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  // Static files: cache first.
  e.respondWith(
    caches.match(req).then((r) => r || fetch(req).then((res) => {
      const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res;
    }))
  );
});
