import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {MapControls} from 'three/addons/controls/MapControls.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createBuildingModel,recolorBuilding} from '../real/models.js';
import {createTrees} from '../real/trees.js';
import {drawPin,PIN_STYLES} from './pins.js';

// ───────────────────────── Look & feel (edit freely) ─────────────────────────
// Tuned to the reference: mid grey-lilac ground, grey roads with lighter kerbs,
// clearly shaded building sides, calmer exposure (less glare, richer pastels).
export const LOOK={
 // Neutral base (app grayscale #0D121C #4B5565 #697586 #CDD5DF #F8FAFC #FFFFFF) so store colours stand out.
 background:'#F8FAFC',   // sky / far edge  (app grayscale: #F8FAFC)
 ground:'#F8FAFC',       // blocks & pavements (app grayscale: #F8FAFC)
 road:'#CDD5DF',         // asphalt (app grayscale: #CDD5DF)
 kerb:'#FFFFFF',         // light kerb line along roads
 path:'#E3E8EF',         // footpaths / park paths
 park:'#FFFFFF',water:'#FFFFFF', // parks/grass & water (was green #93CC9F / blue #7FBFE3) — white keeps the eye on store colours
 trees:false,            // decorative street trees (true = show)
 neighbour:'#F2F4F8',    // unrelated buildings (flat 2D plots painted on the ground), barely darker than the ground
 neighbourLine:'#DCE1E8', // their thin outline (no shadow)
 neighbourLineWidth:.18,  // outline width (m)
 neighbours:true,        // unrelated buildings (not shops): drawn as flat 2D plots; plots under shop models are skipped
 flatNeighbours:true,    // when shown: true = flat plots; false = low 3D blocks
 storeSlab:false,        // white raised slab (+ baked shade) under store models; false = their footprint is a flat 2D plot like every other building
 plinth:'#FFFFFF',       // slab under store buildings (when storeSlab is on)
 aoStrength:.45,        // baked soft shading around buildings on the ground
 // Less flat sky fill + stronger sun = clearer light/shadow sides on buildings.
 sunlight:false,         // direct sunlight + its cast shadows. false = soft, even sky light only (true = back to sun & shadows)
 sun:1.5,sky:2.0,        // light intensities (sky = soft fill, sun = direct light)
 skyOnly:1.15,           // sky light on the shop models when sunlight is off (ground & flat plots are unlit: they show their exact colours)
 shadowStrength:.52,     // 0 = no shadows, 1 = full-strength shadows
 shadowSoftness:3,      // blur of shadow edges (higher = softer)
 exposure:.95,
 tiltShift:0,            // miniature blur (removed: made the map look hazy). >0 re-enables it
 modelGloss:1,            // soft studio reflections on the shop models only (glossy plastic like the Blender render); 0 = off
 emblemScale:1.15,       // size of the roof emblems (cup, plate & cutlery, bread, bag) relative to the shop
 shopHeight:{info:1.35,plain:.55,model:{info:1,plain:.8}}, // model = Blender shops: scaled evenly (info full size, no-info a bit smaller) // height multiplier: coloured (info) shops stand taller, uncoloured ones sit low
 pinLift:{world:2.2,px:46}, // pins & names float above the roof emblem: world metres (3D) + canvas px on screen (also works in top-down 2D)
 emptyPinsWithin:120,
 pinReach:{near:140,perPct:5.2,always:75}, // info pins: visible while camera distance < near + perPct×completeness%; ≥ always% = visible at every zoom
                        // (rich stores read from far away, sparse ones appear as you zoom in → less clutter)
    // pins for stores WITHOUT info appear only when the camera is this close (m); 0 = never
 floatingStar:false,     // extra floating marker above 100% buildings (pins already show the sparkle)
 pinStyle:'figma',       // map pins: 'figma' (the Figma design) | 'glass' | 'pebble' | 'drop' | 'tag' (press P on the map to compare)
 pinScale:{figma:.52},   // per-style size factor (figma: ~59 px tall pin on an 874 px screen, as in the design)
 mood:'golden',          // 'golden' (warm golden hour) | 'overcast' (bright cloudy day). URL ?mood=overcast also works
 warmth:0,             // golden-hour colour grade strength, 0–1
 // Low cloud banks around stores WITHOUT information (stay away from stores with info).
 fog:{
  on:false,              // clouds off (true = back on; F on the map toggles them for a quick look)
  color:'#FFFFFF',       // cloud colour on the sunlit tops (6-digit hex)
  shade:'#CDD5DF',       // cloud colour on the shaded undersides (darker = moodier / spookier)
  opacity:.40,           // how solid the cloud puffs are, 0–1
  puffSize:4.5,          // average puff radius (m) — bigger = fluffier, fewer gaps
  haze:.18,              // faint flat mist under the clouds that ties them together, 0 = none
  height:4,              // how high the clouds rise (m) — stays low around the building bases
  reach:7,               // how far clouds spread around each no-info store (m)
  clear:7,               // cloud-free gap kept around stores WITH info (m)
  drift:true,            // slow bobbing / drifting (false = still clouds, lighter on the GPU)
 },
};
// Lighting moods. Shadow strength/softness above apply to both.
const MOODS={
 overcast:{sunColor:0xffffff,sun:LOOK.sun,sky:LOOK.sky,skyTop:0xf8fafc,skyBottom:0xcdd5df,sunDir:[-.32,1,.26],background:LOOK.background,warmth:0},
 golden:{sunColor:0xffffff,sun:LOOK.sun,sky:LOOK.sky,skyTop:0xffffff,skyBottom:0xa4adbb,sunDir:[-.74,.66,.5],background:LOOK.background,warmth:LOOK.warmth}, // warm tint: lower the 'dd'/'f3' parts for warmer
};
const MOOD=MOODS[new URLSearchParams(location.search).get('mood')]||MOODS[LOOK.mood]||MOODS.overcast;
LOOK.background=MOOD.background;
// Half widths (m). Big roads (tertiary and up) keep their width + centre line; alleys are drawn clearly thinner
// (like Naver Map: wide main roads, hairline side streets).
const BASE=LOOK.storeSlab?.3:0; // height the store models stand at (top of the slab, or the ground)
const ROAD_HALF={motorway:10,trunk:9,primary:8,secondary:6.5,tertiary:5,street:1.7,street_limited:1.4,service:1.1,pedestrian:1.2};

// Quality: ?lite (or a slow device) turns off ambient occlusion & MSAA and lowers texture sizes.
const LITE=new URLSearchParams(location.search).has('lite');
// Emphasis (0–1) = how complete a building's information is. Near-complete buildings get a
// deeper, more saturated colour plus a faint self-glow so they stay vivid through shade and haze.
export const EMPHASIS={saturate:0,deepen:0,glow:0}; // off: stores use the exact palette colours (domain/knowledge.js)
function vivid(hex,e){
 if(!e||hex.toUpperCase()==='#FFFFFF')return hex;
 const c=new THREE.Color(hex),hsl={};c.getHSL(hsl);
 return '#'+c.setHSL(hsl.h,Math.min(1,hsl.s+EMPHASIS.saturate*e),Math.max(0,hsl.l-EMPHASIS.deepen*e)).getHexString();
}
function applyGlow(model,e){
 model.traverse(o=>{const m=o.material;if(!m||!['body','roof','dark'].includes(m.name))return;m.emissive.copy(m.color).multiplyScalar(EMPHASIS.glow*e);});
}
// flat:true = map-only version (town/flat.html): no building models, colours, pins or fog —
// every building (stores included) is pressed into the same flat grey 2D footprint.
export function createTown(container,{town,matches,trees=[],colorFor,pinColorFor=colorFor,emphasisFor=()=>0,completenessFor=()=>0,labelFor=()=>'',flat=false}){
 const HALF=town.metadata.half,[lng0,lat0]=town.metadata.origin,[kx,ky]=town.metadata.metersPerDegree;
 const local=([lng,lat])=>new THREE.Vector3((lng-lng0)*kx,0,-(lat-lat0)*ky);
 // 매장 정면(+Z)이 기본 시점(남동쪽 위) 카메라를 보도록: 같은 땅 모양을 유지하는 두 방향(θ, θ+π) 중 카메라 쪽을 고름
 const faceCamera=a=>{const cam=.42,d=x=>Math.abs(Math.atan2(Math.sin(x-cam),Math.cos(x-cam)));return d(a)<=d(a+Math.PI)?a:a+Math.PI;};

 // ── renderer / scene / camera
 const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio,LITE?2:2.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.VSMShadowMap; // VSM = blurrable, very soft shadow edges
 renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=LOOK.exposure;renderer.outputColorSpace=THREE.SRGBColorSpace;
 container.append(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(LOOK.background); // no fog: keeps the map crisp
 const camera=new THREE.PerspectiveCamera(30,1,2,3000);

 // ── lights: soft sky fill + one warm sun with soft real shadows that follow the view
 scene.add(new THREE.HemisphereLight(MOOD.skyTop,MOOD.skyBottom,LOOK.sunlight?MOOD.sky:LOOK.skyOnly));
 const sun=new THREE.DirectionalLight(MOOD.sunColor,LOOK.sunlight?MOOD.sun:0);sun.castShadow=LOOK.sunlight;sun.visible=LOOK.sunlight;
 sun.shadow.mapSize.setScalar(LITE?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;sun.shadow.radius=LOOK.shadowSoftness;sun.shadow.blurSamples=16;sun.shadow.intensity=LOOK.shadowStrength;
 const sc=sun.shadow.camera;sc.left=-110;sc.right=110;sc.top=110;sc.bottom=-110;sc.near=1;sc.far=600;
 scene.add(sun,sun.target);
 const SUN_DIR=new THREE.Vector3(...MOOD.sunDir).normalize(); // lower sun = longer shadows
 // studio environment, given to the shop materials only (ground & roads keep their flat look)
 const shopEnv=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),.04).texture;
 const glossy=model=>model.traverse(o=>{const m=o.material;if(m?.isMeshStandardMaterial&&m.envMap!==shopEnv){m.envMap=shopEnv;m.envMapIntensity=LOOK.modelGloss;m.needsUpdate=true;}});

 // ── ground: one painted texture with real roads, kerbs, parks and baked soft AO
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(HALF*2,HALF*2),new THREE.MeshBasicMaterial({map:paintGround(town,HALF,LITE?2048:4096,flat),toneMapped:false}));
 ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
 const apron=new THREE.Mesh(new THREE.PlaneGeometry(HALF*12,HALF*12),new THREE.MeshBasicMaterial({color:LOOK.background}));
 apron.rotation.x=-Math.PI/2;apron.position.y=-.05;scene.add(apron);

 // ── neighbour buildings: soft round-edged white blocks (one merged mesh)
 const blocks=[],slabs=[];
 for(const b of town.buildings){
  const shape=toShape(b.r);if(!shape)continue;
  try{
   if(flat){const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.translate(0,.02,0);blocks.push(g.index?g.toNonIndexed():g);continue;} // pressed flat
   if(b.store){if(!LOOK.storeSlab)continue;const g=new THREE.ExtrudeGeometry(shape,{depth:BASE,bevelEnabled:false});g.rotateX(-Math.PI/2);slabs.push(g);continue;}
   const bevel=LOOK.flatNeighbours?.08:.45,h=LOOK.flatNeighbours?.18:neighbourHeight(b);
   const g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelThickness:bevel,bevelSize:LOOK.flatNeighbours?.08:.35,bevelSegments:LOOK.flatNeighbours?1:2,curveSegments:2});
   g.rotateX(-Math.PI/2);g.translate(0,bevel,0);blocks.push(g.index?g.toNonIndexed():g);
  }catch{}
 }
 const neighbours=new THREE.Mesh(mergeGeometries(blocks.map(g=>{g.deleteAttribute('uv');return g;})),LOOK.flatNeighbours||flat?new THREE.MeshBasicMaterial({color:LOOK.neighbour,toneMapped:false}):new THREE.MeshStandardMaterial({color:LOOK.neighbour,roughness:.93}));
 neighbours.castShadow=!LOOK.flatNeighbours;neighbours.receiveShadow=true;if(flat||(LOOK.neighbours&&!LOOK.flatNeighbours))scene.add(neighbours); // flat.html keeps its flat plots; flat 2D plots on the map are painted into the ground texture (paintGround) so they get no AO shadow
 if(slabs.length){const s=new THREE.Mesh(mergeGeometries(slabs.map(g=>{g.deleteAttribute('uv');return g.index?g.toNonIndexed():g;})),new THREE.MeshBasicMaterial({color:LOOK.plinth,toneMapped:false}));s.receiveShadow=true;scene.add(s);}

 // Stretch a shop's body to height sy (emblem keeps its own size) and keep its pin on top.
 function shopHeight(s,sy){
  if(s.uniform){ // Blender model: scale evenly (no stretching), keep it centred on the footprint
   s.syNow=sy;s.model.scale.setScalar(sy);s.model.position.set(-s.c.x*sy,BASE,-s.c.z*sy);s.height=BASE+s.bodyH*sy;
   if(s.pin)s.pin.position.y=s.height+LOOK.pinLift.world;return;
  }
  s.syNow=sy;s.model.scale.y=sy;s.model.position.y=BASE;
  if(s.em)s.em.scale.set(s.k/s.sx,s.k/sy,s.k/s.sz);
  s.height=BASE+(s.em?s.em.position.y*sy+s.emH*s.k:s.bodyH*sy);
  if(s.pin)s.pin.position.y=s.height+LOOK.pinLift.world;
 }
 // ── store models (same pastel shops as the map pages), fitted into their real footprints
 const shops=new Map();
 for(const building of matches.buildings){
  if(flat)continue; // map only: stores are plain flat footprints like every other building (no model, colour or pin)
  const e0=emphasisFor(building),model=createBuildingModel(building,vivid(colorFor(building),e0)),box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3()),c=box.getCenter(new THREE.Vector3());
  const em0=model.userData.emblem,emH=em0?new THREE.Box3().setFromObject(em0).max.y-em0.position.y:0; // emblem height (model units, before any scaling)
  const uniform=model.userData.template,sx=building.fit.width/size.x,sz=building.fit.depth/size.z;
  const sy=uniform?Math.min(sx,sz):Math.min(3,Math.max(1.7,Math.sqrt(sx*sz))); // coded shops: always rise above the neighbours
  model.scale.set(sx,sy,sz);model.position.set(-c.x*sx,-box.min.y*sy+BASE,-c.z*sz);
  // roof emblem: same scale on every axis (never stretched by the footprint), a little larger than the house
  const em=model.userData.emblem,k=LOOK.emblemScale*Math.min(sx,sz);
  model.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true;}});glossy(model);
  const root=new THREE.Group();root.add(model);root.rotation.y=faceCamera(building.fit.angle);root.position.copy(local(building.fit.coordinates));root.userData.buildingId=building.id;
  applyGlow(model,e0);
  scene.add(root);
  const white=colorFor(building).toUpperCase()==='#FFFFFF',shop={root,model,building,em,k,emH,bodyH:size.y,sx,sz,sy0:sy,white,uniform,c};
  const hk=uniform?LOOK.shopHeight.model:LOOK.shopHeight;shop.hk=hk;
  shop.syGoal=shop.syNow=sy*(white?hk.plain:hk.info);shopHeight(shop,shop.syNow);
  shops.set(building.id,shop);
 }

 // ── low ground fog around no-info stores
 // A top-down mask (canvas) is painted: soft blobs around no-info stores (they merge when stores are close,
 // and fade out naturally over empty land), then holes are cut around stores WITH info so fog never reaches them.
 // It is drawn as thin stacked layers near the ground with drifting noise, so it only pools at building bases.
 const FOG=LOOK.fog,FOG_PX=LITE?512:1024,mPerPx=HALF*2/FOG_PX;
 const fogCanvas=document.createElement('canvas');fogCanvas.width=fogCanvas.height=FOG_PX;
 const fogCore=document.createElement('canvas');fogCore.width=fogCore.height=FOG_PX;
 const fogTex=new THREE.CanvasTexture(fogCanvas);fogTex.colorSpace=THREE.NoColorSpace;
 const fogUniforms={mask:{value:fogTex},uHalf:{value:HALF},time:{value:0},color:{value:new THREE.Color(FOG.color)},shade:{value:new THREE.Color(FOG.shade)},opacity:{value:FOG.opacity},haze:{value:FOG.haze}};
 const fogLayers=new THREE.Group();
 // 1) faint flat mist on the ground (2 thin layers), only where the mask says "no info"
 for(let i=0;i<2;i++){
  const mat=new THREE.ShaderMaterial({uniforms:{...fogUniforms,layer:{value:i}},vertexShader:FOG_VERT,fragmentShader:FOG_FRAG,transparent:true,depthWrite:false});
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(HALF*2,HALF*2),mat);
  plane.rotation.x=-Math.PI/2;plane.position.y=.3+i*.9;plane.renderOrder=2;plane.raycast=()=>{};fogLayers.add(plane);
 }
 // 2) cloud puffs: camera-facing soft discs, lit from above (bright top, shaded underside)
 const puffMat=new THREE.ShaderMaterial({uniforms:fogUniforms,vertexShader:PUFF_VERT,fragmentShader:PUFF_FRAG,transparent:true,depthWrite:false});
 const puffs=new THREE.Mesh(new THREE.InstancedBufferGeometry(),puffMat);
 puffs.frustumCulled=false;puffs.renderOrder=3;puffs.raycast=()=>{};fogLayers.add(puffs);
 fogLayers.visible=FOG.on&&!flat;scene.add(fogLayers);
 let fogDirty=true,fogTick=0;
 // Deterministic random per store, so clouds keep their shape between refreshes.
 const seeded=seed=>{let h=2166136261;for(const ch of String(seed))h=Math.imul(h^ch.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296;};};
 function buildPuffs(){
  const out=[],add=(x,z,size,rnd)=>out.push(x,Math.min(FOG.height,size*.42+rnd()*.9),z,size,rnd()*6.283);
  const white=[...shops.values()].filter(s=>s.white);
  for(const s of white){
   const rnd=seeded(s.building.id),p=s.root.position,r=Math.hypot(s.building.fit.width,s.building.fit.depth)/2;
   const n=Math.min(12,5+Math.round(r/2.5));
   for(let i=0;i<n;i++){
    const a=rnd()*6.283,d=r*.55+rnd()*FOG.reach,size=FOG.puffSize*(.65+rnd()*.7)*(d>r+FOG.reach*.6?.75:1);
    add(p.x+Math.cos(a)*d,p.z+Math.sin(a)*d,size,rnd);
   }
  }
  // bridge puffs between nearby no-info stores so neighbouring clouds join up
  const link=2*FOG.reach+12;
  for(let i=0;i<white.length;i++)for(let j=i+1;j<white.length;j++){
   const a=white[i].root.position,b=white[j].root.position,dd=Math.hypot(a.x-b.x,a.z-b.z);
   if(dd>link||dd<4)continue;const rnd=seeded(white[i].building.id+white[j].building.id);
   for(let k=1,n=Math.max(1,Math.round(dd/8));k<=n;k++){const t=k/(n+1);add(a.x+(b.x-a.x)*t+(rnd()-.5)*3,a.z+(b.z-a.z)*t+(rnd()-.5)*3,FOG.puffSize*(.8+rnd()*.5),rnd);}
  }
  const count=out.length/5,data=new Float32Array(out),g=new THREE.InstancedBufferGeometry();
  const base=new THREE.PlaneGeometry(2,2);g.index=base.index;g.setAttribute('position',base.getAttribute('position'));g.setAttribute('uv',base.getAttribute('uv'));
  const ib=new THREE.InstancedInterleavedBuffer(data,5);
  g.setAttribute('aPos',new THREE.InterleavedBufferAttribute(ib,3,0));g.setAttribute('aSize',new THREE.InterleavedBufferAttribute(ib,1,3));g.setAttribute('aPhase',new THREE.InterleavedBufferAttribute(ib,1,4));
  g.instanceCount=count;puffs.geometry.dispose();puffs.geometry=g;
 }
 function paintFog(){
  const px=v=>(v+HALF)/mPerPx,g=fogCore.getContext('2d'),out=fogCanvas.getContext('2d');
  g.clearRect(0,0,FOG_PX,FOG_PX);g.fillStyle='#fff';
  const infoShops=[];
  shops.forEach(s=>{
   const p=s.root.position,r=Math.hypot(s.building.fit.width,s.building.fit.depth)/2;
   if(!s.white){infoShops.push({p,r});return;}
   g.beginPath();g.arc(px(p.x),px(p.z),(r+FOG.reach*.6)/mPerPx,0,Math.PI*2);g.fill();
  });
  // blur = blobs merge between nearby no-info stores and thin out softly over empty land
  out.clearRect(0,0,FOG_PX,FOG_PX);out.save();out.filter=`blur(${Math.max(2,FOG.reach*.7/mPerPx)}px)`;out.drawImage(fogCore,0,0);out.restore();
  // keep fog away from stores with information
  out.save();out.globalCompositeOperation='destination-out';
  for(const {p,r} of infoShops){
   const x=px(p.x),y=px(p.z),r0=(r+1)/mPerPx,r1=(r+FOG.clear)/mPerPx;
   const grad=out.createRadialGradient(x,y,r0,x,y,r1);grad.addColorStop(0,'rgba(0,0,0,1)');grad.addColorStop(1,'rgba(0,0,0,0)');
   out.fillStyle=grad;out.beginPath();out.arc(x,y,r1,0,Math.PI*2);out.fill();
  }
  out.restore();fogTex.needsUpdate=true;buildPuffs();fogDirty=false;
 }

 // ── decorative trees (fake shadow planes off: real shadows are used here)
 const treeGroup=createTrees(trees,{position:c=>local(c)});
 treeGroup.traverse(o=>{if(o.isInstancedMesh){if(o.material.map)o.visible=false;else{o.castShadow=true;o.receiveShadow=true;}}});if(LOOK.trees)scene.add(treeGroup);

 // ── pins for the zoomed-out view (screen-sized, always readable)
 // Pins & stars live in an overlay scene drawn after ambient occlusion (AO would shade sprites black).
 // Pins & stars live in an overlay scene drawn after ambient occlusion (AO would shade sprites black).
 const overlay=new THREE.Scene(),pins=new THREE.Group();overlay.add(pins);
 let is2D=false,radius3D=null; // top-down 2D view (declared before the pins: 2D pins are round)
 let pinStyle=PIN_STYLES.includes(new URLSearchParams(location.search).get('pins'))?new URLSearchParams(location.search).get('pins'):LOOK.pinStyle;
 const pinTex=new Map();
 const texFor=pin=>{if(!pinTex.has(pin.canvas)){const t=new THREE.CanvasTexture(pin.canvas);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;pinTex.set(pin.canvas,t);}return pinTex.get(pin.canvas);};
 function setPin(id,color){
  const shop=shops.get(id);if(!shop)return;color=pinColorFor(shop.building);/* pins always show the 100% colour */const white=color.toUpperCase()==='#FFFFFF',e=white?0:emphasisFor(shop.building);
  if(!shop.pin){shop.pin=new THREE.Sprite(new THREE.SpriteMaterial({depthTest:false,depthWrite:false,transparent:true,sizeAttenuation:false}));shop.pin.userData.buildingId=id;shop.pin.renderOrder=10;pins.add(shop.pin);}
  const opts={category:shop.building.category,color,info:!white,complete:e>=.999,label:labelFor(shop.building),flat:is2D};
  const plain=drawPin(pinStyle,opts),named=drawPin(pinStyle,{...opts,showName:true});
  const pct=white?0:Math.round(completenessFor(shop.building)*100);
  Object.assign(shop.pin.userData,{white,color,pct,reach:pct>=LOOK.pinReach.always?Infinity:LOOK.pinReach.near+LOOK.pinReach.perPct*pct,plain:{tex:texFor(plain),pin:plain},named:{tex:texFor(named),pin:named},mode:null});
  shop.pin.position.copy(shop.root.position).setY(shop.height+LOOK.pinLift.world);
 }
 shops.forEach((s,id)=>setPin(id,colorFor(s.building)));
 // ── golden "complete" star pin above 100% buildings (world-sized, like the reference pin)
 const starTex=(()=>{const cv=document.createElement('canvas');cv.width=128;cv.height=160;const g=cv.getContext('2d');
  g.shadowColor='rgba(150,100,20,.35)';g.shadowBlur=12;g.shadowOffsetY=4;
  const grad=g.createLinearGradient(0,10,0,120);grad.addColorStop(0,'#FFD978');grad.addColorStop(1,'#F4A93A');g.fillStyle=grad;
  g.beginPath();g.arc(64,58,44,Math.PI*.82,Math.PI*.18);g.lineTo(64,148);g.closePath();g.fill();g.shadowColor='transparent';
  g.fillStyle='#FFFFFF';g.beginPath();for(let i=0;i<8;i++){const r=i%2?9:26,a=i*Math.PI/4-Math.PI/2;g.lineTo(64+Math.cos(a)*r,58+Math.sin(a)*r);}g.closePath();g.fill();
  const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;return t;})();
 function setStar(id,on){const s=shops.get(id);if(!s)return;on=on&&LOOK.floatingStar;
  if(on&&!s.star){s.star=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false,depthTest:false}));s.star.center.set(.5,0);s.star.scale.set(4.4,5.5,1);s.star.userData.buildingId=id;s.star.renderOrder=5;overlay.add(s.star);}
  if(s.star){s.star.visible=on;s.star.position.copy(s.root.position).setY(s.height+1.2);}}
 shops.forEach((s,id)=>setStar(id,emphasisFor(s.building)>=.999));

 // ── post-processing: MSAA → ambient occlusion → miniature tilt-shift → output
 const target=new THREE.WebGLRenderTarget(1,1,{samples:LITE?0:4,type:THREE.HalfFloatType});
 const composer=new EffectComposer(renderer,target);composer.addPass(new RenderPass(scene,camera));
 const gtao=new GTAOPass(scene,camera,1,1);gtao.updateGtaoMaterial({radius:6,distanceExponent:1.4,thickness:2,scale:1.1,samples:12});gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:8,rings:2,samples:16});gtao.blendIntensity=1;if(!LITE)composer.addPass(gtao);
 // AO must not see the see-through fog layers as solid surfaces: hide them while AO renders.
 const gtaoRender=gtao.render.bind(gtao);gtao.render=(...args)=>{const v=fogLayers.visible;fogLayers.visible=false;const rv=meRing?meRing.visible:false;if(meRing)meRing.visible=false;gtaoRender(...args);fogLayers.visible=v;if(meRing)meRing.visible=rv;};
 const tiltH=new ShaderPass(TiltShift),tiltV=new ShaderPass(TiltShift);tiltH.uniforms.direction.value.set(1,0);tiltV.uniforms.direction.value.set(0,1);
 const overlayPass=new RenderPass(overlay,camera);overlayPass.clear=false;overlayPass.clearDepth=true;composer.addPass(overlayPass);
 if(LOOK.tiltShift>0){composer.addPass(tiltH);composer.addPass(tiltV);}composer.addPass(new OutputPass());
 const grade=new ShaderPass(WarmGrade);grade.uniforms.warmth.value=MOOD.warmth;if(MOOD.warmth>0)composer.addPass(grade);

 // ── camera controls: drag = pan, pinch/scroll = zoom, two-finger/right-drag = rotate
 const controls=new MapControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=.09;controls.minDistance=28;controls.maxDistance=620;controls.maxPolarAngle=1.08;controls.zoomToCursor=true;
 if(flat){controls.maxPolarAngle=1.48;controls.minDistance=12;} // map only: tilt freely down to a side view, rotate all the way round
 // Start view. Press S on the map to save the current angle; it is used on every refresh (and by recenter).
 const START={target:local([126.92388,37.56255]),distance:240,polar:.72,azimuth:.42};
 try{const v=JSON.parse(localStorage.getItem('zeroTown.startView')||'null');
  if(v&&[v.x,v.z,v.distance,v.polar,v.azimuth].every(Number.isFinite))Object.assign(START,{target:new THREE.Vector3(v.x,v.y||0,v.z),distance:v.distance,polar:v.polar,azimuth:v.azimuth});}catch{}
 setCameraPose(START);
 function saveStartView(){
  const t=controls.target,s=new THREE.Spherical().setFromVector3(camera.position.clone().sub(t));
  const v={x:+t.x.toFixed(2),y:+t.y.toFixed(2),z:+t.z.toFixed(2),distance:+s.radius.toFixed(1),polar:+s.phi.toFixed(3),azimuth:+s.theta.toFixed(3)};
  try{localStorage.setItem('zeroTown.startView',JSON.stringify(v));}catch{}
  Object.assign(START,{target:t.clone(),distance:v.distance,polar:v.polar,azimuth:v.azimuth});
  return v;
 }
 controls.addEventListener('change',()=>{const t=controls.target,lim=HALF*.82;t.x=THREE.MathUtils.clamp(t.x,-lim,lim);t.z=THREE.MathUtils.clamp(t.z,-lim,lim);t.y=Math.max(0,t.y);dirty=6;});

 function setCameraPose({target:t,distance,polar,azimuth}){
  controls.target.copy(t);camera.position.copy(t).add(new THREE.Vector3().setFromSphericalCoords(distance,polar,azimuth));camera.lookAt(t);controls.update();
 }

 // ── animation helpers (camera fly-to, view offset, tilt focus)
 let tween=null,dirty=10,selected=null,viewShift=0,viewShiftGoal=0,focus={y:.52,band:.2},focusGoal={y:.52,band:.2},bounce=null;
 function flyTo({target:t,distance,polar,azimuth=null},ms=900){
  const from={t:controls.target.clone(),s:new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target))};
  const to={t:t.clone(),d:distance??from.s.radius,p:polar??from.s.phi,a:azimuth??from.s.theta};
  let da=to.a-from.s.theta;da=Math.atan2(Math.sin(da),Math.cos(da));
  tween={start:performance.now(),ms,step:k=>{const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
   const tt=from.t.clone().lerp(to.t,e);setCameraPose({target:tt,distance:THREE.MathUtils.lerp(from.s.radius,to.d,e),polar:THREE.MathUtils.lerp(from.s.phi,to.p,e),azimuth:from.s.theta+da*e});}};
 }
 const tmp=new THREE.Vector3();
 function screenOf(v){tmp.copy(v).project(camera);return{x:(tmp.x+1)/2,y:(1-tmp.y)/2,visible:tmp.z<1};}

 // ── frame loop (renders only while something changes)
 function frame(now){
  requestAnimationFrame(frame);
  if(tween){const k=Math.min(1,(now-tween.start)/tween.ms);tween.step(k);if(k>=1)tween=null;dirty=6;}
  if(controls.update())dirty=Math.max(dirty,2);
  if(Math.abs(viewShift-viewShiftGoal)>.5){viewShift+=(viewShiftGoal-viewShift)*.14;applyViewOffset();dirty=Math.max(dirty,2);}
  if(bounce){const k=Math.min(1,(now-bounce.start)/520),s=1+Math.sin(k*Math.PI)*.07*(1-k*.4);bounce.root.scale.set(1,s,1);if(k>=1){bounce.root.scale.set(1,1,1);bounce=null;}dirty=Math.max(dirty,2);}
  // coloured ↔ uncoloured (filters): shops grow / shrink smoothly
  shops.forEach(s=>{if(Math.abs(s.syNow-s.syGoal)>.002){shopHeight(s,s.syNow+(s.syGoal-s.syNow)*.16);dirty=Math.max(dirty,2);}});
  if(selected){const s=shops.get(selected);if(s){const p=screenOf(tmp.copy(s.root.position).setY(s.height*.45));focusGoal.y=p.y;}}
  for(const k of ['y','band'])if(Math.abs(focus[k]-focusGoal[k])>.002){focus[k]+=(focusGoal[k]-focus[k])*.15;dirty=Math.max(dirty,2);}
  if(fogLayers.visible){
   if(fogDirty){paintFog();dirty=Math.max(dirty,2);}
   // drifting fog: redraw ~20×/s when nothing else moves (keeps the GPU calm)
   if(FOG.drift&&now-fogTick>50){fogTick=now;fogUniforms.time.value=now/1000;dirty=Math.max(dirty,1);}
  }
  animateMe(now);
  if(dirty<=0)return;dirty--;
  const dist=camera.position.distanceTo(controls.target);
  sun.target.position.copy(controls.target);sun.position.copy(controls.target).addScaledVector(SUN_DIR,260);
  const span=THREE.MathUtils.clamp(dist*.9,70,260);sc.left=sc.bottom=-span;sc.right=sc.top=span;sc.updateProjectionMatrix();
  // Pins: always in 2D; in 3D once zoomed out a little. Stars (3D close-up) hand over to pins.
  // Info pins appear by completeness (see LOOK.pinReach); names appear when closer.
  const far=dist>420,withNames=dist<(is2D?380:340);
  const size=.046*(is2D?THREE.MathUtils.clamp(260/dist,.82,1.1):THREE.MathUtils.clamp(300/dist,.78,1))*(pinStyle==='tag'?.72:1)*(LOOK.pinScale[pinStyle]??1);
  shops.forEach(s=>{if(s.star)s.star.visible=false;});
  const closeUp=dist<LOOK.emptyPinsWithin*(is2D?1.3:1);
  const eff=is2D?dist/1.6:dist; // 2D sits higher up, so compare at the matching 3D distance
  pins.children.forEach(p=>{const u=p.userData;
   // info pins: the more complete the store, the further out it stays visible (fades over the last 15%)
   const fade=u.white||u.reach===Infinity?1:THREE.MathUtils.clamp((u.reach-eff)/(u.reach*.15),0,1);
   p.visible=(u.white?closeUp:fade>0)&&u.filtered!==true;if(!p.visible)return;
   const v=withNames&&(u.white||eff<u.reach*.7)?u.named:u.plain;if(u.mode!==v){u.mode=v;p.material.map=v.tex;p.material.needsUpdate=true;p.center.set(.5,v.pin.anchorY-LOOK.pinLift.px/v.pin.canvas.height);}
   const h=size*(u.white?.85:.9+.2*u.pct/100)*v.pin.canvas.height/150;p.scale.set(h*v.pin.aspect,h,1);p.material.opacity=fade;/* fully opaque (only fades out at the edge of its zoom range) */
   p.renderOrder=10+(u.white?0:1+u.pct/100);}); // richer pins draw on top
  // Miniature blur only in 3D (2D stays crisp for reading the map).
  for(const u of [tiltH.uniforms,tiltV.uniforms]){u.focusY.value=focus.y;u.band.value=focus.band;u.amount.value=is2D?0:LOOK.tiltShift*renderer.getPixelRatio()*(far?.5:1);}
  composer.render();
 }
 function applyViewOffset(){const w=container.clientWidth,h=container.clientHeight;if(Math.abs(viewShift)<.5)camera.clearViewOffset();else camera.setViewOffset(w,h,0,viewShift,w,h);}
 function resize(){const w=container.clientWidth||1,h=container.clientHeight||1;renderer.setSize(w,h);composer.setSize(w,h);gtao.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();applyViewOffset();
  for(const u of [tiltH.uniforms,tiltV.uniforms])u.resolution.value.set(w*renderer.getPixelRatio(),h*renderer.getPixelRatio());dirty=6;}
 new ResizeObserver(resize).observe(container);resize();requestAnimationFrame(frame);

 // ── picking
 const ray=new THREE.Raycaster();
 function pick(clientX,clientY){
  const r=renderer.domElement.getBoundingClientRect(),ndc=new THREE.Vector2((clientX-r.left)/r.width*2-1,-(clientY-r.top)/r.height*2+1);
  ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects([...pins.children.filter(p=>p.visible),...[...shops.values()].map(s=>s.star).filter(x=>x?.visible&&x.material.opacity>0),...[...shops.values()].map(s=>s.root)],true);
  for(const h of hits){let o=h.object;while(o&&o.userData.buildingId==null)o=o.parent;if(o)return o.userData.buildingId;}
  return null;
 }
 let down=null;
 renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};});
 renderer.domElement.addEventListener('pointerup',e=>{if(!down)return;const moved=Math.hypot(e.clientX-down.x,e.clientY-down.y);if(moved<6&&performance.now()-down.t<500)api.onPick?.(pick(e.clientX,e.clientY));down=null;});

 // ── 내 위치: 프로필 감미료 캐릭터가 둥둥 떠 있음 (3D 지도 = 3D 모델 렌더, 2D 지도 = 2D 캐릭터)
 const ME_POS=(()=>{const sh=shops.get('686520677');if(!sh)return local([126.92388,37.56255]);const a=sh.root.rotation.y,d=(sh.building.fit.depth||10)/2+5.5;
   return sh.root.position.clone().add(new THREE.Vector3(Math.sin(a)*d,0,Math.cos(a)*d)).add(new THREE.Vector3(Math.cos(a),0,-Math.sin(a)).multiplyScalar((sh.building.fit.width||10)*.12));})();let me=null,meRing=null,meTex={},meTick=0;
 function ringTexture(hex='#ff427b'){const c=document.createElement('canvas');const n=parseInt(hex.slice(1),16),R=n>>16&255,G=n>>8&255,B=n&255,rgba=a=>`rgba(${R},${G},${B},${a})`;c.width=c.height=256;const g=c.getContext('2d');
  const gr=g.createRadialGradient(128,128,20,128,128,128);gr.addColorStop(0,rgba(.55));gr.addColorStop(.55,rgba(.22));gr.addColorStop(1,rgba(0));g.fillStyle=gr;g.fillRect(0,0,256,256);
  g.beginPath();g.arc(128,128,46,0,Math.PI*2);g.lineWidth=10;g.strokeStyle='rgba(255,255,255,.95)';g.stroke();g.beginPath();g.arc(128,128,38,0,Math.PI*2);g.fillStyle=rgba(.95);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
 function dotTexture(hex='#ff427b'){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const n=parseInt(hex.slice(1),16),R=n>>16&255,G=n>>8&255,B=n&255;
  const mix=(a,f)=>Math.round(a+(255-a)*f),lt=`rgb(${mix(R,.55)},${mix(G,.55)},${mix(B,.55)})`,dk=`rgb(${Math.round(R*.85)},${Math.round(G*.85)},${Math.round(B*.85)})`;
  g.shadowColor='rgba(13,18,28,.28)';g.shadowBlur=22;g.shadowOffsetY=8;g.beginPath();g.arc(128,120,78,0,Math.PI*2);g.fillStyle='#fff';g.fill();g.shadowColor='transparent';
  const gr=g.createLinearGradient(70,62,186,178);gr.addColorStop(0,lt);gr.addColorStop(.55,hex);gr.addColorStop(1,dk);g.beginPath();g.arc(128,120,64,0,Math.PI*2);g.fillStyle=gr;g.fill();
  const hl=g.createRadialGradient(104,94,4,104,94,46);hl.addColorStop(0,'rgba(255,255,255,.55)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.beginPath();g.arc(128,120,64,0,Math.PI*2);g.fill();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}
 let meDot=null;
 let meFrames=1,meFrame=-1;function setMe({img3d,img2d,color,frames=1}){meFrames=frames;if(!meDot){meDot=new THREE.Sprite(new THREE.SpriteMaterial({map:dotTexture(color),transparent:true,toneMapped:false,depthWrite:false}));meDot.center.set(.5,.5);meDot.renderOrder=41;meDot.visible=false;overlay.add(meDot);}else{meDot.material.map=dotTexture(color);meDot.material.needsUpdate=true;}const L=new THREE.TextureLoader();let n=0;const done=()=>{if(++n<2)return;
   if(!me){me=new THREE.Sprite(new THREE.SpriteMaterial({map:meTex['3d'],transparent:true,toneMapped:false,depthWrite:false}));me.center.set(.5,0);me.renderOrder=40;overlay.add(me);
    meRing=new THREE.Mesh(new THREE.CircleGeometry(1,48),new THREE.MeshBasicMaterial({map:ringTexture(color),transparent:true,depthWrite:false,toneMapped:false}));meRing.rotation.x=-Math.PI/2;meRing.position.copy(ME_POS).setY(.12);meRing.renderOrder=39;scene.add(meRing);}
   syncMe();dirty=6;};
  for(const [k,u] of [['3d',img3d],['2d',img2d]])L.load(u,t=>{t.colorSpace=THREE.SRGBColorSpace;if(meFrames>1){t.repeat.set(1/meFrames,1);t.offset.set(Math.floor(meFrames/2)/meFrames,0);t.wrapS=THREE.ClampToEdgeWrapping;}t.anisotropy=renderer.capabilities.getMaxAnisotropy();t.generateMipmaps=true;meTex[k]=t;done();},undefined,()=>done());}
 function syncMe(){if(!me)return;const t=meTex['2d']||meTex['3d'];if(me.material.map!==t){me.material.map=t;me.material.needsUpdate=true;}}
 function animateMe(now){if(!me)return;const t=now/1000,dist=camera.position.distanceTo(controls.target);
  const k=is2D?THREE.MathUtils.clamp(dist/160,.55,2.6)*1.15:1.1, // 3D: 실제 크기 고정 → 지도를 확대·축소하면 캐릭터도 건물과 같이 커지고 작아짐
  img=me.material.map&&me.material.map.image,ar=img?img.height/(img.width/meFrames):1;
  if(meFrames>1){const f=Math.floor(meFrames/2);if(f!==meFrame){meFrame=f;for(const tx of Object.values(meTex))tx.offset.x=f/meFrames;}}
  if(is2D){ // 2D(위에서 내려다봄): 떠 있지 않고 링 위에 납작한 위치 표시처럼
   me.visible=false;if(meDot){meDot.visible=true;meDot.scale.set(2.6*k,2.6*k,1);meDot.position.copy(ME_POS).setY(.4);}meRing.scale.setScalar(3.1*k*(1+.05*Math.sin(t*2.2)));}
  else{me.visible=false;/* 3D: 캐릭터 없이 바닥 그림자(링)만으로 내 위치 표시 */if(meDot)meDot.visible=false;me.center.set(.5,0);me.scale.set(5.6*k,5.6*k*ar,1);me.material.rotation=0;
   me.position.copy(ME_POS).setY(1.7*k+Math.sin(t*2.2)*.45*k);meRing.scale.setScalar(2.9*k*(1+.08*Math.sin(t*2.2)));}
  if(now-meTick>30){meTick=now;dirty=Math.max(dirty,1);}}
 function rectOf(id){const sh=shops.get(id);if(!sh)return null;const b=new THREE.Box3().setFromObject(sh.root),r=renderer.domElement.getBoundingClientRect();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){const v=new THREE.Vector3(x,y,z).project(camera);const px=(v.x+1)/2*r.width,py=(1-v.y)/2*r.height;x0=Math.min(x0,px);x1=Math.max(x1,px);y0=Math.min(y0,py);y1=Math.max(y1,py);}
  return {x:x0,y:y0,w:x1-x0,h:y1-y0};}
 const api={
  rectOf,whiteNear(id,box={x:30,y:180,w:340,h:520}){const c=shops.get(id);if(!c)return null;let best=null,bd=1e9;for(const [k,sh] of shops){if(k===id||!sh.white||!sh.root.visible)continue;const r=rectOf(k);if(!r)continue;const cx=r.x+r.w/2,cy=r.y+r.h/2;if(cx<box.x||cx>box.x+box.w||cy<box.y||cy>box.y+box.h)continue;const d=sh.root.position.distanceTo(c.root.position);if(d<bd){bd=d;best=k;}}return best;},
  renderer,scene,camera,controls,shops,LOOK,
  onPick:null,
  recolor(id,color){const s=shops.get(id);if(!s)return;const white=color.toUpperCase()==='#FFFFFF';if(s.white!==white){s.white=white;fogDirty=true;s.syGoal=s.sy0*(white?s.hk.plain:s.hk.info);}const e=color.toUpperCase()==='#FFFFFF'?0:emphasisFor(s.building);const c=vivid(color,e);recolorBuilding(s.model,c);glossy(s.model);applyGlow(s.model,e);setPin(id,c);setStar(id,e>=.999&&!s.pin?.userData.filtered);dirty=4;},
  setFiltered(id,filtered){const s=shops.get(id);if(s?.pin)s.pin.userData.filtered=filtered;if(s?.star&&filtered)s.star.visible=false;dirty=4;},
  /** Fly to a store building and keep it visible above the bottom sheet (sheetPx = sheet height). */
  focusBuilding(id,{sheetPx=0,topPx=0}={}){
   const s=shops.get(id);if(!s)return;selected=id;
   const h=container.clientHeight,distance=THREE.MathUtils.clamp(s.height*3.6+38,55,115);
   viewShiftGoal=Math.max(0,(sheetPx-topPx)/2);
   flyTo({target:s.root.position.clone().setY(s.height*.42),distance,polar:is2D?.05:.8});
   focusGoal.band=.1;bounce={root:s.root,start:performance.now()+500};dirty=10;
  },
  clearFocus(){selected=null;viewShiftGoal=0;focusGoal={y:.52,band:.2};dirty=6;},
  setSheetShift(sheetPx,topPx=0){if(selected)viewShiftGoal=Math.max(0,(sheetPx-topPx)/2);},
  setView(mode){is2D=mode==='2d';syncMe();const s=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
   controls.maxPolarAngle=flat?1.48:is2D?.06:1.08;
   // 2D pulls back to show the whole neighbourhood; going back to 3D returns to the previous distance.
   if(is2D)radius3D=s.radius;const distance=is2D?THREE.MathUtils.clamp(s.radius*1.8,320,560):(radius3D??s.radius);
   flyTo({target:controls.target.clone(),distance,polar:is2D?.04:.9,azimuth:is2D?0:s.theta},700);
   if(pinStyle==='figma')shops.forEach((sh,id)=>{if(sh.pin)setPin(id,sh.pin.userData.color);});dirty=6;}, // 2D uses the round pin
  saveStartView,
  resetStartView(){localStorage.removeItem('zeroTown.startView');},
  setMe,
  focusMe(){selected=null;viewShiftGoal=0;focusGoal={y:.52,band:.2};const s=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));flyTo({target:ME_POS.clone(),distance:is2D?340:130,polar:is2D?.04:.78,azimuth:is2D?0:s.theta},800);},
  /** 매장 정면이 보이게: 건물 앞쪽(+Z를 건물 각도만큼 돌린 방향)에서 살짝 비스듬히 */
  focusFront(id,{sheetPx=0,topPx=0,turn=0}={}){const s=shops.get(id);if(!s)return;selected=id;
   const distance=THREE.MathUtils.clamp(s.height*2.2+34,46,92);viewShiftGoal=Math.max(0,(sheetPx-topPx)/2);
   flyTo({target:s.root.position.clone().setY(s.height*.48),distance,polar:.98,azimuth:s.root.rotation.y+turn},900);focusGoal.band=.1;dirty=10;},
  buildingAngle(id){const s=shops.get(id);return s?s.root.rotation.y:null;},
  recenter(){selected=null;viewShiftGoal=0;focusGoal={y:.52,band:.2};flyTo({...START,polar:is2D?.04:START.polar});},
  get view(){return is2D?'2d':'3d';},
  screenOfBuilding(id){const s=shops.get(id);return s?screenOf(tmp.copy(s.root.position).setY(s.height)):null;},
  invalidate(){dirty=6;},
  /** Show / hide the ground fog (also: press F on the map). */
  setFog(on){fogLayers.visible=on&&!flat;fogDirty=true;dirty=4;},
  get fog(){return fogLayers.visible;},
  get pinStyle(){return pinStyle;},
  setPinStyle(style){if(!PIN_STYLES.includes(style))return;pinStyle=style;shops.forEach((s,id)=>setPin(id,s.pin?.userData.color||'#FFFFFF'));dirty=6;},
 };
 return api;
}

// ─────────────────────────── ground cloud shaders ───────────────────────────
// Shared mask lookup: world xz → fog mask (1 = around no-info stores, 0 = near info stores / far away).
const MASK_GLSL=`uniform sampler2D mask;uniform float uHalf;
float maskAt(vec2 xz){return texture2D(mask,vec2((xz.x+uHalf)/(2.*uHalf),1.-(xz.y+uHalf)/(2.*uHalf))).a;}`;
// Flat mist under the clouds (shade colour, very faint, drifting noise).
const FOG_VERT=`varying vec2 vXZ;
void main(){vec4 w=modelMatrix*vec4(position,1.);vXZ=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const FOG_FRAG=`${MASK_GLSL}uniform float time,layer,haze;uniform vec3 shade;varying vec2 vXZ;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 float m=maskAt(vXZ);if(m<.003||haze<=0.)discard;
 vec2 q=vXZ*.05+vec2(time*.03,time*.018)+layer*3.1;
 float a=smoothstep(.1,.75,m*(.55+.7*fbm(q)))*haze*(1.-layer*.5);
 if(a<.004)discard;
 gl_FragColor=vec4(shade,a);
 #include <colorspace_fragment>
}`;
// Cloud puffs: billboards facing the camera. Size and opacity follow the mask, so puffs shrink and
// fade over empty land and vanish near stores with info. Edges are lumpy; tops lit, undersides shaded.
const PUFF_VERT=`${MASK_GLSL}attribute vec3 aPos;attribute float aSize,aPhase;uniform float time;
varying vec2 vUv;varying float vA,vPhase;
void main(){
 vA=smoothstep(.04,.55,maskAt(aPos.xz));vPhase=aPhase;vUv=uv;
 if(vA<.01){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec3 c=aPos;c.y+=sin(time*.55+aPhase)*.25;c.x+=sin(time*.13+aPhase)*.6;c.z+=cos(time*.11+aPhase*1.3)*.5;
 float s=aSize*(.5+.5*vA)*(1.+.05*sin(time*.7+aPhase*1.7));
 vec4 mv=viewMatrix*vec4(c,1.);mv.xy+=position.xy*s;gl_Position=projectionMatrix*mv;
}`;
const PUFF_FRAG=`uniform vec3 color,shade;uniform float opacity,time;varying vec2 vUv;varying float vA,vPhase;
void main(){
 vec2 p=vUv*2.-1.;float ang=atan(p.y,p.x);
 float r=length(p)+.07*sin(ang*5.+vPhase*3.)+.04*sin(ang*9.-vPhase*2.+time*.25);
 float a=smoothstep(1.,.7,r)*smoothstep(-.95,-.25,p.y)*vA*opacity;   // soft lumpy edge, bottom melts into the ground
 if(a<.004)discard;
 float nz=sqrt(max(0.,1.-dot(p,p)));
 float light=clamp(.45+.55*p.y+.3*nz,0.,1.);                         // lit from above, like a cumulus
 gl_FragColor=vec4(mix(shade,color,smoothstep(.2,.95,light)),a);
 #include <colorspace_fragment>
}`;

// ─────────────────────────── helpers ───────────────────────────
function toShape(rings){
 const outer=rings[0];if(!outer||outer.length<4)return null;
 const pts=r=>r.slice(0,-1).map(([x,z])=>new THREE.Vector2(x,-z));
 const shape=new THREE.Shape(pts(outer));for(const hole of rings.slice(1))if(hole.length>=4)shape.holes.push(new THREE.Path(pts(hole)));
 return shape;
}
function neighbourHeight(b){
 // Mapbox's default 3m means "unknown": give unknown buildings 2–3 calm storeys.
 let n=0;for(const c of b.id)n=(n*31+c.charCodeAt(0))>>>0;
 // Kept low on purpose: unrelated buildings give context but must not compete with the shops.
 const h=b.h<=3?2.6+(n%3)*.6:b.h*.35;return Math.min(h,4.6);
}
function paintGround(town,HALF,S=4096,flat=false){
 const k=S/(HALF*2),cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d');
 const P=([x,z])=>[(x+HALF)*k,(z+HALF)*k];
 const poly=rings=>{g.beginPath();for(const r of rings){r.forEach((p,i)=>{const [x,y]=P(p);i?g.lineTo(x,y):g.moveTo(x,y);});g.closePath();}};
 const line=pts=>{g.beginPath();pts.forEach((p,i)=>{const [x,y]=P(p);i?g.lineTo(x,y):g.moveTo(x,y);});};
 g.fillStyle=LOOK.ground;g.fillRect(0,0,S,S);
 g.fillStyle=LOOK.park;for(const p of town.parks){poly(p.r);g.fill('evenodd');}
 g.fillStyle=LOOK.water;for(const w of town.water){poly(w.r);g.fill('evenodd');}
 // baked soft ambient shading around every building
 // (drawn once on a small canvas, blurred once while scaling up — fast)
 const A=1024,ka=A/(HALF*2),ao=document.createElement('canvas');ao.width=ao.height=A;const ga=ao.getContext('2d');
 ga.fillStyle=`rgba(96,84,130,${LOOK.aoStrength})`;
 for(const b of town.buildings){if(LOOK.flatNeighbours&&!b.store||b.store&&!LOOK.storeSlab)continue;ga.beginPath();for(const r of b.r){r.forEach(([x,z],i)=>{const X=(x+HALF)*ka,Y=(z+HALF)*ka;i?ga.lineTo(X,Y):ga.moveTo(X,Y);});ga.closePath();}ga.fill('evenodd');}
 if(!flat){g.save();g.filter=`blur(${Math.max(2,Math.round(2.2*k))}px)`;g.drawImage(ao,0,0,S,S);g.restore();} // flat map: no building shading
 g.lineJoin=g.lineCap='round';
 // unrelated buildings: flat 2D plots with a thin outline, no shadow (shop footprints are skipped: the models stand there)
 if(!flat&&LOOK.neighbours&&LOOK.flatNeighbours){
  g.fillStyle=LOOK.neighbour;g.strokeStyle=LOOK.neighbourLine;g.lineWidth=LOOK.neighbourLineWidth*k;
  for(const b of town.buildings){if(b.store)continue;poly(b.r);g.fill('evenodd');g.stroke();} // store footprints are skipped: the 3D shop model stands there (its grey plot did not match the model's shape)
 }
 const roads=town.roads.filter(r=>ROAD_HALF[r.c]),paths=town.roads.filter(r=>r.c==='path');
 g.strokeStyle=LOOK.path;for(const r of paths){g.lineWidth=1.6*k;line(r.p);g.stroke();}
 g.strokeStyle=LOOK.kerb;for(const r of roads){g.lineWidth=(ROAD_HALF[r.c]*2+Math.min(1.1,ROAD_HALF[r.c]*.4))*k;line(r.p);g.stroke();}
 g.strokeStyle=LOOK.road;for(const r of roads){g.lineWidth=ROAD_HALF[r.c]*2*k;line(r.p);g.stroke();}
 // soft dashed centre line on bigger roads only
 g.setLineDash([3*k,4*k]);g.strokeStyle='rgba(255,255,255,.75)';
 for(const r of roads)if(ROAD_HALF[r.c]>=5){g.lineWidth=.35*k;line(r.p);g.stroke();}
 g.setLineDash([]);
 // fade the outer edge into the background so the town floats like a miniature
 const edge=g.createRadialGradient(S/2,S/2,S*.36,S/2,S/2,S*.52);edge.addColorStop(0,LOOK.background+'00');edge.addColorStop(1,LOOK.background);
 g.fillStyle=edge;g.fillRect(0,0,S,S);
 const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex;
}
// Golden-hour grade (display space): warm gain, peach highlights, lilac shadows, warm soft edges.
const WarmGrade={
 uniforms:{tDiffuse:{value:null},warmth:{value:.5}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float warmth;varying vec2 vUv;
 void main(){vec4 t=texture2D(tDiffuse,vUv);vec3 c=t.rgb;float l=dot(c,vec3(.299,.587,.114));
  vec3 split=mix(vec3(.975,.965,1.015),vec3(1.025,1.0,.955),smoothstep(.3,.9,l));
  c=mix(c,c*split+vec3(.01,.005,0.),warmth);
  vec2 d=vUv-.5;c=mix(c,c*vec3(1.015,.975,.94),warmth*smoothstep(.15,.5,dot(d,d))*.5);
  gl_FragColor=vec4(c,t.a);}`,
};
const TiltShift={
 uniforms:{tDiffuse:{value:null},resolution:{value:new THREE.Vector2(1,1)},direction:{value:new THREE.Vector2(1,0)},focusY:{value:.52},band:{value:.2},amount:{value:2.5}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 resolution,direction;uniform float focusY,band,amount;varying vec2 vUv;
 void main(){float d=abs((1.-vUv.y)-focusY);float b=smoothstep(band,band+.38,d)*amount;
  if(b<.05){gl_FragColor=texture2D(tDiffuse,vUv);return;}
  vec2 st=direction*b/resolution;vec4 c=texture2D(tDiffuse,vUv)*.227;
  c+=(texture2D(tDiffuse,vUv+st*1.38)+texture2D(tDiffuse,vUv-st*1.38))*.316;
  c+=(texture2D(tDiffuse,vUv+st*3.23)+texture2D(tDiffuse,vUv-st*3.23))*.07;
  gl_FragColor=c;}`,
};
