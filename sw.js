const version='gift-roulette-v14'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','index.html','app.js?v=7','style.css?v=14','Manrope.ttf','grain.png','192.png','512.png','app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(e.request.method!=='GET')return
 e.respondWith(caches.open(version).then(async cache=>{
  if(e.request.mode==='navigate'){
   try{return await fetch(e.request)}catch{return cache.match('./')}
  }
  return await cache.match(e.request)||fetch(e.request)
 }))
}
