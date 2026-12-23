const C='kids-game-box-v7';
const F=['./','index.html','pip.html','manifest.webmanifest','baloo600.woff2','baloo800.woff2','icon-180.png','icon-192.png','sounds.json','sounds.bin'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kids-game-box-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* Pages: newest version from the internet first, saved copy when offline or slow. Everything else: saved copy first. */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const saved=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
 if(e.request.mode==='navigate'){e.respondWith((async()=>{
  const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;const c=await caches.open(C),k=new URL(e.request.url);k.search='';await c.put(k.href,r.clone());return r});
  net.catch(()=>{});const old=await saved();if(!old)return net;
  return Promise.race([net.catch(()=>old),new Promise(y=>setTimeout(()=>y(old),4000))])})());return}
 e.respondWith(saved().then(r=>r||fetch(e.request)))});
