/* ==========================================================================
   SNAKESPEARE — sw.js (service worker)
   Keeps the game working offline once installed.
   - The game's own files: fetched fresh when online (so updates arrive), the saved copy when offline.
   - Voice clips, pictures, fonts and icons: saved the first time they are used, then played from the device.
   After a big update you can change VERSION to clear the old saved copies.
   ========================================================================== */
const VERSION = 'snakespeare-v56';
const CORE = [
  './', 'index.html', 'manifest.json', 'css/snakespeare.css',
  'js/quotes.js', 'js/passages.js', 'js/data.js', 'js/puzzle.js', 'js/audio.js', 'js/bard.js', 'js/board.js', 'js/game.js',
  'assets/quotes.csv', 'assets/passages.json', 'assets/shakespeare.jpg', 'assets/lafontaine.jpg', 'assets/madame.jpg', 'js/lang/en.js', 'js/lang/fr.js', 'js/lang/de.js', 'js/lang/es.js', 'js/lang/it.js', 'js/langs.js',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keepForever = url => /\.(mp3|png|jpg|jpeg|woff2?|ttf)$/i.test(url.pathname) ||
  /fonts\.(googleapis|gstatic)\.com|cdnjs\.cloudflare\.com/.test(url.host);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (keepForever(url)) {
    // cache first: clips, images and fonts never change once made
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    })));
  } else if (url.origin === location.origin) {
    // network first for the game's own files, so a new version on GitHub reaches players
    e.respondWith(fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
  }
});
