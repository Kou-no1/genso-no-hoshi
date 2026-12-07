const VERSION="genso-shell-v0.9.1";
const SHELL=["./","./index.html","./style.css","./ui.css","./manifest.webmanifest","./assets/mark.svg","./assets/hero.svg","./assets/icon-192.png","./assets/icon-512.png","./assets/photo-catalog.json","./assets/specimens/manifest.json","./assets/fields/space.svg","./assets/fields/volcano.svg","./assets/fields/mine.svg","./assets/fields/ocean.svg","./assets/fields/life.svg","./assets/fields/future.svg","./assets/fields/unknown.svg","./src/app.js","./src/atlas-data.js","./src/classroom-engine.js","./src/classroom-ui.js","./src/compare.js","./src/elements.js","./src/field-data.js","./src/field-engine.js","./src/lab-engine.js","./src/lab-ui.js","./src/research-extra.js","./src/storage.js","./src/study.js","./src/tower-data.js","./src/tower-engine.js","./src/tower-ui.js","./src/ui-shell.js","./src/backup.js","./src/pwa.js"];
const root=new URL("./",self.registration.scope);
const urls=new Set(SHELL.map(p=>new URL(p,root).href));
self.addEventListener("install",event=>event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(SHELL))));
self.addEventListener("activate",event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("genso-shell-")&&key!==VERSION)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener("message",event=>{if(event.data?.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("fetch",event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=="GET"||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(req.mode==="navigate"){event.respondWith((async()=>{const cache=await caches.open(VERSION);const shell=await cache.match(new URL("index.html",root));if(shell)return shell;return fetch(req)})());return}
 if(!urls.has(u.href))return;
 event.respondWith((async()=>{const cache=await caches.open(VERSION);return (await cache.match(req))||fetch(req)})());
});
