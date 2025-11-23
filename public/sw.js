// Service Worker for PWA offline support - compatible with both web and app
const CACHE_NAME = 'epidermai-v1'
const STATIC_ASSETS = [
  '/',
  '/index.html'
]

// Install event - cache assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS).catch(() => {
        console.log('Some assets could not be cached')
      })
    })
  )
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      )
    })
  )
  self.clients.claim()
})

// Fetch event - network first, fallback to cache
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return
  }

  // Skip browser extensions and external requests
  if (event.request.url.includes('extension://') || event.request.url.includes('chrome-extension://')) {
    return
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Don't cache if not ok
        if (!response || response.status !== 200 || response.type === 'error') {
          return response
        }

        // Cache successful responses
        const responseToCache = response.clone()
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache)
        })

        return response
      })
      .catch(() => {
        // Fall back to cache or offline page
        return caches.match(event.request)
          .then((cached) => {
            if (cached) {
              return cached
            }
            // Return index.html for navigation requests
            if (event.request.mode === 'navigate') {
              return caches.match('/index.html')
            }
            return null
          })
      })
  )
})
