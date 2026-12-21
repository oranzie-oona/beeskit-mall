const C='bk-v17';
const CORE=['/','/app.css?v=12','/app.js?v=17','/didi.js?v=1','/i18n.js?v=11','/assets/c-main.webp?v=7','/assets/c-front.webp?v=7','/assets/fonts/pd-Regular.woff2','/assets/fonts/pd-Black.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function put(r,res){if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;const u=new URL(r.url);if(u.origin!==location.origin||/\.(mp3|mp4)$/.test(u.pathname))return;
  // 페이지(HTML): 새 버전 우선, 2.5초 안에 안 오면 저장본으로 먼저 보여 줌
  if(r.mode==='navigate'){e.respondWith(new Promise(res=>{let done=false;const net=fetch(r).then(x=>put(r,x));
    const t=setTimeout(()=>caches.match(r).then(m=>m||caches.match('/')).then(m=>{if(m&&!done){done=true;res(m)}}),2500);
    net.then(x=>{clearTimeout(t);if(!done){done=true;res(x)}}).catch(()=>caches.match(r).then(m=>m||caches.match('/')).then(m=>{if(!done){done=true;res(m||Response.error())}}))}));return}
  // 그림·글꼴·스크립트: 저장본이 있으면 바로 쓰고, 뒤에서 새로 받아 둠
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(x=>put(r,x)).catch(()=>m);return m||net}))});
