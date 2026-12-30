// Keeps Mazad on the phone, so that it opens at once and without internet.
const NAME = 'mazad-9e8abe870458', FILES = ['./', 'bid.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-mask.png'];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(all => Promise.all(all.filter(k => k.startsWith('mazad-') && k !== NAME).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  const { origin, pathname } = new URL(e.request.url);
  if (e.request.method !== 'GET' || origin !== location.origin) return;
  const file = e.request.mode !== 'navigate' ? e.request : pathname.endsWith('/bid.html') ? 'bid.html' : './';
  e.respondWith(caches.open(NAME).then(c => c.match(file, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
