import {initial,normalize,progressKey} from "./storage.js";
// Keep the original bytes until the learner explicitly restores a backup.
// Never overwrite a newer record written in a different tab.
export function createProgressSession(storage){
 let snapshot=null,status="ready",data=initial();
 try{
  snapshot=storage.getItem(progressKey);
  if(snapshot!==null){
   try{
    const value=JSON.parse(snapshot);
    if(!value||![1,2,3,4].includes(value.version)||!Array.isArray(value.found)||!Array.isArray(value.solved)||value.version===4&&(!value.reaction||!Array.isArray(value.reaction.balanced)||!value.reaction.answers||typeof value.reaction.answers!=="object"||Array.isArray(value.reaction.answers)))throw Error("unsupported record");
    data=normalize(value);
   }catch{status="unreadable"}
  }
 }catch{status="unavailable"}
 function check(){
  if(status!=="ready")return status;
  try{if(storage.getItem(progressKey)!==snapshot)status="conflict"}catch{status="unavailable"}
  return status;
 }
 function commit(value,{replace=false}={}){
  if(!replace&&check()!=="ready")return false;
  try{
   const serialized=JSON.stringify(normalize(value));
   storage.setItem(progressKey,serialized);
   // Confirm the write, even if a browser silently discarded it.
   if(storage.getItem(progressKey)!==serialized){status="unavailable";return false}
   snapshot=serialized;status="ready";return true;
  }catch{status="unavailable";return false}
 }
 return {data,get status(){return status},check,commit};
}
export const progressWarnings={
 unreadable:"保存済みの記録を読み取れません。元の記録を上書きせず、この画面だけで学習できます。",
 conflict:"別のタブで記録が変更されました。上書きを防ぐため、このタブの自動保存を停止しています。",
 unavailable:"この端末に学習記録を保存できません。この画面を閉じると、今回の記録が失われる場合があります。"
};
