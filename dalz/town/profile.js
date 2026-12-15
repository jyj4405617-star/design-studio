// "내 기준" profile — written by the onboarding (town/onboarding.html), read by the map (town/ui.js · main.js).
// Stored only in this browser (localStorage), never sent anywhere.

// Sweetener badges (onboarding, 제품, 도감, 커뮤니티) — names, type colours and shapes come from the catalogue
// (domain/sweeteners.js): 당알코올 pink · 희소당 yellow · 천연 감미료 mint · 합성 감미료 purple; every sweetener has its own shape.
import {SWEETENER_TYPES as CATALOG_TYPES,shapeSVG} from '../domain/sweeteners.js?v=2';
export {shapeSVG};
export const SWEETENER_TYPES=CATALOG_TYPES.map(t=>({id:t.id,name:t.name,color:t.color,items:t.items.map(([id,name])=>[id,name,t.color])}));
export const SWEETENER_INFO=Object.fromEntries(SWEETENER_TYPES.flatMap(t=>t.items.map(([id,name,color])=>[id,{id,name,color,type:t.id}])));
// type shapes (Figma "형태 · 당알코올 / 희소당 / 천연 감미료 / 합성 감미료"), 12×12, currentColor
export const TYPE_ICON={
 polyol:'<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.95"><path d="M6 0v12M9.98 1.5L1.5 9.99M9.98 9.98L1.5 1.5M0 6h12"/></svg>',
 rare:'<svg viewBox="0 0 12 12"><circle cx="6" cy="6" r="6" fill="currentColor"/></svg>',
 natural:'<svg viewBox="0 0 12 12"><path fill="currentColor" d="M8.4.6a3 3 0 0 1 1.794 5.4A3 3 0 1 1 6 10.195 3 3 0 1 1 1.806 6 3 3 0 1 1 6 1.805 3 3 0 0 1 8.4.6z"/></svg>',
 synthetic:'<svg viewBox="0 0 12 12"><path fill="currentColor" d="M5.4.35a1.2 1.2 0 0 1 1.2 0l4 2.3a1.2 1.2 0 0 1 .6 1.04v4.62a1.2 1.2 0 0 1-.6 1.04l-4 2.3a1.2 1.2 0 0 1-1.2 0l-4-2.3A1.2 1.2 0 0 1 .8 8.31V3.69a1.2 1.2 0 0 1 .6-1.04z"/></svg>',
};

export const TYPE_NAME={polyol:'당알코올',rare:'희소당',natural:'천연 감미료',synthetic:'합성 감미료'};
// General, widely published properties (approximate; individual reactions differ — not medical advice).
// sweet: relative to sugar · sugar: effect on blood sugar · gut: digestion · short: one-line summary for list rows
export const SWEETENER_FACTS={
 erythritol:{sweet:'설탕의 60~70% 정도 달아요',sugar:'혈당을 거의 올리지 않아요',gut:'당알코올 중 소화 부담이 적은 편이에요',short:'칼로리가 거의 없는 당알코올'},
 maltitol:{sweet:'설탕보다 조금 덜 달아요',sugar:'설탕보다는 낮지만 올릴 수 있어요',gut:'많이 먹으면 배가 더부룩할 수 있어요',short:'섭취량에 따라 소화 불편 가능'},
 xylitol:{sweet:'설탕과 비슷하게 달아요',sugar:'혈당을 조금만 올려요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'청량감 있는 당알코올'},
 sorbitol:{sweet:'설탕의 절반 정도 달아요',sugar:'혈당을 조금만 올려요',gut:'많이 먹으면 설사를 일으킬 수 있어요',short:'섭취량에 따라 소화 불편 가능'},
 isomalt:{sweet:'설탕의 절반 정도 달아요',sugar:'혈당을 조금만 올려요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'사탕·초콜릿에 자주 쓰여요'},
 lactitol:{sweet:'설탕의 30~40% 정도 달아요',sugar:'혈당을 거의 올리지 않아요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'단맛이 약한 당알코올'},
 mannitol:{sweet:'설탕의 절반 정도 달아요',sugar:'혈당을 거의 올리지 않아요',gut:'적은 양으로도 설사를 일으킬 수 있어요',short:'섭취량에 따라 소화 불편 가능'},
 allulose:{sweet:'설탕의 70% 정도 달아요',sugar:'혈당을 거의 올리지 않아요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'칼로리가 거의 없는 희소당'},
 tagatose:{sweet:'설탕과 비슷하게 달아요',sugar:'혈당을 조금만 올려요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'설탕과 맛이 비슷한 희소당'},
 stevia:{sweet:'설탕의 200~300배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'대체로 소화에 무난해요',short:'식물에서 얻은 고감미 감미료'},
 monk_fruit:{sweet:'설탕의 150~250배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'대체로 소화에 무난해요',short:'열매에서 얻은 고감미 감미료'},
 licorice:{sweet:'설탕의 30~50배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'많이 먹으면 혈압에 영향을 줄 수 있어요',short:'감초 뿌리에서 얻은 감미료'},
 polyglycitol:{sweet:'설탕의 25~50% 정도 달아요',sugar:'혈당을 조금만 올려요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'전분에서 만든 당알코올 시럽'},
 d_ribose:{sweet:'설탕보다 덜 달아요',sugar:'혈당에 미치는 영향은 연구가 더 필요해요',gut:'대체로 소화에 무난해요',short:'몸속에도 있는 오탄당 희소당'},
 d_xylose:{sweet:'설탕의 40~70% 정도 달아요',sugar:'혈당을 크게 올리지 않는 편이에요',gut:'많이 먹으면 배가 불편할 수 있어요',short:'나무 섬유에서 얻는 희소당'},
 thaumatin:{sweet:'설탕의 2,000~3,000배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'아주 적은 양만 쓰여요',short:'열매에서 얻은 단백질 감미료'},
 glycyrrhizin:{sweet:'설탕의 약 200배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'많이 먹으면 혈압에 영향을 줄 수 있어요',short:'감초 성분으로 만든 감미료'},
 sucralose:{sweet:'설탕의 약 600배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'대체로 소화에 무난해요',short:'소량으로 단맛을 내요'},
 aspartame:{sweet:'설탕의 약 200배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'페닐케톤뇨증이 있다면 피해야 해요',short:'페닐알라닌이 들어 있어요'},
 acesulfame_potassium:{sweet:'설탕의 약 200배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'대체로 소화에 무난해요',short:'다른 감미료와 섞어 자주 쓰여요'},
 saccharin:{sweet:'설탕의 300~500배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'대체로 소화에 무난해요',short:'가장 오래된 인공 감미료'},
 neotame:{sweet:'설탕의 수천 배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'아주 적은 양만 쓰여요',short:'극소량으로 단맛을 내요'},
 advantame:{sweet:'설탕의 약 2만 배 달아요',sugar:'혈당에 거의 영향이 없어요',gut:'아주 적은 양만 쓰여요',short:'극소량으로 단맛을 내요'},
};

export const PURPOSES=[
 ['sensitive','몸에 안 맞는 감미료가 있어요','복통·더부룩함 같은 반응을 피하고 싶어요'],
 ['sugar','당·체중을 관리하고 있어요','혈당과 칼로리를 낮추고 싶어요'],
 ['curious','제로 식품이 궁금해요','어떤 대체당 성분이 들어갔는지 알고 먹고 싶어요'],
 ['keto','키토·저탄수 식단을 해요','탄수화물이 적은 단맛을 찾고 있어요'],
 ['dessert','맛있는 제로 디저트를 찾아요','근처 카페·베이커리를 탐험하고 싶어요'],
];
export const NONE='해당 없음';
export const HEALTH=[
 {id:'concerns',label:'건강고민',items:['체지방','혈당','소화·장 건강','스트레스&수면','피부',NONE]},
 {id:'conditions',label:'기저질환',items:['당뇨','과민성 대장 증후군','페닐케톤뇨증',NONE]},
 {id:'special',label:'건강 특수 상태',items:['임신·수유',NONE]},
];
// Health answers → sweeteners pre-selected on "피하고 싶은 감미료" (the user can untick them; not medical advice).
//  당뇨: maltitol raises blood sugar the most of the sugar alcohols (design: 「당뇨」 주의 대체당 말티톨)
//  페닐케톤뇨증: aspartame contains phenylalanine
//  과민성 대장 증후군 · 소화·장 건강: polyols that commonly cause bloating/diarrhoea (FODMAP)
export const CAUTION={
 '당뇨':['maltitol'],
 '페닐케톤뇨증':['aspartame'],
 '과민성 대장 증후군':['sorbitol','mannitol','maltitol','xylitol'],
 '소화·장 건강':['sorbitol','mannitol'],
};

const KEY='zeroTown.profile';
export function loadProfile(){try{const p=JSON.parse(localStorage.getItem(KEY)||'null');return p&&p.completedAt?p:null;}catch{return null;}}
export function saveProfile(p){localStorage.setItem(KEY,JSON.stringify({...p,completedAt:new Date().toISOString()}));}
export function clearProfile(){localStorage.removeItem(KEY);}
/** "당뇨 · 체지방 외 2" — conditions first, then concerns, special states, medicines (해당 없음 left out). */
export function healthSummary(p){
 const h=p?.health||{},all=[...(h.conditions||[]),...(h.concerns||[]),...(h.special||[]),...(h.meds||[])].filter(x=>x&&x!==NONE);
 return all.length?all.slice(0,2).join(' · ')+(all.length>2?` 외 ${all.length-2}`:''):'없음';
}
/** Sweetener badge element (Figma "대체당 배지", size M). on=false → grey "off" style. */
export function sweetenerBadge(id,{on=true,onclick,disabled=false}={}){
 const s=SWEETENER_INFO[id];if(!s)return null;
 const el=document.createElement(onclick?'button':'span');el.className=`sb${on?' on':''}`;el.style.setProperty('--c',s.color);
 if(onclick){el.type='button';el.setAttribute('aria-pressed',String(on));el.addEventListener('click',onclick);if(disabled){el.disabled=true;el.title='피할 성분으로 골랐어요';}}
 el.innerHTML=`<span class="sb-ico" aria-hidden="true">${shapeSVG(id)}</span>`;el.append(s.name);return el;
}
