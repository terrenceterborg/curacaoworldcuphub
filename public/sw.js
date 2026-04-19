const CACHE_NAME = "blue-wave-hub-v1";
const STATIC_ASSETS = [
  "/",
  "/group",
  "/news",
  "/squad",
  "/fan-hub",
  "/formations",
  "/manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Cache API responses for 5 minutes
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          const cachedDate = new Date(cached.headers.get("sw-cached-at") || 0);
          if (Date.now() - cachedDate.getTime() < 5 * 60 * 1000) {
            return cached;
          }
        }
        try {
          const response = await fetch(request);
          if (response.ok) {
            const headers = new Headers(response.headers);
            headers.set("sw-cached-at", new Date().toISOString());
            const cloned = new Response(await response.clone().blob(), {
              status: response.status,
              statusText: response.statusText,
              headers,
            });
            cache.put(request, cloned);
          }
          return response;
        } catch {
          return cached || new Response(JSON.stringify({ error: "Offline" }), {
            headers: { "Content-Type": "application/json" },
          });
        }
      })
    );
    return;
  }

  // Network first, cache fallback for pages
  event.respondWith(
    fetch(request).catch(() => caches.match(request))
  );
});
