const CACHE_NAME='tarifas-fusaya-v4';
const ARCHIVOS=['./','./index.html','./lugares.json','./manifest.json','./icon-192.png?v=4','./icon-512.png?v=4'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await cache.addAll(ARCHIVOS);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(n=>n.startsWith('tarifas-fusaya-')&&n!==CACHE_NAME).map(n=>caches.delete(n)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(!url.href.startsWith(self.registration.scope))return;
 const scope=new URL(self.registration.scope),path=url.pathname.slice(scope.pathname.length);
 const navigation=req.mode==='navigate'&&(path===''||path==='index.html');
 const fallback=path==='lugares.json'||path==='manifest.json';
 if(navigation||fallback){
  event.respondWith((async()=>{try{return await fetch(req)}catch(error){const cache=await caches.open(CACHE_NAME);return await cache.match(req,{ignoreSearch:true})||await cache.match(new URL(navigation?'./index.html':'./'+path,self.registration.scope))||Response.error()}})());return;
 }
 if((path==='icon-192.png'||path==='icon-512.png')&&url.search==='?v=4'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME);return await cache.match(req)||await fetch(req)})());
 }
});
