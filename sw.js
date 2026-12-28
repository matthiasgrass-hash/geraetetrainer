/* Offline-Betrieb: Alle Dateien werden beim ersten Start gespeichert und danach von dort geladen.
   Bei jeder Änderung an der App die Nummer in CACHE und VERSION in app.js erhöhen,
   sonst sehen installierte Geräte sie nicht. */
const CACHE = 'geraetetrainer-v45';
// Rezeptbilder ändern sich kaum und bleiben über Updates hinweg gespeichert. Bei neuen Bildern die Nummer erhöhen.
const PICS = 'geraetetrainer-bilder-1';
const FOTOS = Array.from({ length: 16 }, (_, i) => `rezepte/${i + 1}.webp`);
const SHELL = ['./', 'index.html', 'style.css', 'glas.css', 'klar.css', 'data.js', 'food.js', 'skin.js', 'recipes.js', 'essen.js', 'tagebuch.js', 'scene.js', 'home.js', 'dance.js', 'animals.js', 'figure3d.js', 'ex3d.js', 'dehnen.js', 'kardio.js', 'planer.js', 'relief/relief3d.bin', 'relief/relief-male.webp', 'relief/relief-female.webp', 'relief/relief-lum.webp', 'relief/relief-id.png', 'body3d.bin', 'gustav3d.bin',
  'app.js', 'manifest.webmanifest',
  'icons/apple-touch-icon.png', 'icons/symbol-192.png', 'icons/symbol-512.png', 'icons/symbol-rund-512.png', 'icons/favicon.png', 'icons/mann.webp', 'icons/frau.webp',
  ...['see','zen','licht','glas','kugel','k-studio','k-berge','k-strand','k-wald','k-stadt'].flatMap(n => ['m', 'f', 'm-k', 'f-k'].map(k => `bg/${n}-${k}.webp`)),
  'fonts/inter-latin-wght-normal.woff2', 'fonts/outfit-latin-wght-normal.woff2'];

// Fehlt ein Bild, scheitert daran nicht das Update; es wird beim Ansehen nachgeladen
const fotos = () => caches.open(PICS).then(c => Promise.all(FOTOS.map(async u => { if (!await c.match(u)) await c.add(u).catch(() => {}); })));
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(fotos).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Nur eigene alte Speicher löschen: andere Apps teilen sich dieselbe github.io-Adresse.
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('geraetetrainer-') && k !== CACHE && k !== PICS).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.url.includes('/rezepte/')) {
    e.respondWith(caches.open(PICS).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const r = await fetch(e.request);
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request.mode === 'navigate' ? 'index.html' : e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
});
