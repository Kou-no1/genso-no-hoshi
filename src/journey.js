import {reactionTrainingSummary} from "./reaction-training.js";
import {elements,byZ,families} from "./elements.js";
import {levelOf,reviewQueue,earnedAchievements,achievements} from "./study.js";
import {fieldWorlds,fieldMissionById} from "./field-data.js";
import {fieldRecord,fieldProgress} from "./field-engine.js";
import {towerProgress,towerReviewQueue} from "./tower-engine.js";
import {labCatalog} from "./lab-engine.js";
export function familyAlbum(s){
 return families.map(([id,name,color])=>{const members=elements.filter(e=>e.family===id),found=members.filter(e=>s.found.includes(e.z)).length,mastered=members.filter(e=>levelOf(s,e.z)===5).length;return {id,name,color,total:members.length,found,mastered,complete:found===members.length,masterComplete:mastered===members.length}});
}
export function nextLearning(s){
 const a=[],push=(title,detail,route,icon)=>a.push({title,detail,route,icon});
 const reviews=reviewQueue(s),tr=towerReviewQueue(s.tower);
 if(reviews.length)push("苦手な問題を復習",reviews.length+"問を見直そう","review","collection");else if(tr.length)push("塔の問題を復習",tr.length+"問を見直そう","tower-review","tower");
 const chem=reactionTrainingSummary(s.reaction);if(chem.review)push("化学反応式の復習",chem.review+"題を見直そう","reaction-training/review","lab");else if(chem.mastered||chem.balanced)push("化学の練習を続ける",chem.mastered+" / 60題 正解済み","reaction-training","lab");
 const unfinished=fieldWorlds.flatMap(w=>w.missions.map(m=>({w,m,rec:fieldRecord(s,m.id)}))).filter(x=>!x.rec.done),field=unfinished.find(x=>x.rec.mask>0)||unfinished[0];
 if(field)push(field.rec.mask?"調査の続きをしよう":"新しい世界を探検",field.w.title+" · "+field.m.label,"investigate/"+field.m.id,"quest");
 const study=s.found.map(z=>({z,level:levelOf(s,z)})).filter(x=>x.level>=1&&x.level<5).sort((a,b)=>b.level-a.level||a.z-b.z)[0];
 if(study)push("元素カードを育てる",byZ[study.z].name+" · Lv."+study.level+" → Lv."+(study.level+1),"study/"+study.z+"/"+(study.level+1),"collection");
 const p=towerProgress(s.tower);if(!p.complete)push("研究者の塔に挑戦",p.floor+"階"+(p.floor%10===0?" · 研究者試験":""),"tower-floor/"+p.floor,"tower");
 const lab=labCatalog.find(x=>!(s.labDone||[]).includes(x.id));if(lab)push("研究所で観察する",lab.title,"lab/"+lab.id,"lab");
 const e=elements.find(e=>!s.found.includes(e.z));if(e)push("新しい元素を調べる",e.name+"を発見しよう","element/"+e.z,"atlas");
 if(!a.length)push("探究の記録を振り返る","自分のペースで復習できます","research-log","collection");
 return a.slice(0,3);
}
export function discoveryReward(before,after,z,missionId=null){
 if(!Object.hasOwn(byZ,z))return null;
 const fresh=!before.found.includes(z)&&after.found.includes(z);
 const mission=missionId&&Object.hasOwn(fieldMissionById,missionId)?fieldMissionById[missionId]:null;
 const newSite=Boolean(mission&&mission.z===z&&!fieldRecord(before,missionId).done&&fieldRecord(after,missionId).done);
 if(!fresh&&!newSite)return null;
 const e=byZ[z],old=familyAlbum(before).find(x=>x.id===e.family),g=familyAlbum(after).find(x=>x.id===e.family);
 const w=newSite?fieldWorlds.find(w=>w.missions.some(m=>m.id===missionId)):null;
 const worldDone=Boolean(w&&!fieldProgress(before,w).complete&&fieldProgress(after,w).complete);
 const titles=earnedAchievements(after).filter(id=>!earnedAchievements(before).includes(id)).map(id=>achievements.find(a=>a.id===id).name);
 const next=w?fieldProgress(after,w).next:null;
 return {kind:worldDone?"world":fresh?"discovery":"survey",symbol:e.symbol,title:worldDone?"ワールド調査完了！":fresh?"新しい元素カードを獲得！":"調査地点クリア！",detail:worldDone?w.title+" · 全5地点の調査完了":fresh?e.name+" · 発見 "+after.found.length+" / 118":e.name+" · カードは登録済み",note:g.complete&&!old.complete?g.name+"の全カードがそろった！":"",titles,route:next?"investigate/"+next.id:worldDone?"quest":fresh?"study/"+z+"/2":"quest",action:next?"次の調査地点へ":worldDone?"別の世界へ":fresh?"この元素を研究する":"別の世界へ"};
}
export function studyReward(result){if(!result?.accepted||!result.correct||result.levelAfter<=result.levelBefore)return null;const e=byZ[result.question.z],lv=result.levelAfter;return {kind:lv===5?"master":"level",symbol:e.symbol,title:lv===5?"研究レベル5 達成！":"研究レベルアップ！",detail:e.name+" · Lv."+result.levelBefore+" → Lv."+lv,note:"★".repeat(lv)+"☆".repeat(5-lv)}}
export function towerReward(result){if(!result?.accepted||!result.correct||!result.newRank)return null;return {kind:"exam",symbol:result.after.cleared+"F",title:result.after.complete?"100階を踏破！":"研究者試験 合格！",detail:result.newRank,note:"研究者試験 "+Math.floor(result.after.cleared/10)+" / 10"}}
export function labReward(before,after,id){if((before.labDone||[]).includes(id)||!(after.labDone||[]).includes(id))return null;const complete=after.labDone.length===labCatalog.length;return {kind:"lab",symbol:complete?"7/7":"LAB",title:complete?"7つの研究室を観察完了！":"観察記録を追加！",detail:labCatalog.find(x=>x.id===id)?.title||"",note:"観察記録 "+after.labDone.length+" / "+labCatalog.length}}
