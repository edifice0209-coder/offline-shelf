const V='shell-e809276c75',SHELL=['./','manifest.webmanifest','icon.png'];
/* iPhone Duo 対応。保存済みのページ（暗号化した中身）は作り直さず、開くときに CSS を差し込む。
   元のアーティファクトにも同じ CSS を入れてあり、目印 duo-fit があるページには何もしない。 */
const FIT={
fes:{css:`@media(min-width:560px){.deadlines{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:900px) and (max-width:999px){.wrap{max-width:none}header.top{float:left;width:calc(50% - 16px);border-bottom:0}#map{float:right;width:calc(50% - 16px);padding-bottom:12px}#nowbar{clear:both}.deadlines{gap:32px}.rail,.pack,section>ul.plain{columns:2;column-gap:32px}.rail>li,.pack>li,section>ul.plain>li{break-inside:avoid}.gallery{grid-template-columns:repeat(6,minmax(0,1fr))}}`},
tokyo:{css:`@media(min-width:560px) and (max-width:760px){.spots,ol.walk{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}}`},
bio:{css:`#app{left:env(safe-area-inset-left);right:env(safe-area-inset-right)}
@media(min-width:900px){.open #read{position:static;width:min(50%,760px);border-left:1px solid var(--line)}}
@media(max-height:420px){.leg{flex-wrap:nowrap;overflow-x:auto}.leg div{flex:none;flex-wrap:nowrap}}`,
js:[["const wide=()=>innerWidth>=1000;","const mq=matchMedia('(min-width:900px)'),wide=()=>mq.matches;"],
["addEventListener('hashchange',route);","addEventListener('hashchange',route);\n// 開いたまま折りたたみ・回転したとき\nmq.addEventListener('change',()=>{$('#map').inert=!!cur&&!wide();mark(wide()&&cur<24?cur:0);if(cur&&wide())requestAnimationFrame(()=>requestAnimationFrame(()=>show(cur)))});"]]}};
const fit=async(r,id)=>{const f=FIT[id];if(!f)return r;const raw=r.clone();try{let t=await r.text();if(t.includes('duo-fit'))return raw;
if(!t.includes('</style>')||(f.js||[]).some(([a])=>!t.includes(a)))return raw;
t=t.replace('</style>',()=>'/* duo-fit */\n'+f.css+'\n</style>');for(const[a,b]of f.js||[])t=t.replace(a,()=>b);
return new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}})}catch(e){return raw}};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>{let was=false;e.waitUntil(caches.keys().then(k=>{const o=k.filter(x=>x.startsWith('shell-')&&x!==V);was=!!o.length;return Promise.all(o.map(x=>caches.delete(x)))}).then(()=>self.clients.claim()).then(()=>{if(was)self.clients.matchAll({type:'window'}).then(c=>c.forEach(w=>{if(!/\/p\//.test(w.url))w.navigate(w.url).catch(()=>{})}))}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),p=u.pathname.match(/\/p\/(\w+)\.html$/);if(e.request.method!=='GET'||u.origin!==location.origin||/\.enc$|meta\.json$/.test(u.pathname))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r?(p?fit(r,p[1]):r):(e.request.mode==='navigate'&&/\/p\//.test(u.pathname)?Response.redirect(new URL('./',self.registration.scope)):fetch(e.request))))});
