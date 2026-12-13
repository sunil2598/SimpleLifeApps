// Keeps the apps available without internet. Bump VERSION to force a refresh.
var VERSION = "skft-1.0.3-20261213";
var SHELL = ["./", "bio/index.html", "bio/", "bmi/index.html", "bmi/", "event/index.html", "event/", "gt/index.html", "gt/", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "index.html", "manifest.webmanifest", "med/index.html", "med/", "picker/index.html", "picker/", "qr/index.html", "qr/", "shared/theme/theme-config.js", "shared/theme/theme.js", "shared/upi-payment/upi-config.js", "shared/upi-payment/upi-payment.css", "shared/upi-payment/upi-payment.js", "split/index.html", "split/", "timetable/index.html", "timetable/", "todo/index.html", "todo/"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return; // fonts etc. go straight to the network
  e.respondWith(caches.open(VERSION).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
