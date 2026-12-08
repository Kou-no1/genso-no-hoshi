// Deterministic, non-scale explanatory models. No experimental procedures.
export const phaseIds=["solid","liquid","gas"];
export const phaseInfo={
 solid:{label:"氷（固体）",note:"水分子は規則的に並び、決まった位置の近くで振動する。氷にはすき間のある構造がある。",motion:"位置の近くで振動"},
 liquid:{label:"水（液体）",note:"水分子は近くに集まりながら、互いの位置を変えて動く。氷より水のほうが密度が大きい。",motion:"近くで位置を変える"},
 gas:{label:"水蒸気（気体）",note:"水分子は互いに離れて空間を動く。水蒸気は目に見えない。白い湯気は主に小さな液体の水滴。",motion:"離れて空間を動く"}
};
const solidPoints=Array.from({length:12},(_,i)=>({x:20+(i%4)*20+(Math.floor(i/4)%2?5:0),y:57+Math.floor(i/4)*15}));
const liquidPoints=[{x:26,y:68},{x:38,y:70},{x:50,y:67},{x:62,y:70},{x:74,y:68},{x:31,y:80},{x:43,y:81},{x:55,y:78},{x:67,y:81},{x:38,y:91},{x:50,y:90},{x:62,y:91}];
const gasPoints=[{x:12,y:15},{x:40,y:10},{x:77,y:14},{x:28,y:35},{x:65,y:38},{x:90,y:45},{x:12,y:62},{x:48,y:57},{x:73,y:72},{x:28,y:85},{x:56,y:90},{x:90,y:90}];
export function phaseModel(id){if(!phaseIds.includes(id))return null;return {id,...phaseInfo[id],points:id==="solid"?solidPoints:id==="liquid"?liquidPoints:gasPoints,count:12,relativeMass:12};}
export const waterAmounts=[100,200],sugarAmounts=[4,8,12];
export function solutionModel(water,sugar,mixed){
 if(!waterAmounts.includes(water)||!sugarAmounts.includes(sugar)||typeof mixed!=="boolean")return null;
 // Each square represents 1 g sugar, not a molecule; water field is not a quantitative particle count.
 const points=Array.from({length:sugar},(_,i)=>mixed?{x:14+(i%4)*24+(Math.floor(i/4)%2?4:0),y:29+Math.floor(i/4)*25}:{x:16+(i%6)*13,y:83+Math.floor(i/6)*10});
 return {water,sugar,mixed,points,total:water+sugar,concentration:sugar/(water+sugar)*100};
}
export const newParticleState=()=>({phase:"solid",water:100,sugar:4,mixed:false,phasePrediction:null,solutionPrediction:null});
export function particleAction(s,action,value){
 if(action==="phase"&&phaseIds.includes(value))return {...s,phase:value};
 if(action==="water"&&waterAmounts.includes(Number(value)))return {...s,water:Number(value),mixed:false,solutionPrediction:null};
 if(action==="sugar"&&sugarAmounts.includes(Number(value)))return {...s,sugar:Number(value),mixed:false,solutionPrediction:null};
 if(action==="mix")return {...s,mixed:true};
 if(action==="unmix")return {...s,mixed:false,solutionPrediction:null};
 if(action==="predict-phase"&&["same","more","less"].includes(value))return {...s,phasePrediction:value};
 if(action==="predict-solution"&&["same","more","less"].includes(value))return {...s,solutionPrediction:value};
 return s;
}
const btn=(a,v,label,extra="")=>'<button type="button" data-particle-action="'+a+'" data-particle-value="'+v+'" '+extra+'>'+label+'</button>';
const choice=(a,v,label,selected)=>btn(a,v,label,'class="rx-filter" aria-pressed="'+selected+'"');
function phaseArt(m){return '<div class="particle-vessel phase-vessel" role="img" aria-label="'+m.label+'の水分子12個の模式図。'+m.motion+'">'+m.points.map(p=>'<span class="water-molecule" aria-hidden="true" style="--x:'+p.x+'%;--y:'+p.y+'%"><i>H</i><b>O</b><i>H</i></span>').join("")+'</div>';}
function solutionArt(m){return '<div class="particle-vessel solution-vessel '+(m.mixed?'mixed':'before')+'" role="img" aria-label="水'+m.water+'グラム、砂糖'+m.sugar+'グラム。'+(m.mixed?'水全体に広がった模式図':'混ぜる前の模式図')+'"><div class="water-field" aria-hidden="true"></div>'+m.points.map(p=>'<span class="sugar-unit" aria-hidden="true" style="--x:'+p.x+'%;--y:'+p.y+'%">S</span>').join("")+'</div>'}
const predictions=[["same","変わらない"],["more","増える"],["less","減る"]];
function predict(type,answer,explanation){return '<div class="particle-predict"><h3>予想してみよう</h3><p>全体の重さはどうなる？</p><div class="rx-filters">'+predictions.map(([id,label])=>choice("predict-"+type,id,label,answer===id)).join("")+'</div>'+(answer?'<p class="particle-feedback" role="status"><strong>'+(answer==="same"?"✓ 正解！":"もう一度考えよう。")+'</strong> '+explanation+'</p>':"")+'</div>';}
export function particleEntry(){return '<a class="reaction-entry particle-entry" href="#particles/phase"><span class="reaction-entry-art particle-entry-art" aria-hidden="true"><b>氷</b><span>→</span><b>水</b><span>→</span><b>気体</b></span><span><strong>見えない粒子を動かす</strong><small>水の三態・砂糖の溶解・重さの保存</small></span><span aria-hidden="true">›</span></a>';}
export function particlePage(mode,s){
 const solution=mode==="solution",m=solution?solutionModel(s.water,s.sugar,s.mixed):phaseModel(s.phase);
 const content=solution?'<section class="panel particle-work"><h2>砂糖は水の中でどうなる？</h2><p>水と砂糖の量を選んで、溶ける前と後を比べよう。</p><div class="particle-condition"><div><h3>水の重さ</h3><div class="rx-filters">'+waterAmounts.map(n=>choice("water",n,n+" g",s.water===n)).join("")+'</div></div><div><h3>砂糖の重さ</h3><div class="rx-filters">'+sugarAmounts.map(n=>choice("sugar",n,n+" g",s.sugar===n)).join("")+'</div></div></div>'+predict("solution",s.solutionPrediction,"水も砂糖も外へ出なければ、合わせた重さは同じだよ。")+'<div class="particle-compare"><div><h3>混ぜる前</h3>'+solutionArt(solutionModel(s.water,s.sugar,false))+'<p>水 '+m.water+' g ＋ 砂糖 '+m.sugar+' g</p></div><div><h3>'+(s.mixed?'溶けた後':'溶ける前（予想）')+'</h3>'+solutionArt(m)+'<p>'+(s.mixed?'砂糖が全体に広がる':'「溶かす」を押して比べよう')+'</p></div></div><div class="rx-actions">'+btn("mix","","モデルで溶かす",'class="btn primary" '+(s.mixed?"disabled":""))+btn("unmix","","最初に戻す",'class="btn"')+'</div><div class="particle-result" aria-live="polite"><strong>全体 '+m.total+' g</strong><span>'+m.water+' g ＋ '+m.sugar+' g ＝ '+m.total+' g</span>'+(s.mixed?'<span>質量パーセント濃度（中学の発展） '+m.concentration.toFixed(1)+' %</span>':"")+'</div><p class="muted">Sの四角1つ＝砂糖1 gを表す記号（実際の分子ではない）。水は背景で表し、粒子の大きさ・分布・体積・時間・溶解度を定量的に再現しない。砂糖が全量溶ける少量の例に限る。混ぜる前・後はモデル上の閉じた系。</p></section>':'<section class="panel particle-work"><h2>水のすがたを変えてみよう</h2><p>固体・液体・気体のボタンを押して、水分子の並び方をくらべよう。</p><div class="rx-filters">'+phaseIds.map(id=>choice("phase",id,phaseInfo[id].label,s.phase===id)).join("")+'</div>'+predict("phase",s.phasePrediction,"水が外へ出ないと考えると、水分子の数も水全体の質量も変わらない。")+'<div class="particle-phase-layout"><div>'+phaseArt(m)+'</div><div class="particle-result" aria-live="polite"><strong>'+m.label+'</strong><span>H₂Oの分子：'+m.count+'個（モデル）</span><span>相対質量：'+m.relativeMass+'（全状態で同じ）</span><span>動き：'+m.motion+'</span><p>'+m.note+'</p></div></div><p class="muted">同じ水分子12個を数える概念図。位置・分子の形・密度・体積・熱運動の速さは縮尺どおりではない。状態選択は温度・圧力の数値計算ではない。分子の構成は変化しない。</p><a class="btn" href="#lab/temperature">融点・沸点を数値で調べる ›</a></section>';
 return '<div class="backrow"><a class="btn back" href="#lab">研究所へ戻る</a><a class="btn back" href="#course">学年別コースへ</a></div><section class="rx-hero"><div class="eyebrow">PARTICLE LAB</div><h1>粒子のひみつ</h1><p>目に見えない水分子や溶けた物をモデルで考えよう。</p></section><div class="particle-tabs"><a class="rx-filter" href="#particles/phase" '+(!solution?'aria-current="page"':"")+'>水の三態</a><a class="rx-filter" href="#particles/solution" '+(solution?'aria-current="page"':"")+'>物の溶け方</a></div>'+content+'<section class="panel prose"><h2>次は化学変化へ</h2><p>状態変化では分子の種類は変わらない。化学変化では原子の組み合わせが変わる。</p><a class="btn" href="#reaction">反応前後の原子数を比べる ›</a></section>';
}
