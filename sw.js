const V='mapviewer-3.38.0';
const CORE=["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];
const FONTS=["fonts/naz.ttf", "fonts/nazb.ttf", "fonts/titr.ttf", "fonts/lotus.ttf", "fonts/zar.ttf", "fonts/yagut.ttf", "fonts/mitra.ttf", "fonts/traffic.ttf", "fonts/calibri.ttf", "fonts/calibrib.ttf", "fonts/calibrii.ttf", "fonts/calibriz.ttf"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(async c=>{
  await Promise.all(CORE.map(u=>c.add(u).catch(()=>{})));
  await Promise.all(FONTS.map(u=>c.add(u).catch(()=>{})));
}).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
