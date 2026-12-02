'use strict';
const RELEASE='20261202-realm1';
const CACHE='calculus-quest-'+RELEASE;
const FILES=['./','index.html','style.css?v='+RELEASE,'loader.js?v='+RELEASE,'questions.js?v='+RELEASE,'engine.js?v='+RELEASE,'realm.js?v='+RELEASE,'progress.js?v='+RELEASE,'app.js?v='+RELEASE,'icon.svg'];
/* addAll is atomic: a partially downloaded release never replaces a working cache. */
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES);await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('calculus-quest-')&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
  const req=event.request,url=new URL(req.url),scope=new URL(self.registration.scope);
  if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  if(req.mode==='navigate'){
    event.respondWith((async()=>{
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),3500);
      try{const response=await fetch(req,{signal:controller.signal});if(response.ok)return response;throw new Error('Navigation failed');}
      catch{const cached=await caches.match(new URL('./',scope).href);return cached||new Response('暂时无法连接，请联网后重试。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
      finally{clearTimeout(timer);}
    })());
    return;
  }
  /* A newer page must fetch its own release, rather than use stale dependency code. */
  if(url.searchParams.has('v')&&url.searchParams.get('v')!==RELEASE)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE),key=new URL(req.url);key.searchParams.delete('retry');
    const cached=await cache.match(key.href);return cached||fetch(req);
  })());
});
