// Only so a page that can't load shows "You're offline". Nothing private is ever kept:
// the cache holds that one public page and the files it needs.
const CACHE = "ncheta-offline-v1";

async function prepare() {
  const cache = await caches.open(CACHE);
  const page = await fetch("/offline", { cache: "reload", credentials: "omit" });
  if (!page.ok) throw new Error("offline page unavailable");
  const html = await page.clone().text();
  const assets = [...new Set(html.match(/\/_next\/static\/[^"'\\\s)]+\.(?:js|css|woff2)/g) ?? [])];
  await cache.put("/offline", page);
  await cache.addAll(assets);
}

self.addEventListener("install", (event) => event.waitUntil(prepare().then(() => self.skipWaiting())));

self.addEventListener("activate", (event) =>
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  ),
);

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).catch(async () => {
        if (url.pathname === "/offline") return (await caches.match("/offline", { ignoreSearch: true })) ?? Response.error();
        return Response.redirect(`/offline?from=${encodeURIComponent(url.pathname + url.search)}`);
      }),
    );
  } else if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(fetch(request).catch(async () => (await caches.match(request)) ?? Response.error()));
  }
});
