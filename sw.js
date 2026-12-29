const V='shell-cb549d5342',SHELL=['./','split.html','manifest.webmanifest','icon.png'];
/* iPhone Duo 対応。保存済みのページ（暗号化した中身）は作り直さず、開くときに CSS を差し込む。
   元のアーティファクトにも同じ CSS を入れてあり、目印 duo-fit があるページには何もしない。 */
/* 生化学マップと同じ形式：画面の端まで広げ、題名とボタンを上のバーに置く。目印は class="appbar" */
const BACK='<a href="../" style="display:block;padding:12px 16px;font:700 15px -apple-system,sans-serif;color:inherit">← 一覧</a>',LIST='<a href="../">← 一覧</a>';
const barCss=(bg,more)=>`/* appbar */
:root{--bar:calc(50px + max(6px,env(safe-area-inset-top)))}
body{padding:0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
.appbar{position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:8px;margin:0 calc(-1*env(safe-area-inset-right)) 0 calc(-1*env(safe-area-inset-left));padding:max(6px,env(safe-area-inset-top)) calc(8px + env(safe-area-inset-right)) 6px calc(16px + env(safe-area-inset-left));background:${bg}}
.appbar h1{flex:1;min-width:0;margin:0;font:700 17px/1.4 "Hiragino Sans","Noto Sans JP",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.appbar a{flex:none;display:flex;align-items:center;height:44px;padding:0 12px;border:1px solid var(--line);border-radius:8px;background:var(--card,var(--bg));color:var(--ink);font-size:15px;text-decoration:none}
@media(max-width:480px){.appbar h1{font-size:16px}.appbar a[href^="#"]{display:none}}
${more}
</style>`;
const BAR={
fes:{h:'<h1>グラブルフェス2026 しおり</h1>',a:'<a href="#map">MAP</a>',css:barCss('var(--paper)',`html{scroll-padding-top:calc(var(--bar) + 46px)}#nowbar{top:var(--bar);box-shadow:0 0 0 100vmax var(--accent-soft);clip-path:inset(0 -100vmax)}header.top{padding-top:14px}#big button{top:calc(12px + env(safe-area-inset-top))!important;right:calc(12px + env(safe-area-inset-right))!important}`)},
tokyo:{h:'<h1>東京の行きたいところリスト</h1>',a:'<a href="#bar">探す</a>',css:barCss('var(--sky)',`html{scroll-padding-top:var(--bar)}header{margin:0 calc(-1*env(safe-area-inset-right)) 0 calc(-1*env(safe-area-inset-left));padding:10px calc(max(5vw,16px) + env(safe-area-inset-right)) 0 calc(max(5vw,16px) + env(safe-area-inset-left))}#msg{bottom:calc(18px + env(safe-area-inset-bottom))}`)}};
/* 棚での呼び名。保存済みのページの題名を、開くときに置き換える（元のアーティファクトの題名は変えない） */
const NAME={tokyo:['東京の行きたいところリスト','旅行リスト'],note:['ノート','実験ノート']};
/* 2画面（split.html）の中のページ。端末の余白は親が渡す（--sa-*）。片方で付けた「行った」などを、もう片方が古い内容で上書きしないようにもする */
const pane=t=>t.replace(/env\(safe-area-inset-(top|right|bottom|left)\)/g,'var(--sa-$1,0px)').replace('const fire=()=>cb&&cb(',x=>"addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){m=new Map(JSON.parse(e.newValue));fire()}});"+x);
const html=t=>new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}});
const name=(t,id)=>{const n=NAME[id];if(n)for(const g of['title','h1'])t=t.replace(`<${g}>${n[0]}</${g}>`,`<${g}>${n[1]}</${g}>`);return t};
const bar=(t,id)=>{const b=BAR[id];if(!b||!t.includes(BACK))return t;
if(t.includes('<div class="appbar">'+b.h))return t.replace(BACK,'').replace('<div class="appbar">'+b.h,x=>x+LIST);
const v='initial-scale=1"';if([v,b.h,'</style>'].some(x=>!t.includes(x)))return t;
return t.replace(v,'initial-scale=1,viewport-fit=cover"').replace('</style>',()=>b.css).replace(b.h,'').replace(BACK,()=>'<div class="appbar">'+b.h+LIST+b.a+'</div>')};
const FIT={
fes:{css:`@media(min-width:560px){.deadlines{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:900px) and (max-width:999px){.wrap{max-width:none}header.top{float:left;width:calc(50% - 16px);border-bottom:0}#map{float:right;width:calc(50% - 16px);padding-bottom:12px}#nowbar{clear:both}.deadlines{gap:32px}.rail,.pack,section>ul.plain{columns:2;column-gap:32px}.rail>li,.pack>li,section>ul.plain>li{break-inside:avoid}.gallery{grid-template-columns:repeat(6,minmax(0,1fr))}}`},
tokyo:{css:`@media(min-width:560px) and (max-width:760px){.spots,ol.walk{grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}}`},
bio:{css:`#app{left:env(safe-area-inset-left);right:env(safe-area-inset-right)}
@media(min-width:900px){.open #read{position:static;width:min(50%,760px);border-left:1px solid var(--line)}}
@media(max-height:420px){.leg{flex-wrap:nowrap;overflow-x:auto}.leg div{flex:none;flex-wrap:nowrap}}`,
js:[["const wide=()=>innerWidth>=1000;","const mq=matchMedia('(min-width:900px)'),wide=()=>mq.matches;"],
["addEventListener('hashchange',route);","addEventListener('hashchange',route);\n// 開いたまま折りたたみ・回転したとき\nmq.addEventListener('change',()=>{$('#map').inert=!!cur&&!wide();mark(wide()&&cur<24?cur:0);if(cur&&wide())requestAnimationFrame(()=>requestAnimationFrame(()=>show(cur)))});"]]}};
/* 閉じた iPhone Duo では、Safari の操作ボタンが右端の帯に縦に並ぶ。viewport-fit=cover のページは帯の下まで
   広がるので、「← 一覧」などのボタンを帯の中の右下に縦に並べる（生化学マップで実機表示を本人が確認した形）。
   開いた画面も同じ：横向きは右の帯、縦向きは上の帯（時計などのある右端 144px は空ける）に横並び。
   縦向きの帯は 82px あるが、余白が目立つので 62px に詰めた（本人の希望）。
   閉じた横向きは右下にカメラがあるので 90px 上げる。左右逆に回したときは左の帯。寸法は safearea.info（Xcode 27.1）。
   cover のないページでは帯のすぐ左になる。ほかの端末や開いた画面では元の位置のまま。
   判定：iPhone で、画面の幅がページの幅より 40〜200px 広い（＝帯がある）か、右・左の片側だけ、または Duo を開いた縦向きの幅で上に24px以上の余白（safe-area）があるか、Duo の外側画面の幅のとき */
/* 見た目（12/29、本人の希望）：Duo では中身を帯の下まで、画面の両端いっぱいに広げる。上のバーと右のボタンは半透明のガラス風にし、
   下へ読み進めると隠れ、上へ少し戻すか先頭で出る（html.bar-off）。先頭では元の地の色のまま（html.scrolled で切り替え）。
   Apple の Liquid Glass そのものは Web から使えないので、背景のぼかしと縁の光で似せている */
const GLASS=`html{--gl:light-dark(#ffffff94,#1d23278f);--gl-e:light-dark(#ffffffb3,#ffffff2e);--gl-s:inset 0 1px 0 light-dark(#ffffffd9,#ffffff40),inset 0 -1px 0 light-dark(#ffffff59,#ffffff14),0 3px 14px #00000026}
.appbar,#read .bar,.sub{transition:transform .28s ease,background-color .2s,visibility .28s}
html.scrolled .appbar,#read .bar{background:var(--gl)!important;-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:var(--gl-s)}
html.scrolled .appbar :is(a,button):not([aria-pressed=true]){background:light-dark(#ffffff73,#ffffff1a);border-color:var(--gl-e)}
html.bar-off :is(.appbar,#read .bar){transform:translateY(-110%);visibility:hidden}
html.scrolled .sub{background:none}html.scrolled .sub>*{background:var(--gl);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);border-color:var(--gl-e);box-shadow:var(--gl-s)}html.bar-off .sub{transform:translateY(-300%);visibility:hidden}
#nowbar{transition:top .28s ease}html.bar-off #nowbar{top:env(safe-area-inset-top);clip-path:inset(-100px -100vmax 0)}
#read .bar{position:absolute;inset:0 0 auto;z-index:2;border-bottom:0}#read #scroll{padding-top:var(--bar,calc(50px + max(6px,env(safe-area-inset-top))))}@media(min-width:900px){.open #read{position:relative}}
html.duo body{padding-left:0;padding-right:0}html.duo .appbar{margin-left:0;margin-right:0}html.duo body>header{margin-left:0;margin-right:0;padding-left:max(5vw,16px);padding-right:max(5vw,16px)}html.duo body>main{max-width:none}html.duo #app{left:0;right:0}
@media(prefers-reduced-transparency:reduce){html{--gl:light-dark(#fff,#1d2327)}}`;
const RAIL=`<style>${GLASS}
#duo-rail{display:none}#duo-edge{position:fixed;visibility:hidden;pointer-events:none;width:0;height:0;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left)}
html.duo #duo-rail{display:flex;flex-direction:column;gap:6px;position:fixed;right:6px;bottom:max(10px,env(safe-area-inset-bottom));z-index:20}
#duo-rail button{all:unset;box-sizing:border-box;width:52px;height:48px;border-radius:14px;display:flex;align-items:center;justify-content:center;text-align:center;font:700 11.5px/1.2 -apple-system,"Hiragino Sans",sans-serif;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;color:light-dark(#1b2328,#eef2f4)}
#duo-rail{border-radius:18px;background:var(--gl);-webkit-backdrop-filter:blur(18px) saturate(180%);backdrop-filter:blur(18px) saturate(180%);box-shadow:0 0 0 1px var(--gl-e),var(--gl-s)}
#duo-rail button[data-big]{font-size:22px}#duo-rail button[aria-pressed=true]{background:light-dark(#1b2328,#eef2f4);color:light-dark(#fff,#1b2328)}
#duo-rail button:focus-visible{outline:3px solid #2f7fd0;outline-offset:2px}#duo-rail button[hidden]{display:none}
#duo-rail{transition:opacity .2s,visibility .2s}#duo-rail.away{opacity:0;visibility:hidden}
html.duo .leg{padding-right:max(66px,env(safe-area-inset-right))}html.duo #msg{left:12px;transform:none;max-width:calc(100vw - 20px - max(62px,env(safe-area-inset-right)))}html.duo form.bar{padding-right:max(0px,46px - env(safe-area-inset-right))}
html.duo .duo-moved{display:none!important}
html.duo-cam #duo-rail{bottom:90px}html.duo-cam #duo-rail:has(button:nth-child(5)):not(:has([data-big])){gap:4px}html.duo-cam #duo-rail:has(button:nth-child(5)):not(:has([data-big])) button{height:40px}html.duo-cam #duo-rail:has(button:nth-child(6)):not(:has([data-big])){z-index:40}html.duo{--rb:max(10px,env(safe-area-inset-bottom))}html.duo-cam{--rb:90px}html.duo:not(.duo-top) #duo-rail:has(button:nth-child(7)):not(:has([data-big])){gap:3px;z-index:40}html.duo:not(.duo-top) #duo-rail:has(button:nth-child(7)):not(:has([data-big])) button{height:min(48px,calc((100dvh - var(--rb) - 5px - 3px*var(--n))/var(--n)))}html.duo-left #duo-rail{right:auto;left:6px}
@media(max-height:560px){html.duo:not(.duo-top) #duo-rail:has(button:nth-child(9)):not(:has([data-big])){display:grid;grid-template-columns:38px 38px;right:3px}html.duo-left:not(.duo-top) #duo-rail:has(button:nth-child(9)):not(:has([data-big])){right:auto;left:3px}html.duo:not(.duo-top) #duo-rail:has(button:nth-child(9)):not(:has([data-big])) button{width:38px;font-size:11px;padding:0 2px;word-break:keep-all;height:min(46px,calc((100dvh - var(--rb) - 20px)/5))}}
html.duo-top{--bar:62px}html.duo-top #duo-rail{flex-direction:row;top:7px;bottom:auto;right:152px;z-index:40}
html.duo-top #duo-rail:has(button:nth-child(6)):not(:has([data-big])){gap:3px}html.duo-top #duo-rail:has(button:nth-child(6)):not(:has([data-big])) button{width:45px;font-size:10.5px}html.duo-top #duo-rail:has(button:nth-child(7)):not(:has([data-big])) button{padding:0 3px;word-break:keep-all}html.duo-top #duo-rail:has(button:nth-child(9)):not(:has([data-big])){gap:2px}html.duo-top #duo-rail:has(button:nth-child(9)):not(:has([data-big])) button{width:38px;padding:0 2px;font-size:10.5px}html.duo-top:has(#want) .appbar h1{font-size:16px}
html.duo-top :is(.appbar,#map>.top,#read .bar){height:62px;padding-top:0;padding-bottom:0;padding-left:22px}html.duo-top #read .bar a{margin-left:0}html.duo-top header:not(#x){padding-top:4px}html.duo-top header p{padding-right:124px}html.duo-top .appbar a{display:none}
html.duo-top .leg{padding-right:16px}html.duo-left .leg{padding-right:16px;padding-left:max(66px,env(safe-area-inset-left))}html:is(.duo-top,.duo-left) form.bar{padding-right:0}</style>
<script>(()=>{const H=document.documentElement,q=s=>document.querySelector(s),back=q('a[href="../"]');if(!back)return;
const PANE=self!==top;if(PANE)try{top.pane(self)}catch(e){}
let hold=Date.now()+900;const open=()=>!!q('.open #read'),L=[[back,()=>'一覧'],
[q('.appbar a[href="#bar"]'),()=>'探す'],...[['day','行く日'],['st','駅'],['ar','エリア'],['kd','種類']].map(([k,t])=>[q(\`[data-pk=\${k}]\`),()=>t]),[q('button#only'),()=>'営業のみ'],[q('#want'),()=>'行きたい'],[q('#share'),()=>'★共有'],[q('#add'),()=>'追加'],[q('#sort'),e=>/^駅順/.test(e.textContent)?'駅順':'エリア順'],[q('#hide'),e=>/^行った所も/.test(e.textContent)?'済を表示':'済を隠す'],
[q('#back'),()=>'マップ',open],[q('#zi'),()=>'+',()=>!open(),1],[q('#zo'),()=>'−',()=>!open(),1],[q('#za'),()=>'全体',()=>!open()]].filter(x=>x[0]);
const r=document.createElement('nav');r.id='duo-rail';r.setAttribute('aria-label','ページの操作');
const B=L.map(([e,t,on,big])=>{const b=document.createElement('button');b.type='button';if(big)b.dataset.big='';b.onclick=()=>{b.blur();hold=Date.now()+500;e.click();sync()};r.append(b);e.classList.add('duo-moved');return b});
const off=v=>{r.classList.toggle('away',v);H.classList.toggle('bar-off',v)};
const sync=()=>{off(false);L.forEach(([e,t,on],i)=>{const b=B[i];b.replaceChildren(...(x=>{const i=x.endsWith('順')?x.length-1:2;return x.length>3?[x.slice(0,i),document.createElement('wbr'),x.slice(i)]:[x]})(t(e)));b.setAttribute('aria-label',i?e.getAttribute('aria-label')||e.textContent.trim():'一覧へ戻る');const p=e.getAttribute('aria-pressed');if(p)b.setAttribute('aria-pressed',p);b.hidden=!!on&&!on()});r.style.setProperty('--n',B.filter(b=>!b.hidden).length)};
const edge=document.createElement('i');edge.id='duo-edge';document.body.append(edge);
let band='';
const size=()=>{const w=H.clientWidth,h=innerHeight,g=screen.width-w,c=getComputedStyle(edge),[T,R,L0]=[c.paddingTop,c.paddingRight,c.paddingLeft].map(parseFloat),ip=/iPhone/.test(navigator.userAgent);
band=!ip&&!PANE?'':R>=70&&L0<20?'right':L0>=70&&R<20?'left':T>=24&&w>=600&&w<=760&&(PANE?top.innerHeight>w:h>w)?'top':'';
H.classList.toggle('duo',PANE||ip&&(!!band||(g>=40&&g<=200||[382,466,594].includes(w))));
H.classList.toggle('duo-left',band==='left');H.classList.toggle('duo-top',band==='top');H.classList.toggle('duo-cam',band==='right'&&(PANE?top.innerWidth>top.innerHeight&&top.innerWidth<760:w>h&&w<760))};
document.body.append(r);sync();size();addEventListener('resize',()=>{size();sync()});
/* 読み進める間（下へ動かしたとき）は隠し、上へ少し戻すか、ページの先頭で出す。末尾ではね返る動きは数えない */
const last=new WeakMap();addEventListener('hashchange',()=>{hold=Date.now()+500;off(false)});addEventListener('scroll',e=>{const t=e.target===document?document.scrollingElement:e.target;if(!t||t.clientHeight<innerHeight*.5||t.closest('dialog'))return;const y=t.scrollTop,o=last.get(t)??0;H.classList.toggle('scrolled',y>4);if(y<40||Date.now()<hold)off(false);else if(Math.abs(y-o)<8||y+t.clientHeight>t.scrollHeight-2)return;else off(y>o&&!r.contains(document.activeElement));last.set(t,y)},{capture:true,passive:true});
/* 地図は動かしている間だけ隠す */
const v=q('#view');if(v){let d=null,tm;v.addEventListener('pointerdown',e=>{d=[e.clientX,e.clientY]},true);v.addEventListener('pointermove',e=>{if(d&&Math.hypot(e.clientX-d[0],e.clientY-d[1])>8){clearTimeout(tm);r.classList.add('away')}},true);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(!d)return;d=null;clearTimeout(tm);tm=setTimeout(()=>r.classList.remove('away'),600)},true)}
const pk=q('[data-pk]');if(pk)new MutationObserver(()=>{hold=Date.now()+500;sync()}).observe(pk.parentNode,{subtree:true,attributes:true,attributeFilter:['aria-pressed','aria-label']});
const m=q('#app');if(m)new MutationObserver(sync).observe(m,{attributes:true,attributeFilter:['class']})})()</script>`;
const fit=async(r,id)=>{const f=FIT[id]||{css:''},raw=r.clone();try{let t=await r.text();
if(!t.includes('duo-fit')&&t.includes('</style>')&&!(f.js||[]).some(([a])=>!t.includes(a))){
t=t.replace('</style>',()=>'/* duo-fit */\n'+f.css+'\n</style>');for(const[a,b]of f.js||[])t=t.replace(a,()=>b)}
t=name(bar(t,id),id);
if(!t.includes('duo-rail')){const i=t.lastIndexOf('</body>');t=i<0?t+RAIL:t.slice(0,i)+RAIL+t.slice(i)}
return new Response(t,{headers:{'Content-Type':'text/html; charset=utf-8'}})}catch(e){return raw}};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>{let was=false;e.waitUntil(caches.keys().then(k=>{const o=k.filter(x=>x.startsWith('shell-')&&x!==V);was=!!o.length;return Promise.all(o.map(x=>caches.delete(x)))}).then(()=>self.clients.claim()).then(()=>{if(was)self.clients.matchAll({type:'window'}).then(c=>c.forEach(w=>{if(!/\/p\//.test(w.url))w.navigate(w.url).catch(()=>{})}))}))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),p=u.pathname.match(/\/p\/(\w+)\.html$/);if(e.request.method!=='GET'||u.origin!==location.origin||/\.enc$|meta\.json$/.test(u.pathname))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r?Promise.resolve(p?fit(r,p[1]):r).then(async r=>e.request.destination==='iframe'?html(pane(await r.text())):r):(e.request.mode==='navigate'&&/\/p\//.test(u.pathname)?Response.redirect(new URL('./',self.registration.scope)):fetch(e.request))))});
