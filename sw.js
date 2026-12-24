/* Offline-Betrieb: Alle Dateien werden beim ersten Start gespeichert und danach von dort geladen.
   Bei jeder Änderung an der App die Nummer in CACHE und VERSION in app.js erhöhen,
   sonst sehen installierte Geräte sie nicht. */
const CACHE = 'geraetetrainer-v5';
const SHELL = ['./', 'index.html', 'style.css', 'data.js', 'scene.js', 'figure3d.js', 'body3d.bin',
  'app.js', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/favicon.png',
  'fonts/poppins-latin-400-normal.woff2', 'fonts/poppins-latin-500-normal.woff2',
  'fonts/poppins-latin-600-normal.woff2', 'fonts/poppins-latin-700-normal.woff2',
  'fonts/plus-jakarta-sans-latin-wght-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Nur eigene alte Speicher löschen: andere Apps teilen sich dieselbe github.io-Adresse.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('geraetetrainer-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
});
