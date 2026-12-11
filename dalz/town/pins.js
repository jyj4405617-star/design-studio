// Category map pins for the town prototype (2D first, also shown in 3D when zoomed out).
// Four candidate styles share the same line glyphs so they can be compared fairly.
//   glass  — frosted glass bubble (matches the glassmorphism nav bar)
//   pebble — soft clay button in the sweetener colour
//   drop   — teardrop map pin (like the reference image's pin)
//   tag    — glass label with icon + store name (most readable in 2D)
// Colour = sweetener (or neutral when no info). Glyph = business category. Gold badge = 100%.

//   figma  — the Figma design pin (dal-z-prototype › 지도): half-white teardrop, colour disc, white glyph; circle in 2D
import {PIN_GLYPHS} from './pin-glyphs.js';
export const PIN_STYLES=['figma','glass','pebble','drop','tag'];
export const PIN_STYLE_NAMES={figma:'피그마 핀',glass:'A · 글래스 버블',pebble:'B · 파스텔 페블',drop:'C · 물방울 핀',tag:'D · 글래스 라벨'};
const FIGMA_TEAR=new Path2D('M20.5 0C31.8218 0 41 9.17816 41 20.5C41 30.1054 34.3933 38.1658 25.4766 40.3896L20.5 51L15.5225 40.3896C6.60617 38.1655 0 30.105 0 20.5C0 9.17816 9.17816 0 20.5 0Z');
const FIGMA_NO_INFO='#A3ACB9'; // stores without sweetener info (not in the design: neutral grey)
const PRETENDARD='"Pretendard Variable","Pretendard","Apple SD Gothic Neo","Noto Sans KR",-apple-system,sans-serif';
// Figma pin at 4× (frame 49×59, shell 41×51 at 4,5). flat = 2D circle variant (frame 49×49).
function figmaPin({category,color,info,label,showName,flat}){
 const S=4,cv=document.createElement('canvas'),g=cv.getContext('2d');
 const name=showName&&label?(label.length>11?label.slice(0,10)+'…':label):'';
 const font=`700 ${11*S}px ${PRETENDARD}`;g.font=font;const tw=name?Math.ceil(g.measureText(name).width)+8*S:0;
 const fh=flat?49:59,W=Math.max(49*S,tw),H=fh*S+(name?22*S:0);cv.width=W;cv.height=H;
 const ox=(W-49*S)/2;g.save();g.translate(ox+4*S,(flat?4:5)*S);g.scale(S,S);
 g.shadowColor='rgba(13,18,28,.16)';g.shadowBlur=6*S;g.shadowOffsetY=1.5*S;
 g.fillStyle='#FFFFFF';if(flat){g.beginPath();g.arc(20.5,20.5,20.5,0,7);g.fill();}else g.fill(FIGMA_TEAR);
 g.shadowColor='transparent';
 g.fillStyle=info?color:FIGMA_NO_INFO;g.beginPath();g.arc(20.5,20.5,15.5,0,7);g.fill();
 const gl=PIN_GLYPHS[category]||PIN_GLYPHS.mixed;g.translate(gl.x,gl.y);g.fillStyle='#FFFFFF';for(const d of gl.d)g.fill(new Path2D(d),gl.evenodd?'evenodd':'nonzero');
 g.restore();
 if(name){g.font=font;g.textAlign='center';g.textBaseline='top';const y=fh*S+4*S;
  g.lineJoin='round';g.lineWidth=3.5*S;g.strokeStyle='rgba(255,255,255,.85)';g.strokeText(name,W/2,y);g.fillStyle='#0D121C';g.fillText(name,W/2,y);}
 const tip=flat?24.5*S:56*S; // map point: tip of the teardrop / centre of the circle
 return{canvas:cv,anchorY:(H-tip)/H,aspect:W/H};
}
export const CATEGORY_NAMES={cafe:'카페',restaurant:'식당',bakery:'베이커리',convenience:'편의점',mixed:'복합 건물'};

// 24×24 line glyphs (rounded strokes), also reused as SVG in the UI legend.
export const GLYPHS={
 cafe:'M5 9h11v4a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10.5h1.2a2.4 2.4 0 0 1 0 4.8H15.6M8.5 3.5c-.8 1 .8 1.6 0 2.8M12 3.5c-.8 1 .8 1.6 0 2.8M4 21h13',
 restaurant:'M6.5 3v5.5a2.3 2.3 0 0 0 4.6 0V3M8.8 3v18M16.8 3c-1.8 0-3 2.1-3 4.6s1.2 4.4 3 4.4 3-1.9 3-4.4-1.2-4.6-3-4.6zM16.8 12v9',
 bakery:'M3.5 13.5c0-4.2 3.8-7 8.5-7s8.5 2.8 8.5 7v3.2a2.3 2.3 0 0 1-2.3 2.3H5.8a2.3 2.3 0 0 1-2.3-2.3zM8.6 9.4l-1.3 3.1M12.4 8.7l-1.2 3.4M16.1 9.5l-1.1 2.9',
 convenience:'M5 8.5h14l-1.1 11a1.6 1.6 0 0 1-1.6 1.5H7.7a1.6 1.6 0 0 1-1.6-1.5zM9 8.5V7a3 3 0 0 1 6 0v1.5M9.5 13h5',
 mixed:'M4.5 21V4.5h9V21M13.5 9.5h6V21M7.5 8h3M7.5 12h3M7.5 16h3M16 13h1M16 16.5h1M3 21h18',
};

const INK='#5E587A',SHADOW='rgba(58,44,100,.24)';
const cache=new Map();
const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16),c=[n>>16,n>>8&255,n&255].map(v=>Math.round(f>0?v+(255-v)*f:v*(1+f)));return `rgb(${c})`;};

function glyph(g,cat,cx,cy,size,color,width=2.1){
 const s=size/24;g.save();g.translate(cx-12*s,cy-12*s);g.scale(s,s);
 g.strokeStyle=color;g.lineWidth=width;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(GLYPHS[cat]||GLYPHS.mixed));g.restore();
}
// 100% marker: soft glow in the store's own colour + a white four-point sparkle (no gold).
function badge(g,x,y,r=13,color='#B8ACEF'){
 g.save();
 const glow=g.createRadialGradient(x,y,0,x,y,r*1.5);glow.addColorStop(0,color);glow.addColorStop(1,'rgba(255,255,255,0)');
 g.globalAlpha=.75;g.fillStyle=glow;g.beginPath();g.arc(x,y,r*1.5,0,7);g.fill();g.globalAlpha=1;
 const k=r*.95,w=r*.2;g.beginPath();g.moveTo(x,y-k);g.quadraticCurveTo(x+w,y-w,x+k,y);g.quadraticCurveTo(x+w,y+w,x,y+k);g.quadraticCurveTo(x-w,y+w,x-k,y);g.quadraticCurveTo(x-w,y-w,x,y-k);g.closePath();
 g.shadowColor='rgba(70,50,120,.3)';g.shadowBlur=4;g.fillStyle='#FFFFFF';g.fill();g.shadowColor='transparent';
 g.lineWidth=1.4;g.strokeStyle=shade(color,-.15);g.stroke();g.restore();
}
function round(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}

/** Returns {canvas, anchorY (0–1 from bottom where the map point sits), aspect}. */
export function drawPin(style,{category='mixed',color='#FFFFFF',info=false,complete=false,label='',showName=false,flat=false}={}){
 const key=[style,category,color,info,complete,(style==='tag'||showName)?label:'',showName,style==='figma'&&flat].join('|');
 if(cache.has(key))return cache.get(key);
 if(style==='figma'){const out=figmaPin({category,color,info,label,showName,flat});cache.set(key,out);return out;}
 const cv=document.createElement('canvas'),g=cv.getContext('2d');let anchorY=0;
 const accent=info?color:'#FFFFFF';
 if(style==='glass'){
  const FONT='700 24px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
  const name=showName&&label?(label.length>9?label.slice(0,8)+'…':label):'';
  g.font=FONT;const tw=name?Math.ceil(g.measureText(name).width):0;
  cv.width=Math.max(140,tw+28);cv.height=name?188:150;g.font=FONT;
  const cx=cv.width/2,cy=60,r=40,tipY=cy+56;
  if(complete){g.fillStyle=color;g.globalAlpha=.35;g.beginPath();g.arc(cx,cy,r+9,0,7);g.fill();g.globalAlpha=1;}
  g.shadowColor=SHADOW;g.shadowBlur=14;g.shadowOffsetY=5;
  g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(cx,cy,r,0,7);g.moveTo(cx-12,cy+36);g.lineTo(cx,tipY);g.lineTo(cx+12,cy+36);g.fill();g.shadowColor='transparent';
  const hi=g.createLinearGradient(0,cy-r,0,cy+r);hi.addColorStop(0,'rgba(255,255,255,.95)');hi.addColorStop(.55,'rgba(255,255,255,.35)');hi.addColorStop(1,'rgba(255,255,255,.6)');
  g.fillStyle=hi;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
  g.lineWidth=2.5;g.strokeStyle='rgba(255,255,255,.95)';g.stroke();g.lineWidth=1;g.strokeStyle='rgba(110,100,150,.18)';g.beginPath();g.arc(cx,cy,r+1.5,0,7);g.stroke();
  if(info){const ig=g.createLinearGradient(0,cy-30,0,cy+30);ig.addColorStop(0,shade(color,.18));ig.addColorStop(1,color);g.fillStyle=ig;g.beginPath();g.arc(cx,cy,30,0,7);g.fill();}
  glyph(g,category,cx,cy,36,info?'#FFFFFF':INK,2.2);
  if(complete)badge(g,cx+31,cy-33,15,color);
  if(name){g.textAlign='center';g.textBaseline='top';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='rgba(255,255,255,.95)';g.strokeText(name,cx,tipY+10);g.fillStyle='#3D3754';g.fillText(name,cx,tipY+10);}
  anchorY=(cv.height-tipY)/cv.height;
 }else if(style==='pebble'){
  cv.width=128;cv.height=128;const cx=64,cy=60,r=38;
  g.shadowColor=SHADOW;g.shadowBlur=14;g.shadowOffsetY=6;g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r+5,0,7);g.fill();g.shadowColor='transparent';
  const base=info?color:'#EEEBF3',rg=g.createRadialGradient(cx-14,cy-16,4,cx,cy,r);rg.addColorStop(0,shade(base,.45));rg.addColorStop(1,info?shade(base,-.06):'#E2DEEA');
  g.fillStyle=rg;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.45)';g.beginPath();g.ellipse(cx-10,cy-20,16,7,-.4,0,7);g.fill();
  glyph(g,category,cx,cy+1,40,info?'#FFFFFF':'#8C86A4',2.3);
  if(complete)badge(g,cx+31,cy-31,13,color);anchorY=.18;
 }else if(style==='drop'){
  cv.width=128;cv.height=160;const cx=64,cy=56,r=40;
  g.fillStyle='rgba(80,64,130,.25)';g.beginPath();g.ellipse(cx,152,12,4,0,0,7);g.fill();
  g.shadowColor=SHADOW;g.shadowBlur=12;g.shadowOffsetY=5;
  const dg=g.createLinearGradient(0,cy-r,0,146);dg.addColorStop(0,info?shade(color,.3):'#FFFFFF');dg.addColorStop(1,info?shade(color,-.08):'#E9E6F0');g.fillStyle=dg;
  g.beginPath();g.arc(cx,cy,r,Math.PI*.8,Math.PI*.2);g.quadraticCurveTo(cx+18,cy+62,cx,146);g.quadraticCurveTo(cx-18,cy+62,cx+Math.cos(Math.PI*.8)*r,cy+Math.sin(Math.PI*.8)*r);g.closePath();g.fill();g.shadowColor='transparent';
  g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.85)';g.stroke();
  g.fillStyle=info?'rgba(255,255,255,.22)':'#F6F4F9';g.beginPath();g.arc(cx,cy,27,0,7);g.fill();
  glyph(g,category,cx,cy,36,info?'#FFFFFF':INK,2.3);
  if(complete)badge(g,cx+30,cy-30,13,color);anchorY=10/160;
 }else{ // tag
  g.font='700 26px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
  const text=label.length>9?label.slice(0,8)+'…':label,tw=Math.ceil(g.measureText(text).width),w=Math.max(120,78+tw+22),h=64;
  cv.width=w+20;cv.height=h+44;const x=10,y=8;
  g.font='700 26px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';
  g.shadowColor=SHADOW;g.shadowBlur=14;g.shadowOffsetY=5;g.fillStyle='rgba(255,255,255,.8)';round(g,x,y,w,h,32);g.fill();
  g.beginPath();g.moveTo(x+w/2-10,y+h-1);g.lineTo(x+w/2,y+h+16);g.lineTo(x+w/2+10,y+h-1);g.fill();g.shadowColor='transparent';
  const hi=g.createLinearGradient(0,y,0,y+h);hi.addColorStop(0,'rgba(255,255,255,.9)');hi.addColorStop(1,'rgba(255,255,255,.4)');g.fillStyle=hi;round(g,x,y,w,h,32);g.fill();
  g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.95)';g.stroke();
  const ccx=x+32,ccy=y+h/2;g.fillStyle=info?color:'#EEEBF3';g.beginPath();g.arc(ccx,ccy,24,0,7);g.fill();
  glyph(g,category,ccx,ccy,28,info?'#FFFFFF':INK,2.3);
  g.fillStyle='#2B2640';g.textBaseline='middle';g.fillText(text,x+66,ccy+1);
  g.fillStyle='rgba(80,64,130,.28)';g.beginPath();g.ellipse(x+w/2,cv.height-8,8,3,0,0,7);g.fill();
  if(complete)badge(g,x+w-6,y+6,12,color);anchorY=8/cv.height;
 }
 const out={canvas:cv,anchorY,aspect:cv.width/cv.height};cache.set(key,out);return out;
}
