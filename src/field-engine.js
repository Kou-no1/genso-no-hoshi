import {fieldWorlds,fieldMissionById,legacyFieldMap} from "./field-data.js";
export function normalizeField(raw,legacySolved=[]){
 const out={};if(raw&&typeof raw==="object")for(const [id,v] of Object.entries(raw)){
  if(!Object.hasOwn(fieldMissionById,id)||!v||typeof v!=="object")continue;
  const done=v.done===true,mask=done?3:Number.isInteger(v.mask)&&v.mask>=0&&v.mask<=3?v.mask:0;
  const attempts=Number.isSafeInteger(v.attempts)&&v.attempts>=0?Math.min(1000000,v.attempts):0;
  if(mask||done||attempts)out[id]={mask,done,attempts:done?Math.max(1,attempts):attempts};
 }
 for(const legacy of legacySolved){const id=legacyFieldMap[legacy];if(id&&Object.hasOwn(fieldMissionById,id)){const old=out[id];out[id]={mask:3,done:true,attempts:Math.max(1,old?.attempts||0)}}}
 return out;
}
export const fieldRecord=(s,id)=>s.field?.[id]||{mask:0,done:false,attempts:0};
export function inspectField(s,id,clue){
 if(!Object.hasOwn(fieldMissionById,id)||![0,1].includes(clue))return s;
 const rec=fieldRecord(s,id),mask=rec.mask|(1<<clue);
 if(mask===rec.mask)return s;
 return {...s,field:{...s.field,[id]:{...rec,mask}}};
}
export function answerField(s,id,z){
 const m=fieldMissionById[id],rec=fieldRecord(s,id);
 if(!Object.hasOwn(fieldMissionById,id)||rec.done||rec.mask!==3||!m.choices.includes(z))return {data:s,accepted:false};
 const correct=z===m.z,field={...s.field,[id]:{...rec,done:correct,attempts:Math.min(1000000,rec.attempts+1)}};
 return {accepted:true,correct,data:{...s,field,found:correct?[...new Set([...s.found,z])].sort((a,b)=>a-b):s.found}};
}
export function fieldProgress(s,w){const done=w.missions.filter(m=>fieldRecord(s,m.id).done).length;return {done,total:w.missions.length,complete:done===w.missions.length,next:w.missions.find(m=>!fieldRecord(s,m.id).done)||null}}
export function adventureSummary(s){const progress=fieldWorlds.map(w=>fieldProgress(s,w));return {done:progress.reduce((a,p)=>a+p.done,0),total:progress.reduce((a,p)=>a+p.total,0),completed:progress.filter(p=>p.complete).length,worlds:progress.length}}
