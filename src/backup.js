import {normalize} from "./storage.js";
export const backupFormat="manabitane.genso-no-hoshi";
export const backupMaxBytes=2*1024*1024;
export function makeBackup(data,createdAt=new Date().toISOString()){return JSON.stringify({format:backupFormat,backupVersion:1,createdAt,data:normalize(data)},null,2)}
const backupObject=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
export function parseBackup(text){
 if(typeof text!=="string"||text.length>backupMaxBytes)throw Error("ファイルが大きすぎるか、読み取れません。");
 let parsed;try{parsed=JSON.parse(text)}catch{throw Error("JSONファイルを読み取れません。")}
 if(!backupObject(parsed)||parsed.format!==backupFormat||parsed.backupVersion!==1||!backupObject(parsed.data))throw Error("元素のほしのバックアップファイルではありません。");
 const d=parsed.data;
 if(![1,2,3,4].includes(d.version)||!Array.isArray(d.found)||!Array.isArray(d.solved)||d.found.some(z=>!Number.isInteger(z)||z<1||z>118)||d.solved.some(v=>typeof v!=="string"))throw Error("保存形式が正しくないか、未対応のバージョンです。");
 if(d.version>=2&&!backupObject(d.study)||d.version>=3&&(!backupObject(d.field)||!Array.isArray(d.labDone)&&d.labDone!==undefined||!backupObject(d.tower)&&d.tower!==undefined))throw Error("学習記録の一部が壊れています。");
 if(d.version>=4&&(!backupObject(d.reaction)||!Array.isArray(d.reaction.balanced)||!backupObject(d.reaction.answers)))throw Error("化学反応の学習記録が壊れています。");
 return {data:normalize(d),createdAt:typeof parsed.createdAt==="string"&&Number.isFinite(Date.parse(parsed.createdAt))?parsed.createdAt:null}
}
