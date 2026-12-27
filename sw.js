// Keeps a copy of the app so that it opens with no internet. New versions load when online.
const NAME='planner-v1', FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fredoka-500.woff2','fredoka-600.woff2','nunito-500.woff2','nunito-700.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(NAME).then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))));
});
