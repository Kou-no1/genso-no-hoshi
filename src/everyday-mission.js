// A short, visual practice activity. All learning facts come from the existing sourced museum parts.
import {byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
import {everydayRooms,everydaySources} from "./everyday-museum.js";
const distractors={
 "phone/display":[[26,6],[1,8]],"phone/chip":[[29],[26]],"phone/wiring":[[14],[20]],
 "battery/ions":[[26],[29]],"battery/negative":[[20],[13]],"battery/positive":[[20,14,8],[78,46,45]],
 "body/bone":[[26],[29]],"body/blood":[[20],[13]],"body/water":[[14,8],[26,6]],
 "car/frame":[[14,8],[1,8]],"car/light":[[26],[29]],"car/exhaust":[[28,25,27],[20,14,8]],
 "building/steel":[[14,8],[1,8]],"building/concrete":[[28,25,27],[78,46,45]],"building/window":[[26,6],[1,8]]
};
export const everydayMissionCases=Object.freeze(everydayRooms.flatMap(room=>room.parts.map(part=>({id:room.id+"/"+part.id,room,part}))).map((q,index)=>{
 const correct=index%3;
 const options=distractors[q.id].map(ids=>Object.freeze([...ids]));
 options.splice(correct,0,Object.freeze([...q.part.zs]));
 return Object.freeze({...q,options:Object.freeze(options),correct});
}));
const count=everydayMissionCases.length;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function everydayMissionState(){return {cursor:0,answer:null,solved:[]};}
export function everydayMissionProgress(state){
 return everydayMissionCases.filter(q=>state.solved.includes(q.id)).length;
}
export function everydayMissionAct(state,action,value){
 const q=everydayMissionCases[state.cursor];
 if(!q)return state;
 if(action==="reset")return everydayMissionState();
 if(action==="room"){
  const indices=everydayMissionCases.flatMap((c,i)=>c.room.id===value?[i]:[]);
  if(!indices.length)return state;
  return {...state,cursor:indices.find(i=>!state.solved.includes(everydayMissionCases[i].id))??indices[0],answer:null};
 }
 if(action==="choice"){
  if(state.answer===q.correct||!Number.isInteger(value)||value<0||value>=q.options.length)return state;
  return {...state,answer:value,solved:value===q.correct&&!state.solved.includes(q.id)?[...state.solved,q.id]:state.solved};
 }
 if(action==="next"&&state.answer===q.correct){
  for(let step=1;step<=count;step++){
   const cursor=(state.cursor+step)%count;
   if(!state.solved.includes(everydayMissionCases[cursor].id))return {...state,cursor,answer:null};
  }
 }
 return state;
}
const names=ids=>ids.map(z=>byZ[z].name).join("・");
function thumb(z,label){
 const e=byZ[z],p=verifiedPhotos[z];
 const visual=p?'<span class="edm-thumb"><img src="'+esc(p.local)+'" data-photo="'+z+'" alt="'+esc(p.caption)+'" decoding="async"><span class="photo-fallback" hidden><b>'+esc(e.symbol)+'</b><small>写真を表示できません</small></span></span>':'<span class="edm-thumb edm-symbol"><b>'+esc(e.symbol)+'</b><small>記号表示</small></span>';
 return '<span class="edm-element">'+visual+'<strong>'+esc(e.symbol)+'</strong><span>'+label(e)+'</span></span>';
}
export function everydayMissionPage(state,{label=e=>esc(e.name)}={}){
 const q=everydayMissionCases[state.cursor]??everydayMissionCases[0],done=everydayMissionProgress(state),correct=state.answer===q.correct,answered=state.answer!==null;
 const rooms=everydayRooms.map(room=>{
  const n=everydayMissionCases.filter(c=>c.room.id===room.id&&state.solved.includes(c.id)).length;
  return '<button type="button" class="edm-room" data-edm-action="room" data-edm-value="'+room.id+'" aria-pressed="'+(room.id===q.room.id)+'"><strong>'+esc(room.title)+'</strong><small>'+n+' / '+room.parts.length+'</small></button>';
 }).join("");
 const choices=q.options.map((ids,i)=>'<button type="button" class="edm-choice'+(state.answer===i?(correct?' edm-correct':' edm-retry'):'')+'" data-edm-action="choice" data-edm-value="'+i+'" aria-pressed="'+(state.answer===i)+'" aria-label="'+esc(names(ids))+'"'+(correct?' disabled':'')+'><span class="edm-option-label">'+(i+1)+'</span><span class="edm-option-elements">'+ids.map(z=>thumb(z,label)).join("")+'</span></button>').join("");
 const feedback=correct?'<div class="edm-feedback edm-success" role="status" tabindex="-1"><strong>✓ 見つけた！</strong><p>'+esc(q.part.role)+'</p><div class="edm-form"><small>存在する形</small><b>'+esc(q.part.form)+'</b></div><a class="btn" href="#gallery/everyday/'+q.id+'">部位の資料・出典を見る ›</a></div>':answered?'<div class="edm-feedback edm-hint" role="status"><strong>もう一度考えてみよう</strong><p>'+esc(q.part.hint)+'</p><a class="btn" href="#gallery/everyday/'+q.id+'">資料で確かめる ›</a></div>':'<p class="edm-instruction">写真や記号を押して選ぼう。</p>';
 const complete=done===count;
 const next=correct&&!complete?'<button type="button" class="btn primary edm-next" data-edm-action="next" data-edm-value="">次のミッション ›</button>':'';
 const finish=complete?'<section class="edm-finish" role="status"><h2>15の発見ミッション達成！</h2><p>身の回りの元素のつながりを見つけたね。</p><a class="btn" href="#gallery/everyday/elements">元素から用途を探す ›</a></section>':'';
 return '<section class="edm-shell"><header class="gallery-museum-head"><div class="eyebrow">EVERYDAY ELEMENT QUEST</div><h1>身近な元素 発見ミッション</h1><p>どの元素が関係するかな？ 15の部位を見つけよう。</p><a class="btn back" href="#gallery/everyday">身の回りの元素へ ›</a></header><div class="edm-progress"><strong>発見 '+done+' / '+count+'</strong><progress value="'+done+'" max="'+count+'" aria-label="発見ミッションの進み具合"></progress></div><nav class="edm-rooms" aria-label="テーマを選ぶ">'+rooms+'</nav>'+finish+'<section class="panel edm-question"><small class="eyebrow">'+esc(q.room.title)+' · '+(q.room.parts.indexOf(q.part)+1)+' / '+q.room.parts.length+'</small><h2>'+esc(q.part.title)+'</h2><p>この図鑑で紹介する元素の組み合わせは？</p><div class="edm-choices">'+choices+'</div>'+feedback+next+'</section><p class="gallery-observe-note">代表的な学習例を選ぶミッションです。製品の全成分や含有量を示しません。写真は元素の参照標本であり、部品や体内の実物写真ではありません。実物の分解・採集・実験は行いません。進み具合はこの画面の利用中だけ保持し、既存の学習記録には保存しません。</p><button type="button" class="btn" data-edm-action="reset" data-edm-value="">ミッションを最初から</button></section>';
}
export function everydayMissionReviewRows(){
 return everydayMissionCases.map(q=>[q.id,q.room.title,q.part.title,q.options.map(names).join(" / "),names(q.options[q.correct]),q.part.form,q.part.role,q.part.source.map(k=>everydaySources[k].url).join(" / ")]);
}
