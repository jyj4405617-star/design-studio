/* Dal:Z screens — coordinates in design px (402 × 874) */
'use strict';
const START='ob0b';
const NEXT='M20 785h362v56H20z';
const TB_STD=[12,99,186,273];
const backTo=id=>{if(overlayEl)closeOverlay(true);while(stack.length>1&&cur().id!==id)stack.pop();if(cur().id!==id){stack.length=0;stack.push({id});mount(id,'fade');}else mount(id,'back');};
const btnLabel=(host,x,y,w,h,txt,dark=true,fn)=>{const b=el('div','btn',Object.assign(box(x,y,w,h),dark?{}:{background:'#f2f4f6',color:'#4e5968'}),txt);if(fn)b.addEventListener('click',e=>{e.stopPropagation();log('tap',txt);fn();});host.appendChild(b);return b;};
const cover=(host,x,y,w,h,bg='#fff',z=6)=>{const c=el('div','white',Object.assign(box(x,y,w,h),{background:bg,zIndex:z}));host.appendChild(c);return c;};
const text=(host,x,y,w,html,css={})=>{const t=el('div','ov',Object.assign({left:px(x),top:px(y),width:px(w)},css),html);host.appendChild(t);return t;};
const CHK='<svg viewBox="0 0 24 24" width="13" height="13"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function checkDot(host,cx,cy,on,r=11){const d=el('div','ov',Object.assign(box(cx-r-1,cy-r-1,2*r+2,2*r+2),{borderRadius:'50%',background:on?'#0d121c':'#fff',border:on?'none':'1.5px solid #cfd6df',display:'flex',alignItems:'center',justifyContent:'center'}),on?CHK:'');host.appendChild(d);return d;}
const refresh=()=>{const s=phone.querySelector('.scr:not(.leaving)');if(s&&s._ctx&&s._ctx.D.paint)s._ctx.D.paint(s._ctx);};
function layerBox(id){return id;}

/* ---------- animation presets ---------- */
const HOP=ty=>`TY:0=0C,0.35=${ty}O,0.7=0I,1.2=0C,1.55=${ty}O,1.9=0I,2.4=0C R:0=0C,0.35=-7O,0.7=0I,1.55=7O,1.9=0I,2.4=0C SX:0=1C,0.66=1C,0.76=1.1O,0.98=1C,1.86=1C,1.96=1.1O,2.18=1C SY:0=1C,0.66=1C,0.76=0.88O,0.98=1C,1.86=1C,1.96=0.88O,2.18=1C`;
const HOP26=`TY:0=0C,0.35=-26O,0.7=0I,1.2=0C,1.55=-26O,1.9=0I,2.4=0C SX:0=1C,0.66=1C,0.76=1.12O,0.98=1C,1.86=1C,1.96=1.12O,2.18=1C SY:0=1C,0.66=1C,0.76=0.86O,0.98=1C,1.86=1C,1.96=0.86O,2.18=1C`;
const HOPSH='SX:0=1C,0.35=0.55O,0.7=1I,0.76=1.15O,0.98=1C,1.2=1C,1.55=0.55O,1.9=1I,1.96=1.15O,2.18=1C';
const AURA_OK='TY:0=0C,0.1=0C,0.45=-14O,0.8=0I,1.2=0C,1.3=0C,1.65=-14O,2=0I,2.4=0C S:0=1C,0.4=1.12O,0.8=0.96I,1.6=1.12O,2=0.96I,2.4=1';
const CHECKP='S:0=1C,0.7=1C,0.82=1.22C,1=1C,1.9=1C,2.02=1.22C,2.2=1C,2.4=1C';
const OUT=' O:0=1,0.26=1,0.38=0,2.4=0',IN=' O:0=0,0.26=0,0.38=1,2.4=1';
const QSP=[[97,179,14,[.25,1.45],1],[292,164,16,[.85,2.05],1],[313,241,10,[1.35],-1],[80.5,256.5,11,[.55,1.75],1],[201.5,141.5,9,[1.85],-1],[308,314,8,[1.15],1],[113.5,311.5,9,[],-1]];
const sparks=(list,cols)=>list.map((s,i)=>({k:'star',b:[s[0],s[1],s[2],s[2]],c:cols[i%cols.length],p:s[3],d:s[4]}));
const okAnim=(col,a1,shc,basic,smile,ty,lb,ls)=>[
 {k:'aura',b:[col==='#8c6bf2'?101.2:105.3,col==='#8c6bf2'?148.7:152.3,col==='#8c6bf2'?198.6:191.4,col==='#8c6bf2'?198.6:191.4],c:[col,a1,'33'],bl:18,t:AURA_OK+(col==='#8c6bf2'?' O:0=0.7C,0.4=1O,0.8=0.7C,1.6=1O,2=0.7C,2.4=0.7C':'')},
 {k:'ell',b:[158,320,85,12],c:shc,bl:5,t:HOPSH},
 {k:'img',src:basic,b:lb,t:HOP(ty)+OUT},{k:'img',src:smile,b:lb,t:HOP(ty)+IN},
 ...sparks(QSP,ls),{k:'img',src:'L_check',b:[230,269,58,58],t:CHECKP,z:3}];
const WRONG_CH='TY:0=0C,0.9=9,1.5=6,2.3=10,3.2=0 R:0=0C,0.9=-5,1.6=-2,2.3=-6,3.2=0 SX:0=1C,0.9=1.03,1.4=0.99O,2.3=1.04,3.2=1 SY:0=1C,0.9=0.95,1.4=1.01O,1.7=0.96I,2.3=0.94,3.2=1';
const tear=(x,T)=>({k:'ell',b:[x,262,6,8],c:'#a8d1ff',z:4,t:`O:0=0C,${T}=0C,${(T+.08).toFixed(2)}=0.9C,${(T+.55).toFixed(2)}=0.7C,${(T+.75).toFixed(2)}=0I,3.2=0C TY:0=0C,${T}=0C,${(T+.75).toFixed(2)}=34I,3.2=34C SY:0=0.6C,${T}=0.6C,${(T+.3).toFixed(2)}=1.15O,3.2=1.15C`});
const noAnim=(c,cry,lb)=>[
 {k:'aura',b:[108.6,161.6,184.8,184.8],c:[c,'61','1f'],bl:20,t:'O:0=0.8C,1.2=0.4,2.3=0.55,3.2=0.8 TY:0=0C,1=8,2.4=9,3.2=0 S:0=1C,1.2=0.88,3.2=1'},
 {k:'ell',b:[154.8,316,92.4,12],c:c+'40',bl:5,t:'SX:0=1C,0.9=1.08,2.3=1.1,3.2=1'},
 {k:'img',src:cry,b:lb,t:WRONG_CH},tear(181,2.1),tear(215,1.3),tear(181,.4),
 {k:'img',src:'L_x',b:[230,269,58,58],t:'R:0=0C,0.12=-14O,0.26=12,0.4=-8,0.54=0O,3.2=0C',z:3}];

/* ---------- onboarding data ---------- */
const OB4={concern:[[20,286,62,'체지방'],[90,286,50,'혈당'],[149,286,93,'소화·장 건강'],[250,286,107,'스트레스&수면'],[20,329,50,'피부'],[78,329,77,'해당 없음']],
 disease:[[20,436,50,'당뇨'],[78,436,128,'과민성 대장 증후군'],[215,436,98,'페닐케톤뇨증'],[20,479,77,'해당 없음']],special:[[20,586,78,'임신·수유'],[106,586,77,'해당 없음']]};
const SWN=['에리스리톨','말티톨','자일리톨','소르비톨','이소말트','락티톨','만니톨','폴리글리시톨시럽','알룰로스','D-리보오스','D-자일로오스','스테비아','감초추출물','토마틴','글리실리진산이나트륨','수크랄로스','아스파탐','아세설팜칼륨','사카린나트륨','네오탐'];
const SWX=[[20,131,219],[20,119,219],[20,107],[20,119,235],[20,119,231],[20],[20,131,231],[20,143]];
const SWW=[[103,79,91],[91,91,79],[79,139],[91,107,119],[91,103,79],[163],[103,91,115],[115,79]];
function swRects(ys){const r=[];let k=0;ys.forEach((y,row)=>SWX[row].forEach((x,j)=>{r.push([x,y,SWW[row][j],SWN[k++]]);}));return r;}
const OB5R=swRects([373,416,459,561,663,706,808,851]),OB6R=swRects([300,343,386,488,590,633,735,778]);
const SHN=['락티톨','만니톨','말티톨','소르비톨','에리스리톨','이소말트','자일리톨','폴리글리시톨시럽','알룰로스','D-리보오스','D-자일로오스','스테비아','감초추출물','토마틴','글리실리진산이나트륨','네오탐','사카린나트륨','수크랄로스','아세설팜칼륨','아스파탐'];
const SHR=[[20,126,79],[107,126,79],[195,126,79],[282,126,91],[20,169,103],[131,169,91],[231,169,91],[20,212,139],[20,314,91],[119,314,107],[235,314,119],[20,416,91],[119,416,103],[231,416,79],[20,459,163],[20,561,79],[107,561,115],[231,561,103],[20,604,115],[143,604,91]].map((r,i)=>[...r,SHN[i]]);
function gChip(host,[x,y,w,name],set,excl){const c=el('div','chip g'+(set.has(name)?' on':''),Object.assign(box(x,y,w,35)),name);
  c.addEventListener('click',e=>{e.stopPropagation();if(set.has(name))set.delete(name);else{if(name==='해당 없음')set.clear();else set.delete('해당 없음');set.add(name);}log('chip',name+(set.has(name)?' on':' off'));refresh();});host.appendChild(c);}
function sChip(host,[x,y,w,name],set,onChange){const on=set.has(name);const r=(SPR_B[name]||[])[0];const c=el('div','chip s',Object.assign(box(x,y,r?r[2]:w,35),{border:'none',background:'transparent',borderRadius:'18px'}),sprB(name,on));
  c.addEventListener('click',e=>{e.stopPropagation();on?set.delete(name):set.add(name);log('chip',name+(on?' off':' on'));onChange?onChange():refresh();});host.appendChild(c);}
const DRUGS=[['메트포르민정','메트포르민','당뇨병용제'],['글루코파지정','메트포르민','당뇨병용제'],['자누비아정','시타글립틴','당뇨병용제'],['자누메트정','시타글립틴·메트포르민','당뇨병용제'],['포시가정','다파글리플로진','당뇨병용제'],['트루리시티펜','둘라글루타이드','당뇨병용제 (주사)'],['삭센다펜주','리라글루타이드','비만치료제 (주사)'],['위고비펜주','세마글루타이드','비만치료제 (주사)'],['큐시미아캡슐','펜터민·토피라메이트','비만치료제'],['타이레놀정','아세트아미노펜','해열진통제'],['애드빌정','이부프로펜','해열진통소염제'],['아스피린프로텍트정','아스피린','항혈소판제'],['리피토정','아토르바스타틴','고지혈증치료제'],['크레스토정','로수바스타틴','고지혈증치료제'],['노바스크정','암로디핀','고혈압치료제'],['아모잘탄정','암로디핀·로사르탄','고혈압치료제'],['넥시움정','에스오메프라졸','위산분비억제제'],['가스모틴정','모사프리드','위장운동촉진제'],['둘코락스에스장용정','비사코딜','변비약'],['씬지로이드정','레보티록신','갑상선호르몬제'],['지르텍정','세티리진','항히스타민제'],['오메가3','EPA·DHA','건강기능식품'],['유산균','프로바이오틱스','건강기능식품']];
const tagsRow=(host,x,y,list,extra='')=>text(host,x,y,350,`<div style="display:flex;gap:6px;flex-wrap:wrap">${list.map(swTag).join('')}${extra}</div>`);
const ADDTAG='<span class="tag" style="color:#b0b8c1;border:1px dashed #cfd6df;padding:0 9px">+ 성분 추가</span>';

/* ---------- screens ---------- */
Object.assign(SCREENS,{
/* onboarding */
splash:{img:'s20',name:'스플래시',noHome:true,enter(c){setTimeout(()=>{if(cur()&&cur().id==='splash')go('cover','fade',true);},1500);},hs:[[0,0,402,874,()=>go('cover','fade',true)]]},
cover:{img:'s21',name:'시작 커버',dur:2.4,hs:[[0,0,402,874,()=>go('ob0','fade',true),'','다음']],
 anim:[{k:'ell',b:[110,625.8,190,28.5],c:'#99adcc33',bl:5,t:'O:0=1C,1.2=0.65,2.4=1 SX:0=1C,1.2=0.86,2.4=1'},
  {k:'aura',b:[90.3,340.9,281.7,281.7],c:['#21ccd1','80','33'],bl:16,op:.8,t:'O:0=0.65C,1.2=1,2.4=0.65 TY:0=4C,1.35=-10,2.4=4 S:0=1C,1.2=1.12,2.4=1'},
  {k:'img',src:'L_31306',b:[102,353.2,258.4,257],t:'TY:0=0C,1.2=-14,2.4=0 R:0=0C,1.2=-10,2.4=0'},
  {k:'aura',b:[38.4,316.3,196.5,196.5],c:['#8c6bf2','80','33'],bl:16,op:.8,t:'TX:0=4C,1.35=-2,2.4=4 TY:0=-4C,1.35=8,2.4=-4 SY:0=1.15C,1.2=1,2.4=1.15'},
  {k:'img',src:'L_31332',b:[52,330,169.4,169.2],t:'TX:0=0C,1.2=-6,2.4=0 TY:0=-10C,1.2=4,2.4=-10 R:0=0C,1.2=12,2.4=0'},
  {k:'ell',b:[105.7,616.1,67.1,10.1],c:'#ff991f33',bl:5,t:HOPSH},
  {k:'aura',b:[80.6,510.5,117.4,117.4],c:['#ff991f','80','33'],bl:16,op:.8,t:'TY:0=0C,0.08=0C,0.43=-20O,0.78=0I,1.2=0C,1.28=0C,1.63=-20O,1.98=0I,2.4=0C SY:0=1C,0.2=1.3O,0.35=1,0.55=1.25I,0.75=0.95O,1.2=1C,1.4=1.3O,1.55=1,1.75=1.25I,1.95=0.95O,2.4=1C'},
  {k:'img',src:'L_31392',b:[91.4,521.2,95.9,95.9],t:'TY:0=0C,0.35=-26O,0.7=0I,1.2=0C,1.55=-26O,1.9=0I,2.4=0C SX:0=1C,0.66=1C,0.76=1.12O,0.98=1C,1.86=1C,1.96=1.12O,2.18=1C SY:0=1C,0.66=1C,0.76=0.86O,0.98=1C,1.86=1C,1.96=0.86O,2.18=1C'},
  ...sparks([[71,345,14,[.25,1.45],1],[332,366,12,[.85,2.05],1],[344,552,16,[1.35],-1],[55,555,10,[.55,1.75],1],[295,165,10,[1.85],-1],[91.5,155.5,9,[1.15],1],[246,616,8,[],-1]],['#9b7bff','#2cd3d4','#ffb23e','#ff5c8d','#ff5c8d','#ffcf3e','#7fa9ff'])],
 enter(){setTimeout(()=>{if(cur()&&cur().id==='cover')go('ob0','fade',true);},3200);}},
ob0:{img:'s22',name:'OB0 시작',
 anim:[...sparks([[46,256,12,[.25,1.45],1],[343,263,14,[.85,2.05],1],[367,395,10,[1.35],-1],[155.5,465.5,9,[.55,1.75],1],[258,246,8,[1.85],-1],[25,425,10,[1.15],1]],['#ffb23e','#9b7bff','#2cd3d4','#ff5c8d','#ffcf3e','#7fa9ff']),
  {k:'aura',b:[59.4,249.8,269.5,269.5],c:['#21ccd1','80','33'],bl:16,op:.8,t:'O:0=0.65C,1.2=1,2.4=0.65 TY:0=4C,1.35=-10,2.4=4 S:0=1C,1.2=1.12,2.4=1'},
  {k:'aura',b:[10.6,254.6,162.7,162.7],c:['#8c6bf2','80','33'],bl:16,op:.8,t:'TY:0=-4C,1.35=8,2.4=-4 SY:0=1.15C,1.2=1,2.4=1.15'},
  {k:'img',src:'L_31658',b:[20.9,264.9,142.2,142.2],t:'TY:0=-10C,1.2=4,2.4=-10 R:0=0C,1.2=12,2.4=0'},
  {k:'aura',b:[297.6,271.6,92.8,92.8],c:['#ff4d80','73','2e'],bl:14,t:'O:0=0.7C,1.2=1,2.4=0.7 TY:0=-2C,0.7=5,1.3=-2,1.9=5,2.4=-2'},
  {k:'img',src:'L_31729',b:[300.3,275.2,87.4,85.6],t:'TY:0=-4C,0.6=6,1.2=-4,1.8=6,2.4=-4 R:0=0C,1.2=-10,2.4=0'},
  {k:'img',src:'L_31752',b:[64.7,255,259,260.9],t:'TY:0=0C,1.2=-14,2.4=0 R:0=0C,1.2=-8,2.4=0'},
  {k:'ell',b:[290.4,525.5,63.2,9.5],c:'#ff991f38',bl:4,t:HOPSH},
  {k:'aura',b:[266.7,422.7,110.7,110.7],c:['#ff991f','80','33'],bl:16,op:.8,t:'TY:0=0C,0.08=0C,0.43=-18O,0.78=0I,1.2=0C,1.28=0C,1.63=-18O,1.98=0I,2.4=0C'},
  {k:'img',src:'L_31707',b:[276.5,432.5,91.1,91.1],t:'TY:0=0C,0.35=-24O,0.7=0I,1.2=0C,1.55=-24O,1.9=0I,2.4=0C SX:0=1C,0.66=1C,0.76=1.12O,0.98=1C,1.86=1C,1.96=1.12O,2.18=1C SY:0=1C,0.66=1C,0.76=0.86O,0.98=1C,1.86=1C,1.96=0.86O,2.18=1C'}],
 init(c){btnLabel(c.cnt,20,785,362,56,'시작하기',true,()=>go('ob1'));text(c.cnt,0,752,402,'<div style="text-align:center;font-size:13px;color:#8b95a1">약 1분이면 끝나요</div>');}},
ob1:{img:'s23',name:'OB1 닉네임',hs:[[14,58,36,36,'back','','뒤로']],
 init(c){cover(c.cnt,30,310,340,36,'#fff');const i=el('input','inp',Object.assign(box(37,301,330,54),{fontSize:'17px'}));i.placeholder='닉네임을 입력해 주세요';i.maxLength=10;i.value=S.nick;i.addEventListener('input',()=>{S.nick=i.value.trim();});i.addEventListener('change',()=>log('input','닉네임='+S.nick));c.cnt.appendChild(i);
  btnLabel(c.cnt,20,785,362,56,'다음',true,()=>{if(S.nick.length<2){toast('닉네임을 2자 이상 입력해 주세요');i.focus();return;}go('ob2');});}},
ob2:{img:'s24',name:'OB2 기본 정보',hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기']],
 init(c){this.paint=c=>{c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const g=[[20,'여성',117],[145,'남성',114],[268,'선택 안 함',114]];
   for(const [x,t,w] of g){const on=S.gender===t;const b=el('div','chip dyn',Object.assign(box(x,282,w,47),{borderRadius:'12px',fontSize:'16px',background:on?'#fff':'#f2f4f6',border:on?'1.5px solid #0d121c':'1.5px solid #f2f4f6',color:on?'#0d121c':'#b0b8c1',fontWeight:on?700:500}),t);b.addEventListener('click',e=>{e.stopPropagation();S.gender=t;log('select','성별='+t);this.paint(c);});c.cnt.appendChild(b);}
   const y=el('div','chip dyn',Object.assign(box(20,381,362,52),{borderRadius:'12px',background:'#f2f4f6',color:S.year?'#0d121c':'#b0b8c1',fontSize:'17px',fontWeight:700}),(S.year?S.year+'년':'출생년도를 선택해 주세요')+'<svg style="position:absolute;right:20px" width="16" height="16" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="#4e5968" stroke-width="2.4" stroke-linecap="round"/></svg>');y.addEventListener('click',e=>{e.stopPropagation();log('tap','출생년도');sheet('year');});c.cnt.appendChild(y);};
  this.paint(c);btnLabel(c.cnt,20,785,362,56,'다음',true,()=>go('ob3'));}},
year:{img:'s31',h:522,name:'출생년도 시트',
 init(c){const L=el('div','ov',Object.assign(box(0,100,402,312),{background:'#fff',overflowY:'auto',scrollSnapType:'y mandatory'}));let sel=S.year||'2004';
  const draw=()=>{L.innerHTML='<div style="height:132px"></div>'+Array.from({length:107},(_,i)=>2026-i).map(y=>`<div data-y="${y}" style="height:48px;display:flex;align-items:center;justify-content:center;font-size:${String(y)===String(sel)?21:18}px;font-weight:${String(y)===String(sel)?700:400};color:${String(y)===String(sel)?'#0d121c':'#6b7684'};scroll-snap-align:center;cursor:pointer;${String(y)===String(sel)?'background:#f2f4f6;border-radius:12px;margin:0 20px':''}">${y}년</div>`).join('')+'<div style="height:132px"></div>';};
  draw();L.addEventListener('click',e=>{const d=e.target.closest('[data-y]');if(!d)return;e.stopPropagation();sel=d.dataset.y;const st=L.scrollTop;draw();L.scrollTop=st;});c.cnt.appendChild(L);
  requestAnimationFrame(()=>{L.scrollTop=(2026-sel)*48;});
  btnLabel(c.cnt,20,421,362,56,'선택 완료',true,()=>{S.year=sel;log('select','출생년도='+sel);closeOverlay();setTimeout(refresh,10);});}},
ob3:{img:'s25',name:'OB3 이용 목적',hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기']],
 init(c){const items=['몸에 안 맞는 감미료','당·체중 관리','제로 식품 궁금','키토·저탄수','제로 디저트'];
  const TX=[['몸에 안 맞는 감미료가 있어요','복통·더부룩함 같은 반응을 피하고 싶어요'],['당·체중을 관리하고 있어요','혈당과 칼로리를 낮추고 싶어요'],['제로 식품이 궁금해요','어떤 대체당 성분이 들어갔는지 알고 먹고 싶어요'],['키토·저탄수 식단을 해요','탄수화물이 적은 단맛을 찾고 있어요'],['맛있는 제로 디저트를 찾아요','근처 카페·베이커리를 탐험하고 싶어요']];
  cover(c.cnt,14,284,374,420,'#fff');
  this.paint=c=>{c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());
   items.forEach((t,i)=>{const y=290+i*83;const on=S.purpose.has(t);const f=el('div','ov dyn',Object.assign(box(20,y,362,74),{border:'1px solid '+(on?'#0d121c':'#e3e7ec'),boxShadow:on?'inset 0 0 0 .8px #0d121c':'none',borderRadius:'16px',cursor:'pointer',background:'#fff',boxSizing:'border-box',padding:'13px 0 0 16px',transition:'none'}),
    `<div style="font-size:17px;font-weight:600;color:#0d121c;letter-spacing:-.3px;line-height:24px">${TX[i][0]}</div><div style="font-size:14px;color:#6b7684;letter-spacing:-.2px;line-height:21px;margin-top:2px">${TX[i][1]}</div>`);
    f.addEventListener('click',e=>{e.stopPropagation();on?S.purpose.delete(t):S.purpose.add(t);log('select','이용목적 '+t);this.paint(c);});c.cnt.appendChild(f);const d=checkDot(c.cnt,355,y+37,on,12);d.classList.add('dyn');d.style.pointerEvents='none';});};
  this.paint(c);btnLabel(c.cnt,20,785,362,56,'다음',true,()=>go('ob4'));}},
ob4:{img:'s26',h:974,name:'OB4 건강 정보',top:['s26t',62],bot:['s26m',155],hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob5'),'b','다음']],
 paint(c){c.cnt.querySelectorAll('.chip,.dyn').forEach(e=>e.remove());OB4.concern.forEach(r=>gChip(c.cnt,r,S.concern));OB4.disease.forEach(r=>gChip(c.cnt,r,S.disease));OB4.special.forEach(r=>gChip(c.cnt,r,S.special));
  let x=20;for(const d of S.drugs){const w=d.length*15+30;const ch=el('div','chip g on dyn',box(x,753,w,35),d+' ✕');ch.addEventListener('click',e=>{e.stopPropagation();S.drugs=S.drugs.filter(z=>z!==d);this.paint(c);});c.cnt.appendChild(ch);x+=w+8;}
  if(!S.drugs.length)gChip(c.cnt,[20,753,77,'해당 없음'],S.special.has('__')?new Set():(S.drugNone=S.drugNone||new Set()));},
 init(c){this.paint(c);const f=el('div','hs',Object.assign(box(14,690,374,56),{zIndex:9}));f.addEventListener('click',e=>{e.stopPropagation();log('tap','약 검색');go('drug');});c.cnt.appendChild(f);}},
drug:{img:'s32',name:'OB4 약물 검색',noHome:true,
 init(c){cover(c.cnt,16,66,22,30,'#fff');text(c.cnt,20.5,72.75,14,'<svg width="14" height="22" viewBox="0 0 14 22" style="display:block"><path d="M11.5 2L2.5 11l9 9" fill="none" stroke="#0d121c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');const i=el('input','inp',Object.assign(box(64,68.25,214,34),{fontSize:'17px',background:'#f8fafc',paddingLeft:'6px'}));i.placeholder='약 이름 검색';i.setAttribute('enterkeyhint','search');c.cnt.appendChild(i);setTimeout(()=>i.focus(),350);
  const CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';const cho=t=>[...t].map(ch=>{const k=ch.charCodeAt(0)-0xAC00;return k>=0&&k<11172?CH[Math.floor(k/588)]:ch;}).join('');
  const isCho=q=>/^[ㄱ-ㅎ]+$/.test(q);
  const res=el('div','ov',Object.assign(box(0,160,402,418),{background:'#fff',display:'none',overflowY:'auto',zIndex:9}));c.cnt.appendChild(res);
  const selBox=el('div','ov',Object.assign(box(0,160,402,140),{background:'#fff',display:'none',zIndex:8}));c.cnt.appendChild(selBox);
  const esc=t=>t.replace(/[<>&"]/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[m]));
  const hi=(n,q)=>{if(!q)return esc(n);let i0=-1,L=q.length;if(isCho(q))i0=cho(n).indexOf(q);else i0=n.toLowerCase().indexOf(q.toLowerCase());if(i0<0)return esc(n);return esc(n.slice(0,i0))+'<b style="color:#ff427b">'+esc(n.slice(i0,i0+L))+'</b>'+esc(n.slice(i0+L));};
  const drawSel=()=>{if(!S.drugs.length||i.value.trim()){selBox.style.display='none';return;}selBox.style.display='block';
    selBox.innerHTML=`<div style="padding:18px 20px 0"><div style="font-size:16px;font-weight:700;color:#191f28">선택한 약 <span style="color:#ff427b">${S.drugs.length}</span></div><div style="font-size:13px;color:#8b95a1;margin-top:4px">완료를 누르면 건강 정보에 저장돼요</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">${S.drugs.map(d=>`<span data-x="${esc(d)}" style="display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 12px 0 14px;border-radius:17px;background:#0d121c;color:#fff;font-size:14px;font-weight:600;cursor:pointer">${esc(d)}<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1l-8 8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg></span>`).join('')}</div></div>`;};
  const toggle=n=>{const on=S.drugs.includes(n);S.drugs=on?S.drugs.filter(z=>z!==n):[...S.drugs,n];log('select',(on?'약 해제=':'약 선택=')+n);toast(on?n+' 뺐어요':n+' 추가했어요');};
  const draw=()=>{const q=i.value.trim();drawSel();if(!q){res.style.display='none';return;}
    const m=DRUGS.filter(d=>isCho(q)?cho(d[0]).includes(q):(d[0]+' '+d[1]).toLowerCase().includes(q.toLowerCase())).slice(0,12);res.style.display='block';
    const row=(n,sub,custom)=>{const on=S.drugs.includes(n);return `<div data-d="${esc(n)}" style="display:flex;align-items:center;gap:12px;padding:12px 20px;border-bottom:1px solid #f2f4f6;cursor:pointer"><img src="assets/ic_pill.webp" style="width:40px;height:40px;flex:none;opacity:${custom?.55:1}" alt=""><div style="flex:1;min-width:0"><div style="font-size:16px;color:#191f28;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${custom?'‘'+esc(n)+'’ 직접 추가':hi(n,q)}</div><div style="font-size:13px;color:#8b95a1;margin-top:2px">${sub}</div></div>${on?'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#0d121c"/><path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<span style="font-size:13px;font-weight:600;color:#4e5968;background:#f2f4f6;border-radius:14px;padding:5px 11px">추가</span>'}</div>`;};
    let h=`<div style="padding:12px 20px 6px;font-size:13px;color:#8b95a1">검색 결과 ${m.length}개 <span style="float:right">식약처 의약품 허가정보 기준 (예시)</span></div>`+m.map(d=>row(d[0],esc(d[1])+' · '+esc(d[2]))).join('');
    if(!isCho(q)&&!m.some(d=>d[0]===q))h+=row(q,'목록에 없으면 이름 그대로 저장돼요',true);
    if(!m.length&&isCho(q))h+=`<div style="padding:40px 20px;text-align:center;color:#8b95a1;font-size:14px">일치하는 약이 없어요</div>`;
    res.innerHTML=h;};
  i.addEventListener('input',draw);i.addEventListener('keydown',e=>{if(e.key==='Enter'){const f=res.querySelector('[data-d]');if(f){toggle(f.dataset.d);i.value='';draw();}}});
  res.addEventListener('click',e=>{const d=e.target.closest('[data-d]');if(d){e.stopPropagation();toggle(d.dataset.d);i.value='';draw();i.focus();}});
  selBox.addEventListener('click',e=>{const d=e.target.closest('[data-x]');if(d){e.stopPropagation();toggle(d.dataset.x);draw();}});
  [[71,124,43,'메트'],[120,124,54,'삭센다'],[180,124,43,'위고'],[229,124,43,'타이']].forEach(([x,y,w,n])=>hsEl(c.cnt,x,y,w,28,()=>{i.value=n;draw();i.focus();},'최근 '+n));
  hsEl(c.cnt,14,64,38,40,'back','뒤로');cover(c.cnt,348,72,44,22,'#fff');text(c.cnt,330,71,74,'<div style="text-align:center;font-size:17px;font-weight:600;color:#0d121c">완료</div>');hsEl(c.cnt,330,64,66,40,()=>{log('select','복용 약='+(S.drugs.join('/')||'없음'));back();},'완료');draw();}},
ob5:{img:'s27',h:1068,name:'OB5 회피 성분',top:['s26t',62],bot:['s27m',155],hs:[[14,58,36,36,'back','','뒤로'],[88,736,228,32,()=>{S._dictNew=true;go('dict');},'b','나중에 사전에서 볼게요'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob6'),'b','다음']],
 enter(){if(S.disease.has('과민성 대장 증후군')&&!S._autoEry){S.avoid.add('에리스리톨');S._autoEry=1;refresh();}},
 paint(c){c.cnt.querySelectorAll('.chip,.dyn').forEach(e=>e.remove());if(!S.disease.has('과민성 대장 증후군')){cover(c.cnt,18,255,366,72).classList.add('dyn');}OB5R.forEach(r=>sChip(c.cnt,r,S.avoid,()=>{S.prefer.delete(r[3]);refresh();}));},
 init(c){S._dictNew=false;this.paint(c);}},
ob6:{img:'s28',h:995,name:'OB6 관심 성분',top:['s26t',62],bot:['s28m',155],hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob7'),'b','다음']],
 paint(c){c.cnt.querySelectorAll('.chip').forEach(e=>e.remove());OB6R.forEach(r=>sChip(c.cnt,r,S.prefer,()=>{if(S.avoid.has(r[3])&&S.prefer.has(r[3])){S.prefer.delete(r[3]);toast('회피 성분으로 고른 감미료예요');}refresh();}));},
 init(c){this.paint(c);}},
ob7:{img:'s29',name:'OB7 설정 완료',dur:2.4,
 anim:[...sparks([[85.5,359.5,9,[.95],-1],[364.5,312.5,11,[1.15],1],[202,326,8,[.65,1.85],-1],[311,251,18,[.55,1.75],1],[227.5,233.5,13,[1.35],-1],[127,283,10,[.75,1.95],1],[28,238,16,[.25,1.45],1]],['#ff8fb1','#7fa9ff','#ffcf3e','#ff5c8d','#2cd3d4','#9b7bff','#ffb23e']),
  {k:'ell',b:[58,406.5,40,7],c:'#ff991f38',bl:4,t:'O:0=1C,0.45=0.4O,0.9=1I,1.2=1C,1.65=0.4O,2.1=1I SX:0=1C,0.45=0.55O,0.9=1I,0.95=1.15O,1.15=1C,1.2=1C,1.65=0.55O,2.1=1I,2.15=1.15O,2.35=1C'},
  {k:'ell',b:[145,406,50,8],c:'#8c6bf238',bl:4,t:'O:0=1C,0.6=0.7,1.2=1,1.8=0.7,2.4=1 SX:0=1C,0.6=0.85,1.2=1,1.8=0.85,2.4=1'},
  {k:'ell',b:[228,404,84,12],c:'#21ccd138',bl:4,t:'TX:0=0C,0.6=-8,1.2=0,1.8=8,2.4=0 SX:0=1C,0.3=0.85O,0.6=1I,1.5=1C,1.8=0.85O,2.1=1I'},
  {k:'ell',b:[317,406,50,8],c:'#ff4d8038',bl:4,t:'TX:0=0C,1=-26,1.2=-26C,2.2=0,2.4=0C SX:0=1C,0.5=1.15O,1=1I,1.7=1.15O,2.2=1I'},
  {k:'ell',b:[304.5,396.5,7,7],c:'#cdd5df',t:'O:0=0C,0.3=1O,0.9=0I,1.5=1O,2.1=0I'},{k:'ell',b:[296.5,389.5,5,5],c:'#cdd5df',t:'O:0=0C,0.38=1O,0.98=0I,1.58=1O,2.18=0I'},{k:'ell',b:[290,400,4,4],c:'#cdd5df',t:'O:0=0C,0.46=1O,1.06=0I,1.66=1O,2.26=0I'},
  {k:'aura',b:[25.5,231.5,105,105],c:['#ff991f','8c','38'],bl:14,op:.8,t:'O:0=0.5C,0.3=0.95O,0.9=0.55C,1.5=0.95O,2.1=0.55C,2.4=0.5C TY:0=0C,0.08=0C,0.53=-22O,0.98=0I,1.2=0C,1.28=0C,1.73=-22O,2.18=0I,2.4=0C SY:0=1C,0.25=1.35O,0.45=1,0.7=1.3I,0.95=0.95O,1.2=1C,1.45=1.35O,1.65=1,1.9=1.3I,2.15=0.95O,2.4=1C'},
  {k:'img',src:'L_32456',b:[21.1,227.1,113.8,113.8],t:'TY:0=0C,0.45=-30O,0.9=0I,1.2=0C,1.65=-30O,2.1=0I,2.4=0C SX:0=1C,0.85=1C,0.95=1.1O,1.15=1C,2.05=1C,2.15=1.1O,2.35=1C SY:0=1C,0.85=1C,0.95=0.88O,1.15=1C,2.05=1C,2.15=0.88O,2.35=1C'},
  {k:'aura',b:[125,311,90,90],c:['#8c6bf2','8c','38'],bl:14,op:.8,t:'O:0=0.6C,0.6=1,1.2=0.6,1.8=1,2.4=0.6 TX:0=4C,0.6=0,1.2=-4,1.8=0,2.4=4 TY:0=0C,0.6=4,1.2=0,1.8=-4,2.4=0 S:0=1C,0.6=1.18,1.2=1,1.8=1.18,2.4=1'},
  {k:'img',src:'L_32486',b:[115.3,301.3,109.4,109.4],t:'R:0=0C,2.4=-360L'},
  {k:'aura',b:[205,279,130,130],c:['#21ccd1','8c','38'],bl:14,op:.8,t:'O:0=0.55C,0.3=0.95C,0.75=0.55C,1.5=0.95C,1.95=0.55C,2.4=0.55C TX:0=4C,0.75=-2,1.35=4,1.95=10,2.4=4 SX:0=1C,0.3=1.25O,0.6=1I,1.2=1C,1.5=1.25O,1.8=1I'},
  {k:'img',src:'L_32528',b:[206.8,280.8,126.3,126.3],t:'TX:0=0C,0.6=-8,1.2=0,1.8=8,2.4=0 TY:0=0C,0.3=-6O,0.6=0I,1.5=0C,1.8=-6O,2.1=0I R:0=0C,0.6=7,1.2=0,1.8=-7,2.4=0'},
  {k:'aura',b:[302,334,80,80],c:['#ff4d80','8c','38'],bl:14,op:.8,t:'O:0=0.5C,0.5=1O,1.1=0.5C,1.7=1O,2.3=0.5C TX:0=0C,0.15=0C,1.15=-20,1.35=-26C,2.35=0 SX:0=1C,0.5=1.45O,1=1I,1.7=1.45O,2.2=1I'},
  {k:'img',src:'L_32561',b:[291.1,323.1,101.8,101.8],t:'TX:0=0C,1=-26,1.2=-26C,2.2=0,2.4=0C R:0=0C,1=120,1.2=120C,2.2=0,2.4=0C'}],
 init(c){text(c.cnt,14,58,36,'<svg width="36" height="36" viewBox="0 0 36 36"><path d="M21 10l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');hsEl(c.cnt,10,54,44,44,'back','뒤로');c.cnt.querySelectorAll('.lay').forEach(l=>l.style.zIndex=9);cover(c.cnt,30,140,342,84);text(c.cnt,0,148,402,`<div style="text-align:center;font-size:25px;font-weight:700;line-height:1.42;letter-spacing:-.4px">${(S.nick||'김제로').replace(/[<>&]/g,'')}님의 기준이<br>설정됐어요!</div>`);
  cover(c.cnt,0,428,402,306);
  const none='<span style="color:#b0b8c1;font-size:14px;line-height:25px">아직 고르지 않았어요</span>';
  const sec=(t,set)=>`<div style="padding:14px 0 17px;border-top:1px solid #eef1f5"><div style="font-size:15px;font-weight:500;color:#191f28;line-height:20px;margin-bottom:10px">${t}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${set.size?[...set].map(swTag).join(''):none}</div></div>`;
  const hl=[...S.disease,...S.concern,...S.special].filter(x=>x!=='해당 없음');
  const hv=hl.length?hl[0]+(hl.length>1?' 외 '+(hl.length-1):''):'해당 없음';
  const blk=text(c.cnt,20,430,362,sec('선호 감미료',S.prefer)+sec('비선호 감미료',S.avoid)+`<div data-l="건강 정보" style="display:flex;align-items:center;justify-content:space-between;height:54px;border-top:1px solid #eef1f5;border-bottom:1px solid #eef1f5;cursor:pointer"><span style="font-size:16px;font-weight:600;color:#191f28">건강 정보</span><span style="display:flex;align-items:center;gap:6px;font-size:14px;color:#8b95a1">${hv}<svg width="7" height="12" viewBox="0 0 7 12"><path d="M1 1l5 5-5 5" fill="none" stroke="#b0b8c1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`,{maxHeight:'300px',overflowY:'auto',zIndex:8});
  blk.querySelector('[data-l]').addEventListener('click',e=>{e.stopPropagation();log('tap','건강 정보');go('ob4');});
  btnLabel(c.cnt,20,785,362,56,'내 기준으로 지도 보기',true,()=>tab('map3d'));}},

/* map */
map3d:{img:'s0',name:'지도 3D',tabs:['c',[0,32,118,206],795,54],
 hs:[[12,57,378,50,'go:prod_search','','검색'],[349,172,41,41,'replace:map2d','','2D 전환'],[135,135,70,70,'go:store','','제로초이스'],[310,198,70,70,'go:store','','제로카페'],[192,368,70,70,'go:store','','식당 제로로'],[302,464,70,70,'go:store','','CU'],[340,612,70,70,'go:store','','제로베이커리'],[40,674,70,70,'go:store','','제로카페2'],[12,119,87,35,'toast:대체당 종류로 거를 수 있어요'],[110,119,72,35,'toast:내 기준에 맞는 매장만 보여요']]},
map2d:{img:'s1',name:'지도 2D',tabs:['c',[0,32,118,206],795,54],
 hs:[[12,57,378,50,'go:prod_search','','검색'],[349,172,41,41,'replace:map3d','','3D 전환'],[12,119,87,35,'toast:대체당 종류로 거를 수 있어요'],[110,119,72,35,'toast:내 기준에 맞는 매장만 보여요'],[167,712,97,80,'go:store','','제로베이커리 연남점'],[196,151,60,60,'toast:죠죠연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','죠죠연남점'],[182,222,60,60,'toast:제로카페 연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','제로카페 연남점'],[249,215,60,60,'toast:크리멜트 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','크리멜트'],[44,249,60,60,'toast:요미우돈교자 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','요미우돈교자'],[120,320,60,60,'toast:사이드테이블 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','사이드테이블'],[89,480,60,60,'toast:식당 제로로 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','식당 제로로'],[168,584,60,60,'toast:CU 연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','CU 연남점'],[211,643,60,60,'toast:연남동그라미 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','연남동그라미']]},
store:{img:'s7',name:'매장 반 시트',noHome:true,
 hs:[[340,505,44,44,()=>tab('map3d'),'','닫기'],[300,512,40,40,'toast:즐겨찾기에 담았어요','','즐겨찾기'],[20,693,83,42,'toast:길찾기는 지도 앱으로 연결돼요','','길찾기'],[111,693,99,42,'go:rp_menu','','제보하기'],[0,490,402,40,'go:info_home','','시트 올리기'],[20,540,280,110,'go:info_home','','매장 정보'],[0,760,402,114,'go:info_home','','사진']]},

/* store info */
...Object.fromEntries([['info_home','s2',1330,'홈'],['info_menu','s3',1545,'메뉴'],['info_review','s4',1023,'리뷰'],['info_photo','s5',969,'사진'],['info_info','s6',957,'정보']].map(([id,img,h,nm])=>[id,{img,h,name:'매장 정보 · '+nm,top:['s26t',62],topShow:'scroll',
 hs:[[12,57,378,50,'go:prod_search','','검색'],[340,130,48,48,()=>tab('map3d'),'','닫기'],[300,136,40,40,'toast:즐겨찾기에 담았어요'],[20,316,83,41,'toast:길찾기는 지도 앱으로 연결돼요','','길찾기'],[111,316,99,41,'go:rp_menu','','제보하기'],
  [20,580,72,44,'replace:info_home','','탭 홈'],[95,580,75,44,'replace:info_menu','','탭 메뉴'],[172,580,75,44,'replace:info_review','','탭 리뷰'],[249,580,75,44,'replace:info_photo','','탭 사진'],[326,580,72,44,'replace:info_info','','탭 정보'],
  ...(id==='info_home'?[[25,1196,353,48,'go:record_new','','오늘 먹은 메뉴 기록하기'],[20,700,362,90,'replace:info_menu'],[20,790,362,90,'replace:info_menu'],[20,950,362,60,'go:prod_detail','','칠성사이다 제로']]:[])],...(id==='info_photo'?{init:photoFilter}:{})}])),

/* 제보 */
...Object.fromEntries([['rp_menu','s9',['소금빵','말차쿠키','초코단백질바','제로콜라']],['rp_menu_pkg','s11',['초코단백질바','제로콜라','제로아이스티']],['rp_menu_mfg','s12',['소금빵','말차쿠키']]].map(([id,img,items])=>[id,{img,name:'제보 · 메뉴 선택',
 hs:[[14,58,36,36,'back','','뒤로'],[20,322,56,35,'replace:rp_menu','','전체'],[82,322,83,35,'replace:rp_menu_mfg','','매장 제조'],[171,322,68,35,'replace:rp_menu_pkg','','완제품'],[95,750,212,24,'toast:직접 입력은 다음 버전에서 열려요']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());items.forEach((t,i)=>{const y=383+i*94;const h=el('div','hs dyn',box(20,y,362,64));h.addEventListener('click',e=>{e.stopPropagation();S.menuSel.has(t)?S.menuSel.delete(t):S.menuSel.add(t);log('select','메뉴 '+t);this.paint(c);});c.cnt.appendChild(h);const d=checkDot(c.cnt,371,y+20,S.menuSel.has(t));d.classList.add('dyn');d.style.pointerEvents='none';});
  const b=btnLabel(c.cnt,20,785,362,56,`선택한 메뉴 ${S.menuSel.size}개`,true,()=>{if(!S.menuSel.size){toast('제보할 메뉴를 골라 주세요');return;}go('rp_a');});b.classList.add('dyn');},
 init(c){this.paint(c);}}])),
...Object.fromEntries([['rp_a','s13','a','pa','1/2 · 다음 메뉴'],['rp_b','s15','b','pb','2/2 · 입력 완료']].map(([id,img,k,pk,lbl])=>[id,{img,bg:'#f8fafc',name:'제보 · 감미료 입력 '+k,
 hs:[[14,58,36,36,'back','','뒤로'],[118,970,62,62,'toast:사진을 첨부했어요 (데모)'],[220,712,152,36,'toast:날짜를 바꿀 수 있어요 (데모)']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const list=S.rep[k];const cv=cover(c.cnt,30,362,340,34);cv.classList.add('dyn');
  const r=tagsRow(c.cnt,35,368,list,'<span class="tag" data-add style="color:#b0b8c1;border:1px dashed #cfd6df;padding:0 9px;cursor:pointer">+ 성분 추가</span>');r.classList.add('dyn');r.addEventListener('click',e=>{e.stopPropagation();log('tap','성분 추가');sheet('sw_'+k);});
  {/* 태그가 줄바꿈되면 아래 내용(구분선·확인경로…)을 그만큼 내림 */let rows=1,x=0;[...list.map(n=>SPR_T[n]?SPR_T[n][0][2]:70),82].forEach(w=>{if(x&&x+w>350){rows++;x=0;}x+=w+6;});const dl=(rows-1)*31;
   c.cnt.querySelectorAll('.rpshift').forEach(e=>e.remove());c.cnt.style.height=(874+dl)+'px';c._dl=dl;
   if(dl){const g=el('div','rpshift',Object.assign(box(20,400,362,dl),{position:'absolute',background:'#fff'}));const sh=el('div','rpshift',Object.assign(box(0,400+dl,402,474),{position:'absolute',background:`url(assets/${img}.webp) 0 -400px/402px auto no-repeat`}));const base=c.cnt.querySelector('img.base');base.after(g);g.after(sh);}}
  ['메뉴판·원재료표·매장 내 부착물','제품 포장지·성분표','매장 직원에게 확인','제조사 공식 문의','기타'].forEach((p,i)=>{const cy=468+i*27.4;const on=S.rep[pk].has(p);const d=checkDot(c.cnt,45,cy,on,11);d.classList.add('dyn');const h=el('div','hs dyn',box(30,cy-13,300,26));h.addEventListener('click',e=>{e.stopPropagation();on?S.rep[pk].delete(p):S.rep[pk].add(p);log('select','확인경로 '+p);this.paint(c);});c.cnt.appendChild(h);});
  const b=btnLabel(c.cnt,20,785,362,56,k==='a'&&S.menuSel.size<2?'1/1 · 입력 완료':lbl,true,()=>{if(!S.rep[k].length){toast('확인한 감미료를 추가해 주세요');return;}if(!S.rep[pk].size){toast('확인 경로를 골라 주세요');return;}go(k==='a'&&S.menuSel.size>=2?'rp_b':'rp_confirm');});b.classList.add('dyn');
  const dl=c._dl||0;[...c.cnt.children].forEach(e=>{if(e.classList.contains('base')||e.classList.contains('rpshift'))return;const t=parseFloat(e.style.top);if(isNaN(t))return;if(e.dataset.oy==null)e.dataset.oy=t;const oy=+e.dataset.oy;if(oy>=400)e.style.top=(oy+dl)+'px';});},
 init(c){this.paint(c);}}])),
sw_a:{img:'s17',h:789,name:'감미료 선택 시트',init(c){swSheet(c,'a');}},
sw_b:{img:'s17',h:789,name:'감미료 선택 시트',init(c){swSheet(c,'b');}},
rp_confirm:{img:'s8',bg:'#f8fafc',name:'제보 · 최종 확인',hs:[[14,58,36,36,'back','','뒤로']],
 init(c){cover(c.cnt,108,302,264,26);tagsRow(c.cnt,110,303,S.rep.a);cover(c.cnt,108,335,264,40);text(c.cnt,112,337,260,`<div style="font-size:15px;line-height:1.45;color:#191f28">${[...S.rep.pa].join('<br>')}</div>`);
  if(S.menuSel.size>=2){cover(c.cnt,108,574,264,26);tagsRow(c.cnt,110,576,S.rep.b);cover(c.cnt,108,606,264,22);text(c.cnt,112,607,260,`<div style="font-size:15px;color:#191f28">${[...S.rep.pb].join(', ')}</div>`);}else cover(c.cnt,20,482,362,240,'#f8fafc');
  cover(c.cnt,100,750,202,24);text(c.cnt,0,752,402,`<div style="text-align:center;font-size:14px;color:#b0b8c1">제보한 메뉴 ${S.menuSel.size>=2?2:1}개</div>`);
  btnLabel(c.cnt,20,785,362,56,'제보 완료 및 검수 요청',true,()=>go('rp_done'));}},
rp_done:{img:'s19',name:'제보 완료 · 보상',dur:2.4,hs:[[14,58,36,36,()=>tab('map3d'),'','뒤로'],[160,748,82,26,()=>tab('my_record'),'','나의 제보']],
 anim:[{k:'aura',b:[157.1,235.7,210.7,210.7],c:['#ff4d80','73','2e'],bl:18,t:'O:0=0.7C,1.2=1,2.4=0.7 TY:0=3C,1.35=-9,2.4=3'},
  {k:'aura',b:[123.2,379.6,245.2,245.2],c:['#21ccd1','73','2e'],bl:18,t:'O:0=0.6C,1.1=1O,2.4=0.6 TY:0=0C,0.88=0C,1.18=-7O,1.53=0I,2.4=0C S:0=0.95C,0.9=1.12,2.4=0.95'},
  {k:'aura',b:[5,279.4,223.2,223.2],c:['#ff991f','73','2e'],bl:18,t:'TY:0=0C,0.08=0C,0.43=-20O,0.78=0I,1.2=0C,1.28=0C,1.63=-20O,1.98=0I,2.4=0C'},
  {k:'ell',b:[58.7,479.7,115.7,18.2],c:'#ff991f38',bl:5,t:HOPSH},
  {k:'img',src:'L_35879',b:[174,254,177.7,174.1],t:'O:0=1C,0.95=1C,1=0O,1.25=0C,1.3=1O,2=1C,2.05=0O,2.15=0C,2.2=1O TY:0=0C,1.2=-12,2.4=0 R:0=0C,0.6=8,1.8=-8,2.4=0'},
  {k:'img',src:'L_35899',b:[174,254,177.7,174.1],t:'O:0=0C,0.95=0C,1=1O,1.25=1C,1.3=0O,2=0C,2.05=1O,2.15=1C,2.2=0O TY:0=0C,1.2=-12,2.4=0 R:0=0C,0.6=8,1.8=-8,2.4=0'},
  {k:'img',src:'L_35938',b:[138.1,394,217.7,221.2],t:'O:0=1C,0.85=1C,0.9=0O,1.9=0C,1.95=1O TY:0=0C,0.8=0C,1.1=-10O,1.45=0I,2.4=0C R:0=0C,1.1=-5O,1.8=3,2.4=0 S:0=1C,0.8=1.06,1.1=0.97O,1.35=1.03C,2.4=1'},
  {k:'img',src:'L_35962',b:[138.1,394,217.7,221.2],t:'O:0=0C,0.85=0C,0.9=1O,1.9=1C,1.95=0O TY:0=0C,0.8=0C,1.1=-10O,1.45=0I,2.4=0C R:0=0C,1.1=-5O,1.8=3,2.4=0 S:0=1C,0.8=1.06,1.1=0.97O,1.35=1.03C,2.4=1'},
  {k:'img',src:'L_36027',b:[28,302.3,177.3,177.3],t:'O:0=1C,0.12=1C,0.17=0O,0.6=0C,0.65=1O,1.32=1C,1.37=0O,1.8=0C,1.85=1O R:0=0C,0.35=-6O,0.7=0I,1.55=6O,1.9=0I,2.4=0C '+HOP26},
  {k:'img',src:'L_36069',b:[28,302.3,177.3,177.3],t:'O:0=0C,0.12=0C,0.17=1O,0.6=1C,0.65=0O,1.32=0C,1.37=1O,1.8=1C,1.85=0O R:0=0C,0.35=-6O,0.7=0I,1.55=6O,1.9=0I,2.4=0C '+HOP26},
  ...sparks([[42.6,294,12,[.25,1.45],1],[359.6,255,14,[.85,2.05],1],[371.6,425,10,[1.35],-1],[178.1,295.5,9,[.55,1.75],1],[59.6,535,10,[1.85],-1],[340.6,556,8,[1.15],1],[151.1,516.5,7,[],-1]],['#ffb23e','#ff5c8d','#2cd3d4','#9b7bff','#ffcf3e','#7fa9ff','#ff8a3d'])],
 init(c){cover(c.cnt,60,628,282,44);text(c.cnt,0,632,402,`<div style="text-align:center;font-size:15px;line-height:1.5;color:#6b7684">${S.menuSel.size>=2?2:1}개의 메뉴 정보가 접수됐어요.<br>검수 후 지도에 반영되면 포인트가 지급돼요!</div>`);btnLabel(c.cnt,20,785,362,56,'지도로 돌아가기',true,()=>tab('map3d'));},
 enter(){if(!S._firstReport){S._firstReport=1;S.points+=100;setTimeout(()=>{if(cur()&&cur().id==='rp_done')popup('p48');},1700);}}},

/* community */
comm:{img:'s59',h:1660,bg:'#f4f6f9',name:'커뮤니티 홈',top:['s59t',108],bot:['s59m',169],tabs:['b',TB_STD,795,54],
 hs:[[290,124,90,36,'go:village','','구경하기'],[16,175,370,145,'go:village','','나의 마을'],[30,340,58,82,'go:dict','','사전'],[125,340,58,82,'go:badges','','뱃지'],[219,340,58,82,'go:mission','','미션'],[313,340,58,82,'go:points','','포인트'],[16,450,370,138,'go:mission','','공동 미션'],
  [40,610,140,48,'toast:정보 공유 글도 곧 볼 수 있어요'],[292,761,77,33,'go:rp_menu','','제보하기'],[32,845,40,40,'sheet:prof1','','달지 주민 프로필'],[16,880,370,363,'go:post','','게시글 1'],[32,1283,40,40,'sheet:prof2','','제로러버 프로필'],[16,1320,370,150,'go:post','','게시글 2'],
  [350,60,40,40,'toast:새 알림이 없어요','t','알림'],[322,705,62,62,'go:write','b','글쓰기']],
 init(c){hsEl(c.ft,346,62,40,40,'toast:새 알림이 없어요','알림');}},
post:{img:'s60',h:1147,bg:'#f4f6f9',name:'게시글 상세',top:['s60t',104],bot:['s60m',95],
 hs:[[12,56,40,40,'back','t','뒤로'],[340,56,50,40,'toast:신고·공유 메뉴','t','더보기'],[16,603,370,90,'go:store','','매장 카드'],[32,128,40,40,'sheet:prof1','','작성자']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const lk=S.likes.post,bm=S.likes.bm,fl=S.follow.p1;
  const f=el('div','chip dyn',Object.assign(box(300,133,68,28),{height:'28px',borderRadius:'14px',fontSize:'13px',background:fl?'#f2f4f6':'#0d121c',color:fl?'#4e5968':'#fff'}),fl?'팔로잉':'+ 팔로우');f.addEventListener('click',e=>{e.stopPropagation();S.follow.p1=!fl;log('tap','팔로우');this.paint(c);});c.cnt.appendChild(f);
  const h=el('div','ov dyn',Object.assign(box(32,546,52,30),{background:'#fff',display:'flex',alignItems:'center',gap:'6px',cursor:'pointer',fontSize:'15px',fontWeight:600}),`<svg width="23" height="21" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="${lk?'#ff427b':'none'}" stroke="${lk?'#ff427b':'#0d121c'}" stroke-width="2"/></svg>${lk?9:8}`);h.addEventListener('click',e=>{e.stopPropagation();S.likes.post=!lk;log('tap','좋아요');this.paint(c);});c.cnt.appendChild(h);
  const k=el('div','ov dyn',Object.assign(box(326,546,50,30),{background:'#fff',display:'flex',alignItems:'center',gap:'6px',cursor:'pointer',fontSize:'15px',fontWeight:600}),`<svg width="17" height="21" viewBox="0 0 17 22"><path d="M2 2h13v18l-6.5-4.5L2 20z" fill="${bm?'#0d121c':'none'}" stroke="#0d121c" stroke-width="2" stroke-linejoin="round"/></svg>${bm?13:12}`);k.addEventListener('click',e=>{e.stopPropagation();S.likes.bm=!bm;log('tap','스크랩');this.paint(c);});c.cnt.appendChild(k);},
 init(c){this.paint(c);const i=el('input','inp',Object.assign(box(74,797,236,40),{fontSize:'15px',background:'#f2f4f6'}));i.placeholder='따뜻한 댓글을 남겨주세요';c.fb.appendChild(i);i.style.top='';i.style.bottom='37px';
  const s=el('div','hs',{left:'335px',bottom:'36px',width:'48px',height:'48px'});s.addEventListener('click',e=>{e.stopPropagation();if(!i.value.trim()){toast('댓글을 입력해 주세요');return;}log('comment',i.value);i.value='';toast('댓글을 남겼어요');});c.fb.appendChild(s);c.fb.querySelectorAll('img')[0].style.pointerEvents='none';}},
prof1:{img:'s51',h:453,name:'프로필 · 달지 주민',hs:[[20,365,177,51,'go:village','','마을 구경하기'],[205,365,177,51,()=>{S.follow.p1=!S.follow.p1;toast(S.follow.p1?'달지 주민을 팔로우했어요':'팔로우를 취소했어요');},'','팔로우']]},
prof2:{img:'s52',h:453,name:'프로필 · 제로러버',hs:[[20,365,177,51,'go:village','','마을 구경하기'],[205,365,177,51,()=>{S.follow.p2=!S.follow.p2;toast(S.follow.p2?'제로러버를 팔로우했어요':'팔로우를 취소했어요');},'','팔로우']]},
write:{img:'s53',name:'글쓰기',hs:[[14,58,36,36,'back','','뒤로'],[20,690,362,52,'toast:근처 매장을 연결할 수 있어요 (데모)'],[104,572,76,76,'toast:사진 추가는 데모에서 막아 뒀어요'],[106,490,92,34,'toast:감미료 성분을 추가할 수 있어요 (데모)']],
 paint(c){c.cnt.querySelectorAll('.seg').forEach(e=>e.remove());[[20,'정보 공유',114],[143,'후기',117],[268,'질문',114]].forEach(([x,t,w])=>{const on=(S.cat||'후기')===t;const b=el('div','chip seg',Object.assign(box(x,135,w,44),{borderRadius:'12px',fontSize:'16px',background:on?'#fff':'#f2f4f6',border:on?'1.5px solid #0d121c':'1.5px solid #f2f4f6',color:on?'#0d121c':'#6b7684',fontWeight:on?700:500}),t);b.addEventListener('click',e=>{e.stopPropagation();S.cat=t;this.paint(c);});c.cnt.appendChild(b);});},
 init(c){this.paint(c);const t=el('input','inp',Object.assign(box(20,225,362,45),{background:'#f2f4f6',borderRadius:'12px',padding:'0 16px',fontSize:'16px'}));t.placeholder='제목을 입력해 주세요';const a=el('textarea','inp',Object.assign(box(20,316,362,129),{background:'#f2f4f6',borderRadius:'12px',padding:'14px 16px',fontSize:'16px',resize:'none',lineHeight:'1.5'}));a.placeholder='먹어본 제품, 매장 정보, 몸의 반응 등을\n자유롭게 남겨주세요';c.cnt.append(t,a);
  hsEl(c.cnt,344,56,48,40,()=>{if(!t.value.trim()){toast('제목을 입력해 주세요');t.focus();return;}log('post',t.value);toast('글을 올렸어요');setTimeout(back,500);},'등록');}},
village:{img:'s58',h:1493,bg:'#ecdfe6',name:'내 마을',noHome:false,
 hs:[[337,108,50,64,'toast:마을 상점은 곧 열려요','','상점'],[337,203,50,64,'toast:다른 주민의 마을로 놀러 갈 수 있어요','','다른 마을'],[140,112,80,80,'go:info_home'],[170,295,70,70,'go:info_home'],[205,470,70,70,'go:info_home'],[141,1103,120,32,'go:info_home','','매장 정보 더보기']],
 init(c){const b=el('div','hs',Object.assign(box(4,56,40,40),{display:'flex',alignItems:'center',justifyContent:'center'}),'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');b.addEventListener('click',e=>{e.stopPropagation();back();});c.s.appendChild(b);}},

/* mission & quiz */
mission:{img:'s39',h:942,name:'미션 홈',top:['s39t',104],bot:['s39m',95],tabs:['b',TB_STD,795,54],
 hs:[[12,56,40,40,'back','t','뒤로'],[31,268,117,38,()=>{S.quiz={};go('q1');},'','퀴즈 풀러 가기'],[20,160,362,155,()=>{S.quiz={};go('q1');},'','퀴즈 카드'],[20,400,290,76,'go:store','','연남동 가게 정보 3개'],[20,476,290,76,'go:map3d','','FIRST SCOUT'],[20,552,290,76,'go:info_info','','다시 확인하기'],[20,705,362,80,'go:badges','','꾸준한 탐험가']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());if(S.shareDone){const b=el('div','chip dyn',Object.assign(box(318,636,66,34),{borderRadius:'17px',background:'#f2f4f6',color:'#8b95a1',fontSize:'15px'}),'완료');c.cnt.appendChild(b);}else{const h=el('div','hs dyn',box(318,636,66,34));h.addEventListener('click',e=>{e.stopPropagation();S.shareDone=true;S.points+=30;log('tap','공유 포인트 받기');toast('+30P를 받았어요');this.paint(c);});c.cnt.appendChild(h);}},
 init(c){this.paint(c);}},
q1:qScreen('s40','Q1 아스파탐',1,'X','q1ok','q1no'),q2:qScreen('s42','Q2 스테비아',2,'O','q2ok','q2no'),q3:qScreen('s43','Q3 에리스리톨',3,'O','q3ok','q3no'),
q1ok:{img:'s41',name:'Q1 정답',dur:2.4,anim:okAnim('#8c6bf2','80','#8c6bf238','L_36595','L_36632',-21.24,[124.1,171.1,155.2,153.7],['#8b6bff','#a58cff','#c7b7ff','#6e4be8','#9a7dff','#b9a6ff','#7c5cf5']),
 hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[20,785,177,56,()=>backTo('mission'),'','미션 홈'],[205,785,177,56,'go:q2','','다음 퀴즈']]},
q1no:{img:'s55',name:'Q1 오답',dur:3.2,anim:noAnim('#9482cc','L_46517',[124.1,171.1,155.2,153.7]),hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[20,785,177,56,()=>backTo('mission'),'','미션 홈'],[205,785,177,56,'go:q2','','다음 퀴즈']]},
q2ok:{img:'s46',name:'Q2 정답',dur:2.4,anim:okAnim('#21ccd1','80','#21ccd138','L_37166','L_37203',-20,[124,171,155.5,156.1],['#00dccd','#5be3d8','#a8f0ea','#00b8ab','#3fd9cf','#7feae2','#14c9be']),
 hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[205,785,177,56,'go:q3','','다음 퀴즈']],init(c){btnLabel(c.cnt,20,785,177,56,'미션 홈',false,()=>backTo('mission'));}},
q2no:{img:'s56',name:'Q2 오답',dur:3.2,anim:noAnim('#59b7ba','L_46695',[124.1,171.1,150.7,151.3]),hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[20,785,177,56,()=>backTo('mission'),'','미션 홈'],[205,785,177,56,'go:q3','','다음 퀴즈']]},
q3ok:{img:'s54',name:'Q3 정답',dur:2.4,anim:okAnim('#ff4d80','80','#ff4d8038','L_46260','L_46297',-18.83,[129,176.8,144,143.7],['#ff427b','#ff7bac','#ffb0ca','#e92e6a','#ff5c8d','#ff9cc0','#f2558a']),
 hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[20,785,177,56,()=>backTo('mission'),'','미션 홈'],[205,785,177,56,()=>{backTo('mission');setTimeout(()=>popup('p49'),450);},'','퀴즈 마치기']]},
q3no:{img:'s45',name:'Q3 오답',dur:3.2,anim:noAnim('#d3718d','L_36978',[129,174.3,147.7,151.8]),hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로'],[20,785,362,56,()=>backTo('mission'),'','미션으로 돌아가기']]},
points:{img:'s44',h:1109,name:'포인트 내역',top:['s44t',104],hs:[[12,56,40,40,'back','t','뒤로'],[20,280,177,44,'toast:미션·퀴즈·제보로 모을 수 있어요','','적립 방법'],[205,280,177,44,'toast:포인트 상점은 곧 열려요','','포인트 사용하기']],
 init(c){cover(c.cnt,58,180,200,40);text(c.cnt,62,178,240,`<div style="font-size:33px;font-weight:800;letter-spacing:-.5px">${S.points.toLocaleString()}P</div>`);}},
badges:{img:'s57',h:983,name:'내 뱃지',hs:[[14,58,36,36,'back','','뒤로'],[40,327,80,135,()=>badgeInfo('first'),'','첫 제보'],[160,327,80,135,()=>badgeInfo('town'),'','동네 지킴이'],[280,327,80,135,()=>badgeInfo('quiz'),'','퀴즈 박사'],[40,493,80,135,()=>badgeInfo('taste'),'','단맛 탐정'],
  [160,493,80,120,()=>badgeInfo('lock','2/3'),'','잠긴 뱃지 2/3'],[280,493,80,120,()=>badgeInfo('lock','7/10'),'','잠긴 뱃지 7/10'],[40,660,80,120,()=>badgeInfo('lock','4/7'),'','잠긴 뱃지 4/7'],[160,660,80,120,()=>badgeInfo('lock','3/10'),'','잠긴 뱃지 3/10'],[280,660,80,120,()=>badgeInfo('lock','1/5'),'','잠긴 뱃지 1/5'],[20,112,362,128,'go:mission','','다음 도전']]},
badge_sheet:{h:530,name:'뱃지 상세',init(c){const b=BADGES[S._badge]||BADGES.first,lock=S._badge==='lock';const esc=t=>String(t).replace(/[<>&]/g,'');
  const today=new Date(),fmt=d=>`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}`;const date=S._badge==='first'&&S._firstReport?fmt(today):b.date;
  const medal=lock?`<div style="width:120px;height:120px;border-radius:50%;background:#eef1f5;display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:800;color:#c5cdd8">?</div>`:`<img src="assets/medal_${S._badge}.webp" style="width:120px;height:112px;display:block">`;
  const rows=lock?[['진행 상황',`${esc(S._badgeProg)} 달성`],['받는 방법','조건을 채우면 공개돼요']]:[['뱃지 종류',`<span style="display:inline-flex;align-items:center;gap:6px"><i style="width:8px;height:8px;border-radius:50%;background:${b.col};display:inline-block"></i>${b.kind}</span>`],['획득 날짜',date],['받는 방법',b.how],['받은 보상',`<b style="color:#191f28">${b.reward}</b>`]];
  text(c.cnt,0,0,402,`<div style="display:flex;flex-direction:column;align-items:center;padding:30px 24px 0">
   <div style="width:40px;height:4px;border-radius:2px;background:#d9dce1;margin:-16px 0 14px"></div>${medal}
   <div style="margin-top:12px;font-size:22px;font-weight:700;color:#191f28">${lock?'아직 비밀 뱃지예요':b.name}</div>
   <div style="margin-top:6px;font-size:14px;color:#6b7684;text-align:center;line-height:1.5">${lock?'조금만 더 하면 어떤 뱃지인지 볼 수 있어요':b.desc}</div>
   <div style="align-self:stretch;margin-top:18px;background:#f8fafc;border-radius:16px;padding:6px 16px">${rows.map(([k,v],i)=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:11px 0;${i?'border-top:1px solid #eef1f5;':''}font-size:14px"><span style="color:#8b95a1;flex:none">${k}</span><span style="color:#333d4b;text-align:right;word-break:keep-all">${v}</span></div>`).join('')}</div></div>`);
  btnLabel(c.cnt,20,c.D.h-76,362,56,'확인',true,()=>closeOverlay());}},
...Object.fromEntries(['p47','p48','p49','p50'].map(p=>[p,{img:p,b:[34,182,334,535],hs:[[22,411,290,55,()=>{closeOverlay(true);if(cur().id!=='badges')go('badges');},'','내 뱃지 보기'],[120,480,94,36,'close','','닫기']]}])),

/* dictionary */
dict:{img:'s38',h:1463,name:'감미료 사전',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로'],[20,307,108,148,'go:dict_ery','','에리스리톨'],[274,645,108,148,()=>openDict('알룰로스'),'','알룰로스'],[274,813,108,148,()=>openDict('스테비아'),'','스테비아'],[20,1149,108,148,()=>openDict('아스파탐'),'','아스파탐']],
 init(c){if(S._dictNew){dictNewMode(c);return;}[[147,307],[274,307],[20,475],[147,475],[274,475],[20,645],[147,645],[20,813],[147,813],[20,981],[147,981],[274,981],[147,1149],[274,1149],[20,1317],[147,1317]].forEach(([x,y])=>hsEl(c.cnt,x,y,108,148,()=>toast('아직 만나지 못한 감미료예요'),'잠긴 카드'));}},
dict_ery:{img:'s37',h:1212,name:'사전 · 에리스리톨',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로'],[20,980,362,44,'toast:식약처 기준 문서로 연결돼요']],
 paint(c){thumbs(c,'에리스리톨',302,420);},init(c){this.paint(c);}},
dict_x:{h:874,name:'사전 · 상세',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로']],init(c){dictPage(c);},paint(c){thumbs(c,S.dictName,302,420);}},

/* records */
my_record:{img:'s34',h:900,name:'마이 · 기록',top:['s34t',194],bot:['s34m',152],tabs:['b',TB_STD,795,54],
 hs:[[255,160,80,34,'replace:my_report','t','리포트 탭'],[16,74,64,64,'go:my_edit','t','프로필'],[120,72,240,60,'go:my_edit','t','내 정보'],[20,655,362,72,'go:record_view','','기록 1'],[20,733,362,72,'go:record_view','','기록 2'],[20,812,362,72,'go:record_view','','기록 3'],[120,236,34,34,'toast:지난달 기록을 볼 수 있어요'],[255,236,34,34,'toast:다음 달 기록은 아직 없어요'],[330,718,56,56,'go:record_new','b','기록 추가']],
 init(c){const f=el('div','ov',Object.assign(box(334,-4,52,52),{borderRadius:'50%',background:'#0d121c',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 12px rgba(13,18,28,.18)',pointerEvents:'none',zIndex:6}),'<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 3v16M3 11h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>');c.fb.appendChild(f);}},
my_report:{img:'s33',h:1308,name:'마이 · 리포트',top:['s34t',194],bot:['s34m',152],tabs:['b',TB_STD,795,54],
 hs:[[60,160,90,34,'replace:my_record','t','기록 탭'],[16,74,64,64,'go:my_edit','t','프로필'],[20,439,177,131,'replace:my_record','','감미료 기록'],[205,439,177,131,'replace:my_record','','이상 증상'],[17,960,363,40,'go:village','','MY MAP'],[17,1004,363,40,'toast:내가 쓴 리뷰를 모아 볼 수 있어요'],[17,1048,363,40,'toast:내 제보 내역을 볼 수 있어요'],[17,1092,363,40,'toast:방문한 매장 기록이에요'],[17,1136,363,40,'toast:사업자 모드는 별도 승인이 필요해요']],
 init(c){cover(c.cnt,0,1210,402,98);cover(c.fb,330,0,72,60).style.zIndex=9;
  cover(c.ft,60,160,330,34);text(c.ft,0,168,402,'<div style="display:flex"><div style="flex:1;text-align:center;font-size:17px;font-weight:600;color:#c5cdd8">기록</div><div style="flex:1;text-align:center;font-size:17px;font-weight:700;color:#0d121c">리포트</div></div>').style.zIndex=7;
  cover(c.ft,0,190,402,4).style.zIndex=7;const u=el('div','ov',Object.assign(box(221,191,160,3),{background:'#0d121c',zIndex:8}));c.ft.appendChild(u);
  const a=el('div','hs',box(40,690,190,26));a.addEventListener('click',e=>{e.stopPropagation();S.avoid.add('수크랄로스');log('tap','수크랄로스 회피 등록');toast('수크랄로스를 회피 성분으로 등록했어요');});c.cnt.appendChild(a);}},
record_view:{img:'s35',bg:'#f8fafc',name:'기록 보기',hs:[[12,56,40,40,'back','','뒤로'],[20,350,362,70,'go:dict_ery','','첨가된 감미료']]},
record_new:{h:874,name:'기록하기 (새로 만든 화면)',init(c){recordNew(c);}},
my_edit:{img:'s36',bg:'#f8fafc',name:'내 정보 수정',hs:[[12,66,40,40,'back','','뒤로'],[158,125,86,86,'toast:프로필 사진은 데모에서 바꿀 수 없어요']],
 init(c){const v=(y,t)=>{cover(c.cnt,150,y-12,200,26);text(c.cnt,150,y-11,197,`<div style="text-align:right;font-size:17px;color:#4e5968;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</div>`);};
  const j=s=>[...s].filter(x=>x!=='해당 없음').join(', ')||'해당 없음';
  v(271,(S.nick||'김제로').replace(/[<>&]/g,''));v(316,S.gender||'선택 안 함');v(361,S.year?S.year+'년':'-');v(472,j(S.concern));v(517,j(S.special));v(562,S.drugs.join(', ')||'해당 없음');v(607,j(S.disease));
  cover(c.cnt,32,703,340,32);tagsRow(c.cnt,38,706,[...S.prefer].slice(0,3),ADDTAG);cover(c.cnt,32,826,340,32);tagsRow(c.cnt,38,829,[...S.avoid].slice(0,3),ADDTAG);
  hsEl(c.cnt,20,540,362,44,()=>go('drug'),'복용 약물 수정');hsEl(c.cnt,20,450,362,44,()=>go('ob4'),'건강고민 수정');hsEl(c.cnt,20,585,362,44,()=>go('ob4'),'기저질환 수정');hsEl(c.cnt,20,690,362,60,()=>go('ob6'),'관심 성분 수정');hsEl(c.cnt,20,812,362,60,()=>go('ob5'),'회피 성분 수정');}},

/* products */
prod_home:{img:'s67',name:'제품 탐색',tabs:['c',[12,99,186,273],793,56],
 hs:[[22,118,361,49,'go:prod_typing','','검색창'],[20,195,362,50,'toast:내 기준에 맞는 제품 전체 보기','','나의 기준에 맞는 제품'],[20,265,103,150,'toast:라라스윗 저당 초코퐁당 상세는 준비 중이에요','','저당 초코퐁당'],[149,265,103,150,'go:prod_search','','립톤 제로 아이스티'],[278,265,103,150,'toast:롯데 밀키스 제로 상세는 준비 중이에요','','밀키스 제로'],[20,458,362,50,'toast:새롭게 발견된 단맛 전체 보기','','새롭게 발견된 단맛'],[20,528,362,64,'toast:닥터유 에너지바 저당 — 사용자 제보 상품이에요','','닥터유 에너지바 저당'],[20,603,362,64,'toast:라라스윗 생요거트바 — 사용자 제보 상품이에요','','라라스윗 생요거트바'],[20,679,362,64,'toast:제로 펩시 요거트향 — 사용자 제보 상품이에요','','제로 펩시 요거트향']]},
prod_typing:{img:'s68',name:'제품 탐색 · 검색 입력',
 hs:[[0,0,402,112,'back','','닫기'],[0,172,402,358,'back','','키보드 내리기'],[304,748,96,48,()=>prodSearch(),'','return'],[105,748,196,48,()=>prodType(' '),'','space']],
 init(c){cover(c.cnt,58,124,318,36,'#eef2f6');const i=el('input','inp',Object.assign(box(60,121,316,42),{fontSize:'16px',background:'#eef2f6',paddingLeft:'6px'}));i.placeholder='어떤 제품이 궁금하신가요?';i.setAttribute('enterkeyhint','search');i.value=S.pq||'';
  i.addEventListener('input',()=>{S.pq=i.value;});i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();prodSearch();}});c.cnt.appendChild(i);S._pqEl=i;setTimeout(()=>i.focus(),350);
  const K=[['qwertyuiop',20,605],['asdfghjkl',40,660],['zxcvbnm',79,717]];K.forEach(([row,c0,y])=>[...row].forEach((ch,k)=>hsEl(c.cnt,Math.round(c0+k*40.2-19),y-24,38,48,()=>prodType(ch),'키 '+ch)));
  hsEl(c.cnt,352,693,46,48,()=>prodType('\b'),'지우기');}},
prod_search:{img:'s66',name:'검색 결과 · 아이스티',tabs:['c',[0,45,131,218],793,56],
 hs:[[12,78,36,36,'back','','뒤로'],[30,243,353,70,'toast:립톤 아이스티 레몬 제로 — 말티톨 포함'],[30,343,353,70,'go:prod_detail','','보성홍차 복숭아 아이스티'],[30,443,353,70,'toast:메가 제로 복숭아 아이스티'],[318,645,66,32,'go:rp_menu','','제보하기 1'],[318,733,66,32,'go:rp_menu','','제보하기 2'],[20,180,70,36,'toast:전체 결과'],[300,180,90,36,'toast:정렬을 바꿀 수 있어요']]},
prod_detail:{img:'s64',name:'제품 상세',tabs:['c',[24,111,193,273],793,56],hs:[[14,64,40,40,'back','','뒤로'],[20,430,362,60,()=>go('prod_sheet','fade'),'','에리스리톨'],[20,498,362,60,()=>openDict('알룰로스'),'','알룰로스'],[300,582,72,32,'go:rp_menu','','제보하기']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());if(!S.avoid.has('에리스리톨'))cover(c.cnt,137,438,68,28).classList.add('dyn');pThumbs(c,308,316);},init(c){this.paint(c);}},
prod_sheet:{img:'s65',name:'제품 상세 · 에리스리톨 시트',hs:[[0,0,402,420,'back','','닫기'],[20,785,177,56,'go:dict_ery','','도감에서 보기'],[205,785,177,56,'back','','확인']],
 init(c){if(!S.avoid.has('에리스리톨'))cover(c.cnt,199,469,64,26);}}
});

/* ---------- builders ---------- */
function qScreen(img,name,n,ans,ok,no){return {img,name,hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const a=S.quiz[n];
  [['O',20],['X',206]].forEach(([k,x])=>{const on=a===k;const d=el('div','ov dyn',Object.assign(box(x,280,176,176),{borderRadius:'18px',cursor:'pointer',border:on?'2.5px solid #0d121c':'none',background:on?'#fff':'transparent'}),
   on?(k==='O'?'<svg style="position:absolute;left:53px;top:39px" width="70" height="70"><circle cx="35" cy="35" r="27.5" fill="none" stroke="#0d121c" stroke-width="10.5"/></svg>':'<svg style="position:absolute;left:58px;top:42px" width="60" height="60"><path d="M7 7l46 46M53 7L7 53" stroke="#0d121c" stroke-width="10.5" stroke-linecap="round"/></svg>')+`<div style="position:absolute;left:0;right:0;top:118px;text-align:center;font-size:16px;font-weight:700">${k==='O'?'맞아요':'아니에요'}</div>`:'');
   d.addEventListener('click',e=>{e.stopPropagation();S.quiz[n]=k;log('answer',`Q${n}=${k}`);this.paint(c);});c.cnt.appendChild(d);});
  const b=btnLabel(c.cnt,20,785,362,56,n===3?'정답 확인하고 마치기':'정답 확인',true,()=>{if(!S.quiz[n]){toast('답을 골라 주세요');return;}const r=S.quiz[n]===ans;if(r)S.points+=10;log('result',`Q${n} ${r?'정답':'오답'}`);go(r?ok:no,'fade');});b.classList.add('dyn');},
 init(c){this.paint(c);}};}
function swSheet(c,k){const set=new Set(S.rep[k]);const draw=()=>{c.cnt.querySelectorAll('.chip').forEach(e=>e.remove());SHR.forEach(r=>sChip(c.cnt,r,set,draw));};draw();
  btnLabel(c.cnt,20,700,362,56,'감미료 선택 완료',true,()=>{S.rep[k]=[...set];log('select',`감미료(${k})=`+S.rep[k].join('/'));closeOverlay();setTimeout(refresh,10);});}
const THUP='M7 22V10l4.5-8a2.5 2.5 0 0 1 2.4 3L13 10h6.5a2 2 0 0 1 2 2.4l-1.6 7.6A2.5 2.5 0 0 1 17.5 22zM2 10h3v12H2z';
function thumbs(c,name,x,y){c.cnt.querySelectorAll('.thb').forEach(e=>e.remove());const up=S.prefer.has(name),dn=S.avoid.has(name);
  const mk=(xx,on,flip,fn,lb)=>{const b=el('div','ov thb',Object.assign(box(xx,y,32,32),{borderRadius:'50%',background:'#eef1f4',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:8}),`<svg width="17" height="17" viewBox="0 0 24 24" style="${flip?'transform:scaleY(-1)':''}"><path d="${THUP}" fill="${on?'#0d121c':'#c5cdd8'}"/></svg>`);b.addEventListener('click',e=>{e.stopPropagation();fn();log('tap',lb);thumbs(c,name,x,y);});c.cnt.appendChild(b);};
  mk(x,up,false,()=>{up?S.prefer.delete(name):(S.prefer.add(name),S.avoid.delete(name));toast(up?'선호를 취소했어요':name+'을(를) 선호 감미료로 담았어요');},'선호 '+name);
  mk(x+38,dn,true,()=>{dn?S.avoid.delete(name):(S.avoid.add(name),S.prefer.delete(name));toast(dn?'비선호를 취소했어요':name+'을(를) 비선호 감미료로 담았어요');},'비선호 '+name);}
function pThumbs(c,x,y){const st=S.likes.prod||'down';['up','down'].forEach((k,i)=>{const on=st===k;const b=el('div','ov dyn',Object.assign(box(x+i*42,y,32,32),{borderRadius:'50%',background:'#eef1f4',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:8}),`<svg width="18" height="18" viewBox="0 0 24 24" style="${k==='down'?'transform:scaleY(-1)':''}"><path d="${THUP}" fill="${on?'#0d121c':'#c5cdd8'}"/></svg>`);b.addEventListener('click',e=>{e.stopPropagation();S.likes.prod=on?'':k;log('tap','제품 '+k);c.D.paint(c);});c.cnt.appendChild(b);});}
function prodType(ch){const i=S._pqEl;if(!i)return;i.value=ch==='\b'?i.value.slice(0,-1):i.value+ch;S.pq=i.value;i.focus();}
function prodSearch(){log('search','제품 검색='+(S.pq||'아이스티'));go('prod_search');}
const DICT={
 '알룰로스':{img:'L_36069',en:'Allulose, D-Psicose',col:'#f5b400',bg:'#fff7e0',d:'무화과·건포도 같은 과일에 아주 적은 양 들어 있는 희소당이에요. 설탕과 비슷한 맛을 내면서 열량은 매우 낮아요. 음료·소스·베이커리에 많이 쓰여요.',w:'많이 먹으면 배가 더부룩하거나 설사가 날 수 있어요. 처음에는 조금씩 드셔 보세요.',f:[['단맛 강도','설탕의 약 70%'],['칼로리','열량 거의 없음'],['분류','희소당 (단당류)']]},
 '스테비아':{img:'L_35938',en:'Stevia, Steviol glycosides',col:'#00b8ab',bg:'#e3faf7',d:'남미에서 자라는 식물 스테비아의 잎에서 단맛 성분을 뽑아 만든 천연 감미료예요. 아주 적은 양으로도 단맛이 강해요.',w:'특유의 쓴맛이나 감초 같은 뒷맛이 날 수 있어요. 국화과 식물에 알레르기가 있다면 주의하세요.',f:[['단맛 강도','설탕의 약 200~300배'],['칼로리','열량 거의 없음'],['분류','천연 감미료']]},
 '아스파탐':{img:'L_36595',en:'Aspartame, E951',col:'#8b6bff',bg:'#f1ecff',d:'아미노산 두 가지를 결합해 만든 합성 감미료예요. 단맛이 강해서 제로 음료·껌 등에 아주 적은 양만 들어가요.',w:'페닐케톤뇨증(PKU)이 있다면 섭취를 피해야 해요. 제품 표시사항의 페닐알라닌 안내를 확인하세요.',f:[['단맛 강도','설탕의 약 200배'],['칼로리','쓰는 양이 적어 열량 거의 없음'],['분류','합성 감미료']]}};

const DCAT={alc:['#ff427b','#ffeef3','당알코올'],rare:['#f5a800','#fff7e0','희소당'],nat:['#00b8ab','#e3faf7','천연 감미료'],syn:['#af52de','#f5ecfb','합성 감미료']};
const DMORE={
 '에리스리톨':['alc','Erythritol, E968','과일이나 발효식품에 아주 적게 들어 있는 당알코올이에요. 설탕과 비슷한 단맛을 내면서 열량은 거의 없어요.','많이 먹으면 배가 더부룩하거나 설사가 날 수 있어요.','설탕의 약 60~80%','열량 거의 없음'],
 '말티톨':['alc','Maltitol, E965','엿당(말토오스)에 수소를 더해 만든 당알코올이에요. 설탕과 맛이 비슷해 초콜릿·과자에 많이 쓰여요.','당알코올 중 혈당을 조금 올리는 편이고, 많이 먹으면 설사가 날 수 있어요.','설탕의 약 90%','설탕의 약 절반'],
 '자일리톨':['alc','Xylitol, E967','자작나무·옥수수 속대 등에서 얻는 당알코올이에요. 입안이 시원해지는 느낌이 있어 껌·캔디에 많이 쓰여요.','많이 먹으면 배가 불편할 수 있어요. 강아지에게는 매우 위험하니 닿지 않게 보관하세요.','설탕과 비슷','설탕의 약 60%'],
 '소르비톨':['alc','Sorbitol, E420','포도당으로 만드는 당알코올로, 과일에도 들어 있어요. 촉촉함을 유지해 줘서 빵·젤리에 쓰여요.','많이 먹으면 설사가 날 수 있어 과민성 대장 증후군이 있다면 주의하세요.','설탕의 약 60%','설탕의 약 65%'],
 '이소말트':['alc','Isomalt, E953','설탕(사탕무)을 원료로 만든 당알코올이에요. 잘 녹지 않고 단단해서 사탕·장식용 설탕공예에 쓰여요.','많이 먹으면 배에 가스가 차거나 더부룩할 수 있어요.','설탕의 약 45~65%','설탕의 약 절반'],
 '락티톨':['alc','Lactitol, E966','유당(락토오스)으로 만든 당알코올이에요. 단맛이 약해 다른 감미료와 함께 쓰는 경우가 많아요.','장에서 물을 끌어당겨 많이 먹으면 설사가 날 수 있어요.','설탕의 약 30~40%','설탕의 약 절반'],
 '만니톨':['alc','Mannitol, E421','버섯·해조류에도 들어 있는 당알코올이에요. 껌 표면 가루나 의약품 부형제로도 쓰여요.','당알코올 중에서도 설사를 일으키기 쉬운 편이에요.','설탕의 약 50~70%','설탕의 약 40%'],
 '폴리글리시톨시럽':['alc','Polyglycitol syrup, E964','전분을 분해·수소화해서 만든 당알코올 시럽이에요. 부드러운 단맛과 점성이 있어 젤리·캔디에 쓰여요.','많이 먹으면 배가 불편할 수 있어요.','설탕의 약 25~50%','설탕의 약 60%'],
 '알룰로스':['rare','Allulose, D-Psicose','무화과·건포도 같은 과일에 아주 적은 양 들어 있는 희소당이에요. 설탕과 비슷한 맛을 내면서 열량은 매우 낮아요.','많이 먹으면 배가 더부룩하거나 설사가 날 수 있어요. 처음에는 조금씩 드셔 보세요.','설탕의 약 70%','열량 거의 없음'],
 'D-리보오스':['rare','D-Ribose','우리 몸의 에너지 물질(ATP)에도 들어 있는 오탄당이에요. 단맛이 은은해서 음료·보충제에 쓰여요.','설탕처럼 열량이 있는 당이라 혈당 관리 중이라면 양을 확인하세요.','설탕보다 약함','설탕과 비슷'],
 'D-자일로오스':['rare','D-Xylose','옥수수 속대·자작나무에서 얻는 오탄당이에요. 설탕에 섞으면 설탕 흡수를 줄여 주는 ‘자일로스 설탕’으로 쓰여요.','많이 먹으면 배가 더부룩할 수 있어요.','설탕의 약 40~60%','흡수가 적어 낮은 편'],
 '스테비아':['nat','Stevia, Steviol glycosides','남미에서 자라는 식물 스테비아의 잎에서 단맛 성분을 뽑아 만든 천연 감미료예요. 아주 적은 양으로도 단맛이 강해요.','특유의 쓴맛이나 감초 같은 뒷맛이 날 수 있어요. 국화과 식물에 알레르기가 있다면 주의하세요.','설탕의 약 200~300배','열량 거의 없음'],
 '감초추출물':['nat','Licorice extract','감초 뿌리에서 뽑은 단맛 성분이에요. 간장·장아찌 같은 짠 음식의 맛을 부드럽게 할 때 쓰여요.','오래, 많이 먹으면 혈압이 오를 수 있어 고혈압이라면 주의하세요.','설탕의 약 50배','쓰는 양이 적어 거의 없음'],
 '토마틴':['nat','Thaumatin, E957','서아프리카 카템페 열매에서 얻는 단백질 감미료예요. 단맛이 늦게 느껴지고 오래 남아요.','단맛이 오래 남아 뒷맛이 어색하게 느껴질 수 있어요.','설탕의 약 2,000~3,000배','열량 거의 없음'],
 '글리실리진산이나트륨':['nat','Disodium glycyrrhizinate','감초의 단맛 성분(글리시리진)을 소금 형태로 만든 감미료예요. 김치·젓갈 등에 소량 쓰여요.','많이 먹으면 혈압이 오를 수 있어 고혈압이라면 주의하세요.','설탕의 약 200배','쓰는 양이 적어 거의 없음'],
 '수크랄로스':['syn','Sucralose, E955','설탕 분자 일부를 염소로 바꿔 만든 합성 감미료예요. 열에 강해서 베이킹·음료에 두루 쓰여요.','장내 환경에 영향을 줄 수 있다는 연구가 있어 과하게 먹지 않는 게 좋아요.','설탕의 약 600배','열량 없음'],
 '아스파탐':['syn','Aspartame, E951','아미노산 두 가지를 결합해 만든 합성 감미료예요. 단맛이 강해서 제로 음료·껌 등에 아주 적은 양만 들어가요.','페닐케톤뇨증(PKU)이 있다면 섭취를 피해야 해요. 제품 표시사항의 페닐알라닌 안내를 확인하세요.','설탕의 약 200배','쓰는 양이 적어 거의 없음'],
 '아세설팜칼륨':['syn','Acesulfame K, E950','다른 감미료와 섞어 단맛을 설탕처럼 만들 때 많이 쓰는 합성 감미료예요. 열에 강해요.','많이 넣으면 쓴맛·금속 같은 뒷맛이 날 수 있어요.','설탕의 약 200배','열량 없음'],
 '사카린나트륨':['syn','Saccharin sodium, E954','가장 오래된 합성 감미료 중 하나예요. 뻥튀기·절임 식품 등에 쓰여요.','쓴맛이나 금속 같은 뒷맛이 날 수 있어요.','설탕의 약 300~500배','열량 없음'],
 '네오탐':['syn','Neotame, E961','아스파탐을 바탕으로 만든 합성 감미료로, 아주 적은 양만으로 단맛을 내요.','쓰는 양이 아주 적어 일반적으로는 걱정이 적지만, 표시사항을 확인하세요.','설탕의 약 7,000~13,000배','열량 없음']};
const DIMG={'에리스리톨':'L_46260','알룰로스':'L_36069','스테비아':'L_35938','아스파탐':'L_36595'};
const dictData=n=>{if(DICT[n]&&!S._dictNew)return DICT[n];const m=DMORE[n];if(!m)return DICT[n];const [cat,en,d,w,sw,kc]=m;const k=DCAT[cat];return {img:S._dictNew?null:DIMG[n]||null,en,col:k[0],bg:S._dictNew?'#f2f4f6':k[1],d,w,f:[['단맛 강도',sw],['칼로리',kc],['분류',k[2]]]};};
function openDict(n){S.dictName=n;go('dict_x');}

const DGRID=[['에리스리톨','자일리톨','소르비톨'],['말티톨','이소말트','만니톨'],['락티톨','폴리글리시톨시럽','알룰로스'],['D-리보오스','D-자일로오스','스테비아'],['감초추출물','글리실리진산이나트륨','토마틴'],['아스파탐','아세설팜칼륨','수크랄로스'],['사카린나트륨','네오탐']];
const DROWY=[308,476,645,813,981,1149,1317];
function dictNewMode(c){const shp=(n,sz,col)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','circ'])[1]]}" fill="${col}"/></svg>`;
  cover(c.cnt,10,104,382,112,'#fff');
  text(c.cnt,20,112,362,`<div style="position:relative;height:97px;border-radius:20px;background:#f8fafc;box-shadow:0 2px 10px rgba(13,18,28,.05);overflow:hidden"><div style="position:absolute;right:-6px;top:4px;filter:blur(10px)">${shp('에리스리톨',96,'#d5dce5')}</div><div style="position:absolute;left:18px;top:16px;font-size:17px;font-weight:700;color:#191f28">아직 만난 감미료 주민이 없어요</div><div style="position:absolute;left:18px;top:42px;font-size:12.5px;color:#6b7684">감미료 정보를 제보해 새로운 주민을 발견해 보세요.</div><div style="position:absolute;left:18px;top:70px;width:240px;height:6px;border-radius:3px;background:#e5e8ec"></div><div style="position:absolute;left:268px;top:63px;font-size:13px;font-weight:700;color:#8b95a1">0 / 20</div></div>`);
  ['에리스리톨','알룰로스','스테비아','아스파탐'].forEach(n=>{let r=DGRID.findIndex(row=>row.includes(n)),k=DGRID[r].indexOf(n);const x=[20,147,274][k],y=DROWY[r];
   text(c.cnt,x-1,y-1,110,`<div style="position:relative;width:110px;height:148px;border-radius:17px;background:#f8fafc;box-shadow:0 0 0 2px #fff;overflow:hidden"><div style="position:absolute;left:15px;top:16px;filter:blur(7px)">${shp(n,80,'#cfd6df')}</div><div style="position:absolute;left:0;right:0;top:111px;text-align:center;font-size:15px;color:#9aa4b2;letter-spacing:-.3px">${n}</div></div>`);});
  DGRID.forEach((row,r)=>row.forEach((n,k)=>hsEl(c.cnt,[20,147,274][k],DROWY[r],108,146,()=>openDict(n),n)));}
const ICON_REF='<svg width="12" height="12" viewBox="0 0 12 12" style="flex:none"><path fill="#0d121c" d="M 6 9.0005 C 6.8285 9.0005 7.5003 9.6723 7.5003 10.5008 C 7.5 11.329 6.8283 12 6 12 C 5.1718 11.9999 4.5 11.329 4.4997 10.5008 C 4.4997 9.6724 5.1716 9.0006 6 9.0005 Z M 11.4686 1.8124 L 7.28 6 L 11.4686 10.1886 L 10.1886 11.4686 L 6 7.28 L 1.8124 11.4686 L 0.5324 10.1886 L 4.72 6 L 0.5324 1.8124 L 1.8124 0.5324 L 6 4.72 L 10.1886 0.5324 L 11.4686 1.8124 Z M 1.5003 4.4997 C 2.3285 4.4999 3.0004 5.1717 3.0005 6 C 3.0005 6.8284 2.3286 7.5001 1.5003 7.5003 C 0.6718 7.5003 0 6.8285 0 6 C 0.0001 5.1716 0.6719 4.4997 1.5003 4.4997 Z M 10.5008 4.4997 C 11.329 4.5 11.9999 5.1718 12 6 C 12 6.8283 11.329 7.5 10.5008 7.5003 C 9.6723 7.5003 9.0005 6.8285 9.0005 6 C 9.0006 5.1716 9.6724 4.4997 10.5008 4.4997 Z M 6 0 C 6.8285 0 7.5003 0.6718 7.5003 1.5003 C 7.5001 2.3286 6.8284 3.0005 6 3.0005 C 5.1717 3.0004 4.4999 2.3285 4.4997 1.5003 C 4.4997 0.6719 5.1716 0.0001 6 0 Z"/></svg>';
function dictPage(c){const n=S.dictName,d=dictData(n);c.cnt.style.background=d.bg;c.cnt.style.height='1100px';
  if(d.img){const im=el('img','lay',box(101,110,200,200));im.src='assets/'+d.img+'.webp';c.cnt.appendChild(im);animate(im,'TY:0=0C,1.2=-10,2.4=0 R:0=0C,1.2=-4,2.4=0',2.4);}
  else{const g=el('div','lay',Object.assign(box(121,130,160,160),{filter:'blur(11px)'}),`<svg width="160" height="160" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','circ'])[1]]}" fill="#cdd5df"/></svg>`);c.cnt.appendChild(g);text(c.cnt,0,312,402,'<div style="text-align:center;font-size:13px;color:#8b95a1">아직 만나지 못한 감미료 주민이에요 · 제보하면 모습을 볼 수 있어요</div>');}
  const card=el('div','ov',Object.assign(box(0,395,402,705),{background:'#fff',borderRadius:'32px 32px 0 0',boxShadow:'0 -10px 30px rgba(0,0,0,.05)',padding:'30px 24px'}),
   `<div style="font-size:30px;font-weight:800;letter-spacing:-.6px">${n}</div><div style="font-size:14px;color:#8b95a1;margin-top:6px">${d.en}</div>
   <p style="font-size:16px;line-height:1.65;color:#333d4b;margin:20px 0">${d.d}</p>
   <div style="background:#f2f4f6;border-radius:16px;padding:16px 18px"><div style="display:flex;align-items:center;gap:6px;font-weight:700;font-size:15px;margin-bottom:6px">${ICON_REF} 주의</div><div style="font-size:14px;line-height:1.6;color:#4e5968">${d.w}</div></div>
   <div style="height:8px;background:#f2f4f6;margin:28px -24px"></div><div style="font-size:18px;font-weight:700;margin-bottom:14px">특징</div>
   ${d.f.map(([a,b])=>`<div style="display:flex;font-size:16px;padding:8px 0"><div style="width:96px;color:${d.col};opacity:.75">${a}</div><div>${b}</div></div>`).join('')}
   <div style="font-size:12px;color:#b0b8c1;margin-top:18px">일반적으로 알려진 정보를 쉽게 정리한 예시 문구예요.</div>`);
  c.cnt.appendChild(card);c.D.paint(c);}
function recordNew(c){c.cnt.style.background='#f8fafc';c.cnt.style.height='980px';const sel={sw:new Set(),body:new Set()};
  const top=el('div','ov',Object.assign(box(0,0,402,104),{background:'#f8fafc'}),'<img src="assets/s26t.webp" style="width:402px;display:block;filter:brightness(.985)"><div style="position:absolute;left:0;right:0;top:66px;text-align:center;font-size:17px;font-weight:700">기록하기</div>');c.cnt.appendChild(top);
  hsEl(c.cnt,8,58,40,40,'back','뒤로');const ch=el('div','ov',box(28,68,22,22),'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round"/></svg>');ch.style.pointerEvents='none';ch.style.left='14px';c.cnt.appendChild(ch);
  const f=el('div','ov',Object.assign(box(20,112,362,780),{display:'flex',flexDirection:'column',gap:'14px'}));
  const card=(t,inner)=>`<div style="background:#fff;border-radius:18px;padding:16px 18px"><div style="font-size:16px;font-weight:700;margin-bottom:10px">${t}</div>${inner}</div>`;
  const pill=(g,t)=>g==='sw'&&SPR_B[t]?`<span data-g="sw" data-t="${t}" data-on="0" style="display:inline-flex;margin:0 6px 8px 0;cursor:pointer;border-radius:18px">${sprB(t,false)}</span>`:`<span data-g="${g}" data-t="${t}" style="display:inline-flex;align-items:center;gap:5px;height:34px;padding:0 14px;border-radius:17px;border:1px solid #d5dbe3;font-size:15px;font-weight:600;margin:0 6px 8px 0;cursor:pointer">${t}</span>`;
  f.innerHTML=card('먹은 메뉴','<input id="rnM" placeholder="예) 저당 바닐라 라떼" style="width:100%;border:none;background:#f2f4f6;border-radius:12px;padding:13px 14px;font:inherit;font-size:16px">')+
   card('매장','<input id="rnS" placeholder="예) 제로베이커리 연남점" style="width:100%;border:none;background:#f2f4f6;border-radius:12px;padding:13px 14px;font:inherit;font-size:16px">')+
   card('첨가된 감미료',['알룰로스','스테비아','에리스리톨','아스파탐','수크랄로스','말티톨'].map(t=>pill('sw',t)).join(''))+
   card('신체 반응',['괜찮았어요','더부룩함','복통','두통','설사'].map(t=>pill('body',t)).join(''))+
   card('메모','<textarea id="rnT" rows="3" placeholder="먹은 양, 느낌을 자유롭게 적어 주세요" style="width:100%;border:none;background:#f2f4f6;border-radius:12px;padding:12px 14px;font:inherit;font-size:16px;resize:none"></textarea>');
  f.addEventListener('click',e=>{const p=e.target.closest('[data-g]');if(!p)return;e.stopPropagation();const s=sel[p.dataset.g],t=p.dataset.t;s.has(t)?s.delete(t):s.add(t);const on=s.has(t);const col=p.dataset.g==='sw'?(SW[t]||['#0d121c'])[0]:'#0d121c';
   if(p.dataset.g==='sw'&&SPR_B[t]){p.innerHTML=sprB(t,on);log('chip',t);return;}
   Object.assign(p.style,on?(p.dataset.g==='sw'?{borderColor:col,color:col,borderWidth:'1.5px'}:{background:'#0d121c',color:'#fff',borderColor:'#0d121c'}):{background:'#fff',color:'#0d121c',borderColor:'#d5dbe3',borderWidth:'1px'});log('chip',t);});
  c.cnt.appendChild(f);
  btnLabel(c.cnt,20,900,362,56,'기록 저장',true,()=>{const m=$('#rnM',c.cnt).value.trim();if(!m){toast('먹은 메뉴를 적어 주세요');return;}log('record',m+' / '+[...sel.sw].join(',')+' / '+[...sel.body].join(','));toast('기록을 저장했어요');setTimeout(back,600);});
  text(c.cnt,0,962,402,'<div style="text-align:center;font-size:12px;color:#b0b8c1">피그마에 없던 화면이라 새로 만든 화면이에요</div>');}

SCREENS.ob0b={img:'s30',name:'OB0-B 시작 (캐릭터 여러 개)',dur:2.4,noHome:true,
 anim:SCREENS.cover.anim.filter(a=>!(a.k==='star'&&a.b[1]<200)).map(a=>a.k==='img'?Object.assign({},a,{src:{L_31306:'L_32601',L_31332:'L_32628',L_31392:'L_32689'}[a.src]||a.src}):a),
 hs:[[20,785,362,56,'go:ob1','','시작하기'],[140,742,122,26,'toast:로그인은 데모에서 지원하지 않아요. 시작하기를 눌러 주세요','','이미 계정이 있어요']],
 /* 캐릭터를 누르면 피그마 '웃는 눈' 컴포넌트 표정으로 바뀌며 통통 튀어요 */
 init(c){const NM={L_32601:'스테비아',L_32628:'아스파탐',L_32689:'알룰로스'};
  c.cnt.querySelectorAll('img.lay').forEach(im=>{const k=(im.getAttribute('src')||'').match(/(L_32601|L_32628|L_32689)\.webp/);if(!k)return;const base=k[1];new Image().src='assets/'+base+'s.webp';
   im.style.pointerEvents='auto';im.style.cursor='pointer';let t=0;
   im.addEventListener('click',e=>{e.stopPropagation();log('tap','캐릭터 '+NM[base]+' 웃음');im.src='assets/'+base+'s.webp';
    try{im.animate([{scale:'1'},{scale:'1.14'},{scale:'.95'},{scale:'1.04'},{scale:'1'}],{duration:620,easing:'ease-out'});}catch(_){}
    clearTimeout(t);t=setTimeout(()=>{im.src='assets/'+base+'.webp';},1500);});});}};

/* ---------- 3D 지도 (town/index.html, 사용자 제공 지도) ---------- */
const SW_ID={'락티톨':'lactitol','만니톨':'mannitol','말티톨':'maltitol','소르비톨':'sorbitol','에리스리톨':'erythritol','이소말트':'isomalt','자일리톨':'xylitol','폴리글리시톨시럽':'polyglycitol','알룰로스':'allulose','D-리보오스':'d_ribose','D-자일로오스':'d_xylose','스테비아':'stevia','감초추출물':'licorice','토마틴':'thaumatin','글리실리진산이나트륨':'glycyrrhizin','네오탐':'neotame','사카린나트륨':'saccharin','수크랄로스':'sucralose','아세설팜칼륨':'acesulfame_potassium','아스파탐':'aspartame'};
let townEl=null,townProf='',townHideT=0;
function townProfile(){const ids=set=>[...set].map(n=>SW_ID[n]).filter(Boolean);
  return JSON.stringify({nickname:S.nick||'김제로',avoid:ids(S.avoid),interest:ids(S.prefer),health:{conditions:[...S.disease],concerns:[...S.concern],special:[...S.special],meds:[...S.drugs]},completedAt:'2026-12-01T00:00:00.000Z'});}
function hookTown(){let d;try{d=townEl.contentDocument;}catch(e){return;}if(!d)return;
  d.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');
    if(a){const h=a.getAttribute('href')||'';const m=[['product','prod_home'],['community','comm'],['village','my_record'],['onboarding','ob1'],['dex','dict']].find(([k])=>h.includes(k));
      if(m){e.preventDefault();e.stopPropagation();log('tap','지도 → '+m[0]);if(m[1]==='ob1'||m[1]==='dict')go(m[1]);else tab(m[1]);return;}}
    const b=e.target.closest&&e.target.closest('button');
    if(b&&(b.classList.contains('report-box')||/제보하기|사진 올리기|정보를 제보해/.test(b.textContent||''))){e.preventDefault();e.stopPropagation();log('tap','지도 제보하기');go('rp_menu');return;}
    const t=(e.target.closest&&e.target.closest('button,a,[role=button]'))||null;if(t)log('tap','지도 · '+((t.getAttribute('aria-label')||t.textContent||'').trim().slice(0,24)||t.className));},true);}
const TOWN_DEF={name:'지도 (3D 마을 지도)',bg:'transparent',init(c){c.s.style.pointerEvents='none';const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',pointerEvents:'none',zIndex:25});sb.src='assets/statusbar.webp';c.s.appendChild(sb);}};
let TOWN_OK=false;
function onMount(id,dir){const on=id==='map3d'&&TOWN_OK;
  if(on){const p=townProfile();try{localStorage.setItem('zeroTown.profile',p);}catch(e){}
    if(!townEl){townEl=el('iframe','',{position:'absolute',left:0,top:0,width:'402px',height:'100%',border:'0',zIndex:0,background:'#eef1f5'});townEl.title='3D 지도';townEl.addEventListener('load',hookTown);townEl.src='town/index.html';phone.insertBefore(townEl,phone.firstChild);}
    else if(p!==townProf){try{townEl.contentWindow.location.reload();}catch(e){townEl.src='town/index.html';}}
    townProf=p;clearTimeout(townHideT);townEl.style.visibility='visible';}
  else if(townEl&&townEl.style.visibility!=='hidden'){clearTimeout(townHideT);townHideT=setTimeout(()=>{if(cur()&&cur().id!=='map3d')townEl.style.visibility='hidden';},360);}}
const BADGES={
 first:{name:'첫 제보',kind:'제보 뱃지',col:'#ff427b',date:'2026. 11. 29',how:'가게 감미료 정보를 처음 올리기',desc:'제로베이커리 연남점에 첫 감미료 정보를 남겼어요',reward:'+100P'},
 town:{name:'동네 지킴이',kind:'미션 뱃지',col:'#00dccd',date:'2026. 11. 29',how:'동네 미션 1회 완료',desc:'연남동 공동 미션을 함께 완료했어요',reward:'+300P'},
 quiz:{name:'퀴즈 박사',kind:'퀴즈 뱃지',col:'#4d8bff',date:'2026. 11. 21',how:'상식 퀴즈 10개 정답',desc:'감미료 상식 퀴즈를 10개 맞혔어요',reward:'+200P'},
 taste:{name:'단맛 탐정',kind:'기록 뱃지',col:'#ffc83d',date:'2026. 11. 15',how:'서로 다른 감미료 5종 기록',desc:'먹은 음식에서 감미료 5종을 찾아 기록했어요',reward:'+300P'},
 lock:{}};
function badgeInfo(k,prog){S._badge=k;S._badgeProg=prog||'';log('tap','뱃지 상세 '+k+(prog?' '+prog:''));sheet('badge_sheet');}

/* ---------- TA 패널: 화면 바로가기 (검토용) ---------- */
const REVIEW=[
 ['온보딩',[['ob0b'],['ob1'],['ob2'],['year','출생년도 시트',()=>{tab('ob2');setTimeout(()=>sheet('year'),380);}],['ob3'],['ob4'],['drug'],['ob5'],['ob6'],['ob7']]],
 ['지도·매장',[['map3d'],['map2d'],['store'],['info_home'],['info_menu'],['info_review'],['info_photo'],['info_info']]],
 ['제보',[['rp_menu'],['rp_menu_mfg','메뉴 선택 · 매장 제조'],['rp_menu_pkg','메뉴 선택 · 완제품'],['rp_a'],['sw_a','감미료 선택 시트',()=>{tab('rp_a');setTimeout(()=>sheet('sw_a'),380);}],['rp_b'],['rp_confirm'],['rp_done']]],
 ['제품',[['prod_home'],['prod_typing'],['prod_search'],['prod_detail'],['prod_sheet']]],
 ['감미료 사전',[['dict'],['dict_ery'],['dict_x','사전 · 알룰로스',()=>{tab('dict');setTimeout(()=>openDict('알룰로스'),50);}],['dict_x2','사전 · 스테비아',()=>{tab('dict');setTimeout(()=>openDict('스테비아'),50);}],['dict_x3','사전 · 아스파탐',()=>{tab('dict');setTimeout(()=>openDict('아스파탐'),50);}]]],
 ['커뮤니티',[['comm'],['post'],['prof1','프로필 시트 · 달지 주민',()=>{tab('comm');setTimeout(()=>sheet('prof1'),380);}],['prof2','프로필 시트 · 제로러버',()=>{tab('comm');setTimeout(()=>sheet('prof2'),380);}],['write'],['village']]],
 ['미션·퀴즈',[['mission'],['q1'],['q1ok'],['q1no'],['q2'],['q2ok'],['q2no'],['q3'],['q3ok'],['q3no'],['points']]],
 ['뱃지',[['badges'],['badge_sheet','뱃지 상세 시트',()=>{tab('badges');setTimeout(()=>badgeInfo('first'),380);}],['p48','획득 팝업 · 첫 제보',()=>{tab('rp_done');setTimeout(()=>popup('p48'),380);}],['p47','획득 팝업 · 동네 지킴이',()=>{tab('mission');setTimeout(()=>popup('p47'),380);}],['p49','획득 팝업 · 퀴즈 박사',()=>{tab('q3ok');setTimeout(()=>popup('p49'),380);}],['p50','획득 팝업 · 단맛 탐정',()=>{tab('my_record');setTimeout(()=>popup('p50'),380);}]]],
 ['기록·내 정보',[['my_record'],['my_report'],['record_view'],['record_new'],['my_edit']]],
];
let REVIEWED=new Set();try{REVIEWED=new Set(JSON.parse(localStorage.getItem('dalz.reviewed')||'[]'));}catch(e){}
let navCur='',navLock=0;
function buildNav(){const host=document.getElementById('nav');if(!host)return;host.innerHTML='';
  const all=REVIEW.flatMap(g=>g[1].map(x=>x[0]));const done=all.filter(k=>REVIEWED.has(k)).length;
  const rv=document.createElement('div');rv.className='rv';
  const nm=navCur?((REVIEW.flatMap(g=>g[1]).find(x=>x[0]===navCur)||[])[1]||SCREENS[navCur]?.name||navCur):'';
  rv.innerHTML=`<span>검토 <b>${done}</b> / ${all.length}${nm?`<br><span style="color:#8b93a1">지금: ${nm}</span>`:''}</span>`;
  if(navCur){const b=document.createElement('button');const ok=REVIEWED.has(navCur);b.textContent=ok?'검토 완료 ✓':'검토 완료로 표시';if(ok)b.className='done';
    b.onclick=()=>{ok?REVIEWED.delete(navCur):REVIEWED.add(navCur);try{localStorage.setItem('dalz.reviewed',JSON.stringify([...REVIEWED]));}catch(e){}log('review',(ok?'검토 취소 ':'검토 완료 ')+navCur);buildNav();};rv.appendChild(b);}
  host.appendChild(rv);
  for(const [g,items] of REVIEW){const d=document.createElement('div');d.className='grp';const n=items.filter(x=>REVIEWED.has(x[0])).length;
    d.innerHTML=`<h3><span>${g}</span><span>${n}/${items.length}</span></h3><div class="chips"></div>`;const ch=d.querySelector('.chips');
    for(const [id,label,fn] of items){const b=document.createElement('button');b.textContent=label||(SCREENS[id]&&SCREENS[id].name)||id;b.title=id;
      b.className=(id===navCur?'cur ':'')+(REVIEWED.has(id)?'ok':'');
      b.onclick=()=>{log('jump',id);navCur=id;navLock=Date.now()+900;if(fn)fn();else tab(id);buildNav();};ch.appendChild(b);}
    host.appendChild(d);}
  const c=host.querySelector('button.cur');if(c&&!host._scrolled){host._scrolled=1;}}
(()=>{const tN=document.getElementById('tNav'),tL=document.getElementById('tLog'),nav=document.getElementById('nav'),lg=document.getElementById('log');if(!tN)return;
  const sw=n=>{tN.classList.toggle('on',n);tL.classList.toggle('on',!n);nav.hidden=!n;lg.hidden=n;};tN.onclick=()=>sw(true);tL.onclick=()=>sw(false);buildNav();})();
const _onMount0=onMount;onMount=function(id,dir){_onMount0(id,dir);if(Date.now()<navLock)return;const ids=REVIEW.flatMap(g=>g[1].map(x=>x[0]));if(ids.includes(id)&&navCur!==id){navCur=id;buildNav();}};
fetch('town/index.html').then(r=>r.ok?r.text():'').then(t=>{if(t.includes('id="town"')){TOWN_OK=true;SCREENS.map3d=TOWN_DEF;}}).catch(()=>{});
go(START,'fade');
/* warm the image cache in the background so screens open instantly */
setTimeout(()=>{const q=[...new Set(Object.values(SCREENS).flatMap(d=>[d.img,d.top&&d.top[0],d.bot&&d.bot[0]]).filter(Boolean))];let i=0;const nx=()=>{if(i>=q.length)return;const im=new Image();im.onload=im.onerror=()=>setTimeout(nx,60);im.src='assets/'+q[i++]+'.webp';};nx();nx();},2500);

/* 매장 사진 탭 필터: 전체 4 / 매장 2 / 메뉴 2 (Figma 5552:31119 칩 스타일) */
function photoFilter(c){
 const SRC=[[16,693,120],[141,693,120],[266,693,120],[16,818,120]],SLOT=[[16,693],[141,693],[266,693],[16,818]];
 const G=[['전체 4',[0,1,2,3],69],['매장 2',[0,1],68],['메뉴 2',[2,3],68]];
 cover(c.cnt,0,636,402,312);
 const grid=el('div','ov',Object.assign(box(0,690,402,256),{zIndex:7}));c.cnt.appendChild(grid);
 const row=el('div','ov',Object.assign(box(16,642,260,36),{display:'flex',gap:'6px',zIndex:7}));c.cnt.appendChild(row);
 const chips=G.map(([t,idx,w],i)=>{const ch=el('div','',{width:px(w),height:'36px',boxSizing:'border-box',borderRadius:'50px',border:'1px solid',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',letterSpacing:'-.2px',cursor:'pointer',transition:'background .15s,color .15s,border-color .15s'},t);
  ch.onclick=()=>{log('tap','사진 필터 '+t);sel(i);};row.appendChild(ch);return ch;});
 function sel(i){chips.forEach((ch,j)=>{const on=i===j;Object.assign(ch.style,{background:on?'#0d121c':'#fff',borderColor:on?'#0d121c':'#cdd5df',color:on?'#fff':'#cdd5df',fontWeight:on?'600':'500'});});
  grid.innerHTML='';G[i][1].forEach((k,n)=>{const [sx,sy,ss]=SRC[k];const [x,y]=SLOT[n],s=120,q=1;
   grid.appendChild(el('div','',Object.assign(box(x,y-690,s,s),{position:'absolute',background:`url(assets/s5.webp) ${-sx*q}px ${-sy*q}px/${402*q}px auto`,animation:'pfIn .22s ease'})));});}
 sel(0);
}
