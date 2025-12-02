// Service Worker for BL3AGOTT Breakout Game
const CACHE_NAME = 'bl3agott-v1';
const urlsToCache = [
    './bl3agott-app.html',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/apple-touch-icon.png',
    './images/edited-image-1764448582617.png',
    './images/edited-image-1764448608133.png',
    './images/edited-image-1764448670191.png',
    './images/edited-image-1764448736427.png',
    './images/paddle.png',
    './images/snake_back1.png',
    './images/killerEggplant.png',
    './images/battleBot.png',
    './images/BL3AGOTT.png'
];

// Install event - cache all resources
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request)
            .then((response) => {
                // Cache hit - return response
                if (response) {
                    return response;
                }
                return fetch(event.request);
            }
            )
    );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cacheName) => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});
