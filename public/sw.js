// CybaKong PWA service worker.
// Deliberately network-only: do not cache authenticated pages, learning progress,
// account data, or other potentially private responses.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
