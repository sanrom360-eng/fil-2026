const C="fil2026-v3";const F=["./","index.html","manifest.json","icon-192.png","icon-512.png","mapa.pdf"];
const COVER=/openlibrary\.org|archive\.org|books\.google|googleusercontent/;
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=="fil-covers").map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const cover=COVER.test(r.url);
 // la app: primero red (para recibir actualizaciones), si no hay señal usa la copia guardada
 if(!cover&&new URL(r.url).origin===location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match("index.html"))));return}
 // portadas y demás: primero la copia guardada
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const cp=res.clone();caches.open(cover?"fil-covers":C).then(c=>c.put(r,cp))}return res})))});
