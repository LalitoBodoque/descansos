// Service worker: guarda la app en el cel para que abra sin internet.
// Si cambias algún archivo, sube el número de VERSION para que el cel baje la nueva.
const VERSION = 'descansos-v1';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './fonts/archivo.woff2',
  './fonts/plex-400.woff2',
  './fonts/plex-600.woff2'
];

// Al instalar: descarga y guarda todo
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

// Al activar: borra versiones viejas
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Al pedir algo: primero lo guardado; si no está, lo busca en internet
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
