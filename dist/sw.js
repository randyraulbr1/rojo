const CACHE='rojo-v35';
const ASSETS=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./jszip.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('rojo-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Red primero: con internet siempre carga la versión nueva y guarda una copia; sin internet usa la copia guardada.
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  const nav=req.mode==='navigate';
  const key=nav?'./index.html':req;
  e.respondWith(fetch(nav?req.url:req,{cache:'no-cache'}).then(res=>{
    if(res&&res.ok&&res.type==='basic'){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
    return res;
  }).catch(()=>caches.match(key,{ignoreSearch:true}).then(r=>r||caches.match(req,{ignoreSearch:true})).then(r=>r||Response.error())));
});
















