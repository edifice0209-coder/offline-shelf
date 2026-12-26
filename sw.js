const V='shell-ae915c305c',SHELL=['./','manifest.webmanifest','icon.png'];
/* iPhone Duo 対応。保存済みのページ（暗号化した中身）は作り直さず、開くときに CSS を差し込む。
   元のアーティファクトにも同じ CSS を入れてあり、目印 duo-fit があるページには何もしない。 */
const BACK='<a href="../" style="display:block;padding:12px 16px;font:700 15px -apple-system,sans-serif;color:inherit">← 一覧</a>';
/* 生化学マップと同じ形式：画面の端まで広げ、題名とボタンを上のバーに置く */
const head=(h,links)=>[['initial-scale=1"','initial-scale=1,viewport-fit=cover"'],[h,''],[BACK,'<div class="appbar">'+h+'<a href="../">← 一覧</a>'+links+'</div>']];
const FIT={
fes:{css:`@media(min-width:560px){.deadlines{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:900px) and (max-width:999px){.wrap{max-width:none}header.top{float:left;width:calc(50% - 16px);border-bottom:0}#map{float:right;width:calc(50% - 16px);padding-bottom:12px}#nowbar{clear:both}.deadlines{gap:32px}.rail,.pack,section>ul.plain{columns:2;column-gap:32px}.rail>li,.pack>li,section>ul.plain>li{break-inside:avoid}.gallery{grid-template-columns:repeat(6,minmax(0,1fr))}}
:root{--bar:calc(50px + max(6px,env(safe-area-inset-top)))}
body{padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.appbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:8px;margin:0 calc(-1*env(safe-area-inset-right)) 0 calc(-1*env(safe-area-inset-left));padding:max(6px,env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right)) 6px calc(16px + env(safe-area-inset-left));background:var(--paper)}
.appbar h1{flex:1;min-width:0;margin:0;font:700 17px/1.4 "Hiragino Sans","Noto Sans JP",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.appbar a{flex:none;display:flex;align-items:center;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card,var(--bg));color:var(--ink);font-size:15px;text-decoration:none}
@media(max-width:480px){.appbar h1{font-size:16px}.appbar a[href^="#"]{display:none}}
html{scroll-padding-top:calc(var(--bar) + 46px)}#nowbar{top:var(--bar);box-shadow:0 0 0 100vmax var(--accent-soft);clip-path:inset(0 -100vmax)}header.top{padding-top:14px}#big button{top:calc(12px + env(safe-area-inset-top))!important;right:calc(12px + env(safe-area-inset-right))!important}`,js:head('<h1>グラブルフェス2026 しおり</h1>','<a href="#map">MAP</a>')},
tokyo:{css:`@media(min-width:560px) and (max-width:760px){.spots,ol.walk{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}}
:root{--bar:calc(50px + max(6px,env(safe-area-inset-top)))}
body{padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.appbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:8px;margin:0 calc(-1*env(safe-area-inset-right)) 0 calc(-1*env(safe-area-inset-left));padding:max(6px,env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right)) 6px calc(16px + env(safe-area-inset-left));background:var(--sky)}
.appbar h1{flex:1;min-width:0;margin:0;font:700 17px/1.4 "Hiragino Sans","Noto Sans JP",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.appbar a{flex:none;display:flex;align-items:center;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card,var(--bg));color:var(--ink);font-size:15px;text-decoration:none}
@media(max-width:480px){.appbar h1{font-size:16px}.appbar a[href^="#"]{display:none}}
html{scroll-padding-top:var(--bar)}header{margin:0 calc(-1*env(safe-area-inset-right)) 0 calc(-1*env(safe-area-inset-left));padding:10px calc(max(5vw,16px) + env(safe-area-inset-right)) 0 calc(max(5vw,16px) + env(safe-area-inset-left))}#msg{bottom:calc(18px + env(safe-area-inset-bottom))}`,js:head('<h1>東京の行きたいところリスト</h1>','<a href="#bar">探す</a>')},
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
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('shell-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),p=u.pathname.match(/\/p\/(\w+)\.html$/);if(e.request.method!=='GET'||u.origin!==location.origin||/\.enc$|meta\.json$/.test(u.pathname))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r?(p?fit(r,p[1]):r):(e.request.mode==='navigate'&&/\/p\//.test(u.pathname)?Response.redirect(new URL('./',self.registration.scope)):fetch(e.request))))});
