/* ---------- 지도 건물 색 (PC 패널) ----------
   감미료 계열별 매장 건물 색과 '정보 부족' 매장의 연한 정도를 고르면
   localStorage(dalz_bldg_colors)에 저장되고, 열려 있는 3D 지도에 바로 반영됨. 핀·태그 색은 그대로. */
(function(){
const panel=$('#panel');if(!panel)return;
const KEY='dalz_bldg_colors';
const BASE={polyol:'#FF427B',rare:'#FFCF3E',natural:'#00DCCD',synthetic:'#AF52DE'};
const NAMES={polyol:'당알코올 (에리스리톨·말티톨 등)',rare:'희소당 (알룰로스 등)',natural:'천연 감미료 (스테비아 등)',synthetic:'합성 감미료 (수크랄로스 등)'};
const TINT0=.30;
const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')||{};}catch(e){return {};}};
let pal=read();
const tabs=panel.querySelector('.ptabs');const tP=el('button',null,null,'지도 색');tP.id='tPal';tabs.appendChild(tP);
const box=el('div',null,null);box.id='pal';box.hidden=true;panel.appendChild(box);
const others=()=>['nav','log','stats'].map(k=>$('#'+k)).filter(Boolean);
tP.addEventListener('click',()=>{others().forEach(n=>n.hidden=true);tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===tP));box.hidden=false;render();});
tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b!==tP){box.hidden=true;tP.classList.remove('on');}},true);
function save(){try{localStorage.setItem(KEY,JSON.stringify(pal));}catch(e){}
  // 같은 창 안의 지도(iframe)에 바로 알림 (storage 이벤트는 다른 창에만 가므로)
  document.querySelectorAll('iframe').forEach(f=>{try{f.contentWindow.postMessage({type:'dalz-bldg-colors',pal},'*');}catch(e){}});}
const tint=(hex,t)=>'#'+[1,3,5].map(i=>Math.round(255+(parseInt(hex.slice(i,i+2),16)-255)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
function render(){const t=pal.tint??TINT0;
  box.innerHTML=`<p class="pal-note">매장 건물 색을 감미료 계열별로 바꿀 수 있어요. 지도 화면을 열어 두면 바로 바뀌어요. (핀·태그 색은 그대로)</p>
  ${Object.keys(BASE).map(k=>{const c=(pal[k]||BASE[k]).toUpperCase();return `<label class="pal-row"><input type="color" data-k="${k}" value="${c}"><span><b>${NAMES[k].split(' (')[0]}</b><em>${NAMES[k].slice(NAMES[k].indexOf('('))}</em></span><code>${c}</code><i style="background:${tint(c,t)}" title="정보 60% 미만일 때"></i></label>`;}).join('')}
  <label class="pal-slide"><span>정보가 적은 매장의 연한 정도 <b>${Math.round(t*100)}%</b></span><input type="range" min="10" max="100" step="5" data-k="tint" value="${Math.round(t*100)}"></label>
  <div class="row"><button data-a="reset">원래 색으로</button><button data-a="copy">색상 값 복사</button><button data-a="map">지도 열기</button></div>`;}
box.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;
  if(k==='tint'){pal.tint=+e.target.value/100;}else{pal[k]=e.target.value.toUpperCase();}
  save();const sc=box.scrollTop;render();box.scrollTop=sc;});
box.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
  if(a==='reset'){pal={};save();render();}
  if(a==='copy'){const txt=Object.keys(BASE).map(k=>`${NAMES[k].split(' (')[0]}: ${(pal[k]||BASE[k]).toUpperCase()}`).join('\n')+`\n연한 정도: ${Math.round((pal.tint??TINT0)*100)}%`;
    try{await navigator.clipboard.writeText(txt);b.textContent='복사했어요';}catch(_){b.textContent='복사 실패';}setTimeout(()=>b.textContent='색상 값 복사',1500);}
  if(a==='map'){try{go('map3d');}catch(_){}}});
})();
