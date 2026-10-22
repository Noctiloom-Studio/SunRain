/* Cache local du prototype 0.10.1 ; n'intervient pas sur Android file://. */
const CACHE = 'sunrain-web-v0.10.1-resources';
const ASSETS = ['./index.html', './manifest.webmanifest', './assets/sunrain-icon.svg', './assets/refonte-v04.css', './assets/no-scroll-v041.css', './assets/jardin-v05.css', './assets/navigation-v051.css', './assets/emplacements-v052.css', './assets/maquettes-v060.css', './assets/jardin-simplifie-v070.css', './assets/interfaces-epurees-v080.css', './assets/jardin-finition-v090.css', './assets/jardin-retours-v091.css', './assets/jardin-pixelart-v092.css', './assets/jardin-pixelart-v092.js', './assets/icons-v093.js', './assets/maquette-v093.css', './assets/mobile-v096.css', './assets/interface-v010.css', './assets/resource-energy-v0101.webp', './assets/resource-data-v0101.webp', './assets/resource-biomass-v0101.webp', './assets/nav-pixel-v096.webp', './assets/ui-pixel-v096.webp', './assets/garden-nav-clean-v098.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key)))),
    self.clients.claim()
  ]));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (response.ok) {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
      }
      return response;
    }).catch(() => event.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))
  );
});
