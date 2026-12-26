const V='shell-0dd435f2eb',SHELL=['./','manifest.webmanifest','icon.png'];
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
/* 閉じた iPhone Duo では、Safari の操作ボタンが右端の帯に縦に並ぶ。帯の中にはページから置けないので、
   「← 一覧」などのボタンを帯のすぐ左、画面の右下に縦に並べる。ほかの端末や開いた画面では元の位置のまま。
   判定：iPhone で、画面の幅がページの幅より 40〜200px 広い（＝帯がある）か、Duo の外側画面の幅のとき */
const RAIL=`<style>#duo-rail{display:none}
html.duo #duo-rail{display:flex;flex-direction:column;gap:6px;position:fixed;right:6px;bottom:max(10px,env(safe-area-inset-bottom));z-index:20}
#duo-rail button{all:unset;box-sizing:border-box;width:52px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;font:700 11.5px/1.2 -apple-system,"Hiragino Sans",sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:light-dark(#fffffff0,#262b2ff0);color:light-dark(#1b2328,#eef2f4);border:1px solid light-dark(#8b979e,#66737b);box-shadow:0 1px 5px #0004}
#duo-rail button[data-big]{font-size:22px}#duo-rail button[aria-pressed=true]{background:light-dark(#1b2328,#eef2f4);color:light-dark(#fff,#1b2328)}
#duo-rail button:focus-visible{outline:3px solid #2f7fd0;outline-offset:2px}#duo-rail button[hidden]{display:none}
#duo-rail{transition:opacity .2s,visibility .2s}#duo-rail.away{opacity:0;visibility:hidden}
html.duo #view{margin-right:56px}html.duo .leg{margin-right:62px;padding-right:0}html.duo #msg{left:12px;transform:none;max-width:calc(100vw - 82px)}html.duo form.bar{padding-right:46px}
html.duo .duo-moved{display:none!important}</style>
<script>(()=>{const H=document.documentElement,q=s=>document.querySelector(s),back=q('a[href="../"]');if(!back)return;
const open=()=>!!q('.open #read'),L=[[back,()=>'一覧'],
[q('#add'),()=>'追加'],[q('#sort'),e=>/^駅順/.test(e.textContent)?'駅順':'エリア順'],[q('#hide'),e=>/^行った所も/.test(e.textContent)?'済を表示':'済を隠す'],
[q('#back'),()=>'マップ',open],[q('#zi'),()=>'+',()=>!open(),1],[q('#zo'),()=>'−',()=>!open(),1],[q('#za'),()=>'全体',()=>!open()]].filter(x=>x[0]);
const r=document.createElement('nav');r.id='duo-rail';r.setAttribute('aria-label','ページの操作');
const B=L.map(([e,t,on,big])=>{const b=document.createElement('button');b.type='button';if(big)b.dataset.big='';b.onclick=()=>{b.blur();e.click();sync()};r.append(b);e.classList.add('duo-moved');return b});
const sync=()=>{r.classList.remove('away');L.forEach(([e,t,on],i)=>{const b=B[i];b.textContent=t(e);b.setAttribute('aria-label',i?e.getAttribute('aria-label')||e.textContent.trim():'一覧へ戻る');const p=e.getAttribute('aria-pressed');if(p)b.setAttribute('aria-pressed',p);b.hidden=!!on&&!on()})};
const size=()=>{const w=H.clientWidth,g=screen.width-w;H.classList.toggle('duo',/iPhone/.test(navigator.userAgent)&&(g>=40&&g<=200||[382,466,594].includes(w)))};
document.body.append(r);sync();size();addEventListener('resize',()=>{size();sync()});
/* 読み進める間（下へ動かしたとき）は隠し、上へ少し戻すか、ページの先頭で出す */
const last=new WeakMap();addEventListener('scroll',e=>{const t=e.target===document?document.scrollingElement:e.target;if(!t||t.clientHeight<innerHeight*.5)return;const y=t.scrollTop,o=last.get(t)??0;if(y<40)r.classList.remove('away');else if(Math.abs(y-o)<8)return;else r.classList.toggle('away',y>o&&!r.contains(document.activeElement));last.set(t,y)},{capture:true,passive:true});
const m=q('#app');if(m)new MutationObserver(sync).observe(m,{attributes:true,attributeFilter:['class']})})()</script>`;
const fit=async(r,id)=>{const f=FIT[id]||{css:''},raw=r.clone();try{let t=await r.text();
if(!t.includes('duo-fit')&&t.includes('</style>')&&!(f.js||[]).some(([a])=>!t.includes(a))){
t=t.replace('</style>',()=>'/* duo-fit */\n'+f.css+'\n</style>');for(const[a,b]of f.js||[])t=t.replace(a,()=>b)}
if(!t.includes('duo-rail')){const i=t.lastIndexOf('</body>');t=i<0?t+RAIL:t.slice(0,i)+RAIL+t.slice(i)}
return new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}})}catch(e){return raw}};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>{let was=false;e.waitUntil(caches.keys().then(k=>{const o=k.filter(x=>x.startsWith('shell-')&&x!==V);was=!!o.length;return Promise.all(o.map(x=>caches.delete(x)))}).then(()=>self.clients.claim()).then(()=>{if(was)self.clients.matchAll({type:'window'}).then(c=>c.forEach(w=>{if(!/\/p\//.test(w.url))w.navigate(w.url).catch(()=>{})}))}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),p=u.pathname.match(/\/p\/(\w+)\.html$/);if(e.request.method!=='GET'||u.origin!==location.origin||/\.enc$|meta\.json$/.test(u.pathname))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r?(p?fit(r,p[1]):r):(e.request.mode==='navigate'&&/\/p\//.test(u.pathname)?Response.redirect(new URL('./',self.registration.scope)):fetch(e.request))))});
