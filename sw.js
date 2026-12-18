const C='beit-v21';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    try{ await self.clients.claim(); }catch(err){}
    try{
      const keys=await caches.keys();
      await Promise.all(keys.filter(k=>k!==C).map(k=>caches.delete(k)));
    }catch(err){}
    try{
      const cs=await self.clients.matchAll({type:'window'});
      cs.forEach(c=>{ try{ c.navigate(c.url); }catch(err){} });
    }catch(err){}
  })());
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin) return;
  const nav=(e.request.mode==='navigate')||u.pathname.endsWith('/')||u.pathname.endsWith('index.html');
  e.respondWith(caches.open(C).then(async c=>{
    if(nav){                                  /* الصفحة نفسها: الشبكة الأول عشان أي شاشة جديدة تبان فورًا */
      try{ const r=await fetch(e.request); if(r&&r.ok) c.put(e.request,r.clone()); return r; }
      catch(err){ const hit=await c.match(e.request); if(hit) return hit; throw err; }
    }
    const hit=await c.match(e.request);
    const net=fetch(e.request).then(r=>{ if(r.ok) c.put(e.request,r.clone()); return r; }).catch(()=>hit);
    return hit||net;
  }));
});
