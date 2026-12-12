/* ---------- 지도 건물 색 (관리자 창 전용) ----------
   감미료 계열별 매장 건물 색과 '정보 부족' 매장의 연한 정도를 고르면 미리보기 후
   앱스 스크립트로 시트('관리자' B4)에 저장 → 모든 사용자의 지도가 그 색을 받아 씀. */
(function(){
const panel=$('#panel');if(!panel)return;
if(!/[?&#]admin\b/.test(location.href))return; // 관리자 창에서만

const BASE={polyol:'#FF427B',rare:'#FFCF3E',natural:'#00DCCD',synthetic:'#AF52DE'};
const NAMES={polyol:'당알코올 (에리스리톨·말티톨 등)',rare:'희소당 (알룰로스 등)',natural:'천연 감미료 (스테비아 등)',synthetic:'합성 감미료 (수크랄로스 등)'};
const TINT0=.30;
let pal={},status='',loaded=false;
const U=()=>window.DALZ_LOG_URL||'';
const keyOf=()=>{try{return localStorage.getItem('dalz_admin_key')||'';}catch(e){return '';}};
async function loadGlobal(){if(!U())return;try{const j=await (await fetch(U()+'?colors=1')).json();if(j&&j.pal&&typeof j.pal==='object'){pal=j.pal;loaded=true;}}catch(e){}}
const tabs=panel.querySelector('.ptabs');const tP=el('button',null,null,'지도 색');tP.id='tPal';tabs.appendChild(tP);
const box=el('div',null,null);box.id='pal';box.hidden=true;panel.appendChild(box);
const others=()=>['nav','log','stats'].map(k=>$('#'+k)).filter(Boolean);
tP.addEventListener('click',async()=>{others().forEach(n=>n.hidden=true);tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===tP));box.hidden=false;if(!loaded){box.innerHTML='<p class="pal-note">불러오는 중…</p>';await loadGlobal();}render();});
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==tP){box.hidden=true;tP.classList.remove('on');}},true);
let timer=null;
function preview(){document.querySelectorAll('iframe').forEach(f=>{try{f.contentWindow.postMessage({type:'dalz-bldg-colors',pal},'*');}catch(e){}});}
function save(){preview();clearTimeout(timer);status='저장 중…';setStatus();timer=setTimeout(push,700);}
async function push(){const k=keyOf();if(!k){status='「테스트 결과」 탭에서 관리자 비밀번호를 먼저 넣어 주세요';setStatus();return;}
  try{const r=await fetch(U(),{method:'POST',body:JSON.stringify({type:'colors',key:k,pal}),headers:{'Content-Type':'text/plain;charset=utf-8'}});const j=await r.json();
    status=j.ok?'모든 사용자 지도에 저장됐어요':(j.error==='key'?'관리자 비밀번호가 달라요':'저장하지 못했어요');}catch(e){status='저장하지 못했어요 (스크립트 업데이트가 필요할 수 있어요)';}
  setStatus();}
function setStatus(){const p=box.querySelector('.pal-status');if(p)p.textContent=status;}
const tint=(hex,t)=>'#'+[1,3,5].map(i=>Math.round(255+(parseInt(hex.slice(i,i+2),16)-255)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
function render(){const t=pal.tint??TINT0;
  box.innerHTML=`<p class="pal-note">관리자 전용이에요. 여기서 바꾼 매장 건물 색은 시트에 저장돼 모든 테스터의 지도에 적용돼요. (핀·태그 색은 그대로)</p><p class="pal-status">${status}</p>
  ${Object.keys(BASE).map(k=>{const c=(pal[k]||BASE[k]).toUpperCase();return `<label class="pal-row"><input type="color" data-k="${k}" value="${c}"><span><b>${NAMES[k].split(' (')[0]}</b><em>${NAMES[k].slice(NAMES[k].indexOf('('))}</em></span><code>${c}</code><i style="background:${tint(c,t)}" title="정보 60% 미만일 때"></i></label>`;}).join('')}
  <label class="pal-slide"><span>정보가 적은 매장의 연한 정도 <b>${Math.round(t*100)}%</b></span><input type="range" min="10" max="100" step="5" data-k="tint" value="${Math.round(t*100)}"></label>
  <div class="row"><button data-a="reset">원래 색으로</button><button data-a="copy">색상 값 복사</button><button data-a="map">지도 열기</button></div>`;}
box.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;status='';
  if(k==='tint'){pal.tint=+e.target.value/100;}else{pal[k]=e.target.value.toUpperCase();}
  save();const sc=box.scrollTop;render();box.scrollTop=sc;});
box.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a==='reset'){pal={};save();render();}
  if(a==='copy'){const txt=Object.keys(BASE).map(k=>`${NAMES[k].split(' (')[0]}: ${(pal[k]||BASE[k]).toUpperCase()}`).join('\n')+`\n연한 정도: ${Math.round((pal.tint??TINT0)*100)}%`;
    try{await navigator.clipboard.writeText(txt);b.textContent='복사했어요';}catch(_){b.textContent='복사 실패';}setTimeout(()=>b.textContent='색상 값 복사',1500);}
  if(a==='map'){try{go('map3d');}catch(_){}}});
})();
