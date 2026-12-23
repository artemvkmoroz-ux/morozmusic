const CACHE = 'moroz-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const shell = u.origin === location.origin || /(gstatic|googleapis)\.com$/.test(u.hostname) && /firebasejs|fonts/.test(u.href);
  if (e.request.method !== 'GET' || !shell || e.request.destination === 'audio') return;
  // сначала сеть, чтобы обновления сайта приходили сразу; без сети берём из кэша
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.status === 200) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request)));
});
