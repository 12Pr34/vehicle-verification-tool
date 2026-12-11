const V='vpv-20261211162755';
const PRE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/html5-qrcode.min.js','lib/xlsx.full.min.js','lib/tesseract.min.js','lib/worker.min.js','lib/eng.traineddata.gz','lib/tesseract-core-simd-lstm.wasm.js','lib/tesseract-core-lstm.wasm.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.url.includes('/lib/')){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res})));return}
 e.respondWith(fetch(r).then(res=>{const u=new URL(r.url);u.search='';const c=res.clone();if(res.ok)caches.open(V).then(x=>x.put(u.href,c));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))});