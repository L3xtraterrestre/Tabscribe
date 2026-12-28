const C="tabscribe-v4";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k))))
      .then(()=>self.clients.claim())
  );
});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET"||!e.request.url.startsWith("http"))return;
  e.respondWith(
    fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}
      return r;
    }).catch(()=>caches.match(e.request))
  );
});
