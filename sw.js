const C="markgubben-3acf04a7",F=["./", "index.html", "manifest.webmanifest", "hall1.jpg", "hall2.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "img/tysslinge.png", "img/z.png", "img/tegab.png", "img/guide.png", "img/selma.jpg", "fnt/bungee.woff2", "fnt/barlow-400.woff2", "fnt/barlow-600.woff2", "fnt/barlow-800.woff2"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(async k=>{const old=k.filter(n=>n!==C);await Promise.all(old.map(n=>caches.delete(n)));await self.clients.claim()}))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;const page=r.mode==="navigate"||/\/$|\.html$/.test(new URL(r.url).pathname);
 if(page){e.respondWith(fetch(r.url,{cache:"no-cache"}).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
