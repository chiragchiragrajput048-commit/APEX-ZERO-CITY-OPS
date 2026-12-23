const CACHE_NAME = "apex-zero-city-ops-v4";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./style.css?v=4",
  "./game.js?v=4",
  "./manifest.webmanifest",
  "./pwa-register.js",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

// The game loads its Three.js engine from jsDelivr.
// Cache these pinned versions during service-worker installation as well.
const THIRD_PARTY_ASSETS = [
  "https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js",
  "https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/loaders/GLTFLoader.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Core app files must be available before the worker activates.
    await cache.addAll(CORE_ASSETS);

    // A CDN outage should not prevent the PWA itself from installing.
    await Promise.all(THIRD_PARTY_ASSETS.map(async (assetUrl) => {
      try {
        const request = new Request(assetUrl, { mode: "cors", cache: "reload" });
        const response = await fetch(request);
        if (response.ok) {
          await cache.put(request, response);
        }
      } catch (error) {
        // The browser can still load the CDN files when the network is online.
      }
    }));

    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(
      cacheNames
        .filter((name) => name.startsWith("apex-zero-city-ops-") && name !== CACHE_NAME)
        .map((name) => caches.delete(name))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  const isAppFile = url.origin === self.location.origin;
  const isThreeCdn = url.hostname === "cdn.jsdelivr.net";

  // Leave unrelated third-party traffic untouched.
  if (!isAppFile && !isThreeCdn) return;

  if (request.mode === "navigate" && isAppFile) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const freshResponse = await fetch(request);
        if (freshResponse && freshResponse.ok) {
          const appEntry = new URL("./index.html", self.registration.scope);
          await cache.put(appEntry, freshResponse.clone());
        }
        return freshResponse;
      } catch (error) {
        return (await cache.match(request))
          || (await cache.match(new URL("./index.html", self.registration.scope)));
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) return cachedResponse;

    try {
      const networkResponse = await fetch(request);
      if (networkResponse && (networkResponse.ok || networkResponse.type === "opaque")) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    } catch (error) {
      return (await caches.match(request)) || Response.error();
    }
  })());
});
