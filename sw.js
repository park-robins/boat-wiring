/* Newest version when there is signal, saved copy when there is not (or after 3 seconds). */
const C='boat-4',FILES=['./','batteries/','two/','screen/','data/','all/','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('boat-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;u.search='';u.hash='';
 const saved=caches.match(u.href),net=fetch(u.href,{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected)await(await caches.open(C)).put(u.href,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{const old=await saved;if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),3000))])})())});
