const C = 'simflug-2823f6a2d0', FILES = ['./', './index.html', './manifest.webmanifest', './icon.png', './icon-180.png'];
// cache:'reload' -> immer frisch vom Server, nie die 10-min-Zwischenkopie von GitHub (sonst landet die alte Version im neuen Cache)
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(FILES.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
// Zuerst aus dem Speicher -> laeuft ohne Internet und auch, wenn die Seite online geloescht wurde
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('./index.html')))); });
