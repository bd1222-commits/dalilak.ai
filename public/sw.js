const CACHE_VERSION = "dalilak-ai-v2";
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const CORE_ROUTES = ["/", "/tools", "/prompts", "/ebooks", "/offline"];
const CORE_ASSETS = [
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-192.svg",
  "/fonts/Foda-Free-Font.ttf",
  "/fonts/Lifta-Black.otf",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) =>
      cache.addAll([...CORE_ROUTES, ...CORE_ASSETS])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== STATIC_CACHE && key !== RUNTIME_CACHE)
            .map((oldKey) => caches.delete(oldKey))
        )
      )
      .then(() => self.clients.claim())
  );
});

async function refreshCoreRoutes() {
  const cache = await caches.open(RUNTIME_CACHE);
  await Promise.allSettled(
    CORE_ROUTES.map(async (url) => {
      const response = await fetch(url, { cache: "no-store" });
      if (response.ok) {
        await cache.put(url, response.clone());
      }
    })
  );
}

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SYNC_CONTENT") {
    event.waitUntil(refreshCoreRoutes());
  }
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 1. طلبات التنقل بين الصفحات: الشبكة أولاً مع تحديث الكاش، ثم الكاش، ثم صفحة offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cached =
            (await caches.match(request)) ||
            (await caches.match(url.pathname));
          if (cached) return cached;
          return caches.match("/offline");
        })
    );
    return;
  }

  // 2. الملفات الثابتة (الخطوط، الأيقونات، ملفات Next.js الثابتة): عرض سريع مع تحديث بالخلفية
  const isStaticAsset =
    url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/fonts/") ||
    url.pathname.startsWith("/icons/") ||
    url.pathname === "/manifest.webmanifest";

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        const networkFetch = fetch(request)
          .then((networkResponse) => {
            if (networkResponse && networkResponse.ok) {
              const copy = networkResponse.clone();
              caches
                .open(STATIC_CACHE)
                .then((cache) => cache.put(request, copy));
            }
            return networkResponse;
          })
          .catch(() => cachedResponse);

        return cachedResponse || networkFetch;
      })
    );
    return;
  }

  // 3. بقية الطلبات المحلية: الشبكة أولاً مع تحديث الكاش
  event.respondWith(
    fetch(request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.ok) {
          const copy = networkResponse.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
        }
        return networkResponse;
      })
      .catch(() => caches.match(request))
  );
});
