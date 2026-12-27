import {ionConfigurationCases} from "./ion-configuration.js";
import {elements,byZ,rows,families} from "./elements.js";
import {towerFloors} from "./tower-data.js";
import {observationPairs} from "./classroom-observation.js";
import {neutralAtomIds} from "./atom-three.js";
export const classKinds=[["research","元素調べシート","周期表の位置・資料・比較・スケッチで1〜6元素を調べる"],["cards","元素カード","名前・記号・原子番号のカードを切り取る"],["periodic","周期表プリント","全118元素の一覧・穴埋め"],["quiz","記号・原子番号プリント","選んだ範囲の記号・名前・番号を記入"],["test","確認テスト","難易度別の4択問題・図解付き解説"],["observation","標本比較観察シート","2枚の出典付き写真を観察し、共通点と違いを書く"],["atom-sheet","原子の電子配置ワーク","陽子数・電子数・電子殻の個数を図と資料で確かめる"],["ion-sheet","原子とイオンの比較ワーク","10例から選び、電子の増減と希ガスとの違いを説明する"]];
export const classScopes=[["basic","身近な20元素"],["first20","原子番号1〜20"],["all","全118元素"],["custom","自分で選ぶ"]];
export const classBasic=[1,2,3,6,7,8,10,11,12,13,14,16,17,19,20,26,29,47,79,80];
export const classDifficulty=[["easy","入門"],["standard","標準"],["advanced","発展"]];
export const classQuizModes=[["symbol","名前 → 記号"],["name","記号 → 名前"],["number","名前 → 原子番号"],["mixed","ミックス"]];
export const classBlankModes=[["none","一覧表"],["symbol","記号を穴埋め"],["number","原子番号を穴埋め"],["name","名前を穴埋め"]];
export const classPrintParts=[["both","問題＋解答"],["questions","問題のみ"],["answers","解答のみ"]];
const classValid=z=>Number.isInteger(z)&&z>=1&&z<=118;
const classHas=(list,id)=>list.some(x=>x[0]===id);
export function classInitial(){return {kind:"research",scope:"basic",custom:[6,8,26],count:10,quizMode:"symbol",blank:"symbol",difficulty:"easy",seed:1,printPart:"both",ink:"mono",researchCount:3,specimenPair:"iron-copper",projection:"periodic",projectZ:6,projectIndex:0,projectReveal:false,atomZ:11,ionId:"na"}}
export function classPool(s){return (s.scope==="basic"?classBasic:s.scope==="first20"?Array.from({length:20},(_,i)=>i+1):s.scope==="custom"?s.custom:elements.map(e=>e.z)).filter(classValid)}
export function classShuffle(list,seed){const a=[...list];let n=(seed>>>0)||1;for(let i=a.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const j=n%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
export function classSelected(s,max=118){return classShuffle(classPool(s),s.seed).slice(0,max)}
export function classSymbolQuestions(s){return classSelected(s,s.count).map((z,i)=>{const e=byZ[z],kind=s.quizMode==="mixed"?["symbol","name","number"][i%3]:s.quizMode;return {z,kind,prompt:kind==="name"?e.symbol+" の元素名":kind==="number"?e.name+" の原子番号":e.name+" の元素記号",correct:kind==="name"?e.name:kind==="number"?String(z):e.symbol,explanation:e.name+"（"+e.symbol+"）、原子番号 "+z}})}
export function classTestPool(level){const range=level==="easy"?[1,4]:level==="standard"?[3,8]:[6,10];return towerFloors.filter(f=>f.tier>=range[0]&&f.tier<=range[1]).flatMap(f=>f.questions)}
export function classTestQuestions(s){return classShuffle(classTestPool(s.difficulty),s.seed).slice(0,s.count).map((q,i)=>({...q,options:classShuffle(q.options,s.seed*53+i*137+17)}))}
export function classBlankSet(s){return new Set(classSelected(s,s.count))}
export function classPageParts(s){if(s.kind==="research"||s.kind==="cards"||s.kind==="periodic"&&s.blank==="none")return ["questions"];return s.printPart==="questions"?["questions"]:s.printPart==="answers"?["answers"]:["questions","answers"]}
export function classAct(s,action,value){const n=Number(value);
 switch(action){
 case "kind":return classHas(classKinds,value)?{...s,kind:value}:s;
 case "scope":return classHas(classScopes,value)?{...s,scope:value,projectIndex:0,projectReveal:false}:s;
 case "custom":return classValid(n)?{...s,custom:s.custom.includes(n)?s.custom.filter(z=>z!==n):[...s.custom,n].sort((a,b)=>a-b),projectIndex:0,projectReveal:false}:s;
 case "custom-clear":return {...s,custom:[],projectIndex:0,projectReveal:false};
 case "custom-basic":return {...s,custom:[...classBasic].sort((a,b)=>a-b),projectIndex:0,projectReveal:false};
 case "count":return [5,10,20,30].includes(n)?{...s,count:n,projectIndex:0,projectReveal:false}:s;
 case "research-count":return [1,2,3,4,5,6].includes(n)?{...s,researchCount:n}:s;
 case "quiz-mode":return classHas(classQuizModes,value)?{...s,quizMode:value}:s;
 case "blank":return classHas(classBlankModes,value)?{...s,blank:value}:s;
 case "difficulty":return classHas(classDifficulty,value)?{...s,difficulty:value,projectIndex:0,projectReveal:false}:s;
 case "part":return classHas(classPrintParts,value)?{...s,printPart:value}:s;
 case "ink":return ["mono","color"].includes(value)?{...s,ink:value}:s;
 case "shuffle":return {...s,seed:s.seed>=1000000?1:s.seed+1,projectIndex:0,projectReveal:false};
 case "specimen-pair":return observationPairs.some(p=>p.id===value)?{...s,specimenPair:value,projectReveal:false}:s;
 case "ion-id":return ionConfigurationCases.some(c=>c.id===value)?{...s,ionId:value}:s;
 case "atom-z":return neutralAtomIds.includes(n)?{...s,atomZ:n}:s;
 case "projection":return ["periodic","element","flash","question","specimens","atoms"].includes(value)?{...s,projection:value,projectIndex:0,projectReveal:false}:s;
 case "project-z":return classValid(n)?{...s,projectZ:n}:s;
 case "project-step":{const len=s.projection==="question"?classTestQuestions(s).length:classPool(s).length;return {...s,projectIndex:Math.max(0,Math.min(len-1,s.projectIndex+(n===-1?-1:1))),projectReveal:false}}
 case "project-reveal":return {...s,projectReveal:!s.projectReveal};
 case "project-reset":return {...s,projectIndex:0,projectReveal:false};
 default:return s;
 }}
export function classProjectionItem(s){if(s.projection==="question"){const q=classTestQuestions(s);return q.length?{item:q[Math.min(s.projectIndex,q.length-1)],index:Math.min(s.projectIndex,q.length-1),total:q.length}:null}const list=classPool(s);return list.length?{item:byZ[list[Math.min(s.projectIndex,list.length-1)]],index:Math.min(s.projectIndex,list.length-1),total:list.length}:null}
export const classFamilyName=id=>families.find(x=>x[0]===id)?.[1]||"";
