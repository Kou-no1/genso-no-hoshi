import {normalizeReactionProgress} from "./reaction-training.js";
import {normalizeTower} from "./tower-engine.js";
import {labIds} from "./lab-engine.js";
import {fieldMissionById as fieldStorageMissions} from "./field-data.js";
import {normalizeField} from "./field-engine.js";
export const progressKey="manabitane.genso.v1";
const key=progressKey;
export const initial=()=>({version:4,found:[],solved:[],ruby:true,mono:false,light:false,study:{},field:{},labDone:[],tower:{},reaction:{balanced:[],answers:{}}});
const validZ=z=>Number.isInteger(z)&&z>=1&&z<=118;
const cap=n=>Number.isSafeInteger(n)&&n>=0?Math.min(n,1000000):0;
export function normalize(value){
 const d=initial(); if(!value||![1,2,3,4].includes(value.version))return d;
 d.found=[...new Set((Array.isArray(value.found)?value.found:[]).filter(validZ))].sort((a,b)=>a-b);
 d.solved=[...new Set((Array.isArray(value.solved)?value.solved:[]).filter(x=>typeof x==="string"&&/^(space|earth|life|future)-[0-2]$/.test(x)))];
 for(const k of ["ruby","mono","light"])if(typeof value[k]==="boolean")d[k]=value[k];
 if(value.version>=2&&value.study&&typeof value.study==="object"){
  for(const [id,record] of Object.entries(value.study)){
   const match=/^([1-9]\d{0,2}):([2-5])$/.exec(id);if(!match||!validZ(Number(match[1]))||!record||typeof record!=="object"||!d.found.includes(Number(match[1])))continue;
   const attempts=cap(record.attempts),correct=Math.min(attempts,cap(record.correct));
   if(attempts===0)continue;
   d.study[id]={attempts,correct,needsReview:record.needsReview===true&&attempts>correct};
  }
 }
 d.field=normalizeField(value.field,d.solved);
 for(const [id,rec] of Object.entries(d.field)){if(rec.done){const z=fieldStorageMissions[id]?.z;if(validZ(z)&&!d.found.includes(z))d.found.push(z)}}
 d.found.sort((a,b)=>a-b);
 d.labDone=labIds.filter(id=>Array.isArray(value.labDone)&&value.labDone.includes(id));
 d.tower=normalizeTower(value.tower);
 d.reaction=normalizeReactionProgress(value.version>=4?value.reaction:null);
 return d;
}
export function load(storage){try{return normalize(JSON.parse(storage.getItem(key)))}catch{return initial()}}
export function save(storage,value){try{storage.setItem(key,JSON.stringify(normalize(value)));return true}catch{return false}}
export function discover(s,z){return normalize({...s,found:[...s.found,z]})}
