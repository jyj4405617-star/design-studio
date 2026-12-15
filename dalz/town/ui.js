import {SWEETENERS,businessKnowledge,zeroSpecialtyVerified} from '../domain/knowledge.js?v=2';
import {SWEETENER_TYPES as CATALOG_TYPES,shapeSVG} from '../domain/sweeteners.js?v=2';
import {loadProfile} from './profile.js?v=2';
// Mobile UI for the town map — ported from the Figma prototype (dal-z-prototype › 지도):
//   지도 홈화면 1:2120 · 2D 1:2266 · building pressed (half sheet) 1:2477 · 정보 홈/메뉴/리뷰/사진/정보 1:2533/2641/2734/2815/2907.
// Layout numbers below are the design's (402×874 frame). Only real data (+ the labelled sweetener demo overlay)
// is shown: the design's sample photos, menus, reviews, distances and phone numbers are NOT copied into stores.
// Previous UI: town/_backup-before-redesign/ui.before-figma.js

const CATEGORY={cafe:'카페',restaurant:'식당',bakery:'베이커리',convenience:'편의점',mart:'마트',bar:'주점'};
// chips row of the design: 내 기준 · 카페 · 식당 · 제로매장 · 편의점 · 베이커리 · 마트 (tap again = 전체)
const CHIPS=[['cafe','카페'],['restaurant','식당'],['zero','제로매장'],['convenience','편의점'],['bakery','베이커리'],['mart','마트']];
// 대체당 dropdown: the four sweetener types of the catalogue (domain/sweeteners.js). Ids that exist in SWEETENERS have (demo) store data.
export const SWEETENER_GROUPS=CATALOG_TYPES.map(t=>({id:t.id,name:t.name,color:t.color,items:t.items}));
const SW_NAME=Object.fromEntries(SWEETENER_GROUPS.flatMap(g=>g.items));
const ALL_SW=SWEETENER_GROUPS.flatMap(g=>g.items.map(([id])=>id));
const A='./assets/ui/';
// onboarding ids → every matching item of the map's 대체당 list (e.g. 말티톨 also covers 말티톨시럽)
const SW_ALIAS={}; // onboarding and map now share the same ids
const expandSw=ids=>[...new Set((ids||[]).flatMap(id=>SW_ALIAS[id]||[id]))];
// Icons redrawn from the Figma vectors (town/assets/ui/*.svg) so they can take currentColor.
const ICON={
 search:'<svg viewBox="0 0 19 19" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="7.25"/><path d="M13.35 13.65l5 5"/></svg>',
 scan:'<svg viewBox="-.7 -.7 19.4 19.4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M0 4V2a2 2 0 0 1 2-2h2M0 14v2a2 2 0 0 0 2 2h2M18 4V2a2 2 0 0 0-2-2h-2M18 14v2a2 2 0 0 1-2 2h-2M.41 8.59h17.18M14.15 6.19V2.75H3.84v5.77M3.85 11.51v3.44h10.31V8.76"/></svg>',
 caret:'<svg viewBox="0 0 8 4" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M.5.5l3.5 3 3.5-3"/></svg>',
 chevDown:'<svg viewBox="0 0 9.2 5.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M.6.6l4 4 4-4"/></svg>',
 chevRight:'<svg viewBox="0 0 8.8 15.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M.9.9l7 7-7 7"/></svg>',
 close:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M1.5 1.5l9 9M10.5 1.5l-9 9"/></svg>',
 star:'<svg viewBox="0 0 17.44 16.67"><path fill="currentColor" d="M7.9.58a.86.86 0 0 1 1.63 0l1.48 4.57c.11.35.43.58.8.58h4.8c.82 0 1.15 1.04.5 1.52l-3.89 2.82a.86.86 0 0 0-.3.94l1.48 4.57c.25.77-.63 1.41-1.29.94L9.21 13.68a.86.86 0 0 0-1 0l-3.88 2.82c-.66.48-1.54-.17-1.29-.94l1.48-4.57a.86.86 0 0 0-.3-.94L.35 7.24c-.66-.48-.32-1.52.49-1.52h4.8c.37 0 .69-.23.8-.58z"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 12.5l3.6 3.6 7.4-8"/></svg>',
 camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.7l1.3-2h5l1.3 2h1.7A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.2"/></svg>',
 cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2 2 0 0 1 0 4H17M9 3.5v2M12 3v2.5M15 3.5v2"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
};
function h(tag,attrs={},...kids){
 const el=document.createElement(tag);
 for(const [k,v]of Object.entries(attrs||{})){if(v==null||v===false)continue;if(k==='class')el.className=v;else if(k==='html')el.innerHTML=v;else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else if(k==='style')el.style.cssText=v;else el.setAttribute(k,v===true?'':v);}
 for(const kid of kids.flat())if(kid!=null&&kid!==false)el.append(kid.nodeType?kid:document.createTextNode(String(kid)));
 return el;
}
const icon=(name,cls='')=>h('span',{class:`ico ${cls}`,'aria-hidden':'true',html:ICON[name]});
const dot=()=>h('i',{class:'mid-dot','aria-hidden':'true'});

export function createUI(root,{town3d,data,matches,state,colorFor,byId}){
 const buildingOf=new Map();matches.buildings.forEach(b=>b.businessIds.forEach(id=>buildingOf.set(id,b)));
 const byBuilding=new Map(matches.buildings.map(b=>[b.id,b]));
 const saved=new Set((()=>{try{return JSON.parse(localStorage.getItem('zeroTown.saved')||'[]');}catch{return [];}})());
 const know=b=>businessKnowledge(b,data);
 const inCategory=(b,cat=state.category)=>!state.isAvoided?.(b)&&(cat==='all'||(cat==='zero'?zeroSpecialtyVerified(b,data):b.category===cat));

 // ── search bar (1:7689): 378×49 pill, search icon · placeholder · scan
 const input=h('input',{type:'search',placeholder:'제로 매장·메뉴 검색',autocomplete:'off','aria-label':'제로 매장·메뉴 검색'});
 const results=h('div',{class:'results',hidden:true,role:'listbox'});
 const scanBtn=h('button',{class:'scan',type:'button','aria-label':'성분표 스캔',onclick:()=>toast('성분표 스캔은 이 프로토타입에서 준비 중이에요')},icon('scan'));
 const search=h('div',{class:'search'},icon('search','s-ico'),input,scanBtn);

 // ── chips: 대체당 ▾ (dropdown) · 내 기준 · categories
 const swBtn=h('button',{class:'chip sw-btn',type:'button','aria-haspopup':'true','aria-expanded':'false',onclick:()=>toggleSwMenu()},'대체당',icon('caret'));
 const mineBtn=h('button',{class:'chip mine',type:'button','aria-pressed':String(state.mine),onclick:()=>setMine(!state.mine,true)},'내 기준');
 const chips=h('div',{class:'chips',role:'toolbar','aria-label':'업종'},...CHIPS.map(([id,label])=>
  h('button',{class:'chip',type:'button','data-id':id,'aria-pressed':String(state.category===id),onclick:()=>setCategory(id)},label)));
 let openGroup=null;
 const checkBox=()=>h('span',{class:'box'},icon('check'));
 const allBtn=h('button',{class:'sw-all',type:'button',role:'checkbox','aria-checked':'false',onclick:()=>{
  const all=ALL_SW.every(id=>state.sweeteners.includes(id));state.sweeteners=all?[]:[...ALL_SW];state.mine=true;applySweeteners(true);}},checkBox(),h('span',{},'전체 선택'));
 const resetBtn=h('button',{class:'sw-reset',type:'button',onclick:()=>{setMine(true,true);toggleSwMenu(false);}},h('span',{class:'rs-ico',html:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>'}),h('span',{},'내 기준으로 초기화'));
 const swMenu=h('div',{class:'sw-menu',hidden:true,role:'group','aria-label':'대체당'},resetBtn,allBtn,...SWEETENER_GROUPS.map(g=>{
  const head=h('button',{class:'sw-group',type:'button','aria-expanded':'false',onclick:()=>{openGroup=openGroup===g.id?null:g.id;syncSwMenu();}},
   h('i',{class:'gdot',style:`background:${g.color}`}),h('span',{},g.name),icon('caret'));
  const list=h('div',{class:'sw-items',hidden:true},...g.items.map(([id,name])=>h('button',{class:'sw-item',type:'button',role:'checkbox','data-id':id,'aria-checked':'false',onclick:()=>toggleSweetener(id)},checkBox(),h('span',{class:'sw-shape',style:`color:${g.color}`,html:shapeSVG(id)}),h('span',{},name))));
  return h('div',{class:'sw-sec','data-group':g.id},head,list);}));
 function syncSwMenu(){
  swMenu.querySelectorAll('.sw-sec').forEach(sec=>{const open=sec.dataset.group===openGroup;sec.querySelector('.sw-group').setAttribute('aria-expanded',String(open));sec.querySelector('.sw-items').hidden=!open;});
  swMenu.querySelectorAll('.sw-item').forEach(b=>b.setAttribute('aria-checked',String(state.sweeteners.includes(b.dataset.id))));
  allBtn.setAttribute('aria-checked',String(ALL_SW.every(id=>state.sweeteners.includes(id))));
 }
 function toggleSwMenu(open=swMenu.hidden){swMenu.hidden=!open;swBtn.setAttribute('aria-expanded',String(open));results.hidden=true;}
 document.addEventListener('pointerdown',e=>{if(!swMenu.hidden&&!swMenu.contains(e.target)&&!swBtn.contains(e.target))toggleSwMenu(false);});
 // 검색 결과: 검색창·결과 바깥을 누르면 닫힘 (다시 검색창을 누르면 같은 검색어로 다시 열림)
 document.addEventListener('pointerdown',e=>{if(!results.hidden&&!results.contains(e.target)&&!search.contains(e.target)){results.hidden=true;input.blur();}},true);
 input.addEventListener('focus',()=>{if(input.value.trim()&&results.hidden)input.dispatchEvent(new Event('input'));});

 // ── 2D button (1:6498): 41 px circle, pink while the top-down view is on
 const viewBtn=h('button',{class:'view-btn',type:'button','aria-label':'2D 보기','aria-pressed':'false',onclick:()=>{
  town3d.setView(town3d.view==='3d'?'2d':'3d');viewBtn.setAttribute('aria-pressed',String(town3d.view==='2d'));}},'2D');

 const locBtn=h('button',{class:'loc-btn',type:'button','aria-label':'내 위치',onclick:()=>{closeSheet();town3d.focusMe?.();}},h('span',{html:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/></svg>'}));
 const top=h('div',{class:'top'},search,results);
 const chipRow=h('div',{class:'chip-row'},swBtn,chips);
 // 업종 칩: 손가락 스와이프(기본 스크롤) + 마우스로 끌기 · 휠로도 옆으로 넘김
 {let sx=0,sl=0,drag=false,moved=false;
  chips.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;drag=true;moved=false;sx=e.clientX;sl=chips.scrollLeft;});
  addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx;if(Math.abs(dx)>4)moved=true;chips.scrollLeft=sl-dx;});
  addEventListener('pointerup',()=>{drag=false;});
  chips.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
  chips.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){chips.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});}
 const filters=h('div',{class:'filters'},chipRow,swMenu,viewBtn,locBtn);

 // ── store sheet ("새로운 기록"): half (top 491) ↔ full (top 113, under the search bar)
 const backdrop=h('div',{class:'backdrop',onclick:()=>setSheet('half')});
 const sheetBody=h('div',{class:'sheet-body'});
 const handle=h('button',{class:'handle',type:'button','aria-label':'시트 크기 바꾸기'},h('i'));
 const sheet=h('section',{class:'sheet',hidden:true,'aria-live':'polite'},handle,sheetBody);
 let sheetState='closed',current=null;

 // ── tab bar (1:7587): 제품 · 지도 · 커뮤니티 · 기록 (기록 → 내 마을 page)
 const tab=(id,label,attrs)=>h(attrs.href?'a':'button',{class:`tab${id==='map'?' on':''}`,type:attrs.href?null:'button',...attrs},
  h('img',{class:'t-off',src:`${A}tab-${id}.png`,alt:''}),h('img',{class:'t-on',src:`${A}tab-${id}-on.png`,alt:''}),h('span',{},label));
 const nav=h('nav',{class:'nav','aria-label':'주요 메뉴'},
  tab('product','제품',{href:'./product.html'}),
  tab('map','지도',{'aria-current':'page',onclick:()=>{closeSheet();town3d.recenter();}}),
  tab('community','커뮤니티',{href:'./community.html'}),
  tab('record','기록',{href:'./village.html'}));
 const toastEl=h('div',{class:'toast',role:'status',hidden:true});
 root.append(backdrop,filters,sheet,top,nav,toastEl);

 // ── filters
 function recolorAll(){matches.buildings.forEach(b=>town3d.recolor(b.id,colorFor(b)));}
 // checked sweeteners (multi-select) are applied while 내 기준 is on; nothing checked = every sweetener
 function applySweeteners(announce){
  mineBtn.setAttribute('aria-pressed',String(state.mine));syncSwMenu();recolorAll();
  const sel=state.mine?state.sweeteners:[];
  if(announce&&sel.length){const n=data.businesses.filter(b=>know(b).sweeteners.some(s=>sel.includes(s))).length;
   const what=sel.length===ALL_SW.length?'대체당':sel.length>2?`${SW_NAME[sel[0]]} 외 ${sel.length-1}종`:sel.map(s=>SW_NAME[s]).join('·');
   toast(n?`${what} 정보가 있는 매장 ${n}곳 · 데모 데이터`:`${what} 정보가 있는 매장이 아직 없어요`);}
  applyFilters();
  if(current?.businessId)renderStore(current.businessId,current.fromBuilding,current.tab);
 }
 // 내 기준 (onboarding profile): on → 관심 성분 checked in the 대체당 list + stores with a 피할 성분 hidden; off → plain map.
 // No profile yet → the onboarding.
 function setMine(on,announce){
  if(on){
   const p=loadProfile();
   if(!p){toast('내 기준을 먼저 설정해 주세요');setTimeout(()=>{location.href='./onboarding.html?step=1';},700);return;}
   state.profile=p;state.avoid=expandSw(p.avoid);state.sweeteners=expandSw(p.interest).filter(id=>ALL_SW.includes(id)&&!state.avoid.includes(id));
  }
  state.mine=on;applySweeteners(false);
  if(!announce)return;
  if(!on){toast('내 기준을 껐어요 · 모든 매장을 보여드려요');return;}
  const hidden=data.businesses.filter(b=>state.isAvoided?.(b)).length,liked=state.sweeteners.length?data.businesses.filter(b=>!state.isAvoided?.(b)&&know(b).sweeteners.some(s=>state.sweeteners.includes(s))).length:0;
  const parts=[state.sweeteners.length?`관심 성분 매장 ${liked}곳 강조`:null,state.avoid.length?`피할 성분 매장 ${hidden}곳 숨김`:null].filter(Boolean);
  toast(`${state.profile.nickname||''}님 기준 · ${parts.join(' · ')||'선택한 성분이 없어요'} · 데모 데이터`);
 }
 function toggleSweetener(id){
  state.sweeteners=state.sweeteners.includes(id)?state.sweeteners.filter(x=>x!==id):[...state.sweeteners,id];
  state.mine=true;applySweeteners(true);
 }
 function setSweetener(id){state.sweeteners=id?[id]:[];state.mine=true;openGroup=SWEETENER_GROUPS.find(g=>g.items.some(([x])=>x===id))?.id??openGroup;applySweeteners(Boolean(id));}
 function setCategory(id){
  if(id!=='all'&&state.category===id)id='all'; // tap the active chip again → 전체
  state.category=id;chips.querySelectorAll('.chip[data-id]').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.id===id)));recolorAll();applyFilters();
  if(id!=='all'&&!data.businesses.some(b=>inCategory(b,id)))toast(id==='zero'?'제로 전문 매장으로 확인된 곳이 아직 없어요':`${CATEGORY[id]}로 분류된 매장이 아직 없어요`);
 }
 // buildings with no store left after the category chip + 피할 성분 are greyed out / their pins hidden
 function applyFilters(){matches.buildings.forEach(b=>town3d.setFiltered(b.id,!b.businessIds.some(x=>inCategory(byId.get(x)))));}
 if(loadProfile())setMine(true,false);else applySweeteners(false);

 // ── search
 input.addEventListener('input',()=>{
  const q=input.value.trim().toLowerCase();results.replaceChildren();if(!q){results.hidden=true;return;}
  const hits=data.businesses.filter(b=>{if(state.isAvoided?.(b))return false;const k=know(b);return [b.name,b.branchName,b.address?.road,CATEGORY[b.category],...k.sweeteners.map(s=>SWEETENERS[s].name),...(data.products||[]).filter(p=>p.businessId===b.id).map(p=>p.name)].filter(Boolean).join(' ').toLowerCase().includes(q);}).slice(0,8);
  results.append(h('p',{class:'r-head'},hits.length?`매장 위치 ${hits.length}곳`:'매장 위치'),...(hits.length?hits.map(b=>{const k=know(b);return h('button',{type:'button',role:'option',onclick:()=>{results.hidden=true;input.value='';input.blur();if(!(window.__zbOpen&&window.__zbOpen(b.id)))openStore(b.id);}},
   h('span',{class:'r-name'},b.name),h('span',{class:'r-meta'},CATEGORY[b.category],' · ',b.address?.road?.replace('서울특별시 마포구 ','')||''),
   h('span',{class:'r-dots'},...k.sweeteners.map(s=>h('i',{class:'gdot',style:`background:${SWEETENERS[s].color}`,title:SWEETENERS[s].name}))));})
   :[h('p',{class:'empty'},'근처 매장에서는 찾지 못했어요')]),
   h('a',{class:'to-prod',href:'./product.html?search='+encodeURIComponent(input.value.trim())},h('span',{},`‘${input.value.trim()}’ 제품 페이지에서 찾아보기`),h('span',{class:'arr'},'›')));
  toggleSwMenu(false);results.hidden=false;
 });

 town3d.onPick=id=>{if(id==null){if(sheetState!=='closed')closeSheet();return;}const b=byBuilding.get(id);if(!b)return;
  b.businessIds.length===1?openStore(b.businessIds[0]):openBuilding(id);};

 // ── shared sheet pieces (design: 32 px round grey buttons, outline sweetener tags)
 const roundBtn=(cls,label,name,onclick)=>h('button',{class:`round-btn ${cls}`,type:'button','aria-label':label,onclick},icon(name));
 const closeBtn=()=>roundBtn('close','닫기','close',closeSheet);
 const swTag=id=>{const s=SWEETENERS[id];return h('span',{class:'sw-tag',style:`--c:${s.color}`},h('span',{class:'tag-ico','aria-hidden':'true',html:shapeSVG(id)}),s.name);};

 // ── several stores in one building: pick one
 function openBuilding(buildingId){
  const b=byBuilding.get(buildingId);current={buildingId,businessId:null};
  sheetBody.replaceChildren(
   h('div',{class:'s-top'},h('h2',{class:'s-title'},'이 건물의 매장 ',h('em',{},String(b.businessIds.length))),h('div',{class:'s-btns'},closeBtn())),
   h('p',{class:'s-line b-note'},'건물 색은 정보가 가장 많은 매장 기준이에요.'),
   h('div',{class:'tenants'},...b.businessIds.map(id=>{const s=byId.get(id),k=know(s);return h('button',{type:'button',class:'tenant',onclick:()=>openStore(id,buildingId)},
    h('span',{class:'t-main'},h('b',{},s.name),h('span',{class:'t-meta'},CATEGORY[s.category]||'매장',s.address?.floor?[dot(),floorLabel(s.address.floor)]:null)),
    k.sweeteners.length?h('span',{class:'t-tags'},...k.sweeteners.slice(0,2).map(swTag)):h('span',{class:'t-meta'},'정보 없음'),icon('chevRight','chev'));})));
  showSheet('half',buildingId);
 }
 function openStore(businessId,fromBuilding){
  const building=buildingOf.get(businessId);current={businessId,buildingId:building?.id||null,fromBuilding,tab:'home'};
  renderStore(businessId,fromBuilding,'home');showSheet('half',building?.id);
 }

 // ── store sheet (정보 - 홈/메뉴/리뷰/사진/정보)
 function renderStore(businessId,fromBuilding,tab='home'){
  if(current)current.tab=tab;
  const b=byId.get(businessId),k=know(b),sw=k.sweeteners,addr=b.address||{},road=addr.road||'';
  const pct=Math.round(k.completeness||0),base=sw.length?SWEETENERS[sw[0]].color:'#00DCCD';
  const area=(addr.land||road).replace('서울특별시','서울').replace(/\s+[\d-]+(\s.*)?$/,'');
  const gu=area.split(' ').slice(0,2).join(' ');
  const floor=addr.floor?floorLabel(addr.floor):null,place=[area,floor].filter(Boolean).join(' · ');
  const name=[b.name,b.branchName].filter(Boolean).join(' '),grade=tierName(pct);
  const updated=b.lastCheckedAt?`마지막 업데이트 ${ago(b.lastCheckedAt)}`:'업데이트 기록 없음';
  const kakao=`https://map.kakao.com/link/to/${encodeURIComponent(b.name)},${b.coordinates[1]},${b.coordinates[0]}`;
  const copy=()=>{navigator.clipboard?.writeText(road).then(()=>toast('주소를 복사했어요'),()=>toast(road));};
  const products=k.products||[],photos=[];   // no store/menu photos or reviews in the data yet
  const source=k.mock?'데모 데이터':'제보';
  const star=h('button',{class:`round-btn star ${saved.has(b.id)?'on':''}`,type:'button','aria-label':'즐겨찾기','aria-pressed':String(saved.has(b.id)),onclick:()=>{
   saved.has(b.id)?saved.delete(b.id):saved.add(b.id);try{localStorage.setItem('zeroTown.saved',JSON.stringify([...saved]));}catch{}
   star.classList.toggle('on',saved.has(b.id));star.setAttribute('aria-pressed',String(saved.has(b.id)));
   toast(saved.has(b.id)?'즐겨찾기에 추가했어요':'즐겨찾기에서 뺐어요');}},icon('star'));
  const addrMore=h('p',{class:'s-line addr-more',hidden:true},[road.replace('서울특별시 ','')||'도로명 주소 정보 없음',floor].filter(Boolean).join(' · '));

  const head=[
   fromBuilding?h('button',{class:'back',type:'button',onclick:()=>openBuilding(fromBuilding)},icon('back'),'같은 건물 매장'):null,
   h('div',{class:'s-top'},h('h2',{class:'s-title'},name),h('div',{class:'s-btns'},star,closeBtn())),
   h('div',{class:'s-tags'},...(sw.length?sw.map(swTag):[h('span',{class:'sw-tag none'},'감미료 정보 없음')]),k.mock?h('span',{class:'demo-tag',title:'가상 데이터 · 검증 안 됨'},'데모'):null),
   h('div',{class:'s-info'},
    h('div',{class:'s-meta'},
     h('p',{class:'s-line'},CATEGORY[b.category]||'매장',dot(),updated),
     h('button',{class:'s-line s-place',type:'button','aria-expanded':'false',onclick:e=>{addrMore.hidden=!addrMore.hidden;e.currentTarget.setAttribute('aria-expanded',String(!addrMore.hidden));}},
      gu||'주소 정보 없음',icon('chevDown','caret')),addrMore), // design shows distance here (bold) — no user location, so not shown
    h('div',{class:'s-progress',style:`--c:${base}`},
     h('p',{},'매장이 ',h('em',{},`${pct}%`),' 제보되었어요'),
     h('div',{class:'bar',role:'progressbar','aria-valuenow':String(pct),'aria-valuemin':'0','aria-valuemax':'100','aria-label':'매장 완성도'},h('i',{style:`width:${pct}%`}))),
    h('div',{class:'s-actions'},h('a',{class:'dark-btn',href:kakao,target:'_blank',rel:'noopener'},'길찾기'),h('button',{class:'dark-btn',type:'button',onclick:contribute},'제보하기'))),
   h('div',{class:'strip'},
    h('div',{class:'photo empty',style:`background:linear-gradient(160deg,${mix(base,.16)},#F6F7F9 80%)`},icon('camera'),h('span',{},'아직 매장 사진이 없어요')),
    h('button',{class:'photo add',type:'button',onclick:contribute},icon('camera'),h('span',{},'사진 올리기'))),
  ];

  const TABS=[['home','홈'],['menu','메뉴'],['review','리뷰'],['photo','사진'],['info','정보']];
  const tabs=h('div',{class:'tabs',role:'tablist'},...TABS.map(([id,label])=>h('button',{type:'button',role:'tab','aria-selected':String(id===tab),onclick:()=>{renderStore(businessId,fromBuilding,id);setSheet('full');}},label)));

  const thumb=()=>h('span',{class:'thumb'},icon('cup'));
  const menuCard=p=>h('button',{type:'button',class:'menu-card',onclick:contribute},thumb(),
   h('span',{class:'mc-text'},h('b',{},p.name),h('span',{class:'mc-sub'},...sw.slice(0,1).map(swTag),h('small',{},`정보 출처: ${source}`))),icon('chevRight','chev'));
  const menuItem=p=>h('button',{type:'button',class:'menu-item',onclick:contribute},h('span',{class:'thumb big'},icon('cup')),
   h('span',{class:'mc-text'},h('b',{},p.name),h('span',{class:'mc-sub'},...sw.slice(0,1).map(swTag),h('small',{},`정보 출처: ${source}`))),icon('chevRight','chev'));
  const infoRow=(label,value,action)=>h('div',{class:'info-row'},h('span',{class:'il'},label),h('span',{class:`iv ${value?'':'none'}`},value||'정보 없음'),action||null);
  const textBtn=(text,cls='text-btn')=>h('button',{class:cls,type:'button',onclick:contribute},text);
  const goTab=id=>()=>{renderStore(businessId,fromBuilding,id);setSheet('full');};

  const panels={
   home:()=>[
    h('section',{class:'grey-card'},h('h4',{},'이 매장에서 확인된 메뉴'),
     ...(products.length?products.slice(0,2).map(menuCard):[h('button',{type:'button',class:'menu-card',onclick:contribute},thumb(),h('span',{class:'mc-text'},h('b',{},'아직 확인된 메뉴가 없어요'),h('small',{},'메뉴와 감미료를 제보해 주세요')),icon('chevRight','chev'))])),
    h('button',{type:'button',class:'review-card',onclick:goTab('review')},h('span',{class:'thumb sm'},icon('camera')),
     h('span',{class:'rc-text'},h('span',{class:'rc-top'},h('b',{},'방문자 경험')),h('span',{class:'rc-quote'},'아직 남겨진 경험이 없어요.',h('br'),'첫 경험을 남겨 보세요!'))),
    h('div',{class:'divider'}),
    h('section',{class:'mini-info'},
     h('button',{class:'sec-title',type:'button',onclick:goTab('info')},'매장 정보',icon('chevRight','chev')),
     h('div',{class:'mi-row'},h('span',{},'주소'),h('span',{},place||road||'정보 없음')),
     h('div',{class:'mi-row'},h('span',{},'등급'),h('span',{},`${grade} 등급`)),
     h('div',{class:'mi-row'},h('span',{},'영업시간'),h('button',{class:'text-btn',type:'button',onclick:contribute},'정보를 제보해 주세요')))],
   menu:()=>[
    h('div',{class:'p-head'},h('h3',{},'메뉴',h('em',{},String(products.length))),textBtn('메뉴 제보','p-link')),
    ...products.map(menuItem),
    products.length?h('hr'):null,
    h('div',{class:'cta-card'},h('p',{},products.length?'아직 확인된 메뉴가 더 없어요':'아직 확인된 메뉴가 없어요'),textBtn('메뉴 제보하기','outline-btn'))],
   review:()=>[
    h('div',{class:'p-head'},h('h3',{},'방문자 경험',h('em',{},'0')),h('span',{class:'p-link'},'최신순')),
    h('p',{class:'p-empty'},'아직 남겨진 방문자 경험이 없어요.',h('br'),'단맛·뒷맛 같은 경험을 나눠 주세요. 개인 경험은 의학 정보가 아니에요.'),
    h('hr'),
    textBtn('나의 경험 남기기','wide-btn')],
   photo:()=>[
    h('div',{class:'photo-filters'},...[['전체',photos.length],['매장',0],['메뉴',0]].map(([l,n],i)=>h('button',{type:'button',class:i===0?'on':''},`${l} ${n}`))),
    h('div',{class:'cta-card'},h('p',{},'아직 사진이 없어요'),textBtn('사진 올리기','outline-btn'))],
   info:()=>[
    h('div',{class:'info-list'},
     infoRow('주소',place||road,h('button',{class:'text-btn',type:'button',onclick:copy},'복사')),
     infoRow('업데이트',b.lastCheckedAt?updated:null),
     infoRow('완성도',`${pct}%`),
     infoRow('배지',grade),
     infoRow('영업시간',null,textBtn('제보')),
     infoRow('전화',null,textBtn('제보'))),
    h('button',{class:'report-box',type:'button',onclick:contribute},h('span',{},'정보가 다르거나 바뀌었나요?'),h('b',{},'제보하기',icon('chevRight','chev'))),
    h('p',{class:'source-note'},'위치·업종: 소상공인시장진흥공단 상가정보 (2026.09) · 감미료: ',sw.length?'데모 데이터 (가상, 검증 안 됨)':'등록된 정보 없음')],
  };
  sheetBody.replaceChildren(...head.filter(Boolean),tabs,h('div',{class:`panel p-${tab}`},...panels[tab]().filter(Boolean)));
 }
 function contribute(){toast('정보 남기기 화면은 이 프로토타입에서 준비 중이에요');}

 // ── sheet states: half / full (dragged up: covers the map up to the search bar) / closed
 const topPx=()=>search.getBoundingClientRect().bottom-root.getBoundingClientRect().top;
 function showSheet(mode,buildingId){
  sheet.hidden=false;results.hidden=true;toggleSwMenu(false);setSheet(mode);
  if(buildingId!=null)requestAnimationFrame(()=>town3d.focusBuilding(buildingId,{sheetPx:sheet.offsetHeight,topPx:topPx()}));
 }
 function setSheet(mode){
  sheetState=mode;sheet.dataset.state=mode;root.classList.toggle('sheet-open',mode!=='closed');root.classList.toggle('sheet-full',mode==='full');
  sheetBody.scrollTop=0;
  requestAnimationFrame(()=>town3d.setSheetShift(mode==='full'?0:sheet.offsetHeight,topPx()));
 }
 function closeSheet(){if(sheetState==='closed')return;sheetState='closed';sheet.dataset.state='closed';root.classList.remove('sheet-open','sheet-full');current=null;setTimeout(()=>{if(sheetState==='closed')sheet.hidden=true;},300);town3d.clearFocus();}

 // drag the handle (or the sheet while half open): up = full, down = half/close; tap handle = toggle
 let drag=null;
 const startDrag=e=>{if(e.target.closest('a,button:not(.handle),input'))return;if(e.currentTarget===sheet&&sheetState!=='half'&&!e.target.closest('.handle'))return;drag={y:e.clientY};};
 const endDrag=e=>{if(!drag)return;const dy=e.clientY-drag.y;drag=null;
  if(Math.abs(dy)<8){if(e.target.closest('.handle'))setSheet(sheetState==='full'?'half':'full');return;}
  if(dy<0)setSheet('full');else sheetState==='full'?setSheet('half'):closeSheet();};
 sheet.addEventListener('pointerdown',startDrag);addEventListener('pointerup',endDrag);
 sheet.addEventListener('wheel',e=>{if(sheetState==='half'&&e.deltaY>8){setSheet('full');e.preventDefault();}
  else if(sheetState==='full'&&e.deltaY<-8&&sheetBody.scrollTop<=0)setSheet('half');},{passive:false});
 addEventListener('keydown',e=>{if(e.key==='Escape'){if(!swMenu.hidden)toggleSwMenu(false);else if(sheetState==='full')setSheet('half');else closeSheet();}});

 let toastTimer;function toast(text){toastEl.textContent=text;toastEl.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toastEl.hidden=true;},2200);}
 // open a tab in the full sheet (used by ?store=…&tab=… links)
 function openTab(tab){if(!current?.businessId)return;renderStore(current.businessId,current.fromBuilding,tab);setSheet('full');}
 return{setMine,openStore,openTab,openBuilding,closeSheet,setSweetener,setCategory,setSheet};
}
// Playful completeness tiers shown as the grade badge (edit names freely).
function tierName(p){return p>=95?'제로리본':p>=76?'완성 직전':p>=51?'탐험 중':p>=26?'단서 수집 중':p>=1?'첫 발견':'미발견 매장';}
// Mix a hex colour with white (k = share of the colour).
function mix(hex,k){const n=parseInt(hex.slice(1),16);return '#'+[n>>16,n>>8&255,n&255].map(c=>Math.round(255+(c-255)*k).toString(16).padStart(2,'0')).join('');}
function floorLabel(f){const n=String(f).trim();return /^-?\d+$/.test(n)?(n.startsWith('-')?`지하 ${n.slice(1)}층`:`${n}층`):n;}
// "3일전" style relative date (design: 마지막 업데이트 3일전)
function ago(iso){const d=Math.floor((Date.now()-Date.parse(iso))/864e5);if(!(d>=0))return '';return d<1?'오늘':d<30?`${d}일전`:d<365?`${Math.floor(d/30)}개월전`:`${Math.floor(d/365)}년전`;}
