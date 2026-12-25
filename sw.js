const C='app-5',LIB=['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','poster.jpg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.pathname.endsWith('.mp4'))return;
 const keep=x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r.mode=='navigate'?'./':r,y))}return x};
 if(u.origin==location.origin)e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r.mode=='navigate'?'./':r)));
 else if(LIB.includes(u.host))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(keep)))});
