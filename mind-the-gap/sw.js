// Replaces the game's old service worker at this address. It deletes the game's offline cache,
// unregisters itself and reloads open tabs, which then hit the redirect to the new domain.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil((async () => {
  await self.clients.claim();
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith("mtg-")).map(k => caches.delete(k))); // only the game's caches; other sites share this origin
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: "window" })) { try { await c.navigate(c.url); } catch (err) {} }
})()));
