self.addEventListener("install", function() { self.skipWaiting(); });
self.addEventListener("activate", function(event) { event.waitUntil(self.clients.claim()); });

// iOS exige mostrar siempre una notificación al recibir un push.
self.addEventListener("push", function(event) {
  var data = {};
  try { data = event.data ? event.data.json() : {}; }
  catch (e) { data = { body: event.data ? event.data.text() : "" }; }
  event.waitUntil(self.registration.showNotification(data.title || "Mi Garaje", {
    body: data.body || "Tienes un vencimiento próximo.",
    icon: "icon-192.png",
    badge: "badge-96.png",
    tag: data.tag,
    data: { url: data.url || "./" }
  }));
});

self.addEventListener("notificationclick", function(event) {
  event.notification.close();
  var target = new URL((event.notification.data && event.notification.data.url) || "./", self.registration.scope).href;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list) {
    for (var i = 0; i < list.length; i++) {
      if ("focus" in list[i]) return list[i].focus();
    }
    return self.clients.openWindow(target);
  }));
});
