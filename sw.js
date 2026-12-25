// Offline-Cache: Netz zuerst, bei Offline (oder nach 4 s) aus dem Cache
const CACHE='vokabeln-v5';
const SHELL=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','cards.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin){ // Schrift von Google: Cache zuerst
    e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res}).catch(()=>hit)));
    return;
  }
  const key=url.pathname.endsWith('cards.json')?new Request(url.origin+url.pathname):req;
  e.respondWith(new Promise(resolve=>{
    let done=false;
    const fromCache=()=>caches.match(key,{ignoreSearch:true}).then(hit=>{if(!done&&hit){done=true;resolve(hit)}return hit});
    const t=setTimeout(fromCache,4000);
    fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{
      clearTimeout(t);
      if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(key,copy))}
      if(!done){done=true;resolve(res)}
    }).catch(()=>{clearTimeout(t);fromCache().then(hit=>{if(!done){done=true;resolve(hit||new Response('Offline',{status:503}))}})});
  }));
});
