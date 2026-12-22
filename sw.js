"use strict";
// Offline support. Pages and deal data: network first (always fresh when online), cached copy when offline.
// Versioned app files (?v=hash), libraries, fonts and icons: cache first. Other sites (map, rates) are never cached here.
const CACHE="hatavot-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","benefits.json","manifest.webmanifest","icon-192.png"])).catch(()=>{}));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const fresh=r.mode==="navigate"||u.pathname.endsWith("/benefits.json")||u.pathname.endsWith("/rates.json")||u.pathname.endsWith("/");
 if(fresh){e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r.mode==="navigate"?"./":r,cp))}return res}).catch(()=>caches.match(r.mode==="navigate"?"./":r,{ignoreSearch:true})));return}
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})))});
