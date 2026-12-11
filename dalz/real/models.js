import * as THREE from 'three';
import {mergeGeometries,toCreasedNormals} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
// Real-store shop models (pages 07/08 only). Style reference: pastel miniature
// town — soft rounded volumes on white plinths, white cornices and frames,
// pale glass, lighter roofs and a big category emblem on the roof (see createShopModel).
// Legacy pages 01–06 keep using ../models.js unchanged.
//
// Units: meters, Y-up, ground at zero, storefront facing +Z. The whole
// envelope is later scaled into the fitted footprint rectangle.

const WHITE=new THREE.Color('#FFFFFF');
// Exactly five named materials so a batched building costs ≤5 draw calls.
export function shopPalette(color='#FFFFFF'){
 const tint=new THREE.Color(color),hsl={};tint.getHSL(hsl);
 // stores without information are pure white: every part (glass, trims, coffee, dough …) — only light and shade show the form
 if(tint.getHex()===0xffffff)return Object.fromEntries([...Object.keys(BASE_ROLES),...Object.keys(FIXED_COLORS),...Object.keys(MODEL_COLORS),'accent','accentSoft'].map(k=>[k,WHITE.clone()]));
 return{...Object.fromEntries(Object.entries(FIXED_COLORS).map(([k,v])=>[k,new THREE.Color(v)])),
  ...Object.fromEntries(Object.entries(MODEL_COLORS).map(([k,v])=>[k,new THREE.Color(v)])),
  body:tint.clone(),
  pale:new THREE.Color('#FBFCFE'),                                   // trims, plinth, frames
  roof:tint.clone().lerp(WHITE,.35),                                  // roofs read lighter, like the reference
  glass:tint.clone().lerp(new THREE.Color('#DCE7F3'),.62).multiplyScalar(.93),
  dark:new THREE.Color().setHSL(hsl.h,hsl.s*.9,Math.max(0,hsl.l-.1)), // awnings, doors, emblem accents
  // Blender models (style of the Blender render): white walls, the store colour on roof rim, base, door, awning stripes
  accent:tint.clone(),
  accentSoft:tint.clone().lerp(WHITE,.5),                             // flat roof tops
  wall:tint.clone().lerp(WHITE,.6),                                   // walls: the store colour, paler than the roof
 };
}
const BASE_ROLES={body:1,pale:1,roof:1,glass:1,dark:1};
// Fixed colours of the Blender models (same for every store with information), picked from the Blender render.
const MODEL_COLORS={
 wall:'#FBFAFD',      // walls
 stripe:'#FFFFFF',    // the white awning stripes
 window:'#B7C7F2',    // periwinkle windows
 yellow:'#F7D57E',    // door handles, windows of the multi-shop building, convenience-store doors
 sign:'#6F96E0',      // small blue sign above the bakery window
 cup:'#FFFFFF',       // coffee cup, plate
 cutlery:'#ECE6F7',   // fork & spoon (pale lavender)
 food:'#F9D46B',      // restaurant dish
 garnish:'#F4A46C',   // little round toppings
};

// Soft daylight for the pastel shops: a sky/ground hemisphere fill (tops a bit
// brighter, faint warm bounce underneath) plus a gentle warm key light from the
// upper left. Tuned so roofs stay just under full brightness instead of clipping
// pastels to white, and shaded walls stay light grey-pastel.
export function addShopLights(scene){
 scene.add(new THREE.HemisphereLight(0xffffff,0xf1eeec,2.3));
 const sun=new THREE.DirectionalLight(0xfffaf3,1.25);sun.position.set(-30,70,40);scene.add(sun);
}

// Shops are now "sign buildings": a low, simple storefront whose roof carries an oversized 3D emblem
// (café = coffee cup, restaurant = hamburger, bakery = doughnut, convenience = shopping bag).
// The emblem lives in its own group (userData.emblem) so the map can scale it uniformly — it never gets
// stretched by the footprint fit — and it is chunky enough to read both in 3D and from straight above (2D).
function createShopModel(category,color){
 const group=new THREE.Group(),palette=shopPalette(color),M={};
 for(const [name,value]of Object.entries(palette)){M[name]=new THREE.MeshStandardMaterial({color:value,roughness:.82,metalness:0});M[name].name=name;}
 let target=group;
 const add=(geometry,material,x,y,z)=>{const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);target.add(mesh);return mesh;};
 const box=(w,h,d,x,y,z,m=M.body)=>add(new THREE.BoxGeometry(w,h,d),m,x,y,z);
 const soft=(w,h,d,x,y,z,m=M.body,r=.18)=>add(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2-.01,h/2-.01,d/2-.01)),m,x,y,z);
 const cyl=(rt,rb,h,x,y,z,m,seg=24)=>add(new THREE.CylinderGeometry(rt,rb,h,seg),m,x,y,z);
 const torus=(r,t,x,y,z,m,arc=Math.PI*2)=>add(new THREE.TorusGeometry(r,t,10,28,arc),m,x,y,z);
 const halfDisc=(r,thick,x,y,z,m)=>{const g=new THREE.CylinderGeometry(r,r,thick,20,1,false,-Math.PI/2,Math.PI);g.rotateX(-Math.PI/2);return add(g,m,x,y,z);};
 function win(face,u,y,w,h,offset,{mullion=true}={}){
  const front=face==='front';
  const B=(a,b,c,dx,m)=>front?box(a,b,c,u,y,offset+dx,m):box(c,b,a,offset+dx,y,u,m);
  B(w+.22,h+.22,.1,0,M.pale);B(w,h,.12,.04,M.glass);
  if(mullion)B(.07,h,.16,.06,M.pale);
 }
 const G=.2,H=2.7,FZ=2.3,SZ=2.8,top=G+H+.36; // plinth top, storefront height, front / side faces, roof top
 // ── storefront: one simple storey (the emblem is the hero, not the house)
 soft(6.4,.2,5.4,0,.1,0,M.pale,.08);
 soft(5.6,H,4.6,0,G+H/2,0,M.body,.22);
 soft(5.85,.36,4.85,0,G+H+.18,0,M.pale,.12);                             // thick white cornice = sign base
 box(5.3,.06,4.3,0,top+.03,0,M.roof);
 win('front',-1.45,G+1.25,2.1,1.45,FZ);win('right',0,G+1.35,2.6,1.2,SZ,{mullion:false});
 box(1.05,1.95,.12,1.55,G+.98,FZ,M.dark);box(.8,1.7,.14,1.55,G+.98,FZ+.03,M.glass);   // door
 if(category==='restaurant'){for(let i=0;i<10;i++){const m=i%2?M.pale:M.dark;box(.56,.1,.8,-2.52+i*.56,G+2.25,FZ+.38,m).rotation.x=.32;}} // striped awning
 else if(category==='cafe'){halfDisc(.62,.1,1.55,G+1.95,FZ+.02,M.pale);halfDisc(.46,.12,1.55,G+1.95,FZ+.05,M.glass);soft(5.0,.12,.7,0,G+2.35,FZ+.32,M.dark,.05).rotation.x=.25;}
 else soft(5.0,.12,.7,0,G+2.35,FZ+.32,M.dark,.05).rotation.x=.25;   // plain awning

 // ── oversized roof emblem (origin = centre of the roof)
 const emblem=new THREE.Group();emblem.position.set(0,top+.06,0);group.add(emblem);group.userData.emblem=emblem;target=emblem;
 if(category==='cafe'){
  cyl(2.35,2.15,.22,0,.11,0,M.pale,40);torus(2.25,.12,0,.24,0,M.pale).rotation.x=Math.PI/2;      // saucer
  cyl(1.75,1.25,2.5,0,1.5,0,M.pale,40);                                                     // cup
  torus(1.72,.13,0,2.75,0,M.pale).rotation.x=Math.PI/2;                                      // rim
  cyl(1.6,1.6,.06,0,2.62,0,M.dark,40);                                                      // coffee
  const handle=torus(.62,.2,1.72,1.55,0,M.pale);handle.scale.set(1,1.15,1);                  // handle
  cyl(1.78,1.6,.5,0,1.15,0,M.body,40);                                                      // coloured cup band
  for(const [x,y,z,r] of [[-.5,3.35,.2,.34],[.25,3.85,-.1,.28],[-.1,4.4,.25,.22]])add(new THREE.SphereGeometry(r,14,10),M.pale,x,y,z); // steam puffs
 }else if(category==='restaurant'){
  // big hamburger: bun / lettuce / cheese / patty / bun with sesame seeds (reads as a round bun from above)
  cyl(2.35,2.15,.2,0,.1,0,M.pale,40);                                                         // plate
  cyl(1.9,1.7,.62,0,.52,0,M.roof,40);    // bottom bun
  cyl(2.12,2.12,.5,0,1.1,0,M.dark,40);                                                       // patty
  const cheese=box(3.45,.12,3.45,0,1.41,0,M.pale);cheese.rotation.y=Math.PI/4;                   // cheese slice (corners drip out)
  const lettuce=torus(2.0,.2,0,1.56,0,M.body);lettuce.rotation.x=Math.PI/2;lettuce.scale.set(1,1,.7); // lettuce frill
  cyl(1.9,1.9,.14,0,1.68,0,M.roof,40);                                                           // top bun underside
  const dome=add(new THREE.SphereGeometry(1.92,36,18,0,Math.PI*2,0,Math.PI/2),M.roof,0,1.74,0);dome.scale.y=.72; // top bun
  for(const [x,z] of [[0,0],[.75,.3],[-.6,.65],[-.4,-.8],[.55,-.7],[1.2,-.25],[-1.2,-.1],[.2,1.15],[-1.05,-.85],[1.0,.95]]){
   const r=Math.hypot(x,z),y=1.74+.72*Math.sqrt(Math.max(0,1.92*1.92-r*r));const seed=add(new THREE.SphereGeometry(.14,8,6),M.pale,x,y-.02,z);seed.scale.set(1.5,.55,.9);seed.rotation.y=x*2.1+z;}
 }else if(category==='bakery'){
  // big glazed doughnut, tilted towards the street so it reads in 3D and as a ring from above (2D)
  cyl(2.3,2.1,.22,0,.11,0,M.pale,40);                                                        // stand
  const donut=new THREE.Group();donut.position.set(0,1.8,.1);donut.rotation.x=-Math.PI/2+.6;emblem.add(donut);target=donut;
  add(new THREE.TorusGeometry(1.32,.74,20,40),M.roof,0,0,0);                                 // dough
  const icing=add(new THREE.TorusGeometry(1.32,.76,20,40),M.body,0,0,.2);icing.scale.set(1.02,1.02,.62); // glaze on top
  const bits=[[-.9,.95,'pale',.6],[.2,1.45,'dark',-.4],[1.05,.75,'pale',1.2],[1.4,-.35,'dark',.2],[.75,-1.2,'pale',-1],[-.45,-1.45,'dark',.9],[-1.4,-.55,'pale',-.3],[-1.5,.4,'dark',1.4],[.55,1.0,'pale',.3],[-.1,-1.05,'dark',-.7],[1.0,-.05,'dark',.8],[-.95,-.2,'pale',.4]];
  for(const [x,y,m,r] of bits){const b=soft(.34,.11,.11,x,y,.68,M[m],.05);b.rotation.z=r;}  // sprinkles
  target=emblem;
 }else if(category==='convenience'){
  soft(3.6,3.0,2.4,0,1.5,0,M.dark,.25);                                                     // shopping bag
  soft(3.66,.5,2.46,0,1.6,0,M.pale,.1);                                                     // label band
  torus(.8,.13,-.0,3.0,.75,M.pale,Math.PI);torus(.8,.13,0,3.0,-.75,M.pale,Math.PI);           // handles
  cyl(.32,.32,1.3,-.9,3.3,0,M.glass,16);cyl(.16,.2,.35,-.9,4.1,0,M.pale,12);                  // bottle peeking out
  add(new THREE.SphereGeometry(.55,16,12),M.body,.55,3.15,.1);                               // apple
  soft(.5,1.6,.5,1.2,3.4,-.3,M.pale,.15).rotation.z=-.3;                                     // baguette / leek
 }else{
  // mixed / unknown: a big round shop sign with a star
  cyl(1.9,2.1,.3,0,.15,0,M.pale,40);
  const sign=cyl(1.55,1.55,.5,0,1.9,0,M.dark,40);sign.rotation.x=Math.PI/2;cyl(.12,.16,1.4,0,.7,0,M.pale,10);
  torus(1.55,.13,0,1.9,0,M.pale);
  const star=new THREE.Shape();for(let i=0;i<10;i++){const r=i%2?.45:1.0,a=i*Math.PI/5+Math.PI/2;star[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}
  const sg=new THREE.ExtrudeGeometry(star,{depth:.2,bevelEnabled:false});sg.translate(0,0,.25);add(sg,M.pale,0,1.9,0);add(sg.clone().rotateY(Math.PI),M.pale,0,1.9,0);
 }
 return group;
}

// ── Blender shop models (GLB) replacing the coded ones per category.
// The map loads the lighter copies in town/models/lite/ (node scripts/optimize-models.mjs — run it after replacing a model);
// `source` is the full-detail original (Blender export page).
// ROLES give every part a colour role from shopPalette (the dust-mask "textures" Blender exports are dropped);
// role 'hide' leaves a part out; role 'keep' keeps the part's own Blender material (real image textures: latte art, doughnut). '*' = everything else.
// Parts whose role starts with 'emblem:' are the roof emblem. Names as three.js loads them: dots removed (Circle.026 → Circle026).
export const SHOP_MODEL_FILES={
 bakery:{url:'./models/lite/bak.png',source:'./models/bak.glb',roles:[
  [/^Donut|^icing/,'emblem:keep'],
  [/^blue_awn_s6014/,'accent'],[/^blue_awn_s6015/,'stripe'],[/^blue_roof/,'accent'],
  [/^blue_body058/,'wall'],[/^blue_body059/,'window'],[/^blue_body060/,'window'],[/^blue_body061/,'sign'],
  [/^pink_dormer_ring/,'accent'],[/^pink_dormer_win/,'window'],[/^Plane027/,'accent'],[/^Plane028/,'window'],[/./,'wall'],
 ]},
 cafe:{url:'./models/lite/caf.png',source:'./models/caf.glb',roles:[
  [/^Circle026/,'emblem:keep'],[/^Circle02[78]/,'emblem:cup'],                        // latte art · cup & handle
  [/^blue_awn_s6026/,'accent'],[/^blue_awn_s6027/,'stripe'],[/^blue_roof/,'accent'],
  [/^blue_body063/,'yellow'],[/^blue_body064/,'window'],[/^blue_body072/,'window'],[/^blue_body073$/,'accent'],
  [/^Plane029/,'accent'],[/^Plane030/,'window'],[/./,'wall'],
 ]},
 restaurant:{url:'./models/lite/res.png',source:'./models/res.glb',roles:[
  // Dec 2026 export: the whole shop is ONE joined object split by material → three.js names the pieces blue_body059, _1 … _7
  // (one per material, in this order). The plate sits in the roof, so nothing is lifted as an "emblem".
  [/^blue_body059$/,'accent'],    // roof (one solid colour), base, window frame
  [/^blue_body059_1$/,'window'],  // double door
  [/^blue_body059_2$/,'garnish'], // little toppings
  [/^blue_body059_3$/,'cup'],     // window glass + plate rim (white)
  [/^blue_body059_4$/,'food'],    // dish
  [/^blue_body059_5$/,'wall'],    // walls + plate
  [/^blue_body059_6$/,'cutlery'], // fork & spoon
  [/^blue_body059_7$/,'yellow'],  // door handles
  [/./,'wall'],
 ]},
 convenience:{url:'./models/lite/sto.png',source:'./models/sto.glb',roles:[
  // Dec 2026 export: ONE joined object split by material → blue_roof046, _1 … _3 (one per material, in this order)
  [/^blue_roof046$/,'accent'],    // roof rim, base, awning, basket handle
  [/^blue_roof046_1$/,'stripe'],  // basket, awning stripes, round window ring (white)
  [/^blue_roof046_2$/,'window'],  // side window / door
  [/^blue_roof046_3$/,'wall'],    // walls + roof top (one solid colour)
  [/./,'wall'],
 ]},
 mixed:{url:'./models/lite/sho.png',source:'./models/sho.glb',roles:[                // several shops in one building (two-tier)
  [/^blue_body06[56]/,'wall'],[/^blue_body/,'yellow'],[/^blue_roof/,'accent'],[/^pink_dormer_ring/,'accent'],[/./,'wall'],
 ]},
};
const FIXED_COLORS={dough:'#F2C48D',coffee:'#B98A5E'};
const CREASE=Math.PI/3.2; // normals: smooth across rounded (subdivided) surfaces, sharp across real corners
// Normalises a loaded GLB scene into our shop frame: upright, square to the axes, front (door) towards +Z,
// centred, base on y=0 and 6.4 m wide like the coded shops. Returns a template for createBuildingModel:
// parts (one per Blender mesh) and batches (parts merged per colour role → a few draw calls, shared by every building).
// keepTextures: true keeps each part's original Blender material (part.original) — used by the Blender export page.
export function prepareShopTemplate(scene,{roles,front,keepTextures=false}){
 scene.updateMatrixWorld(true);
 const roleOf=name=>(roles.find(([re])=>re.test(name))||[,'wall'])[1];
 const meshes=[];scene.traverse(o=>{if(o.isMesh&&roleOf(o.name)!=='hide')meshes.push(o);}); // role 'hide' = left out
 const main=meshes.find(m=>roleOf(m.name)==='wall')||meshes[0];
 const yaw=new THREE.Euler().setFromQuaternion(main.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y; // undo the model's turn
 const rot=new THREE.Matrix4().makeRotationY(-yaw);
 const parts=meshes.map(m=>{const role=roleOf(m.name),keep=role.endsWith('keep')||keepTextures;
  let g=m.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(rot,m.matrixWorld));
  for(const k of Object.keys(g.attributes))if(!['position','normal',...(keep?['uv']:[])].includes(k))g.deleteAttribute(k);
  // lite models have no normals on untextured parts: rebuild them (smooth over curves, sharp at corners)
  g=g.attributes.normal&&keep?(g.index?g.toNonIndexed():g):toCreasedNormals(g,CREASE);
  if(keep&&m.material.flatShading){m.material.flatShading=false;m.material.needsUpdate=true;} // GLTFLoader marks normal-less parts flat
  return {name:m.name,emblem:role.startsWith('emblem:'),material:role.replace('emblem:',''),geometry:g,original:keep?m.material:null};});
 // door towards +Z (turn in 90° steps)
 const box=new THREE.Box3();parts.forEach(p=>{p.geometry.computeBoundingBox();box.union(p.geometry.boundingBox);});
 const c=box.getCenter(new THREE.Vector3()),door=parts.find(p=>front?.test(p.name));
 if(door){const d=door.geometry.boundingBox.getCenter(new THREE.Vector3()).sub(c);const a=Math.atan2(d.x,d.z),turn=Math.round(a/(Math.PI/2))*(Math.PI/2);
  const m=new THREE.Matrix4().makeRotationY(-turn);parts.forEach(p=>p.geometry.applyMatrix4(m));}
 box.makeEmpty();parts.forEach(p=>{p.geometry.computeBoundingBox();box.union(p.geometry.boundingBox);});
 const center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3()),k=6.4/Math.max(size.x,size.z);
 const fit=new THREE.Matrix4().makeScale(k,k,k).multiply(new THREE.Matrix4().makeTranslation(-center.x,-box.min.y,-center.z));
 parts.forEach(p=>p.geometry.applyMatrix4(fit));
 // emblem sits on the roof, not in it
 const body=new THREE.Box3();parts.filter(p=>!p.emblem).forEach(p=>{p.geometry.computeBoundingBox();body.union(p.geometry.boundingBox);});
 const eb=new THREE.Box3();parts.filter(p=>p.emblem).forEach(p=>{p.geometry.computeBoundingBox();eb.union(p.geometry.boundingBox);});
 if(parts.some(p=>p.emblem)&&eb.min.y<body.max.y){const lift=body.max.y-eb.min.y+.15;parts.filter(p=>p.emblem).forEach(p=>p.geometry.translate(0,lift,0));}
 // batches: one merged geometry per colour role (+ one per kept Blender material)
 const groups=new Map();if(keepTextures)return {parts,batches:[],size:box.getSize(new THREE.Vector3()).multiplyScalar(k)}; // export page uses the parts
 for(const p of parts){const key=p.material==='keep'?p.original:p.material;(groups.get(key)||groups.set(key,[]).get(key)).push(p.geometry);}
 const batches=[...groups].map(([key,list])=>({role:typeof key==='string'?key:'keep',original:typeof key==='string'?null:key,geometry:list.length>1?mergeGeometries(list):list[0]}));
 return {parts,batches,size:box.getSize(new THREE.Vector3()).multiplyScalar(k)};
}
const templates={};
export function setShopTemplate(category,template){templates[category]=template;}
const MODEL_MATERIAL={roughness:.34,metalness:0,side:THREE.DoubleSide}; // glossy plastic, like the Blender render
function createTemplateModel(template,color){
 const group=new THREE.Group(),palette=shopPalette(color),M={};
 for(const [name,value]of Object.entries(palette)){M[name]=new THREE.MeshStandardMaterial({color:value,...MODEL_MATERIAL});M[name].name=name;}
 for(const b of template.batches){ // geometry is shared by every building of this kind (never disposed per building)
  const mesh=new THREE.Mesh(b.geometry,b.original?keepMaterial(b.original,palette):M[b.role]||M.wall);
  if(b.original)mesh.userData.keep=b.original;group.add(mesh);}
 group.userData.sharedGeometry=true;
 return group;
}
// Parts that keep their Blender material (textures) — white stores show them plain white instead.
const keepWhite=new THREE.MeshStandardMaterial({color:'#FFFFFF',...MODEL_MATERIAL,name:'keepWhite'});
function keepMaterial(original,palette){return palette.accent.getHex()===0xffffff?keepWhite:original;}
export function createBuildingModel(building,color='#FFFFFF'){
 // multi-store buildings use the 'mixed' Blender model when there is one; otherwise the lead tenant's emblem
 const kind=building.category==='mixed'&&templates.mixed?'mixed':building.emblem||building.category;
 const model=templates[kind]?createTemplateModel(templates[kind],color):createShopModel(kind,color),emblem=model.userData.emblem;
 model.userData={storeId:building.id,buildingId:building.id,businessIds:building.businessIds,category:building.category,fallback:null};
 if(templates[kind]){model.userData.emblem=null;model.userData.template=true;return model;} // Blender models keep their proportions on the map
 // Bake mesh transforms and batch by material (≤5 draw calls for the body, ≤5 for the emblem).
 // Rounded boxes are non-indexed, so every part is de-indexed before merging.
 const batch=(holder,root,skip)=>{root.updateMatrixWorld(true);const inv=holder.matrixWorld.clone().invert(),batches=new Map(),old=new Set();
  root.traverse(o=>{if(!o.isMesh||(skip&&skip(o)))return;const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
   (batches.get(o.material)||batches.set(o.material,[]).get(o.material)).push(g);old.add(o);});
  old.forEach(o=>{o.removeFromParent();o.geometry.dispose();});
  for(const [m,list]of batches){const merged=mergeGeometries(list,false);if(!merged)throw Error('Cannot batch model geometry');holder.add(new THREE.Mesh(merged,m));list.forEach(g=>g.dispose());}};
 const inEmblem=o=>{if(!emblem)return false;for(let p=o.parent;p;p=p.parent)if(p===emblem)return true;return false;};
 model.updateMatrixWorld(true);
 if(emblem)batch(emblem,emblem);           // emblem parts → emblem's own meshes
 const body=new THREE.Group();model.add(body);batch(body,model,o=>inEmblem(o)||o.parent===body);
 model.userData.emblem=emblem;model.userData.template=Boolean(templates[kind]); // Blender models keep their proportions on the map
 return model;
}
export {createShopModel};
export function recolorBuilding(model,color){
 const palette=shopPalette(color),seen=new Set();
 model.traverse(object=>{if(object.userData.keep)object.material=keepMaterial(object.userData.keep,palette);
  const m=object.material;if(!m||seen.has(m))return;seen.add(m);if(palette[m.name])m.color.copy(palette[m.name]);});
}
