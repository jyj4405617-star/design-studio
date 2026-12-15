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

/* ---------- 1215: 앱 사용 가이드 (스토리텔링) ---------- */
const IY=y=>y<370?y:y<384?370:y<572?y-14:y<585?558:y-27;
const IHS=a=>a.map(h=>{const n=h.slice();const y0=IY(n[1]),y1=IY(n[1]+n[3]);n[1]=y0;n[3]=Math.max(10,y1-y0);return n;});
const GSW={stevia:'스테비아',allulose:'알룰로스',erythritol:'에리스리톨',aspartame:'아스파탐'};
const GUIDE=[
 {all:true,col:'#0d121c',aura:'#21ccd1',title:'대체 감미료들의 마을<br>Dal: Z에 오신 걸 환영해요!',body:'저희는 제로·저당 식품 속에 숨어 있어요.<br>하나씩 알아 가면 나에게 맞는 단맛을 찾을 수 있어요.'},
 {k:'stevia',cat:'천연 감미료',col:'#00C2B5',aura:'#21ccd1',title:'저희는 식물에서 온<br>천연 감미료예요',body:'스테비아·감초추출물처럼 식물에서 얻은 단맛이에요.<br>설탕보다 수백 배 달고 열량은 거의 없어요.'},
 {k:'allulose',cat:'희소당',col:'#F5A800',aura:'#ff991f',title:'저희는 자연이 아껴 둔<br>단맛, 희소당이에요',body:'알룰로스·D-리보오스처럼 자연에 드문 당이에요.<br>설탕과 맛이 비슷하지만 혈당을 거의 올리지 않아요.'},
 {k:'erythritol',cat:'당알코올',col:'#FF427B',aura:'#ff4d80',title:'저희는 제로 간식의 단골,<br>당알코올이에요',body:'에리스리톨·자일리톨처럼 설탕보다 열량이 낮은 당이에요.<br>한 번에 많이 먹으면 배가 더부룩할 수 있어요.'},
 {k:'aspartame',cat:'합성 감미료',col:'#AF52DE',aura:'#8c6bf2',title:'저희는 조금만 넣어도<br>아주 단 합성 감미료예요',body:'아스파탐·수크랄로스처럼 화학적으로 만든 단맛이에요.<br>설탕보다 수백 배 달아 아주 조금만 넣어요.'},
 {all:true,end:true,col:'#0d121c',aura:'#21ccd1',title:'정답은 없어요,<br>나에게 맞는 단맛이 있을 뿐',body:'어떤 감미료가 잘 맞는지는 사람마다 달라요.<br>내 몸에 맞는 기준부터 함께 정해 볼까요?'}];
function guidePages(c){let i=0;const host=c.cnt;
  const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',zIndex:5,pointerEvents:'none'});sb.src='assets/statusbar.webp';host.appendChild(sb);
  const skip=text(host,300,62,82,'<div style="text-align:right;font-size:14px;font-weight:500;color:#8b95a1;padding:6px 0">건너뛰기</div>');skip.style.zIndex=6;
  hsEl(host,290,56,104,40,()=>{log('tap','앱 소개 건너뛰기 '+(i+1)+'/'+GUIDE.length);go('ob1');},'앱 소개 건너뛰기');const skipHs=host.querySelector('.hs[data-l="앱 소개 건너뛰기"]');host.style.userSelect='none';host.style.webkitUserSelect='none';
  const stage=el('div','ov',Object.assign(box(0,96,402,560),{overflow:'hidden'}));host.appendChild(stage);
  const dots=el('div','ov',Object.assign(box(0,688,402,10),{display:'flex',justifyContent:'center',gap:'6px'}));host.appendChild(dots);
  const btn=btnLabel(host,20,785,362,56,'다음',true,()=>next(1));
  const hint=el('div','ov',Object.assign(box(0,712,402,24),{display:'flex',justifyContent:'center',alignItems:'center',gap:'6px',fontSize:'15px',fontWeight:500,color:'#8b95a1',letterSpacing:'-.3px',transition:'opacity .3s',pointerEvents:'none'}),'');hint.style.display='none';host.appendChild(hint);
  const draw=(dir)=>{const g=GUIDE[i];
    const pg=el('div','gpage',{position:'absolute',left:0,top:0,width:'402px',height:'560px',animation:dir?`gIn${dir>0?'R':'L'} .42s cubic-bezier(.2,.8,.2,1) both`:'none'});
    const ALL=[['allulose',40,250,120,0],['aspartame',250,240,118,.6],['stevia',112,300,178,.3],['erythritol',262,380,96,.9]];
    pg.innerHTML=(g.all?`<div style="height:41px"></div>`:`<div style="height:41px;box-sizing:border-box;padding-top:14px;display:flex;justify-content:center;align-items:flex-start">${sprT(GSW[g.k])}</div>`)+`
     <div style="text-align:center;font-size:24px;font-weight:700;color:#0d121c;letter-spacing:-.6px;margin-top:14px;line-height:33px">${g.title}</div>
     <div style="text-align:center;font-size:15px;font-weight:500;color:#6b7684;letter-spacing:-.3px;line-height:23px;margin-top:10px">${g.body}</div>
     <div style="position:absolute;left:66px;top:205px;width:269px;height:269px;border-radius:50%;background:radial-gradient(circle,${g.aura}80 0%,${g.aura}33 45%,${g.aura}00 70%);filter:blur(16px);animation:gAura 2.4s ease-in-out infinite"></div>
     ${g.all?(g.end?[['stevia',30,300,128,0],['allulose',150,262,112,.4],['erythritol',262,300,110,.8],['aspartame',140,388,124,.2]]:ALL).map(([k,x,y,w,d])=>`<img src="assets/ch_${k}.webp" alt="" draggable="false" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px;object-fit:contain;animation:gFloat 2.4s ease-in-out ${d}s infinite">`).join(''):`<img src="assets/ch_${g.k}.webp" alt="" draggable="false" style="position:absolute;left:101px;top:280px;width:200px;height:200px;object-fit:contain;animation:gFloat 2.4s ease-in-out infinite">`}
     <div style="position:absolute;left:146px;top:498px;width:110px;height:12px;border-radius:50%;background:${g.aura}38;filter:blur(4px);animation:gShadow 2.4s ease-in-out infinite"></div>`;
    stage.querySelectorAll('.gpage').forEach(o=>{o.style.animation=`gOut${dir>0?'L':'R'} .3s ease both`;setTimeout(()=>o.remove(),300);});
    stage.appendChild(pg);
    dots.innerHTML=GUIDE.map((_,j)=>`<span style="height:6px;width:${j===i?18:6}px;border-radius:3px;background:${j===i?'#0d121c':'#d1d6db'};transition:width .25s"></span>`).join('');
    btn.textContent=i===GUIDE.length-1?'내 기준 만들러 가기':'다음';{const last=i===GUIDE.length-1;skip.style.visibility=last?'hidden':'';if(skipHs)skipHs.style.display=last?'none':'';}hint.style.opacity=i===0?1:0;log('intro',(i+1)+'/'+GUIDE.length+' '+(g.k||'all'));};
  const next=d=>{const n=i+d;if(n<0)return;if(n>=GUIDE.length){go('ob1');return;}i=n;draw(d);};
  // 화면 어디서든 좌우로 넘기기 (손가락을 따라 카드가 움직임)
  host.style.touchAction='pan-y';const sc=host.closest('.sc');if(sc)sc.style.touchAction='pan-y';
  let sx=null,sy=0,dx=0,lock=0;const cur=()=>stage.querySelector('.gpage:last-child');
  const start=(x,y)=>{sx=x;sy=y;dx=0;lock=0;const p=cur();if(p){p.style.animation='none';p.style.transition='none';}};
  const move=(x,y,ev)=>{if(sx==null)return;const ddx=(x-sx)/(SCALE||1),ddy=(y-sy)/(SCALE||1);if(!lock){if(Math.abs(ddx)>8&&Math.abs(ddx)>Math.abs(ddy))lock=1;else if(Math.abs(ddy)>10)lock=2;}
    if(lock===1){dx=ddx;const p=cur();if(p)p.style.transform=`translateX(${dx*(((i===0&&dx>0)||(i===GUIDE.length-1&&dx<0))?.25:.85)}px)`;if(ev&&ev.cancelable)ev.preventDefault();}};
  const end=()=>{if(sx==null)return;sx=null;const p=cur();if(lock===1&&Math.abs(dx)>45&&!(i===0&&dx>0)&&!(i===GUIDE.length-1&&dx<0)){next(dx<0?1:-1);}else if(p){p.style.transition='transform .25s cubic-bezier(.2,.8,.2,1)';p.style.transform='';}};
  host.addEventListener('touchstart',e=>{const t=e.touches[0];start(t.clientX,t.clientY);},{passive:true});
  host.addEventListener('touchmove',e=>{const t=e.touches[0];move(t.clientX,t.clientY,e);},{passive:false});
  host.addEventListener('touchend',end);host.addEventListener('touchcancel',end);
  host.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;start(e.clientX,e.clientY);});
  host.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;move(e.clientX,e.clientY);});
  host.addEventListener('pointerup',e=>{if(e.pointerType==='touch')return;end();});host.addEventListener('pointerleave',e=>{if(e.pointerType==='touch')return;end();});
  draw(0);}
/* 온보딩 작은 카테고리 제목: 성분 카테고리(당알코올)와 같은 16px SemiBold #0d121c */
function secLbl(c,L){for(const [y0,y1,t] of L){const m=(y0+y1+1)/2;cover(c.cnt,16,y0-6,250,y1-y0+13,'#fff',3);text(c.cnt,20,Math.round(m-11),300,`<div style="font-size:16px;line-height:22px;font-weight:600;color:#0d121c;letter-spacing:-.2px;white-space:nowrap">${t}</div>`).style.zIndex=4;}}
/* ---------- 1215: 감미료 계열 i 정보 (OB5·OB6) ---------- */
const CATINFO={polyol:['당알코올이란?','설탕보다 열량이 낮고 혈당을 덜 올려요.<br>많이 먹으면 배가 불편할 수 있어요.','에리스리톨 · 말티톨 · 자일리톨 등'],
 rare:['희소당이란?','자연에 아주 적게 있는 당이에요.<br>설탕과 맛이 비슷하고 혈당을 잘 올리지 않아요.','알룰로스 · D-리보오스 등'],
 natural:['천연 감미료란?','식물에서 얻은 감미료예요.<br>적은 양으로도 아주 달고 열량이 거의 없어요.','스테비아 · 감초추출물 등'],
 synthetic:['합성 감미료란?','화학적으로 만든 감미료예요.<br>설탕보다 수백 배 달아 아주 조금만 넣어요.','수크랄로스 · 아스파탐 등']};
function catInfo(c,list){let tip=null,curK='';
  const close=()=>{if(tip){tip.remove();tip=null;curK='';}};
  const ICS='<svg width="16" height="16" viewBox="0 0 16 16" style="display:block"><circle cx="8" cy="8" r="7.1" fill="none" stroke="#8b95a1" stroke-width="1.35"/><rect x="7.33" y="6.9" width="1.34" height="4.7" rx=".67" fill="#8b95a1"/><circle cx="8" cy="4.75" r=".88" fill="#8b95a1"/></svg>';
  for(const [x,y] of list){cover(c.cnt,x-1,y-1.5,19,19,'#fff',3);const ic=el('div','ov',Object.assign(box(x,y,16,16),{zIndex:4,pointerEvents:'none'}),ICS);c.cnt.appendChild(ic);}
  for(const [x,y,k] of list){hsEl(c.cnt,x-10,y-10,36,36,()=>{if(curK===k){close();return;}close();curK=k;const [t,d,ex]=CATINFO[k];
    tip=el('div','ov',Object.assign(box(20,y+30,320,10),{height:'auto',width:'max-content',maxWidth:'320px',zIndex:40,background:'#191f28',borderRadius:'14px',padding:'11px 14px 12px',boxShadow:'0 6px 18px rgba(0,0,0,.16)',animation:'tipIn .18s ease both'}),
     `<div style="position:absolute;left:${x-20+1}px;top:-7px;width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:8px solid #191f28"></div><div style="font-size:13px;font-weight:700;color:#fff;line-height:18px;letter-spacing:-.2px">${t}</div><div style="font-size:12px;font-weight:500;color:#b0b8c1;line-height:17px;margin-top:4px;letter-spacing:-.2px">${d}</div>`);
    tip.addEventListener('click',e=>{e.stopPropagation();close();});c.cnt.appendChild(tip);log('tap','i 정보 '+t);},'i 정보 '+k);}
  c.cnt.addEventListener('click',e=>{if(tip&&!e.target.closest('.hs'))close();});}

/* ---------- 1215: 제품 탐색 — 감미료 태그를 모두 표시하고, '기준에 맞는' 이유를 감미료로 명시 ---------- */
const PROD_TAGS={top:[[20,['말티톨']],[149,['말티톨']],[278,['수크랄로스','아세설팜칼륨']]],list:[[528,['알룰로스']],[603,['알룰로스','에리스리톨']],[679,['아스파탐','아세설팜칼륨']]]};
const josa=(w,a,b)=>{const k=w.charCodeAt(w.length-1)-0xAC00;return w+(k>=0&&k<11172&&k%28?a:b);};
function prodHomeTags(c){const av=[...S.avoid],pf=[...S.prefer];
  const line=av.length?`피하는 ${av.length>2?av.slice(0,2).join('·')+' 외':josa(av.slice(0,2).join('·'),'은','는')}${av.length>2?'는':''} 빼고 골랐어요 · 들어 있는 감미료를 확인하세요`:pf.length?`선호 감미료(${pf.slice(0,2).join('·')})가 들어 있는 제품을 먼저 보여드려요`:'제품마다 들어 있는 감미료를 태그로 확인하세요';
  cover(c.cnt,18,224,366,22,'#fff');text(c.cnt,20,226,362,`<div style="font-size:13px;color:#6b7684;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${line}</div>`);
  const SAFE=['알룰로스','에리스리톨','스테비아','자일리톨'].filter(n=>!S.avoid.has(n));const fix=l=>l.some(n=>S.avoid.has(n))?[[...S.prefer].find(n=>!S.avoid.has(n))||SAFE[0]]:l;const AVX='<span style="display:inline-flex;align-items:center;height:17px;padding:0 6px;border-radius:9px;background:#ff427b;color:#fff;font-size:10.5px;font-weight:700">피해요</span>';for(const [x,list] of PROD_TAGS.top){const bad=list.some(n=>S.avoid.has(n));if(bad){const cv=cover(c.cnt,x-3,262,118,186,'#fff',9);cv.addEventListener('click',e=>{e.stopPropagation();toast('피하는 감미료가 들어 있어 추천에서 뺐어요');});cv.innerHTML=`<div style="margin:3px;height:100px;border-radius:14px;background:#f2f4f6;display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#b0b8c1" stroke-width="2"/><path d="M6 18L18 6" stroke="#b0b8c1" stroke-width="2"/></svg></div><div style="font-size:12.5px;line-height:1.45;color:#8b95a1;margin:10px 4px 0">피하는 ${josa(list.filter(n=>S.avoid.has(n)).join('·'),'이','가')} 들어 있어 추천에서 뺐어요</div>`;continue;}const t=text(c.cnt,x+7,342,104,`<div style="display:flex"><span style="display:inline-flex;border-radius:11px;background:#fff;box-shadow:0 1px 4px rgba(13,18,28,.10)">${list.slice(0,1).map(n=>sprT(n,true)).join('')}</span></div>`);t.style.zIndex=3;}
  for(const [y,list] of PROD_TAGS.list){const bad=list.some(n=>S.avoid.has(n));const cy=y+(y===528?32:33)+10;cover(c.cnt,370,cy-12,18,24,'#fff',3);text(c.cnt,374,cy-6,8,'<svg width="7" height="12" viewBox="0 0 7 12" style="display:block"><path d="M1 1l5 5-5 5" fill="none" stroke="#9aa4b2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>').style.zIndex=3;const t=text(c.cnt,196,cy-12.5,160,`<div style="display:flex;gap:4px;justify-content:flex-end;flex-wrap:wrap">${bad?AVX:''}${list.slice(0,1).map(n=>sprT(n)).join('')}</div>`);t.style.zIndex=3;}}

/* community revisions (TA 1215) */
const SWTAG=(n,on)=>{const col=on?(SW[n]||['#8b95a1'])[0]:'#b0b8c1';return `<span style="display:inline-flex;align-items:center;gap:4px;height:27px;padding:0 8px;border-radius:14px;border:1.3px solid ${on?col:'#d1d6db'};background:#fff;font-size:12px;font-weight:600;color:${on?col:'#8b95a1'};white-space:nowrap"><svg width="10" height="10" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','sq'])[1]]||SHP.sq}" fill="${col}"/></svg>${n}</span>`;};
const POST1={t:'제로베이커리 연남점 감미료 정보 등록',b:'제로베이커리 연남점의 감미료 정보가 달지에 등록됐대요! 저당 바닐라 라떼에는 스테비아가 들어간다고 해요. 메뉴판 사진도 함께 올려요.',store:'제로베이커리 연남점'};
const QPOSTS=[{n:'연남 주민',t:'3시간 전 · 궁금해요',ti:'연남동에 알룰로스 쓰는 카페 있나요?',b:'라떼에 시럽 대신 알룰로스 넣어주는 곳을 찾고 있어요. 다녀오신 분 계신가요?',tag:'알룰로스',a:4},{n:'제로러버',t:'어제 · 궁금해요',ti:'에리스리톨 많이 먹으면 배 아픈 거 맞나요?',b:'제로 아이스크림 한 통 먹고 속이 더부룩했는데 저만 그런가요?',tag:'에리스리톨',a:7}];

/* 정보 공유: 검색·정렬 결과 목록 (원본 카드 이미지를 잘라 순서만 바꿔 보여 줌) */
const INFOP=[{k:1,t:POST1.t+POST1.b+POST1.store,tag:'스테비아',lk:12,cm:3,ok:0,y:838,h:398},{k:2,t:'제로 젤리 먹고 더부룩했어요 말티톨이 들어간 제품이었는데 반 봉지 먹고 배가 불편했어요. 제로러버',tag:'말티톨',lk:24,cm:9,ok:1,y:1272,h:190}];
function infoList(c,host,add,F,q,SO){let L=INFOP.filter(p=>(F==='전체'||p.tag===F)&&(!q||p.t.toLowerCase().includes(q.toLowerCase())));
 if(SO==='인기순')L.sort((a,b)=>b.lk-a.lk);else if(SO==='댓글 많은 순')L.sort((a,b)=>b.cm-a.cm);else if(SO==='검수 완료 먼저')L.sort((a,b)=>b.ok-a.ok);
 const o=add(cover(host,0,822,402,838,'#f4f6f9',10));o.style.overflow='hidden';
 if(q){o.insertAdjacentHTML('beforeend',`<div style="padding:14px 20px 0;font-size:14px;color:#6b7684;font-weight:600">‘${q.replace(/</g,'&lt;')}’ 검색 결과 <b style="color:#191f28">${L.length}</b>개</div>`);}
 if(!L.length){o.insertAdjacentHTML('beforeend',`<div style="padding:60px 0;text-align:center;color:#8b95a1;font-size:15px;line-height:1.6">${q?'검색 결과가 없어요':F+' 관련 정보 공유 글이 아직 없어요'}<br><span style="font-size:13px">다른 단어로 찾아보거나 처음으로 공유해 보세요</span></div>`);return;}
 L.forEach((p,i)=>{const d=el('div','',{position:'relative',width:'370px',height:p.h+'px',margin:(i?16:12)+'px 16px 0',borderRadius:'20px',overflow:'hidden',background:`url(assets/s59.webp) -16px -${p.y}px/402px auto no-repeat`,cursor:'pointer'});
  if(p.k===1){d.innerHTML=`<div style="position:absolute;left:14px;top:50px;width:345px;height:104px;background:#fff"></div><div style="position:absolute;left:18px;top:55px;width:334px"><div style="font-size:17px;font-weight:700;line-height:22px;color:#0d121c">${POST1.t}</div><div style="font-size:14px;line-height:21px;color:#4e5968;margin-top:9px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${POST1.b}</div></div><div style="position:absolute;left:28px;top:319px;width:24px;height:22px;background:#f8fafc"></div><svg style="position:absolute;left:30px;top:320px" width="20" height="20" viewBox="0 0 24 24"><path d="M12 22s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12z" fill="#ff427b"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg><div style="position:absolute;left:56px;top:316px;width:240px;height:28px;background:#f8fafc"></div><div style="position:absolute;left:58px;top:320px;font-size:15px;font-weight:600;color:#191f28">${POST1.store}</div>`;}
  d.addEventListener('click',e=>{e.stopPropagation();const r=d.getBoundingClientRect(),k=SCALE||1;if((e.clientY-r.top)/k<52&&(e.clientX-r.left)/k<120){sheet(p.k===1?'prof1':'prof2');return;}log('tap','게시글 '+p.k);go('post');});o.appendChild(d);});}

function profInit(c,k,nm){if(k==='p1'){cover(c.cnt,33,296,340,47,'#fff',6);[['제로카페 연남점 · 감미료 정보 등록',297],['제로베이커리 연남점 · 메뉴 사진 추가',323.5]].forEach(([t,y])=>{text(c.cnt,34,y,330,`<div style="font-size:15px;line-height:20px;color:#4c515a">${t}</div>`).style.zIndex=7;});}
 const paint=()=>{c.cnt.querySelectorAll('.fbtn').forEach(e=>e.remove());const on=!!S.follow[k];const b=el('div','chip fbtn',Object.assign(box(205,365,177,51),{height:'51px',borderRadius:'14px',fontSize:'16px',fontWeight:700,background:on?'#f2f4f6':'#0d121c',color:on?'#4e5968':'#fff',zIndex:8,transition:'background .2s,color .2s'}),on?'<svg width="16" height="16" viewBox="0 0 24 24" style="margin-right:4px"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#4e5968" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>팔로잉':'팔로우');
  b.addEventListener('click',e=>{e.stopPropagation();S.follow[k]=!on;log('tap',(on?'언팔로우 ':'팔로우 ')+nm);toast(!on?nm+'님을 팔로우했어요':'팔로우를 취소했어요');paint();});c.cnt.appendChild(b);};paint();}
function commTabs(c){const host=c.cnt;host.querySelectorAll('.cmx').forEach(e=>e.remove());const tabQ=S.commTab==='q';
  const add=(e)=>{e.classList.add('cmx');return e;};
  add(cover(host,0,598,402,66,'#fff',7));
  ['정보 공유','궁금해요'].forEach((t,i)=>{const on=(i===1)===tabQ;const b=add(el('div','ov',Object.assign(box(i*201,602,201,58),{display:'flex',alignItems:'center',justifyContent:'center',fontSize:'17px',fontWeight:on?700:500,color:on?'#0d121c':'#a0a8b3',cursor:'pointer',zIndex:9}),t));b.addEventListener('click',e=>{e.stopPropagation();S.commTab=i?'q':'i';S.commF='전체';log('tap','커뮤니티 탭 '+t);commTabs(c);});host.appendChild(b);});
  host.appendChild(add(el('div','ov',Object.assign(box(tabQ?239:52,654,110,3),{background:'#0d121c',zIndex:9,transition:'left .25s'}))));
  add(cover(host,16,682,386,40,'#fff',7));const F=S.commF||'전체',SO=S.commSort||'최신순';
  const SOL={'최신순':'최신순','인기순':'인기순','댓글 많은 순':'댓글순','검수 완료 먼저':'검수완료'};const so=add(el('div','ov',Object.assign(box(312,686,62,30),{display:'flex',alignItems:'center',justifyContent:'flex-end',gap:'2px',fontSize:'12px',letterSpacing:'-.3px',fontWeight:600,color:'#4e5968',cursor:'pointer',zIndex:9,whiteSpace:'nowrap'}),`${SOL[SO]||SO}<svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="#4e5968" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`));
  so.addEventListener('click',e=>{e.stopPropagation();host.querySelectorAll('.cmsort').forEach(x=>x.remove());const m=add(el('div','ov cmsort',Object.assign(box(262,718,124,4*42+8),{background:'#fff',borderRadius:'14px',boxShadow:'0 8px 24px rgba(13,18,28,.16)',padding:'4px 0',zIndex:40})));
    m.innerHTML=['최신순','인기순','댓글 많은 순','검수 완료 먼저'].map(o=>`<div data-s="${o}" style="height:42px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:14px;font-weight:${o===SO?700:500};color:${o===SO?'#191f28':'#6b7684'};cursor:pointer">${o}${o===SO?'<svg width="14" height="14" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#ff427b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</div>`).join('');host.appendChild(m);
    m.addEventListener('click',ev=>{ev.stopPropagation();const t=ev.target.closest('[data-s]');if(!t)return;S.commSort=t.dataset.s;log('tap','정렬 '+S.commSort);commTabs(c);});
    setTimeout(()=>{const off=ev=>{if(!m.contains(ev.target)){m.remove();document.removeEventListener('click',off,true);}};document.addEventListener('click',off,true);},0);});
  host.appendChild(so);
  const row=add(el('div','ov',Object.assign(box(26,689,268,25),{display:'flex',gap:'4px',alignItems:'center',zIndex:9})));host.appendChild(row);
  const CI={'알룰로스':['#ffcf3e','<path d="M12 1c2.6 0 3 3.6 4.4 5.3C18 8 23 8.7 23 12s-5 4-6.6 5.7C15 19.4 14.6 23 12 23s-3-3.6-4.4-5.3C6 16 1 15.3 1 12s5-4 6.6-5.7C9 4.6 9.4 1 12 1z"/>'],'스테비아':['#00dccd','<circle cx="7.3" cy="7.3" r="5.3"/><circle cx="16.7" cy="7.3" r="5.3"/><circle cx="7.3" cy="16.7" r="5.3"/><circle cx="16.7" cy="16.7" r="5.3"/><rect x="7" y="7" width="10" height="10"/>'],'에리스리톨':['#ff427b','<path d="M12 1.6l9.4 5.3v10.2L12 22.4l-9.4-5.3V6.9z" stroke-linejoin="round" stroke-width="1.4"/>']};
  ['전체','알룰로스','스테비아','에리스리톨'].forEach(n=>{const on=F===n,[col,ic]=CI[n]||['#0d121c',''];const ch=el('div','',{cursor:'pointer',flex:'none'},
   n==='전체'?`<span style="display:inline-flex;align-items:center;justify-content:center;height:25px;padding:0 11px;letter-spacing:-.2px;border-radius:13px;box-sizing:border-box;background:${on?'#0d121c':'#fff'};border:1.2px solid ${on?'#0d121c':'#d1d6db'};color:${on?'#fff':'#4e5968'};font-size:11.5px;font-weight:700">전체</span>`
   :`<span style="display:inline-flex;align-items:center;gap:4px;height:25px;padding:0 8px 0 7px;letter-spacing:-.2px;border-radius:13px;box-sizing:border-box;background:${on?col:'#fff'};border:1.2px solid ${col};color:${on?'#fff':col};font-size:11.5px;font-weight:700;white-space:nowrap"><svg width="11" height="11" viewBox="0 0 24 24" fill="${on?'#fff':col}" stroke="${on?'#fff':col}" stroke-width="0">${ic}</svg>${n}</span>`);
   ch.addEventListener('click',e=>{e.stopPropagation();S.commF=n;log('tap','필터 '+n);commTabs(c);});row.appendChild(ch);});
  add(cover(host,0,736,402,80,'#f4f6f9',7));
  const sb=add(el('div','ov',Object.assign(box(16,748,370,50),{background:'#fff',borderRadius:'25px',border:'1px solid #e5e8eb',display:'flex',alignItems:'center',gap:'8px',padding:'0 18px',boxSizing:'border-box',zIndex:9}),'<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="7" stroke="#8b95a1" stroke-width="2.2"/><path d="M16 16l5 5" stroke="#8b95a1" stroke-width="2.2" stroke-linecap="round"/></svg>'));host.appendChild(sb);
  const inp=el('input','',{border:'none',outline:'none',flex:1,fontSize:'15px',background:'transparent',fontFamily:'inherit',color:'#191f28'});inp.placeholder=(tabQ?'궁금해요':'정보 공유')+' 게시물 검색';inp.value=S.commQ||'';
  inp.addEventListener('click',e=>e.stopPropagation());let qt=0;const run=()=>{S.commQ=inp.value.trim();S._cqFocus=1;commTabs(c);};inp.addEventListener('input',()=>{clearTimeout(qt);qt=setTimeout(run,260);});inp.addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(qt);log('search','커뮤니티 '+inp.value.trim());S._cqFocus=0;run();inp.blur();}});sb.appendChild(inp);
  if(inp.value){const x=el('div','',{width:'22px',height:'22px',borderRadius:'50%',background:'#c5cbd3',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',flex:'none'},'<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2l6 6M8 2l-6 6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>');x.addEventListener('click',e=>{e.stopPropagation();S.commQ='';commTabs(c);});sb.appendChild(x);}
  if(S._cqFocus){S._cqFocus=0;setTimeout(()=>{inp.focus();const L=inp.value.length;try{inp.setSelectionRange(L,L);}catch(_){}},0);}
  const q=(S.commQ||'').trim();
  // info-share feed: rewrite post 1 copy
  add(cover(host,44,1157,24,22,'#f8fafc',8));host.appendChild(add(el('div','ov',Object.assign(box(46,1158,20,20),{zIndex:9,pointerEvents:'none'}),'<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 22s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12z" fill="#ff427b"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>')));
  if(!tabQ&&(q||SO!=='최신순')){infoList(c,host,add,F,q,SO);}
  else if(!tabQ){add(cover(host,30,888,345,104,'#fff',7));add(text(host,34,893,334,`<div style="font-size:17px;font-weight:700;line-height:22px;color:#0d121c">${POST1.t}</div><div style="font-size:14px;line-height:21px;color:#4e5968;margin-top:9px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden">${POST1.b}</div>`));
    add(cover(host,72,1154,240,28,'#f8fafc',7));add(text(host,74,1158,240,`<div style="font-size:15px;font-weight:600;color:#191f28">${POST1.store}</div>`));
    const hide2=F!=='전체'&&F!=='스테비아'&&F!=='말티톨', hide1=F!=='전체'&&F!=='스테비아';
    const miss=(q&&!(POST1.t+POST1.b).includes(q));
    if(F==='알룰로스'||F==='에리스리톨'||miss){const o=add(cover(host,0,822,402,838,'#f4f6f9',10));o.innerHTML=`<div style="padding:60px 0;text-align:center;color:#8b95a1;font-size:15px;line-height:1.6">${q?`‘${q}’ 검색 결과가 없어요`:F+' 관련 정보 공유 글이 아직 없어요'}<br><span style="font-size:13px">처음으로 정보를 공유해 보세요</span></div>`;}
    else if(F==='스테비아'){add(cover(host,0,1255,402,405,'#f4f6f9',10));}
  } else {const list=QPOSTS.filter(p=>(F==='전체'||p.tag===F)&&(!q||(p.ti+p.b).includes(q)));if(SO!=='최신순')list.sort((x,y)=>y.a-x.a);const o=add(cover(host,0,822,402,838,'#f4f6f9',10));
    o.innerHTML=list.length?list.map((p,i)=>`<div data-i="${i}" style="margin:${i?12:10}px 16px 0;background:#fff;border-radius:20px;padding:18px;cursor:pointer"><div style="display:flex;align-items:center;gap:10px">${peekAv(USER_CH[p.n]||'rare',40)}<div><div style="font-size:14px;font-weight:600;color:#0d121c">${p.n}</div><div style="font-size:12px;color:#8b95a1;margin-top:1px">${p.t}</div></div><div style="margin-left:auto;font-size:12px;font-weight:600;color:#4e5968;background:#f2f4f6;border-radius:11px;padding:5px 10px">답변 ${p.a}</div></div><div style="font-size:17px;font-weight:700;line-height:22px;color:#0d121c;margin:14px 0 8px"><span style="color:#ff427b">Q.</span> ${p.ti}</div><div style="font-size:14px;line-height:21px;color:#4e5968">${p.b}</div><div style="margin-top:12px">${SWTAG(p.tag,true)}</div></div>`).join(''):`<div style="padding:60px 0;text-align:center;color:#8b95a1;font-size:15px">${q?`‘${q}’ 검색 결과가 없어요`:'아직 올라온 질문이 없어요'}</div>`;
    o.querySelectorAll('[data-i]').forEach(d=>d.addEventListener('click',e=>{e.stopPropagation();log('tap','질문 글');toast('답변을 남기면 포인트를 받을 수 있어요');}));}
}
function postRev(c){cover(c.ft,130,60,142,32,'#f4f6f9',7);text(c.ft,0,66,402,'<div style="text-align:center;font-size:17px;font-weight:600;color:#191f28">정보 공유</div>');
  cover(c.cnt,30,178,345,118,'#fff',6);text(c.cnt,34,180,334,`<div style="font-size:21px;font-weight:700;letter-spacing:-.5px;color:#191f28">${POST1.t}</div><div style="font-size:16px;line-height:1.55;color:#333d4b;margin-top:14px">${POST1.b}</div>`);
  cover(c.cnt,100,628,230,24,'#fff',6);text(c.cnt,102,630,230,`<div style="font-size:16px;font-weight:700;color:#191f28">${POST1.store}</div>`);
  cover(c.cnt,280,722,96,26,'#fff',6);text(c.cnt,200,725,168,'<div style="text-align:right;font-size:14px;font-weight:700;color:#191f28">2 / 3 · 검수 중</div>');
  cover(c.cnt,30,748,345,18,'#fff',6);const bar=el('div','ov',Object.assign(box(34,752,334,9),{borderRadius:'5px',background:'#e5e8eb',overflow:'hidden'}),'<div style="width:66.7%;height:100%;border-radius:5px;background:linear-gradient(90deg,#4e5968,#0d121c)"></div>');c.cnt.appendChild(bar);
  cover(c.cnt,30,770,345,32,'#fff',6);text(c.cnt,34,772,334,`<div style="display:flex;align-items:center;gap:8px"><span style="display:flex">${peekAv('natural',28,'box-shadow:0 0 0 2px #fff')}${peekAv('synthetic',28,'box-shadow:0 0 0 2px #fff;margin-left:-8px')}</span><span style="font-size:13px;color:#4e5968">스테비아러, 연남 주민 님이 확인했어요</span></div>`);}

/* 페이지 첫 방문 가이드 (코치마크) — 피그마 '가이드 · 지도/제품/커뮤니티/기록 (수정본)' */
const GUIDES={
 map3d:{wait:1600,steps:[[12,58,378,52,'매장·메뉴를 검색해요','검색하면 매장 위치가 먼저, 제품은 아래에 보여요','26px'],[10,118,94,40,'대체당으로 골라보기','원하는 감미료를 고르면 그 감미료를 쓰는 매장만 보여요','20px'],[()=>townRect('686520677'),0,0,0,'색으로 감미료를 발견해요!','매장에서 가장 많이 사용되는 감미료의 색으로 건물이 표현돼요.'],[()=>townRect('white'),0,0,0,'하얀 건물에 색을 입혀요!','아직 감미료 정보가 없는 매장이에요. 여러분의 제보로 건물을 채워 보세요.']]},
 prod_home:{wait:500,steps:[[16,116,370,52,'제품을 검색해요','궁금한 제품에 어떤 감미료가 들었는지 찾아봐요','26px'],[12,190,378,230,'내 기준에 맞는 제품','선호 감미료가 들어 있고 피하는 감미료는 없는 제품이에요']]},
 comm:{wait:500,steps:[[14,112,374,202,'나의 마을','제보하고 기록할수록 마을에 매장과 캐릭터가 늘어나요'],[14,330,374,98,'사전 · 뱃지 · 미션 · 포인트','감미료를 알아보고 미션을 하며 포인트를 모아요'],[14,600,374,62,'정보 공유 · 궁금해요','다른 주민이 올린 감미료 정보를 보고 궁금한 걸 물어봐요']]},
 my_record:{wait:500,steps:[[14,222,374,400,'날짜별 섭취 기록','먹은 음식과 감미료, 몸의 반응을 날짜별로 남겨요'],[328,-162,64,64,'+ 버튼으로 새 기록','매장명 → 메뉴 → 감미료 순서로 빠르게 기록해요','50%'],[204,154,184,42,'리포트','어떤 감미료를 얼마나 먹었고 몸이 어땠는지 모아 보여줘요']]}};
S._guided=S._guided||new Set();
function townRect(id){try{const f=document.querySelector('#phone iframe');const t=f&&f.contentWindow.zeroTown&&f.contentWindow.zeroTown.town3d;if(!t||!t.rectOf)return null;
  const bid=id==='white'?t.whiteNear('686520677'):id;if(!bid)return null;const r=t.rectOf(bid);if(!r||r.w<8)return null;const fr=f.getBoundingClientRect(),pr=phone.getBoundingClientRect(),z=pr.width/402||1;
  const ox=(fr.left-pr.left)/z,oy=(fr.top-pr.top)/z,p=10;let x=Math.max(8,r.x+ox-p),y=Math.max(60,r.y+oy-p),w=Math.min(386-x,r.w+2*p),h=Math.min(PH-200-y,r.h+2*p);return w>20&&h>20?{x,y,w,h}:null;}catch(e){return null;}}
function maybeGuide(id){const G=GUIDES[id];if(!G||S._guided.has(id)||S.noGuide)return;S._guided.add(id);setTimeout(()=>{if(cur()&&cur().id===id)coach(id,0);},G.wait);}
function coach(id,k){document.querySelectorAll('.coach').forEach(e=>e.remove());const G=GUIDES[id],st=G.steps[k];if(!st)return;let [x,y,w,h,ti,bd,rad]=st;if(typeof x==='function'){const r=x();if(r){x=r.x;y=r.y;w=r.w;h=r.h;}else{x=null;y=330;}}if(y<0)y=PH+y;
  const wrap=el('div','coach',{position:'absolute',left:0,top:0,width:'402px',height:PH+'px',zIndex:120,animation:'tipIn .25s ease-out'});
  if(x!=null){wrap.appendChild(el('div','',Object.assign(box(x,y,w,h),{position:'absolute',borderRadius:rad||'18px',boxShadow:'0 0 0 2000px rgba(13,18,28,.62)',outline:'2px dashed rgba(255,255,255,.95)',outlineOffset:'2px',transition:'all .3s'})));}
  else wrap.style.background='rgba(13,18,28,.62)';
  const below=x==null?false:(y+h+150<PH);const ty=x==null?y:below?y+h+14:Math.max(70,y-142);
  const n=G.steps.length,last=k===n-1;
  const card=el('div','',Object.assign(box(20,ty,302,0),{position:'absolute',height:'auto',background:'#fff',borderRadius:'20px',padding:'16px 18px 14px',boxSizing:'border-box',boxShadow:'0 10px 30px rgba(0,0,0,.18)'}),
   `<div style="display:flex;gap:10px"><span style="flex:none;width:22px;height:22px;border-radius:50%;background:#1dc7b8;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px">${k+1}</span><div><div style="font-size:16.5px;font-weight:800;color:#191f28">${ti}</div><div style="font-size:14px;line-height:1.5;color:#6b7684;margin-top:6px">${bd}</div><div style="display:flex;align-items:center;gap:12px;margin-top:10px"><span style="font-size:13px;color:#8b95a1">${k+1} / ${n}</span><span class="cnext" style="font-size:14px;font-weight:800;color:#191f28;cursor:pointer;padding:4px 0">${last?'시작하기 ›':'다음 ›'}</span></div></div></div>`);
  if(x!=null&&x>200)card.style.left='80px';
  wrap.appendChild(card);
  const cl=el('div','',Object.assign(box(286,62,104,32),{position:'absolute',display:'flex',alignItems:'center',justifyContent:'flex-end',gap:'5px',color:'#fff',fontSize:'14px',fontWeight:700,cursor:'pointer'}),'가이드 닫기 <svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>');
  if(x!=null&&y<130){cl.style.top=(PH-150)+'px';cl.style.left='0';cl.style.width='402px';cl.style.justifyContent='center';}
  cl.addEventListener('click',e=>{e.stopPropagation();log('tap','가이드 닫기 '+id);wrap.remove();});
  card.querySelector('.cnext').addEventListener('click',e=>{e.stopPropagation();log('tap','가이드 '+(k+2));if(last)wrap.remove();else coach(id,k+1);});
  wrap.addEventListener('click',e=>e.stopPropagation());wrap.appendChild(cl);phone.appendChild(wrap);log('guide',id+' '+(k+1));}

/* 스크롤 안내: 아래 내용이 더 있을 때 고정 버튼 위로 흐림 + '아래로 더 있어요' 안내 */
function scrollHint(c,botH){if(!c.sc||!c.s)return;const fade=el('div','',{position:'absolute',left:0,width:'402px',height:'56px',bottom:botH+'px',background:'linear-gradient(to bottom,rgba(255,255,255,0),#fff 92%)',pointerEvents:'none',zIndex:19,transition:'opacity .25s'});
  const pill=el('div','',{position:'absolute',left:0,width:'402px',bottom:(botH+10)+'px',textAlign:'center',pointerEvents:'none',zIndex:21,transition:'opacity .25s'},'<span style="display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:16px;background:#0d121c;color:#fff;font-size:12.5px;font-weight:600;box-shadow:0 4px 12px rgba(13,18,28,.18);animation:hintBob 1.4s ease-in-out infinite">아래에 더 있어요<svg width="11" height="11" viewBox="0 0 12 12"><path d="M2 4l4 4 4-4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>');
  c.s.append(fade,pill);const upd=()=>{const left=c.sc.scrollHeight-c.sc.clientHeight-c.sc.scrollTop;fade.style.opacity=left>8?1:0;pill.style.opacity=c.sc.scrollTop<40&&left>40?1:0;};c.sc.addEventListener('scroll',upd,{passive:true});[60,400,1200].forEach(t=>setTimeout(upd,t));}

/* 제보 · 감미료 입력 (HTML로 다시 구성: 토글 on/off, 확인경로, 사진 첨부, 날짜 변경) */
const REP_ROUTES=['메뉴판·원재료표·매장 내 부착물','제품 포장지·성분표','매장 직원에게 확인','제조사 공식 문의','기타'];
function rpPick(k){const sel=[...(S.menuSel||[])].map(x=>RPM.find(m=>m[0]===x)).filter(Boolean);const m=k==='a'?sel[0]:k==='b'?sel[1]:null;return m?{n:m[1],d:m[2],img:'assets/rpm_'+m[3]+'.webp'}:null;}
function repForm(c,k,pk,pname,pdesc,dd,dt){const PP=k!=='p'?rpPick(k):null;if(PP){pname=PP.n;pdesc=PP.d;}const R=S.rep;const tk='t'+k;if(R[tk]==null)R[tk]=false;R.ph=R.ph||{};if(!R.ph[k])R.ph[k]=['assets/rp_att_'+k+'.webp'];R.dd=R.dd||{};if(!R.dd[k])R.dd[k]=[dd,dt];
 const on=R[tk],list=R[k],step=k==='a'?2:2;c.cnt.innerHTML='';c.cnt.style.background='#f8fafc';
 const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',zIndex:5,pointerEvents:'none'});sb.src='assets/statusbar.webp';c.cnt.appendChild(sb);
 const top=el('div','ov',Object.assign(box(0,52,402,52),{display:'flex',alignItems:'center',justifyContent:'center',zIndex:6}),`<div class="bk" style="position:absolute;left:8px;top:4px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="13" height="22" viewBox="0 0 13 22"><path d="M11 2L2.5 11l8.5 9" fill="none" stroke="#0d121c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div style="font-size:16px;font-weight:500;color:#0d121c">${S._rpKind==='prod'?'제품 제보':'제로베이커리 연남점'}</div>`);c.cnt.appendChild(top);top.querySelector('.bk').addEventListener('click',e=>{e.stopPropagation();back();});
 const f=el('div','ov',Object.assign(box(0,112,402,0),{height:'auto',padding:'0 20px',boxSizing:'border-box'}));c.cnt.appendChild(f);
 const tags=list.map(n=>sprT(n)||recTag(n)).join('');
 const radio=on2=>on2?'<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="10" fill="#0d121c"/><path d="M5.8 10.3l2.8 2.7 5.6-5.8" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9.2" fill="#fff" stroke="#c9d0d9" stroke-width="1.4"/></svg>';
 const sec=(inner,last)=>`<div style="padding:18px 16px;${last?'':'border-bottom:1px solid #f2f4f6'}">${inner}</div>`;const sec2=inner=>`<div style="min-height:72px;box-sizing:border-box;padding:15px 16px;border-bottom:1px solid #f2f4f6;display:flex;flex-direction:column;justify-content:center">${inner}</div>`;
 const lab=t=>`<div style="font-size:16px;font-weight:500;color:#0d121c">${t}</div>`;
 const etc=R['e'+k]||'';
 f.innerHTML=`<div style="display:flex;gap:8px;margin:8px 0 0">${[0,1,2].map(i=>`<i style="flex:1;height:5px;border-radius:2.5px;background:${i<=1?'#0d121c':'#cdd5df'}"></i>`).join('')}</div>
  <div style="font-size:24px;font-weight:700;color:#0d121c;letter-spacing:-.4px;margin:40px 0 16px">어떤 감미료를 확인했나요?</div>
  <div style="display:flex;align-items:center;gap:16px;background:#fff;border-radius:18px;padding:14px"><img src="${k==='p'?'assets/'+PRODS[S._pd].img+'.webp':(PP?PP.img:'assets/rp_prod_'+k+'.webp')}" style="width:76px;height:76px;border-radius:14px;flex:none;object-fit:${k==='p'?'contain;background:#f6f7f9':'cover'}"><div><div style="font-size:18px;font-weight:700;color:#0d121c;letter-spacing:-.36px">${pname}</div><div style="font-size:13px;font-weight:500;line-height:18px;color:#697586;margin-top:8px">${pdesc}</div></div></div>
  <div style="background:#fff;border-radius:18px;margin-top:42px;overflow:hidden">
   <div data-act="tg" style="display:flex;align-items:center;justify-content:space-between;height:72px;box-sizing:border-box;padding:0 16px;border-bottom:1px solid #f2f4f6;cursor:pointer"><div style="display:flex;align-items:center;gap:5px">${lab('대체감미료가 첨가된 제품')}<span data-act="tgi" style="display:block;padding:6px;margin:-6px;cursor:pointer;position:relative;top:-.5px"><svg width="16" height="16" viewBox="0 0 16 16" style="display:block"><circle cx="8" cy="8" r="7.1" fill="none" stroke="#8b95a1" stroke-width="1.35"/><rect x="7.33" y="6.9" width="1.34" height="4.7" rx=".67" fill="#8b95a1"/><circle cx="8" cy="4.75" r=".88" fill="#8b95a1"/></svg></span></div><span style="position:relative;display:block;flex:none;width:42px;height:25px;border-radius:13px;background:${on?'#0d121c':'#e5e8eb'};transition:background .2s"><span style="position:absolute;top:2px;left:${on?19:2}px;width:21px;height:21px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.18);transition:left .2s"></span></span></div>
   ${R._tip?`<div data-act="tgi" style="margin:10px 12px 2px;background:#191f28;border-radius:14px;padding:12px 15px 13px;cursor:pointer;position:relative"><i style="position:absolute;left:188px;top:-6px;border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:7px solid #191f28"></i><div style="font-size:13.5px;font-weight:700;color:#fff">첨가된 제품</div><div style="font-size:13px;color:#d1d6db;line-height:19px;margin-top:2px">설탕 대신 스테비아·에리스리톨 같은 대체감미료로<br>단맛을 낸 제품이에요.</div><div style="font-size:13.5px;font-weight:700;color:#fff;margin-top:9px">첨가되지 않은 제품</div><div style="font-size:13px;color:#d1d6db;line-height:19px;margin-top:2px">설탕·꿀 같은 일반 당으로 단맛을 낸 제품이에요.</div></div>`:''}
   ${sec2(lab('첨가된 대체 감미료')+(on?`<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px">${tags}<span data-act="add" style="display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:13px;border:1px dashed #cfd6df;color:#b0b8c1;font-size:13px;cursor:pointer">+ 성분 추가</span></div>`:'<div style="font-size:14px;color:#697586;margin-top:6px">대체감미료가 없는 제품으로 제보해요</div>'))}
   ${sec(lab('확인경로')+`<div style="margin-top:10px">${REP_ROUTES.map(p=>{const sel=R[pk].has(p);return `<div data-route="${p}" style="display:flex;align-items:center;gap:10px;padding:7px 0;cursor:pointer">${radio(sel)}<span style="font-size:14px;line-height:18px;color:#0d121c">${p==='기타'&&etc&&sel?'기타: <b style="font-weight:600;color:#191f28">'+etc.replace(/[<>&]/g,'')+'</b>':p}</span></div>`;}).join('')}</div>`)}
   ${sec(lab('첨부 자료')+`<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${R.ph[k].map((u,i)=>`<div style="position:relative;width:96px;height:96px;border-radius:14px;overflow:hidden;background:#f2f4f6"><img src="${u}" style="width:100%;height:100%;object-fit:cover"><span data-del="${i}" style="position:absolute;right:5px;top:5px;width:22px;height:22px;border-radius:50%;background:rgba(13,18,28,.6);display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="9" height="9" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1l-8 8" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg></span></div>`).join('')}<label data-act="ph" style="width:96px;height:96px;border-radius:14px;background:#f2f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer"><svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 016.5 6h1.6l1.3-2h5.2l1.3 2h1.6A2.5 2.5 0 0120 8.5v8a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5z" stroke="#8b95a1" stroke-width="1.8"/><circle cx="12" cy="12.3" r="3.3" stroke="#8b95a1" stroke-width="1.8"/></svg><span style="font-size:12px;font-weight:600;color:#8b95a1">${R.ph[k].length}/5</span><input type="file" accept="image/*" multiple style="display:none"></label></div>`)}
   ${sec(`<div style="display:flex;align-items:center;justify-content:space-between">${lab('확인 날짜')}<div style="display:flex;align-items:center;background:#f2f4f6;border-radius:10px;padding:0 4px"><input type="date" data-d value="${R.dd[k][0]}" max="2026-12-31" style="border:none;background:transparent;font:inherit;font-size:14px;color:#0d121c;padding:8px 6px;outline:none"><i style="width:1px;height:14px;background:#d1d6db"></i><input type="time" data-t value="${R.dd[k][1]}" style="border:none;background:transparent;font:inherit;font-size:14px;color:#0d121c;padding:8px 6px;outline:none"></div></div>`,true)}
  </div>`;
 f.querySelectorAll('input').forEach(x=>x.addEventListener('click',e=>e.stopPropagation()));
 f.querySelector('[data-d]').addEventListener('change',e=>{R.dd[k][0]=e.target.value;log('input','확인 날짜 '+e.target.value);});
 f.querySelector('[data-t]').addEventListener('change',e=>{R.dd[k][1]=e.target.value;log('input','확인 시간 '+e.target.value);});
 const fi=f.querySelector('input[type=file]');fi.addEventListener('change',()=>{const fs=[...fi.files].slice(0,5-R.ph[k].length);fs.forEach(x=>R.ph[k].push(URL.createObjectURL(x)));if(fs.length){log('input','사진 첨부 '+fs.length+'장');toast('사진을 첨부했어요');}repForm(c,k,pk,pname,pdesc,dd,dt);});
 f.addEventListener('click',e=>{const t=e.target.closest('[data-act],[data-route],[data-del]');if(!t)return;if(t.dataset.act==='ph')return;e.stopPropagation();
  if(t.dataset.del!=null){R.ph[k].splice(+t.dataset.del,1);log('tap','첨부 사진 삭제');}
  else if(t.dataset.act==='tgi'){R._tip=!R._tip;log('tap','첨가 기준 i '+(R._tip?'열기':'닫기'));}
  else if(t.dataset.act==='tg'){R[tk]=!on;log('toggle','대체감미료가 첨가된 제품 '+(R[tk]?'켬':'끔'));if(!R[tk])R[k]=[];if(R[tk])setTimeout(()=>sheet('sw_'+k),180);}
  else if(t.dataset.act==='add'){log('tap','성분 추가');sheet('sw_'+k);return;}
  else if(t.dataset.act==='etc'){S._etcK=k;log('tap','확인경로 기타 입력');sheet('etc_route');return;}
  else if(t.dataset.route){const p=t.dataset.route;if(p==='기타'){S._etcK=k;S._etcRe=()=>repForm(c,k,pk,pname,pdesc,dd,dt);log('tap','확인경로 기타');sheet('etc_route');return;}R[pk].has(p)?R[pk].delete(p):R[pk].add(p);log('select','확인경로 '+p);}
  repForm(c,k,pk,pname,pdesc,dd,dt);});
 requestAnimationFrame(()=>{c.cnt.style.height=Math.max(874,112+f.offsetHeight+190)+'px';});
 const host=c.fb||c.s;host.querySelectorAll('.dyn').forEach(e=>e.remove());
 const bar=el('div','dyn',{position:'absolute',left:0,right:0,bottom:0,height:'130px',background:'linear-gradient(to bottom,rgba(248,250,252,0),#f8fafc 30%)',zIndex:20});c.s.appendChild(bar);
 const lbl=k==='p'?'제보 완료':k==='a'?(S.menuSel.size>=2?'1/2 · 다음 메뉴':'입력 완료'):'2/2 · 입력 완료';
 const b=btnLabel(bar,20,30,362,56,lbl,true,()=>{if(R[tk]&&!R[k].length){toast('확인한 감미료를 추가해 주세요');return;}if(!R[pk].size){toast('확인 경로를 골라 주세요');return;}if(k==='p'){log('submit','제품 제보 '+PRODS[S._pd].n);go('rp_done');return;}go(k==='a'&&S.menuSel.size>=2?'rp_b':'rp_confirm');});}

/* 마이 상단: 프로필 캐릭터 + 기록/리포트 탭 (밑줄 간격·두께 정리) */
const CHAR_IMG={polyol:'erythritol',rare:'allulose',natural:'stevia',synthetic:'aspartame'},CHAR_BG={polyol:'#ffe3ec',rare:'#fff0db',natural:'#dcf7f4',synthetic:'#ece6ff'};
/* 프로필 사진: 캐릭터가 원 아래에서 얼굴을 반쯤 내민 모양 (커뮤니티 게시글 프로필과 같은 형태) */
const PEEK={polyol:.04,rare:-.03,natural:.04,synthetic:.04};const USER_CH={'달지 주민':'natural','제로러버':'rare','슈가헌터':'synthetic','연남동 빵순이':'polyol','연남 주민':'synthetic','스테비아러':'natural'};
const FACE={polyol:'L_46260',rare:'L_32689',natural:'L_35938',synthetic:'L_36595'},FSC={polyol:1.3,rare:1.5,natural:1.3,synthetic:1.3};
const peekAv=(k,sz,css='')=>`<span style="position:relative;display:block;flex:none;width:${sz}px;height:${sz}px;border-radius:50%;overflow:hidden;background:${CHAR_BG[k]};${css}"><img src="assets/${FACE[k]}.webp" alt="" style="position:absolute;left:50%;top:${(sz*PEEK[k]).toFixed(1)}px;width:${(sz*FSC[k]).toFixed(1)}px;height:${(sz*FSC[k]).toFixed(1)}px;transform:translateX(-50%);object-fit:contain;max-width:none"></span>`;
function myHeader(c,active){const ft=c.ft;if(!ft)return;ft.querySelectorAll('.mh').forEach(e=>e.remove());const k=myChar();
 {const cv0=cover(ft,0,52,402,98,'#fff',6);cv0.classList.add('mh');const sh=el('div','ov mh',Object.assign(box(0,52,402,96),{zIndex:6,pointerEvents:'none',background:'url(assets/s34t.webp) 0 -60px/402px auto no-repeat'}));ft.appendChild(sh);}
 const av=el('div','ov mh',Object.assign(box(16,68,62,62),{background:'#fff',zIndex:7,cursor:'pointer'}),`<div class="myav" data-sz="54" style="position:absolute;left:4px;top:4px">${peekAv(k,54)}</div><div style="position:absolute;right:0;bottom:0;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4z" fill="#4e5968"/></svg></div>`);
 av.addEventListener('click',e=>{e.stopPropagation();log('tap','프로필 캐릭터 변경');sheet('avatar_pick');});ft.appendChild(av);
 const cv=cover(ft,0,150,402,44,'#fff',7);cv.classList.add('mh');
 const lab=el('div','ov mh',Object.assign(box(0,158,402,24),{display:'flex',zIndex:8}),`<div data-t="rec" style="flex:1;text-align:center;font-size:17px;font-weight:${active==='rec'?700:600};color:${active==='rec'?'#0d121c':'#c5cdd8'};cursor:pointer">기록</div><div data-t="rep" style="flex:1;text-align:center;font-size:17px;font-weight:${active==='rep'?700:600};color:${active==='rep'?'#0d121c':'#c5cdd8'};cursor:pointer">리포트</div>`);ft.appendChild(lab);
 lab.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(!t)return;e.stopPropagation();if(t.dataset.t!==active){log('tap','탭 '+t.textContent);go(t.dataset.t==='rec'?'my_record':'my_report','fade',true);}});
 ft.appendChild(Object.assign(el('div','ov mh',Object.assign(box(0,193,402,1),{background:'#eef0f3',zIndex:8}))));
 ft.appendChild(el('div','ov mh',Object.assign(box(active==='rec'?36:237,189,130,3),{background:'#0d121c',borderRadius:'2px',zIndex:9})));}
SCREENS.avatar_pick={h:338,name:'프로필 캐릭터 고르기',init(c){const draw=()=>{c.cnt.innerHTML='';const cur=myChar();const w=el('div','',{padding:'12px 20px 0'});
 w.innerHTML='<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 20px"></div><div style="font-size:22px;font-weight:700;color:#0d121c">프로필 캐릭터</div><div style="font-size:14px;color:#6b7684;margin:6px 0 20px">고른 캐릭터는 커뮤니티 프로필과 지도에서 볼 수 있어요</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">'+
  [['natural','스테비아'],['rare','알룰로스'],['polyol','에리스리톨'],['synthetic','아스파탐']].map(([k,n])=>`<div data-k="${k}" style="display:flex;flex-direction:column;align-items:center;gap:8px;cursor:pointer"><div style="border-radius:50%;box-shadow:${k===cur?'0 0 0 2.5px #0d121c':'none'}">${peekAv(k,72)}</div><span style="font-size:13px;font-weight:${k===cur?700:500};color:${k===cur?'#0d121c':'#6b7684'}">${n}</span></div>`).join('')+'</div>';
 c.cnt.appendChild(w);w.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(!t)return;e.stopPropagation();S.avatar=t.dataset.k;log('select','프로필 캐릭터 '+t.dataset.k);draw();document.querySelectorAll('.myav').forEach(e=>{e.innerHTML=peekAv(myChar(),+e.dataset.sz);});});
 const b=btnLabel(c.cnt,20,238,362,56,'저장하기',true,()=>{toast('프로필 캐릭터를 바꿨어요');closeOverlay();});};draw();}};

/* 리포트: 월 이동(10~12월), 월별 수치, 카드 화살표·인사이트 문구 정리 */
function recMonthNav(c){const host=c.cnt;cover(host,90,232,222,42,'#fff',6);const nav=el('div','ov',Object.assign(box(90,232,222,42),{display:'flex',alignItems:'center',justifyContent:'space-between',zIndex:7}));
 const arr=(d,en)=>`<div data-m="${d}" style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;cursor:${en?'pointer':'default'}"><svg width="12" height="20" viewBox="0 0 12 20"><path d="${d<0?'M10 2L2 10l8 8':'M2 2l8 8-8 8'}" fill="none" stroke="${en?'#0d121c':'#d1d6db'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
 nav.innerHTML=arr(-1,true)+'<div style="font-size:18px;font-weight:700;color:#0d121c">2026년 12월</div>'+arr(1,false);host.appendChild(nav);
 nav.addEventListener('click',e=>{const t=e.target.closest('[data-m]');if(!t)return;e.stopPropagation();log('tap','기록 달 이동 '+t.dataset.m);toast(+t.dataset.m>0?'다음 달 기록은 아직 없어요':'이 데모에서는 12월 기록만 볼 수 있어요');});}
const REP_M={12:[10,4],11:[8,2],10:[5,1]};
function reportMonth(c){const host=c.cnt;host.querySelectorAll('.rm').forEach(e=>e.remove());const M=12,[n1,n2]=REP_M[M];const add=e=>{e.classList.add('rm');return e;};
 add(cover(host,90,232,222,42,'#fff',6));const nav=add(el('div','ov',Object.assign(box(90,232,222,42),{display:'flex',alignItems:'center',justifyContent:'space-between',zIndex:7})));
 const arr=(d,en)=>`<div data-m="${d}" style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;cursor:${en?'pointer':'default'}"><svg width="12" height="20" viewBox="0 0 12 20"><path d="${d<0?'M10 2L2 10l8 8':'M2 2l8 8-8 8'}" fill="none" stroke="${en?'#0d121c':'#d1d6db'}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;
 nav.innerHTML=arr(-1,M>10)+`<div style="font-size:18px;font-weight:700;color:#0d121c">2026년 ${M}월</div>`+arr(1,M<12);host.appendChild(nav);
 nav.addEventListener('click',e=>{const t=e.target.closest('[data-m]');if(!t)return;e.stopPropagation();log('tap','리포트 달 이동 '+t.dataset.m);toast(+t.dataset.m>0?'다음 달 기록은 아직 없어요':'이 데모에서는 12월 기록만 볼 수 있어요');});
 add(cover(host,6,288,396,142,'#fff',5));{const bn=add(el('div','ov',Object.assign(box(15.5,290,376,140),{zIndex:5,background:'url(assets/s33b.webp) -12px -290px/402px auto no-repeat',pointerEvents:'none'})));host.appendChild(bn);}
 host.appendChild(add(text(host,33.5,304,200,`<div style="font-size:14px;font-weight:600;color:#191f28">${M}월 가장 많이 섭취한 감미료</div>`)));
 add(cover(host,10,430,392,150,'#fff',6));
 for(const [x,t,n] of [[20,`${M}월 감미료 기록`,n1],[206,`${M}월 이상 증상 기록`,n2]]){const cd=add(el('div','ov',Object.assign(box(x,440,176,130),{zIndex:7,boxSizing:'border-box',background:'#fff',borderRadius:'20px',boxShadow:'0 2px 12px rgba(13,18,28,.07)',padding:'20px 20px 18px',display:'flex',flexDirection:'column',justifyContent:'space-between'}),`<div style="font-size:15px;font-weight:600;line-height:20px;color:#191f28;letter-spacing:-.3px">${t}</div><div style="font-size:38px;font-weight:700;line-height:44px;color:#191f28;letter-spacing:-1px">${n}회</div>`));host.appendChild(cd);}
 add(cover(host,8,574,394,172,'#fff',6));const ins=add(el('div','ov',Object.assign(box(20,584,362,151),{height:'auto',zIndex:7,boxSizing:'border-box',background:'#fff',borderRadius:'20px',boxShadow:'0 2px 12px rgba(13,18,28,.07)',padding:'20px'}),`<div style="font-size:15px;font-weight:600;line-height:20px;color:#191f28;letter-spacing:-.3px">이번달 인사이트</div><div style="margin-top:10px;font-size:15px;font-weight:500;line-height:22px;color:#333d4b;letter-spacing:-.3px"><b style="color:#9b51e0;font-weight:700">수크랄로스</b>를 섭취한 날에는<br>매번 소화 불량 증상이 나타났어요</div><div data-av style="display:inline-flex;align-items:center;gap:4px;margin-top:12px;font-size:13px;line-height:18px;color:#6b7684;cursor:pointer;vertical-align:top">회피 성분으로 등록하기<svg width="6" height="10" viewBox="0 0 7 12"><path d="M1 1l5 5-5 5" fill="none" stroke="#8b95a1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`));
 ins.addEventListener('click',e=>{if(!e.target.closest('[data-av]'))return;e.stopPropagation();S.avoid.add('수크랄로스');log('tap','수크랄로스 회피 등록');toast('수크랄로스를 회피 성분으로 등록했어요');});host.appendChild(ins);}

/* ---------- 마을: 매장 반 시트 · 지도에서 보기 · 다른 마을 · 떠다니는 캐릭터 ---------- */
const VSTORES=[
 {name:'제로베이커리 연남점',cat:'베이커리',cp:75,sw:['스테비아'],msg:'정보가 꽤 모였어요!',bid:'MA0101202505A0027705',hs:[[112,107,105,93],[104,195,130,120]]},
 {name:'식당 제로로 연남점',cat:'음식점',cp:40,sw:['에리스리톨'],msg:'정보를 조금 더 모으는 중이에요',bid:'MA0101202603A0049683',hs:[[144,291,97,83],[128,378,140,130]]},
 {name:'식당 제로로 동교점',cat:'음식점',cp:25,sw:['수크랄로스'],msg:'아직 정보가 많지 않아요',bid:'MA010120220812817498',hs:[[262,215,97,83],[304,300,98,130]]},
 {name:'제로카페 연남점',cat:'카페',cp:60,sw:['알룰로스','에리스리톨'],msg:'꽤 많은 정보를 발견했어요!',bid:'MA010120220809680818',hs:[[2,365,97,83],[0,500,100,110]]},
 {name:'제로초이스 연남점',cat:'편의점',cp:90,sw:['에리스리톨','스테비아','알룰로스'],msg:'거의 모든 정보가 모였어요!',bid:'MA0101202601A0036217',hs:[[181,466,90,83],[150,555,150,150]]}];
const VOWNERS={p1:{name:'달지 주민',n:7},p2:{name:'제로러버',n:4},p3:{name:'슈가헌터',n:9},p4:{name:'연남동 빵순이',n:3}};
const VLINES=['성분표 먼저 확인하는 습관, 멋져요!','에리스리톨은 혈당을 거의 올리지 않아요','알룰로스는 무화과에도 아주 조금 들어 있어요','오늘 먹은 단맛, 기록해 볼까요?','매장 정보를 제보하면 포인트가 쌓여요','당알코올은 많이 먹으면 배가 더부룩할 수 있어요','스테비아는 설탕보다 훨씬 달아요','새 매장을 발견하면 마을이 커져요!','오늘도 나에게 맞는 단맛 찾기, 응원해요!','PKU가 있다면 아스파탐은 꼭 피해 주세요'];
const VCHARS=[["orange", 56.33, 426.33, 46.33, 55.0, [[128, 522], [160, 548], [125, 578], [104, 546]]], ["star", 261.67, 317.67, 55.33, 55.33, [[255, 335], [215, 306], [247, 352]]], ["hex", 247.67, 479.0, 49.0, 47.67, [[300, 500], [330, 540], [296, 566], [262, 533]]], ["blue", 277.67, 666.0, 59.33, 59.0, [[340, 705], [355, 748], [300, 772], [242, 780], [282, 752]]]];
function villageInit(c){const host=c.cnt,own=S._vOwner&&VOWNERS[S._vOwner];
 // 뒤로
 const bk=el('div','hs',Object.assign(box(4,56,40,40),{display:'flex',alignItems:'center',justifyContent:'center',zIndex:30}),'<svg width="22" height="22" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');bk.addEventListener('click',e=>{e.stopPropagation();back();});host.appendChild(bk);
 // 제목 · 발견한 매장 수 (조금 더 크게)
 cover(host,40,50,240,64,'#e1d5d7',16);
 text(host,44,53,300,`<div style="font-size:24px;font-weight:700;color:#191f28;letter-spacing:-.4px;line-height:34px">${own?own.name:(S.nick||'김제로')}님의 마을</div><div style="font-size:15px;font-weight:600;color:#4e5968;margin-top:3px">발견한 매장 <b style="color:#ff427b">${own?own.n:5}곳</b></div>`).style.zIndex=17;
 // 포인트: 노란 코인 (내 마을만)
 if(own){cover(host,288,50,104,40,'#e2d3db',16);cover(host,330,98,64,94,'#e2d3db',16);}
 else{const coin=el('div','ov',Object.assign(box(302,58,24,24),{zIndex:17,pointerEvents:'none'}),'<svg width="24" height="24" viewBox="0 0 24 24"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE066"/><stop offset="1" stop-color="#FFB703"/></linearGradient></defs><circle cx="12" cy="12" r="10.5" fill="url(#cg)" stroke="#F59F00" stroke-width="1.2"/><circle cx="12" cy="12" r="7.6" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1"/><path d="M9.6 16.4V7.8h3.1a2.6 2.6 0 010 5.2H9.6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
  const wb=el('div','ov',Object.assign(box(300,56,28,28),{background:'#fff',borderRadius:'50%',zIndex:16}));host.appendChild(wb);host.appendChild(coin);
  hsEl(host,290,52,100,36,'go:points','포인트');hsEl(host,337,108,50,64,'toast:마을 상점은 곧 열려요','상점');}
 hsEl(host,337,203,50,64,()=>sheet('vlist'),'다른 마을');
 // 매장 핀·건물 → 반 시트
 VSTORES.forEach((st,i)=>st.hs.forEach(([x,y,w,h])=>{const b=el('div','hs',Object.assign(box(x,y,w,h),{zIndex:8}));b.addEventListener('click',e=>{e.stopPropagation();S._vs=i;log('tap','마을 매장 '+st.name);sheet('vstore');});host.appendChild(b);}));
 // 마을 위 레이어(핀·라벨·버튼)는 캐릭터보다 위에
 const ovl=el('img','',Object.assign(box(0,0,402,874),{position:'absolute',zIndex:14,pointerEvents:'none'}));ovl.src='assets/s58ov.webp?v=2';host.appendChild(ovl);
 // 캐릭터: 피그마 수정본의 캐릭터를 온전한 모양으로 오려 와서 마을을 돌아다니게
 const chars=VCHARS.map(([k,x,y,w,h,path],n)=>{const c={k,w,h,fx:x+w/2,fy:y+h,path,i:0,wait:600+n*700,t0:performance.now(),hop:0,phase:n*1.7};
  c.sh=el('div','vsh',Object.assign(box(0,0,w*.62,h*.15),{zIndex:10}));host.appendChild(c.sh);
  c.el=el('div','vchar',Object.assign(box(0,0,w,h),{zIndex:11,cursor:'pointer'}));c.el.innerHTML=`<div class="vbd"><img src="assets/vw_${k}.webp" draggable="false"></div>`;
  c.el.addEventListener('click',e=>{e.stopPropagation();c.wait=Math.max(c.wait,1800);vSay(c,true);});host.appendChild(c.el);return c;});
 let last=performance.now();const tick=now=>{if(!host.isConnected)return;const dt=Math.min(64,now-last)/1000;last=now;
  for(const c of chars){let moving=false;if(c.wait>0){c.wait-=dt*1000;}else{const [tx,ty]=c.path[c.i],dx=tx-c.fx,dy=ty-c.fy,d=Math.hypot(dx,dy),sp=20*dt;
    if(d<=sp){c.fx=tx;c.fy=ty;c.i=(c.i+1)%c.path.length;c.wait=1400+Math.random()*2600;}else{c.fx+=dx/d*sp;c.fy+=dy/d*sp;moving=true;c.dir=dx<0?-1:1;}}
   const t=now/1000+c.phase;const lift=moving?Math.abs(Math.sin(t*8))*5:2.5+Math.sin(t*2.2)*2.5;const sq=moving?1+0.05*Math.cos(t*16):1;const tilt=moving?c.dir*4:0;
   c.el.style.left=px(c.fx-c.w/2);c.el.style.top=px(c.fy-c.h-lift);c.el.style.zIndex=11+Math.round(c.fy/10)%3;
   c.el.firstChild.style.transform=`rotate(${tilt}deg) scale(${2-sq},${sq})`;
   const sw=c.w*.62*(1-lift/40);c.sh.style.width=px(sw);c.sh.style.left=px(c.fx-sw/2);c.sh.style.top=px(c.fy-c.h*.08);c.sh.style.opacity=1-lift/14;
   if(c.bub){const bw=c.bub._w;c.bub.style.left=px(Math.max(8,Math.min(394-bw,c.fx-bw/2)));c.bub.style.top=px(c.fy-c.h-lift-c.bub._h-6);c.bub.lastChild.style.left=px(c.fx-parseFloat(c.bub.style.left)-5);}}
  requestAnimationFrame(tick);};requestAnimationFrame(tick);
 if(own)setTimeout(()=>toast(own.name+'님의 마을에 놀러 왔어요'),350);}
let _vLine=-1;
function vSay(c,tap){const bd=c.el.querySelector('.vbd');log('tap','마을 캐릭터');bd.classList.remove('hop');void bd.offsetWidth;bd.classList.add('hop');
 const hp=el('div','vheart',{left:'50%',top:'0'},'<svg width="14" height="13" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="#ff5c8d"/></svg>');c.el.appendChild(hp);setTimeout(()=>hp.remove(),900);
 const host=c.el.parentNode;host.querySelectorAll('.vbub').forEach(b=>b.remove());let n;do{n=Math.floor(Math.random()*VLINES.length);}while(n===_vLine);_vLine=n;
 const b=el('div','vbub',{position:'absolute',zIndex:20,maxWidth:'150px',left:'0',top:'0'},`<span>${VLINES[n]}</span><i></i>`);host.appendChild(b);b._w=b.offsetWidth/(SCALE||1)||b.getBoundingClientRect().width/(SCALE||1);b._h=b.getBoundingClientRect().height/(SCALE||1);
 b._w=Math.min(150,b.getBoundingClientRect().width/(SCALE||1));c.bub=b;clearTimeout(c._bt);c._bt=setTimeout(()=>{b.classList.add('out');setTimeout(()=>{b.remove();if(c.bub===b)c.bub=null;},260);},2400);}
SCREENS.vstore={h:352,name:'마을 · 매장 반 시트',init(c){const st=VSTORES[S._vs||0],col=st.cp>=70?'#2fc1b5':st.cp>=50?'#5ccde0':st.cp>=30?'#ffa63d':'#ff6b8a';
 const w=el('div','',{padding:'8px 20px 0'});w.innerHTML=`<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 18px"></div>
 <div style="display:flex;align-items:center;gap:8px"><span style="padding:5px 12px;border-radius:14px;background:${col};color:#fff;font-size:13px;font-weight:700">정보 ${st.cp}% 등록</span><span style="font-size:13px;color:#8b95a1;font-weight:500">${st.cat} · 연남동</span></div>
 <div style="font-size:22px;font-weight:700;color:#191f28;margin-top:12px;letter-spacing:-.3px">${st.name}</div>
 <div style="font-size:15px;color:#6b7684;margin-top:4px">${st.msg}</div>
 <div style="display:flex;align-items:flex-end;justify-content:space-between;margin-top:18px"><span style="font-size:14px;color:#4e5968;font-weight:600">매장 완성도</span><span style="font-size:26px;font-weight:800;color:${col}">${st.cp}<small style="font-size:16px">%</small></span></div>
 <div style="height:8px;border-radius:4px;background:#eef0f3;margin-top:8px;overflow:hidden"><div style="width:${st.cp}%;height:100%;border-radius:4px;background:${col}"></div></div>
 <div style="font-size:13px;color:#8b95a1;font-weight:600;margin-top:18px">확인된 감미료</div><div class="vsw" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px"></div>`;
 c.cnt.appendChild(w);const sw=w.querySelector('.vsw');sw.innerHTML=st.sw.map(n=>sprT(n)||recTag(n)).join('');
 btnLabel(c.cnt,20,272,362,56,'지도에서 보기',true,()=>vToMap(st));}};
function vToMap(st){log('tap','마을 → 지도에서 보기 '+st.name);closeOverlay(true);
 if(st.bid==='MA0101202505A0027705'&&TOWN_OK){go('store');return;}
 go('map3d');if(!TOWN_OK)return;let n=0;clearInterval(window.__vT);window.__vT=setInterval(()=>{let w=null;try{w=townEl&&townEl.contentWindow;}catch(e){}
  if(w&&w.__vOpen&&w.zeroTown){clearInterval(window.__vT);setTimeout(()=>{try{w.__vOpen(st.bid);}catch(e){}},250);}if(++n>80)clearInterval(window.__vT);},120);}
SCREENS.vlist={h:470,name:'다른 마을 구경하기',init(c){const w=el('div','',{padding:'8px 20px 0'});
 w.innerHTML='<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 18px"></div><div style="font-size:22px;font-weight:700;color:#191f28">다른 마을 구경하기</div><div style="font-size:14px;color:#6b7684;margin:6px 0 14px">커뮤니티에서 만난 이웃의 마을에 놀러 가 보세요</div>'+
 Object.entries(VOWNERS).map(([k,o],i)=>{const ck=['natural','rare','synthetic','polyol'][i];return `<div data-o="${k}" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-top:${i?'1px solid #f2f4f6':'0'};cursor:pointer">${peekAv(ck,48)}<div style="flex:1"><div style="font-size:16px;font-weight:700;color:#191f28">${o.name}님의 마을</div><div style="font-size:13px;color:#8b95a1;margin-top:2px">발견한 매장 ${o.n}곳</div></div><span style="padding:8px 12px;border-radius:10px;background:#f2f4f6;font-size:13px;font-weight:700;color:#333d4b">놀러 가기</span></div>`;}).join('');
 c.cnt.appendChild(w);w.addEventListener('click',e=>{const t=e.target.closest('[data-o]');if(!t)return;e.stopPropagation();log('tap','다른 마을 '+t.dataset.o+' (막힘)');toast('이 데모에서는 다른 마을에 놀러 갈 수 없어요');});}};

/* 글쓰기: 헤더 위계(제목 > 등록 버튼), 큰 사진 첨부(실제 선택), 매장 연결 */
function writeExtra(c,t,a){const H=c.cnt;if(!S.wPh)S.wPh=[{u:'assets/wr_p1.webp'}];
 cover(H,60,56,330,40,'#fff',6);text(H,0,63,402,'<div style="text-align:center;font-size:18px;font-weight:700;color:#191f28;letter-spacing:-.3px">글쓰기</div>').style.zIndex=7;
 const sub=el('div','ov',Object.assign(box(330,62,56,32),{display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',fontWeight:700,borderRadius:'16px',cursor:'pointer',zIndex:7,transition:'background .2s,color .2s'}),'등록');H.appendChild(sub);
 const upd=()=>{const ok=t.value.trim()&&a.value.trim();sub.style.background=ok?'#0d121c':'#f2f4f6';sub.style.color=ok?'#fff':'#b0b8c1';};upd();t.addEventListener('input',upd);a.addEventListener('input',upd);
 sub.addEventListener('click',e=>{e.stopPropagation();if(!t.value.trim()){toast('제목을 입력해 주세요');t.focus();return;}if(!a.value.trim()){toast('내용을 입력해 주세요');a.focus();return;}log('post',t.value+(S.wStore!=null?' @'+VSTORES[S.wStore].name:'')+' 사진 '+S.wPh.length);toast('글을 올렸어요');S.wPh=null;S.wStore=null;setTimeout(back,500);});
 cover(H,0,566,402,210,'#fff',6);const fi=el('input','',{display:'none'});fi.type='file';fi.accept='image/*';fi.multiple=true;H.appendChild(fi);
 const ph=el('div','ov',Object.assign(box(20,573,382,100),{display:'flex',gap:'8px',zIndex:7,overflowX:'auto',overflowY:'hidden',paddingRight:'20px',boxSizing:'border-box',scrollbarWidth:'none'}));H.appendChild(ph);
 const drawP=()=>{ph.innerHTML='';const add=el('div','',{flex:'none',width:'100px',height:'100px',borderRadius:'14px',background:'#f2f4f6',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'4px',cursor:'pointer'},`<svg width="28" height="28" viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 016.5 6h1.6l1.3-2h5.2l1.3 2h1.6A2.5 2.5 0 0120 8.5v8a2.5 2.5 0 01-2.5 2.5h-11A2.5 2.5 0 014 16.5z" stroke="#8b95a1" stroke-width="1.8"/><circle cx="12" cy="12.3" r="3.3" stroke="#8b95a1" stroke-width="1.8"/></svg><span style="font-size:12px;font-weight:600;color:#8b95a1">${S.wPh.length}/5</span>`);
  add.addEventListener('click',e=>{e.stopPropagation();if(S.wPh.length>=5){toast('사진은 5장까지 올릴 수 있어요');return;}log('tap','사진 추가');fi.click();});
  S.wPh.forEach((p,i)=>{const d=el('div','',{flex:'none',position:'relative',width:'100px',height:'100px',borderRadius:'14px',overflow:'hidden',background:`#eee url(${p.u}) center/cover`});
   if(i===0)d.insertAdjacentHTML('beforeend','<span style="position:absolute;left:0;bottom:0;right:0;height:22px;background:rgba(13,18,28,.6);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center">대표 사진</span>');
   const x=el('div','',{position:'absolute',right:'5px',top:'5px',width:'22px',height:'22px',borderRadius:'50%',background:'rgba(13,18,28,.6)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer'},'<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2l6 6M8 2l-6 6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></svg>');
   x.addEventListener('click',e=>{e.stopPropagation();S.wPh.splice(i,1);log('tap','사진 삭제');drawP();});d.appendChild(x);ph.appendChild(d);});ph.appendChild(add);};
 fi.addEventListener('change',()=>{const f=[...fi.files].slice(0,5-S.wPh.length);f.forEach(x=>S.wPh.push({u:URL.createObjectURL(x)}));if(fi.files.length>f.length)toast('사진은 5장까지 올릴 수 있어요');log('upload','사진 '+f.length+'장');fi.value='';drawP();});drawP();
 text(H,20,692,200,'<div style="font-size:14px;color:#6b7684;font-weight:500">매장</div>').style.zIndex=7;
 const sb=el('div','ov',Object.assign(box(20,716,362,56),{background:'#f2f4f6',borderRadius:'14px',display:'flex',alignItems:'center',gap:'12px',padding:'0 16px',boxSizing:'border-box',cursor:'pointer',zIndex:7}));H.appendChild(sb);
 const drawS=()=>{const st=S.wStore!=null?VSTORES[S.wStore]:null;sb.style.border='1.5px solid transparent';sb.style.background='#f2f4f6';
  sb.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 22s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12z" fill="#191f28"/><circle cx="12" cy="10" r="2.6" fill="#f2f4f6"/></svg>`+(st?`<div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700;color:#191f28">${st.name}</div><div style="font-size:12px;color:#8b95a1;margin-top:2px">${st.cat} · 서울 마포구 연남동</div></div><div class="wx" style="width:24px;height:24px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 2l6 6M8 2l-6 6" stroke="#6b7684" stroke-width="1.8" stroke-linecap="round"/></svg></div>`:`<div style="flex:1;font-size:15px;font-weight:600;color:#4e5968">매장 연결하기 <span style="color:#8b95a1;font-weight:500">(선택)</span></div><svg width="8" height="14" viewBox="0 0 8 14"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`);};
 sb.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.wx')){S.wStore=null;log('tap','매장 연결 해제');drawS();return;}S._wDraw=drawS;sheet('ws_store');});drawS();}
SCREENS.ws_store={h:560,name:'글쓰기 · 매장 연결',init(c){const w=el('div','',{padding:'8px 20px 0'});
 w.innerHTML=`<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 18px"></div><div style="font-size:20px;font-weight:700;color:#191f28">어느 매장 이야기인가요?</div><div style="font-size:14px;color:#6b7684;margin:6px 0 14px">글과 함께 매장 카드가 보여요</div>
 <div style="display:flex;align-items:center;gap:8px;height:46px;border-radius:23px;background:#f2f4f6;padding:0 16px"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="7" stroke="#8b95a1" stroke-width="2.2"/><path d="M16 16l5 5" stroke="#8b95a1" stroke-width="2.2" stroke-linecap="round"/></svg><input class="wsq" placeholder="매장 이름 검색" style="flex:1;border:0;outline:0;background:transparent;font-size:15px;font-family:inherit;color:#191f28"></div><div class="wsl" style="margin-top:6px"></div>`;
 c.cnt.appendChild(w);const q=w.querySelector('.wsq'),L=w.querySelector('.wsl');
 const draw=()=>{const k=q.value.trim();const r=VSTORES.map((s,i)=>[s,i]).filter(([s])=>!k||s.name.includes(k)||s.cat.includes(k));
  L.innerHTML=r.length?r.map(([s,i])=>`<div data-i="${i}" style="display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #f2f4f6;cursor:pointer"><div style="width:40px;height:40px;border-radius:12px;background:#f2f4f6;display:flex;align-items:center;justify-content:center"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 22s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12z" fill="#191f28"/><circle cx="12" cy="10" r="2.6" fill="#f2f4f6"/></svg></div><div style="flex:1"><div style="font-size:15px;font-weight:700;color:#191f28">${s.name}</div><div style="font-size:12px;color:#8b95a1;margin-top:2px">${s.cat} · 연남동 · 정보 ${s.cp}%</div></div>${S.wStore===i?'<svg width="18" height="18" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#ff427b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</div>`).join(''):`<div style="padding:40px 0;text-align:center;color:#8b95a1;font-size:14px">‘${k.replace(/</g,'&lt;')}’ 매장을 찾지 못했어요</div>`;};
 q.addEventListener('input',draw);q.addEventListener('click',e=>e.stopPropagation());draw();
 L.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(!d)return;e.stopPropagation();S.wStore=+d.dataset.i;log('select','매장 연결 '+VSTORES[S.wStore].name);closeOverlay();setTimeout(()=>S._wDraw&&S._wDraw(),50);});}};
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
 disease:[[20,436,50,'당뇨'],[78,436,128,'과민성 대장 증후군'],[215,436,98,'페닐케톤뇨증'],[20,479,77,'해당 없음']],special:[[20,646,78,'임신·수유'],[106,646,50,'음주'],[165,646,50,'흡연'],[223,646,77,'해당 없음']]};
const DISEASES=[['대사·내분비',[['2형 당뇨병','E11'],['1형 당뇨병','E10'],['이상지질혈증 (고지혈증)','E78'],['비만','E66'],['갑상선기능저하증','E03'],['갑상선기능항진증','E05'],['다낭성 난소 증후군','E28.2'],['통풍','M10']]],
 ['심뇌혈관',[['고혈압','I10'],['협심증','I20'],['심근경색','I21'],['심방세동','I48'],['심부전','I50'],['뇌경색 (뇌졸중)','I63']]],
 ['소화기',[['위식도 역류질환','K21'],['만성 위염','K29.5'],['크론병','K50'],['궤양성 대장염','K51'],['지방간','K76.0'],['간경변','K74']]],
 ['신장·비뇨',[['만성 신장병','N18']]],
 ['호흡기',[['천식','J45'],['만성 폐쇄성 폐질환 (COPD)','J44']]],
 ['근골격·피부',[['류마티스 관절염','M06'],['골다공증','M81'],['아토피 피부염','L20']]],
 ['정신·신경',[['우울증','F32'],['편두통','G43'],['알츠하이머 치매','G30']]],
 ['기타',[['암 (악성 신생물)','C00–C97']]]];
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
cover:{img:'s21',name:'시작 커버',dur:2.4,hs:[[0,0,402,874,()=>go('ob0b','fade',true),'','다음']],
 anim:[{k:'ell',b:[110,625.8,190,28.5],c:'#99adcc33',bl:5,t:'O:0=1C,1.2=0.65,2.4=1 SX:0=1C,1.2=0.86,2.4=1'},
  {k:'aura',b:[90.3,340.9,281.7,281.7],c:['#21ccd1','80','33'],bl:16,op:.8,t:'O:0=0.65C,1.2=1,2.4=0.65 TY:0=4C,1.35=-10,2.4=4 S:0=1C,1.2=1.12,2.4=1'},
  {k:'img',src:'L_31306',b:[102,353.2,258.4,257],t:'TY:0=0C,1.2=-14,2.4=0 R:0=0C,1.2=-10,2.4=0'},
  {k:'aura',b:[38.4,316.3,196.5,196.5],c:['#8c6bf2','80','33'],bl:16,op:.8,t:'TX:0=4C,1.35=-2,2.4=4 TY:0=-4C,1.35=8,2.4=-4 SY:0=1.15C,1.2=1,2.4=1.15'},
  {k:'img',src:'L_31332',b:[52,330,169.4,169.2],t:'TX:0=0C,1.2=-6,2.4=0 TY:0=-10C,1.2=4,2.4=-10 R:0=0C,1.2=12,2.4=0'},
  {k:'ell',b:[105.7,616.1,67.1,10.1],c:'#ff991f33',bl:5,t:HOPSH},
  {k:'aura',b:[80.6,510.5,117.4,117.4],c:['#ff991f','80','33'],bl:16,op:.8,t:'TY:0=0C,0.08=0C,0.43=-20O,0.78=0I,1.2=0C,1.28=0C,1.63=-20O,1.98=0I,2.4=0C SY:0=1C,0.2=1.3O,0.35=1,0.55=1.25I,0.75=0.95O,1.2=1C,1.4=1.3O,1.55=1,1.75=1.25I,1.95=0.95O,2.4=1C'},
  {k:'img',src:'L_31392',b:[91.4,521.2,95.9,95.9],t:'TY:0=0C,0.35=-26O,0.7=0I,1.2=0C,1.55=-26O,1.9=0I,2.4=0C SX:0=1C,0.66=1C,0.76=1.12O,0.98=1C,1.86=1C,1.96=1.12O,2.18=1C SY:0=1C,0.66=1C,0.76=0.86O,0.98=1C,1.86=1C,1.96=0.86O,2.18=1C'},
  ...sparks([[71,345,14,[.25,1.45],1],[332,366,12,[.85,2.05],1],[344,552,16,[1.35],-1],[55,555,10,[.55,1.75],1],[295,165,10,[1.85],-1],[91.5,155.5,9,[1.15],1],[246,616,8,[],-1]],['#9b7bff','#2cd3d4','#ffb23e','#ff5c8d','#ff5c8d','#ffcf3e','#7fa9ff'])],
 enter(){setTimeout(()=>{if(cur()&&cur().id==='cover')go('ob0b','fade',true);},3200);}},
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
 init(c){btnLabel(c.cnt,20,785,362,56,'앱 사용 가이드 보기',true,()=>go('guide'));text(c.cnt,0,745,402,'<div style="text-align:center;font-size:14px;font-weight:500;color:#6b7684;letter-spacing:-.2px">건너뛰고 바로 시작하기 ›</div>');hsEl(c.cnt,100,734,202,42,()=>go('ob1'),'가이드 건너뛰기');}},
guide:{name:'앱 소개 (캐릭터 스와이프)',bg:'#fff',init(c){guidePages(c);}},
ob1:{img:'s23',name:'OB1 닉네임',hs:[[14,58,36,36,'back','','뒤로']],
 init(c){secLbl(c,[[276,289,'닉네임']]);cover(c.cnt,30,310,340,36,'#fff');const i=el('input','inp',Object.assign(box(37,301,330,54),{fontSize:'17px'}));i.placeholder='닉네임을 입력해 주세요';i.maxLength=10;i.value=S.nick;i.addEventListener('input',()=>{S.nick=i.value.trim();});i.addEventListener('change',()=>log('input','닉네임='+S.nick));c.cnt.appendChild(i);
  btnLabel(c.cnt,20,785,362,56,'다음',true,()=>{if(S.nick.length<2){toast('닉네임을 2자 이상 입력해 주세요');i.focus();return;}go('ob2');});}},
ob2:{img:'s24',name:'OB2 기본 정보',hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기']],
 init(c){secLbl(c,[[260,271,'성별'],[360,370,'출생년도']]);this.paint=c=>{c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const g=[[20,'여성',117],[145,'남성',114],[268,'선택 안 함',114]];
   for(const [x,t,w] of g){const on=S.gender===t;const b=el('div','chip dyn',Object.assign(box(x,282,w,47),{borderRadius:'12px',fontSize:'16px',background:on?'#fff':'#f2f4f6',border:on?'1.5px solid #0d121c':'1.5px solid #f2f4f6',color:on?'#0d121c':'#b0b8c1',fontWeight:on?700:500}),t);b.addEventListener('click',e=>{e.stopPropagation();S.gender=t;log('select','성별='+t);this.paint(c);});c.cnt.appendChild(b);}
   const y=el('div','chip dyn',Object.assign(box(20,381,362,52),{borderRadius:'12px',background:'#f2f4f6',color:S.year?'#0d121c':'#b0b8c1',fontSize:'17px',fontWeight:700}),(S.year?S.year+'년':'출생년도를 선택해 주세요')+'<svg style="position:absolute;right:20px" width="16" height="16" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" fill="none" stroke="#4e5968" stroke-width="2.4" stroke-linecap="round"/></svg>');y.addEventListener('click',e=>{e.stopPropagation();log('tap','출생년도');sheet('year');});c.cnt.appendChild(y);};
  this.paint(c);btnLabel(c.cnt,20,785,362,56,'다음',true,()=>go('ob3'));}},
year:{img:'s31b',h:522,name:'출생년도 시트',
 init(c){cover(c.cnt,14,58,320,26,'#fff',6);const L=el('div','ov',Object.assign(box(0,100,402,312),{background:'#fff',overflowY:'auto',scrollSnapType:'y mandatory'}));let sel=S.year||'2004';
  const draw=()=>{L.innerHTML='<div style="height:132px"></div>'+Array.from({length:107},(_,i)=>2026-i).map(y=>`<div data-y="${y}" style="height:48px;display:flex;align-items:center;justify-content:center;font-size:${String(y)===String(sel)?21:18}px;font-weight:${String(y)===String(sel)?700:400};color:${String(y)===String(sel)?'#0d121c':'#6b7684'};scroll-snap-align:center;cursor:pointer;${String(y)===String(sel)?'background:#f2f4f6;border-radius:12px;margin:0 20px':''}">${y}년</div>`).join('')+'<div style="height:132px"></div>';};
  draw();L.addEventListener('click',e=>{const d=e.target.closest('[data-y]');if(!d)return;e.stopPropagation();sel=d.dataset.y;const st=L.scrollTop;draw();L.scrollTop=st;});c.cnt.appendChild(L);
  requestAnimationFrame(()=>{L.scrollTop=(2026-sel)*48;});
  btnLabel(c.cnt,20,421,362,56,'선택 완료',true,()=>{S.year=sel;log('select','출생년도='+sel);closeOverlay();setTimeout(refresh,10);});}},
ob3:{img:'s25',name:'OB3 이용 목적',hs:[[14,58,36,36,'back','','뒤로']],
 init(c){const items=['몸에 안 맞는 감미료','당·체중 관리','제로 식품 궁금','키토·저탄수','제로 디저트'];
  const TX=[['몸에 안 맞는 감미료가 있어요','복통·더부룩함 같은 반응을 피하고 싶어요'],['당·체중을 관리하고 있어요','혈당과 칼로리를 낮추고 싶어요'],['제로 식품이 궁금해요','어떤 대체당 성분이 들어갔는지 알고 먹고 싶어요'],['키토·저탄수 식단을 해요','탄수화물이 적은 단맛을 찾고 있어요'],['맛있는 제로 디저트를 찾아요','근처 카페·베이커리를 탐험하고 싶어요']];
  cover(c.cnt,14,168,374,536,'#fff');text(c.cnt,20,174,362,'<div style="font-size:24px;line-height:32px;font-weight:700;color:#0d121c;letter-spacing:0;white-space:nowrap">DalZ를 어떤 이유로 쓰시나요?</div>');text(c.cnt,20,213,362,'<div style="font-size:15px;line-height:22px;font-weight:500;color:#6b7684;letter-spacing:-.2px">여러 개 골라도 괜찮아요</div>');
  this.paint=c=>{c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());
   items.forEach((t,i)=>{const y=258+i*83;const on=S.purpose.has(t);const f=el('div','ov dyn',Object.assign(box(20,y,362,74),{border:'1px solid '+(on?'#0d121c':'#e3e7ec'),boxShadow:on?'inset 0 0 0 .8px #0d121c':'none',borderRadius:'16px',cursor:'pointer',background:'#fff',boxSizing:'border-box',padding:'13px 0 0 16px',transition:'none'}),
    `<div style="font-size:17px;font-weight:600;color:#0d121c;letter-spacing:-.3px;line-height:24px">${TX[i][0]}</div><div style="font-size:14px;color:#6b7684;letter-spacing:-.2px;line-height:21px;margin-top:2px">${TX[i][1]}</div>`);
    f.addEventListener('click',e=>{e.stopPropagation();on?S.purpose.delete(t):S.purpose.add(t);log('select','이용목적 '+t);this.paint(c);});c.cnt.appendChild(f);const d=checkDot(c.cnt,355,y+37,on,12);d.classList.add('dyn');d.style.pointerEvents='none';});};
  cover(c.cnt,318,58,74,36,'#fff');
  const nb=btnLabel(c.cnt,20,785,362,56,'다음',true,()=>{if(!S.purpose.size){toast('이용 목적을 하나 이상 골라 주세요');log('block','이용목적 미선택');try{nb.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}],{duration:280});}catch(_){}return;}go('ob4');});
  const sync=()=>{const ok=S.purpose.size>0;Object.assign(nb.style,{background:ok?'#0d121c':'#e5e8eb',color:ok?'#fff':'#b0b8c1',transition:'background .2s,color .2s'});};
  const p0=this.paint;this.paint=cc=>{p0(cc);sync();};this.paint(c);}},
ob4:{img:'s26',h:1034,name:'OB4 건강 정보',top:['s26t',62],bot:['s26m',155],hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob5'),'b','다음']],
 paint(c){c.cnt.querySelectorAll('.chip,.dyn').forEach(e=>e.remove());OB4.concern.forEach(r=>gChip(c.cnt,r,S.concern));if(S.disease.has('해당 없음')&&(S.dx||[]).length)S.dx=[];cover(c.cnt,16,474,250,46,'#fff',6).classList.add('dyn');const dx0=S.dx||[];OB4.disease.forEach(r=>{if(r[3]==='해당 없음'&&dx0.length)return;gChip(c.cnt,r,S.disease);});OB4.special.forEach(r=>gChip(c.cnt,r,S.special));
  {const g=el('div','chip g dyn'+((S.dx||[]).length?' on':''),box(321,436,50,35),'기타');g.addEventListener('click',e=>{e.stopPropagation();log('tap','기타 질환 검색');go('disease');});c.cnt.appendChild(g);
   cover(c.cnt,16,518,370,80,'#fff',6).classList.add('dyn');const dx=S.dx||[];if(dx.length){const box2=el('div','ov dyn',Object.assign(box(20,479,362,119),{display:'flex',flexWrap:'wrap',gap:'8px',alignContent:'flex-start',overflow:'hidden',zIndex:8}));
    dx.forEach(d=>{const ch=el('div','',{display:'inline-flex',alignItems:'center',gap:'6px',height:'35px',padding:'0 12px 0 14px',borderRadius:'18px',background:'#0d121c',color:'#fff',fontSize:'14px',fontWeight:600,cursor:'pointer',whiteSpace:'nowrap'},d+'<svg width="10" height="10" viewBox="0 0 10 10"><path d="M1 1l8 8M9 1l-8 8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>');ch.addEventListener('click',e=>{e.stopPropagation();S.dx=dx.filter(z=>z!==d);log('chip','기타 질환 해제 '+d);this.paint(c);});box2.appendChild(ch);});
    const no=el('div','chip g',{position:'relative',left:'auto',top:'auto',width:'77px',height:'35px'},'해당 없음');no.addEventListener('click',e=>{e.stopPropagation();S.dx=[];S.disease.clear();S.disease.add('해당 없음');log('chip','해당 없음');this.paint(c);});box2.appendChild(no);c.cnt.appendChild(box2);}}
  let x=20;for(const d of S.drugs){const w=d.length*15+30;const ch=el('div','chip g on dyn',box(x,813,w,35),d+' ✕');ch.addEventListener('click',e=>{e.stopPropagation();S.drugs=S.drugs.filter(z=>z!==d);this.paint(c);});c.cnt.appendChild(ch);x+=w+8;}
  if(!S.drugs.length)gChip(c.cnt,[20,813,77,'해당 없음'],S.special.has('__')?new Set():(S.drugNone=S.drugNone||new Set()));},
 init(c){secLbl(c,[[260,271,'건강고민'],[410,420,'기저질환'],[619,630,'건강 특수 상황'],[726,737,'복용 약물']]);this.paint(c);const f=el('div','hs',Object.assign(box(14,750,374,56),{zIndex:9}));f.addEventListener('click',e=>{e.stopPropagation();log('tap','약 검색');go('drug');});c.cnt.appendChild(f);scrollHint(c,155);}},
disease:{name:'OB4 기타 질환 검색',noHome:true,bg:'#fff',
 init(c){c.cnt.style.height='874px';const sel=new Set(S.dx||[]);const esc=t=>t.replace(/[<>&"]/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[m]));
  const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',zIndex:5,pointerEvents:'none'});sb.src='assets/statusbar.webp';c.cnt.appendChild(sb);
  const bk=el('div','ov',Object.assign(box(8,60,40,46),{display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:6}),'<svg width="13" height="22" viewBox="0 0 13 22"><path d="M11 2L2.5 11l8.5 9" fill="none" stroke="#0d121c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>');c.cnt.appendChild(bk);bk.addEventListener('click',e=>{e.stopPropagation();back();});
  const fld=el('div','ov',Object.assign(box(52,61,274,44),{borderRadius:'22px',background:'#f8fafc',display:'flex',alignItems:'center',padding:'0 12px 0 18px',boxSizing:'border-box',gap:'8px',zIndex:6}),'<input placeholder="질환 이름 검색" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font:inherit;font-size:16px;color:#191f28;caret-color:#ff427b"><div class="clr" style="width:24px;height:24px;display:none;align-items:center;justify-content:center;cursor:pointer"><svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 2l10 10M12 2L2 12" stroke="#c7ccd6" stroke-width="1.8" stroke-linecap="round"/></svg></div>');c.cnt.appendChild(fld);
  const inp=fld.querySelector('input'),clr=fld.querySelector('.clr');inp.addEventListener('click',e=>e.stopPropagation());clr.addEventListener('click',e=>{e.stopPropagation();inp.value='';draw();inp.focus();});
  const done=el('div','ov',Object.assign(box(332,67,56,32),{display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',fontWeight:700,borderRadius:'16px',cursor:'pointer',zIndex:6,transition:'background .2s,color .2s'}),'완료');c.cnt.appendChild(done);
  done.addEventListener('click',e=>{e.stopPropagation();S.dx=[...sel];if(sel.size)S.disease.delete('해당 없음');log('select','기타 질환='+[...sel].join(','));back();});
  const head=el('div','ov',Object.assign(box(20,124,362,46),{zIndex:4}),'<div style="font-size:16px;font-weight:700;color:#191f28">해당하는 질환을 모두 골라 주세요</div><div style="font-size:13px;color:#8b95a1;margin-top:6px">찾는 질환이 없으면 위 검색창에 입력해 보세요</div>');c.cnt.appendChild(head);
  const list=el('div','ov',Object.assign(box(0,178,402,PH-178),{overflowY:'auto',paddingBottom:'40px',boxSizing:'border-box'}));c.cnt.appendChild(list);
  const draw=()=>{const q=inp.value.trim();clr.style.display=q?'flex':'none';let h='';
   for(const [g,items] of DISEASES){const m=items.filter(([n,k])=>!q||n.includes(q)||k.toLowerCase().startsWith(q.toLowerCase()));if(!m.length)continue;
    h+=`<div style="padding:14px 20px 4px;font-size:13px;font-weight:700;color:#6b7684">${g}</div>`+m.map(([n,k])=>{const on=sel.has(n);return `<div data-n="${esc(n)}" style="display:flex;align-items:center;gap:12px;padding:11px 20px;cursor:pointer"><div style="flex:1;min-width:0"><div style="font-size:16px;color:#191f28;font-weight:${on?700:500}">${esc(n)}</div><div style="font-size:12px;color:#b0b8c1;margin-top:2px">${k}</div></div>${on?'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#0d121c"/><path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="#d1d6db" stroke-width="1.5"/></svg>'}</div>`;}).join('');}
   list.innerHTML=h||`<div style="padding:60px 20px;text-align:center;color:#8b95a1;font-size:15px">‘${esc(q)}’에 맞는 질환이 없어요</div>`;
   done.style.color=sel.size?'#fff':'#b0b8c1';done.style.background=sel.size?'#0d121c':'#f2f4f6';};
  list.addEventListener('click',e=>{const r=e.target.closest('[data-n]');if(!r)return;e.stopPropagation();const n=r.dataset.n;sel.has(n)?sel.delete(n):sel.add(n);log('select',(sel.has(n)?'질환 선택=':'질환 해제=')+n);draw();});
  inp.addEventListener('input',draw);draw();}},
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
  hsEl(c.cnt,14,64,38,40,'back','뒤로');cover(c.cnt,340,66,56,36,'#fff');const dpill=el('div','ov',Object.assign(box(332,68,56,32),{display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',fontWeight:700,borderRadius:'16px',background:'#0d121c',color:'#fff',zIndex:7,pointerEvents:'none'}),'완료');c.cnt.appendChild(dpill);hsEl(c.cnt,330,64,66,40,()=>{log('select','복용 약='+(S.drugs.join('/')||'없음'));back();},'완료');draw();}},
ob5:{img:'s27',h:1068,name:'OB5 회피 성분',top:['s26t',62],bot:['s27m',155],hs:[[14,58,36,36,'back','','뒤로'],[88,736,228,32,()=>{log('select','회피 성분=나중에 정할래요');go('ob6');},'b','나중에 정할래요'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob6'),'b','다음']],
 paint(c){c.cnt.querySelectorAll('.chip,.dyn').forEach(e=>e.remove());const off=c._off||0;OB5R.forEach(r=>sChip(c.cnt,[r[0],r[1]-off,r[2],r[3]],S.avoid,()=>{S.prefer.delete(r[3]);refresh();}));
  if(c.fb){c.fb.querySelectorAll('.dyn').forEach(e=>e.remove());if(S.avoid.size){const w=el('div','dyn',{position:'absolute',left:'40px',top:'14px',width:'322px',height:'40px',background:'#fff',zIndex:30});c.fb.appendChild(w);}}},
 init(c){const note=S.disease.has('과민성 대장 증후군');c._off=note?0:73;if(!note){const b=c.cnt.querySelector('img.base');if(b)b.src='assets/s27b.webp';c.cnt.style.height=(1068-73)+'px';}this.paint(c);cover(c.cnt,16,170,370,40,'#fff',6);text(c.cnt,20,174,362,'<div style="font-size:24px;line-height:32px;font-weight:700;color:#0d121c;letter-spacing:0;white-space:nowrap">피하고 싶은 감미료가 있나요?</div>');const o=c._off;catInfo(c,[[77,344-o,'polyol'],[64,532-o,'rare'],[94,634-o,'natural'],[94,779-o,'synthetic']]);scrollHint(c,155);}},
ob6:{img:'s28',h:995,name:'OB6 관심 성분',top:['s26t',62],bot:['s28m',155],hs:[[14,58,36,36,'back','','뒤로'],[325,60,64,32,'go:ob7','','건너뛰기'],[20,785,362,56,()=>go('ob7'),'b','다음']],
 paint(c){c.cnt.querySelectorAll('.chip').forEach(e=>e.remove());OB6R.forEach(r=>sChip(c.cnt,r,S.prefer,()=>{if(S.avoid.has(r[3])&&S.prefer.has(r[3])){S.prefer.delete(r[3]);toast('회피 성분으로 고른 감미료예요');}refresh();}));},
 init(c){this.paint(c);cover(c.cnt,16,170,370,40,'#fff',6);text(c.cnt,20,174,362,'<div style="font-size:24px;line-height:32px;font-weight:700;color:#0d121c;letter-spacing:0;white-space:nowrap">관심 있는 감미료가 있나요?</div>');
  const IC='<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.2" fill="none" stroke="#8b95a1" stroke-width="1.3"/><rect x="7.35" y="7" width="1.3" height="4.6" rx=".65" fill="#8b95a1"/><circle cx="8" cy="4.9" r=".85" fill="#8b95a1"/></svg>';
  const L=[[77,270,'polyol'],[64,458,'rare'],[94,560,'natural'],[94,705,'synthetic']];catInfo(c,L.map(([x,y,k])=>[x,y+1,k]));scrollHint(c,155);}},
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
 init(c){text(c.cnt,14,58,36,'<svg width="36" height="36" viewBox="0 0 36 36"><path d="M21 10l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');hsEl(c.cnt,10,54,44,44,'back','뒤로');c.cnt.querySelectorAll('.lay').forEach(l=>l.style.zIndex=9);cover(c.cnt,30,110,342,118);text(c.cnt,20,0,362,`<div style="height:84px;display:flex;align-items:center;justify-content:center;text-align:center;font-size:24px;font-weight:700;line-height:1.4;letter-spacing:-.4px">${(S.nick||'김제로').replace(/[<>&]/g,'')}님의 기준이 설정됐어요!</div>`).style.top='116px';text(c.cnt,0,182,402,'<div style="text-align:center;font-size:15px;font-weight:500;color:#6b7684;letter-spacing:-.3px">이제 지도에서 나에게 맞는 매장을 찾아볼까요?</div>').style.zIndex=8;
  cover(c.cnt,0,428,402,306);
  const none='<span style="display:block;color:#b0b8c1;font-size:15px;line-height:20px">아직 고르지 않았어요</span>';
  const sec=(t,set)=>`<div style="padding:15.5px 0 15px;border-top:1px solid #eef1f5"><div style="font-size:15px;font-weight:500;color:#191f28;line-height:20px;margin-bottom:10px">${t}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${set.size?[...set].map(swTag).join(''):none}</div></div>`;
  const hl=[...S.disease,...S.concern,...S.special].filter(x=>x!=='해당 없음');
  const hv=hl.length?hl[0]+(hl.length>1?' 외 '+(hl.length-1):''):'해당 없음';
  const blk=text(c.cnt,20,430,362,sec('선호 감미료',S.prefer)+sec('비선호 감미료',S.avoid)+`<div data-l="건강 정보" style="display:flex;align-items:center;justify-content:space-between;height:54px;border-top:1px solid #eef1f5;border-bottom:1px solid #eef1f5;cursor:pointer"><span style="font-size:16px;font-weight:600;color:#191f28">건강 정보</span><span style="display:flex;align-items:center;gap:6px;font-size:14px;color:#8b95a1">${hv}<svg width="7" height="12" viewBox="0 0 7 12"><path d="M1 1l5 5-5 5" fill="none" stroke="#b0b8c1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>`,{maxHeight:'300px',overflowY:'auto',zIndex:8});
  blk.querySelector('[data-l]').addEventListener('click',e=>{e.stopPropagation();log('tap','건강 정보');go('ob4');});
  cover(c.cnt,20,740,362,28,'#fff',8);text(c.cnt,20,743,362,'<div style="text-align:center;font-size:14px;line-height:22px;font-weight:500;color:#697586;letter-spacing:-.2px;white-space:nowrap">마이 › 내 정보 수정에서 언제든 바꿀 수 있어요</div>').style.zIndex=9;
  btnLabel(c.cnt,20,785,362,56,'내 기준으로 지도 보기',true,()=>tab('map3d'));}},

/* map */
map3d:{img:'s0',name:'지도 3D',tabs:['c',[0,32,118,206],795,54],
 hs:[[12,57,378,50,'go:prod_search','','검색'],[349,172,41,41,'replace:map2d','','2D 전환'],[135,135,70,70,'go:store','','제로초이스'],[310,198,70,70,'go:store','','제로카페'],[192,368,70,70,'go:store','','식당 제로로'],[302,464,70,70,'go:store','','CU'],[340,612,70,70,'go:store','','제로베이커리'],[40,674,70,70,'go:store','','제로카페2'],[12,119,87,35,'toast:대체당 종류로 거를 수 있어요'],[110,119,72,35,'toast:내 기준에 맞는 매장만 보여요']]},
map2d:{img:'s1',name:'지도 2D',tabs:['c',[0,32,118,206],795,54],
 hs:[[12,57,378,50,'go:prod_search','','검색'],[349,172,41,41,'replace:map3d','','3D 전환'],[12,119,87,35,'toast:대체당 종류로 거를 수 있어요'],[110,119,72,35,'toast:내 기준에 맞는 매장만 보여요'],[167,712,97,80,'go:store','','제로베이커리 연남점'],[196,151,60,60,'toast:죠죠연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','죠죠연남점'],[182,222,60,60,'toast:제로카페 연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','제로카페 연남점'],[249,215,60,60,'toast:크리멜트 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','크리멜트'],[44,249,60,60,'toast:요미우돈교자 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','요미우돈교자'],[120,320,60,60,'toast:사이드테이블 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','사이드테이블'],[89,480,60,60,'toast:식당 제로로 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','식당 제로로'],[168,584,60,60,'toast:CU 연남점 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','CU 연남점'],[211,643,60,60,'toast:연남동그라미 · 정보를 모으는 중이에요. 제로베이커리 연남점을 눌러 보세요','','연남동그라미']]},
store:{name:'매장 반 시트 (실제 지도)',bg:'transparent',noHome:true,
 init(c){if(!TOWN_OK){const im=el('img','base');im.src='assets/s7.webp';c.cnt.style.background='#fff';c.cnt.appendChild(im);
   [[340,505,44,44,()=>tab('map3d'),'닫기'],[300,512,40,40,'toast:즐겨찾기에 담았어요','즐겨찾기'],[20,693,83,42,'toast:길찾기는 지도 앱으로 연결돼요','길찾기'],[111,693,99,42,'go:rp_menu','제보하기'],[0,490,402,40,'go:info_home','시트 올리기'],[20,540,280,110,'go:info_home','매장 정보'],[0,760,402,114,'go:info_home','사진']].forEach(([x,y,w,h,a,l])=>hsEl(c.cnt,x,y,w,h,a,l));return;}
  c.s.style.pointerEvents='none';c.s.style.background='transparent';c.cnt.style.background='transparent';
  const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',pointerEvents:'none',zIndex:25});sb.src='assets/statusbar.webp';c.s.appendChild(sb);
  const T=490-(H-PH);const sh=el('div','',{position:'absolute',left:0,top:px(T),width:'402px',height:'384px',pointerEvents:'auto',zIndex:5,touchAction:'none',filter:'drop-shadow(0 -6px 18px rgba(13,18,28,.10))',transition:'transform .28s cubic-bezier(.2,.8,.2,1)'});
  const im=el('img','',{width:'402px',display:'block',pointerEvents:'none'});im.src='assets/s7sheet.webp';im.draggable=false;sh.appendChild(im);c.cnt.appendChild(sh);
  [[340,15,44,44,()=>stack.length>1?back():tab('map3d'),'닫기'],[20,203,83,42,'toast:길찾기는 지도 앱으로 연결돼요','길찾기'],[111,203,99,42,'go:rp_menu','제보하기']].forEach(([x,y,w,h,a,l])=>hsEl(sh,x,y,w,h,a,l));favBtn(sh,306,28);addrDrop(sh,125);
  const hint=el('div','',{position:'absolute',left:0,top:'-34px',width:'402px',textAlign:'center',pointerEvents:'none'},'<span style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:16px;background:rgba(13,18,28,.72);color:#fff;font-size:12px;font-weight:600;letter-spacing:-.2px;animation:hintBob 1.6s ease-in-out infinite"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M6 15l6-6 6 6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>위로 올리면 매장 정보</span>');sh.appendChild(hint);setTimeout(()=>{hint.style.transition='opacity .4s';hint.style.opacity=0;},3800);
  let y0=null,dy=0,moved=false,t0=0;
  sh.addEventListener('pointerdown',e=>{if(e.target.closest('.hs'))return;y0=e.clientY;dy=0;moved=false;t0=performance.now();sh.style.transition='none';try{sh.setPointerCapture(e.pointerId);}catch(_){}});
  sh.addEventListener('pointermove',e=>{if(y0==null)return;dy=(e.clientY-y0)/(SCALE||1);if(Math.abs(dy)>6)moved=true;sh.style.transform=`translateY(${Math.max(-T+60,Math.min(60,dy))}px)`;});
  const end=()=>{if(y0==null)return;y0=null;sh.style.transition='transform .28s cubic-bezier(.2,.8,.2,1)';const v=dy/Math.max(1,performance.now()-t0);
    if(!moved){log('tap','시트 → 매장 정보');go('info_home');return;}
    if(dy<-70||v<-.45){sh.style.transform=`translateY(${-T+60}px)`;log('drag','시트 슬라이드업 → 매장 정보');setTimeout(()=>go('info_home','fade'),200);}
    else if(dy>110){sh.style.transform='translateY(420px)';log('drag','시트 내림');setTimeout(()=>stack.length>1?back():tab('map3d'),220);}
    else sh.style.transform='';};
  sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end);}},

/* store info */
...Object.fromEntries([['info_home','s2i',1300,'홈'],['info_menu','s3h',1518,'메뉴'],['info_review','s4g',996,'리뷰'],['info_photo','s5g',942,'사진'],['info_info','s6g',930,'정보']].map(([id,img,h,nm])=>[id,{img,h,bg:'#fff',name:'매장 정보 · '+nm,top:['s26t',62],topShow:'scroll',
 hs:IHS([[12,57,378,50,'go:prod_search','','검색'],[340,130,48,48,()=>tab('map3d'),'','닫기'],[20,316,83,41,'toast:길찾기는 지도 앱으로 연결돼요','','길찾기'],[111,316,99,41,'go:rp_menu','','제보하기'],
  [20,580,72,44,'replace:info_home','','탭 홈'],[95,580,75,44,'replace:info_menu','','탭 메뉴'],[172,580,75,44,'replace:info_review','','탭 리뷰'],[249,580,75,44,'replace:info_photo','','탭 사진'],[326,580,72,44,'replace:info_info','','탭 정보'],
  ...(id==='info_home'?[[20,1201,362,56,()=>{S._recStore='제로베이커리 연남점';go('record_new');},'','오늘 먹은 메뉴 기록하기'],[20,700,362,90,'replace:info_menu'],[20,790,362,90,'replace:info_menu'],[20,945,362,66,'go:prod_detail','','칠성사이다 제로']]:[])]),init(c){favBtn(c.cnt,306,140);addrDrop(c.cnt,237);if(id==='info_info'){cover(c.cnt,98,846,260,22,'#fff',6);text(c.cnt,100,846,240,'<div style="font-size:15px;line-height:21px;color:#191f28">02-332-1234</div>').style.zIndex=7;}if(id==='info_home'){infoMenuRows(c);myVisits(c);hdrFix(c,'s2i',625.7,625.7,15.5);hdrFix(c,'s2i',891.7,891.7,15.5);hdrFix(c,'s2i',1069.7,1062.7,15.5);}if(id==='info_menu'){infoMenuTab(c);hdrFix(c,'s3h',625.7,625.7,15.5);hdrFix(c,'s3h',1079.7,1079.7,15.5);}if(id==='info_photo')photoFilter(c);}}])),

/* 제보 */
...Object.fromEntries([['rp_menu','s9b','all'],['rp_menu_pkg','s11b','pkg'],['rp_menu_mfg','s12b','mfg']].map(([id,img,kind])=>[id,{img,top:['s26t',62],name:'제보 · 메뉴 선택',
 hs:[[14,58,36,36,'back','','뒤로'],[20,282,56,35,'replace:rp_menu','','전체'],[82,282,83,35,'replace:rp_menu_mfg','','매장 제조'],[171,282,68,35,'replace:rp_menu_pkg','','완제품']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const items=RPM.filter(m=>kind==='all'||m[4]===kind);
  const L=el('div','ov dyn',Object.assign(box(0,322,402,10),{height:'auto',background:'#fff',zIndex:6,paddingTop:'4px'}));c.cnt.appendChild(L);
  L.innerHTML=items.map(m=>rpRow(m,S.menuSel.has(m[0]))).join('');
  L.addEventListener('click',e=>{const r=e.target.closest('[data-rk]');if(r){e.stopPropagation();const k=r.dataset.rk;S.menuSel.has(k)?S.menuSel.delete(k):S.menuSel.add(k);log('select','메뉴 '+k);this.paint(c);return;}});
  const H=Math.max(874,322+4+items.length*96+160);c.cnt.style.height=H+'px';cover(c.cnt,0,322,402,H-322,'#fff',5).classList.add('dyn');
  rpSearchList(c,()=>this.paint(c));
  if(c._btn)c._btn.textContent=`선택한 메뉴 ${S.menuSel.size}개`;},
 init(c){S._rpKind='store';rpSearchInit(c,()=>this.paint(c));
  const fade=el('div','ov',Object.assign(box(0,712,402,162),{background:'linear-gradient(rgba(255,255,255,0),#fff 16%)',zIndex:9,pointerEvents:'none'}));c.s.appendChild(fade);
  const dl=el('div','ov',Object.assign(box(40,738,322,26),{display:'flex',alignItems:'center',justifyContent:'center',gap:'4px',fontSize:'15px',fontWeight:500,color:'#4e5968',letterSpacing:'-.2px',cursor:'pointer',zIndex:10}),'메뉴가 없어요 · 직접 입력할게요<svg width="7" height="12" viewBox="0 0 7 12"><path d="M1 1l5 5-5 5" fill="none" stroke="#8b95a1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');dl.addEventListener('click',e=>{e.stopPropagation();log('tap','메뉴 직접 입력');toast('직접 입력은 다음 버전에서 열려요');});c.s.appendChild(dl);
  c._btn=btnLabel(c.s,20,785,362,56,'선택한 메뉴 0개',true,()=>{if(!S.menuSel.size){toast('제보할 메뉴를 골라 주세요');return;}go('rp_a');});c._btn.style.zIndex=10;
  this.paint(c);}}])),
...Object.fromEntries([['rp_a','a','pa','저당 소금빵','부드럽고 담백한 저당 소금빵','2026-11-01','17:05'],['rp_b','b','pb','초코 단백질바','진한 초콜릿 풍미의 든든한 단백질 간식','2026-10-28','13:00']].map(([id,k,pk,pname,pdesc,dd,dt])=>[id,{h:1030,bg:'#f8fafc',noHome:true,name:'제보 · 감미료 입력 '+k,
 paint(c){repForm(c,k,pk,pname,pdesc,dd,dt);},init(c){this.paint(c);}}])),
etc_route:{h:290,name:'확인경로 · 기타 직접 입력',init(c){const k=S._etcK||'a';c.cnt.innerHTML='';const w=el('div','',{padding:'14px 22px 0'});w.innerHTML='<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 22px"></div><div style="font-size:20px;font-weight:700;color:#191f28">어떻게 확인했나요?</div><div style="font-size:14px;color:#8b95a1;margin-top:6px">확인한 방법을 직접 적어 주세요</div>';
  const inp=el('input','',{width:'100%',boxSizing:'border-box',marginTop:'18px',height:'52px',border:'1.5px solid #0d121c',borderRadius:'14px',padding:'0 16px',font:'inherit',fontSize:'16px',outline:'none',color:'#191f28',caretColor:'#ff427b'});inp.placeholder='예) 매장 SNS 공지, 영수증 등';inp.value=S.rep['e'+k]||'';inp.maxLength=30;inp.addEventListener('click',e=>e.stopPropagation());w.appendChild(inp);c.cnt.appendChild(w);
  const ok=()=>{const v=inp.value.trim();S.rep['e'+k]=v;const pk='p'+k;if(v)S.rep[pk].add('기타');else S.rep[pk].delete('기타');log('input','확인경로 기타='+v);closeOverlay();setTimeout(()=>{S._etcRe&&S._etcRe();},30);};
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')ok();});const b=btnLabel(c.cnt,20,186,362,54,'입력 완료',true,ok);setTimeout(()=>{try{inp.focus();}catch(_){}},320);}},

sw_a:{h:789,name:'감미료 선택 시트',init(c){swSheet(c,'a');}},
sw_p:{h:789,name:'감미료 선택 시트 · 제품',init(c){swSheet(c,'p');}},
sw_b:{h:789,name:'감미료 선택 시트',init(c){swSheet(c,'b');}},
rp_confirm:{bg:'#f8fafc',noHome:true,name:'제보 · 최종 확인',
 init(c){const R=S.rep;const two=S.menuSel.size>=2;c.cnt.innerHTML='';c.cnt.style.background='#f8fafc';
  const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',zIndex:5,pointerEvents:'none'});sb.src='assets/statusbar.webp';c.cnt.appendChild(sb);
  const top=el('div','ov',Object.assign(box(0,52,402,52),{display:'flex',alignItems:'center',justifyContent:'center',zIndex:6}),`<div class="bk" style="position:absolute;left:8px;top:4px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="13" height="22" viewBox="0 0 13 22"><path d="M11 2L2.5 11l8.5 9" fill="none" stroke="#0d121c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div style="font-size:16px;font-weight:500;color:#0d121c">${S._rpKind==='prod'?'제품 제보':'제로베이커리 연남점'}</div>`);c.cnt.appendChild(top);top.querySelector('.bk').addEventListener('click',e=>{e.stopPropagation();back();});
  const M=[['a','저당 소금빵','부드럽고 담백한 저당 소금빵','2026-11-01','17:05'],['b','초코 단백질바','진한 초콜릿 풍미의 든든한 단백질 간식','2026-10-28','13:00']].slice(0,two?2:1);
  const row=(l,v)=>`<div style="display:flex;gap:14px;padding:7px 0"><div style="width:62px;flex:none;font-size:13px;line-height:18px;color:#697586;padding-top:3px">${l}</div><div style="flex:1;min-width:0;font-size:14px;color:#0d121c;line-height:1.55">${v}</div></div>`;
  const f=el('div','ov',Object.assign(box(0,112,402,0),{height:'auto',padding:'0 20px',boxSizing:'border-box'}));c.cnt.appendChild(f);
  f.innerHTML=`<div style="display:flex;gap:8px;margin:8px 0 0">${[0,1,2].map(i=>`<i style="flex:1;height:5px;border-radius:2.5px;background:${i<=2?'#0d121c':'#cdd5df'}"></i>`).join('')}</div>
   <div style="display:flex;align-items:center;justify-content:space-between;margin:40px 0 16px"><div style="font-size:24px;font-weight:700;color:#0d121c;letter-spacing:-.4px">제보 내용을 확인해 주세요</div><span style="flex:none;font-size:14px;font-weight:700;color:#0d121c;background:#e9edf2;border-radius:14px;padding:6px 12px">메뉴 ${M.length}개</span></div>`+
   M.map(([k,n,d,dd,dt])=>{const PP=rpPick(k);if(PP){n=PP.n;d=PP.d;}const sw=R['t'+k]===false?'<span style="color:#8b95a1">대체감미료 없음</span>':`<div style="display:flex;flex-wrap:wrap;gap:6px">${(R[k]||[]).map(x=>sprT(x)||recTag(x)).join('')||'<span style="color:#b0b8c1">미입력</span>'}</div>`;
    const routes=[...(R['p'+k]||[])].map(p=>p==='기타'&&R['e'+k]?'기타: '+R['e'+k].replace(/[<>&]/g,''):p).join('<br>')||'<span style="color:#b0b8c1">미입력</span>';
    const ph=((R.ph||{})[k]||['assets/rp_att_'+k+'.webp']).map(u=>`<img src="${u}" style="width:88px;height:88px;border-radius:12px;object-fit:cover">`).join('');const D=((R.dd||{})[k])||[dd,dt];
    return `<div style="background:#fff;border-radius:18px;margin-bottom:12px;overflow:hidden"><div style="display:flex;align-items:center;gap:16px;padding:14px;border-bottom:1px solid #f2f4f6"><img src="${PP?PP.img:'assets/rp_prod_'+k+'.webp'}" style="width:76px;height:76px;border-radius:14px;flex:none;object-fit:cover"><div><div style="font-size:18px;font-weight:700;color:#0d121c;letter-spacing:-.36px">${n}</div><div style="font-size:13px;font-weight:500;line-height:18px;color:#697586;margin-top:8px">${d}</div></div></div><div style="padding:10px 16px 12px">${row('감미료',sw)}${row('확인경로',routes)}${row('첨부자료',`<div style="display:flex;gap:6px;flex-wrap:wrap">${ph||'<span style="color:#b0b8c1">없음</span>'}</div>`)}${row('확인날짜',D[0].replace(/-/g,'.')+' · '+D[1])}</div></div>`;}).join('');
  requestAnimationFrame(()=>{c.cnt.style.height=Math.max(874,112+f.offsetHeight+170)+'px';});
  const bar=el('div','dyn',{position:'absolute',left:0,right:0,bottom:0,height:'130px',background:'linear-gradient(to bottom,rgba(248,250,252,0),#f8fafc 30%)',zIndex:20});c.s.appendChild(bar);
  btnLabel(bar,20,30,362,56,'제보 완료 및 검수 요청',true,()=>{log('submit','제보 완료 '+M.length+'개');go('rp_done');});}},
rp_done:{img:'s19n',name:'제보 완료 · 보상',dur:2.4,hs:[[14,58,36,36,()=>tab('map3d'),'','뒤로']],
 anim:[{k:'aura',b:[157.1,287.0,210.7,210.7],c:['#ff4d80','73','2e'],bl:18,t:'O:0=0.7C,1.2=1,2.4=0.7 TY:0=3C,1.35=-9,2.4=3'},
  {k:'aura',b:[123.2,430.9,245.2,245.2],c:['#21ccd1','73','2e'],bl:18,t:'O:0=0.6C,1.1=1O,2.4=0.6 TY:0=0C,0.88=0C,1.18=-7O,1.53=0I,2.4=0C S:0=0.95C,0.9=1.12,2.4=0.95'},
  {k:'aura',b:[5,330.7,223.2,223.2],c:['#ff991f','73','2e'],bl:18,t:'TY:0=0C,0.08=0C,0.43=-20O,0.78=0I,1.2=0C,1.28=0C,1.63=-20O,1.98=0I,2.4=0C'},
  {k:'ell',b:[58.7,531.0,115.7,18.2],c:'#ff991f38',bl:5,t:HOPSH},
  {k:'img',src:'L_35879',b:[174,305.3,177.7,174.1],t:'O:0=1C,0.95=1C,1=0O,1.25=0C,1.3=1O,2=1C,2.05=0O,2.15=0C,2.2=1O TY:0=0C,1.2=-12,2.4=0 R:0=0C,0.6=8,1.8=-8,2.4=0'},
  {k:'img',src:'L_35899',b:[174,305.3,177.7,174.1],t:'O:0=0C,0.95=0C,1=1O,1.25=1C,1.3=0O,2=0C,2.05=1O,2.15=1C,2.2=0O TY:0=0C,1.2=-12,2.4=0 R:0=0C,0.6=8,1.8=-8,2.4=0'},
  {k:'img',src:'L_35938',b:[138.1,445.3,217.7,221.2],t:'O:0=1C,0.85=1C,0.9=0O,1.9=0C,1.95=1O TY:0=0C,0.8=0C,1.1=-10O,1.45=0I,2.4=0C R:0=0C,1.1=-5O,1.8=3,2.4=0 S:0=1C,0.8=1.06,1.1=0.97O,1.35=1.03C,2.4=1'},
  {k:'img',src:'L_35962',b:[138.1,445.3,217.7,221.2],t:'O:0=0C,0.85=0C,0.9=1O,1.9=1C,1.95=0O TY:0=0C,0.8=0C,1.1=-10O,1.45=0I,2.4=0C R:0=0C,1.1=-5O,1.8=3,2.4=0 S:0=1C,0.8=1.06,1.1=0.97O,1.35=1.03C,2.4=1'},
  {k:'img',src:'L_36027',b:[28,353.6,177.3,177.3],t:'O:0=1C,0.12=1C,0.17=0O,0.6=0C,0.65=1O,1.32=1C,1.37=0O,1.8=0C,1.85=1O R:0=0C,0.35=-6O,0.7=0I,1.55=6O,1.9=0I,2.4=0C '+HOP26},
  {k:'img',src:'L_36069',b:[28,353.6,177.3,177.3],t:'O:0=0C,0.12=0C,0.17=1O,0.6=1C,0.65=0O,1.32=0C,1.37=1O,1.8=1C,1.85=0O R:0=0C,0.35=-6O,0.7=0I,1.55=6O,1.9=0I,2.4=0C '+HOP26},
  ...sparks([[42.6,345.3,12,[.25,1.45],1],[359.6,306.3,14,[.85,2.05],1],[371.6,476.3,10,[1.35],-1],[178.1,346.8,9,[.55,1.75],1],[59.6,586.3,10,[1.85],-1],[340.6,607.3,8,[1.15],1],[151.1,567.8,7,[],-1]],['#ffb23e','#ff5c8d','#2cd3d4','#9b7bff','#ffcf3e','#7fa9ff','#ff8a3d'])],
 init(c){cover(c.cnt,16,120,370,84,'#fff',3);text(c.cnt,0,132,402,'<div style="text-align:center;font-size:23px;font-weight:700;color:#0d121c;letter-spacing:-.5px;line-height:32px;white-space:nowrap">새로운 단맛의 단서를 남겨주셨네요!</div>').style.zIndex=4;text(c.cnt,0,176,402,`<div style="text-align:center;font-size:13px;line-height:18px;color:#6b7684">${S._rpKind==='prod'?'제품 정보가 접수됐어요.<br>검수 후 반영되면 포인트가 지급돼요!':(S.menuSel.size>=2?2:1)+'개의 메뉴 정보가 접수됐어요.<br>검수 후 지도에 반영되면 포인트가 지급돼요!'}</div>`);btnLabel(c.cnt,20,785,362,56,'지도로 돌아가기',true,()=>tab('map3d'));},
 enter(){if(!S._firstReport){S._firstReport=1;S.points+=100;setTimeout(()=>{if(cur()&&cur().id==='rp_done')popup('p48');},1700);}}},

/* community */
comm:{img:'s59',h:1660,bg:'#f4f6f9',name:'커뮤니티 홈',top:['s59t',108],bot:['s59m',169],tabs:['b',TB_STD,795,54],
 hs:[[290,124,90,36,()=>{S._vOwner=null;go('village');},'','구경하기'],[16,175,370,145,()=>{S._vOwner=null;go('village');},'','나의 마을'],[30,340,58,82,'go:dict','','사전'],[125,340,58,82,'go:badges','','뱃지'],[219,340,58,82,'go:mission','','미션'],[313,340,58,82,'go:points','','포인트'],[16,450,370,138,'go:mission','','공동 미션'],
  [32,845,40,40,'sheet:prof1','','달지 주민 프로필'],[16,880,370,363,'go:post','','게시글 1'],[32,1283,40,40,'sheet:prof2','','제로러버 프로필'],[16,1320,370,150,'go:post','','게시글 2'],
  [350,60,40,40,'toast:새 알림이 없어요','t','알림'],[322,705,62,62,'go:write','b','글쓰기']],
 init(c){hsEl(c.ft,346,62,40,40,'toast:새 알림이 없어요','알림');commTabs(c);}},
post:{img:'s60',h:1147,bg:'#f4f6f9',name:'게시글 상세',top:['s60t',104],bot:['s60m',95],
 hs:[[12,56,40,40,'back','t','뒤로'],[340,56,50,40,'toast:신고·공유 메뉴','t','더보기'],[16,603,370,90,'go:store','','매장 카드'],[32,128,40,40,'sheet:prof1','','작성자']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const lk=S.likes.post,bm=S.likes.bm,fl=S.follow.p1;
  const f=el('div','ov dyn',Object.assign(box(298,131,76,32),{background:'#fff',display:'flex',alignItems:'center',justifyContent:'flex-end',pointerEvents:'none'}),'<span style="display:inline-flex;align-items:center;height:28px;padding:0 11px;border-radius:14px;background:#f2f4f6;font-size:13px;font-weight:600;color:#333d4b;letter-spacing:-.2px">검수 중</span>');c.cnt.appendChild(f);
  const h=el('div','ov dyn',Object.assign(box(32,546,52,30),{background:'#fff',display:'flex',alignItems:'center',gap:'6px',cursor:'pointer',fontSize:'15px',fontWeight:600}),`<svg width="23" height="21" viewBox="0 0 24 22"><path d="M12 21S2 14.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.5C22 14.5 12 21 12 21z" fill="${lk?'#ff427b':'none'}" stroke="${lk?'#ff427b':'#0d121c'}" stroke-width="2"/></svg>${lk?9:8}`);h.addEventListener('click',e=>{e.stopPropagation();S.likes.post=!lk;log('tap','좋아요');this.paint(c);});c.cnt.appendChild(h);
  const k=el('div','ov dyn',Object.assign(box(326,546,50,30),{background:'#fff',display:'flex',alignItems:'center',gap:'6px',cursor:'pointer',fontSize:'15px',fontWeight:600}),`<svg width="17" height="21" viewBox="0 0 17 22"><path d="M2 2h13v18l-6.5-4.5L2 20z" fill="${bm?'#0d121c':'none'}" stroke="#0d121c" stroke-width="2" stroke-linejoin="round"/></svg>${bm?13:12}`);k.addEventListener('click',e=>{e.stopPropagation();S.likes.bm=!bm;log('tap','스크랩');this.paint(c);});c.cnt.appendChild(k);},
 init(c){this.paint(c);postRev(c);const i=el('input','inp',Object.assign(box(74,797,236,40),{fontSize:'15px',background:'#f2f4f6'}));i.placeholder='따뜻한 댓글을 남겨주세요';c.fb.appendChild(i);i.style.top='';i.style.bottom='37px';
  const s=el('div','hs',{left:'335px',bottom:'36px',width:'48px',height:'48px'});s.addEventListener('click',e=>{e.stopPropagation();if(!i.value.trim()){toast('댓글을 입력해 주세요');return;}log('comment',i.value);i.value='';toast('댓글을 남겼어요');});c.fb.appendChild(s);c.fb.querySelectorAll('img')[0].style.pointerEvents='none';}},
prof1:{img:'s51b',h:453,name:'프로필 · 달지 주민',hs:[[20,365,177,51,()=>{S._vOwner='p1';closeOverlay(true);go('village');},'','마을 구경하기'],],
 init(c){profInit(c,'p1','달지 주민');}},
prof2:{img:'s52b',h:453,name:'프로필 · 제로러버',hs:[[20,365,177,51,()=>{S._vOwner='p2';closeOverlay(true);go('village');},'','마을 구경하기'],],
 init(c){profInit(c,'p2','제로러버');}},
write:{img:'s53',name:'글쓰기',hs:[[14,58,36,36,'back','','뒤로'],[106,490,92,34,'toast:감미료 성분을 추가할 수 있어요 (데모)']],
 paint(c){c.cnt.querySelectorAll('.seg').forEach(e=>e.remove());c.cnt.querySelectorAll('.segc').length||cover(c.cnt,16,130,370,54,'#fff').classList.add('segc');[[20,'정보 공유',177],[205,'궁금해요',177]].forEach(([x,t,w])=>{const on=(S.cat||'정보 공유')===t;const b=el('div','chip seg',Object.assign(box(x,135,w,44),{borderRadius:'12px',fontSize:'16px',background:on?'#fff':'#f2f4f6',border:on?'1.5px solid #0d121c':'1.5px solid #f2f4f6',color:on?'#0d121c':'#6b7684',fontWeight:on?700:500}),t);b.addEventListener('click',e=>{e.stopPropagation();S.cat=t;this.paint(c);});c.cnt.appendChild(b);});},
 init(c){this.paint(c);const t=el('input','inp',Object.assign(box(20,225,362,45),{background:'#f2f4f6',borderRadius:'12px',padding:'0 16px',fontSize:'16px'}));t.placeholder='제목을 입력해 주세요';const a=el('textarea','inp',Object.assign(box(20,316,362,129),{background:'#f2f4f6',borderRadius:'12px',padding:'14px 16px',fontSize:'16px',resize:'none',lineHeight:'1.5'}));a.placeholder='먹어본 제품, 매장 정보, 몸의 반응 등을\n자유롭게 남겨주세요';c.cnt.append(t,a);
  writeExtra(c,t,a);}},
village:{img:'s58k',h:874,bg:'#e2d6d9',name:'내 마을',noHome:false,
 init(c){villageInit(c);}},

/* mission & quiz */
mission:{img:'s39',h:942,name:'미션 홈',top:['s39t',104],bot:['s39m',95],tabs:['b',TB_STD,795,54],
 hs:[[12,56,40,40,'back','t','뒤로'],[31,268,117,38,()=>{S.quiz={};go('q1');},'','퀴즈 풀러 가기'],[20,160,362,155,()=>{S.quiz={};go('q1');},'','퀴즈 카드'],[20,705,362,80,'go:badges','','꾸준한 탐험가']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const pb=cover(c.cnt,314,630,76,48,'#fff',5);pb.classList.add('dyn');const done=!!S.shareDone;const pill=el('div','ov dyn',Object.assign(box(322.3,640.3,59.4,27.3),{zIndex:6,borderRadius:'14px',background:done?'#f2f4f6':'#0d121c',color:done?'#8b95a1':'#fff',fontSize:'14px',fontWeight:700,display:'flex',alignItems:'center',justifyContent:'center',letterSpacing:'-.2px',pointerEvents:'none'}),done?'완료':'받기');c.cnt.appendChild(pill);if(!done){const h=el('div','hs dyn',box(314,632,76,44));h.addEventListener('click',e=>{e.stopPropagation();S.shareDone=true;S.points+=30;log('tap','공유 포인트 받기');toast('+30P를 받았어요');this.paint(c);});c.cnt.appendChild(h);}},
 init(c){this.paint(c);cover(c.cnt,86,768,240,20,'#fff',5);text(c.cnt,90.3,769.5,236,'<div style="font-size:13px;line-height:17px;color:#697586;letter-spacing:-.2px">미션 3개만 더 하면 뱃지를 받아요 ›</div>').style.zIndex=6;}},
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
  [160,493,80,120,()=>badgeInfo('lock','2/3'),'','잠긴 뱃지 2/3'],[280,493,80,120,()=>badgeInfo('lock','7/10'),'','잠긴 뱃지 7/10'],[40,660,80,120,()=>badgeInfo('lock','4/7'),'','잠긴 뱃지 4/7'],[160,660,80,120,()=>badgeInfo('lock','3/10'),'','잠긴 뱃지 3/10'],[280,660,80,120,()=>badgeInfo('lock','1/5'),'','잠긴 뱃지 1/5']],
 init(c){cover(c.cnt,16,108,370,137,'#fff',5);text(c.cnt,20,112,362,`<div style="height:129px;box-sizing:border-box;background:#f2f4f6;border-radius:24px;display:flex;align-items:center;gap:18px;padding:0 20px 0 17px"><img src="assets/medal_next.webp" alt="" style="width:58px;height:65.5px;flex:none;display:block;margin:0 6px"><div style="flex:1;min-width:0"><span style="display:inline-flex;align-items:center;height:22px;padding:0 9px;border-radius:11px;background:#0d121c;color:#fff;font-size:12px;font-weight:600;letter-spacing:-.2px">다음 도전</span><div style="font-size:19px;font-weight:700;color:#0d121c;line-height:24px;letter-spacing:-.4px;margin-top:6px">꾸준한 탐험가</div><div style="font-size:14px;color:#6b7684;line-height:20px;letter-spacing:-.3px;margin-top:2px;white-space:nowrap">미션 3개만 더 하면 얻을 수 있어요</div><div style="display:flex;align-items:center;gap:10px;margin-top:9px"><div style="flex:1;height:6px;border-radius:3px;background:#fff;overflow:hidden"><div style="width:70%;height:100%;border-radius:3px;background:#0d121c"></div></div><span style="font-size:14px;font-weight:700;color:#0d121c;letter-spacing:-.2px;white-space:nowrap">7 / 10</span></div></div></div>`).style.zIndex=6;}},
badge_sheet:{get h(){return S._badge==='lock'?436:472;},name:'뱃지 상세',init(c){const b=BADGES[S._badge]||BADGES.first,lock=S._badge==='lock';const esc=t=>String(t).replace(/[<>&]/g,'');
  const today=new Date(),fmt=d=>`${d.getFullYear()}. ${d.getMonth()+1}. ${d.getDate()}`;const date=S._badge==='first'&&S._firstReport?fmt(today):b.date;
  const medal=lock?`<div style="width:120px;height:120px;border-radius:50%;background:#eef1f5;display:flex;align-items:center;justify-content:center;font-size:52px;font-weight:800;color:#c5cdd8">?</div>`:`<img src="assets/medal_${S._badge}.webp" style="width:120px;height:112px;display:block">`;
  const rows=lock?[['진행 상황',`${esc(S._badgeProg)} 달성`],['받는 방법','조건을 채우면 공개돼요']]:[['뱃지 종류',`<span style="display:inline-flex;align-items:center;gap:6px"><i style="width:8px;height:8px;border-radius:50%;background:${b.col};display:inline-block"></i>${b.kind}</span>`],['획득 날짜',date],['받은 보상',`<b style="color:#191f28">${b.reward}</b>`]];
  text(c.cnt,0,0,402,`<div style="display:flex;flex-direction:column;align-items:center;padding:30px 24px 0">
   <div style="width:40px;height:4px;border-radius:2px;background:#d9dce1;margin:-16px 0 14px"></div>${medal}
   <div style="margin-top:12px;font-size:22px;font-weight:700;color:#191f28">${lock?'아직 비밀 뱃지예요':b.name}</div>
   <div style="margin-top:6px;font-size:14px;color:#6b7684;text-align:center;line-height:1.5">${lock?'조금만 더 하면 어떤 뱃지인지 볼 수 있어요':b.desc}</div>
   <div style="align-self:stretch;margin-top:18px;background:#f8fafc;border-radius:16px;padding:6px 16px">${rows.map(([k,v],i)=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:11px 0;${i?'border-top:1px solid #eef1f5;':''}font-size:14px"><span style="color:#8b95a1;flex:none">${k}</span><span style="color:#333d4b;text-align:right;word-break:keep-all">${v}</span></div>`).join('')}</div></div>`);
  btnLabel(c.cnt,20,c.D.h-76,362,56,'확인',true,()=>closeOverlay());}},
...Object.fromEntries(['p47','p48','p49','p50'].map(p=>[p,{img:p,b:[34,182,334,535],hs:[[22,411,290,55,()=>{closeOverlay(true);if(cur().id!=='badges')go('badges');},'','내 뱃지 보기'],[120,480,94,36,'close','','닫기']]}])),

/* dictionary */
dict:{img:'s38',h:1463,name:'감미료 사전',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로'],[20,307,108,148,'go:dict_ery','','에리스리톨'],[274,645,108,148,()=>openDict('알룰로스'),'','알룰로스'],[274,813,108,148,()=>openDict('스테비아'),'','스테비아'],[20,1149,108,148,()=>openDict('아스파탐'),'','아스파탐']],
 init(c){if(S._dictNew){dictNewMode(c);return;}dictTabs(c);const FOUND=['에리스리톨','알룰로스','스테비아','아스파탐'];DGRID.forEach((row,r)=>row.forEach((n,k)=>{if(FOUND.includes(n))return;hsEl(c.cnt,[20,147,274][k],DROWY[r]-1,108,148,()=>openDict(n,true),'미발견 '+n);}));}},
dict_ery:{img:'s37',h:1212,name:'사전 · 에리스리톨',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로']],eryFix(c){const H=c.cnt;cover(H,0,410,402,313,'#fff',4);
  const info=el('div','ov',Object.assign(box(0,410,402,10),{height:'auto',zIndex:5,padding:'15px 24px 28px',boxSizing:'border-box',background:'#fff'}),`<div style="font-size:30px;font-weight:800;letter-spacing:-.6px;line-height:36px">에리스리톨</div><div style="font-size:14px;color:#8b95a1;margin-top:6px">Erythritol, meso-Erythritol, E968, INS 968</div>
   <p style="font-size:16px;line-height:1.65;color:#333d4b;margin:20px 0;word-break:normal">에리스리톨은 과일이나 발효식품 등에 자연적으로 존재하는 당알코올 계열의 감미료예요. 설탕과 비슷한 단맛을 내면서 열량이 매우 낮아요. 제로 음료, 저당 디저트, 가공식품 등에 사용되며, 입안에서 특유의 시원한 느낌이 날 수 있어요.</p>
   <div style="background:#f2f4f6;border-radius:16px;padding:16px"><div style="display:flex;align-items:center;gap:6px;font-weight:600;font-size:14px;line-height:18px;color:#0d121c">${ICON_REF} 주의</div><div style="font-size:13px;line-height:19.5px;color:#4e5968;margin-top:6px">일일섭취허용량은 체중 1kg당 0.5g(EFSA 기준)이에요. 과량 섭취 시 복부 팽만이나 설사가 나타날 수 있으므로, 소화기가 예민하다면 섭취량에 주의해 주세요.</div></div>`);H.appendChild(info);
  const rest=el('div','ov',Object.assign(box(0,776,402,1212-723),{zIndex:5,pointerEvents:'none',background:'url(assets/s37.webp) 0 -723px/402px auto no-repeat'}));H.appendChild(rest);
  const hs=hsEl(H,20,1033,362,44,()=>toast('식약처 기준 문서로 연결돼요'),'국내 사용 및 표시 기준');
  const fit=()=>{const ih=info.offsetHeight;if(!ih)return requestAnimationFrame(fit);const bot=410+ih,d=bot-723;rest.style.top=bot+'px';H.style.height=(1212+d)+'px';const hh=H.querySelectorAll('.hs');hh.forEach(e=>{if(e.dataset.l==='국내 사용 및 표시 기준')e.style.top=(980+d)+'px';});};fit();},
 paint(c){thumbs(c,'에리스리톨',302,420);},init(c){const H=c.cnt;cover(H,0,0,402,440,'#ffeef3',4);const im=dictHero(H,'L_46260',4);animate(im,'TY:0=0C,1.2=-10,2.4=0 R:0=0C,1.2=-4,2.4=0',2.4);H.appendChild(el('div','ov',Object.assign(box(0,395,402,60),{zIndex:4,background:'#fff',borderRadius:'32px 32px 0 0',boxShadow:'0 -10px 30px rgba(0,0,0,.05)'})));this.paint(c);this.eryFix(c);}},
dict_x:{h:874,name:'사전 · 상세',top:['s37t',104],hs:[[8,52,40,36,'back','t','뒤로']],init(c){dictPage(c);},paint(c){thumbs(c,S.dictName,302,420);}},

/* records */
my_record:{img:'s34',h:900,name:'마이 · 기록',top:['s34t',194],bot:['s34mt',152],tabs:['b',TB_STD,795,54],
 hs:[[120,64,140,60,'go:my_edit','t','내 정보'],[330,718,56,56,'go:record_new','b','기록 추가']],
 init(c){recordList(c);myHeader(c,'rec');recMonthNav(c);const ib=el('div','ov',Object.assign(box(20,200,362,0),{}),'');ib.remove();const g=el('div','chip',Object.assign(box(282,84,102,30),{height:'30px',borderRadius:'15px',fontSize:'12.5px',fontWeight:700,background:'#f2f4f6',color:'#333d4b',zIndex:9,gap:'4px'}),'내 성분 정보');g.addEventListener('click',e=>{e.stopPropagation();log('tap','내 성분 정보');sheet('ing_sheet');});c.ft.appendChild(g);const f=el('div','ov',Object.assign(box(334,-4,52,52),{borderRadius:'50%',background:'#0d121c',display:'flex',alignItems:'center',justifyContent:'center',boxShadow:'0 4px 12px rgba(13,18,28,.18)',pointerEvents:'none',zIndex:6}),'<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 3v16M3 11h16" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>');c.fb.appendChild(f);}},
my_report:{img:'s33b',h:1308,name:'마이 · 리포트',top:['s34t',194],bot:['s34mt',152],tabs:['b',TB_STD,795,54],
 hs:[[120,64,140,60,'go:my_edit','t','내 정보'],[17,960,363,40,()=>{S._vOwner=null;go('village');},'','MY MAP'],[17,1004,363,40,'toast:내가 쓴 리뷰를 모아 볼 수 있어요'],[17,1048,363,40,'toast:내 제보 내역을 볼 수 있어요'],[17,1092,363,40,'toast:방문한 매장 기록이에요'],[17,1136,363,40,'toast:사업자 모드는 별도 승인이 필요해요']],
 init(c){cover(c.cnt,0,1210,402,98);cover(c.fb,330,0,72,60).style.zIndex=9;
  myHeader(c,'rep');reportMonth(c);cover(c.cnt,0,926,402,30,'#fff',5);cover(c.cnt,0,942.5,402,12,'#f9fbfb',5);}},
record_view:{img:'s35',bg:'#f8fafc',name:'기록 보기',hs:[[12,56,40,40,'back','','뒤로'],[20,350,362,90,'go:dict_ery','','첨가된 감미료']],
 init(c){cover(c.cnt,28,403,300,34,'#fff',4);text(c.cnt,34,405,300,`<div style="display:flex;gap:6px">${['알룰로스','에리스리톨'].map(n=>`<span style="display:inline-flex;zoom:1.24">${sprT(n)}</span>`).join('')}</div>`);}},
record_view2:{img:'s35',bg:'#f8fafc',name:'기록 보기 (다른 기록)',hs:[[12,56,40,40,'back','','뒤로']],
 init(c){const r=S.recOpen||REC_BASE[1];const E=t=>String(t||'').replace(/[<>&]/g,'');cover(c.cnt,0,112,402,700,'#f8fafc',5);
  const fac=!!r.fac||r.st==='공장제 식품';const store=r.st==='공장제 식품'?'':r.st;const dt=(r.d||'').slice(0,10).replace(/\./g,'. ');
  const CHK=on=>on?'<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="11" fill="#0d121c"/><path d="M6.5 11.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="10.2" fill="#fff" stroke="#d1d6db" stroke-width="1.6"/></svg>';
  const CH='<svg width="8" height="14" viewBox="0 0 8 14" style="flex:none"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const L='font-size:17px;font-weight:500;color:#191f28;letter-spacing:-.3px;white-space:nowrap',V='font-size:16px;color:#4e5968;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis';
  const row=(l,right,h=52,extra='')=>`<div style="height:${h}px;display:flex;align-items:center;justify-content:space-between;gap:12px;${extra}"><span style="${L}">${l}</span><span style="display:flex;align-items:center;gap:10px;min-width:0">${right}</span></div>`;
  const pill=t=>`<span style="display:inline-flex;align-items:center;height:32px;padding:0 13px;border-radius:16px;background:#eceef1;font-size:15px;color:#191f28;white-space:nowrap">${t}</span>`;
  const cd=(inner,pad='0 14px')=>`<div style="background:#fff;border-radius:16px;padding:${pad}">${inner}</div>`;
  const w=text(c.cnt,20,125,362,`<div style="display:flex;flex-direction:column;gap:17px">
   ${cd(row(E(r.m),''),'0 14px')}
   ${cd(row('공장제 식품',CHK(fac))+row(fac?'제조사':'매장명',`<span style="${V}">${E(store||'-')}</span>${CH}`,52,'border-top:1px solid #eceef1')+row('시간',pill(dt)+(r.time?pill(E(r.time)):''),52,'border-top:1px solid #eceef1'))}
   <div data-sw style="background:#fff;border-radius:16px;padding:14px 14px 15px;cursor:pointer"><div style="display:flex;align-items:center;justify-content:space-between"><span style="${L}">첨가된 감미료</span>${CH}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${(r.sw||[]).map(n=>sprT(n)?`<span style="display:inline-flex;zoom:1.24">${sprT(n)}</span>`:n).join('')||'<span style="font-size:14px;color:#8b95a1">기록한 감미료가 없어요</span>'}</div></div>
   ${cd(row('신체 반응',`<span style="${V}">${E((r.b||[]).join(', ')||'괜찮았어요')}</span>${CH}`))}
   ${cd(`<div style="padding:14px 0 15px"><div style="${L}">메모</div><div style="font-size:14px;color:#4e5968;margin-top:4px;line-height:20px">${E(r.memo||'메모가 없어요')}</div></div>`)}
   ${cd(row('사진 추가',CH))}
   ${cd(row('리뷰에 추가',CHK(false)))}</div>`);w.style.zIndex=6;
  const sw=w.querySelector('[data-sw]');if(sw&&r.sw&&r.sw.length)sw.addEventListener('click',e=>{e.stopPropagation();openDict(r.sw[0]);});}},
record_new:{h:874,name:'기록하기 (새로 만든 화면)',init(c){recordNew(c);}},
my_edit:{img:'s36',bg:'#f8fafc',name:'내 정보 수정',hs:[[12,66,40,40,'back','','뒤로'],[158,125,86,86,()=>sheet('avatar_pick'),'','프로필 캐릭터 변경']],
 init(c){cover(c.cnt,146,114,110,110,'#f8fafc',5);text(c.cnt,158,125,86,`<div style="position:relative;width:86px;height:86px"><span class="myav" data-sz="86" style="display:block">${peekAv(myChar(),86)}</span><div style="position:absolute;right:-2px;bottom:-2px;width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16v4z" fill="#4e5968"/></svg></div></div>`).style.zIndex=6;const bgc=cover(c.cnt,0,232,402,708,'#f8fafc',5);
  const j=s=>[...s].filter(x=>x!=='해당 없음').join(', ')||'해당 없음',E=t=>String(t).replace(/[<>&]/g,'');
  const CH='<svg width="8" height="14" viewBox="0 0 8 14" style="flex:none"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const card=(y,rows)=>{const d=el('div','ov',Object.assign(box(20,y,362,190),{background:'#fff',borderRadius:'18px',padding:'5px 20px',boxSizing:'border-box',zIndex:6}),rows.map((r,i)=>`<div style="height:45px;box-sizing:border-box;display:flex;align-items:center;justify-content:space-between;gap:12px;${i?'border-top:1px solid #eceef1;':''}${r[2]?'cursor:pointer':''}"><span style="font-size:17px;font-weight:500;color:#191f28;letter-spacing:-.3px;white-space:nowrap">${r[0]}</span><span style="display:flex;align-items:center;gap:10px;min-width:0"><span style="font-size:17px;color:#4e5968;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${r[1]}</span>${CH}</span></div>`).join(''));
   c.cnt.appendChild(d);rows.forEach((r,i)=>{if(r[2])d.children[i].addEventListener('click',e=>{e.stopPropagation();log('tap',r[0]+' 수정');r[2]();});});};
  card(243,[['닉네임',E(S.nick||'김제로')],['성별',S.gender||'선택 안 함'],['생년월일',S.year?S.year+'년':'-'],['핸드폰 번호','010-0000-0000']]);
  card(445,[['건강고민',j(S.concern),()=>go('ob4')],['건강 특수 상태',j(S.special),()=>go('ob4')],['복용 약물',S.drugs.join(', ')||'해당 없음',()=>go('drug')],['기저질환',j(S.disease),()=>go('ob4')]]);
  const wrap=el('div','ov',Object.assign(box(20,647,362,10),{height:'auto',display:'flex',flexDirection:'column',gap:'12px',zIndex:6}));c.cnt.appendChild(wrap);
  const ing=(t,dsc,set,fn)=>{const d=el('div','',{background:'#fff',borderRadius:'18px',padding:'20px',boxSizing:'border-box',cursor:'pointer'},`<div style="font-size:17px;font-weight:600;color:#191f28;line-height:24px;letter-spacing:-.3px">${t}</div><div style="font-size:14px;color:#6b7684;line-height:20px;margin-top:2px;letter-spacing:-.2px">${dsc}</div><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:12px">${[...set].map(swTag).join('')}${ADDTAG}</div>`);
   d.addEventListener('click',e=>{e.stopPropagation();log('tap',t+' 수정');fn();});wrap.appendChild(d);};
  ing('관심 성분','지도나 제품 탐색에서 이 성분을 먼저 보여드려요.',S.prefer,()=>go('ob6'));
  ing('회피 성분','지도나 제품 탐색에서 이 성분이 든 메뉴는 빼고 보여드려요.',S.avoid,()=>go('ob5'));
  const fitH=()=>{const h=wrap.offsetHeight;if(!h)return;const H=Math.max(874,647+h+40);c.cnt.style.height=H+'px';bgc.style.height=(H-232)+'px';};
  c.cnt.style.height='940px';bgc.style.height='708px';try{new ResizeObserver(fitH).observe(wrap);}catch(_){}requestAnimationFrame(fitH);}},

/* products */
prod_home:{img:'s67',name:'제품 탐색',tabs:['c',[12,99,186,273],793,56],
 hs:[[22,118,361,49,'go:prod_typing','','검색창'],[20,613,362,64,()=>openProd('yogurt'),'','라라스윗 생요거트바']],
 init(c){c.cnt.appendChild(el('div','ov',Object.assign(box(0,449,402,345),{zIndex:2,pointerEvents:'none',background:'#fff'})));c.cnt.appendChild(el('div','ov',Object.assign(box(0,459,402,335),{zIndex:2,pointerEvents:'none',background:'url(assets/s67.webp) 0 -449px/402px auto no-repeat'})));prodHomeTags(c);prodHomeFix(c);cover(c.cnt,368,200,20,20,'#fff',4);}},
prod_typing:{img:'s32',noHome:true,name:'제품 탐색 · 검색 입력',
 init(c){const H=c.cnt;cover(H,16,66,22,30,'#fff');text(H,20.5,72.75,14,'<svg width="14" height="22" viewBox="0 0 14 22" style="display:block"><path d="M11.5 2L2.5 11l9 9" fill="none" stroke="#0d121c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>');hsEl(H,10,60,44,48,'back','뒤로');
  const i=el('input','inp',Object.assign(box(64,68.25,214,34),{fontSize:'16px',background:'#f8fafc',paddingLeft:'6px'}));i.placeholder='어떤 제품이 궁금하신가요?';i.setAttribute('enterkeyhint','search');i.value=S.pq||'';H.appendChild(i);S._pqEl=i;setTimeout(()=>i.focus(),350);
  cover(H,336,66,62,36,'#fff');const cx=el('div','ov',Object.assign(box(336,66,62,36),{display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',fontWeight:600,color:'#4e5968',cursor:'pointer',zIndex:7}),'취소');cx.addEventListener('click',e=>{e.stopPropagation();back();});H.appendChild(cx);
  const REC=['아이스티','제로 콜라','저당 초콜릿'];cover(H,16,118,386,36,'#fff');
  const rec=el('div','ov',Object.assign(box(20,121,380,30),{display:'flex',alignItems:'center',gap:'8px',zIndex:6}),`<span style="font-size:13px;color:#8b95a1;margin-right:2px">최근 검색</span>${REC.map(n=>`<span data-q="${n}" style="display:inline-flex;align-items:center;height:28px;padding:0 12px;border-radius:14px;background:#f2f4f6;font-size:14px;color:#333d4b;cursor:pointer;white-space:nowrap">${n}</span>`).join('')}`);H.appendChild(rec);
  cover(H,16,170,386,52,'#fff');text(H,20,173,362,'<div style="font-size:16px;font-weight:700;color:#191f28;line-height:22px">궁금한 제품 이름을 입력해 주세요</div><div style="font-size:13px;color:#8b95a1;line-height:18px;margin-top:4px">제품명이나 브랜드로 찾을 수 있어요</div>');
  const res=el('div','ov',Object.assign(box(0,160,402,418),{background:'#fff',display:'none',overflowY:'auto',zIndex:9}));H.appendChild(res);
  const CH='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';const cho=t=>[...t].map(ch=>{const k=ch.charCodeAt(0)-0xAC00;return k>=0&&k<11172?CH[Math.floor(k/588)]:ch;}).join('');const isCho=q=>/^[ㄱ-ㅎ]+$/.test(q);
  const esc=t=>String(t).replace(/[<>&"]/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[m]));
  const hi=(n,q)=>{const k=n.toLowerCase().indexOf(q.toLowerCase());return k<0?esc(n):esc(n.slice(0,k))+'<b style="color:#ff427b;font-weight:700">'+esc(n.slice(k,k+q.length))+'</b>'+esc(n.slice(k+q.length));};
  const draw=()=>{const q=i.value.trim();S.pq=i.value;if(!q){res.style.display='none';return;}const qs=q.replace(/\s/g,'');
   const m=Object.keys(PRODS).filter(k=>{const P=PRODS[k],t=(P.b+P.n).replace(/\s/g,'');return isCho(qs)?cho(t).includes(qs):t.toLowerCase().includes(qs.toLowerCase())||(P.sw||[]).some(n=>n.includes(qs));});res.style.display='block';
   res.innerHTML=`<div style="padding:12px 20px 6px;font-size:13px;color:#8b95a1">검색 결과 ${m.length}개</div>`+m.map(k=>{const P=PRODS[k];const tag=(P.sw||[])[0];return `<div data-k="${k}" style="display:flex;align-items:center;gap:12px;padding:10px 20px;border-bottom:1px solid #f2f4f6;cursor:pointer"><div style="flex:none;width:48px;height:48px;border-radius:12px;background:#fff;box-shadow:inset 0 0 0 1px #eef0f3;display:flex;align-items:center;justify-content:center"><img src="assets/${P.img.replace('pd_','pdt_')}.webp" style="max-width:40px;max-height:40px;object-fit:contain" alt=""></div><div style="flex:1;min-width:0"><div style="font-size:12px;color:#8b95a1">${esc(P.b)}</div><div style="font-size:16px;font-weight:600;color:#191f28;margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${hi(P.n,q)}</div></div>${tag&&sprT(tag,true)?sprT(tag,true):(P.need?'<span style="flex:none;display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:10px;border:1px solid #c5cdd8;box-sizing:border-box;font-size:10px;font-weight:600;letter-spacing:-.2px;color:#8b95a1;white-space:nowrap">정보 없음</span>':'')}</div>`;}).join('')+(m.length?'':`<div style="padding:40px 20px;text-align:center;color:#8b95a1;font-size:14px">일치하는 제품이 없어요<br><span style="font-size:13px">다른 이름으로 검색해 보세요</span></div>`);};
  i.addEventListener('input',draw);i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();prodSearch();}});
  res.addEventListener('click',e=>{const d=e.target.closest('[data-k]');if(d){e.stopPropagation();openProd(d.dataset.k);}});
  rec.addEventListener('click',e=>{const d=e.target.closest('[data-q]');if(d){e.stopPropagation();i.value=d.dataset.q;draw();i.focus();}});
  hsEl(H,286,68,34,34,()=>{i.value='';draw();i.focus();},'지우기');hsEl(H,312,753,87,42,()=>prodSearch(),'검색');draw();}},
prod_search:{img:'s66',name:'검색 결과 · 아이스티',tabs:['c',[0,45,131,218],793,56],init(c){prodSearchList(c);},
 hs:[[12,78,36,36,'back','','뒤로']]},
prod_detail:{img:'s64',h:1030,name:'제품 상세',tabs:['c',[24,111,193,273],793,56],hs:[[14,64,40,40,'back','','뒤로'],[20,430,362,60,()=>go('prod_sheet','fade'),'','에리스리톨'],[20,498,362,60,()=>openDict('알룰로스'),'','알룰로스'],[290,572,92,54,()=>prodReport('bosung'),'','제보하기']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());if(!S.avoid.has('에리스리톨'))cover(c.cnt,137,438,68,28).classList.add('dyn');pThumbs(c,308,316);},init(c){this.paint(c);prodDetailFix(c);}},
prod_sheet:{img:'s65',name:'제품 상세 · 에리스리톨 시트',hs:[[0,0,402,420,'back','','닫기'],[20,785,177,56,'go:dict_ery','','도감에서 보기'],[205,785,177,56,'back','','확인']],
 init(c){prodSheetFix(c);}}
});

/* ---------- builders ---------- */
function qScreen(img,name,n,ans,ok,no){return {img,name,hs:[[14,58,36,36,()=>backTo('mission'),'','뒤로']],
 paint(c){c.cnt.querySelectorAll('.dyn').forEach(e=>e.remove());const a=S.quiz[n];
  [['O',20],['X',206]].forEach(([k,x])=>{const on=a===k;const d=el('div','ov dyn',Object.assign(box(x,280,176,176),{borderRadius:'18px',cursor:'pointer',border:on?'2.5px solid #0d121c':'none',background:on?'#fff':'transparent'}),
   on?(k==='O'?'<svg style="position:absolute;left:53px;top:39px" width="70" height="70"><circle cx="35" cy="35" r="27.5" fill="none" stroke="#0d121c" stroke-width="10.5"/></svg>':'<svg style="position:absolute;left:58px;top:42px" width="60" height="60"><path d="M7 7l46 46M53 7L7 53" stroke="#0d121c" stroke-width="10.5" stroke-linecap="round"/></svg>')+`<div style="position:absolute;left:0;right:0;top:118px;text-align:center;font-size:16px;font-weight:700">${k==='O'?'맞아요':'아니에요'}</div>`:'');
   d.addEventListener('click',e=>{e.stopPropagation();S.quiz[n]=k;log('answer',`Q${n}=${k}`);this.paint(c);});c.cnt.appendChild(d);});
  const b=btnLabel(c.cnt,20,785,362,56,n===3?'정답 확인하고 마치기':'정답 확인',true,()=>{if(!S.quiz[n]){toast('답을 골라 주세요');return;}const r=S.quiz[n]===ans;if(r)S.points+=10;log('result',`Q${n} ${r?'정답':'오답'}`);go(r?ok:no,'fade');});b.classList.add('dyn');},
 init(c){this.paint(c);}};}
function swSheet(c,k){const set=new Set(S.rep[k]);
 const draw=()=>{c.cnt.innerHTML='';c.cnt.style.background='#fff';const w=el('div','',{padding:'12px 20px 0'});
  w.innerHTML='<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 20px"></div><div style="font-size:22px;font-weight:700;color:#0d121c;letter-spacing:-.4px">발견한 감미료를 선택해주세요</div><div style="font-size:14px;color:#6b7684;margin:6px 0 4px">성분표를 확인하고 들어있는 감미료를 모두 골라주세요</div>'+swGroupsHTML(n=>`<span data-n="${n}" style="display:inline-flex;cursor:pointer">${sprB(n,set.has(n))||n}</span>`);
  c.cnt.appendChild(w);
  w.addEventListener('click',e=>{if(catTip(c,e))return;const t=e.target.closest('[data-n]');if(!t)return;e.stopPropagation();const n=t.dataset.n;set.has(n)?set.delete(n):set.add(n);log('chip',n+(set.has(n)?' on':' off'));draw();});
  btnLabel(c.cnt,20,700,362,56,'감미료 선택 완료',true,()=>{S.rep[k]=[...set];log('select',`감미료(${k})=`+S.rep[k].join('/'));closeOverlay();setTimeout(refresh,10);});};draw();}
const THUP='M7 22V10l4.5-8a2.5 2.5 0 0 1 2.4 3L13 10h6.5a2 2 0 0 1 2 2.4l-1.6 7.6A2.5 2.5 0 0 1 17.5 22zM2 10h3v12H2z';
function thumbs(c,name,x,y){c.cnt.querySelectorAll('.thb').forEach(e=>e.remove());const up=S.prefer.has(name),dn=S.avoid.has(name);
  const mk=(xx,on,flip,fn,lb)=>{const b=el('div','ov thb',Object.assign(box(xx,y,32,32),{borderRadius:'50%',background:'#eef1f4',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:8}),`<svg width="17" height="17" viewBox="0 0 24 24" style="${flip?'transform:scaleY(-1)':''}"><path d="${THUP}" fill="${on?'#0d121c':'#c5cdd8'}"/></svg>`);b.addEventListener('click',e=>{e.stopPropagation();fn();log('tap',lb);thumbs(c,name,x,y);});c.cnt.appendChild(b);};
  mk(x,up,false,()=>{up?S.prefer.delete(name):(S.prefer.add(name),S.avoid.delete(name));toast(up?'선호를 취소했어요':name+'을(를) 선호 감미료로 담았어요');},'선호 '+name);
  mk(x+38,dn,true,()=>{dn?S.avoid.delete(name):(S.avoid.add(name),S.prefer.delete(name));toast(dn?'비선호를 취소했어요':name+'을(를) 비선호 감미료로 담았어요');},'비선호 '+name);}
function pThumbs(c,x,y){const st=S.likes.prod||'down';['up','down'].forEach((k,i)=>{const on=st===k;const b=el('div','ov dyn',Object.assign(box(x+i*38,y,32,32),{borderRadius:'50%',background:'#eef1f4',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:8}),`<svg width="17" height="17" viewBox="0 0 24 24" style="${k==='down'?'transform:scaleY(-1)':''}"><path d="${THUP}" fill="${on?'#0d121c':'#c5cdd8'}"/></svg>`);b.addEventListener('click',e=>{e.stopPropagation();S.likes.prod=on?'':k;log('tap','제품 '+k);c.D.paint(c);});c.cnt.appendChild(b);});}
function prodType(ch){const i=S._pqEl;if(!i)return;i.value=ch==='\b'?i.value.slice(0,-1):i.value+ch;S.pq=i.value;i.focus();}
function prodSearch(){log('search','제품 검색='+(S.pq||'아이스티'));if(!S.pq||!S.pq.trim())S.pq='아이스티';go('prod_search');}
const DICT={
 '알룰로스':{img:'L_36069',en:'Allulose, D-Psicose',col:'#f5b400',bg:'#fff7e0',d:'무화과·건포도 같은 과일에 아주 적은 양 들어 있는 희소당이에요. 설탕과 비슷한 맛을 내면서 열량은 매우 낮아요. 음료·소스·베이커리에 많이 쓰여요.',w:'많이 먹으면 배가 더부룩하거나 설사가 날 수 있어요. 처음에는 조금씩 드셔 보세요.',f:[['단맛 강도','설탕의 약 70%'],['칼로리','열량 거의 없음'],['분류','희소당 (단당류)']]},
 '스테비아':{img:'L_35938',en:'Stevia, Steviol glycosides',col:'#00b8ab',bg:'#e3faf7',d:'남미에서 자라는 식물 스테비아의 잎에서 단맛 성분을 뽑아 만든 천연 감미료예요. 아주 적은 양으로도 단맛이 강해요.',w:'특유의 쓴맛이나 감초 같은 뒷맛이 날 수 있어요. 국화과 식물에 알레르기가 있다면 주의하세요.',f:[['단맛 강도','설탕의 약 200~300배'],['칼로리','열량 거의 없음'],['분류','천연 감미료']]},
 '아스파탐':{img:'L_36595',en:'Aspartame, E951',col:'#8b6bff',bg:'#f1ecff',d:'아미노산 두 가지를 결합해 만든 합성 감미료예요. 단맛이 강해서 제로 음료·껌 등에 아주 적은 양만 들어가요.',w:'페닐케톤뇨증(PKU)이 있다면 섭취를 피해야 해요. 제품 표시사항의 페닐알라닌 안내를 확인하세요.',f:[['단맛 강도','설탕의 약 200배'],['칼로리','쓰는 양이 적어 열량 거의 없음'],['분류','합성 감미료']]}};

const DCAT={alc:['#ff427b','#ffeef3','당알코올'],rare:['#f5a800','#fff7e0','희소당'],nat:['#00b8ab','#e3faf7','천연 감미료'],syn:['#af52de','#f5ecfb','합성 감미료']};
const DMORE={
 '에리스리톨':['alc','Erythritol, E968','과일이나 발효식품에 아주 적게 들어 있는 당알코올이에요. 설탕과 비슷한 단맛을 내면서 열량은 거의 없어요.','많이 먹으면 배가 더부룩하거나 설사가 날 수 있어요.','설탕의 약 60~80%','열량 거의 없음'],
 '말티톨':['alc','Maltitol, E965','엿당(말토오스)에 수소를 더해 만든 당알코올이에요. 설탕과 맛이 비슷해 초콜릿·과자에 많이 쓰여요.','당알코올 중 혈당을 조금 올리는 편이고, 많이 먹으면 설사가 날 수 있어요.','설탕의 약 90%','설탕의 약 절반'],
 '자일리톨':['alc','Xylitol, E967, INS 967','자일리톨은 과일이나 채소 등에서 자연적으로 존재하는 당알코올 계열의 감미료예요. 설탕과 비슷한 단맛을 내면서 열량은 더 낮아요. 주로 무설탕 껌, 사탕, 치약 등에 사용되며, 입안에서 시원한 느낌이 날 수 있어요.','과량 섭취 시 <b style="color:#ff427b;font-weight:600">복부 팽만</b>이나 <b style="color:#ff427b;font-weight:600">설사</b>가 나타날 수 있으므로, 소화기가 예민하다면 섭취량에 주의해 주세요. 반려견에게는 매우 위험한 성분이에요.','설탕의 약 100%','약 2.4 kcal/g'],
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
const dictData=n=>{const hide=S._dictNew||(S._lock&&!DIMG[n]);if(DICT[n]&&!hide)return DICT[n];const m=DMORE[n];if(!m)return DICT[n];const [cat,en,d,w,sw,kc]=m;const k=DCAT[cat];return {img:hide?null:DIMG[n]||null,en,col:k[0],bg:hide?'#f2f4f6':k[1],d,w,f:[['단맛 강도',sw],['칼로리',kc],['분류',cat==='alc'?'당알코올 계열 감미료':k[2]]]};};
function openDict(n,lock=false){S._lock=lock;S.dictName=n;log('tap','사전 '+(lock?'미발견 ':'')+n);go('dict_x');}

const DGRID=[['에리스리톨','자일리톨','소르비톨'],['말티톨','이소말트','만니톨'],['락티톨','폴리글리시톨시럽','알룰로스'],['D-리보오스','D-자일로오스','스테비아'],['감초추출물','글리실리진산이나트륨','토마틴'],['아스파탐','아세설팜칼륨','수크랄로스'],['사카린나트륨','네오탐']];
const DROWY=[308,476,645,813,981,1149,1317];
function dictNewMode(c){const shp=(n,sz,col)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','circ'])[1]]}" fill="${col}"/></svg>`;
  cover(c.cnt,10,104,382,112,'#fff');
  text(c.cnt,20,112,362,`<div style="position:relative;height:97px;border-radius:20px;background:#f8fafc;box-shadow:0 2px 10px rgba(13,18,28,.05);overflow:hidden"><div style="position:absolute;right:-6px;top:4px;filter:blur(10px)">${shp('에리스리톨',96,'#d5dce5')}</div><div style="position:absolute;left:18px;top:16px;font-size:17px;font-weight:700;color:#191f28">아직 만난 감미료 주민이 없어요</div><div style="position:absolute;left:18px;top:42px;font-size:12.5px;color:#6b7684">감미료 정보를 제보해 새로운 주민을 발견해 보세요.</div><div style="position:absolute;left:18px;top:70px;width:240px;height:6px;border-radius:3px;background:#e5e8ec"></div><div style="position:absolute;left:268px;top:63px;font-size:13px;font-weight:700;color:#8b95a1">0 / 20</div></div>`);
  ['에리스리톨','알룰로스','스테비아','아스파탐'].forEach(n=>{let r=DGRID.findIndex(row=>row.includes(n)),k=DGRID[r].indexOf(n);const x=[20,147,274][k],y=DROWY[r];
   text(c.cnt,x-1,y-1,110,`<div style="position:relative;width:110px;height:148px;border-radius:17px;background:#f8fafc;box-shadow:0 0 0 2px #fff;overflow:hidden"><div style="position:absolute;left:15px;top:16px;filter:blur(7px)">${shp(n,80,'#cfd6df')}</div><div style="position:absolute;left:0;right:0;top:111px;text-align:center;font-size:15px;color:#9aa4b2;letter-spacing:-.3px">${n}</div></div>`);});
  DGRID.forEach((row,r)=>row.forEach((n,k)=>hsEl(c.cnt,[20,147,274][k],DROWY[r],108,146,()=>openDict(n),n)));}
const ICON_REF='<svg width="12" height="12" viewBox="0 0 12 12" style="flex:none"><path fill="#0d121c" d="M 6 9.0005 C 6.8285 9.0005 7.5003 9.6723 7.5003 10.5008 C 7.5 11.329 6.8283 12 6 12 C 5.1718 11.9999 4.5 11.329 4.4997 10.5008 C 4.4997 9.6724 5.1716 9.0006 6 9.0005 Z M 11.4686 1.8124 L 7.28 6 L 11.4686 10.1886 L 10.1886 11.4686 L 6 7.28 L 1.8124 11.4686 L 0.5324 10.1886 L 4.72 6 L 0.5324 1.8124 L 1.8124 0.5324 L 6 4.72 L 10.1886 0.5324 L 11.4686 1.8124 Z M 1.5003 4.4997 C 2.3285 4.4999 3.0004 5.1717 3.0005 6 C 3.0005 6.8284 2.3286 7.5001 1.5003 7.5003 C 0.6718 7.5003 0 6.8285 0 6 C 0.0001 5.1716 0.6719 4.4997 1.5003 4.4997 Z M 10.5008 4.4997 C 11.329 4.5 11.9999 5.1718 12 6 C 12 6.8283 11.329 7.5 10.5008 7.5003 C 9.6723 7.5003 9.0005 6.8285 9.0005 6 C 9.0006 5.1716 9.6724 4.4997 10.5008 4.4997 Z M 6 0 C 6.8285 0 7.5003 0.6718 7.5003 1.5003 C 7.5001 2.3286 6.8284 3.0005 6 3.0005 C 5.1717 3.0004 4.4999 2.3285 4.4997 1.5003 C 4.4997 0.6719 5.1716 0.0001 6 0 Z"/></svg>';
const DFIT={L_35938:[.052,.051,.94,.923],L_36069:[.14,.14,.856,.854],L_36595:[.06,.061,.929,.942],L_46260:[.09,.062,.91,.928]};
function dictHero(H,img,z){const f=DFIT[img]||[0,0,1,1],bw=f[2]-f[0],bh=f[3]-f[1],S=210/Math.max(bw,bh),x=201-(f[0]+bw/2)*S,y=250-(f[1]+bh/2)*S;
 const im=el('img','lay',Object.assign(box(x,y,S,S),{zIndex:z}));im.src='assets/'+img+'.webp';H.appendChild(im);return im;}
function dictPage(c){const n=S.dictName||'알룰로스',d=dictData(n);c.cnt.style.background=d.bg;c.cnt.style.height='1100px';
  if(d.img){const im=dictHero(c.cnt,d.img,5);animate(im,'TY:0=0C,1.2=-10,2.4=0 R:0=0C,1.2=-4,2.4=0',2.4);}
  else{c.cnt.style.background='#fff';const dk=el('div','lay',Object.assign(box(0,0,402,430),{background:'linear-gradient(180deg,#3b414b 0%,#2c3139 100%)'}));c.cnt.appendChild(dk);const g=el('div','lay',Object.assign(box(91,160,220,220),{filter:'blur(9px)',opacity:.9}),`<svg width="220" height="220" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','circ'])[1]]}" fill="#59606b"/></svg>`);c.cnt.appendChild(g);animate(g,'TY:0=0C,1.2=-6,2.4=0',2.4);const t=text(c.cnt,0,248,402,'<div style="text-align:center;font-size:13px;line-height:19px;color:#c5cbd3;font-weight:500">아직 만나지 못한 감미료 주민이에요.<br>제보하면 모습이 드러나요!</div>');t.style.zIndex=12;}
  const card=el('div','ov',Object.assign(box(0,395,402,705),{background:'#fff',borderRadius:'32px 32px 0 0',boxShadow:'0 -10px 30px rgba(0,0,0,.05)',padding:'30px 24px'}),
   `<div style="font-size:30px;font-weight:800;letter-spacing:-.6px">${n}</div><div style="font-size:14px;color:#8b95a1;margin-top:6px">${d.en}</div>
   <p style="font-size:16px;line-height:1.65;color:#333d4b;margin:20px 0;word-break:normal">${d.d}</p>
   <div style="background:#f2f4f6;border-radius:16px;padding:16px"><div style="display:flex;align-items:center;gap:6px;font-weight:600;font-size:14px;line-height:18px;color:#0d121c">${ICON_REF} 주의</div><div style="font-size:13px;line-height:19.5px;color:#4e5968;margin-top:6px">${d.w}</div></div>
   <div style="height:8px;background:#f2f4f6;margin:28px -24px 0"></div>
   <div style="margin:0 -4px"><div style="font-size:16px;font-weight:700;color:#10141e;line-height:22px;padding-top:21px">특징</div>
   <div style="margin-top:6px">${d.f.map(([a,b])=>`<div style="display:flex;align-items:center;height:33px;font-size:15px;line-height:21px"><div style="width:95px;flex:none;color:#687785">${a}</div><div style="color:#191f28">${b}</div></div>`).join('')}</div></div>
   <div style="height:8px;background:#f2f4f6;margin:22px -24px 0"></div>
   <div style="margin:0 -4px"><div style="font-size:16px;font-weight:700;color:#10141e;line-height:22px;padding-top:21px">공인 기관 평가 및 기준</div>
   <div style="margin-top:6px">${['국내 사용 및 표시 기준','정보 출처 및 참고 문헌'].map((t,i)=>`<div data-ref="${i}" style="display:flex;align-items:center;justify-content:space-between;height:44px;padding:0 1px 0 3px;font-size:15px;color:#191f28;cursor:pointer;${i?'border-top:1px solid #e5e8eb':''}">${t}<svg width="8" height="14" viewBox="0 0 8 14" style="flex:none"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#8b95a1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`).join('')}</div></div>`);
  card.style.height='auto';card.addEventListener('click',e=>{const r=e.target.closest('[data-ref]');if(!r)return;e.stopPropagation();toast(r.dataset.ref==='0'?'식약처 기준 문서로 연결돼요':'참고 문헌 목록으로 연결돼요');});
  c.cnt.appendChild(card);c.D.paint(c);const fit=()=>{const h=card.offsetHeight;if(!h)return requestAnimationFrame(fit);const tot=Math.max(874,395+h+40);card.style.minHeight=(tot-395)+'px';c.cnt.style.height=tot+'px';};fit();}
const MENU_DB={'제로베이커리 연남점':{'저당 바닐라 라떼':['스테비아'],'제로 소금빵':['알룰로스','에리스리톨'],'제로 초코 쿠키':['에리스리톨','말티톨']},
 '메가MGC 홍대점':{'저당 바닐라 라떼':['알룰로스','에리스리톨'],'제로 아이스티':['수크랄로스','아세설팜칼륨']},
 '제로카페 연남점':{'제로 바닐라 라떼':['알룰로스'],'스테비아 아메리카노':['스테비아']}};
const FACTORY={'B사 제로 사이다':['스테비아','에리스리톨'],'C사 제로 콜라':['아스파탐','아세설팜칼륨'],'제로 초코바':['말티톨']};
const REC_BASE=[{d:'2026.12.09 (화)',m:'저당 바닐라 라떼',st:'메가MGC 홍대점',b:['더부룩함'],sw:['알룰로스','에리스리톨']},{d:'2026.12.09 (화)',m:'B사 제로 사이다',st:'롯데칠성음료',fac:true,b:['더부룩함','두통','설사'],sw:['스테비아','에리스리톨'],time:'오후 3:00',memo:'한 캔을 다 마셨더니 배가 아프고 머리도 지끈거렸어요'},{d:'2026.12.09 (화)',m:'제로 불고기 덮밥',st:'제로로',b:['더부룩함'],sw:['말티톨'],time:'오후 12:30',memo:'맛있었는데 먹고 나서 조금 더부룩했어요'}];
const REC_STORES=[['제로베이커리 연남점','베이커리','서울 마포구 연남로 23'],['메가MGC 홍대점','카페','서울 마포구 홍익로 10'],['식당 제로로 연남점','음식점','서울 마포구 동교로 241'],['식당 제로로 동교점','음식점','서울 마포구 동교로 175'],['제로카페 연남점','카페','서울 마포구 성미산로 161'],['제로초이스 연남점','편의점','서울 마포구 연남로 41']];
const REC_MSW={muffin:['스테비아'],latte:['스테비아'],chilsung:['수크랄로스']};
const RN_CH='<svg width="8" height="14" viewBox="0 0 8 14" style="flex:none"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#8b95a1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const rnTog=on=>`<span style="position:relative;display:block;flex:none;width:51px;height:31px;border-radius:16px;background:${on?'#0d121c':'#e5e8eb'};transition:background .2s"><span style="position:absolute;top:2.5px;left:${on?22.5:2.5}px;width:26px;height:26px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.18);transition:left .2s"></span></span>`;
function rnHandle(back){return `<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 18px"></div>${back?'<div data-x style="position:absolute;left:12px;top:36px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 1.6L2 10l8 8.4" fill="none" stroke="#0d121c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div>':''}`;}
function recordNew(c){c.cnt.style.background='#f8fafc';
  if(!S._rn||S._rn._done)S._rn={st:(()=>{const v=S._recStore||'';S._recStore=null;return v;})(),fac:false,m:'',mk:'',sw:[],body:[],memo:'',ph:0,date:'2026-12-15',tm:'12:30',rev:true};const R=S._rn;
  const top=el('div','ov',Object.assign(box(0,0,402,104),{background:'#f8fafc',zIndex:9}),'<img src="assets/s26t.webp" style="width:402px;display:block;filter:brightness(.985)">');c.s.appendChild(top);
  hsEl(c.s,8,58,40,40,()=>{S._rn=null;back();},'뒤로');
  const f=el('div','ov',Object.assign(box(20,116,362,0),{display:'flex',flexDirection:'column',gap:'16px',height:'auto'}));c.cnt.appendChild(f);
  const ROW='display:flex;align-items:center;justify-content:space-between;gap:12px;height:52px;padding:0 16px;cursor:pointer';
  const LB='font-size:16px;font-weight:600;color:#191f28;letter-spacing:-.3px;white-space:nowrap';
  const VAL=(v,ph)=>`<span style="display:flex;align-items:center;gap:8px;min-width:0"><span style="font-size:15px;color:${v?'#4e5968':'#b0b8c1'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${v||ph}</span>${RN_CH}</span>`;
  const CARD='background:#fff;border-radius:16px;overflow:hidden';const DIV='<div style="height:1px;background:#f2f4f6;margin:0 16px"></div>';
  const draw=()=>{
    f.innerHTML=`<div style="${CARD}"><div data-a="fac" style="${ROW}"><span style="${LB}">공장제 식품</span>${rnTog(R.fac)}</div>${DIV}
      ${R.fac?'':`<div data-a="st" style="${ROW}"><span style="${LB}">매장명</span>${VAL(R.st,'매장 검색')}</div>${DIV}`}
      <div data-a="m" style="${ROW}"><span style="${LB}">${R.fac?'제품':'메뉴'}</span>${VAL(R.m,R.fac?'제품 선택':'메뉴 선택')}</div></div>
     <div data-a="sw" style="${CARD};padding:15px 16px 16px;cursor:pointer"><div style="display:flex;align-items:center;justify-content:space-between"><span style="${LB}">첨가된 감미료</span>${RN_CH}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:${R.sw.length?12:6}px">${R.sw.length?R.sw.map(n=>sprT(n)||n).join(''):'<span style="font-size:14px;color:#b0b8c1">메뉴를 고르면 등록된 감미료가 자동으로 채워져요</span>'}</div></div>
     <div data-a="body" style="${CARD}"><div style="${ROW}"><span style="${LB}">신체 반응</span>${VAL(R.body.join(', '),'선택')}</div></div>
     <div style="${CARD};padding:15px 16px 14px"><div style="${LB}">메모</div><textarea id="rnMemo" rows="2" placeholder="먹은 양, 느낌을 자유롭게 적어 주세요" style="display:block;width:100%;box-sizing:border-box;border:none;outline:none;resize:none;padding:0;margin-top:6px;font:inherit;font-size:14px;line-height:20px;color:#333d4b;background:transparent">${R.memo.replace(/[<>&]/g,'')}</textarea></div>
     <label style="${CARD};display:block"><div style="${ROW}"><span style="${LB}">사진 추가</span>${VAL(R.ph?R.ph+'장':'','')}</div><input id="rnPh" type="file" accept="image/*" multiple style="display:none"></label>
     <div style="${CARD}"><div style="${ROW};cursor:default"><span style="${LB}">섭취일</span><span style="display:flex;gap:6px">${[['rnD','date',R.date,R.date.replace(/-/g,'. ')],['rnT','time',R.tm,(()=>{const [h,mi]=R.tm.split(':').map(Number);return (h<12?'오전 ':'오후 ')+((h%12)||12)+':'+String(mi).padStart(2,'0');})()]].map(([id,ty,v,txt])=>`<span style="position:relative;display:inline-flex;align-items:center;height:32px;padding:0 12px;border-radius:16px;background:#f2f4f6;font-size:14px;color:#191f28;white-space:nowrap">${txt}<input id="${id}" type="${ty}" value="${v}" style="position:absolute;inset:0;opacity:0;width:100%;height:100%;border:none;cursor:pointer"></span>`).join('')}</span></div></div>
     <div data-a="rev" style="${CARD}"><div style="${ROW}"><span style="${LB}">리뷰에 추가</span>${rnTog(R.rev)}</div></div>`;
    const me=$('#rnMemo',f),d=$('#rnD',f),t=$('#rnT',f),ph=$('#rnPh',f);
    me.addEventListener('input',()=>{R.memo=me.value;});d.addEventListener('change',()=>{if(d.value)R.date=d.value;draw();});t.addEventListener('change',()=>{if(t.value)R.tm=t.value;draw();});ph.addEventListener('change',()=>{R.ph=Math.min(5,R.ph+ph.files.length);log('photo','기록 사진 '+R.ph);draw();});
    [me,d,t,ph].forEach(x=>x.addEventListener('click',e=>e.stopPropagation()));
    requestAnimationFrame(()=>{c.cnt.style.height=(f.offsetHeight+116+112)+'px';btn.style.top=(f.offsetHeight+116+24)+'px';});};
  S._rnDraw=draw;
  f.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();const k=a.dataset.a;log('tap','기록 '+k);
    if(k==='fac'){R.fac=!R.fac;R.m='';R.mk='';draw();}
    else if(k==='rev'){R.rev=!R.rev;draw();}
    else if(k==='st')sheet('rn_store');else if(k==='m')sheet('rn_menu');else if(k==='sw')sheet('rn_sw');else if(k==='body')sheet('rn_body');});
  const btn=btnLabel(c.cnt,20,900,362,56,'기록 저장',true,()=>{if(!R.fac&&!R.st){toast('매장을 골라 주세요');return;}if(!R.m){toast(R.fac?'제품을 골라 주세요':'메뉴를 골라 주세요');return;}
    const dd=R.date.split('-');const rec={d:`${dd[0]}.${dd[1]}.${dd[2]} (화)`,m:R.m,st:R.fac?'공장제 식품':R.st,fac:R.fac,b:[...R.body],sw:[...R.sw],time:R.tm,memo:R.memo||''};(S.records=S.records||[]).unshift(rec);
    log('record',rec.m+' / '+rec.st+' / '+rec.sw.join(',')+' / '+rec.b.join(','));R._done=true;toast('기록을 저장했어요');setTimeout(back,500);});
  draw();}
SCREENS.rn_store={h:816,name:'기록 · 매장 검색',init(c){const w=el('div','',{padding:'12px 20px 0',position:'relative'});c.cnt.appendChild(w);
  w.innerHTML=rnHandle(true)+`<div style="display:flex;align-items:center;margin-left:40px;height:46px;border-radius:23px;background:#f2f4f6;padding:0 14px 0 18px"><input id="rsQ" placeholder="매장 검색" value="${(S._rn&&S._rn.st)||''}" style="flex:1;min-width:0;border:none;outline:none;background:transparent;font:inherit;font-size:16px;color:#191f28"><span data-clr style="cursor:pointer;display:flex"><svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#b0b8c1" stroke-width="1.8" stroke-linecap="round"/></svg></span></div><div id="rsL" style="margin-top:10px"></div>`;
  const q=$('#rsQ',w),L=$('#rsL',w);const hi=(n,k)=>{const i=k?n.indexOf(k):-1;return i<0?n:n.slice(0,i)+`<span style="color:#3182f6">${n.slice(i,i+k.length)}</span>`+n.slice(i+k.length);};
  const draw=()=>{const k=q.value.trim();const list=REC_STORES.filter(([n])=>!k||n.replace(/\s/g,'').includes(k.replace(/\s/g,'')));
   L.innerHTML=(k?`<div style="display:flex;align-items:center;gap:12px;padding:12px 0"><svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="7" stroke="#8b95a1" stroke-width="2.4"/><path d="M16 16l5 5" stroke="#8b95a1" stroke-width="2.4" stroke-linecap="round"/></svg><span style="font-size:16px;font-weight:600;color:#3182f6">${k.replace(/[<>&]/g,'')}</span></div>`:'')+
    list.map(([n,cat,ad])=>`<div data-s="${n}" style="display:flex;align-items:flex-start;gap:12px;padding:11px 0;cursor:pointer"><svg width="18" height="18" viewBox="0 0 24 24" style="flex:none;margin-top:2px"><path d="M12 22s7-6.4 7-12a7 7 0 10-14 0c0 5.6 7 12 7 12z" fill="#8b95a1"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;gap:8px"><span style="font-size:16px;font-weight:600;color:#191f28">${hi(n,k)}</span><span style="font-size:12px;color:#b0b8c1;flex:none">${cat}</span></div><div style="font-size:13px;color:#6b7684;margin-top:3px">${ad}</div></div></div>`).join('')+(list.length?'':'<div style="padding:40px 0;text-align:center;font-size:14px;color:#8b95a1">일치하는 매장이 없어요</div>');};
  q.addEventListener('input',draw);setTimeout(()=>q.focus(),300);
  w.addEventListener('click',e=>{if(e.target.closest('[data-x]')){closeOverlay();return;}if(e.target.closest('[data-clr]')){q.value='';draw();q.focus();return;}const t=e.target.closest('[data-s]');if(!t)return;e.stopPropagation();S._rn.st=t.dataset.s;S._rn.m='';S._rn.mk='';log('select','기록 매장='+t.dataset.s);closeOverlay();S._rnDraw&&S._rnDraw();});draw();}};
SCREENS.rn_menu={h:816,name:'기록 · 메뉴 선택',init(c){const R=S._rn;let tab=R.fac?'pkg':'all';const w=el('div','',{padding:'12px 0 0',position:'relative'});c.cnt.appendChild(w);
  const draw=()=>{const list=RPM.filter(m=>tab==='all'||m[4]===tab);
   w.innerHTML=`<div style="padding:0 20px">${rnHandle(true)}</div><div style="display:flex;gap:6px;padding:46px 20px 14px;box-shadow:0 6px 10px -8px rgba(13,18,28,.08)">${[['all','전체'],['mfg','매장 제조'],['pkg','완제품']].map(([k,t])=>`<span data-t="${k}" style="display:inline-flex;align-items:center;height:34px;padding:0 15px;border-radius:17px;font-size:14px;font-weight:600;cursor:pointer;${tab===k?'background:#0d121c;color:#fff':'background:#fff;color:#b0b8c1;box-shadow:inset 0 0 0 1px #d5dbe3'}">${t}</span>`).join('')}</div>
    <div style="padding:0 20px">${list.map(m=>{const on=R.mk===m[0];return `<div data-k="${m[0]}" style="display:flex;align-items:center;gap:16px;height:94px;border-bottom:1px solid #f2f4f6;cursor:pointer"><img src="assets/rpm_${m[3]}.webp" alt="" style="width:60px;height:60px;border-radius:12px;flex:none"><div style="flex:1;min-width:0"><div style="font-size:17px;font-weight:600;color:#191f28;letter-spacing:-.3px">${m[1]}</div><div style="font-size:13px;color:#697586;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m[2]}</div></div>${on?'<svg width="22" height="22" viewBox="0 0 22 22" style="flex:none"><circle cx="11" cy="11" r="11" fill="#0d121c"/><path d="M6.5 11.2l3 3 6-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>':'<svg width="22" height="22" viewBox="0 0 22 22" style="flex:none"><circle cx="11" cy="11" r="10.2" fill="#fff" stroke="#d1d6db" stroke-width="1.6"/></svg>'}</div>`;}).join('')}</div>`;};
  w.addEventListener('click',e=>{if(e.target.closest('[data-x]')){closeOverlay();return;}const t=e.target.closest('[data-t]');if(t){e.stopPropagation();tab=t.dataset.t;draw();return;}const k=e.target.closest('[data-k]');if(!k)return;e.stopPropagation();const m=RPM.find(x=>x[0]===k.dataset.k);R.mk=m[0];R.m=m[1];const sw=REC_MSW[m[3]];if(sw){R.sw=[...sw];toast('등록된 감미료 정보를 불러왔어요');}log('select','기록 메뉴='+m[1]);draw();setTimeout(()=>{closeOverlay();S._rnDraw&&S._rnDraw();},220);});draw();}};
SCREENS.rn_sw={h:740,name:'기록 · 감미료 선택',init(c){const R=S._rn;const set=new Set(R.sw);const draw=()=>{c.cnt.innerHTML='';const w=el('div','',{padding:'12px 20px 0'});
  w.innerHTML=rnHandle(false)+'<div style="font-size:22px;font-weight:700;color:#0d121c;letter-spacing:-.4px">첨가된 감미료를 선택해주세요</div><div style="font-size:14px;color:#6b7684;margin:6px 0 4px">성분표를 확인하고 들어있는 감미료를 모두 골라주세요</div>'+swGroupsHTML(n=>`<span data-n="${n}" style="display:inline-flex;cursor:pointer">${sprB(n,set.has(n))||n}</span>`);c.cnt.appendChild(w);
  w.addEventListener('click',e=>{if(catTip(c,e))return;const t=e.target.closest('[data-n]');if(!t)return;e.stopPropagation();const n=t.dataset.n;set.has(n)?set.delete(n):set.add(n);draw();});
  btnLabel(c.cnt,20,660,362,56,'선택 완료',true,()=>{R.sw=[...set];log('select','기록 감미료='+R.sw.join('/'));closeOverlay();S._rnDraw&&S._rnDraw();});};draw();}};
SCREENS.rn_body={h:400,name:'기록 · 신체 반응',init(c){const R=S._rn;const BASE=['괜찮았어요','더부룩함','복통','두통','설사','속쓰림'];const set=new Set(R.body.filter(b=>BASE.includes(b)));let etc=(R.body.find(b=>!BASE.includes(b))||'');let open=!!etc;
 const draw=()=>{c.cnt.innerHTML='';const w=el('div','',{padding:'12px 20px 0'});const chip=(t,on,k)=>`<span data-b="${k||t}" style="display:inline-flex;align-items:center;height:38px;padding:0 16px;border-radius:19px;font-size:15px;font-weight:600;cursor:pointer;${on?'background:#0d121c;color:#fff':'background:#fff;color:#4e5968;box-shadow:inset 0 0 0 1px #d5dbe3'}">${t}</span>`;
  w.innerHTML=rnHandle(false)+'<div style="font-size:22px;font-weight:700;color:#0d121c;letter-spacing:-.4px">먹고 나서 어땠나요?</div><div style="font-size:14px;color:#6b7684;margin:6px 0 18px">여러 개 골라도 괜찮아요</div><div style="display:flex;flex-wrap:wrap;gap:8px">'+BASE.map(t=>chip(t,set.has(t))).join('')+chip(etc?'기타: '+etc.replace(/[<>&]/g,''):'기타',open||!!etc,'__etc')+'</div>'+
   (open?`<div style="margin-top:14px;display:flex;gap:8px;animation:tipIn .18s ease both"><input id="rbE" maxlength="20" placeholder="어떤 반응이 있었나요?" value="${etc.replace(/"/g,'&quot;')}" style="flex:1;min-width:0;height:46px;box-sizing:border-box;border:none;outline:none;border-radius:12px;background:#f2f4f6;padding:0 14px;font:inherit;font-size:15px;color:#191f28"><span data-ok style="flex:none;display:flex;align-items:center;justify-content:center;width:64px;height:46px;border-radius:12px;background:#0d121c;color:#fff;font-size:15px;font-weight:700;cursor:pointer">입력</span></div>`:'');
  c.cnt.appendChild(w);const ip=$('#rbE',w);if(ip){setTimeout(()=>ip.focus(),60);ip.addEventListener('click',e=>e.stopPropagation());ip.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();etc=ip.value.trim();open=false;if(etc)set.delete('괜찮았어요');draw();}});}
  w.addEventListener('click',e=>{if(e.target.closest('[data-ok]')){e.stopPropagation();etc=(ip&&ip.value.trim())||'';open=false;if(etc)set.delete('괜찮았어요');draw();return;}const t=e.target.closest('[data-b]');if(!t)return;e.stopPropagation();const b=t.dataset.b;
   if(b==='__etc'){if(open){open=false;}else if(etc){etc='';}else{open=true;}draw();return;}
   if(b==='괜찮았어요'){set.clear();set.add(b);etc='';open=false;}else{set.delete('괜찮았어요');set.has(b)?set.delete(b):set.add(b);}draw();});
  btnLabel(c.cnt,20,320,362,56,'선택 완료',true,()=>{if(ip&&ip.value.trim())etc=ip.value.trim();R.body=[...set,...(etc?[etc]:[])];log('select','기록 반응='+R.body.join('/'));closeOverlay();S._rnDraw&&S._rnDraw();});};draw();}};
function recTag(n){const col=(SW[n]||['#8b95a1'])[0];return `<span style="display:inline-flex;align-items:center;gap:4px;height:24px;padding:0 8px;border-radius:12px;border:1.3px solid ${col};color:${col};font-size:11.5px;font-weight:600;white-space:nowrap;background:#fff"><svg width="9" height="9" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','sq'])[1]]||SHP.sq}" fill="${col}"/></svg>${n}</span>`;}
function recordList(c){c.cnt.querySelectorAll('.rcl').forEach(e=>e.remove());const all=[...(S.records||[]),...REC_BASE];
  const sel=S.recDay||((S.records||[]).length?15:9);const list=all.filter(r=>r.d.startsWith('2026.12.'+String(sel).padStart(2,'0')));
  const cv=cover(c.cnt,0,628,402,40+list.length*80+200,'#fff',7);cv.classList.add('rcl');
  const L=el('div','ov rcl',Object.assign(box(20,642,362,0),{zIndex:8,height:'auto'}));
  L.innerHTML=list.length?list.map((r,i)=>`<div data-i="${i}" style="border-top:1px solid #eef0f3;padding:12px 0 12px;cursor:pointer;position:relative;min-height:56px"><div style="font-size:13px;color:#8b95a1">${r.d}${r.time?' · '+r.time:''}</div><div style="font-size:17px;font-weight:700;margin-top:3px;max-width:190px">${r.m}</div><div style="font-size:13px;color:#4e5968;margin-top:2px;max-width:190px;line-height:1.4">${r.st}${r.b.length?' | '+r.b.join(', '):''}</div><div style="position:absolute;right:0;top:34px;display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end;max-width:165px">${r.sw.map(recTag).join('')}</div></div>`).join(''):'<div style="border-top:1px solid #eef0f3;padding:28px 0;text-align:center;color:#8b95a1;font-size:15px">이 날은 기록이 없어요</div>';
  L.querySelectorAll('[data-i]').forEach(d=>d.addEventListener('click',e=>{e.stopPropagation();const r=list[+d.dataset.i];log('tap','기록 '+r.m);if(r===REC_BASE[0])go('record_view');else{S.recOpen=r;go('record_view2');}}));
  c.cnt.appendChild(L);c.cnt.style.height=Math.max(900,642+list.length*84+190)+'px';
  // calendar: selectable days with records
  const COLX=[58,106,154,202,250,298,346],ROWY=[335.3,395.3,455.3,515.3,575];
  const bgCopy=(x,y,w,h,dy)=>{const d=el('div','ov rcl',Object.assign(box(x,y+dy,w,h),{zIndex:7,pointerEvents:'none',background:`url(assets/s34.webp) -${x}px -${y}px/402px auto no-repeat`}));c.cnt.appendChild(d);};
  const ICD=6;// 아이콘을 조금 아래로
  [[3,0,1],[3,1,1],[5,1,1],[2,2,1],[5,2,1],[3,3,3]].forEach(([ci,ri,n])=>{const cx=COLX[ci],ny=ROWY[ri];const h=n*12+8;const cv=cover(c.cnt,cx-22,ny+7,44,h+ICD+2,'#fff',7);cv.classList.add('rcl');bgCopy(cx-18,ny+7,36,h,ICD);});
  {const cv=cover(c.cnt,82,380,48,65.5,'#fff',7);cv.classList.add('rcl');bgCopy(89,401,33,33,ICD);}
  const days={9:[106,395.3],15:[58,455.3]};Object.entries(days).forEach(([d,[x,y]])=>{if(d==='15'&&!(S.records||[]).length)return;
    const on=+d===sel;
    if(d==='9'||on){const n=el('div','ov rcl',Object.assign(box(x-12.5,y-12.5,25,25),{zIndex:8,borderRadius:'50%',background:on?'#0d121c':'transparent',color:on?'#fff':'#191f28',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'15px',fontWeight:on?700:500,pointerEvents:'none'}),d);if(d==='15'){const cv=cover(c.cnt,x-16,y-16,32,32,'#fff',7);cv.classList.add('rcl');}c.cnt.appendChild(n);}
    const b=el('div','ov rcl',Object.assign(box(x-21,y-15,42,64),{zIndex:9,cursor:'pointer',background:'transparent'}));
    if(d==='15'){const sw=[...new Set((S.records||[]).flatMap(r=>r.sw))].slice(0,4);b.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;margin-top:${22+ICD+7}px;padding:0 8px">${sw.map(n=>`<svg width="11" height="11" viewBox="0 0 24 24"><path d="${SHP[(SW[n]||['','sq'])[1]]||SHP.sq}" fill="${(SW[n]||['#8b95a1'])[0]}"/></svg>`).join('')}</div>`;}
    b.addEventListener('click',e=>{e.stopPropagation();S.recDay=+d;log('tap','달력 '+d+'일');recordList(c);});c.cnt.appendChild(b);});
}
SCREENS.rec_sheet={h:470,name:'기록 상세 (시트)',init(c){const r=S.recOpen||REC_BASE[1];c.cnt.innerHTML=`<div style="padding:14px 24px 24px"><div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 22px"></div><div style="font-size:13px;color:#8b95a1">${r.d}${r.time?' · '+r.time:''}</div><div style="font-size:23px;font-weight:800;margin:6px 0 4px">${r.m}</div><div style="font-size:15px;color:#4e5968">${r.st}</div>
  <div style="font-size:15px;font-weight:700;margin:22px 0 10px">첨가된 감미료</div><div style="display:flex;gap:6px;flex-wrap:wrap">${r.sw.length?r.sw.map(recTag).join(''):'<span style="color:#8b95a1;font-size:14px">입력하지 않았어요</span>'}</div>
  <div style="font-size:15px;font-weight:700;margin:22px 0 10px">신체 반응</div><div style="font-size:15px;color:#333d4b">${r.b.length?r.b.join(', '):'기록 없음'}</div>${r.memo?`<div style="font-size:15px;font-weight:700;margin:22px 0 8px">메모</div><div style="font-size:15px;color:#333d4b;line-height:1.5">${r.memo}</div>`:''}</div>`;
  btnLabel(c.cnt,20,390,362,54,'닫기',false,()=>closeOverlay());}};
SCREENS.ing_sheet={h:800,name:'내 성분 정보 (시트)',init(c){c.mode=c.mode||'view';c.which=c.which||'prefer';
 const chip=(n,on)=>sprB(n,on)?`<span data-n="${n}" style="display:inline-flex;cursor:pointer">${sprB(n,on)}</span>`:`<span data-n="${n}" style="display:inline-flex;align-items:center;height:34px;padding:0 13px;border-radius:17px;border:1px solid ${on?'#0d121c':'#d5dbe3'};font-size:14px;color:${on?'#0d121c':'#8b95a1'};cursor:pointer">${n}</span>`;
 const draw=()=>{c.cnt.innerHTML='';const w=el('div','',{padding:c.full?'110px 20px 130px':'12px 20px 0'});const ed=c.mode==='edit';
  const sec=(t,sub,body)=>`<div style="padding:18px 0;border-top:1px solid #f2f4f6"><div style="display:flex;align-items:baseline;gap:6px"><span style="font-size:16px;font-weight:700;color:#191f28">${t}</span></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">${body}</div></div>`;
  const empty=t=>`<span style="font-size:15px;color:#4e5968;line-height:1.6">${t}</span>`;
  let html=c.full?`<div style="font-size:24px;font-weight:700;color:#0d121c;line-height:32px">성분 정보 수정</div><div style="font-size:15px;font-weight:500;color:#6b7684;margin:8px 0 22px;letter-spacing:-.2px">감미료를 눌러 선택하거나 해제해요</div>`:`<div style="width:40px;height:5px;border-radius:3px;background:#d1d6db;margin:0 auto 20px"></div><div style="font-size:22px;font-weight:700;color:#0d121c;letter-spacing:-.4px">${ed?'성분 정보 수정':'내 성분 정보'}</div><div style="font-size:14px;color:#6b7684;margin:6px 0 18px">${ed?'감미료를 눌러 선택하거나 해제해요':'지도와 제품 추천은 이 기준으로 보여 드려요'}</div>`;
  if(!ed){html+=sec('관심 성분','선호',[...S.prefer].map(n=>chip(n,true)).join('')||empty('아직 고른 관심 성분이 없어요'))+sec('회피 성분','비선호',[...S.avoid].map(n=>chip(n,true)).join('')||empty('피하는 성분이 없어요'))+
   `<div style="padding:18px 0;border-top:1px solid #f2f4f6"><div style="font-size:16px;font-weight:700;color:#191f28">건강 정보</div><div style="font-size:15px;color:#4e5968;line-height:1.6;margin-top:10px">${[...S.disease,...(S.dx||[]),...S.concern].filter(x=>x!=='해당 없음').join(', ')||'입력한 건강 정보가 없어요'}</div></div>`;}
  else{const set=c.which==='prefer'?S.prefer:S.avoid,other=c.which==='prefer'?S.avoid:S.prefer;
   html+=`<div style="display:flex;background:#f2f4f6;border-radius:12px;padding:4px;margin-bottom:6px">${[['prefer','관심 성분'],['avoid','회피 성분']].map(([k,t])=>`<div data-w="${k}" style="flex:1;text-align:center;padding:10px 0;border-radius:9px;font-size:15px;font-weight:${c.which===k?700:500};color:${c.which===k?'#0d121c':'#8b95a1'};background:${c.which===k?'#fff':'transparent'};box-shadow:${c.which===k?'0 1px 3px rgba(0,0,0,.08)':'none'};cursor:pointer">${t} ${(k==='prefer'?S.prefer:S.avoid).size}</div>`).join('')}</div>`;
   const ICI='<svg width="16" height="16" viewBox="0 0 16 16" style="display:block"><circle cx="8" cy="8" r="7.1" fill="none" stroke="#8b95a1" stroke-width="1.35"/><rect x="7.33" y="6.9" width="1.34" height="4.7" rx=".67" fill="#8b95a1"/><circle cx="8" cy="4.75" r=".88" fill="#8b95a1"/></svg>';
   [['당알코올',SWN.slice(0,8),'polyol'],['희소당',SWN.slice(8,11),'rare'],['천연 감미료',SWN.slice(11,15),'natural'],['합성 감미료',SWN.slice(15),'synthetic']].forEach(([g,ns,ck],gi)=>{const [ct,cd]=CATINFO[ck];html+=`<div style="padding:${gi?20:16}px 0 20px;${gi?'border-top:1px solid #f2f4f6':''}"><div style="display:flex;align-items:center;gap:6px;margin-bottom:12px"><span style="font-size:16px;font-weight:600;color:#0d121c;line-height:22px;letter-spacing:-.2px">${g}</span><span data-ci="${ck}" style="cursor:pointer;display:block;padding:3px;margin:-3px">${ICI}</span></div><div style="display:flex;flex-wrap:wrap;gap:8px">${ns.map(n=>other.has(n)?`<span style="opacity:.35;pointer-events:none;display:inline-flex">${sprB(n,false)||n}</span>`:chip(n,set.has(n))).join('')}</div></div>`;});}
  w.innerHTML=html;c.cnt.appendChild(w);
  w.addEventListener('click',e=>{if(catTip(c,e))return;const t=e.target.closest('[data-n],[data-w]');if(!t||!ed)return;e.stopPropagation();if(t.dataset.w){c.which=t.dataset.w;draw();return;}const n=t.dataset.n,set=c.which==='prefer'?S.prefer:S.avoid;set.has(n)?set.delete(n):set.add(n);log('tap',(c.which==='prefer'?'관심':'회피')+' 성분 '+n);draw();});
  if(!c.full){const bt=btnLabel(c.cnt,0,0,362,56,ed?'저장하기':'수정하기',!ed?false:true,()=>{if(ed){toast('성분 정보를 저장했어요');c.mode='view';draw();return;}log('tap','성분 정보 수정 화면');closeOverlay(true);go('ing_edit');});Object.assign(bt.style,{position:'relative',left:'',top:'',margin:'8px 20px 28px'});}
  c.cnt.style.height='auto';if(c.sh)c.sh.style.height=Math.min(c.cnt.scrollHeight+4,PH-24)+'px';};draw();}};

SCREENS.ing_edit={name:'성분 정보 수정 (전체 화면)',bg:'#fff',init(c){c.full=true;c.mode='edit';c.which=c.which||'prefer';
 const top=el('div','ov',Object.assign(box(0,0,402,100),{background:'#fff',zIndex:9}),'<img src="assets/s26t.webp" style="width:402px;display:block"><svg width="36" height="36" viewBox="0 0 36 36" style="position:absolute;left:14px;top:58px"><path d="M21 10l-8 8 8 8" fill="none" stroke="#0d121c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>');c.s.appendChild(top);hsEl(top,10,54,44,44,'back','뒤로');
 const fade=el('div','ov',Object.assign(box(0,740,402,134),{background:'linear-gradient(rgba(255,255,255,0),#fff 34%)',zIndex:9,pointerEvents:'none'}));c.s.appendChild(fade);
 btnLabel(c.s,20,785,362,56,'저장하기',true,()=>{toast('성분 정보를 저장했어요');back();}).style.zIndex=10;
 SCREENS.ing_sheet.init.call(this,c);}};
SCREENS.ob0b={img:'s30',name:'OB0-B 시작 (캐릭터 여러 개)',dur:2.4,noHome:true,
 anim:SCREENS.cover.anim.filter(a=>!(a.k==='star'&&a.b[1]<200)).map(a=>a.k==='img'?Object.assign({},a,{src:{L_31306:'L_32601',L_31332:'L_32628',L_31392:'L_32689'}[a.src]||a.src}):a),
 hs:[[20,785,362,56,'go:guide','','시작하기'],[140,742,122,26,'toast:로그인은 데모에서 지원하지 않아요. 시작하기를 눌러 주세요','','이미 계정이 있어요']],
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
function catOfSw(n){const i=SWN.indexOf(n);return i<0?null:i<8?'polyol':i<11?'rare':i<15?'natural':'synthetic';}
function myChar(){if(S.avatar)return S.avatar;const f=[...S.prefer].map(catOfSw).find(Boolean);if(f)return f;if(!S._char){const k=['polyol','rare','natural','synthetic'];S._char=k[Math.floor(Math.random()*4)];}return S._char;}
function townProfile(){const ids=set=>[...set].map(n=>SW_ID[n]).filter(Boolean);
  return JSON.stringify({char:myChar(),nickname:S.nick||'김제로',avoid:ids(S.avoid),interest:ids(S.prefer),health:{conditions:[...S.disease],concerns:[...S.concern],special:[...S.special],meds:[...S.drugs]},completedAt:'2026-12-01T00:00:00.000Z'});}
function hookTown(){let d;try{d=townEl.contentDocument;}catch(e){return;}if(!d)return;
  d.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');
    if(a){const h=a.getAttribute('href')||'';const m=[['product','prod_home'],['community','comm'],['village','my_record'],['onboarding','ob1'],['dex','dict']].find(([k])=>h.includes(k));
      if(m){e.preventDefault();e.stopPropagation();log('tap','지도 → '+m[0]);if(m[1]==='ob1'||m[1]==='dict')go(m[1]);else tab(m[1]);return;}}
    const b=e.target.closest&&e.target.closest('button');
    if(b&&(b.classList.contains('report-box')||/제보하기|사진 올리기|정보를 제보해/.test(b.textContent||''))){e.preventDefault();e.stopPropagation();log('tap','지도 제보하기');go('rp_menu');return;}
    const t=(e.target.closest&&e.target.closest('button,a,[role=button]'))||null;if(t)log('tap','지도 · '+((t.getAttribute('aria-label')||t.textContent||'').trim().slice(0,24)||t.className));},true);}
const TOWN_DEF={name:'지도 (3D 마을 지도)',bg:'transparent',init(c){c.s.style.pointerEvents='none';if(stack.length>1){const prev=stack[stack.length-2].id,lb=prev==='village'?'마을로 돌아가기':'돌아가기';const bb=el('div','',{position:'absolute',left:'16px',top:'150px',zIndex:30,pointerEvents:'auto',display:'flex',alignItems:'center',gap:'4px',padding:'9px 14px 9px 10px',borderRadius:'20px',background:'rgba(13,18,28,.82)',color:'#fff',fontSize:'13px',fontWeight:'700',cursor:'pointer',boxShadow:'0 4px 12px rgba(0,0,0,.18)'},`<svg width="16" height="16" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${lb}`);bb.addEventListener('click',e=>{e.stopPropagation();try{const z=townEl.contentWindow.zeroTown;z.ui.closeSheet();z.town3d.clearFocus();}catch(_){}log('tap','지도 → '+lb);back();});c.s.appendChild(bb);}const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',pointerEvents:'none',zIndex:25});sb.src='assets/statusbar.webp';c.s.appendChild(sb);}};
let TOWN_OK=false;
function townMode(m){if(!m)return;let n=0;clearInterval(window.__tmT);window.__tmT=setInterval(()=>{let d=null,z=null;try{d=townEl&&townEl.contentDocument;z=townEl&&townEl.contentWindow&&townEl.contentWindow.zeroTown;}catch(e){}const b=d&&d.querySelector('.view-btn');if(z&&z.town3d&&b){clearInterval(window.__tmT);if(z.town3d.view!==m)b.click();}if(++n>80)clearInterval(window.__tmT);},120);}
function onMount(id,dir){document.querySelectorAll('.coach').forEach(e=>e.remove());maybeGuide(id);const on=(id==='map3d'||id==='map2d'||id==='store')&&TOWN_OK;if(TOWN_OK&&(id==='map3d'||id==='map2d'))townMode(id==='map2d'?'2d':(window.__lastTownId==='map2d'?'3d':null));if(id==='map3d'||id==='map2d'||id==='store')window.__lastTownId=id;
  if(id==='store'&&TOWN_OK){let n=0;clearInterval(window.__stT);window.__stT=setInterval(()=>{let z=null;try{z=townEl&&townEl.contentWindow&&townEl.contentWindow.zeroTown;}catch(e){}if(z&&z.town3d.focusFront){clearInterval(window.__stT);try{z.ui.closeSheet&&z.ui.closeSheet();z.town3d.focusFront('686520677',{sheetPx:384});}catch(e){}}if(++n>60)clearInterval(window.__stT);},120);}
  else if(id==='map3d'){try{const z=townEl&&townEl.contentWindow&&townEl.contentWindow.zeroTown;if(z&&dir==='back')z.town3d.clearFocus();}catch(e){}}
  if(on){const p=townProfile();try{localStorage.setItem('zeroTown.profile',p);}catch(e){}
    if(!townEl){townEl=el('iframe','',{position:'absolute',left:0,top:0,width:'402px',height:'100%',border:'0',zIndex:0,background:'#eef1f5'});townEl.title='3D 지도';townEl.addEventListener('load',hookTown);townEl.src='town/index.html?v=15';phone.insertBefore(townEl,phone.firstChild);}
    else if(p!==townProf){try{townEl.contentWindow.location.reload();}catch(e){townEl.src='town/index.html?v=15';}}
    townProf=p;clearTimeout(townHideT);townEl.style.visibility='visible';}
  else if(townEl&&townEl.style.visibility!=='hidden'){clearTimeout(townHideT);townHideT=setTimeout(()=>{if(cur()&&cur().id!=='map3d'&&cur().id!=='map2d')townEl.style.visibility='hidden';},360);}}
const BADGES={
 first:{name:'첫 제보',kind:'제보 뱃지',col:'#ff427b',date:'2026. 11. 29',how:'가게 감미료 정보를 처음 올리기',desc:'제로베이커리 연남점에 첫 감미료 정보를 남겼어요',reward:'+100P'},
 town:{name:'동네 지킴이',kind:'미션 뱃지',col:'#00dccd',date:'2026. 11. 29',how:'동네 미션 1회 완료',desc:'연남동 공동 미션을 함께 완료했어요',reward:'+300P'},
 quiz:{name:'퀴즈 박사',kind:'퀴즈 뱃지',col:'#4d8bff',date:'2026. 11. 21',how:'상식 퀴즈 10개 정답',desc:'감미료 상식 퀴즈를 10개 맞혔어요',reward:'+200P'},
 taste:{name:'단맛 탐정',kind:'기록 뱃지',col:'#ffc83d',date:'2026. 11. 15',how:'서로 다른 감미료 5종 기록',desc:'먹은 음식에서 감미료 5종을 찾아 기록했어요',reward:'+300P'},
 lock:{}};
function badgeInfo(k,prog){S._badge=k;S._badgeProg=prog||'';log('tap','뱃지 상세 '+k+(prog?' '+prog:''));sheet('badge_sheet');}

/* ---------- TA 패널: 화면 바로가기 (검토용) ---------- */
function gShow(id){S._guided.add(id);tab(id);setTimeout(()=>{if(cur()&&cur().id===id)coach(id,0);},id==='map3d'?1600:450);}
const REVIEW=[
 ['온보딩',[['ob0b','OB0-B 시작 (첫 화면)'],['guide','앱 소개 (캐릭터 스와이프)'],['ob1'],['ob2'],['year','출생년도 시트',()=>{tab('ob2');setTimeout(()=>sheet('year'),380);}],['ob3'],['ob4'],['disease','기타 질환 검색'],['drug'],['ob5'],['ob6'],['ob7']]],
 ['지도·매장',[['map3d'],['map2d'],['store'],['info_home'],['info_menu'],['info_review'],['info_photo'],['info_info']]],
 ['제보',[['rp_menu'],['rp_menu_mfg','메뉴 선택 · 매장 제조'],['rp_menu_pkg','메뉴 선택 · 완제품'],['rp_a'],['sw_a','감미료 선택 시트',()=>{tab('rp_a');setTimeout(()=>sheet('sw_a'),380);}],['rp_b'],['rp_confirm'],['rp_done']]],
 ['제품',[['prod_home'],['prod_typing'],['prod_search'],['prod_detail'],['prod_sheet']]],
 ['감미료 사전',[['dict'],['dict_ery'],['dict_lock','사전 · 미발견 감미료 (자일리톨)',()=>{tab('dict');setTimeout(()=>openDict('자일리톨',true),50);}],['dict_x','사전 · 알룰로스',()=>{tab('dict');setTimeout(()=>openDict('알룰로스'),50);}],['dict_x2','사전 · 스테비아',()=>{tab('dict');setTimeout(()=>openDict('스테비아'),50);}],['dict_x3','사전 · 아스파탐',()=>{tab('dict');setTimeout(()=>openDict('아스파탐'),50);}]]],
 ['커뮤니티',[['comm'],['post'],['prof1','프로필 시트 · 달지 주민',()=>{tab('comm');setTimeout(()=>sheet('prof1'),380);}],['prof2','프로필 시트 · 제로러버',()=>{tab('comm');setTimeout(()=>sheet('prof2'),380);}],['write'],['ws_store','글쓰기 · 매장 연결 시트',()=>{tab('write');setTimeout(()=>sheet('ws_store'),380);}],['village','내 마을',()=>{S._vOwner=null;tab('village');}],['village_o','다른 사람 마을 (제로러버)',()=>{S._vOwner='p2';tab('village');}],['vstore','마을 · 매장 반 시트',()=>{S._vOwner=null;tab('village');setTimeout(()=>{S._vs=3;sheet('vstore');},380);}],['vlist','다른 마을 목록',()=>{tab('village');setTimeout(()=>sheet('vlist'),380);}]]],
 ['미션·퀴즈',[['mission'],['q1'],['q1ok'],['q1no'],['q2'],['q2ok'],['q2no'],['q3'],['q3ok'],['q3no'],['points']]],
 ['뱃지',[['badges'],['badge_sheet','뱃지 상세 시트',()=>{tab('badges');setTimeout(()=>badgeInfo('first'),380);}],['p48','획득 팝업 · 첫 제보',()=>{tab('rp_done');setTimeout(()=>popup('p48'),380);}],['p47','획득 팝업 · 동네 지킴이',()=>{tab('mission');setTimeout(()=>popup('p47'),380);}],['p49','획득 팝업 · 퀴즈 박사',()=>{tab('q3ok');setTimeout(()=>popup('p49'),380);}],['p50','획득 팝업 · 단맛 탐정',()=>{tab('my_record');setTimeout(()=>popup('p50'),380);}]]],
 ['기록·내 정보',[['my_record'],['avatar_pick','프로필 캐릭터 고르기',()=>{tab('my_record');setTimeout(()=>sheet('avatar_pick'),380);}],['ing_sheet','내 성분 정보 시트',()=>{tab('my_record');setTimeout(()=>sheet('ing_sheet'),380);}],['ing_edit','성분 정보 수정'],['my_report'],['record_view'],['record_new','기록하기 (매장→메뉴→감미료)'],['my_edit']]],
 ['첫 방문 가이드',[['g_map','지도 가이드',()=>gShow('map3d')],['g_prod','제품 가이드',()=>gShow('prod_home')],['g_comm','커뮤니티 가이드',()=>gShow('comm')],['g_rec','기록 가이드',()=>gShow('my_record')]]],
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
fetch('town/index.html').then(r=>r.ok?r.text():'').then(t=>{if(t.includes('id="town"')){TOWN_OK=true;SCREENS.map3d=TOWN_DEF;SCREENS.map2d=Object.assign({},TOWN_DEF,{name:'지도 2D (위에서 보기)'});}}).catch(()=>{});
go(START,'fade');
/* warm the image cache in the background so screens open instantly */
setTimeout(()=>{const q=[...new Set(Object.values(SCREENS).flatMap(d=>[d.img,d.top&&d.top[0],d.bot&&d.bot[0]]).filter(Boolean))];let i=0;const nx=()=>{if(i>=q.length)return;const im=new Image();im.onload=im.onerror=()=>setTimeout(nx,60);im.src='assets/'+q[i++]+'.webp';};nx();nx();},2500);

/* 매장 사진 탭 필터: 전체 4 / 매장 2 / 메뉴 2 (Figma 5552:31119 칩 스타일) */

/* 매장 정보: 사진 줄 위아래 여백을 줄인 만큼 좌표 보정 (원본 기준 370~384, 572~585 행 삭제) */
/* 즐겨찾기: 누르면 피그마처럼 분홍 별로 채워짐 */
function favBtn(host,x,y,w=32){const on=el('img','',Object.assign(box(x,y,w,w),{position:'absolute',zIndex:7,pointerEvents:'none',opacity:S.fav?1:0,transform:S.fav?'scale(1)':'scale(.6)',transition:'opacity .18s,transform .28s cubic-bezier(.3,1.6,.5,1)'}));on.src='assets/fav_on.webp';host.appendChild(on);
 const h=el('div','hs',box(x-6,y-6,w+12,w+12));h.style.zIndex=8;h.dataset.l='즐겨찾기';h.addEventListener('click',e=>{e.stopPropagation();S.fav=!S.fav;on.style.opacity=S.fav?1:0;on.style.transform=S.fav?'scale(1)':'scale(.6)';log('tap',S.fav?'즐겨찾기 추가':'즐겨찾기 해제');toast(S.fav?'즐겨찾기에 담았어요':'즐겨찾기에서 뺐어요');});host.appendChild(h);}
/* 이 매장에서 나의 기록: 라벨 → 큰 숫자 → 보조 설명이 숫자 바로 옆에 붙도록 다시 그림 */
function hdrFix(c,img,srcY,dstY,h){const cv=cover(c.cnt,0,dstY-3,330,h+6,'#fff',8);c.cnt.appendChild(el('div','ov',Object.assign(box(7.3,dstY-3,320,h+6),{zIndex:8,pointerEvents:'none',background:`url(assets/${img}.webp) 0 -${srcY-3}px/402px auto no-repeat`})));}
function infoMenuTab(c){const by=k=>RPM.find(m=>m[0]===k||m[3]===k);const T=66,RH=93.2;
 const row=(top,k)=>{const m=by(k);const r=el('div','ov',Object.assign(box(20,top,362,RH),{zIndex:7,display:'flex',alignItems:'center',gap:'16px',pointerEvents:'none'}),`<img src="assets/rpm_${m[3]}.webp" alt="" style="width:${T}px;height:${T}px;border-radius:14px;flex:none;display:block"><div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:600;color:#191f28;letter-spacing:-.32px;line-height:22px;white-space:nowrap">${m[1]}</div><div style="font-size:13px;font-weight:500;line-height:18px;color:#697586;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m[2]}</div></div>`);c.cnt.appendChild(r);};
 [[670.3,['muffin','latte','saltbread','matcha']],[1123.7,['chilsung','protein','cola','icetea']]].forEach(([y0,ks])=>{cover(c.cnt,0,y0,402,RH*4+(y0>1000?20:0),'#fff',6);ks.forEach((k,i)=>{row(y0+i*RH,k);if(i<3)c.cnt.appendChild(el('div','ov',Object.assign(box(20,y0+(i+1)*RH-.5,362,1),{background:'#f2f4f6',zIndex:7})));});});}
function infoMenuRows(c){const CHV='<svg width="8" height="14" viewBox="0 0 8 14" style="flex:none"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const T=66;const row=(top,h,img,n,sw)=>{const r=el('div','ov',Object.assign(box(20,top,362,h),{zIndex:7,display:'flex',alignItems:'center',gap:'16px',pointerEvents:'none'}),`<img src="assets/rpm_${img}.webp" alt="" style="width:${T}px;height:${T}px;border-radius:14px;flex:none;display:block"><div style="flex:1;min-width:0"><div style="font-size:16px;font-weight:600;color:#191f28;letter-spacing:-.32px;line-height:22px;white-space:nowrap">${n}</div><div style="display:flex;margin-top:6px">${sprT(sw)}</div></div>${CHV}`);c.cnt.appendChild(r);};
 cover(c.cnt,0,664,402,191,'#fff',6);row(664,95.5,'muffin','초콜릿 머핀','스테비아');c.cnt.appendChild(el('div','ov',Object.assign(box(20,759,362,1),{background:'#f2f4f6',zIndex:7})));row(760,95,'latte','아이스 카페 라떼','스테비아');
 cover(c.cnt,0,930.7,402,160,'#fff',6);row(930.7,95.5,'chilsung','칠성사이다 제로','수크랄로스');
 c.cnt.appendChild(el('div','ov',Object.assign(box(0,1026,402,57),{zIndex:6,pointerEvents:'none',background:'url(assets/s2i.webp) 0 -1033px/402px auto no-repeat'})));}
function myVisits(c){const y=1097;cover(c.cnt,0,1083,402,217,'#fff',6);
 const row=el('div','ov',Object.assign(box(20,y,362,84),{display:'flex',gap:'14px',zIndex:7}));c.cnt.appendChild(row);
 const card=(lab,val,sub)=>{const d=el('div','',{flex:'1',minWidth:'0',height:'84px',background:'#f2f4f6',borderRadius:'14px',padding:'0 18px',boxSizing:'border-box',display:'flex',flexDirection:'column',justifyContent:'center'},`<div style="font-size:13px;color:#8b95a1;font-weight:500">${lab}</div><div style="display:flex;align-items:baseline;gap:6px;margin-top:4px;white-space:nowrap"><span style="font-size:22px;font-weight:700;color:#191f28;letter-spacing:-.4px">${val}</span><span style="font-size:12.5px;color:#8b95a1;font-weight:500">${sub}</span></div>`);row.appendChild(d);};
 card('방문 횟수','4회','이번 달 2회');card('마지막 방문','3일 전','12월 6일');
 const b=btnLabel(c.cnt,20,1201,362,56,'오늘 먹은 메뉴 기록하기');b.style.pointerEvents='none';b.style.zIndex=7;}

/* 메뉴 제보: 검색창 실제 동작 (이름·설명으로 찾고, 결과에서 바로 고르기) */
/* 온보딩과 같은 감미료 계열 설명 말풍선 (ⓘ 누르면) — 성분 정보 수정 · 감미료 선택 시트 공용 */
const ICI16='<svg width="16" height="16" viewBox="0 0 16 16" style="display:block"><circle cx="8" cy="8" r="7.1" fill="none" stroke="#8b95a1" stroke-width="1.35"/><rect x="7.33" y="6.9" width="1.34" height="4.7" rx=".67" fill="#8b95a1"/><circle cx="8" cy="4.75" r=".88" fill="#8b95a1"/></svg>';
function catTip(c,e){const ci=e.target.closest('[data-ci]');const old=c.cnt.querySelector('.citip');if(!ci){if(old)old.remove();return false;}e.stopPropagation();const k=ci.dataset.ci;if(old){old.remove();if(old.dataset.k===k)return true;}
 const cr=c.cnt.getBoundingClientRect(),ir=ci.querySelector('svg').getBoundingClientRect(),sc=cr.width/402,ix=(ir.left-cr.left)/sc,iy=(ir.top-cr.top)/sc;const [ct,cd]=CATINFO[k];
 const tip=el('div','ov citip',Object.assign(box(20,iy+30,320,10),{height:'auto',width:'max-content',maxWidth:'320px',zIndex:40,background:'#191f28',borderRadius:'14px',padding:'11px 14px 12px',boxShadow:'0 6px 18px rgba(0,0,0,.16)',animation:'tipIn .18s ease both'}),`<div style="position:absolute;left:${ix-20+1}px;top:-7px;width:0;height:0;border-left:7px solid transparent;border-right:7px solid transparent;border-bottom:8px solid #191f28"></div><div style="font-size:13px;font-weight:700;color:#fff;line-height:18px;letter-spacing:-.2px">${ct}</div><div style="font-size:12px;font-weight:500;color:#b0b8c1;line-height:17px;margin-top:4px;letter-spacing:-.2px">${cd}</div>`);
 tip.dataset.k=k;tip.addEventListener('click',ev=>{ev.stopPropagation();tip.remove();});c.cnt.appendChild(tip);log('tap','i 정보 '+k);return true;}
/* 온보딩 성분 선택과 같은 위계: 계열 제목 16px SemiBold + ⓘ, 구분선, 성분 뱃지 */
function swGroupsHTML(chipFn){return [['당알코올',SWN.slice(0,8),'polyol'],['희소당',SWN.slice(8,11),'rare'],['천연 감미료',SWN.slice(11,15),'natural'],['합성 감미료',SWN.slice(15),'synthetic']].map(([g,ns,ck],gi)=>`<div style="padding:${gi?20:16}px 0 20px;${gi?'border-top:1px solid #f2f4f6':''}"><div style="display:flex;align-items:center;gap:6px;margin-bottom:12px"><span style="font-size:16px;font-weight:600;color:#0d121c;line-height:22px;letter-spacing:-.2px">${g}</span><span data-ci="${ck}" style="cursor:pointer;display:block;padding:3px;margin:-3px">${ICI16}</span></div><div style="display:flex;flex-wrap:wrap;gap:8px">${ns.map(chipFn).join('')}</div></div>`).join('');}
const RPM=[['초콜릿머핀','초콜릿 머핀','진하고 달콤한 저당 초콜릿 머핀','muffin','mfg'],['아이스카페라떼','아이스 카페 라떼','진한 에스프레소에 우유를 더해 부드러운 저당 커피','latte','mfg'],['소금빵','저당 소금빵','부드럽고 담백한 저당 소금빵','saltbread','mfg'],['말차쿠키','말차 쿠키','은은한 말차 향의 무설탕 쿠키','matcha','mfg'],
 ['칠성사이다제로','칠성사이다 제로','제로 슈거 제로 카페인 칠성사이다','chilsung','pkg'],['초코단백질바','초코 단백질바','진한 초콜릿 풍미의 든든한 단백질 간식','protein','pkg'],['제로콜라','제로 콜라','제로 슈거 제로 카페인 코카콜라','cola','pkg'],['제로아이스티','제로 아이스티','달달한 제로 슈거 아이스티','icetea','pkg']];
const rpRow=([k,n,d,img],on)=>`<div data-rk="${k}" style="position:relative;height:96px;margin:0 20px;box-sizing:border-box;border-bottom:1px solid #f2f4f6;display:flex;align-items:center;gap:16px;cursor:pointer"><img src="assets/rpm_${img}.webp" alt="" style="width:70px;height:70px;border-radius:13px;flex:none;display:block"><div style="flex:1;min-width:0"><div style="font-size:18px;font-weight:700;color:#0d121c;letter-spacing:-.36px;line-height:24px">${n}</div><div style="font-size:13px;font-weight:500;color:#697586;line-height:18px;margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${d}</div></div><div style="flex:none;width:24px;height:24px;border-radius:50%;box-sizing:border-box;${on?'background:#0d121c':'background:#fff;border:1.5px solid #cfd6df'};display:flex;align-items:center;justify-content:center">${on?CHK:''}</div></div>`;
function rpSearchInit(c,repaint){const box0=el('div','ov',Object.assign(box(20,211,362,48),{zIndex:9,display:'flex',alignItems:'center',background:'#eef1f5',borderRadius:'24px',padding:'0 14px 0 20px',boxSizing:'border-box',gap:'8px'}));
 const inp=el('input','',{flex:1,border:'none',outline:'none',background:'transparent',font:'inherit',fontSize:'16px',color:'#191f28',minWidth:0});inp.placeholder='어떤 메뉴를 제보할까요?';inp.value=S._rpq||'';
 const x=el('div','',{width:'28px',height:'28px',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',flex:'none'},'<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 3l10 10M13 3L3 13" stroke="#aab2bd" stroke-width="1.8" stroke-linecap="round"/></svg>');
 box0.append(inp,x);c.cnt.appendChild(box0);inp.addEventListener('click',e=>e.stopPropagation());
 let t=0;inp.addEventListener('input',()=>{clearTimeout(t);t=setTimeout(()=>{S._rpq=inp.value.trim();repaint();},180);});
 x.addEventListener('click',e=>{e.stopPropagation();inp.value='';S._rpq='';repaint();inp.focus();});}
function rpSearchList(c,repaint){const q=(S._rpq||'').replace(/\s/g,'');if(!q)return;const H=c.cnt;
 const L=RPM.filter(([k,n,d])=>(k+n.replace(/\s/g,'')+d.replace(/\s/g,'')).includes(q));
 const o=el('div','ov dyn',Object.assign(box(0,322,402,Math.max(552,(parseFloat(H.style.height)||874)-322)),{background:'#fff',zIndex:8}));H.appendChild(o);
 o.insertAdjacentHTML('beforeend',`<div style="padding:4px 20px 8px;font-size:14px;color:#6b7684;font-weight:600">‘${q.replace(/</g,'&lt;')}’ 검색 결과 <b style="color:#191f28">${L.length}</b>개</div>`);
 if(!L.length){o.insertAdjacentHTML('beforeend','<div style="padding:50px 0;text-align:center;color:#8b95a1;font-size:15px;line-height:1.6">찾는 메뉴가 없어요<br><span style="font-size:13px">아래 ‘직접 입력’으로 추가할 수 있어요</span></div>');return;}
 o.insertAdjacentHTML('beforeend',L.map(m=>rpRow(m,S.menuSel.has(m[0]))).join(''));
 o.addEventListener('click',e=>{const r=e.target.closest('[data-rk]');if(!r)return;e.stopPropagation();const k=r.dataset.rk;S.menuSel.has(k)?S.menuSel.delete(k):S.menuSel.add(k);log('select','메뉴(검색) '+k);repaint();});}

/* 「서울 마포구 ⌄」 누르면 전체 주소가 펼쳐짐 */
function addrDrop(host,y0){let open=false,pop=null;cover(host,144,y0-1,14,15,'#fff',6);
 const ch=el('div','ov',Object.assign(box(144.7,y0+1.3,12,12),{zIndex:7,pointerEvents:'none',transition:'transform .2s',display:'flex',alignItems:'center',justifyContent:'center'}),'<svg width="10" height="6" viewBox="0 0 10 6" style="display:block;overflow:visible"><path d="M1 1l4 4 4-4" fill="none" stroke="#6b7684" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>');host.appendChild(ch);
 const close=()=>{open=false;ch.style.transform='';if(pop){pop.remove();pop=null;}};
 const h=el('div','hs',box(66,y0-9,100,30));h.dataset.l='주소 펼치기';h.style.zIndex=8;host.appendChild(h);
 h.addEventListener('click',e=>{e.stopPropagation();if(open){close();return;}open=true;ch.style.transform='rotate(180deg)';log('tap','주소 펼치기');
  pop=el('div','ov',Object.assign(box(20,y0+22,300,10),{height:'auto',zIndex:30,background:'#fff',borderRadius:'14px',boxShadow:'0 8px 24px rgba(13,18,28,.14)',padding:'13px 14px 13px 16px',boxSizing:'border-box',animation:'tipIn .18s ease both'}),
   '<div style="display:flex;align-items:flex-start;gap:10px"><div style="flex:1"><div style="font-size:14.5px;font-weight:600;color:#191f28;line-height:20px">서울 마포구 연남로 23, 2층</div><div style="font-size:13px;color:#8b95a1;margin-top:3px">지번 · 서울 마포구 연남동 239-12</div></div><span data-cp style="flex:none;padding:6px 10px;border-radius:8px;background:#f2f4f6;font-size:12.5px;font-weight:700;color:#4e5968;cursor:pointer">복사</span></div>');
  pop.addEventListener('click',ev=>{ev.stopPropagation();if(ev.target.closest('[data-cp]')){try{navigator.clipboard&&navigator.clipboard.writeText('서울 마포구 연남로 23, 2층');}catch(_){}log('tap','주소 복사');toast('주소를 복사했어요');close();}});host.appendChild(pop);
  const sc=host.closest('.sc');if(sc)sc.addEventListener('scroll',close,{once:true});
  setTimeout(()=>{const off=ev=>{if(pop&&!pop.contains(ev.target)&&ev.target!==h){close();document.removeEventListener('click',off,true);}};document.addEventListener('click',off,true);},0);});}

/* ---------- 제품: 데이터 · 상세(공통) · 검색 결과(실제 필터) · 제품 제보 ---------- */
const PRODS={
 lipton_lemon:{b:'롯데',n:'립톤 아이스티 레몬 제로',t:'공장제',sw:['말티톨'],img:'pd_lipton_lemon',d:'2026.11.30'},
 bosung:{b:'동원',n:'보성홍차 복숭아 아이스티',t:'공장제',sw:['에리스리톨','알룰로스'],img:'pd_bosung',detail:'prod_detail',d:'2026.12.02'},
 mega:{b:'메가MGC커피',n:'제로 복숭아 아이스티 (L)',t:'프랜차이즈',sw:['알룰로스','스테비아'],img:'pd_mega',d:'2026.12.08'},
 tenper:{b:'텐퍼센트커피',n:'제로 사과 아이스티',t:'프랜차이즈',sw:[],need:1,img:'pd_tenper',d:'2026.12.10'},
 coolpis:{b:'동원',n:'쿨피스 제로 캔 복숭아',t:'공장제',sw:[],need:1,img:'pd_coolpis',d:'2026.12.11'},
 choco:{b:'라라스윗',n:'저당 초코퐁당',t:'공장제',sw:['말티톨'],img:'pd_choco'},
 lipton:{b:'립톤',n:'제로 아이스티',t:'공장제',sw:['말티톨'],img:'pd_lipton'},
 milkis:{b:'롯데',n:'밀키스 제로',t:'공장제',sw:['수크랄로스','아세설팜칼륨'],img:'pd_milkis'},
 dru:{b:'오리온',n:'닥터유 에너지바 저당',t:'공장제',sw:['알룰로스'],img:'pd_dru',user:'2시간 전'},
 yogurt:{b:'라라스윗',n:'라라스윗 생요거트바',t:'공장제',sw:['알룰로스','에리스리톨'],img:'pd_yogurt',user:'5시간 전'},
 pepsi:{b:'펩시',n:'제로 펩시 요거트향',t:'공장제',sw:['아스파탐','아세설팜칼륨'],img:'pd_pepsi',user:'9시간 전'}};
const PCAT={polyol:['당알코올','섭취량에 따라 소화 불편 가능','erythritol'],rare:['희소당','설탕과 맛이 비슷하고 열량이 낮아요','allulose'],natural:['천연 감미료','적은 양으로 단맛을 내요','stevia'],synthetic:['합성 감미료','설탕보다 수백 배 달아요','aspartame']};
function openProd(k){const P=PRODS[k];if(!P)return;log('tap','제품 '+P.n);if(P.detail){go(P.detail);return;}S._pd=k;go('prod_x');}
function prodReport(k){S._pd=k;S._rpKind='prod';S.rep.p=[...(PRODS[k].sw||[])];S.rep.tp=!!PRODS[k].sw.length;S.rep.pp=new Set();S.rep.ph=S.rep.ph||{};S.rep.ph.p=[];S.rep.ep='';log('tap','제품 제보 '+PRODS[k].n);go('rp_p');}
const PBAND='#f2f4f6';
function prodHomeFix(c){const H=c.cnt;
 // 섹션 구분선: 다른 화면과 같은 12px 회색 띠
 cover(H,0,436,402,13,PBAND,4);
 // '새롭게 발견된 단맛' 부제에 '업데이트 순' 의미를 넣고, 각 줄은 '○시간 전'까지만
 cover(H,18,502,370,17,'#fff',4);text(H,20,503,362,'<div style="font-size:14px;line-height:16px;color:#697586">최근 제보된 순서로 보여드려요</div>').style.zIndex=5;
 [['dru',583],['yogurt',659],['pepsi',735]].forEach(([k,y])=>{cover(H,92,y,150,15,'#fff',4);text(H,94,y+1,150,`<div style="font-size:12px;line-height:14px;color:#697586">사용자 제보 · ${PRODS[k].user}</div>`).style.zIndex=5;});}
function prodSearchList(c){const H=c.cnt;const st=S.ps||(S.ps={tab:'all',mine:true,sw:[],sort:'가나다순'});
 const wrap=el('div','ov',Object.assign(box(0,118,402,760),{background:'#fff',zIndex:6,height:'auto',minHeight:'700px'}));H.appendChild(wrap);
 const ids=Object.keys(PRODS).filter(k=>['lipton_lemon','bosung','mega','tenper','coolpis'].includes(k));
 const draw=()=>{const cnt=t=>ids.filter(k=>t==='all'||PRODS[k].t===t).length;
  let L=ids.filter(k=>st.tab==='all'||PRODS[k].t===st.tab);
  const ok=L.filter(k=>!PRODS[k].need),need=L.filter(k=>PRODS[k].need);
  let R=ok.filter(k=>(!st.mine||!PRODS[k].sw.some(n=>S.avoid.has(n)))&&(!st.sw.length||PRODS[k].sw.some(n=>st.sw.includes(n))));
  if(st.sort==='가나다순')R.sort((a,b)=>PRODS[a].n.localeCompare(PRODS[b].n,'ko'));else R.sort((a,b)=>(PRODS[b].d||'').localeCompare(PRODS[a].d||''));
  const tabs=[['all','전체'],['공장제','공장제'],['프랜차이즈','프랜차이즈 메뉴']];
  const chev='<svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const thumb=(k,big)=>`<div style="flex:none;width:76px;height:76px;border-radius:16px;background:#fff;box-shadow:inset 0 0 0 1px #eef0f3;display:flex;align-items:center;justify-content:center;overflow:hidden"><img src="assets/${PRODS[k].img.replace('pd_','pdt_')}.webp" style="max-width:58px;max-height:60px;object-fit:contain;display:block"></div>`;
  wrap.innerHTML=`<div style="display:flex;gap:20px;padding:10px 20px 0;border-bottom:1px solid #e5e8eb">${tabs.map(([t,l])=>`<div data-tab="${t}" style="padding:0 0 11px;font-size:16px;font-weight:${st.tab===t?700:600};color:${st.tab===t?'#0d121c':'#8b95a1'};border-bottom:2.5px solid ${st.tab===t?'#0d121c':'transparent'};margin-bottom:-1px;cursor:pointer">${l} ${cnt(t)}</div>`).join('')}</div>
  <div style="display:flex;align-items:center;gap:8px;padding:16px 20px 6px;position:relative">
   <span data-f="mine" style="display:inline-flex;align-items:center;height:34px;padding:0 15px;border-radius:17px;font-size:14px;font-weight:600;cursor:pointer;${st.mine?'background:#1a1d24;color:#fff':'background:#fff;color:#4e5968;box-shadow:inset 0 0 0 1px #e5e8eb'}">내 기준</span>
   <span data-f="sw" style="display:inline-flex;align-items:center;gap:6px;height:34px;padding:0 13px 0 15px;border-radius:17px;font-size:14px;font-weight:600;cursor:pointer;${st.sw.length?'background:#1a1d24;color:#fff':'background:#fff;color:#333d4b;box-shadow:inset 0 0 0 1px #eef0f3'}">${st.sw.length?st.sw[0]+(st.sw.length>1?' 외 '+(st.sw.length-1):''):'대체당'}${chev}</span>
   <span data-f="sort" style="margin-left:auto;display:inline-flex;align-items:center;gap:3px;font-size:14px;color:#4e5968;cursor:pointer">${st.sort}${chev}</span></div>
  <div>${R.map(k=>{const P=PRODS[k];const tag=P.sw[0];return `<div data-p="${k}" style="display:flex;align-items:center;gap:14px;padding:12px 20px;cursor:pointer">${thumb(k)}<div style="flex:1;min-width:0"><div style="font-size:12px;color:#697586">${P.b}</div><div style="font-size:16px;font-weight:700;color:#0d121c;margin-top:2px;letter-spacing:-.3px">${P.n}</div><div style="margin-top:6px;display:flex">${sprT(tag)||recTag(tag)}</div></div><svg width="8" height="14" viewBox="0 0 8 14"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;}).join('')||'<div style="padding:40px 0;text-align:center;font-size:14px;color:#8b95a1">조건에 맞는 제품이 없어요</div>'}</div>
  ${need.length?`<div style="height:12px;background:${PBAND};margin-top:12px"></div><div style="padding:24px 20px 6px;font-size:18px;font-weight:700;color:#0d121c">제보가 필요한 제품이 있어요</div><div style="padding:0 20px 8px;font-size:13px;color:#697586">감미료 정보를 알려 주시면 포인트를 드려요</div>${need.map(k=>{const P=PRODS[k];return `<div style="display:flex;align-items:center;gap:14px;padding:12px 20px">${thumb(k)}<div style="flex:1;min-width:0"><div style="font-size:12px;color:#697586">${P.b}</div><div style="font-size:16px;font-weight:700;color:#0d121c;margin-top:2px;letter-spacing:-.3px">${P.n}</div></div><span data-r="${k}" style="flex:none;padding:8px 12px;border-radius:10px;background:#f2f4f6;font-size:13px;font-weight:700;color:#333d4b;cursor:pointer">제보하기</span></div>`;}).join('')}`:''}<div style="height:120px"></div>`;
  requestAnimationFrame(()=>{H.style.height=Math.max(874,118+wrap.offsetHeight)+'px';});};
 const menu=(kind,ev)=>{wrap.querySelectorAll('.pmenu').forEach(m=>m.remove());const m=el('div','pmenu',{position:'absolute',top:'54px',zIndex:30,background:'#fff',borderRadius:'14px',boxShadow:'0 8px 24px rgba(13,18,28,.16)',padding:'6px 0',minWidth:'150px'});
  if(kind==='sort'){m.style.right='20px';m.innerHTML=['가나다순','최근 등록순'].map(o=>`<div data-o="${o}" style="padding:11px 16px;font-size:14px;font-weight:${st.sort===o?700:500};color:${st.sort===o?'#0d121c':'#4e5968'};cursor:pointer">${o}</div>`).join('');}
  else{m.style.left='96px';const all=[...new Set(ids.flatMap(k=>PRODS[k].sw))];m.innerHTML=all.map(o=>`<div data-s="${o}" style="display:flex;align-items:center;gap:8px;padding:9px 14px;cursor:pointer"><span style="width:18px;height:18px;border-radius:5px;${st.sw.includes(o)?'background:#0d121c':'box-shadow:inset 0 0 0 1.5px #cfd6df'};display:flex;align-items:center;justify-content:center">${st.sw.includes(o)?CHK:''}</span>${sprT(o)||o}</div>`).join('')+'<div data-s="" style="padding:9px 14px;font-size:13px;color:#8b95a1;cursor:pointer;border-top:1px solid #f2f4f6;margin-top:4px">선택 해제</div>';}
  wrap.children[1].appendChild(m);setTimeout(()=>{const off=e=>{if(!m.contains(e.target)){m.remove();document.removeEventListener('click',off,true);}};document.addEventListener('click',off,true);},0);};
 wrap.addEventListener('click',e=>{const t=e.target;let x;e.stopPropagation();
  if(x=t.closest('[data-tab]')){st.tab=x.dataset.tab;log('tap','검색 탭 '+st.tab);draw();}
  else if(x=t.closest('[data-o]')){st.sort=x.dataset.o;log('tap','정렬 '+st.sort);draw();}
  else if(x=t.closest('[data-s]')){const v=x.dataset.s;if(!v)st.sw=[];else st.sw.includes(v)?st.sw.splice(st.sw.indexOf(v),1):st.sw.push(v);log('tap','대체당 필터 '+(st.sw.join(',')||'없음'));draw();menu('sw');}
  else if(x=t.closest('[data-f]')){const f=x.dataset.f;if(f==='mine'){st.mine=!st.mine;log('tap','내 기준 '+(st.mine?'켬':'끔'));draw();}else menu(f);}
  else if(x=t.closest('[data-r]')){prodReport(x.dataset.r);}
  else if(x=t.closest('[data-p]')){openProd(x.dataset.p);}});
 draw();}
SCREENS.prod_x={name:'제품 상세 (공통)',bg:'#fff',tabs:['c',[24,111,193,273],793,56],init(c){const P=PRODS[S._pd||'lipton'],H=c.cnt;H.style.background='#fff';
 const cat=k=>PCAT[catOfSw(k)]||PCAT.polyol;const bg=CHAR_BG[catOfSw(P.sw[0])]||'#f6f7f9';
 const sb=el('img','',{position:'absolute',left:0,top:0,width:'402px',zIndex:5,pointerEvents:'none'});sb.src='assets/statusbar.webp';H.appendChild(sb);
 const bk=el('div','ov',Object.assign(box(8,56,44,44),{display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',zIndex:6}),'<svg width="13" height="22" viewBox="0 0 13 22"><path d="M11 2L2.5 11l8.5 9" fill="none" stroke="#0d121c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>');bk.addEventListener('click',e=>{e.stopPropagation();back();});H.appendChild(bk);
 const w=el('div','ov',Object.assign(box(0,104,402,10),{height:'auto'}));H.appendChild(w);
 const rows=P.sw.map(n=>{const ct=cat(n),av=S.avoid.has(n);return `<div data-d="${n}" style="display:flex;align-items:center;gap:14px;padding:12px 0;cursor:pointer"><img src="assets/${({erythritol:'L_46260',allulose:'L_32689',stevia:'L_35938',aspartame:'L_36595'})[ct[2]]||'ch_'+ct[2]}.webp" style="width:44px;height:44px;object-fit:contain;${ct[2]==='allulose'?'transform:scale(1.18)':''}"><div style="flex:1"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:16px;font-weight:600;color:#0d121c">${n}</span>${av?'<span style="font-size:11.5px;font-weight:700;color:#ff427b;background:#fff0f4;border-radius:10px;padding:3px 8px">※ 회피 성분</span>':''}</div><div style="font-size:13px;color:#697586;margin-top:3px">${ct[0]} · ${ct[1]}</div></div><svg width="8" height="14" viewBox="0 0 8 14"><path d="M1.5 1.5L6.5 7l-5 5.5" fill="none" stroke="#b0b8c1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`;}).join('');
 w.innerHTML=`<div style="height:196px;background:linear-gradient(180deg,${bg} 0%,#fff 100%);display:flex;align-items:center;justify-content:center"><img src="assets/${P.img.replace('pd_','pdt_')}.webp" style="height:160px;max-width:280px;object-fit:contain"></div>
  <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 20px 18px;border-bottom:1px solid #eef0f3"><div><div style="font-size:13px;color:#697586">${P.b}</div><div style="font-size:20px;font-weight:700;color:#0d121c;margin-top:3px;letter-spacing:-.4px">${P.n}</div></div>
   <div style="display:flex;gap:6px">${['up','down'].map(d=>`<span data-like="${d}" style="width:32px;height:32px;border-radius:50%;background:#eef1f4;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="17" height="17" viewBox="0 0 24 24" style="${d==='down'?'transform:scaleY(-1)':''}"><path d="${THUP}" fill="${S['lk_'+S._pd]===d?'#0d121c':'#c5cdd8'}"/></svg></span>`).join('')}</div></div>
  <div style="padding:20px 20px 6px;font-size:18px;font-weight:700;color:#0d121c">${P.sw.length?'이 제품엔 이런 감미료가 들어 있어요':'아직 감미료 정보가 없어요'}</div>
  <div style="padding:0 20px">${rows||'<div style="font-size:14px;color:#697586;padding:6px 0 4px">처음으로 이 제품의 감미료를 알려 주세요</div>'}</div>
  <div style="margin:14px 20px 0;background:#f6f7f9;border-radius:16px;padding:16px;display:flex;align-items:center;gap:12px"><div style="flex:1"><div style="font-size:15px;font-weight:600;color:#333d4b">${P.sw.length?'등록된 정보와 다른 점이 있나요?':'감미료 정보를 알고 있나요?'}</div><div style="font-size:13px;color:#697586;margin-top:3px">새로운 감미료 정보를 알려주세요.</div></div><span data-rp style="flex:none;padding:9px 14px;border-radius:10px;background:#0d121c;color:#fff;font-size:14px;font-weight:700;cursor:pointer">제보하기</span></div>
  <div style="height:120px"></div>`;
 w.addEventListener('click',e=>{let x;e.stopPropagation();if(x=e.target.closest('[data-d]'))openDict(x.dataset.d);else if(e.target.closest('[data-rp]'))prodReport(S._pd);else if(x=e.target.closest('[data-like]')){const k='lk_'+S._pd;S[k]=S[k]===x.dataset.like?null:x.dataset.like;log('tap','제품 평가 '+(S[k]||'취소'));go('prod_x','fade',true);}});}};
SCREENS.rp_p={h:1030,bg:'#f8fafc',noHome:true,name:'제품 제보 · 감미료 입력',paint(c){const P=PRODS[S._pd||'tenper'];repForm(c,'p','pp',P.n,P.b,'2026-12-16','14:00');},init(c){S._rpKind='prod';this.paint(c);}};

/* 제품 상세 · 감미료 시트: 위계 정리 (이름 22B / 항목 라벨 14SB + 값 15R / 기록 카드 15R) */
function prodSheetFix(c){const H=c.cnt;cover(H,0,442,402,338,'#fff',4);const av=S.avoid.has('에리스리톨');
 const REF=(sz,col)=>ICON_REF.replace('width="12" height="12"',`width="${sz}" height="${sz}"`).replace('fill="#0d121c"',`fill="${col}"`);
 const w=el('div','ov',Object.assign(box(0,442,402,338),{zIndex:5}));H.appendChild(w);const Y=v=>(v-442).toFixed(1)+'px';
 w.innerHTML=`<img src="assets/L_46260.webp" alt="" style="position:absolute;left:12.6px;top:${Y(453.4)};width:74px;height:74px;display:block">
 <div style="position:absolute;left:95.6px;top:${Y(467)};display:flex;align-items:center;gap:6px"><span style="font-size:23.4px;line-height:27px;font-weight:700;color:#191f28;letter-spacing:-.5px">에리스리톨</span>${av?`<span style="display:inline-flex;align-items:center;gap:3px;height:23px;padding:0 7px;border-radius:12px;background:#f8fafc;font-size:9px;font-weight:600;color:#202939;letter-spacing:-.2px">${REF(8,'#202939')}회피 성분</span>`:''}</div>
 <div style="position:absolute;left:95.6px;top:${Y(494.9)};font-size:12px;line-height:14px;color:#737d89">Erythritol</div>
 ${[['단맛','설탕과 비슷한 단맛을 내요',536],['혈당','설탕보다 열량이 매우 낮아요',561],['소화','많이 먹으면 배가 더부룩할 수 있어요',586]].map(([a,b,y])=>`<div style="position:absolute;left:20px;top:${Y(y)};display:flex;align-items:center;height:16px"><span style="width:38.4px;flex:none;font-size:14px;line-height:16px;font-weight:700;color:#191f28">${a}</span><span style="font-size:12px;line-height:16px;color:#4e5968;letter-spacing:-.2px">${b}</span></div>`).join('')}
 <div style="position:absolute;left:20px;top:${Y(621)};width:360px;height:114px;border-radius:16px;background:#f8fafc">
  <div style="position:absolute;left:14px;top:10px;display:flex;align-items:center;gap:4px;font-size:12px;line-height:18px;color:#697586">${REF(11,'#697586')}나의 저당 기록</div>
  <div style="position:absolute;right:17px;top:8px;font-size:10px;line-height:20px;color:#697586">26. 10. 28</div>
  <div style="position:absolute;left:14px;top:38px;width:328px;font-size:14px;line-height:20px;color:#191f28;letter-spacing:-.2px">에리스리톨이 포함된 음식을 먹은 후<br><b style="font-weight:700">‘더부룩함’</b>이라고 남긴 기록이 있어요.</div>
  <div style="position:absolute;left:14px;top:81px;font-size:10px;line-height:20px;color:#697586">저당 스콘 | 스위트잇 카페</div></div>
 <div style="position:absolute;left:20px;top:${Y(751)};font-size:11px;line-height:17px;color:#6b7684;letter-spacing:-.2px">해당 정보는 식품의약품안전처의 공식 자료를 바탕으로 제공돼요</div>`;}
/* 제품 상세: 제보 안내 상자 글자 키우기 + 구분 띠 12px */
function prodDetailFix(c){const H=c.cnt;
 cover(H,0,643,402,12,PBAND,4);cover(H,0,823,402,207,'#fff',4);cover(H,0,845,402,12,'#f8fafc',4);
 const st=el('div','ov',Object.assign(box(0,857,402,73),{zIndex:5,cursor:'pointer'}),'<img src="assets/sq_comm.webp" alt="" style="position:absolute;left:20px;top:15px;width:44px;height:44px;border-radius:13px;display:block"><div style="position:absolute;left:78px;top:14px;width:270px"><div style="font-size:16px;line-height:23px;font-weight:600;color:#0d121c;letter-spacing:-.3px">먹어본 이야기가 26개 모였어요</div><div style="font-size:13px;line-height:19px;color:#697586;margin-top:3px">편안함 12건 · 더부룩함 5건</div></div><svg width="20" height="20" viewBox="0 0 20 20" style="position:absolute;left:362px;top:27px"><path d="M8 4.5l5.5 5.5L8 15.5" fill="none" stroke="#4b5565" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');
 st.addEventListener('click',e=>{e.stopPropagation();log('tap','먹어본 이야기');toast('먹어본 사람들의 이야기를 모아 볼 수 있어요');});H.appendChild(st);}

/* 감미료 사전: 분류 탭을 누르면 그 분류만 모아서 보여 줌 */
function dictTabs(c){const H=c.cnt,FOUND=['에리스리톨','알룰로스','스테비아','아스파탐'];const T=[['all','전체',46],['polyol','당알코올',104],['rare','단당류',170],['natural','천연 감미료',248],['synthetic','합성 감미료',335]];
 const H0=parseFloat(H.style.height)||1463;let cur=S._dictTab||'all';
 cover(H,0,236,402,34,'#fff',8);const bar=el('div','ov',Object.assign(box(0,236,402,40),{zIndex:9}));H.appendChild(bar);
 const grid=el('div','ov',Object.assign(box(0,290,402,10),{zIndex:9,background:'#fff',display:'none'}));H.appendChild(grid);
 const draw=()=>{bar.innerHTML=T.map(([k,l,x])=>`<div data-t="${k}" style="position:absolute;left:${x}px;top:0;transform:translateX(-50%);padding:6px 16px 0;height:34px;box-sizing:border-box;white-space:nowrap;font-size:16px;line-height:22px;font-weight:${k===cur?700:500};color:${k===cur?'#0d121c':'#9aa4b2'};cursor:pointer">${l}${k===cur?'<i style="position:absolute;left:0;right:0;bottom:-3px;height:3px;background:#0d121c"></i>':''}</div>`).join('');
  H.style.overflow='hidden';if(cur==='all'){grid.style.display='none';H.style.height=H0+'px';return;}
  const list=DGRID.flat().filter(n=>catOfSw(n)===cur);grid.style.display='block';const rows=Math.ceil(list.length/3);const gh=rows*168+40;grid.style.height=Math.max(gh,H0-290)+'px';
  grid.innerHTML=list.map((n,i)=>{let r=DGRID.findIndex(row=>row.includes(n)),k=DGRID[r].indexOf(n);const sx=[20,147,274][k],sy=DROWY[r];const x=[20,147,274][i%3],y=Math.floor(i/3)*168+18;
   return `<div data-n="${n}" style="position:absolute;left:${x}px;top:${y}px;width:108px;height:148px;cursor:pointer;background:url(assets/s38.webp) ${-sx}px ${-sy}px/402px auto no-repeat;border-radius:16px;animation:pfIn .22s ease"></div>`;}).join('');
  H.style.height=Math.max(874,290+gh)+'px';};
 bar.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(!t)return;e.stopPropagation();cur=S._dictTab=t.dataset.t;log('tap','사전 분류 '+t.textContent);draw();});
 grid.addEventListener('click',e=>{const t=e.target.closest('[data-n]');if(!t)return;e.stopPropagation();const n=t.dataset.n;if(n==='에리스리톨'){go('dict_ery');return;}openDict(n,!FOUND.includes(n));});
 draw();}
function photoFilter(c){
 const SRC=[[16,666,120],[141,666,120],[266,666,120],[16,791,120]],SLOT=[[16,666],[141,666],[266,666],[16,791]];
 const G=[['전체 4',[0,1,2,3],69],['매장 2',[0,1],68],['메뉴 2',[2,3],68]];
 cover(c.cnt,0,609,402,312);
 const grid=el('div','ov',Object.assign(box(0,663,402,256),{zIndex:7}));c.cnt.appendChild(grid);
 const row=el('div','ov',Object.assign(box(16,615,260,36),{display:'flex',gap:'6px',zIndex:7}));c.cnt.appendChild(row);
 const chips=G.map(([t,idx,w],i)=>{const ch=el('div','',{width:px(w),height:'36px',boxSizing:'border-box',borderRadius:'50px',border:'1px solid',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'14px',letterSpacing:'-.2px',cursor:'pointer',transition:'background .15s,color .15s,border-color .15s'},t);
  ch.onclick=()=>{log('tap','사진 필터 '+t);sel(i);};row.appendChild(ch);return ch;});
 function sel(i){chips.forEach((ch,j)=>{const on=i===j;Object.assign(ch.style,{background:on?'#0d121c':'#fff',borderColor:on?'#0d121c':'#cdd5df',color:on?'#fff':'#cdd5df',fontWeight:on?'600':'500'});});
  grid.innerHTML='';G[i][1].forEach((k,n)=>{const [sx,sy,ss]=SRC[k];const [x,y]=SLOT[n],s=120,q=1;
   grid.appendChild(el('div','',Object.assign(box(x,y-663,s,s),{position:'absolute',background:`url(assets/s5g.webp) ${-sx*q}px ${-sy*q}px/${402*q}px auto`,animation:'pfIn .22s ease'})));});}
 sel(0);
}

/* 퀴즈 정답·오답 '지식 한 입': 어절 단위 줄바꿈으로 다시 그림 */
const QTIP={1:['#8b6bff','아스파탐은 설탕보다 <b>약 200</b>배 달아서 아주 적은 양만 넣어도 충분해요.',556],2:['#00dccd','스테비아는 남미에서 자라는 식물 스테비아의 <b>잎</b>에서 단맛 성분을 뽑아 만든 감미료예요.',556],3:['#e8306a','에리스리톨과 자일리톨은 모두 당알코올이에요. 당알코올은 이름이 <b>「-톨」</b>로 끝나는 경우가 많고, 많이 먹으면 배가 불편할 수 있어요.',580]};
function qTip(c,n){const [col,t,b]=QTIP[n];cover(c.cnt,34,468,342,b-468,'#f8fafc',5);
 text(c.cnt,40,472,322,`<div style="font-size:14px;line-height:18px;font-weight:700;color:${col}">지식 한 입</div><div style="margin-top:6px;font-size:15px;line-height:24px;color:#333d4b;word-break:keep-all">${t.replace(/<b>/g,`<b style="color:${col};font-weight:700">`)}</div>`).style.zIndex=6;}
['q1ok','q1no','q2ok','q2no','q3ok','q3no'].forEach(id=>{const D=SCREENS[id];if(!D)return;const o=D.init;D.init=function(c){if(o)o.call(this,c);qTip(c,+id[1]);};});

/* 상단 헤더 통일: 글쓰기 화면 기준 (‹ 21,66 · 제목 18px 굵게 가운데) */
function stdHead(c,t,bg,layer){const L=layer==='s'?c.s:(layer==='ft'?(c.ft||c.cnt):c.cnt);const z=30;
 const h=el('div','ov',Object.assign(box(0,52,402,48),{background:bg,zIndex:z,pointerEvents:'none'}),`<svg width="12" height="20" viewBox="0 0 12 20" style="position:absolute;left:20.8px;top:13.2px"><path d="M10 1.6L2 10l8 8.4" fill="none" stroke="#0d121c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t?`<div style="position:absolute;left:60px;right:60px;top:11px;text-align:center;font-size:18px;line-height:24px;font-weight:700;color:#191f28;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</div>`:''}`);L.appendChild(h);}
const STDHEAD={mission:['미션','#fff','ft'],badges:['내 뱃지','#fff'],points:['포인트','#fff','ft'],dict:['감미료 사전','#fff','ft'],dict_ery:['감미료 사전','#fff','ft'],dict_x:['감미료 사전','#fff','ft'],
 my_edit:['내 정보 수정','#f8fafc'],record_new:['기록하기','#f8fafc','s'],record_view:['','#f8fafc'],record_view2:['','#f8fafc'],
 rp_menu:['제로베이커리 연남점','#fff'],rp_menu_pkg:['제로베이커리 연남점','#fff'],rp_menu_mfg:['제로베이커리 연남점','#fff'],
 rp_a:['제로베이커리 연남점','#f8fafc','s'],rp_b:['제로베이커리 연남점','#f8fafc','s'],rp_confirm:['제로베이커리 연남점','#f8fafc','s'],
 ing_edit:['','#fff','s'],prod_x:['','#fff'],q1:['오늘의 퀴즈','#fff'],q2:['오늘의 퀴즈','#fff'],q3:['오늘의 퀴즈','#fff'],q1ok:['오늘의 퀴즈','#fff'],q1no:['오늘의 퀴즈','#fff'],q2ok:['오늘의 퀴즈','#fff'],q2no:['오늘의 퀴즈','#fff'],q3ok:['오늘의 퀴즈','#fff'],q3no:['오늘의 퀴즈','#fff']};
Object.entries(STDHEAD).forEach(([id,[t,bg,ly]])=>{const D=SCREENS[id];if(!D)return;const o=D.init;D.init=function(c){if(o)o.call(this,c);stdHead(c,t,bg,ly);};});
