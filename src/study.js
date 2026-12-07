import {elements,byZ,families} from "./elements.js";
import {research} from "./atlas-data.js";
import {extraResearch} from "./research-extra.js";
import {normalize,discover} from "./storage.js";
const catalog={...research,...extraResearch};
export const stages={1:"発見",2:"名前と記号",3:"用途の理解",4:"周期表の位置",5:"原子の研究"};
const groupLabel=e=>e.group?e.group+"族":"系列";
const position=e=>"第"+e.period+"周期・"+groupLabel(e)+(e.group===null?"（"+families.find(f=>f[0]===e.family)[1]+"）":"");
const unique=a=>[...new Set(a)];
function shuffled(values,seed){const a=[...values];let n=(seed>>>0)||1;for(let i=a.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function levelOf(s,z){
 if(!s.found.includes(z))return 0;
 let level=1;for(let k=2;k<=5;k++){if((s.study?.[z+":"+k]?.correct||0)<1)break;level=k}return level;
}
export function questionFor(z,stage,attempt=0){
 const e=byZ[z];if(!e||!Number.isInteger(stage)||stage<2||stage>5)return null;
 const others=elements.filter(x=>x.z!==z),seed=z*8191+stage*313+attempt*193;
 let prompt,correct,options,explanation;
 if(stage===2){
  prompt=e.name+"の元素記号はどれ？";correct=e.symbol;
  options=[correct,...shuffled(others,seed).slice(0,3).map(x=>x.symbol)];
  explanation=e.name+"の元素記号は "+e.symbol+"、原子番号は "+z+"。";
 }else if(stage===3){
  prompt="図鑑で紹介している "+e.name+" の利用例・研究分野の組み合わせはどれ？";correct=catalog[z].uses;
  const pool=[13,10,20,60,29,92,118,53,14,79,3,16,6,55,8].filter(n=>n!==z).map(n=>catalog[n].uses);
  options=[correct,...shuffled(unique(pool.filter(x=>x!==correct)),seed).slice(0,3)];
  explanation=catalog[z].uses+"。"+catalog[z].observation;
 }else if(stage===4){
  prompt=e.name+"（"+e.symbol+"）は周期表のどこにある？";correct=position(e);
  options=[correct,...shuffled(unique(others.map(position).filter(x=>x!==correct)),seed).slice(0,3)];
  explanation=e.name+"は"+correct+"。";
 }else{
  prompt=e.name+"の中性原子の陽子と電子の数はどれ？";
  const pair=n=>"陽子 "+n+"個・電子 "+n+"個";
  correct=pair(z);
  const pool=unique([z-1,z+1,z-2,z+2,z-3,z+3].filter(n=>n>=1&&n<=118));
  options=[correct,...shuffled(pool,seed).slice(0,3).map(pair)];
  explanation="原子番号は陽子の数。中性原子では陽子と電子の数が等しいので、"+correct+"。";
 }
 return {id:z+":"+stage,z,stage,prompt,correct,options:shuffled(options,seed+271),explanation};
}
export function allowedStudy(s,z,stage){const lv=levelOf(s,z);return Boolean(questionFor(z,stage))&&lv>=1&&stage<=Math.min(5,lv+1)}
export function recordStudy(s,z,stage,answer){
 const id=z+":"+stage,prev=s.study?.[id]||{attempts:0,correct:0,needsReview:false};
 const q=questionFor(z,stage,prev.attempts);
 if(!allowedStudy(s,z,stage)||!q||!q.options.includes(answer))return {data:s,accepted:false};
 const correct=answer===q.correct;
 const data=normalize({...s,study:{...s.study,[id]:{attempts:prev.attempts+1,correct:prev.correct+(correct?1:0),needsReview:!correct}}});
 return {data,accepted:true,correct,question:q,levelBefore:levelOf(s,z),levelAfter:levelOf(data,z)};
}
export function reviewQueue(s){
 return Object.entries(s.study||{}).filter(([id,v])=>v.needsReview).map(([id,v])=>{const [z,stage]=id.split(":").map(Number);return {z,stage,id,misses:v.attempts-v.correct}}).sort((a,b)=>b.misses-a.misses||a.z-b.z||a.stage-b.stage);
}
export function studySummary(s){
 const counts=[0,0,0,0,0,0];let stars=0;for(const e of elements){const lv=levelOf(s,e.z);counts[lv]++;stars+=lv}
 const attempts=Object.values(s.study||{}).reduce((n,r)=>n+r.attempts,0);
 const correct=Object.values(s.study||{}).reduce((n,r)=>n+r.correct,0);
 return {counts,stars,mastered:counts[5],discovered:s.found.length,attempts,correct,review:reviewQueue(s).length};
}
export const achievements=[
 {id:"first",name:"はじめての発見",description:"元素を1種類発見",test:s=>s.discovered>=1},
 {id:"ten",name:"元素探検家",description:"元素を10種類発見",test:s=>s.discovered>=10},
 {id:"thirty",name:"標本研究員",description:"元素を30種類発見",test:s=>s.discovered>=30},
 {id:"sixty",name:"元素博士",description:"元素を60種類発見",test:s=>s.discovered>=60},
 {id:"all",name:"118の世界",description:"全118元素を発見",test:s=>s.discovered===118},
 {id:"master1",name:"小さな科学者",description:"研究レベル5の元素を1種類",test:s=>s.mastered>=1},
 {id:"master10",name:"元素研究者",description:"研究レベル5の元素を10種類",test:s=>s.mastered>=10},
 {id:"master30",name:"元素マスター",description:"研究レベル5の元素を30種類",test:s=>s.mastered>=30},
 {id:"complete",name:"周期表の探究者",description:"全118元素を研究レベル5に",test:s=>s.mastered===118}
];
export function earnedAchievements(s){const summary=studySummary(s);return achievements.filter(a=>a.test(summary)).map(a=>a.id)}
