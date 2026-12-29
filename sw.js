// Keeps the app working with no reception: fresh copy when online, saved copy when not.
const C='bogged-1';
const FILES=['./','index.html','stations.json','coast.json','tide-predictor.js','leaflet.js','leaflet.css','manifest.webmanifest','icon.png','icon-apple.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return; // map tiles use the browser's own cache
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const r=await fetch(e.request,{signal:AbortSignal.timeout(5000)});if(r.ok)c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request,{ignoreSearch:true})||Response.error()}})());
});
