const VER = 'azooz-v20';
const PRE = ['./', 'index.html', 'manifest.webmanifest', 'img/azooz.png', 'icon-192.png', 'icon-512.png', 'manifest-moda.webmanifest', 'icon-moda-192.png', 'icon-moda-512.png'].concat([1,2,3,4,5,6,7,8,9,10,11,12,13].map(i => 'audio/c' + i + '.mp3')).concat([1,2,3,4,5].map(i => 'audio/m' + i + '.mp3'));
self.addEventListener('install', e => { e.waitUntil(caches.open(VER).then(c => Promise.allSettled(PRE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.hostname === 'everyayah.com') return;
  const same = u.origin === location.origin;
  if (same && /\.mp3$/.test(u.pathname)) { e.respondWith(caches.match(r.url).then(m => m || fetch(r))); return; }
  if (r.headers.has('range')) return;
  if (same && (r.mode === 'navigate' || /\.html$|\/$/.test(u.pathname) || /sw\.js$/.test(u.pathname))) {
    e.respondWith(fetch(r, {cache: 'no-cache'}).then(res => { if (res.ok) { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); } return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(VER).then(c => c.put(r, cp)); } return res; })));
});
