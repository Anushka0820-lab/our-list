// Minimal service worker so the site can be installed as an app.
// It never stores pages, so updates always show up right away.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).catch(() => new Response("You are offline. Open the app again when you have internet.", { status: 503, headers: { "Content-Type": "text/plain" } })));
  }
});
