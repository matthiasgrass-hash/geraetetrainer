/* Offline-Betrieb: Alle Dateien werden beim ersten Start gespeichert und danach von dort geladen.
   Bei jeder Änderung an der App die Nummer in CACHE und VERSION in app.js erhöhen,
   sonst sehen installierte Geräte sie nicht. */
const CACHE = 'geraetetrainer-v17';
const SHELL = ['./', 'index.html', 'style.css', 'data.js', 'food.js', 'recipes.js', 'scene.js', 'dance.js', 'animals.js', 'figure3d.js', 'body3d.bin', 'gustav3d.bin',
  'app.js', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/figur-192.png', 'icons/figur-512.png', 'icons/favicon.png',
  'fonts/inter-latin-wght-normal.woff2'];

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
