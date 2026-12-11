import * as THREE from 'three';
// Decorative pastel "lollipop" trees + soft contact shadows for pages 07/08.
// Trees carry no store information and are never pickable.

// Soft rounded-rectangle shadow texture (pure data, so it also works in tests).
let shadowTexture;
export function softShadowTexture(){
 if(shadowTexture)return shadowTexture;
 const size=64,data=new Uint8Array(size*size*4),m=.17; // m = soft edge width (fraction of plane)
 const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=(x+.5)/size,v=(y+.5)/size,dx=Math.max(m-u,0,u-(1-m)),dy=Math.max(m-v,0,v-(1-m));
  const a=1-smooth(Math.hypot(dx,dy)/m),i=(y*size+x)*4;
  data[i]=data[i+1]=data[i+2]=255;data[i+3]=Math.round(255*Math.pow(a,1.4));
 }
 shadowTexture=new THREE.DataTexture(data,size,size);shadowTexture.needsUpdate=true;
 return shadowTexture;
}
export function softShadowMaterial(opacity=.26){
 return new THREE.MeshBasicMaterial({color:'#6E6690',map:softShadowTexture(),transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
}
// Flat shadow plane lying on the ground (local XZ), slightly larger than w×d.
export function contactShadow(width,depth,material){
 const mesh=new THREE.Mesh(new THREE.PlaneGeometry(width,depth),material);
 mesh.rotation.x=-Math.PI/2;mesh.position.y=.04;mesh.renderOrder=-1;mesh.userData.decor=true;return mesh;
}

const TREE_SCALE=1.6; // overall tree size (1 = ~5m tall)
const LEAF_COLORS=['#B7DDB0','#A8DCC6','#C6E4AE','#B4D9BE'];
export function createTrees(trees,frame,elevation=()=>0){
 const group=new THREE.Group();group.name='decor-trees';group.userData.decor=true;
 const count=trees.length;if(!count)return group;
 const canopy=new THREE.InstancedMesh(new THREE.SphereGeometry(1.3,18,14),new THREE.MeshStandardMaterial({color:'#FFFFFF',roughness:.9}),count);
 const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.22,1.7,8),new THREE.MeshStandardMaterial({color:'#DCC2A8',roughness:.9}),count);
 const shadow=new THREE.InstancedMesh(new THREE.PlaneGeometry(3.6,3.6),softShadowMaterial(.22),count);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),flat=new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI/2,0,0)),color=new THREE.Color();
 trees.forEach((tree,i)=>{
  const p=frame.position(tree.coordinates,elevation(tree.coordinates)),s=(tree.scale||1)*TREE_SCALE,tall=tree.variant===1?1.25:1.05;
  trunk.setMatrixAt(i,m.compose(new THREE.Vector3(p.x,p.y+.85*s,p.z),q,new THREE.Vector3(s,s,s)));
  canopy.setMatrixAt(i,m.compose(new THREE.Vector3(p.x,p.y+(1.7+1.2*tall)*s,p.z),q,new THREE.Vector3(s,s*tall,s)));
  shadow.setMatrixAt(i,m.compose(new THREE.Vector3(p.x+.5*s,p.y+.04,p.z-.3*s),flat,new THREE.Vector3(s,s,1)));
  canopy.setColorAt(i,color.set(LEAF_COLORS[tree.variant%LEAF_COLORS.length]));
 });
 shadow.renderOrder=-1;
 for(const mesh of [shadow,trunk,canopy]){mesh.userData.decor=true;mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();group.add(mesh);}
 canopy.instanceColor.needsUpdate=true;
 return group;
}
