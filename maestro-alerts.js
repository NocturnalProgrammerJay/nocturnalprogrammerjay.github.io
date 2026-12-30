// Shows Day Maestro's alerts. It does nothing else and never touches the pages.
addEventListener('push', e => {
  let m = {}; try { m = e.data.json(); } catch { /* shown with the default words */ }
  e.waitUntil(registration.showNotification(m.title || 'Day Maestro', { body: m.body || 'Your next stop is coming up.', tag: m.tag, icon: '/images/maestro-192.png', badge: '/images/maestro-192.png' }));
});
addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(l => { const open = l.find(c => new URL(c.url).pathname.match(/^\/(maestro|planner)/)); return open ? open.focus() : clients.openWindow('/maestro'); }));
});
