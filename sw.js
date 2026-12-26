const files = ['index.html', 'practice.html', 'dictionary.html', 'dictionary.js', 'style.css', 'app.js', 'practice.js', 'interview-bank.js', 'angular-english.js', 'pronunciation.js', 'vocabulary.js',
  'offline.js', 'listening.js', 'audio/chapters.json', 'icon.svg', 'icon-192.png', 'icon-512.png', 'app.webmanifest',
  'Vazir-Regular.woff2', 'Vazir-Bold.woff2'];
const tracks = ['angular', 'web', 'dotnet', 'career', ...Array.from({length: 9}, (_, i) => `s${i + 1}`)];
files.push(...tracks.map(track => `audio/${track}.mp3`));
const scope = new URL(self.registration.scope);
const cachePrefix = `rahnegar:${scope.pathname}:`;
const cacheName = cachePrefix + 'v17';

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
    const range = event.request.headers.get('range');
    if (cached) return range && file.endsWith('.mp3') ? serveAudioRange(cached, range) : cached;
    if (range) return fetch(event.request);
    const response = await fetch(cachedUrl);
    if (response.ok && !response.redirected) await cache.put(cachedUrl, response.clone()).catch(() => {});
    return response;
  })());
});


// Native mobile players may request small byte ranges (including offline).
async function serveAudioRange(response, range) {
  const blob = await response.blob();
  const parts = /^bytes=(\d*)-(\d*)$/i.exec(range);
  const size = blob.size;
  const start = parts?.[1] ? Number(parts[1]) : Math.max(0, size - Number(parts?.[2]));
  const end = parts?.[1] && parts[2] ? Math.min(Number(parts[2]), size - 1) : size - 1;
  if (!parts || (!parts[1] && !parts[2]) || !(start <= end) || start >= size) {
    return new Response(null, {status: 416, headers: {'Content-Range': `bytes */${size}`}});
  }
  return new Response(blob.slice(start, end + 1), {status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes',
    'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1),
  }});
}
