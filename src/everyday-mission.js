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
// Alternatives refer to other existing museum exhibits; no new material-property assertions.
const formDistractors={
 "phone/display":["battery/ions","car/frame"],"phone/chip":["body/water","car/frame"],"phone/wiring":["body/water","battery/ions"],
 "battery/ions":["battery/negative","car/frame"],"battery/negative":["body/water","battery/ions"],"battery/positive":["body/water","car/frame"],
 "body/bone":["battery/negative","car/frame"],"body/blood":["car/frame","phone/wiring"],"body/water":["battery/negative","car/frame"],
 "car/frame":["body/water","phone/display"],"car/light":["body/water","battery/ions"],"car/exhaust":["body/water","battery/negative"],
 "building/steel":["body/water","battery/ions"],"building/concrete":["car/frame","battery/negative"],"building/window":["body/water","car/frame"]
};
export const everydayFormCases=Object.freeze(everydayMissionCases.map((q,i)=>{
 const options=formDistractors[q.id].map(id=>everydayMissionCases.find(c=>c.id===id).part.form),correct=(i+1)%3;
 options.splice(correct,0,q.part.form);
 return Object.freeze({...q,options:Object.freeze(options),correct});
}));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function everydayMissionState(){return {cursor:0,answer:null,solved:[]};}
export function everydayMissionProgress(state,forms=false){
 return (forms?everydayFormCases:everydayMissionCases).filter(q=>state.solved.includes(q.id)).length;
}
export function everydayMissionAct(state,action,value,forms=false){
 const cases=forms?everydayFormCases:everydayMissionCases;
 const q=cases[state.cursor];
 if(!q)return state;
 if(action==="reset")return everydayMissionState();
 if(action==="room"){
  const indices=cases.flatMap((c,i)=>c.room.id===value?[i]:[]);
  if(!indices.length)return state;
  return {...state,cursor:indices.find(i=>!state.solved.includes(cases[i].id))??indices[0],answer:null};
 }
 if(action==="choice"){
  if(state.answer===q.correct||!Number.isInteger(value)||value<0||value>=q.options.length)return state;
  return {...state,answer:value,solved:value===q.correct&&!state.solved.includes(q.id)?[...state.solved,q.id]:state.solved};
 }
 if(action==="next"&&state.answer===q.correct){
  for(let step=1;step<=count;step++){
   const cursor=(state.cursor+step)%count;
   if(!state.solved.includes(cases[cursor].id))return {...state,cursor,answer:null};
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
export function everydayMissionPage(state,{label=e=>esc(e.name),forms=false,otherDone=0}={}){
 const cases=forms?everydayFormCases:everydayMissionCases;
 const q=cases[state.cursor]??cases[0],done=everydayMissionProgress(state,forms),correct=state.answer===q.correct,answered=state.answer!==null;
 const stageNav='<nav class="edm-stage-nav" aria-label="ミッションを選ぶ"><a class="btn'+(!forms?' primary':'')+'" href="#gallery/everyday/mission"'+(!forms?' aria-current="page"':'')+'>1 元素を見つける '+(forms?otherDone:done)+' / 15</a><a class="btn'+(forms?' primary':'')+'" href="#gallery/everyday/forms"'+(forms?' aria-current="page"':'')+'>2 存在する形を考える '+(forms?done:otherDone)+' / 15</a></nav>';
 const rooms=everydayRooms.map(room=>{
  const n=cases.filter(c=>c.room.id===room.id&&state.solved.includes(c.id)).length;
  return '<button type="button" class="edm-room" data-edm-action="room" data-edm-value="'+room.id+'" aria-pressed="'+(room.id===q.room.id)+'"><strong>'+esc(room.title)+'</strong><small>'+n+' / '+room.parts.length+'</small></button>';
 }).join("");
 const choices=q.options.map((ids,i)=>'<button type="button" class="edm-choice'+(state.answer===i?(correct?' edm-correct':' edm-retry'):'')+'" data-edm-action="choice" data-edm-value="'+i+'" aria-pressed="'+(state.answer===i)+'" aria-label="'+esc(forms?ids:names(ids))+'"'+(correct?' disabled':'')+'><span class="edm-option-label">'+(i+1)+'</span>'+(forms?'<span class="edm-form-choice">'+esc(ids)+'</span>':'<span class="edm-option-elements">'+ids.map(z=>thumb(z,label)).join("")+'</span>')+'</button>').join("");
 const feedback=correct?'<div class="edm-feedback edm-success" role="status" tabindex="-1"><strong>✓ 見つけた！</strong><p>'+esc(q.part.role)+'</p><div class="edm-form"><small>存在する形</small><b>'+esc(q.part.form)+'</b></div><a class="btn" href="#gallery/everyday/'+q.id+'">部位の資料・出典を見る ›</a></div>':answered?'<div class="edm-feedback edm-hint" role="status"><strong>もう一度考えてみよう</strong><p>'+esc(forms?"元素の名前が同じでも、物質の形は同じとは限らないよ。展示の部位を確かめてみよう。":q.part.hint)+'</p><a class="btn" href="#gallery/everyday/'+q.id+'">資料で確かめる ›</a></div>':'<p class="edm-instruction">'+(forms?"この展示の材料の形を選ぼう。":"写真や記号を押して選ぼう。")+'</p>';
 const complete=done===count;
 const next=correct&&!complete?'<button type="button" class="btn primary edm-next" data-edm-action="next" data-edm-value="">次のミッション ›</button>':'';
 const finish=complete?'<section class="edm-finish" role="status"><h2>'+(forms?"15の存在する形ミッション達成！":"15の発見ミッション達成！")+'</h2><p>身の回りの元素のつながりを見つけたね。</p>'+(otherDone===count?'<p><strong>全30問達成！</strong></p>':'<a class="btn primary" href="#gallery/everyday/'+(forms?'mission':'forms')+'">'+(forms?'元素を見つける':'存在する形を考える')+' ›</a>')+'<a class="btn" href="#gallery/everyday/elements">元素から用途を探す ›</a></section>':'';
 return '<section class="edm-shell"><header class="gallery-museum-head"><div class="eyebrow">EVERYDAY ELEMENT QUEST</div><h1>身近な元素 '+(forms?"存在する形ミッション":"発見ミッション")+'</h1><p>'+(forms?"元素はどんな物質の形で存在する？ 15の部位で考えよう。":"どの元素が関係するかな？ 15の部位を見つけよう。")+'</p><a class="btn back" href="#gallery/everyday">身の回りの元素へ ›</a></header>'+stageNav+'<p class="muted">全30問のうち '+(done+otherDone)+'問 達成</p><div class="edm-progress"><strong>発見 '+done+' / '+count+'</strong><progress value="'+done+'" max="'+count+'" aria-label="発見ミッションの進み具合"></progress></div><nav class="edm-rooms" aria-label="テーマを選ぶ">'+rooms+'</nav>'+finish+'<section class="panel edm-question"><small class="eyebrow">'+esc(q.room.title)+' · '+(q.room.parts.indexOf(q.part)+1)+' / '+q.room.parts.length+'</small><h2>'+esc(q.part.title)+'</h2><p>'+(forms?"この部位の展示で紹介している物質の形は？":"この図鑑で紹介する元素の組み合わせは？")+'</p>'+(forms?'<div class="edm-known-elements"><small>関連元素（参照標本）</small><div class="edm-option-elements">'+q.part.zs.map(z=>thumb(z,label)).join("")+'</div></div>':'')+'<div class="edm-choices">'+choices+'</div>'+feedback+next+'</section><p class="gallery-observe-note">代表的な学習例を選ぶミッションです。製品の全成分や含有量を示しません。写真は元素の参照標本であり、部品や体内の実物写真ではありません。実物の分解・採集・実験は行いません。進み具合はこの画面の利用中だけ保持し、既存の学習記録には保存しません。</p><button type="button" class="btn" data-edm-action="reset" data-edm-value="">このミッションを最初から</button></section>';
}
export function everydayMissionReviewRows(){
 return everydayMissionCases.map(q=>[q.id,q.room.title,q.part.title,q.options.map(names).join(" / "),names(q.options[q.correct]),q.part.form,q.part.role,q.part.source.map(k=>everydaySources[k].url).join(" / ")]);
}

export function everydayFormReviewRows(){return everydayFormCases.map(q=>["form/"+q.id,q.room.title,q.part.title,q.options.join(" / "),q.options[q.correct],q.part.form,q.part.role,q.part.source.map(k=>everydaySources[k].url).join(" / "),"未レビュー"]);}
