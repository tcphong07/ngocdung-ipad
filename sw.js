// có mạng thì lấy bản mới nhất, mất mạng thì chạy bản đã lưu
const K='nd-9ab7fe59',F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k!==K).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const luu=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'));
 e.respondWith(Promise.race([fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const b=r.clone();caches.open(K).then(c=>c.put(e.request,b))}return r}),new Promise((_,x)=>setTimeout(x,4000))]).catch(luu))});
