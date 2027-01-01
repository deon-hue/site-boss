// Lets the game be installed, and opens the last copy when there's no internet.
// It always asks the internet first, so nobody is ever left on an old version.
const KEEP = 'site-boss-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('site-boss-') && k !== KEEP) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), home = new URL('./', self.registration.scope);
  if (r.method !== 'GET' || u.origin !== home.origin) return;
  const name = u.pathname.slice(home.pathname.length);
  const page = r.mode === 'navigate' && (name === '' || name === 'index.html');
  if (!page && !/^(acct|three-[\d.]+min)\.js$/.test(name)) return;
  const key = page ? home.href : home.href + name;
  e.respondWith((async () => {
    try {
      const a = await fetch(r);
      if (a.ok && !a.redirected) { const c = a.clone(); e.waitUntil(caches.open(KEEP).then(k => k.put(key, c)).catch(() => {})); }
      return a;
    } catch (x) {
      const old = await caches.match(key);
      if (old) return old;
      throw x;
    }
  })());
});
