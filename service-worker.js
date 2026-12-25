// D:\OPF4896System\service-worker.js
const CACHE_NAME = 'opf-system-v20';
const ASSETS = [
  '.',
  'index.html',
  'dashboard.html',
  'dashboard2.html',
  'dashboard3.html',
  'worker_dashboard.html',
  'client.html',
  'order_pending.html',
  'order.html',
  'd_o.html',
  'broiler_dsptch.html',
  'parts_dsptch.html',
  'parts_lembik.html',
  'broiler_rcd.html',
  'stock_in.html',
  'chiller_stck.html',
  'freezer_stck.html',
  'edit_cust.html',
  'edit_price.html',
  'assign_price.html',
  'edit_sku.html',
  'staff_management.html',
  'report.html',
  'sales_report.html',
  'setting.html',
  'ai_library.html',
  'pwa-install.js',
  'public/js/auth.js',
  'public/js/firebase-config.js',
  'public/js/font-scale.js',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'https://cdn.tailwindcss.com',
  'https://www.gstatic.com/firebasejs/8.10.1/firebase-app.js',
  'https://www.gstatic.com/firebasejs/8.10.1/firebase-firestore.js'
];

// Never intercept Firebase database, storage, or auth API calls
const BYPASS_HOSTS = [
  'firestore.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'firebasestorage.googleapis.com',
  'firebasestorage.app',
  'firebaseio.com',
  'googleapis.com'
];

// Install Event: Pre-cache core app shell
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(
        ASSETS.map((url) => {
          const isExternal = url.startsWith('http');
          return fetch(url, isExternal ? { mode: 'no-cors' } : { cache: 'reload' })
            .then((response) => {
              if (!response.ok && response.type !== 'opaque') {
                throw new Error(`HTTP ${response.status}`);
              }
              return cache.put(url, response);
            })
            .catch((error) => console.warn('Failed to cache asset:', url, error));
        })
      );
    })
  );
});

// Activate Event: Clear old caches immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((cache) => cache !== CACHE_NAME)
            .map((cache) => caches.delete(cache))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Fetch Event:
// - Bypass Firebase/Google API traffic completely
// - Network-First (with cache fallback) for same-origin app files so deployments apply immediately
// - Cache-First for static external CDNs (Tailwind, Firebase SDK JS)
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;

  // Never cache or intercept live Firebase/Google API requests
  if (BYPASS_HOSTS.some((host) => url.hostname.endsWith(host))) {
    return;
  }

  // Same-origin files: Network-First so bug fixes and updates go live immediately
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // External static CDN libraries: Cache-First with network fallback
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) return cachedResponse;
      return fetch(event.request).then((networkResponse) => {
        if (networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
          const copy = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return networkResponse;
      });
    })
  );
});
