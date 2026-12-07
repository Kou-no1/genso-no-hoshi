const key="manabitane.genso.v1";
export const initial=()=>({version:1,found:[],solved:[],ruby:true,mono:false,light:false});
export function normalize(value){
 const d=initial(); if(!value||value.version!==1)return d;
 d.found=[...new Set((Array.isArray(value.found)?value.found:[]).filter(z=>Number.isInteger(z)&&z>=1&&z<=118))].sort((a,b)=>a-b);
 d.solved=[...new Set((Array.isArray(value.solved)?value.solved:[]).filter(x=>typeof x==="string"&&/^(space|earth|life|future)-[0-2]$/.test(x)))];
 for(const k of ["ruby","mono","light"])if(typeof value[k]==="boolean")d[k]=value[k];
 return d;
}
export function load(storage){try{return normalize(JSON.parse(storage.getItem(key)))}catch{return initial()}}
export function save(storage,value){try{storage.setItem(key,JSON.stringify(normalize(value)));return true}catch{return false}}
export function discover(s,z){return normalize({...s,found:[...s.found,z]})}
