const files = ['index.html', 'practice.html', 'dictionary.html', 'dictionary.js', 'style.css', 'app.js', 'practice.js', 'interview-bank.js', 'angular-english.js', 'pronunciation.js', 'vocabulary.js',
  'offline.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'app.webmanifest',
  'Vazir-Regular.woff2', 'Vazir-Bold.woff2'];
const scope = new URL(self.registration.scope);
const cachePrefix = `rahnegar:${scope.pathname}:`;
const cacheName = cachePrefix + 'v9';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files.map(file =>
    new Request(new URL(file, scope), {cache: 'reload'})))));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if (event.data?.type !== 'rahnegar-offline' || !event.ports[0]) return;
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const entries = await Promise.all(files.map(file => cache.match(new URL(file, scope))));
    event.ports[0].postMessage({ready: entries.every(Boolean)});
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const file = url.pathname.slice(scope.pathname.length) || 'index.html';
  if (!files.includes(file)) return;
  const cachedUrl = new URL(file, scope);
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(cachedUrl);
    if (cached) return cached;
    const response = await fetch(cachedUrl);
    if (response.ok && !response.redirected) await cache.put(cachedUrl, response.clone()).catch(() => {});
    return response;
  })());
});
