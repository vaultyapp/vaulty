const C = 'vaulty-v1.6.1';
const FILES = ['./', 'index.html', 'manifest.json', 'jspdf.umd.min.js', 'pdf.min.js', 'pdf.worker.min.js', 'icon-192.png', 'icon-512.png', 'icon-180.png', 'icon-512-maskable.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).pathname.endsWith('version.json')) return e.respondWith(fetch(e.request, { cache: 'no-store' }));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const cp = res.clone(); caches.open(C).then(c => c.put(e.request, cp)); }
    return res; }).catch(() => caches.match('index.html'))));
});
