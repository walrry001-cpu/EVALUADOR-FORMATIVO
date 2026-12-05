// Borra las cachés anteriores. Pide siempre la versión nueva; la copia solo se usa sin internet.
const CACHE = 'evaluador-20261205c';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) return;
  const propia = e.request.url.startsWith(self.location.origin);
  e.respondWith(fetch(e.request, propia ? { cache: 'no-store' } : {}).then(r => {
    if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
