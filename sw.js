const CACHE = 'mjd-store-v3';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/store.png', 'icons/store-192.png', 'icons/mjd-store.png',
  'icons/mjd-terms.png','icons/mjd-maps.png','icons/mizan-law.png',
  'icons/mjd-spa.png','icons/mjd-book.png','icons/mjd-islam.png','icons/wanis.png',
  'icons/mjd-radio.png','icons/mjd-tv.png','icons/mjd-up.png','icons/mjd-rajli.png',
  'icons/mjd-menu.png','icons/mjd-trendup.png','icons/yamagd.png','icons/xstore.png',
  'shots/mjd-spa-1.jpg','shots/mjd-book-1.jpg','shots/mjd-islam-1.jpg','shots/wanis-1.jpg',
  'shots/mjd-radio-1.jpg','shots/mjd-tv-1.jpg','shots/mjd-up-1.jpg','shots/mjd-rajli-1.jpg',
  'shots/mjd-menu-1.jpg','shots/mjd-trendup-1.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('index.html')) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('index.html', copy));
        return res;
      }).catch(() => caches.match('index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res.ok) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => hit))
  );
});
