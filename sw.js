const v='verum-site-ad4216c94c77',paths=['./auth.js','./','./index.html','./manifest.webmanifest','./icon.svg','./icon192.png','./icon512.png','./icon1024.png','./lago.webp']
self.addEventListener('install',e=>e.waitUntil(caches.open(v).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('verum-site-')&&k!==v).map(k=>caches.delete(k))))])))
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!paths.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return
u.search='';e.respondWith(caches.open(v).then(async c=>{try{let r=await fetch(e.request);if(r.ok)await c.put(u.href,r.clone());return r}catch{return c.match(u.href)}}))})

