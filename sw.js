const name='sprint-6c4e68966b90',files=["./","./index.html","./icon.png","./icon192.png","./icon512.png","./whale.svg","./manifest.webmanifest","./assets/index-zlJtCsx2.css","./assets/index-B-U1ryU_.js"]
 self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
 self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sprint-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
 self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(async c=>(await c.match(e.request,{ignoreSearch:true,ignoreVary:true}))||fetch(e.request)))}
 