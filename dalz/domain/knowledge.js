import {mockInformationFor} from './mock-information.js';
// Sweetener colours come from the catalogue (domain/sweeteners.js): one colour per type —
// 당알코올 pink · 희소당 yellow · 천연 감미료 mint · 합성 감미료 purple. A store is coloured by the type of its sweetener.
import {CATALOG,TYPE_COLORS} from './sweeteners.js?v=2';
export const SWEETENER_GROUP_COLORS=TYPE_COLORS;
// Sweeteners that have (demo) store data on the map — a subset of the catalogue covering all four types.
const MAP_SWEETENERS=['erythritol','maltitol','xylitol','allulose','d_ribose','d_xylose','stevia','licorice','sucralose','aspartame','acesulfame_potassium'];
export const SWEETENERS=Object.freeze(Object.fromEntries(MAP_SWEETENERS.map(id=>{const c=CATALOG[id];
 // Stores with ≥60% information show the full colour; below 60% a light tint (see businessColor).
 return [id,Object.freeze({name:c.name,group:c.type,color:c.color,placeholder:true})];})));
export const isHttpURL=value=>{try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)&&Boolean(url.hostname);}catch{return false;}};
export const QUALITY_CONFIG={recheckAfterDays:180,completenessWeights:{product:25,ingredients:25,source:25,coverage:25}};
export const REAL_MESSAGES=[
 '아직 아무도 이 매장의 감미료 정보를 확인하지 않았어요.','첫 번째 정보가 발견됐어요!','조금씩 정보가 모이고 있어요.',
 '아직 모르는 게 많지만, 윤곽이 드러나고 있어요.','매장 정보가 조금씩 채워지고 있어요.','필요한 정보의 절반이 모였어요!',
 '꽤 많은 정보를 발견했어요.','매장 정보가 점점 선명해지고 있어요.','대부분의 정보가 채워졌어요.',
 '거의 다 왔어요! 확인할 정보가 조금 남았어요.','필요한 정보 항목이 모두 채워졌어요!',
];
export const realProgressMessage=n=>REAL_MESSAGES[Math.floor(Math.max(0,Math.min(100,Number(n)||0))/10)];
export function businessKnowledge(business,dataset,config=QUALITY_CONFIG){
 const products=(dataset.products||[]).filter(p=>p.businessId===business.id&&typeof p.name==='string'&&p.name.trim());
 const ids=new Set(products.map(p=>p.id)),sources=new Map((dataset.sources||[]).map(s=>[s.id,s]));
 const records=(dataset.ingredientRecords||[]).filter(r=>r.businessId===business.id&&ids.has(r.productId));
 const validSource=r=>{const s=sources.get(r.sourceId);return s&&s.kind!=='official_business_directory'&&(s.attachmentId||isHttpURL(s.url)||s.citation?.trim());};
 const ingredient=r=>['contains','does_not_contain'].includes(r.assertion)&&Array.isArray(r.sweetenerIds)&&r.sweetenerIds.length&&r.sweetenerIds.every(id=>SWEETENERS[id]);
 const evidence=records.filter(r=>ingredient(r)&&validSource(r));
 const fields={product:products.length>0,ingredients:records.some(ingredient),source:records.some(validSource),coverage:Math.max(0,...records.filter(r=>r.coverage&&['sample','all_relevant_products'].includes(r.coverage.scope)&&Number.isInteger(r.coverage.totalRelevantCount)&&r.coverage.totalRelevantCount>0&&Number.isInteger(r.coverage.documentedCount)&&r.coverage.documentedCount>=0&&r.coverage.documentedCount<=r.coverage.totalRelevantCount).map(r=>r.coverage.documentedCount/r.coverage.totalRelevantCount))};
 const weights=config.completenessWeights,total=Object.values(weights).reduce((a,b)=>a+b,0);
 const completeness=total?Math.round(Object.entries(weights).reduce((sum,[key,w])=>sum+Number(fields[key]||0)*w,0)/total*100):0;
 const verified=r=>(dataset.verificationRecords||[]).some(v=>v.informationRecordId===r.id&&v.status==='verified'&&Number.isFinite(Date.parse(v.checkedAt))&&v.verifierKind==='independent');
 const sweeteners=[...new Set(evidence.filter(r=>r.assertion==='contains').flatMap(r=>r.sweetenerIds))];
 const mock=mockInformationFor(business,dataset);
 return{products,records,evidence,sweeteners:mock?mock.sweetenerIds:sweeteners,fields,completeness:mock?mock.completeness:completeness,verified,mock,sourceFor:r=>sources.get(r.sourceId)};
}
export function decorateBusiness(business,dataset){
 const k=businessKnowledge(business,dataset),ids=new Set(k.records.map(r=>r.id));
 const dates=(dataset.verificationRecords||[]).filter(v=>ids.has(v.informationRecordId)&&v.status==='verified'&&v.verifierKind==='independent'&&Number.isFinite(Date.parse(v.checkedAt))).map(v=>v.checkedAt).sort();
 return{...business,completeness:k.completeness,isMockData:Boolean(k.mock),prototypeContributionStatus:k.mock?.contributionStatus||null,verificationStatus:business.verificationStatus==='needs_rechecking'?'needs_rechecking':k.records.length?k.evidence.length&&k.evidence.every(k.verified)?'verified':'awaiting_verification':business.verificationStatus||'not_submitted',lastCheckedAt:dates.at(-1)||business.lastCheckedAt||null};
}
export function sweetenerMatch(business,selected,dataset){
 if(!selected)return 'all';const k=businessKnowledge(business,dataset);
 if(k.mock?.sweetenerIds.includes(selected))return 'mock_match';
 const contains=k.evidence.filter(r=>r.assertion==='contains'&&r.sweetenerIds.includes(selected));
 if(contains.some(k.verified))return 'confirmed_match';if(contains.length)return 'reported_match';
 const negative=k.evidence.find(r=>r.assertion==='does_not_contain'&&r.sweetenerIds.includes(selected)&&k.verified(r)&&r.coverage?.scope==='all_relevant_products'&&Number.isInteger(r.coverage.totalRelevantCount)&&r.coverage.totalRelevantCount>0&&Number.isInteger(r.coverage.documentedCount)&&r.coverage.documentedCount===r.coverage.totalRelevantCount);
 return negative?'confirmed_nonmatch':'unknown';
}
export const LIGHT_BELOW=60,LIGHT_TINT=.30; // completeness threshold (%) and tint strength for the light step
export function businessColor(business,selected,dataset,{full=false}={}){ // full: always the 100% colour (map pins), never the light tint
 const k=businessKnowledge(business,dataset);
 const hues=selected?(SWEETENERS[selected]&&k.sweeteners.includes(selected)?[SWEETENERS[selected].color]:[]):k.mock?k.sweeteners.map(id=>SWEETENERS[id].color):[];
 if(!hues.length)return '#FFFFFF';
 // Main (first-listed) sweetener only, so every store is exactly one palette colour.
 // Two steps: ≥60% info = full colour; <60% = light tint (35% colour over white, like "low opacity").
 const hex=hues[0],t=full||k.completeness>=LIGHT_BELOW?1:LIGHT_TINT;
 return '#'+[1,3,5].map(i=>Math.round(255+(parseInt(hex.slice(i,i+2),16)-255)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
}
export function buildingColor(businesses,selected,dataset){
 const colors=businesses.map(b=>businessColor(b,selected,dataset));
 if(!colors.length)return '#FFFFFF';
 if(colors.every(c=>c===colors[0]))return colors[0];
 // Demo-only shared-building summary: equal tenant tint blend, including white
 // unknown tenants. No real tenant's claim is assigned to its neighbors.
 if(!businesses.some(b=>businessKnowledge(b,dataset).mock))return '#FFFFFF';
 return '#'+[1,3,5].map(i=>Math.round(colors.reduce((n,c)=>n+parseInt(c.slice(i,i+2),16),0)/colors.length).toString(16).padStart(2,'0')).join('').toUpperCase();
}
export function freshness(business,now=new Date(),config=QUALITY_CONFIG){
 const date=Date.parse(business.lastCheckedAt||'');
 return{lastCheckedAt:business.lastCheckedAt||null,recheckEligible:Boolean(business.changeReported)||Number.isFinite(date)&&(now-date)>config.recheckAfterDays*86400000,verificationStatus:business.verificationStatus||'not_submitted'};
}
export function zeroSpecialtyVerified(business,dataset){
 return (business.zeroSpecialtyEvidence||[]).some(e=>{
  const source=(dataset.sources||[]).find(s=>s.id===e.sourceId&&s.kind!=='official_business_directory'&&(s.attachmentId||isHttpURL(s.url)));
  return source&&e.verificationStatus==='verified'&&(dataset.verificationRecords||[]).some(v=>v.id===e.verificationRecordId&&v.subjectKind==='zero_specialty'&&v.subjectBusinessId===business.id&&v.sourceId===e.sourceId&&v.status==='verified'&&v.verifierKind==='independent'&&Number.isFinite(Date.parse(v.checkedAt)));
 });
}
export function filterRealBusinesses(businesses,{category='all',query='',sweetener='',match='all'}={},dataset){
 const q=query.trim().toLowerCase();
 return businesses.filter(b=>{
  const k=businessKnowledge(b,dataset),zero=zeroSpecialtyVerified(b,dataset);
  if(category==='zero'?!zero:category==='mine'?k.completeness<60:category!=='all'&&b.category!==category)return false;
  const status=sweetenerMatch(b,sweetener,dataset);if(sweetener&&match!=='all'&&status!==match)return false;
  const text=[b.name,b.branchName,b.category,({cafe:'카페',restaurant:'식당',convenience:'편의점',bakery:'베이커리 디저트'})[b.category],...k.products.map(p=>p.name),...k.sweeteners.map(id=>SWEETENERS[id]?.name)].filter(Boolean).join(' ').toLowerCase();
  return !q||text.includes(q);
 });
}
