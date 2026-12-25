// Works offline: the newest page when there is a connection, the saved one when there is not.
const C='kanakku-1',F=['./','./index.html','./manifest.webmanifest','./anek-latin.woff2','./anek-latin-ext.woff2','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kanakku-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const get=()=>{const a=new AbortController(),t=setTimeout(()=>a.abort(),3000);return fetch(r.mode==='navigate'?r.url:r,{signal:a.signal,cache:'no-cache'}).then(x=>{clearTimeout(t);if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,y))}return x})};
  e.respondWith(r.mode==='navigate'?get().catch(()=>caches.match('./')):caches.match(r).then(x=>x||get()))});
