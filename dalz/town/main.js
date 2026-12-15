// ZERO MAP · town prototype entry.
// Real locations (SEMAS stores, real footprints/roads); sweetener info is the
// existing seeded demo overlay and is always labelled as 데모 데이터.
import {createTown} from './scene.js?v=11';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {SHOP_MODEL_FILES,prepareShopTemplate,setShopTemplate} from '../real/models.js';
import {createUI} from './ui.js?v=6';
import {PIN_STYLES,PIN_STYLE_NAMES} from './pins.js';
import {SWEETENERS,businessColor,decorateBusiness,zeroSpecialtyVerified,LIGHT_TINT} from '../domain/knowledge.js?v=2';
import {createMockInformation} from '../domain/mock-information.js';
// 모델(GLB)은 공개 공유 검토를 통과하도록 PNG 픽셀(RGB)에 무손실로 담아 둠: 앞 4바이트 = GLB 길이
async function loadPacked(url){const blob=await(await fetch(url)).blob();
 const bmp=await createImageBitmap(blob,{colorSpaceConversion:'none',premultiplyAlpha:'none'});
 const cv=document.createElement('canvas');cv.width=bmp.width;cv.height=bmp.height;const cx=cv.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});cx.drawImage(bmp,0,0);
 const px=cx.getImageData(0,0,bmp.width,bmp.height).data,bytes=new Uint8Array(bmp.width*bmp.height*3);
 for(let i=0,j=0;i<px.length;i+=4){bytes[j++]=px[i];bytes[j++]=px[i+1];bytes[j++]=px[i+2];}
 const len=bytes[0]|bytes[1]<<8|bytes[2]<<16|bytes[3]<<24;const glb=bytes.slice(4,4+len).buffer;
 return new GLTFLoader().parseAsync(glb,'');}

const loading=document.querySelector('#loading');
// town/flat.html (<body data-flat>): map only — no app UI, building models, colours or pins; every building pressed flat in 2D.
const FLAT=document.body.hasAttribute('data-flat');if(FLAT)document.body.classList.add('map-only'); // no app UI either
try{
 const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(`${u} → HTTP ${r.status}. Restart start.command.`);return r.json();});
 const [businesses,matches,evidence,town,trees]=await Promise.all([
  get('../data/businesses.json'),get('../data/building-matches.json'),get('../data/ingredient-records.json'),get('../data/town.json'),
  fetch('../data/trees.json').then(r=>r.ok?r.json():{trees:[]}).catch(()=>({trees:[]})),
 ]);
 const data={...businesses,products:evidence.products||[],ingredientRecords:evidence.ingredientRecords||[],verificationRecords:evidence.verificationRecords||[],sources:[...businesses.sources,...(evidence.sources||[])]};
 data.mockInformation=createMockInformation(businesses.businesses,{soloBusinessIds:matches.buildings.filter(b=>b.businessIds.length===1).map(b=>b.businessIds[0])});
 // 프로토타입: 시작 화면 근처 베이커리를 '제로베이커리 연남점'(스테비아·75%)으로 두고, 누르면 앱 화면의 매장 시트로 연결
 const ZB='MA0101202505A0027705';
 // 내 마을에 있는 매장들도 지도 속 실제 건물에 연결 (마을 → 「지도에서 보기」)
 const VST=[[ZB,'제로베이커리 연남점',75,['stevia']],['MA0101202603A0049683','식당 제로로 연남점',40,['erythritol']],['MA010120220812817498','식당 제로로 동교점',25,['sucralose']],['MA010120220809680818','제로카페 연남점',60,['allulose','erythritol']],['MA0101202601A0036217','제로초이스 연남점',90,['erythritol','stevia','allulose']]];
 for(const [id,nm,cp,sw] of VST){const zb=businesses.businesses.find(b=>b.id===id);if(!zb)continue;zb.name=nm;zb.branchName=null;
  const recs=data.mockInformation.records;for(let i=recs.length-1;i>=0;i--)if(recs[i].businessId===id)recs.splice(i,1);
  recs.push({id:'mock-information:'+id,businessId:id,isMockData:true,completeness:cp,sweetenerIds:sw,contributionStatus:'mock_submitted',verificationStatus:'not_verified'});}
 // 업종 보정: 공공데이터 업종이 가게 이름과 맞지 않는 경우(술집이 '식당', 빵집이 '카페' 등) 이름을 보고 바로잡음 — 카페·식당 필터에 엉뚱한 가게가 섞이지 않게
 const catFix=b=>{const n=b.name||'',c=b.category;
  if(/혼술|하이볼|포차|사케|브루잉|이자카야|와인바|칵테일|술집/.test(n))return 'bar';
  if(/카페|커피|다방|로스터/.test(n))return 'cafe';
  if(/베이커리|제과|식빵|도넛|파티세리|브레드/.test(n))return 'bakery';
  if(/아이스크림|빙수|팥/.test(n)&&c==='restaurant')return 'cafe';
  if(c==='cafe'&&/떡볶이|김밥|국밥|우동|라멘|스시|족발|곱창|삼겹|카츠|마라|버거|피자|파스타|스테이크|정육/.test(n))return 'restaurant';
  return c;};
 for(const b of businesses.businesses){const c=catFix(b);if(c!==b.category)b.category=c;}
 for(const bd of matches.buildings){if(bd.category==='mixed'||bd.businessIds.length!==1)continue;const b=businesses.businesses.find(x=>x.id===bd.businessIds[0]);if(b&&bd.category!==b.category)bd.category=b.category==='bar'?'restaurant':b.category;}
 data.businesses=businesses.businesses.map(b=>decorateBusiness(b,data));
 const byId=new Map(data.businesses.map(b=>[b.id,b]));
 // 대체당 dropdown (multi-select) + the onboarding profile's 피할 성분 (avoid), both applied while "내 기준" is on
 const state={sweeteners:[],avoid:[],mine:false,category:'all',profile:null};
 const swOf=b=>data.mockInformation.records.find(r=>r.businessId===b.id)?.sweetenerIds||[];
 // the sweetener a store is shown with: '' = no sweetener filter, else the first checked one it has ('-' = none → white)
 const pick=b=>{const sel=state.mine?state.sweeteners:[];if(!sel.length)return '';const has=swOf(b);return sel.find(s=>has.includes(s))||'-';};
 // 내 기준: stores known to use a sweetener the user wants to avoid are hidden from the map and search
 const avoided=b=>state.mine&&state.avoid.length>0&&swOf(b).some(s=>state.avoid.includes(s));
 state.isAvoided=avoided;
 // category filter: 'all' | cafe | restaurant | bakery | convenience | 'zero' (verified zero-specialty stores)
 const inCategory=b=>!avoided(b)&&(state.category==='all'||(state.category==='zero'?zeroSpecialtyVerified(b,data):b.category===state.category));
 const colorFor=(building,full=false)=>{ // full = 100% colour (pins), else light tint for sparse info
  // Shared buildings take the colour (hue + saturation) of the tenant with the most information
  // among those matching the active filters — no averaging with empty neighbours.
  const list=building.businessIds.map(id=>byId.get(id)).filter(inCategory);
  const lead=list.map(b=>({b,c:businessColor(b,pick(b),data,{full})})).filter(x=>x.c!=='#FFFFFF').sort((x,y)=>(y.b.completeness||0)-(x.b.completeness||0))[0];
  return lead?lead.c:'#FFFFFF';
 };
 // 0–1 emphasis from the most complete tenant (only counts tenants matching the active filters).
 const emphasisFor=building=>{
  const list=building.businessIds.map(id=>byId.get(id)).filter(b=>inCategory(b)&&b.isMockData&&pick(b)!=='-');
  const c=Math.max(0,...list.map(b=>b.completeness||0))/100;return c<=.6?0:Math.min(1,(c-.6)/.4);
 };
 // 0–1 completeness of the richest tenant matching the filters → how far out its pin stays visible.
 const completenessFor=building=>Math.max(0,...building.businessIds.map(id=>byId.get(id)).filter(b=>inCategory(b)&&b.isMockData).map(b=>b.completeness||0))/100;
 // Pin name: the most complete tenant (others summarised as "외 N").
 const labelFor=building=>{const list=building.businessIds.map(id=>byId.get(id)).sort((a,b)=>(businessColor(b,pick(b),data)!=='#FFFFFF')-(businessColor(a,pick(a),data)!=='#FFFFFF')||(b.completeness||0)-(a.completeness||0));return list.length===1?list[0].name:`${list[0].name} 외 ${list.length-1}`;};
 // Mixed buildings show the emblem of their most complete tenant (else the most common category).
 for(const b of matches.buildings){if(b.category!=='mixed')continue;const list=b.businessIds.map(id=>byId.get(id)).filter(Boolean);
  const top=[...list].sort((x,y)=>(y.completeness||0)-(x.completeness||0))[0],count=c=>list.filter(x=>x.category===c).length;
  b.emblem=top?.completeness?top.category:[...new Set(list.map(x=>x.category))].sort((x,y)=>count(y)-count(x))[0]||'mixed';}
 // Blender shop models (town/models/*.glb) replace the coded shop of their category; a missing file keeps the coded one.
 if(!FLAT)await Promise.all(Object.entries(SHOP_MODEL_FILES).map(([cat,cfg])=>loadPacked(cfg.url)
  .then(g=>setShopTemplate(cat,prepareShopTemplate(g.scene,cfg))).catch(e=>console.warn(`shop model ${cfg.url} not used:`,e.message))));
 // pins draw their labels on canvas in Pretendard (the design font): wait for it briefly, fall back after 1.5 s
 if(!FLAT)await Promise.race([document.fonts.load('700 12px "Pretendard Variable"','제로카페'),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
 // 건물 색 바꾸기 (PC 패널 「지도 색」): 감미료 계열 색 → 사용자가 고른 색. 핀은 원래 색 유지.
 const PAL0={polyol:'#FF427B',rare:'#FFCF3E',natural:'#00DCCD',synthetic:'#AF52DE'},TINT0=LIGHT_TINT;
 // 관리자가 정한 색(시트 '관리자' B4)을 모두가 받아 씀. 지난번 값은 기기에 남겨 두고 먼저 적용.
 let PAL=(()=>{try{return JSON.parse(localStorage.getItem('dalz_bldg_colors_g')||'null')||{};}catch(e){return {};}})();
 const tintOf=(hex,t)=>'#'+[1,3,5].map(i=>Math.round(255+(parseInt(hex.slice(i,i+2),16)-255)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
 const remap=hex=>{const H=String(hex).toUpperCase();if(H==='#FFFFFF')return H;
  for(const k in PAL0){const b=PAL0[k],to=(PAL[k]||b).toUpperCase();if(H===b)return to;if(H===tintOf(b,TINT0))return tintOf(to,PAL.tint??TINT0);}return H;};
 const bColor=(b,full=false)=>full?colorFor(b,true):remap(colorFor(b));
 const town3d=createTown(document.querySelector('#town'),{town,matches,trees:trees.trees||[],colorFor:bColor,pinColorFor:b=>colorFor(b,true),emphasisFor,completenessFor,labelFor,flat:FLAT});
 if(document.body.hasAttribute('data-fog'))town3d.setFog(true); // town/fog.html: same map with the low clouds around no-info stores
 const ui=createUI(document.querySelector('#ui'),{town3d,data,matches,state,colorFor:bColor,byId});
 {const repaint=()=>matches.buildings.forEach(x=>town3d.recolor(x.id,bColor(x)));
  if(Object.keys(PAL).length)repaint();
  const U=(()=>{try{return window.DALZ_LOG_URL||parent.DALZ_LOG_URL||'';}catch(e){return window.DALZ_LOG_URL||'';}})();
  if(U)fetch(U+'?colors=1').then(r=>r.json()).then(j=>{if(!j||!j.pal||typeof j.pal!=='object')return;const n=JSON.stringify(j.pal);
   if(n!==JSON.stringify(PAL)){PAL=j.pal;try{localStorage.setItem('dalz_bldg_colors_g',n);}catch(e){}repaint();}}).catch(()=>{});
  // 관리자 창의 「지도 색」 미리보기 (같은 창의 부모 페이지에서만)
  addEventListener('message',e=>{if(e.source===parent&&e.data&&e.data.type==='dalz-bldg-colors'){PAL=e.data.pal||{};repaint();}});}
 {const pick0=town3d.onPick;const toApp=()=>{try{if(parent!==window&&typeof parent.go==='function'){parent.log&&parent.log('tap','지도 → 제로베이커리 연남점');parent.go('store');return true;}}catch(e){}return false;};
  town3d.onPick=id=>{const b=id!=null&&matches.buildings.find(x=>x.id===id);if(b&&b.businessIds.includes(ZB)&&toApp())return;pick0(id);};
  window.__zbOpen=bid=>bid===ZB&&toApp();setTimeout(()=>{try{town3d.focusBuilding('686520677');setTimeout(()=>town3d.clearFocus(),1100);}catch(e){}},300);const open0=ui.openStore;ui.openStore=(bid,...r)=>{if(bid===ZB&&toApp())return;return open0(bid,...r);};}
 // 내 위치 캐릭터: 프로필(선호 감미료 계열) → 캐릭터. 선호가 없으면 닉네임 기준 랜덤.
 if(!FLAT&&town3d.setMe){let prof=null;try{prof=JSON.parse(localStorage.getItem('zeroTown.profile')||'null');}catch(e){}
  const C3={polyol:'flower',rare:'sun',natural:'star',synthetic:'hexagon'},C2={polyol:'erythritol',rare:'allulose',natural:'stevia',synthetic:'aspartame'};
  let cat=prof&&prof.char;if(!C3[cat]){const first=(prof&&prof.interest||[]).map(id=>SWEETENERS[id]).find(Boolean);cat=first?first.group:null;}
  if(!C3[cat]){const keys=Object.keys(C3);const seed=[...String((prof&&prof.nickname)||'zero')].reduce((a,c)=>a+c.charCodeAt(0),0);cat=keys[seed%keys.length];}
  const C3D={polyol:'flower',rare:'sun',natural:'star',synthetic:'hexagon'},COL={polyol:'#ff5a7a',rare:'#ff9a2e',natural:'#2fc1b5',synthetic:'#8f6cf0'};
  town3d.setMe({img3d:`../assets/c3s_${C3D[cat]}_3d.webp`,img2d:`../assets/c3s_${C3D[cat]}_2d.webp`,frames:7,color:COL[cat]});}
 window.zeroTown={town3d,ui,data,matches,state};window.__vOpen=id=>{try{ui.openStore(id);}catch(e){}}; // for debugging in the browser console
 // ← / → : switch between the app UI and a full-screen, map-only page.
 const hint=document.createElement('div');hint.className='mode-hint';document.querySelector('#phone').append(hint);
 let hintTimer;
 addEventListener('keydown',e=>{
  if(e.target.closest?.('input,textarea'))return;
  if(e.key==='p'||e.key==='P'){ // cycle pin designs for comparison
   const i=(PIN_STYLES.indexOf(town3d.pinStyle)+1)%PIN_STYLES.length;town3d.setPinStyle(PIN_STYLES[i]);
   hint.textContent=`핀 디자인 ${PIN_STYLE_NAMES[PIN_STYLES[i]]}`;hint.classList.add('show');clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.classList.remove('show'),1600);return;
  }
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();location.href='./model.html';return;} // virtual-town Blender model page
  if(e.key==='f'||e.key==='F'){ // toggle the low ground fog around no-info stores
   town3d.setFog(!town3d.fog);
   hint.textContent=town3d.fog?'안개 켜짐':'안개 꺼짐';hint.classList.add('show');clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.classList.remove('show'),1600);return;
  }
  if(e.key==='s'||e.key==='S'){ // save the current camera angle as the start view (used on every refresh)
   const v=town3d.saveStartView();console.log('Saved start view:',JSON.stringify(v));
   hint.textContent='지금 각도를 시작 화면으로 저장했어요';hint.classList.add('show');clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.classList.remove('show'),1600);return;
  }
  if(FLAT||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();ui.closeSheet();
  const on=document.body.classList.toggle('map-only');
  hint.textContent=on?'지도만 보기 · ← → 로 돌아가기':'앱 화면';hint.classList.add('show');
  clearTimeout(hintTimer);hintTimer=setTimeout(()=>hint.classList.remove('show'),1600);
  town3d.invalidate();
 });
 // Deep link: ?store=<id>|top (most complete demo store) & tab=home|menu|review|photo|info → opens that store sheet.
 const qs=new URLSearchParams(location.search),want=qs.get('store');
 if(want){const id=want==='top'?[...data.businesses].filter(b=>b.isMockData).sort((a,b)=>b.completeness-a.completeness||a.id.localeCompare(b.id))[0]?.id:want;
  if(byId.has(id)){ui.openStore(id);if(qs.get('tab'))setTimeout(()=>ui.openTab(qs.get('tab')),400);}}
 if(qs.get('mine')==='1')ui.setMine(true,true); // from the onboarding's "내 기준으로 지도 보기"
 if(Object.hasOwn(SWEETENERS,qs.get('sweetener')||''))ui.setSweetener(qs.get('sweetener')); // ?sweetener=<id> → "내 기준" filter (used by 내 마을 links)
 if(qs.get('view')==='2d'||(FLAT&&qs.get('view')!=='3d'))document.querySelector('.view-btn')?.click(); // ?view=2d → start in the top-down view
 loading.remove();
}catch(error){
 console.error(error);loading.classList.add('error');loading.textContent=`지도를 불러오지 못했어요: ${error.message}`;
}
