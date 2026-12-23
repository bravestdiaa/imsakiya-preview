const C='imsakiya-preview-v17-11b';
const Q='imsakiya-preview-quran';
const FILES=['./','./index.html','./app.css','./app.js','./data/times.js','./data/content.js','./data/audio.js','./manifest.webmanifest',
 './fonts/Cairo.woff2','./fonts/Amiri-Regular.woff2','./fonts/Amiri-Bold.woff2',
 './media/skyline.webp','./media/club_logo_sm.webp','./media/club_logo_white_sm.webp','./media/club_logo_sm.png','./media/club_logo_white_sm.png',
 './media/club_logo_720_white.png','./media/club_logo_anim_white.webp','./media/club_logo_anim_white.apng','./media/club_logo_anim_light.webp','./media/club_logo_anim_light.apng','./media/club_logo_720.png',
 './media/club_name_gold.webp','./media/club_name_gold.png','./media/ramadan_mubarak_gold.webp','./media/ramadan_mubarak_gold.png','./media/kul_aam_gold.webp','./media/kul_aam_gold.png',
 './icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
const KEEP=new Set([C,Q]);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('imsakiya-preview')&&!KEEP.has(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
async function netFirst(req,cacheName){const c=await caches.open(cacheName);try{const r=await fetch(req,{cache:'no-store'});if(r&&r.ok)c.put(req,r.clone());return r;}catch(e){return (await c.match(req,{ignoreSearch:true}))||(await c.match('./index.html'));}}
async function cacheFirst(req,cacheName){const c=await caches.open(cacheName);const hit=await c.match(req,{ignoreSearch:true});if(hit)return hit;const r=await fetch(req);if(r&&r.ok)c.put(req,r.clone());return r;}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return; // الصوت من الإنترنت مباشرة
 if(/\/sw\.js$/.test(u.pathname))return;
 if(e.request.mode==='navigate'||/\/(index\.html)?$/.test(u.pathname)){e.respondWith(netFirst(e.request,C));return;}
 if(/\/quran\/juz\d+\.json$/.test(u.pathname)){e.respondWith(cacheFirst(e.request,Q));return;}
 if(/\.(js|css|webmanifest)$/.test(u.pathname)){e.respondWith(netFirst(e.request,C));return;}
 e.respondWith(cacheFirst(e.request,C));
});
