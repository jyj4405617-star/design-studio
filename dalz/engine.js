/* Dal:Z web prototype engine */
'use strict';
const W=402,H=874;
const $=(s,r=document)=>r.querySelector(s);
const phone=$('#phone'),device=$('#device');
const isMobile=()=>matchMedia('(pointer:coarse)').matches||innerWidth<760;
let SCALE=1,PH=874,CROP=0;
function fit(){
  const mob=isMobile();document.body.classList.toggle('mobile',mob);document.body.classList.toggle('pc',!mob);
  /* 모바일: 가로를 꽉 채우고 세로는 기기 높이에 맞춤(PH). 실제 폰엔 자체 상태바·홈 표시가 있으니
     디자인의 가짜 상태바(위 44)와 홈 표시줄 여백(아래 13)은 잘라 냄. 짧은 기기에선 본문이 스크롤되고 하단 버튼은 아래에 고정 */
  if(mob){const T=50,B=24;SCALE=innerWidth/W;const vis=innerHeight/SCALE;PH=Math.round(vis+T+B);CROP=T;
    device.style.height=innerHeight+'px';device.style.overflow='hidden';}
  else{PH=H;CROP=0;SCALE=Math.min(1,(innerHeight-48)/H,(innerWidth-360)/W);if(SCALE<.5)SCALE=Math.min(1,(innerHeight-48)/H);device.style.height=H*SCALE+'px';device.style.overflow='';}
  phone.style.height=PH+'px';
  if('zoom' in phone.style){phone.style.zoom=SCALE;phone.style.transform='';}else phone.style.transform=`scale(${SCALE})`;
  device.style.width=W*SCALE+'px';phone.style.top=(-CROP*SCALE)+'px';
  /* 실제 폰: 디자인 속 가짜 상태바·홈 표시줄이 절대 보이지 않게 잘라 내고, 브라우저마다 다른 zoom 처리 오차를 실측해서 보정 */
  phone.style.clipPath=mob?`inset(${CROP}px 0 0 0)`:'';
  if(mob)requestAnimationFrame(()=>{const d=device.getBoundingClientRect(),r=phone.getBoundingClientRect(),want=-CROP*SCALE,got=r.top-d.top;
    if(Math.abs(got-want)>0.5){const cur=parseFloat(phone.style.top)||0;phone.style.top=(got?cur*want/got:want)+'px';}});
}
addEventListener('resize',fit);fit();
/* 폰: 내용이 화면보다 길지 않은 곳에서는 위아래로 끌리지(고무줄 바운스) 않게.
   손가락 아래에 실제로 스크롤할 내용이 있는 요소가 있을 때만 기본 스크롤을 허용 */
(()=>{let sy=0,sx=0;
  const scrollable=(t,dx,dy)=>{for(let n=t;n&&n!==document.body;n=n.parentElement){if(n.nodeType!==1)continue;const cs=getComputedStyle(n);
      if(Math.abs(dy)>=Math.abs(dx)){if(/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1)return true;}
      else if(/(auto|scroll)/.test(cs.overflowX)&&n.scrollWidth>n.clientWidth+1)return true;}
    return false;};
  document.addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;},{passive:true});
  document.addEventListener('touchmove',e=>{if(!document.body.classList.contains('mobile')||e.touches.length>1)return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if(!scrollable(e.target,dx,dy)&&e.cancelable)e.preventDefault();},{passive:false});})();

/* ---------- state ---------- */
const S={nick:'',gender:'',year:'',purpose:new Set(),concern:new Set(),disease:new Set(),special:new Set(),drugs:[],avoid:new Set(),prefer:new Set(),
  points:1250,quiz:{},menuSel:new Set(),rep:{a:[],b:[],pa:new Set(),pb:new Set()},likes:{},follow:{},shareDone:false,comments:[]};

/* ---------- sweetener catalog ---------- */
const SW={
 '에리스리톨':['#ff427b','hex'],'말티톨':['#ff427b','sq'],'자일리톨':['#ff427b','pent'],'소르비톨':['#ff427b','tri'],'이소말트':['#ff427b','gear'],'락티톨':['#ff427b','star'],'만니톨':['#ff427b','dia'],'폴리글리시톨시럽':['#ff427b','star'],
 '알룰로스':['#ffcf3e','clover'],'D-리보오스':['#ffcf3e','pent'],'D-자일로오스':['#ffcf3e','circ'],
 '스테비아':['#00dccd','clover4'],'감초추출물':['#00dccd','leaf'],'토마틴':['#00dccd','circ'],'글리실리진산이나트륨':['#00dccd','tri3'],
 '수크랄로스':['#af52de','ast'],'아스파탐':['#af52de','ast8'],'아세설팜칼륨':['#af52de','sun'],'사카린나트륨':['#af52de','pin'],'네오탐':['#af52de','x']};
const SHP={hex:'M12 2l8.7 5v10L12 22l-8.7-5V7z',sq:'M4 4h16v16H4z',pent:'M12 2l10 7.3-3.8 11.7H5.8L2 9.3z',tri:'M12 3l10 18H2z',gear:'M12 2l2.6 3.4 4.2-.6.6 4.2L22 12l-2.6 2.6.6 4.2-4.2.6L12 22l-2.6-2.6-4.2-.6-.6-4.2L2 12l2.6-2.6-.6-4.2 4.2-.6z',
 star:'M12 2l3 6.3L22 9l-5 4.8L18.2 21 12 17.6 5.8 21 7 13.8 2 9l7-.7z',dia:'M12 2l10 10-10 10L2 12z',circ:'M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18z',
 clover:'M12 2a4.5 4.5 0 0 1 4.2 6.1A4.5 4.5 0 1 1 16 16a4.5 4.5 0 1 1-8 0 4.5 4.5 0 1 1-.2-7.9A4.5 4.5 0 0 1 12 2z',clover4:'M8 3a5 5 0 0 1 4 2 5 5 0 0 1 8 4 5 5 0 0 1-2 4 5 5 0 0 1-6 7 5 5 0 0 1-8-4 5 5 0 0 1 0-9 5 5 0 0 1 4-4z',
 leaf:'M20 4C9 4 4 9 4 20c11 0 16-5 16-16z',tri3:'M12 2a4 4 0 1 1 0 8 4 4 0 1 1 0-8zM6 12a4 4 0 1 1 0 8 4 4 0 1 1 0-8zm12 0a4 4 0 1 1 0 8 4 4 0 1 1 0-8z',
 ast:'M11 2h2v7.3l6.3-3.6 1 1.7L14 11l6.3 3.6-1 1.7L13 12.7V22h-2v-9.3l-6.3 3.6-1-1.7L10 11 3.7 7.4l1-1.7L11 9.3z',ast8:'M10.5 2h3v6l4.2-4.2 2.1 2.1L15.6 10.5h6v3h-6l4.2 4.2-2.1 2.1-4.2-4.2v6h-3v-6l-4.2 4.2-2.1-2.1 4.2-4.2h-6v-3h6L4.3 6.3l2.1-2.1 4.1 4.1z',
 sun:'M12 6a6 6 0 1 1 0 12 6 6 0 1 1 0-12zM11 0h2v4h-2zm0 20h2v4h-2zM0 11h4v2H0zm20 0h4v2h-4z',pin:'M12 12L4 4h8zM12 12l8-8v8zM12 12l8 8h-8zM12 12l-8 8v-8z',x:'M5 3l7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7-7-7z'};
const swIcon=(n,s=12)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['#999','circ'])[1]]}"/></svg>`;
/* Figma 컴포넌트 페이지의 감미료 버튼·태그를 그대로 잘라 쓴 스프라이트 (3x) */
const SPR_B={"네오탐":[[28.0,678.0,79.33,35.0],[252.0,678.0,79.33,35.0]],"사카린나트륨":[[28.0,721.0,115.33,35.0],[252.0,721.0,115.33,35.0]],"수크랄로스":[[28.0,764.0,103.33,35.0],[252.0,764.0,103.33,35.0]],"아세설팜칼륨":[[28.0,807.0,115.33,35.0],[252.0,807.0,115.33,35.0]],"아스파탐":[[28.0,850.0,91.33,35.0],[252.0,850.0,91.33,35.0]],"스테비아":[[28.0,506.0,91.33,35.0],[252.0,506.0,91.33,35.0]],"감초추출물":[[28.0,549.0,103.33,35.0],[252.0,549.0,103.33,35.0]],"토마틴":[[28.0,592.0,79.33,35.0],[252.0,592.0,79.33,35.0]],"글리실리진산이나트륨":[[28.0,635.0,163.33,35.0],[252.0,635.0,163.33,35.0]],"알룰로스":[[28.0,377.0,91.33,35.0],[252.0,377.0,91.33,35.0]],"D-리보오스":[[28.0,420.0,107.33,35.0],[252.0,420.0,107.33,35.0]],"D-자일로오스":[[28.0,463.0,119.33,35.0],[252.0,463.0,119.33,35.0]],"만니톨":[[28.0,76.0,79.33,35.0],[252.0,76.0,79.33,35.0]],"말티톨":[[28.0,119.0,79.33,35.0],[252.0,119.0,79.33,35.0]],"소르비톨":[[28.0,162.0,91.33,35.0],[252.0,162.0,91.33,35.0]],"에리스리톨":[[28.0,205.0,103.33,35.0],[252.0,205.0,103.33,35.0]],"이소말트":[[28.0,248.0,91.33,35.0],[252.0,248.0,91.33,35.0]],"자일리톨":[[28.0,291.0,91.33,35.0],[252.0,291.0,91.33,35.0]],"폴리글리시톨시럽":[[28.0,334.0,139.33,35.0],[252.0,334.0,139.33,35.0]],"락티톨":[[28.0,33.0,79.33,35.0],[252.0,33.0,79.33,35.0]]},SPR_T={"락티톨":[[20.0,20.0,62.67,25.0],[178.0,20.0,50.67,20.0]],"만니톨":[[20.0,56.0,62.67,25.0],[178.0,56.0,50.67,20.0]],"말티톨":[[20.0,91.0,62.67,25.0],[178.0,91.0,50.67,20.0]],"소르비톨":[[20.0,127.0,72.67,25.0],[178.0,127.0,59.67,20.0]],"에리스리톨":[[20.0,162.0,83.67,25.0],[178.0,162.0,67.67,20.0]],"이소말트":[[20.0,198.0,72.67,25.0],[178.0,198.0,59.67,20.0]],"자일리톨":[[20.0,234.0,72.67,25.0],[178.0,234.0,59.67,20.0]],"폴리글리시톨시럽":[[20.0,269.0,113.67,25.0],[178.0,269.0,93.67,20.0]],"알룰로스":[[20.0,305.0,72.67,25.0],[178.0,305.0,59.67,20.0]],"D-리보오스":[[20.0,340.0,86.67,25.0],[178.0,340.0,70.67,20.0]],"D-자일로오스":[[20.0,376.0,96.67,25.0],[178.0,376.0,78.67,20.0]],"스테비아":[[20.0,412.0,72.67,25.0],[178.0,412.0,59.67,20.0]],"감초추출물":[[20.0,447.0,83.67,25.0],[178.0,447.0,67.67,20.0]],"토마틴":[[20.0,483.0,62.67,25.0],[178.0,483.0,50.67,20.0]],"글리실리진산이나트륨":[[20.0,518.0,135.0,25.0],[178.0,518.0,110.67,20.0]],"네오탐":[[20.0,554.0,62.67,25.0],[178.0,554.0,50.67,20.0]],"사카린나트륨":[[20.0,590.0,93.67,25.0],[178.0,590.0,76.67,20.0]],"수크랄로스":[[20.0,625.0,83.67,25.0],[178.0,625.0,67.67,20.0]],"아세설팜칼륨":[[20.0,661.0,93.67,25.0],[178.0,661.0,76.67,20.0]],"아스파탐":[[20.0,696.0,72.67,25.0],[178.0,696.0,59.67,20.0]]};
const sprB=(n,on)=>{const r=(SPR_B[n]||[])[on?1:0];return r?`<span class="spr" style="display:inline-block;flex:none;width:${r[2]}px;height:${r[3]}px;background:url(assets/sw_btn.webp) -${r[0]}px -${r[1]}px/444px 918px no-repeat"></span>`:'';};
const sprT=(n,small)=>{const r=(SPR_T[n]||[])[small?1:0];return r?`<span class="spr" style="display:inline-block;flex:none;width:${r[2]}px;height:${r[3]}px;background:url(assets/sw_tag.webp) -${r[0]}px -${r[1]}px/308.6px 742px no-repeat"></span>`:'';};
const swTag=n=>SPR_T[n]?sprT(n,false):`<span class="tag" style="color:#8b95a5;border-color:#8b95a5">${n}</span>`;

/* ---------- logging ---------- */
const LOG=[];const t0=Date.now();
function log(type,detail){const t=((Date.now()-t0)/1000).toFixed(1);LOG.push([t,cur()&&cur().id||'',type,detail]);const el=$('#log');if(el){el.textContent+=`${t}s  ${cur()?cur().id:''}  ${type}  ${detail}\n`;el.scrollTop=1e9;}}
const msg=t=>{const m=$('#msg');if(m)m.textContent=t;};

/* ---------- helpers ---------- */
function el(tag,cls,css,html){const e=document.createElement(tag);if(cls)e.className=cls;if(css)Object.assign(e.style,css);if(html!=null)e.innerHTML=html;return e;}
const px=v=>v+'px';
function box(x,y,w,h){return {left:px(x),top:px(y),width:px(w),height:px(h)};}
function toast(t){phone.querySelectorAll('.toast').forEach(e=>e.remove());const e=el('div','toast',null,t);phone.appendChild(e);setTimeout(()=>e.remove(),1700);log('toast',t);}

/* ---------- animation engine (Figma keyframe tracks -> WAAPI) ---------- */
const EZ={C:[.5,0,.5,1],'':[.42,0,.58,1],O:[0,0,.58,1],I:[.42,0,1,1],L:[0,0,1,1]};
function bez(p,t){const [x1,y1,x2,y2]=p;let lo=0,hi=1,u=t;for(let i=0;i<20;i++){u=(lo+hi)/2;const x=3*(1-u)*(1-u)*u*x1+3*(1-u)*u*u*x2+u*u*u;if(x<t)lo=u;else hi=u;}return 3*(1-u)*(1-u)*u*y1+3*(1-u)*u*u*y2+u*u*u;}
function parseTracks(str){const T={};if(!str)return T;for(const part of str.trim().split(/\s+/)){const [k,v]=part.split(':');T[k]=v.split(',').map(s=>{const m=s.match(/^([\d.]+)=(-?[\d.]+)([A-Z]?)$/);return [+m[1],+m[2],m[3]||''];});}return T;}
function sample(tr,t){if(t<=tr[0][0])return tr[0][1];for(let i=0;i<tr.length-1;i++){const a=tr[i],b=tr[i+1];if(t<=b[0]){if(a[2]==='H')return a[1];const p=(t-a[0])/((b[0]-a[0])||1);return a[1]+(b[1]-a[1])*bez(EZ[a[2]]||EZ[''],p);}}return tr[tr.length-1][1];}
function animate(node,trStr,dur,opts={}){const T=parseTracks(trStr);const N=Math.max(24,Math.round(dur*30));const kf=[];
  const base=opts.base||{};
  for(let i=0;i<=N;i++){const t=dur*i/N;const g=(k,d)=>T[k]?sample(T[k],t):d;
    const tx=g('TX',0),ty=g('TY',0),r=-g('R',0),s=g('S',1),sx=g('SX',1)*s,sy=g('SY',1)*s,o=g('O',base.o??1);
    kf.push({offset:i/N,transform:`translate(${tx}px,${ty}px) rotate(${r}deg) scale(${sx},${sy})`,opacity:o});}
  return node.animate(kf,{duration:dur*1000,iterations:opts.once?1:Infinity,easing:'linear',fill:'both',delay:(opts.delay||0)*1000});}
function sparkTr(peaks,dir){let O='0=0.15C',Sc='0=0.3C';for(const p of peaks){if(p>0.25){O+=`,${(p-.25).toFixed(2)}=0.15C`;Sc+=`,${(p-.25).toFixed(2)}=0.3C`;}O+=`,${p}=1O,${(p+.35).toFixed(2)}=0.15I`;Sc+=`,${p}=1.15O,${(p+.35).toFixed(2)}=0.3I`;}
  return `O:${O} S:${Sc} R:0=0C,2.4=${dir*90}L`;}
const STAR4='M12 0C12.8 7.2 16.8 11.2 24 12 16.8 12.8 12.8 16.8 12 24 11.2 16.8 7.2 12.8 0 12 7.2 11.2 11.2 7.2 12 0z';
function addLayers(cnt,list,dur){const anims=[];
  for(const L of list){let n;const [x,y,w,h]=L.b;
    if(L.k==='img'){n=el('img','lay',box(x,y,w,h));n.src='assets/'+L.src+'.webp';n.draggable=false;}
    else if(L.k==='aura'){const [c,a1,a2]=L.c;n=el('div','lay',Object.assign(box(x,y,w,h),{borderRadius:'50%',background:`radial-gradient(closest-side,${c}${a1} 0%,${c}${a2} 55%,${c}00 100%)`,filter:`blur(${L.bl||16}px)`,opacity:L.op??1}));}
    else if(L.k==='ell'){n=el('div','lay',Object.assign(box(x,y,w,h),{borderRadius:'50%',background:L.c,filter:L.bl?`blur(${L.bl}px)`:''}));}
    else if(L.k==='star'){n=el('div','lay',box(x,y,w,h),`<svg viewBox="0 0 24 24" width="${w}" height="${h}" style="display:block;overflow:visible;filter:drop-shadow(0 0 3px ${L.c})"><path d="${STAR4}" fill="${L.c}"/></svg>`);}
    n.style.transformOrigin=L.o||'50% 50%';if(L.z)n.style.zIndex=7+L.z;cnt.appendChild(n);
    const tr=L.k==='star'?sparkTr(L.p,L.d):L.t;anims.push(animate(n,tr,L.dur||dur,{base:{o:L.op??1}}));}
  return anims;}

/* ---------- confetti burst ---------- */
function confetti(host,cx,cy,dur=2.6){const cols=['#ff427b','#ff7bac','#4d8bff','#00dccd','#ffc83d','#8b6bff','#ff8a3d','#5be3b4'];
  for(let i=0;i<40;i++){const w=6+Math.random()*9,h=Math.random()<.5?w:w*.55;const n=el('div','lay',Object.assign(box(cx-w/2,cy-h/2,w,h),{background:cols[i%cols.length],borderRadius:Math.random()<.4?'50%':'2px',zIndex:45}));host.appendChild(n);
    const a=Math.random()*Math.PI*2,r=90+Math.random()*130,bx=Math.cos(a)*r,by=Math.sin(a)*r*.75-60,fall=200+Math.random()*140,rot=(Math.random()<.5?-1:1)*(220+Math.random()*420),d=1.7+Math.random()*.6,del=.1+Math.random()*.08;
    n.animate([{transform:'translate(0,0) scale(.4) rotate(0)',opacity:0},{offset:.04,opacity:1},{offset:.22,transform:`translate(${bx}px,${by}px) scale(1.1) rotate(${rot*.2}deg)`,opacity:1},{offset:.8,opacity:1},{transform:`translate(${bx*.9}px,${by+fall}px) scale(.8) rotate(${rot}deg)`,opacity:0}],{duration:d*1000,delay:del*1000,easing:'cubic-bezier(.2,.7,.4,1)',fill:'both'});
    setTimeout(()=>n.remove(),(d+del)*1000+50);}}

/* ---------- navigation ---------- */
const SCREENS={};const stack=[];let overlayEl=null;
const cur=()=>stack[stack.length-1];
function hsEl(host,x,y,w,h,act,label,fixedBottom){const e=el('div','hs',fixedBottom?{left:px(x),bottom:px(H-y-h),width:px(w),height:px(h)}:box(x,y,w,h));if(label)e.dataset.l=label;e.addEventListener('click',ev=>{ev.stopPropagation();log('tap',label||act&&act.toString().slice(0,40)||'');run(act);});host.appendChild(e);return e;}
function run(act){if(typeof act==='function')return act();if(!act)return;const [k,v]=act.split(/:(.+)/);
  if(k==='go')go(v);else if(k==='back')back();else if(k==='tab')tab(v);else if(k==='sheet')sheet(v);else if(k==='pop')popup(v);else if(k==='close')closeOverlay();else if(k==='toast')toast(v);else if(k==='replace')go(v,'fade',true);}
function build(id){const D=SCREENS[id];if(!D)throw new Error('no screen '+id);const s=el('div','scr',{background:D.bg||'#fff'});s.dataset.id=id;
  const sc=el('div','sc');const cnt=el('div','cnt',{height:px(D.h||H),background:D.bg||'#fff'});
  if(D.img){const im=el('img','base');im.src='assets/'+D.img+'.webp';im.draggable=false;cnt.appendChild(im);}
  sc.appendChild(cnt);s.appendChild(sc);
  let ft=null,fb=null;
  if(D.top){ft=el('div','ft',{height:px(D.top[1])});const im=el('img');im.src='assets/'+D.top[0]+'.webp';ft.appendChild(im);s.appendChild(ft);if(D.topShow==='scroll'){ft.style.opacity=0;ft.style.transition='opacity .15s';sc.addEventListener('scroll',()=>{ft.style.opacity=sc.scrollTop>6?1:0;});}}
  if(D.bot){fb=el('div','fb',{height:px(D.bot[1])});const im=el('img');im.src='assets/'+D.bot[0]+'.webp';fb.appendChild(im);s.appendChild(fb);}
  const ctx={s,sc,cnt,ft,fb,D,id,anims:[]};
  for(const h of D.hs||[]){const [x,y,w,hh,a,flag]=h;if(flag==='t')hsEl(ft,x,y,w,hh,a,h[6]);else if(flag==='b')hsEl(fb,x,y,w,hh,a,h[6],true);else hsEl(cnt,x,y,w,hh,a,h[6]);}
  if(D.tabs)addTabs(ctx,D.tabs,D);
  if(D.anim)ctx.anims=addLayers(cnt,D.anim,D.dur||2.4);
  if(D.init)D.init(ctx);
  if(D.img&&!D.bot&&document.body.classList.contains('mobile')){const hh=D.h||H;const cv=el('div','',{position:'absolute',left:'124px',top:(hh-27)+'px',width:'154px',height:'23px',background:D.homeBg||(D.bg&&D.bg!=='transparent'?D.bg:'#fff'),zIndex:5,pointerEvents:'none'});cnt.appendChild(cv);}
  if(!D.noHome)s.appendChild(el('div','homeind'));
  if(PH<H&&!D.bot&&!D.tabs&&!D.noPin&&D.img&&(D.h||H)<=H)pinBottom(ctx);
  s._ctx=ctx;return s;}
/* 짧은 기기: 한 화면짜리 디자인의 하단 띠(740~874, 다음 버튼 등)를 화면 아래에 붙여 둠 — 본문만 스크롤 */
function pinBottom(ctx){const Y0=740,max=H-PH,{sc,cnt,D}=ctx;
  const band=el('div','pinband',{position:'absolute',left:0,top:px(Y0),width:'402px',height:px(H-Y0),zIndex:9,
    background:`url(assets/${D.img}.webp) 0 ${-Y0}px/402px auto no-repeat ${D.bg||'#fff'}`});cnt.appendChild(band);
  const isPin=n=>n.nodeType===1&&n!==band&&!n.classList.contains('base')&&parseFloat(n.style.top)>=Y0-1;
  const mark=n=>{if(isPin(n)){n.classList.add('pin');if(!(+n.style.zIndex>=10))n.style.zIndex=10;}};
  [...cnt.children].forEach(mark);band.classList.add('pin');
  const upd=()=>{const t=Math.min(sc.scrollTop,max)-max;cnt.querySelectorAll(':scope>.pin').forEach(n=>{n.style.translate=`0 ${t}px`;});};
  new MutationObserver(ms=>{let any=false;for(const m of ms)for(const n of m.addedNodes){mark(n);any=true;}if(any)upd();}).observe(cnt,{childList:true});
  sc.addEventListener('scroll',upd,{passive:true});upd();}
const TABS={'제품':'prod_home','지도':'map3d','커뮤니티':'comm','기록':'my_record'};
/* 하단 탭바: 지도(3D 마을) 화면과 같은 354×54 글래스 바로 모든 탭 화면 통일 */
const TAB_IC={'제품':'product','지도':'map','커뮤니티':'community','기록':'record'};
function tabOf(id){if(/^(map|store|info_)/.test(id))return'지도';if(/^prod/.test(id))return'제품';if(/^(comm|mission|post|village|quiz|points|badges)/.test(id))return'커뮤니티';return'기록';}
function addTabs(ctx,spec,D){const host=spec[0];const target=host==='b'?ctx.fb:ctx.s;const top=host==='b'?(D&&D.bot?D.bot[1]:95)-83:791;const on=tabOf(ctx.id||'');
  const nav=el('div','nav2',Object.assign(host==='b'?box(20,top,362,62):{left:'20px',bottom:px(H-791-62),width:'362px',height:'62px'},{padding:0}));
  Object.keys(TABS).forEach(n=>{const a=n===on,g=TAB_GEO[n],[w,h,svg]=TAB_SVG[n],cm=n==='커뮤니티';
    const iy=cm?(a?16:13.7):10,ly=cm?(a?37.7:35.3):39,ix=cm?30:29.5;
    const pill=a?`<div class="pl" style="left:${(g.px??g.x)-g.x}px;width:${g.pw||87}px"></div>`:'';
    const b=el('div','tb2'+(a?' on':''),{left:px(g.x)},`${pill}<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="left:${ix}px;top:${iy}px">${svg}</svg><span style="top:${ly}px">${n}</span>`);
    b.dataset.l='tab '+n;b.addEventListener('click',e=>{e.stopPropagation();log('tap','탭 '+n);tab(TABS[n]);});nav.appendChild(b);});
  target.appendChild(nav);}
function mount(id,dir){const old=phone.querySelector('.scr:not(.leaving)');const n=build(id);phone.appendChild(n);
  if(old){old.classList.add('leaving');if(dir==='push'){n.classList.add('in-r');old.classList.add('out-l');}else if(dir==='back'){old.style.zIndex=3;n.classList.add('in-l');old.classList.add('out-r');}else n.classList.add('in-f');
    setTimeout(()=>{old._ctx&&old._ctx.anims.forEach(a=>a.cancel());old.remove();},340);}
  document.body.style.background=isMobile()?(SCREENS[id].bg||'#fff'):'';
  const D=SCREENS[id];if(window.onMount)onMount(id,dir);if(D.enter)D.enter(n._ctx);log('screen',id+(D.name?' '+D.name:''));}
function go(id,mode='push',replace=false){if(overlayEl)closeOverlay(true);{const o=phone.querySelector('.scr:not(.leaving) .sc');if(stack.length&&o)stack[stack.length-1].st=o.scrollTop;}if(replace)stack.pop();stack.push({id});mount(id,(mode==='fade'||id==='store')?'fade':'push');}
function back(){if(overlayEl){closeOverlay();return;}if(stack.length<2)return;stack.pop();mount(cur().id,'back');const e=cur(),sc=phone.querySelector('.scr:not(.leaving) .sc');if(e&&e.st&&sc){sc.scrollTop=e.st;requestAnimationFrame(()=>{sc.scrollTop=e.st;});}}
function tab(id){if(overlayEl)closeOverlay(true);if(cur()&&cur().id===id)return;stack.length=0;stack.push({id});mount(id,'fade');}
function reset(){stack.length=0;Object.assign(S,{nick:'',gender:'',year:'',drugs:[],points:1250,quiz:{},shareDone:false,comments:[]});['purpose','concern','disease','special','avoid','prefer','menuSel'].forEach(k=>S[k]=new Set());S.rep={a:[],b:[],pa:new Set(),pb:new Set()};S.likes={};S.follow={};['_guided'].forEach(k=>S[k]=new Set());['_char','records','recDay','recOpen','commTab','commF','commQ','_firstReport','diseaseEtc','_lock','dictName','cat','_dictNew','noGuide'].forEach(k=>delete S[k]);try{localStorage.removeItem('zeroTown.profile');}catch(e){}go(START,'fade');}

/* ---------- overlays ---------- */
function closeOverlay(instant){if(!overlayEl)return;const o=overlayEl;overlayEl=null;if(instant){o.forEach(e=>e.remove());return;}o.forEach(e=>e.classList.add('closing'));setTimeout(()=>o.forEach(e=>e.remove()),240);log('overlay','close');}
function sheet(id){const D=SCREENS[id];closeOverlay(true);const dim=el('div','dim');dim.addEventListener('click',()=>closeOverlay());const sh=el('div','sheet',{height:px(Math.min(D.h,PH-24)),overflowY:'auto',overflowX:'hidden'});
  const cnt=el('div','cnt',{height:px(D.h),background:D.bg||'#fff',borderRadius:D.r!=null?D.r:'24px 24px 0 0',overflow:'hidden'});if(D.img){const im=el('img','base');im.src='assets/'+D.img+'.webp';cnt.appendChild(im);}sh.appendChild(cnt);
  for(const h of D.hs||[]){const [x,y,w,hh,a,,lb]=h;hsEl(cnt,x,y,w,hh,a,lb);}
  phone.append(dim,sh);overlayEl=[dim,sh];if(D.init)D.init({cnt,sh,D,id});log('overlay',id);}
function popup(id){const D=SCREENS[id];closeOverlay(true);const dim=el('div','dim');dim.addEventListener('click',()=>closeOverlay());
  const [x,y0,w,h]=D.b;const y=Math.max(10,y0+Math.round((PH-H)/2));const p=el('div','pop',Object.assign(box(x,y,w,h),{borderRadius:'28px',overflow:'hidden'}));const im=el('img','base',{width:px(w),display:'block'});im.src='assets/'+D.img+'.webp';p.appendChild(im);
  for(const hh of D.hs||[]){const [a,b,c,d,act,,lb]=hh;hsEl(p,a,b,c,d,act,lb);}
  phone.append(dim,p);overlayEl=[dim,p];animate(p,'O:0=0C,0.14=1O,2.6=1C S:0=0.86C,0.22=1.03O,0.38=1,2.6=1C',2.6,{once:true});
  setTimeout(()=>confetti(phone,W/2,y+150),120);log('popup',id);}

/* ---------- TA panel ---------- */
/* 터치 원 커서: 녹화할 때 마우스 대신 동그란 원을 보여 줌 */
const TV={on:false,el:null};
function tvInit(){if(TV.el)return;const d=document.createElement('div');d.id='tapdot';phone.appendChild(d);TV.el=d;
  const toPhone=(cx,cy,fr)=>{const r=phone.getBoundingClientRect();const k=r.width/402;if(fr){const fb=fr.getBoundingClientRect();return [(fb.left-r.left)/k+cx*(fb.width/k)/fr.clientWidth,(fb.top-r.top)/k+cy*(fb.height/k)/fr.clientHeight];}return [(cx-r.left)/k,(cy-r.top)/k];};
  const mv=(x,y)=>{if(!TV.on)return;TV.x=x;TV.y=y;d.style.transform=`translate(${x-22}px,${y-22}px)`+(d.classList.contains('dn')?' scale(.86)':'');d.style.opacity=(x<0||y<0||x>402||y>PH)?0:1;if(d.parentNode!==phone||phone.lastChild!==d)phone.appendChild(d);};
  const dn=(x,y)=>{if(!TV.on)return;d.classList.add('dn');mv(x,y);const rp=document.createElement('div');rp.className='tapripple';rp.style.left=(x-22)+'px';rp.style.top=(y-22)+'px';phone.appendChild(rp);setTimeout(()=>rp.remove(),520);};
  const up=()=>{d.classList.remove('dn');if(TV.x!=null)d.style.transform=`translate(${TV.x-22}px,${TV.y-22}px)`;};
  const bind=(win,fr)=>{win.addEventListener('pointermove',e=>mv(...toPhone(e.clientX,e.clientY,fr)),true);win.addEventListener('pointerdown',e=>dn(...toPhone(e.clientX,e.clientY,fr)),true);win.addEventListener('pointerup',up,true);win.addEventListener('pointercancel',up,true);};
  bind(window,null);
  const hookFrames=()=>{phone.querySelectorAll('iframe').forEach(f=>{try{const w=f.contentWindow;if(w&&!w.__tv&&w.document&&w.document.body){w.__tv=1;bind(w,f);const st=w.document.createElement('style');st.textContent='html.tvon,html.tvon *{cursor:none!important}';w.document.head.appendChild(st);}if(w&&w.document)w.document.documentElement.classList.toggle('tvon',TV.on);}catch(_){}});};
  setInterval(hookFrames,1000);TV.hook=hookFrames;}
function tvSet(on){tvInit();TV.on=on;document.body.classList.toggle('tvon',on);TV.el.style.opacity=0;TV.hook&&TV.hook();const b=$('#bTv');if(b)b.textContent=on?'원 커서 끄기':'원 커서 켜기';}
$('#bTv')&&$('#bTv').addEventListener('click',()=>tvSet(!TV.on));
let rec=null,recTv=false;
async function loadMuxer(){if(window.Mp4Muxer)return true;return new Promise(r=>{const sc=document.createElement('script');sc.src='vendor/mp4-muxer.js?v=1';sc.onload=()=>r(!!window.Mp4Muxer);sc.onerror=()=>r(false);document.head.appendChild(sc);});}
/* WebCodecs로 직접 H.264 인코딩 → 일반 MP4(fast start)로 저장: 맥 QuickTime 등 어디서나 재생되게 */
async function startWC(st){const tr=st.getVideoTracks()[0];if(!(window.MediaStreamTrackProcessor&&window.VideoEncoder&&await loadMuxer()))return null;
  const reader=new MediaStreamTrackProcessor({track:tr}).readable.getReader();let enc=null,mux=null,cv=null,cx=null,W=0,H=0,n=0,t0=null,stopped=false,last=null;
  const setup=async(fw,fh)=>{W=fw&~1;H=fh&~1;const cfg={codec:'avc1.64002A',width:W,height:H,bitrate:12e6,framerate:60,avc:{format:'avc'}};
    const ok=await VideoEncoder.isConfigSupported(cfg).catch(()=>({supported:false}));if(!ok.supported){cfg.codec='avc1.4d002a';}
    mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H},fastStart:'in-memory',firstTimestampBehavior:'offset'});
    enc=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>console.warn(e)});enc.configure(cfg);
    cv=new OffscreenCanvas(W,H);cx=cv.getContext('2d');};
  const pump=async()=>{while(!stopped){const {value:f,done}=await reader.read();if(done)break;
      try{if(!enc)await setup(f.displayWidth,f.displayHeight);if(t0==null)t0=f.timestamp;
        cx.drawImage(f,0,0,W,H);const vf=new VideoFrame(cv,{timestamp:f.timestamp-t0,duration:f.duration||16667});enc.encode(vf,{keyFrame:n%90===0});vf.close();n++;last=f.timestamp-t0;}finally{f.close();}}};
  const loop=pump();
  return {mt:'video/mp4',ext:'mp4',stop:async()=>{stopped=true;try{reader.cancel();}catch(_){}await loop.catch(()=>{});if(!enc)return null;await enc.flush();mux.finalize();return new Blob([mux.target.buffer],{type:'video/mp4'});}};}
function startMR(st){const mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>MediaRecorder.isTypeSupported(t))||'video/webm';const chunks=[];const r=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:12e6});r.ondataavailable=e=>e.data.size&&chunks.push(e.data);r.start(1000);
  return {mt,ext:mt.startsWith('video/mp4')?'mp4':'webm',stop:()=>new Promise(res=>{r.onstop=()=>res(new Blob(chunks,{type:mt.split(';')[0]}));r.stop();})};}
$('#bRec')&&$('#bRec').addEventListener('click',async()=>{const b=$('#bRec');
  if(rec){const R=rec;rec=null;b.textContent='저장하는 중…';const blob=await R.h.stop();R.st.getTracks().forEach(t=>t.stop());document.body.classList.remove('recording');if(recTv)tvSet(false);b.textContent='화면 녹화 시작';if(blob&&blob.size){dl(blob,`달지_프로토타입_${stamp()}.${R.h.ext}`);msg('녹화 파일을 저장했어요.');}else msg('녹화된 화면이 없어요. 다시 시도해 주세요.');return;}
  try{const st=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:60,cursor:'never',displaySurface:'browser'},audio:false,preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude'});
    const tr=st.getVideoTracks()[0];let cropped=false;
    try{if(window.CropTarget&&tr.cropTo){await tr.cropTo(await CropTarget.fromElement(phone));cropped=true;}}catch(_){}
    recTv=!TV.on;tvSet(true);document.body.classList.add('recording');
    let h=null;try{h=await startWC(st);}catch(_){h=null;}if(!h)h=startMR(st);
    rec={st,h};tr.addEventListener('ended',()=>{if(rec)$('#bRec').click();});
    b.textContent='녹화 중지 · 저장';msg(cropped?'녹화 중이에요. 휴대폰 화면만 녹화되고 마우스는 동그란 원으로 보여요. 끝나면 다시 눌러 주세요.':'녹화 중이에요. 이 브라우저는 화면 영역 자르기를 지원하지 않아 탭 전체가 녹화돼요(크롬 권장).');log('ta','record start');
  }catch(e){document.body.classList.remove('recording');msg('녹화를 시작하지 못했어요. 크롬에서 열고, 공유 창에서 「이 탭」을 선택해 주세요.');}});
const csv=()=>['time_s,screen,type,detail',...LOG.map(r=>r.map(v=>`"${String(v).replace(/"/g,'""')}"`).join(','))].join('\n');
const stamp=()=>{const d=new Date();return `${d.getMonth()+1}${String(d.getDate()).padStart(2,'0')}_${String(d.getHours()).padStart(2,'0')}${String(d.getMinutes()).padStart(2,'0')}`;};
function dl(blob,name){try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();}catch(e){msg('이 창에서는 파일 저장이 막혀 있어요. 「로그 복사」를 써 주세요.');}}
$('#bCopy')&&$('#bCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(csv());msg('로그를 복사했어요. 스프레드시트에 붙여 넣으면 돼요.');}catch(e){msg('복사가 막혔어요.');}});
$('#bCsv')&&$('#bCsv').addEventListener('click',()=>{dl(new Blob(['﻿'+csv()],{type:'text/csv'}),`TA_로그_${stamp()}.csv`);msg('CSV를 저장했어요. (안 되면 「로그 복사」)');});
$('#bHs')&&$('#bHs').addEventListener('click',()=>document.body.classList.toggle('showhs'));
$('#bReset')&&$('#bReset').addEventListener('click',()=>{LOG.length=0;$('#log').textContent='';reset();});
