const C='kids-game-box-v3';
const F=['./','index.html','pip.html','manifest.webmanifest','baloo600.woff2','baloo800.woff2','icon-180.png','icon-192.png',...'cow pig dog cat duck sheep horse chicken lion frog monkey elephant snake bee owl mouse bear wolf penguin'.split(' ').map(n=>`snd-${n}.mp3`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('kids-game-box-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
