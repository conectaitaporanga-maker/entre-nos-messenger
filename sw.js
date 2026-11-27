const CACHE='entre-nos-shell-v2';
self.addEventListener('install',event=>{event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(['/offline.html','/icon.svg']);await self.skipWaiting()})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys()){if(key.startsWith('entre-nos-shell-')&&key!==CACHE)await caches.delete(key)}await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
  if(event.request.mode!=='navigate'||new URL(event.request.url).origin!==self.location.origin)return;
  event.respondWith((async()=>{try{const response=await fetch(event.request,{cache:'no-store'});if(response.status>=500)throw Error('Servidor indisponível');return response}catch{const cache=await caches.open(CACHE);return await cache.match('/offline.html')||new Response('Entre Nós: sem conexão. Tente novamente.',{headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());
});