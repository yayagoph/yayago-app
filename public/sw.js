// Yayago service worker: makes the app shell available offline.
// Bump VERSION to invalidate old caches after a deploy that changes cached routes.
const VERSION = "v4";
const CACHE = `yayago-${VERSION}`;

const PRECACHE = [
  "/theme-init.js",
  "/",
  "/welcome",
  "/onboarding",
  "/yayas",
  "/bookings",
  "/messages",
  "/profile",
  "/manifest.webmanifest",
  "/icons/icon.svg",
  "/brand/yayago-light.svg",
  "/brand/yayago-dark.svg",
  "/icons/icon-192.png",
  ...Array.from({ length: 12 }, (_, i) => `/avatars/${i + 1}.svg`),
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Hashed build assets never change: serve from cache first.
  if (
    url.pathname.startsWith("/_next/static/") ||
    /^\/(icons|avatars)\//.test(url.pathname)
  ) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Pages and RSC payloads: try the network, fall back to the last cached copy.
  if (
    request.mode === "navigate" ||
    url.searchParams.has("_rsc") ||
    request.headers.get("RSC")
  ) {
    event.respondWith(networkFirst(request, request.mode === "navigate"));
    return;
  }

  event.respondWith(networkFirst(request, false));
});

async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
  return response;
}

async function networkFirst(request, isNavigation) {
  try {
    const response = await fetch(request);
    if (response.ok) (await caches.open(CACHE)).put(request, response.clone());
    return response;
  } catch (err) {
    const cached = await caches.match(request, { ignoreSearch: isNavigation });
    if (cached) return cached;
    if (isNavigation) {
      const shell = await caches.match("/");
      if (shell) return shell;
    }
    throw err;
  }
}
