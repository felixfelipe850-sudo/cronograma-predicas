const CACHE='felix-predicas-v1.2';self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./base.js','./manifest.json','./icon-192.png','./icon-512.png']))));self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('felix-predicas-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
