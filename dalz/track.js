/* ---------- 사용성 기록 (모바일 접속 시 자동) ----------
   화면 이동·체류 시간·터치 위치(빈 곳 터치 포함)·입력 내용·오버레이·앱 전환(숨김/복귀)을 세션 단위로 기록.
   저장: ① 기기(localStorage) ② 로그인 + 참여자(Contributor) 이상이면 artifact db  logs/<uid>/s/<sid>-<part>
   결과 보기: PC 패널 「테스트 결과」 · 모바일은 상단 시계 부분 세 번 탭 → 내보내기 */
(function(){
const FORCE=/[?&#]rec\b/.test(location.href);
const ON=(FORCE||isMobile())&&!/[?&#]admin\b/.test(location.href);
const LS='dalz_sessions_v1';
const sid=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const T0=performance.now();
const ms=()=>Math.round(performance.now()-T0);
const sess={sid,v:1,start:new Date().toISOString(),ua:navigator.userAgent.slice(0,160),mobile:isMobile(),
  vw:innerWidth,vh:innerHeight,ph:PH,ev:[],part:1};
let dirty=false,uid=null,db=null,canWrite=null,busy=false,stored=window.DALZ_LOG_URL?'시트로 보내는 중':'기기에만 저장 중';
window.__track={sess,get status(){return stored;}};

let seq=0;const outQ=[];
function push(e){if(!ON)return;sess.ev.push(e);sess.dur=ms();dirty=true;saveLocal();if(window.DALZ_LOG_URL){outQ.push([seq++,...e]);}}
/* 기존 log() 호출(화면·탭·토스트·오버레이…)을 모두 받아 씀 */
const log0=window.log;
window.log=function(type,detail){log0(type,detail);push([ms(),curId(),type,String(detail??'').slice(0,300)]);};
/* 입력 내용: 입력칸에서 벗어나거나 엔터를 누를 때 그 칸의 최종 값을 남김 */
const typedVal=new WeakMap();
function logTyped(t){if(!ON||!t||!t.matches||!t.matches('input,textarea'))return;const v=t.value||'';if(typedVal.get(t)===v)return;typedVal.set(t,v);
  const lab=t.dataset.l||t.getAttribute('aria-label')||t.placeholder||t.name||'입력';push([ms(),curId(),'typed',(lab+'='+v).slice(0,300)]);}
phone.addEventListener('change',e=>logTyped(e.target),true);
phone.addEventListener('focusout',e=>logTyped(e.target),true);
phone.addEventListener('keydown',e=>{if(e.key==='Enter')logTyped(e.target);},true);
function curId(){try{return (cur()&&cur().id)||'';}catch(e){return '';}}

/* 터치 위치: 폰 좌표(402×874) + 스크롤 콘텐츠 좌표(cy) + 누를 곳이었는지(hit) */
let lastDown=null;
phone.addEventListener('pointerdown',ev=>{if(!ON)return;const r=phone.getBoundingClientRect(),k=r.width/W;
  const x=Math.round((ev.clientX-r.left)/k),y=Math.round((ev.clientY-r.top)/k);
  const t=ev.target;const sc=t.closest&&t.closest('.sc');const fixed=t.closest&&t.closest('.ft,.fb,.nav2,.sheet,.pop,.dim');
  const cy=sc&&!fixed?Math.round(y+sc.scrollTop):y;
  const hitEl=t.closest&&t.closest('.hs,.tb2,.chip,.btn,.inp,input,textarea,button,a,[data-l],.dim,iframe');
  lastDown={x,y,cy,hit:hitEl?1:0,t:ms(),lab:hitEl&&hitEl.dataset&&hitEl.dataset.l||''};
  push([lastDown.t,curId(),'touch',lastDown.lab,x,y,cy,lastDown.hit]);
},{capture:true,passive:true});
/* 3D 지도(iframe) 안의 터치도 폰 좌표로 */
setInterval(()=>{if(!ON)return;phone.querySelectorAll('iframe').forEach(f=>{if(f.__tk)return;try{const d=f.contentDocument;if(!d||!d.body)return;f.__tk=1;
  d.addEventListener('pointerdown',ev=>{const r=phone.getBoundingClientRect(),k=r.width/W,fr=f.getBoundingClientRect();
    const x=Math.round((fr.left-r.left+ev.clientX*(fr.width/f.clientWidth||1))/k),y=Math.round((fr.top-r.top+ev.clientY*(fr.height/f.clientHeight||1))/k);
    push([ms(),curId(),'touch','지도',x,y,y,1]);},{capture:true,passive:true});}catch(e){}});},1000);
/* 스크롤 깊이(화면별 최대) */
const maxScroll={};
phone.addEventListener('scroll',ev=>{const sc=ev.target;if(!sc.classList||!sc.classList.contains('sc'))return;const id=curId();const d=Math.round(sc.scrollTop+sc.clientHeight);
  if(!maxScroll[id]||d>maxScroll[id]+40){maxScroll[id]=d;push([ms(),id,'scroll',String(d)]);}},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{push([ms(),curId(),document.hidden?'hide':'show','']);if(document.hidden){flush(true);beaconSheet();}});
addEventListener('pagehide',()=>{push([ms(),curId(),'leave','']);flush(true);beaconSheet();});

/* 기기 저장 */
function saveLocal(){clearTimeout(saveLocal.t);saveLocal.t=setTimeout(()=>{try{const all=JSON.parse(localStorage.getItem(LS)||'[]').filter(s=>s.sid!==sid);all.push(sess);while(all.length>30)all.shift();localStorage.setItem(LS,JSON.stringify(all));}catch(e){}},400);}
window.__track.local=()=>{try{return JSON.parse(localStorage.getItem(LS)||'[]');}catch(e){return [];}};

/* 서버(db) 저장: 4초마다 바뀐 게 있으면 한 번, 앱을 벗어날 때 즉시 */
async function initDb(){if(!ON||!window.claude||!claude.use)return;
  try{const user=await claude.use('user');db=await claude.use('db');if(!db||!user){stored='로그인하지 않아 기기에만 저장 중';return;}
    uid=await user.id();if(!uid){stored='로그인하지 않아 기기에만 저장 중';db=null;return;}
    const c=user.can?await user.can('data.write'):null;canWrite=c;
    flush();}catch(e){db=null;}}
async function flush(now){if(!db||!uid||busy||!dirty||canWrite===false)return;busy=true;dirty=false;
  const doc=Object.assign({},sess,{ev:sess.ev.slice(),dur:ms(),updated:new Date().toISOString()});
  try{await db.doc(`logs/${uid}/s/${sid}-${sess.part}`).set(doc);
    if(!flush.indexed){flush.indexed=true;try{const ix=db.doc(`logs/${uid}`);const s=await ix.get();const d=s.exists?Object.assign({},s.data()):{sessions:[]};
      d.sessions=[...(d.sessions||[]),`${sid}-${sess.part}`].slice(-200);d.last=sess.start;await ix.set(d);}catch(e){}}
    stored='서버에 저장됨';
    if(sess.ev.length>1500){sess.part++;sess.ev=[];flush.indexed=false;}
  }catch(e){if(e&&e.code==='invalid_argument'){canWrite=false;stored='보기 권한이라 기기에만 저장 중';}else dirty=true;}
  busy=false;}

/* 구글 시트(앱스 스크립트)로 전송: 3초마다 새 기록만, 앱을 벗어날 때는 sendBeacon */
let metaSent=false,sending=false;
function payload(rows){const p={sid,ev:rows};if(!metaSent)p.meta={start:sess.start,mobile:sess.mobile,vw:sess.vw,vh:sess.vh,ph:sess.ph,ua:sess.ua};return JSON.stringify(p);}
async function sendSheet(){const U=window.DALZ_LOG_URL;if(!U||sending||!outQ.length)return;sending=true;const rows=outQ.splice(0,400);
  try{const r=await fetch(U,{method:'POST',body:payload(rows),headers:{'Content-Type':'text/plain;charset=utf-8'},keepalive:rows.length<120});
    if(!r.ok)throw 0;metaSent=true;stored='시트에 저장됨';}catch(e){outQ.unshift(...rows);stored='시트 전송 재시도 중';}
  sending=false;}
function beaconSheet(){const U=window.DALZ_LOG_URL;if(!U||!outQ.length)return;const rows=outQ.splice(0,300);
  try{if(!navigator.sendBeacon(U,new Blob([payload(rows)],{type:'text/plain;charset=utf-8'})))outQ.unshift(...rows);}catch(e){outQ.unshift(...rows);}}
setInterval(sendSheet,3000);
if(ON){let pid='';try{pid=localStorage.getItem('dalz_pid')||'';}catch(e){}if(pid)setTimeout(()=>push([ms(),curId(),'pid',pid]),50);}
setInterval(()=>flush(),4000);
if(ON)setTimeout(initDb,300);

/* 첫 방문 안내 (모바일) */
if(ON){try{if(!localStorage.getItem('dalz_rec_ok')){const n=el('div','recnote',null,'사용성 테스트를 위해 화면 이동·머문 시간·터치 위치·입력한 내용을 기록해요.<b>확인</b>');
  n.addEventListener('click',()=>{n.remove();try{localStorage.setItem('dalz_rec_ok','1');}catch(e){}});setTimeout(()=>phone.appendChild(n),600);}}catch(e){}}

/* 모바일 내보내기: 상단 시계 영역 세 번 탭 */
let taps=[];
phone.addEventListener('click',ev=>{const r=phone.getBoundingClientRect(),k=r.width/W;const x=(ev.clientX-r.left)/k,y=(ev.clientY-r.top)/k;
  if(x>130||y>CROP+60)return;const t=Date.now();taps=taps.filter(v=>t-v<900);taps.push(t);if(taps.length>=3){taps=[];openExport();}},true);
function openExport(){if(document.querySelector('.recx'))return;const all=window.__track.local();
  const box=el('div','recx',null,`<h3>테스트 기록</h3><p></p><textarea readonly></textarea><div><button data-a="copy">복사</button><button data-a="share">공유</button><button data-a="close">닫기</button></div>`);
  box.querySelector('p').textContent=`이 기기 세션 ${all.length}개 · ${stored}`;const ta=box.querySelector('textarea');ta.value=JSON.stringify(all);
  box.addEventListener('click',async e=>{const a=e.target.dataset&&e.target.dataset.a;if(!a)return;e.stopPropagation();
    if(a==='close')box.remove();
    if(a==='copy'){try{await navigator.clipboard.writeText(ta.value);e.target.textContent='복사됨';}catch(_){ta.select();document.execCommand&&document.execCommand('copy');e.target.textContent='복사됨';}}
    if(a==='share'){try{await navigator.share({title:'Dal:Z 테스트 기록',text:ta.value});}catch(_){e.target.textContent='공유 불가 · 복사 사용';}}});
  phone.appendChild(box);}
window.__track.openExport=openExport;
})();
