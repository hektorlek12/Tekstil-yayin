self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow('./')); });
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || !(u.origin === location.origin || /jsdelivr|cdnjs|fonts\.g/.test(u.host))) return;
  e.respondWith(caches.open('v1').then(async c => {
    const hit = await c.match(e.request);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (e.request.mode === 'navigate') return net.catch(() => hit);
    return hit || net;
  }));
});
self.addEventListener('push', e => {
  const d = e.data ? e.data.json() : {};
  e.waitUntil(self.registration.showNotification(d.title || 'Bildirim', { body: d.body || '', icon: 'icon-192.png' }));
});
