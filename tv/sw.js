/* Garde une copie de l'écran télé pour qu'il s'ouvre sans Internet. Toujours le réseau d'abord. */
var CACHE = 'qamat-tv-3';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  // Les horaires (Supabase) ne passent pas par ici : tv.js garde lui-même les derniers connus.
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  var key = url.origin + url.pathname; // sans ?id=…
  e.respondWith(
    fetch(e.request).then(function (r) {
      if (r.ok) {
        var copy = r.clone();
        e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(key, copy); }));
      }
      return r;
    }).catch(function (err) {
      return caches.match(key).then(function (hit) {
        if (hit) return hit;
        throw err;
      });
    })
  );
});
