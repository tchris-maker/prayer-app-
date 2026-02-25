// Carnet de Prière ✝ — Service Worker
// Version cache — à incrémenter à chaque mise à jour
const CACHE_NAME = 'carnet-priere-v1';

// Fichiers à mettre en cache pour le mode hors-ligne
const CACHE_FILES = [
  './',
  './index.html',
  './manifest.json',
  // Google Fonts (mise en cache dynamique au premier chargement)
];

// ---- INSTALLATION : mise en cache des ressources statiques ----
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[SW] Mise en cache des fichiers principaux');
      return cache.addAll(CACHE_FILES);
    })
  );
  self.skipWaiting();
});

// ---- ACTIVATION : nettoyage des anciens caches ----
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => {
            console.log('[SW] Suppression ancien cache:', key);
            return caches.delete(key);
          })
      )
    )
  );
  self.clients.claim();
});

// ---- FETCH : stratégie Cache First, puis réseau ----
self.addEventListener('fetch', event => {
  // Ne pas intercepter les requêtes de stockage ou API externes
  if (event.request.url.includes('api.') || event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request)
        .then(response => {
          // Mettre en cache les nouvelles ressources (polices, images, etc.)
          if (response.ok && response.type !== 'opaque') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => {
          // Hors-ligne : retourner la page principale pour les navigations
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
    })
  );
});

// ---- NOTIFICATIONS PUSH (optionnel, pour les futures mises à jour) ----
self.addEventListener('push', event => {
  if (!event.data) return;
  const data = event.data.json();
  self.registration.showNotification(data.title || 'Carnet de Prière ✝', {
    body: data.body || 'Rappel de prière',
    icon: './icon-192.png',
    badge: './icon-192.png',
    tag: 'prayer-reminder',
    renotify: true,
  });
});
