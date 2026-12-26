// The Archives app — bench service worker.
// Caches the app's own shell only, including the website's own art
// carried over from getconexto.com. Doors lead out to the live
// website and are never cached or intercepted.
var CACHE = "archives-bench-v3";
var SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./icon.svg",
  "./manifest.webmanifest",
  "./assets/museum-door.jpg",
  "./assets/museum-hall.jpg",
  "./assets/vault-stage.jpg",
  "./assets/parchment.webp"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(SHELL);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        return key === CACHE ? null : caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // doors pass through
  event.respondWith(
    caches.match(event.request).then(function (hit) {
      return hit || fetch(event.request);
    })
  );
});
