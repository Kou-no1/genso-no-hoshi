import {reactions,reactionSpecies,reactionCounts} from "./reaction.js";
const equation=(r,c,missing=-1)=>[...r.left,...r.right].map((id,i)=>(i===r.left.length?" → ":i?" + ":"")+(i===missing?"□":c[i]===1?"":c[i])+id).join("");
const numericOptions=(n,min=0)=>[...new Set([n,Math.max(min,n-1),n+1,n+2,n+3])].slice(0,4).map(String);
const rotate=(a,i)=>{const k=i%a.length;return [...a.slice(k),...a.slice(0,k)]};
function makeQuestions(r,index){
 const ids=[...r.left,...r.right],c=r.answer,termIndex=ids.map((id,i)=>({i,score:c[i]*Math.max(...Object.values(reactionSpecies[id].atoms))})).sort((a,b)=>b.score-a.score||a.i-b.i)[0].i;
 const term=ids[termIndex],atoms=reactionSpecies[term].atoms,symbol=Object.keys(atoms).sort((a,b)=>atoms[b]-atoms[a])[0],count=atoms[symbol]*c[termIndex];
 const target=c.indexOf(Math.max(...c)),changed=[...c];changed[target]++;
 const changedSymbol=Object.keys(reactionSpecies[ids[target]].atoms)[0],row=reactionCounts(r,changed).find(x=>x.symbol===changedSymbol);
 const pair=(a,b)=>"反応前 "+a+" 個／反応後 "+b+" 個",pairCorrect=pair(row.left,row.right);
 const base={reactionId:r.id,level:r.level,title:r.title,source:r.source};
 return [
  {...base,id:r.id+":count",kind:"count",prompt:(c[termIndex]===1?"":c[termIndex])+term+" に含まれる "+symbol+" 原子は全部で何個？",options:rotate(numericOptions(count),index),correct:String(count),explanation:"1組に "+atoms[symbol]+" 個。係数 "+c[termIndex]+" をかけると "+count+" 個になる。"},
  {...base,id:r.id+":coefficient",kind:"coefficient",prompt:"原子数が保存される最小整数比の式にするには、□に何を入れる？",equation:equation(r,c,target),options:rotate(numericOptions(c[target],1),index+1),correct:String(c[target]),explanation:"係数は "+c.join(" : ")+"。反応前後のすべての原子数が一致する最小整数比。添字は変更しない。"},
  {...base,id:r.id+":compare",kind:"compare",prompt:"この式は正しい式の係数を1か所増やしたもの。"+changedSymbol+" 原子は左右で何個ずつ？",equation:equation(r,changed),options:rotate([pairCorrect,pair(row.left,row.left),pair(row.right,row.right),pair(row.right,row.left)],index+2),correct:pairCorrect,explanation:pairCorrect+"。原子数が一致していないため、正しい反応式ではない。"}
 ];
}
export const trainingQuestions=reactions.flatMap(makeQuestions);
export const trainingById=Object.fromEntries(trainingQuestions.map(q=>[q.id,q]));
const modes=["all","入門","標準","発展","review"];
const validRecord=v=>v!==null&&typeof v==="object"&&!Array.isArray(v);
const cap=n=>Number.isSafeInteger(n)&&n>=0?Math.min(n,1000000):0;
export function normalizeReactionProgress(raw){
 const r=validRecord(raw)?raw:{},balanced=reactions.filter(x=>Array.isArray(r.balanced)&&r.balanced.includes(x.id)).map(x=>x.id),answers={};
 if(validRecord(r.answers))for(const q of trainingQuestions){const a=r.answers[q.id];if(!validRecord(a))continue;const attempts=cap(a.attempts),correct=Math.min(attempts,cap(a.correct));if(attempts)answers[q.id]={attempts,correct,needsReview:a.needsReview===true&&attempts>correct}}
 return {balanced,answers};
}
export function reactionTrainingSummary(raw){const p=normalizeReactionProgress(raw);return {balanced:p.balanced.length,mastered:trainingQuestions.filter(q=>p.answers[q.id]?.correct>0).length,review:trainingQuestions.filter(q=>p.answers[q.id]?.needsReview).length,total:trainingQuestions.length}}
export function recordTrainingAnswer(raw,id,choice){const p=normalizeReactionProgress(raw),q=Object.hasOwn(trainingById,id)?trainingById[id]:null;if(!q||!q.options.includes(choice))return {progress:p,accepted:false};const old=p.answers[id]||{attempts:0,correct:0,needsReview:false},correct=choice===q.correct,attempts=Math.min(1000000,old.attempts+1),right=Math.min(attempts-(correct?0:1),old.correct+(correct?1:0));p.answers[id]={attempts,correct:right,needsReview:!correct};return {progress:p,accepted:true,correct};}
export const newTrainingState=()=>({mode:"all",id:null,outcome:null});
function pool(mode,p){return trainingQuestions.filter(q=>mode==="review"?p.answers[q.id]?.needsReview:mode==="all"||q.level===mode)}
export function currentTrainingQuestion(state,raw){const p=normalizeReactionProgress(raw);if(state.id&&Object.hasOwn(trainingById,state.id))return trainingById[state.id];const list=pool(state.mode,p);return list.find(q=>!p.answers[q.id]?.correct)||list[0]||null;}
export function trainingAction(state,raw,action,value){
 const p=normalizeReactionProgress(raw),q=currentTrainingQuestion(state,p);
 if(action==="mode"&&modes.includes(value))return {state:{mode:value,id:null,outcome:null},progress:p,changed:false};
 if(action==="answer"&&q&&!state.outcome){const r=recordTrainingAnswer(p,q.id,value);if(r.accepted)return {state:{...state,id:q.id,outcome:{choice:value,correct:r.correct}},progress:r.progress,changed:true}}
 if(action==="next"){const list=pool(state.mode,p),i=list.findIndex(x=>x.id===q?.id),rotated=i>=0?[...list.slice(i+1),...list.slice(0,i),list[i]]:list,next=rotated.find(x=>!p.answers[x.id]?.correct)||rotated[0];return {state:{...state,id:next?.id||null,outcome:null},progress:p,changed:false}}
 return {state,progress:p,changed:false};
}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function eqHtml(s){return esc(s).replace(/([A-Za-z])(\d+)/g,"$1<sub>$2</sub>")}
const label={count:"原子数",coefficient:"係数",compare:"前後の比較"};
const btn=(action,value,body,extra="")=>'<button type="button" data-training-action="'+action+'" data-training-value="'+esc(value)+'" '+extra+'>'+body+'</button>';
export function trainingEntry(raw){const x=reactionTrainingSummary(raw);return '<a class="reaction-entry training-entry" href="#reaction-training"><span class="reaction-entry-art" aria-hidden="true"><b>2H<sub>2</sub>O</b><span>✓</span></span><span><strong>化学反応式を練習する</strong><small>3種類 × 20式 · 正解済み '+x.mastered+' / 60 · 復習 '+x.review+'題</small></span><span aria-hidden="true">›</span></a>'}
export function trainingPage(s,raw){
 const p=normalizeReactionProgress(raw),summary=reactionTrainingSummary(p),q=currentTrainingQuestion(s,p),out=s.outcome;
 const filters='<div class="rx-filters" role="group" aria-label="練習の種類">'+[["all","すべて60題"],["入門","入門"],["標準","標準"],["発展","発展"],["review","苦手の復習 "+summary.review+"題"]].map(([id,name])=>btn("mode",id,name,'class="rx-filter" aria-pressed="'+(s.mode===id)+'"')).join("")+'</div>';
 const task=q?'<section class="panel training-task"><div class="training-meta"><span>'+esc(q.level)+'</span><span>'+label[q.kind]+'</span><span>'+esc(q.title)+'</span></div><h2>'+eqHtml(q.prompt)+'</h2>'+(q.equation?'<div class="training-equation">'+eqHtml(q.equation)+'</div>':"")+'<div class="training-options">'+q.options.map(x=>btn("answer",x,esc(x)+(out&&x===q.correct?" ✓ 正解":out&&out.choice===x?" × 選んだ答え":""),'class="training-option" '+(out?"disabled ":"")+(out&&x===q.correct?'data-correct="true"':""))).join("")+'</div>'+(out?'<div class="training-feedback" role="status"><strong>'+(out.correct?"✓ 正解！":"答え： "+esc(q.correct))+'</strong><p>'+esc(q.explanation)+'</p>'+btn("next","","次の問題へ ›",'class="btn primary"')+'<a class="btn" href="#reaction/'+esc(q.reactionId)+'">この反応を操作して確かめる</a></div>':"")+'</section>':'<section class="panel"><h2>復習する問題はありません</h2><p>すべての復習が終わったよ。別の問題にも挑戦しよう。</p>'+btn("mode","all","すべての問題へ",'class="btn primary"')+'</section>';
 return '<div class="backrow"><a class="btn back" href="#reaction">反応ラボへ</a><a class="btn back" href="#lab">研究所へ</a></div><section class="rx-hero"><div class="eyebrow">CHEMISTRY TRAINING</div><h1>化学反応式トレーニング</h1><p>原子数を数える → 係数を求める → 保存則を確かめる。</p><div class="training-progress"><strong>正解済み '+summary.mastered+' / '+summary.total+'</strong><strong>復習 '+summary.review+'題</strong></div><progress max="60" value="'+summary.mastered+'" aria-label="正解済み問題数"></progress></section>'+filters+task+'<p class="muted">記録は端末内に保存されます。化学式を学ぶモデルであり、実験手順ではありません。</p>';
}
