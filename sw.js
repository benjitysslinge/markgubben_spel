const C="markgubben-v4",F=["./", "index.html", "manifest.webmanifest", "hall1.jpg", "hall2.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "img/tysslinge.png", "img/z.png", "img/tegab.png", "img/guide.png", "fnt/bungee.woff2", "fnt/barlow-400.woff2", "fnt/barlow-600.woff2", "fnt/barlow-800.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
