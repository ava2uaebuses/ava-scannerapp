const cacheName='ava-scanner-shell-v1';
const scope=self.registration.scope;
const shell=['./index.html','./app-shell.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const urls=new Set(shell.map(path=>new URL(path,scope).href));
const index=new URL('./index.html',scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(shell.map(path=>new Request(new URL(path,scope),{cache:'reload'})));
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('ava-scanner-shell-')&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(req.mode==='navigate' && (url.pathname===new URL(scope).pathname || url.pathname===new URL(index).pathname)){
    event.respondWith((async()=>{
      const cache=await caches.open(cacheName);
      return (await cache.match(index)) || fetch(req);
    })());
  }else if(urls.has(url.href)){
    event.respondWith((async()=>{
      const cache=await caches.open(cacheName);
      return (await cache.match(req)) || fetch(req);
    })());
  }
});