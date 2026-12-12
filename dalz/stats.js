/* ---------- 테스트 결과 (PC 패널) ----------
   서버에 모인 세션(소유자·편집자만 읽음) + 이 기기 세션 + 붙여 넣은 기록을 합쳐
   화면별 체류 시간·빈 곳 터치율, 세션별 흐름, 화면별 터치 히트맵을 보여 줌 */
(function(){
const panel=$('#panel');if(!panel)return;
const tabs=panel.querySelector('.ptabs');const tSt=el('button',null,null,'테스트 결과');tSt.id='tStats';tabs.appendChild(tSt);
const box=el('div',null,null);box.id='stats';box.hidden=true;panel.appendChild(box);
const show=w=>{['nav','log','stats'].forEach(k=>{const n=$('#'+k);if(n)n.hidden=k!==w;});['tNav','tLog','tStats'].forEach(k=>{const b=$('#'+k);if(b)b.classList.toggle('on',k==='t'+w[0].toUpperCase()+w.slice(1));});};
tSt.addEventListener('click',()=>{show('stats');load();});
$('#tNav')&&$('#tNav').addEventListener('click',()=>{box.hidden=true;tSt.classList.remove('on');});
$('#tLog')&&$('#tLog').addEventListener('click',()=>{box.hidden=true;tSt.classList.remove('on');});

let pasted=[];let data=[];let surveys=[];let heatFor=null;let needKey=false;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sec=v=>v>=60000?`${Math.floor(v/60000)}분 ${Math.round(v%60000/1000)}초`:`${(v/1000).toFixed(1)}초`;
const nm=id=>(typeof SCREENS!=='undefined'&&SCREENS[id]&&SCREENS[id].name)||id;

async function fromDb(){const out=[];try{const user=await claude.use('user');const db=await claude.use('db');if(!db||!user)return {out,note:'서버 기록: 로그인 필요'};
  const ok=(await user.isOwner())||(await user.canEdit());if(!ok)return {out,note:'서버 기록: 소유자·편집자만 볼 수 있어요'};
  const us=await db.collection('logs').get();
  for(const u of us.docs){const ss=await db.collection(`logs/${u.id}/s`).get();for(const d of ss.docs){const v=d.data();if(v&&v.ev)out.push(Object.assign({},v,{who:u.id.slice(0,6)}));}}
  return {out,note:`서버 기록 ${out.length}개`};}catch(e){return {out,note:'서버 기록을 불러오지 못했어요'};}}

function merge(list){const by={};for(const s of list){if(!s||!s.sid||!Array.isArray(s.ev))continue;const k=s.sid;const m=by[k]||(by[k]=Object.assign({},s,{ev:[]}));m.ev.push(...s.ev);m.dur=Math.max(m.dur||0,s.dur||0);}
  return Object.values(by).map(s=>{const seen=new Set();s.ev=s.ev.filter(e=>{const k=e.join('|');if(seen.has(k))return false;seen.add(k);return true;}).sort((a,b)=>a[0]-b[0]);return s;})
    .filter(s=>s.ev.length).sort((a,b)=>String(b.start).localeCompare(String(a.start)));}

/* 체류 시간: 화면 진입~다음 화면 진입, 앱을 벗어난(숨김) 시간은 뺌 */
const SVQ=['Q1','Q2','Q3','Q4','Q5','Q6','Q7'];
function svAns(sv){const a={};for(const e of sv.ev)if(e[2]==='survey')a[e[1]]=e[3];return a;}
function analyse(s){const visits=[];let curV=null,hidAt=null;
  const close=t=>{if(curV){if(hidAt!=null){curV.hid+=t-hidAt;}curV.ms=Math.max(0,t-curV.t-curV.hid);visits.push(curV);curV=null;}};
  for(const e of s.ev){const [t,scr,type]=e;
    if(type==='screen'){close(t);curV={id:scr,t,hid:0,taps:0,miss:0,scroll:0,typed:[]};hidAt=null;}
    else if(type==='hide'){hidAt=t;}else if(type==='show'){if(curV&&hidAt!=null)curV.hid+=t-hidAt;hidAt=null;}
    else if(type==='touch'&&curV){curV.taps++;if(!e[7])curV.miss++;}
    else if(type==='scroll'&&curV){curV.scroll=Math.max(curV.scroll,+e[3]||0);}
    else if(/^(typed|input|search|comment|post|review)$/.test(type)&&curV){curV.typed.push(e[3]);}}
  const end=s.ev[s.ev.length-1][0];close(Math.max(end,s.dur||0));return visits;}

async function fromSheet(){const U=window.DALZ_LOG_URL;if(!U)return {out:[],note:''};let key='';try{key=localStorage.getItem('dalz_admin_key')||'';}catch(e){}
  if(!key)return {out:[],note:'시트 기록: 관리자 비밀번호를 넣어 주세요',needKey:true};
  try{const ac=new AbortController();const to=setTimeout(()=>ac.abort(),20000);const r=await fetch(U+'?key='+encodeURIComponent(key),{signal:ac.signal});clearTimeout(to);const j=await r.json();if(j.error)return {out:[],note:'시트 기록: 비밀번호가 달라요',needKey:true};
    return {out:j.sessions||[],note:`시트 기록 ${(j.sessions||[]).length}개`};}catch(e){return {out:[],note:'시트 기록을 불러오지 못했어요'};}}
async function load(){box.innerHTML='<p>불러오는 중…</p>';const sh=await fromSheet();const dbr=window.claude&&claude.use?await Promise.race([fromDb(),new Promise(r=>setTimeout(()=>r({out:[],note:''}),6000))]):{out:[],note:''};
  const out=[...sh.out,...dbr.out],note=[sh.note,dbr.note].filter(Boolean).join(' · ')||'서버 기록 없음';needKey=!!sh.needKey;
  const local=window.__track?window.__track.local():[];const all=merge([...out,...local,...pasted]);surveys=all.filter(x=>String(x.sid).startsWith('survey-'));data=all.filter(x=>!String(x.sid).startsWith('survey-'));render(note,local.length);}

function render(note,nLocal){const per={};let tTaps=0,tMiss=0,tDur=0;
  const rows=data.map(s=>{const v=analyse(s);let taps=0,miss=0;for(const x of v){taps+=x.taps;miss+=x.miss;const p=per[x.id]||(per[x.id]={id:x.id,n:0,ms:[],taps:0,miss:0,scroll:0});p.n++;p.ms.push(x.ms);p.taps+=x.taps;p.miss+=x.miss;p.scroll=Math.max(p.scroll,x.scroll);}
    tTaps+=taps;tMiss+=miss;const dur=v.reduce((a,x)=>a+x.ms,0);tDur+=dur;return {s,v,taps,miss,dur};});
  const scr=Object.values(per).map(p=>{const a=[...p.ms].sort((x,y)=>x-y);p.avg=a.reduce((x,y)=>x+y,0)/a.length;p.med=a[Math.floor(a.length/2)];return p;}).sort((a,b)=>b.avg-a.avg);
  box.innerHTML=`<div class="st-head"><span>${esc(note)} · 이 기기 ${nLocal}개${pasted.length?` · 붙여넣기 ${pasted.length}개`:''}</span></div>
   <div class="st-kpi"><div><b>${data.length}</b>세션</div><div><b>${data.length?sec(tDur/data.length):'-'}</b>평균 사용</div><div><b>${tTaps?Math.round(tMiss/tTaps*100)+'%':'-'}</b>빈 곳 터치</div></div>
   ${needKey?'<div class="st-paste"><input type="password" placeholder="관리자 비밀번호" class="st-key"><button data-a="key">확인</button></div>':''}
   <div class="row"><button data-a="reload">새로고침</button><button data-a="paste">기록 붙여넣기</button><button data-a="csv">CSV 복사</button></div>
   <div class="st-paste" hidden><textarea placeholder="모바일 「테스트 기록」에서 복사한 내용을 붙여 넣으세요"></textarea><button data-a="add">추가</button></div>
   <h3>화면별 · 평균 체류 순 <small>(누르면 터치 위치)</small></h3><div class="st-list">${scr.map(p=>`<button class="st-scr${heatFor===p.id?' on':''}" data-s="${esc(p.id)}"><span>${esc(nm(p.id))}</span><em>${p.n}회 · 평균 ${sec(p.avg)} · 중앙 ${sec(p.med)} · 터치 ${p.taps}${p.taps?` (빈 곳 ${Math.round(p.miss/p.taps*100)}%)`:''}</em></button>`).join('')||'<p>아직 기록이 없어요. 모바일로 접속해 눌러 보면 쌓여요.</p>'}</div>
   <h3>사전 질문지 <small>${surveys.length}명</small></h3>${surveys.length?`<button class="st-scr" data-a="svcsv"><span>질문지 CSV 복사</span><em>한 사람당 한 줄 (Q1~Q7)</em></button>`:''}<div class="st-list">${surveys.map(sv=>{const a=svAns(sv);const pid=String(sv.sid).slice(7);const linked=data.filter(d=>d.ev.some(e=>e[2]==='pid'&&e[3]===pid)).length;return `<details class="st-ses"><summary>${esc(sv.start?new Date(sv.start).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}):pid)} · ${esc(pid)}${linked?` · 테스트 ${linked}회`:''}</summary><ol>${SVQ.map(q=>`<li>${q} <em>${esc(a[q]||'-')}</em></li>`).join('')}</ol></details>`;}).join('')||'<p>아직 응답이 없어요.</p>'}</div>
   <h3>세션별 흐름</h3><div class="st-list">${rows.map((r,i)=>`<details class="st-ses"><summary>${esc(new Date(r.s.start).toLocaleString('ko-KR',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'}))} · ${r.s.mobile?'모바일':'PC'} · ${sec(r.dur)} · 화면 ${r.v.length} · 터치 ${r.taps}${r.s.who?` · ${esc(r.s.who)}`:''}</summary><ol>${r.v.map(x=>`<li>${esc(nm(x.id))} <em>${sec(x.ms)}${x.taps?` · 터치 ${x.taps}${x.miss?` (빈 곳 ${x.miss})`:''}`:''}</em>${x.typed.length?`<div class="st-typed">${x.typed.map(t=>`✎ ${esc(t)}`).join('<br>')}</div>`:''}</li>`).join('')}</ol></details>`).join('')}</div>`;
  box.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.s){heat(b.dataset.s);render(note,nLocal);return;}
    const a=b.dataset.a;if(a==='reload')load();
    if(a==='key'){const v=box.querySelector('.st-key').value.trim();try{localStorage.setItem('dalz_admin_key',v);}catch(_){}load();}
    if(a==='svcsv'){const q=v=>`"${String(v??'').replace(/"/g,'""')}"`;const L=[['participant','submitted',...SVQ].join(',')];for(const sv of surveys){const an=svAns(sv);L.push([String(sv.sid).slice(7),sv.start||'',...SVQ.map(k=>an[k]||'')].map(q).join(','));}
      try{await navigator.clipboard.writeText(L.join('\n'));b.textContent='복사했어요';}catch(_){b.textContent='복사 실패';}return;}
    if(a==='paste'){const p=box.querySelector('.st-paste');p.hidden=!p.hidden;}
    if(a==='add'){const t=box.querySelector('.st-paste textarea').value.trim();if(t){try{const j=JSON.parse(t);pasted.push(...(Array.isArray(j)?j:[j]));load();}catch(_){b.textContent='형식이 달라요';}}}
    if(a==='csv'){const L=['session,start,device,t_ms,screen,type,detail,x,y,content_y,hit'];for(const s of data)for(const ev of s.ev)L.push([s.sid,s.start,s.mobile?'mobile':'pc',...ev.concat(Array(8-ev.length).fill(''))].map(v=>`"${String(v).replace(/"/g,'""')}"`).join(','));
      try{await navigator.clipboard.writeText(L.join('\n'));b.textContent='복사됨';}catch(_){b.textContent='복사 막힘';}}};}

/* 히트맵: 그 화면으로 이동해 모든 세션의 터치를 점으로 */
function heat(id){heatFor=id;document.querySelectorAll('.heatdot').forEach(n=>n.remove());if(!SCREENS[id])return;
  try{tab(id);}catch(e){}
  setTimeout(()=>{const scrEl=phone.querySelector('.scr:not(.leaving)');if(!scrEl)return;const host=scrEl.querySelector('.cnt')||scrEl;
    for(const s of data)for(const e of s.ev){if(e[2]!=='touch'||e[1]!==id)continue;let yy=e[6]??e[5];const ph=s.ph||874;if(ph!==874&&yy===e[5]&&e[5]>ph-170)yy+=874-ph;const d=el('div','heatdot'+(e[7]?'':' miss'),{left:px(e[4]-9),top:px(yy-9)});host.appendChild(d);}},380);}
if(/[?&#]admin\b/.test(location.href)){document.body.classList.add('admin');setTimeout(()=>{tSt.click();},300);}
})();
