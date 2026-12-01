import {assets} from './offline-assets.js';
const CACHE='muse-shell-20-rc1';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...assets,'./offline-assets.js','./sw.js']))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('muse-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;const url=new URL(r.url);const allowed=assets.some(a=>new URL(a,self.registration.scope).href===url.href);if(r.mode==='navigate'){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(x=>x||fetch(r)));return}if(allowed)e.respondWith(caches.open(CACHE).then(c=>c.match(r)).then(x=>x||fetch(r)));});
