const CACHE_NAME = "focusos-cache-v1";

const urlsToCache = [
    "../index.html",
    "../pages/dashboard.html",
    "../assets/css/style.css",
    "../assets/js/app.js"
];

// Install
self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
    );
});

// Fetch
self.addEventListener("fetch", event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                return response || fetch(event.request);
            })
    );
});