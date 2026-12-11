// Development-only simulation. Imported businesses and curated evidence stay untouched.
export const MOCK_INFORMATION_DENSITY = 0.25;
export const MOCK_INFORMATION_SEED = 'zero-map-early-stage-v1';
export const MOCK_COMPLETENESS_BANDS = [
 {min:10,max:25,weight:0.40}, {min:26,max:50,weight:0.28},
 {min:51,max:75,weight:0.20}, {min:76,max:99,weight:0.05},
 {min:100,max:100,weight:0.07}, // fully documented demo stores (≈4 of 60)
];
// Demo only: weights are balanced per dropdown group (≈¼ each) so the map shows all four colours.
export const MOCK_SWEETENER_WEIGHTS = {
 erythritol:0.10,maltitol:0.08,xylitol:0.07,                                    // 당알코올 (pink)
 allulose:0.13,d_ribose:0.06,d_xylose:0.06,                                     // 희소당 (yellow)
 stevia:0.17,licorice:0.08,                                                     // 천연 감미료 (mint)
 sucralose:0.09,aspartame:0.09,acesulfame_potassium:0.07,                       // 합성 감미료 (purple)
};
function random(seed){
 let state=2166136261;
 for(const c of seed)state=Math.imul(state^c.charCodeAt(0),16777619);
 return()=>{state+=0x6D2B79F5;let n=state;n=Math.imul(n^n>>>15,n|1);n^=n+Math.imul(n^n>>>7,n|61);return((n^n>>>14)>>>0)/4294967296;};
}
function shuffle(items,rng){
 for(let i=items.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[items[i],items[j]]=[items[j],items[i]];}return items;
}
function weightedSweetener(rng,excluded){
 const entries=Object.entries(MOCK_SWEETENER_WEIGHTS).filter(([id])=>id!==excluded);
 let value=rng()*entries.reduce((n,[,w])=>n+w,0);
 for(const [id,w]of entries){value-=w;if(value<0)return id;}return entries.at(-1)[0];
}
// soloBusinessIds (optional): stores that are the only tenant of their matched
// building. 100% demo slots are given to these stores so their building shows
// the full, darkest shade of a single sweetener colour (no tenant blending).
// Convenience stores always get demo information: chain products (zero drinks, snacks) list their sweeteners
// publicly, so in the real service these stores fill up fast. Still demo data until real sources are added.
export const MOCK_ALWAYS_CATEGORIES={convenience:{min:55,max:92,sweeteners:{sucralose:.24,acesulfame_potassium:.16,erythritol:.18,allulose:.16,stevia:.1,aspartame:.08,d_xylose:.08}}};
export function createMockInformation(businesses,{density=MOCK_INFORMATION_DENSITY,seed=MOCK_INFORMATION_SEED,soloBusinessIds=null,always=MOCK_ALWAYS_CATEGORIES}={}){
 if(!Number.isFinite(density)||density<0||density>1)throw Error('Mock information density must be between 0 and 1.');
 // Weighted sampling without replacement: randomized identities, fixed weighted
 // quotas keep a small dataset predominantly white rather than relying on chance.
 const rng=random(seed),ids=shuffle([...new Set(businesses.map(b=>b.id))].sort(),rng);
 const count=Math.round(ids.length*density),counts=MOCK_COMPLETENESS_BANDS.map(b=>Math.floor(count*b.weight));
 const remainderOrder=MOCK_COMPLETENESS_BANDS.map((b,i)=>({i,remainder:count*b.weight-counts[i]})).sort((a,b)=>b.remainder-a.remainder||a.i-b.i);
 let remaining=count-counts.reduce((a,b)=>a+b,0);
 for(let i=0;i<remaining;i++)counts[remainderOrder[i].i]++;
 const bands=shuffle(counts.flatMap((n,i)=>Array(n).fill(i)),rng);
 const chosen=ids.slice(0,count);
 if(soloBusinessIds){
  const solo=new Set(soloBusinessIds),full=i=>MOCK_COMPLETENESS_BANDS[bands[i]].min===100;
  for(let i=0;i<count;i++){
   if(!full(i)||solo.has(chosen[i]))continue;
   const j=chosen.findIndex((id,k)=>!full(k)&&solo.has(id));
   if(j>=0)[chosen[i],chosen[j]]=[chosen[j],chosen[i]];
  }
 }
 const records=chosen.map((businessId,i)=>{
  const local=random(`${seed}:${businessId}`),band=MOCK_COMPLETENESS_BANDS[bands[i]];
  const sweetenerIds=[weightedSweetener(local)];if(local()<0.18&&band.min<100)sweetenerIds.push(weightedSweetener(local,sweetenerIds[0])); // 100% stores keep one pure hue
  return{id:`mock-information:${businessId}`,businessId,isMockData:true,
   completeness:band.min+Math.floor(local()*(band.max-band.min+1)),sweetenerIds,
   contributionStatus:'mock_submitted',verificationStatus:'not_verified'};
 });
 const taken=new Set(chosen);
 for(const b of businesses){const rule=always?.[b.category];if(!rule)continue;
  const local=random(`${seed}:always:${b.id}`),pickFrom=(ex)=>{const e=Object.entries(rule.sweeteners).filter(([id])=>id!==ex);let v=local()*e.reduce((n,[,w])=>n+w,0);for(const [id,w]of e){v-=w;if(v<0)return id;}return e.at(-1)[0];};
  const level=rule.min+Math.floor(local()*(rule.max-rule.min+1));
  if(taken.has(b.id)){const r=records.find(x=>x.businessId===b.id);if(r&&r.completeness<rule.min)r.completeness=level;continue;} // already sampled → at least well documented
  taken.add(b.id);
  const sweetenerIds=[pickFrom()];if(local()<.45)sweetenerIds.push(pickFrom(sweetenerIds[0])); // many convenience products mix two sweeteners
  records.push({id:`mock-information:${b.id}`,businessId:b.id,isMockData:true,completeness:level,sweetenerIds,
   contributionStatus:'mock_submitted',verificationStatus:'not_verified'});}
 return{seed,density,isMockData:true,records:records.sort((a,b)=>a.businessId.localeCompare(b.businessId))};
}
export function mockInformationFor(business,dataset){
 // Real records take precedence. Mock values never masquerade as evidence.
 if((dataset.ingredientRecords||[]).some(r=>r.businessId===business.id)||(dataset.products||[]).some(p=>p.businessId===business.id))return null;
 return dataset.mockInformation?.records.find(r=>r.businessId===business.id&&r.isMockData===true)||null;
}
