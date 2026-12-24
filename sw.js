const CACHE_NAME = "otg-network-app-v4";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./css/app.css",
  "./js/app.js",
  "./manifest.webmanifest",
  "./assets/p80-logo.png",
  "./assets/favicon-64.png",
  "./assets/apple-touch-icon.png",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./assets/og-preview-1200x630.jpg",
  "./data/sample-cards-26.json",
  "./data/cards-510.json",
  "./data/videos.json",
  "./data/almanac/search-index.json"
];
const MAX_RUNTIME_ENTRIES = 160;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(SHELL_ASSETS.map((u) => cache.add(u).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function trimCache(cache) {
  const keys = await cache.keys();
  const extra = keys.length - MAX_RUNTIME_ENTRIES;
  for (let i = 0; i < extra; i++) {
    const k = keys[i];
    const path = new URL(k.url).pathname;
    if (SHELL_ASSETS.some((s) => path.endsWith(s.replace(/^\.\//, "/")))) continue;
    await cache.delete(k);
  }
}

async function putSafe(req, res) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(req, res);
    trimCache(cache).catch(() => {});
  } catch (e) {}
}

// Network-first with cache fallback (HTML navigations)
async function networkFirst(req, fallbackUrl) {
  try {
    const res = await fetch(req);
    if (res && res.ok) putSafe(req, res.clone());
    return res;
  } catch (e) {
    const cached = (await caches.match(req, { ignoreSearch: true })) || (fallbackUrl ? await caches.match(fallbackUrl) : null);
    return cached || Response.error();
  }
}

// Stale-while-revalidate (JSON, almanac, feeds, images, shell assets)
async function staleWhileRevalidate(req, cacheKey) {
  const key = cacheKey || req;
  const cached = await caches.match(key);
  const networkFetch = fetch(req).then((res) => {
    if (res && (res.ok || res.type === "opaque")) putSafe(key, res.clone());
    return res;
  }).catch(() => null);
  if (cached) {
    networkFetch.catch(() => {});
    return cached;
  }
  const res = await networkFetch;
  return res || Response.error();
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // HTML navigation: network-first with cached app shell fallback (works offline)
  if (req.mode === "navigate") {
    event.respondWith(networkFirst(req, "./index.html"));
    return;
  }

  // Note: Blogger story JSONP is not cached here because each request uses a unique callback name.

  // Live network feeds (latest / popular): stale-while-revalidate
  if (url.hostname === "365otg.github.io" && url.pathname.includes("/otg-index/")) {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }

  // Story leader images
  if (url.hostname.endsWith("blogger.googleusercontent.com") || url.hostname === "i.ytimg.com") {
    event.respondWith(staleWhileRevalidate(req));
    return;
  }

  // Same-origin assets, JSON data & almanac months: stale-while-revalidate
  if (url.origin === self.location.origin) {
    event.respondWith(staleWhileRevalidate(req));
  }
});
