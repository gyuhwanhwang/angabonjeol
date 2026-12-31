/* 인터넷이 없어도 열리게: 처음 한 번 받아 두고, 연결되면 새 버전을 조용히 받는다 */
const V='jeol-c5ab16b342',F=["./", "temples.json", "map.json", "manifest.webmanifest", "icon.png", "icon-192.png", "qr-lib.js", "p2p.js", "fonts/Pretendard-Bold.woff2", "fonts/Pretendard-Regular.woff2", "fonts/Pretendard-SemiBold.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jeol-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method==='POST'&&u.origin===location.origin&&u.pathname.endsWith('/share')){e.respondWith((async()=>{try{const d=await e.request.formData(),f=d.get('f'),t=f&&f.text?await f.text():[d.get('title'),d.get('text')].filter(Boolean).join('\n');await(await caches.open('in-box')).put('in',new Response(t))}catch(x){}return Response.redirect(new URL('./?s='+Date.now()+'#in',self.registration.scope).href,303)})());return}
if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
