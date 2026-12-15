/* Lakeeta service worker: offline shell. Supabase/API calls are never cached. */
const V="lakeeta-v1",FILES=["./","index.html","config.js","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","privacy.html","terms.html","delete-account.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||u.origin!==location.origin)return;
 e.respondWith((async()=>{
  try{const res=await fetch(r);
   if(res.ok){const c=await caches.open(V);c.put(r,res.clone());return res}
   if(r.mode==="navigate"){const f=await caches.match("index.html");if(f)return f}
   return res}
  catch(err){const m=await caches.match(r);if(m)return m;
   if(r.mode==="navigate"){const f=await caches.match("index.html")||await caches.match("./");if(f)return f}
   return new Response("offline",{status:503,headers:{"Content-Type":"text/plain"}})}})())});
