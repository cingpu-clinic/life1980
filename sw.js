/* 1980重來一次 — Service Worker（改版時請更新 CACHE 版本號） */
const CACHE = 'life1980-v2.9';
const ASSETS = [
  './', './index.html', './manifest.json',
  './css/style.css', './css/landing.css', './css/fortune.css',
  './js/config.js', './js/goat.js', './js/track.js', './js/voice.js',
  './js/data.js', './js/game.js', './js/events-core.js', './js/events-history.js',
  './js/events-life.js', './js/events-family.js', './js/ui.js', './js/slices.js', './js/landing.js', './js/fortune-data.js', './js/fortune-audio.js', './js/fortune.js',
  './img/qingpu-logo.png', './img/qingpu-logo@2x.png', './img/fortune-bird.svg', './img/fortune-bird-btn.png', './img/fortune-tube.svg', './img/fortune-frame.png', './img/tile-house.svg', './img/tile-album.svg', './img/jianggu-tree.svg', './img/jianggu-props.svg',
  './img/event-1987.svg', './img/event-1990.svg', './img/event-1998.svg', './img/event-1999.svg',
  './img/event-2003.svg', './img/event-2008.svg', './img/event-2009.svg', './img/event-2020.svg',
  './born/', './born/index.html', './family/', './family/index.html', './fortune/', './fortune/index.html', './jianggu/', './jianggu/index.html', './jianggu/jianggu.css', './jianggu/jianggu.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png', './icons/favicon-32.png', './og-image.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE && /^life1980-/.test(k)).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
