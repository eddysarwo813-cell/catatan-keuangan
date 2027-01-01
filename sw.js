self.addEventListener("install", function(e) {
  self.skipWaiting();
});
self.addEventListener("activate", function(e) {
  e.waitUntil(clients.claim());
});
self.addEventListener("fetch", function(e) {
  e.respondWith(
    caches.open("keuangan-bu-fitri").then(function(cache) {
      return fetch(e.request).then(function(res) {
        cache.put(e.request, res.clone());
        return res;
      }).catch(function() {
        return cache.match(e.request);
      });
    })
  );
});
