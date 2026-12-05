const CACHE_NAME = 'tenderalert-v3';
const urlsToCache = [
  '/',
  '/manifest.json'
];

// Install event - skip waiting to activate immediately
self.addEventListener('install', (event) => {
  self.skipWaiting(); // Activate new SW immediately
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Activate - claim clients immediately for seamless updates
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      self.clients.claim(), // Take control of all pages immediately
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
        );
      })
    ])
  );
});

// Fetch event
// - Navigation requests: network-first so users get updates quickly
// - Other requests: cache-first fallback
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  const isSameOrigin = requestUrl.origin === self.location.origin;
  const isNavigation = event.request.mode === 'navigate';

  if (isNavigation) {
    if (!isSameOrigin || requestUrl.search) return;
    event.respondWith(
      fetch(event.request)
        .then(async (response) => {
          if (response.ok && response.type === 'basic') {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((res) => res || caches.match('/')))
    );
    return;
  }

  const isStaticDestination = ['script', 'style', 'image', 'font'].includes(event.request.destination);
  const isStaticFile = /\.(?:css|js|mjs|png|jpe?g|webp|svg|ico|woff2?|ttf|mp4|webm)$/i.test(requestUrl.pathname);
  const isManifest = requestUrl.pathname === '/manifest.json';
  const canCache = isSameOrigin && !requestUrl.search && !event.request.headers.has('authorization') &&
    !event.request.headers.has('range') && (isStaticDestination || isStaticFile || isManifest);
  if (!canCache) return;

  event.respondWith((async () => {
    const cached = await caches.match(event.request);
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.ok && response.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(event.request, response.clone());
    }
    return response;
  })());
});

// Push event for notifications (FB/IG-style banner)
self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch { data = { title: 'TenderAlert', body: event.data ? event.data.text() : '' }; }
  const title = data.title || 'TenderAlert';
  const options = {
    body: data.body || 'You have a new tender match.',
    icon: '/icon-192x192.png',
    badge: '/badge-72x72.png',
    tag: data.tag || 'tender-notification',
    data: { url: data.url || '/' },
    requireInteraction: false,
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

// Notification click event
self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow(event.notification.data.url || '/')
  );
});

// Background sync for offline functionality
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(doBackgroundSync());
  }
});

function doBackgroundSync() {
  // Sync cached data when back online
  return fetch('/api/sync')
    .then(response => response.json())
    .then(data => {
      // Handle sync response
      console.log('Background sync completed:', data);
    })
    .catch(error => {
      console.error('Background sync failed:', error);
    });
}
