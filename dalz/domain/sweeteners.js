// Sweetener catalogue (design, Dec 2026): four types, one colour per type, one shape per sweetener.
// Everything that shows a sweetener — map colours, 대체당 dropdown, badges, 도감, onboarding, village characters —
// reads its name, colour and shape from here.
export const TYPE_COLORS=Object.freeze({polyol:'#FF427B',rare:'#FFCF3E',natural:'#00DCCD',synthetic:'#AF52DE'});
export const SWEETENER_TYPES=Object.freeze([
 {id:'polyol',name:'당알코올',color:TYPE_COLORS.polyol,items:[
  ['lactitol','락티톨'],['mannitol','만니톨'],['maltitol','말티톨'],['sorbitol','소르비톨'],
  ['erythritol','에리스리톨'],['isomalt','이소말트'],['xylitol','자일리톨'],['polyglycitol','폴리글리시톨시럽']]},
 {id:'rare',name:'희소당',color:TYPE_COLORS.rare,items:[['allulose','알룰로스'],['d_ribose','D-리보오스'],['d_xylose','D-자일로오스']]},
 {id:'natural',name:'천연 감미료',color:TYPE_COLORS.natural,items:[['stevia','스테비아'],['licorice','감초추출물'],['thaumatin','토마틴'],['glycyrrhizin','글리실리진산이나트륨']]},
 {id:'synthetic',name:'합성 감미료',color:TYPE_COLORS.synthetic,items:[['neotame','네오탐'],['saccharin','사카린나트륨'],['sucralose','수크랄로스'],['acesulfame_potassium','아세설팜칼륨'],['aspartame','아스파탐']]},
]);
export const CATALOG=Object.freeze(Object.fromEntries(SWEETENER_TYPES.flatMap(t=>t.items.map(([id,name])=>[id,Object.freeze({id,name,type:t.id,typeName:t.name,color:t.color})]))));

// ── shapes: one SVG path per sweetener in a 24×24 box (filled, nonzero — every part runs clockwise so parts merge)
const f=n=>+n.toFixed(2);
const circle=(cx,cy,r)=>`M${f(cx+r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 1 ${f(cx-r)} ${f(cy)}A${f(r)} ${f(r)} 0 1 1 ${f(cx+r)} ${f(cy)}Z`;
function rounded(pts,r){ // closed polygon (clockwise on screen) with round corners
 let d='';const n=pts.length;
 for(let i=0;i<n;i++){const p=pts[i],a=pts[(i+n-1)%n],b=pts[(i+1)%n];
  const la=Math.hypot(a[0]-p[0],a[1]-p[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]),k=Math.min(r,la/2,lb/2);
  const s=[p[0]+(a[0]-p[0])/la*k,p[1]+(a[1]-p[1])/la*k],e=[p[0]+(b[0]-p[0])/lb*k,p[1]+(b[1]-p[1])/lb*k];
  d+=(i?'L':'M')+f(s[0])+' '+f(s[1])+'Q'+f(p[0])+' '+f(p[1])+' '+f(e[0])+' '+f(e[1]);}
 return d+'Z';
}
const ring=(n,R,rot=-90,cx=12,cy=12)=>[...Array(n)].map((_,i)=>{const a=(rot+i*360/n)*Math.PI/180;return [cx+Math.cos(a)*R,cy+Math.sin(a)*R];});
const star=(n,R,r,rot=-90)=>ring(n*2,1,rot).map(([x,y],i)=>{const k=i%2?r:R;return [12+(x-12)*k,12+(y-12)*k];});
const bar=(deg,L,W)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return rounded([[-L,-W],[L,-W],[L,W],[-L,W]].map(([x,y])=>[12+x*c-y*s,12+x*s+y*c]),W);};
const rot=(pts,deg)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return pts.map(([x,y])=>[12+(x-12)*c-(y-12)*s,12+(x-12)*s+(y-12)*c]);};
const circles=(n,R,r,core,rotDeg=-90)=>ring(n,R,rotDeg).map(([x,y])=>circle(x,y,r)).join('')+(core?circle(12,12,core):'');
export const SHAPES=Object.freeze({
 lactitol:rounded(star(6,11.5,6.6),1.3),                      // 6-point star
 mannitol:rounded(ring(4,11.5),2.6),                          // diamond
 maltitol:rounded([[3,3],[21,3],[21,21],[3,21]],3.4),         // square
 sorbitol:rounded(ring(3,12,-90,12,13.6),2.8),                // triangle
 erythritol:rounded(ring(6,11.2),2.6),                        // hexagon
 isomalt:circles(8,7.4,3.7,8),                                // scalloped badge
 xylitol:rounded(ring(5,11.4,-90,12,12.6),2.6),               // pentagon
 polyglycitol:rounded(star(6,11.5,6.6,-60),1.3),              // 6-point star (turned)
 allulose:circles(4,5.6,4.8,5.6),                             // rounded cross
 d_ribose:circles(5,6.2,4.5,5.8),                             // five petals
 d_xylose:circles(12,8.7,2.5,9),                              // sun
 stevia:circles(4,4.4,5.1,4,-45),                             // four-leaf
 licorice:'M3.5 20.5C3.5 10 9 3.5 20.5 3.5C20.5 14 14.5 20.5 3.5 20.5Z',  // leaf
 thaumatin:circle(7.8,9.6,5.6)+circle(16.2,9.6,5.6)+circle(12,14.2,7.2),  // soft cloud
 glycyrrhizin:circle(12,6.8,5.2)+circle(6.9,14.6,5.2)+circle(17.1,14.6,5.2)+circle(12,12.4,3.6), // trefoil
 neotame:[0,90,180,270].map(d=>rounded(rot([[12,12],[16.5,2.2],[21.8,7.5]],d+0),1.8)).join('')+circle(12,12,2.6),   // bow-tie X
 saccharin:[0,90,180,270].map(d=>rounded(rot([[12,12.6],[11.2,1.5],[20.8,5.2]],d),1.8)).join(''),                   // pinwheel
 sucralose:[0,60,120].map(d=>bar(d+90,10.8,1.35)).join(''),   // thin asterisk
 acesulfame_potassium:rounded(star(14,11.6,8.4),.5),          // sunburst
 aspartame:[0,45,90,135].map(d=>bar(d,11,2.4)).join('')+circle(12,12,3), // asterisk
});
// thin shapes get a soft core under the face when drawn as a character
export const CHARACTER_CORE=Object.freeze({sucralose:6.2,neotame:4.6,saccharin:4.2});
export const shapeSVG=(id,attrs='')=>`<svg viewBox="0 0 24 24" aria-hidden="true"${attrs}><path fill="currentColor" d="${SHAPES[id]||circle(12,12,10)}"/></svg>`;
export const sweetenerColor=id=>CATALOG[id]?.color||'#B9B4CC';
