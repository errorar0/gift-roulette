const version='gift-roulette-v1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','app.js','style.css','grain.png','192.png','512.png','app.webmanifest'])))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)))
