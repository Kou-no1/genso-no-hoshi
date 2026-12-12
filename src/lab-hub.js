// The original seven lab IDs and their recorded completion semantics remain unchanged.
import {labCatalog} from "./lab-engine.js";
import {reactionEntry} from "./reaction.js";
import {trainingEntry} from "./reaction-training.js";
import {particleEntry} from "./particle-model.js";
import {advancedEntry} from "./advanced-chemistry.js";
import {electroEntry} from "./electrochemistry.js";
import {geometryEntry} from "./molecular-geometry.js";
import {crossReviewEntry} from "./chemistry-review.js";
import {highStudyEntry} from "./high-school-study.js";
export const hubGroups=[
 {id:"matter",title:"物質のすがた・性質",description:"水の変化、溶け方、重さをくらべる",mark:"氷 → 水",items:["particles","temperature","density"]},
 {id:"atoms",title:"原子・分子・結晶",description:"粒子を組み立て、回して、つながりを見る",mark:"H₂O · 3D",items:["atom","molecule","geometry","crystal"]},
 {id:"reaction",title:"化学反応・保存則",description:"反応式の係数を動かし、問題に挑戦する",mark:"H₂ + O₂",items:["reaction","training"]},
 {id:"electric",title:"イオン・水溶液・電気",description:"電子の移動、電荷、中和、指示薬を調べる",mark:"Na⁺ · e⁻",items:["ion","ph","cell"]},
 {id:"light",title:"光と元素",description:"炎の色やスペクトルから元素を調べる",mark:"光 · 色",items:["flame","spectrum"]},
 {id:"practice",title:"発展・まとめの練習",description:"物質量を計算し、8分野の問題やプリントへ",mark:"mol · ✓",items:["mole","cross","paper"]}
];
const extra={particles:particleEntry,geometry:geometryEntry,reaction:reactionEntry,training:trainingEntry,ion:()=>advancedEntry("ion"),ph:()=>electroEntry("ph"),cell:()=>electroEntry("cell"),mole:()=>advancedEntry("mole"),cross:crossReviewEntry,paper:()=>'<a class="reaction-entry hub-paper-entry" href="#chem-review/worksheet"><span class="reaction-entry-art" aria-hidden="true">A4 · 10問</span><span><strong>紙で学んだことを確かめる</strong><small>無料の問題・解答解説・印刷見本</small></span><span aria-hidden="true">›</span></a>'};
export function hubGroupId(id){return hubGroups.some(g=>g.id===id)?id:null;}
export function labHub(done,icon,reactionProgress){
 const tile=id=>{
  const m=labCatalog.find(x=>x.id===id);
  if(m){const i=labCatalog.indexOf(m);return '<a class="lab-menu-card" href="#lab/'+m.id+'">'+icon(m.id)+'<div><small>LAB '+String(i+1).padStart(2,"0")+(done.includes(m.id)?" · 観察記録済み":"")+'</small><h2>'+m.title+'</h2><p>'+m.sub+'</p></div><b aria-hidden="true">›</b></a>'}
  return id==="training"?trainingEntry(reactionProgress):extra[id]();
 };
 return '<section class="lab-hub-start"><h2>どんなことを研究する？</h2><p>知りたいテーマを選ぼう。学年が分かるときは、学年別コースからも始められるよ。</p><a class="btn" href="#course">学年・単元から選ぶ ›</a>'+highStudyEntry()+'<div class="lab-hub-nav" aria-label="研究テーマの選択">'+hubGroups.map(g=>'<button type="button" class="lab-hub-jump" data-hub-group="'+g.id+'" aria-controls="hub-'+g.id+'"><span class="hub-mark" aria-hidden="true">'+g.mark+'</span><strong>'+g.title+'</strong><small>'+g.description+'</small></button>').join("")+'</div></section>'+hubGroups.map(g=>'<section class="lab-hub-section" id="hub-'+g.id+'" tabindex="-1"><h2>'+g.title+'</h2><p>'+g.description+'</p><div class="lab-hub-items">'+g.items.map(tile).join("")+'</div><button type="button" class="btn hub-back" data-hub-top>テーマ一覧へ戻る ↑</button></section>').join("");
}
