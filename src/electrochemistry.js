// Conceptual models; no physical construction, reagent preparation or operating instructions.
export const electroSources={
 ph:"https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh",
 indicator:"https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations",
 cell:"https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells",
 electrolysis:"https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis"
};
export const phValues=[3,5,6,7,8,9,11];
export function phModel(ph){
 if(!phValues.includes(ph))return null;
 return {ph,poh:14-ph,hydrogen:10**(-ph),hydroxide:10**(ph-14),kind:ph<7?"酸性":ph>7?"アルカリ性":"中性",btb:ph<=6?"黄色":ph>=7.6?"青色":"緑色付近",color:ph<=6?"#e4c538":ph>=7.6?"#356fb4":"#5a9b61"};
}
// A conceptual Zn/Cu redox ledger: one completed transfer = two electrons.
export const transferSteps=[0,1,2,3,4];
export function cellModel(steps){
 if(!transferSteps.includes(steps))return null;
 return {steps,zincAtoms:4-steps,zincIons:steps,copperIons:4-steps,copperAtoms:steps,electrons:2*steps,zincCharge:2*steps,copperCharge:2*(4-steps),netIonicCharge:8};
}
// Net equation counts only, not apparatus, operating conditions or measured yield.
export function splitModel(steps){
 if(!transferSteps.includes(steps))return null;
 return {steps,water:8-2*steps,hydrogen:2*steps,oxygen:steps,hAtoms:16,oAtoms:8};
}
export const electroModes=[["ph","水溶液の性質・pH"],["cell","電池の電子移動"],["split","電気分解の粒子数"]];
const questions={
 ph:{prompt:"pH 7からpH 6になると、水素イオンの濃度はモデル上どうなる？",options:["10倍になる","10分の1になる","変わらない"],correct:0,explain:"pHが1小さくなると、水素イオンの活量は10倍。希薄な理想モデルでは濃度も約10倍。"},
 cell:{prompt:"電池モデルで外部回路を移動する電子の向きは？",options:["銅側から亜鉛側","亜鉛側から銅側","電子は移動しない"],correct:1,explain:"亜鉛が酸化して電子を放出し、銅イオンが還元されて電子を受け取る。慣用電流は電子と反対向き。"},
 split:{prompt:"水の電気分解の総括式で、水素分子と酸素分子の個数の比は？",options:["1 : 2","1 : 1","2 : 1"],correct:2,explain:"2H₂O → 2H₂ + O₂。原子の種類と総数は変わらない。"}
};
export const newElectroState=()=>({ph:7,cell:0,split:0,answers:{}});
export function electroAction(s,action,value){
 const n=Number(value);
 if(action==="ph"&&phValues.includes(n))return {...s,ph:n};
 if((action==="cell"||action==="split")&&transferSteps.includes(n))return {...s,[action]:n};
 if(Object.hasOwn(questions,action)&&action==="ph-quiz")return s;
 if(action.startsWith("quiz-")){
  const key=action.slice(5),q=Object.hasOwn(questions,key)?questions[key]:null;
  if(q&&Number.isInteger(n)&&n>=0&&n<q.options.length)return {...s,answers:{...s.answers,[key]:n}};
 }
 return s;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn=(a,v,label,extra="")=>'<button type="button" data-electro-action="'+a+'" data-electro-value="'+esc(v)+'" '+extra+'>'+esc(label)+'</button>';
const options=(a,values,n,format=String)=>'<div class="rx-filters">'+values.map(x=>btn(a,x,format(x),'class="rx-filter" aria-pressed="'+(n===x)+'"')).join("")+'</div>';
function chips(text,count,kind="neutral"){return Array.from({length:count},()=>'<span class="adv-chip '+kind+'" aria-hidden="true">'+esc(text)+'</span>').join("")}
function field(title,parts){return '<div><h3>'+title+'</h3><div class="adv-particle-field" role="img" aria-label="'+esc(parts.map(([label,n])=>label+" "+n+"個").join("、"))+'">'+parts.map(([label,n,kind])=>chips(label,n,kind)).join("")+(parts.every(x=>x[1]===0)?'<span>0個</span>':"")+'</div></div>'}
function quiz(id,s){const q=questions[id],selected=s.answers[id];return '<section class="panel electro-quiz"><h2>わかったか確認しよう</h2><p>'+q.prompt+'</p><div class="training-options">'+q.options.map((x,i)=>btn("quiz-"+id,i,x,'class="training-option" aria-pressed="'+(selected===i)+'"')).join("")+'</div>'+(Number.isInteger(selected)?'<p class="particle-result" role="status"><strong>'+(selected===q.correct?"✓ 正解！":"もう一度考えてみよう")+'</strong><span>'+q.explain+'</span></p>':"")+'</section>'}
export function electroEntry(mode="ph"){
 const map={ph:["BTB","水溶液の性質を調べる","指示薬の色・酸性・中性・アルカリ性"],cell:["e⁻ →","電池と電気分解を考える","電子移動と原子数の保存"]},a=map[mode]||map.ph;
 return '<a class="reaction-entry electro-entry" href="#electro/'+mode+'"><span class="reaction-entry-art" aria-hidden="true">'+a[0]+'</span><span><strong>'+a[1]+'</strong><small>'+a[2]+'</small></span><span aria-hidden="true">›</span></a>';
}
function phPage(s){
 const m=phModel(s.ph);
 return '<section class="panel adv-work"><h2>BTB溶液の色をくらべよう</h2><p>水溶液のpHを表すモデルの値を選び、指示薬の色と性質を確かめよう。</p>'+options("ph",phValues,s.ph,n=>"pH "+n)+'<div class="electro-ph-layout"><div class="electro-beaker" role="img" aria-label="BTBの色 '+m.btb+'"><div class="electro-liquid" style="--indicator:'+m.color+'"></div><strong>'+m.btb+'</strong></div><div class="particle-result" aria-live="polite"><strong>pH '+m.ph+' · '+m.kind+'</strong><span>BTBの色：'+m.btb+'</span><span>pOH ≈ '+m.poh+'</span><span>水素イオン濃度 ≈ 10<sup>−'+m.ph+'</sup> mol/L</span><span>水酸化物イオン濃度 ≈ 10<sup>−'+m.poh+'</sup> mol/L</span></div></div><p>pHの数が1違うと、水素イオンの活量は10倍違う。色だけでは正確なpHを決められない。</p><p class="muted">25℃付近・希薄な理想水溶液の概念モデル。pHは本来活量で定義し、ここでは濃度で近似。BTBの変色域はおよそpH 6.0〜7.6、色は画面上の近似。実在の液体のpH測定・薬品調製・混合方法ではない。</p></section>';
}
function cellPage(s){
 const m=cellModel(s.cell);
 return '<section class="panel adv-work"><h2>電子はどちらへ移動する？</h2><p>亜鉛と銅イオンの酸化還元を記号で追い、電池のしくみを考える。</p>'+options("cell",transferSteps,s.cell,n=>n===0?"はじめ":n+"回の移動")+'<div class="electro-flow" aria-label="亜鉛側から銅側へ電子が移動"><strong>亜鉛側（酸化）</strong><div><b>e⁻ →</b><small>電子の移動</small><small>'+m.electrons+'個（累計モデル）</small></div><strong>銅側（還元）</strong></div><div class="particle-compare">'+field("亜鉛側",[["Zn",m.zincAtoms],["Zn²⁺",m.zincIons,"plus"]])+field("銅側",[["Cu²⁺",m.copperIons,"plus"],["Cu",m.copperAtoms]])+'</div><div class="particle-result" aria-live="polite"><strong>電子移動 '+m.electrons+'個</strong><span>酸化：Zn → Zn²⁺ + 2e⁻</span><span>還元：Cu²⁺ + 2e⁻ → Cu</span><span>全体：Zn + Cu²⁺ → Zn²⁺ + Cu</span><span>Zn原子の総数4、Cu原子の総数4。電子の放出数と受け取る数は等しい。</span></div><p class="muted">ダニエル電池の原理を表す反応の記帳モデル。2つの区画の電気的中性はイオンの移動で保たれるが、ここでは対イオンと水を省略。慣用電流の方向は電子と逆。電池を組み立てる手順・電圧・反応条件は示さない。</p></section>';
}
function splitPage(s){
 const m=splitModel(s.split);
 return '<section class="panel adv-work"><h2>水の分子は何に変わる？</h2><p>電気エネルギーによる水の分解を、原子数だけを数えるモデルで見よう。</p><div class="adv-equation">2H₂O → 2H₂ + O₂</div>'+options("split",transferSteps,s.split,n=>n===0?"はじめ":n+"組の変化")+'<div class="electro-split-grid">'+field("残っている水",[["H₂O",m.water]])+field("生成した水素",[["H₂",m.hydrogen]])+field("生成した酸素",[["O₂",m.oxygen]])+'</div><div class="particle-result" aria-live="polite"><strong>水素分子 '+m.hydrogen+'個 ／ 酸素分子 '+m.oxygen+'個</strong><span>残りの水 '+m.water+'分子</span><span>全体：水素原子 '+m.hAtoms+'個・酸素原子 '+m.oAtoms+'個（変化なし）</span></div><p class="muted">反応式の総括モデル。数は任意の粒子個数であり、実際の生成量・気体の体積・電力・電圧・電解質・装置・運転条件は扱わない。家庭で再現しない。</p><a class="btn" href="#reaction/water-split">反応式の係数を確かめる ›</a></section>';
}
export function electroPage(mode,s){
 const id=electroModes.some(x=>x[0]===mode)?mode:"ph",views={ph:phPage,cell:cellPage,split:splitPage};
 return '<div class="backrow"><a class="btn back" href="#lab">研究所へ戻る</a><a class="btn back" href="#course">学年から選ぶ</a></div><section class="rx-hero"><div class="eyebrow">ELECTROCHEMISTRY LAB</div><h1>水溶液と電気化学</h1><p>色・イオン・電子の移動を、記号と数で理解しよう。</p></section><div class="adv-tabs">'+electroModes.map(([key,label])=>'<a class="rx-filter" href="#electro/'+key+'" '+(key===id?'aria-current="page"':"")+'>'+label+'</a>').join("")+'</div>'+views[id](s)+quiz(id,s)+'<section class="panel prose"><h2>参考資料</h2><p><a href="'+electroSources.ph+'" target="_blank" rel="noopener noreferrer">pHとpOH</a> ／ <a href="'+electroSources.indicator+'" target="_blank" rel="noopener noreferrer">指示薬</a> ／ <a href="'+electroSources.cell+'" target="_blank" rel="noopener noreferrer">電池</a> ／ <a href="'+electroSources.electrolysis+'" target="_blank" rel="noopener noreferrer">電気分解</a></p><p class="muted">画面内モデルと確認問題。操作状態・回答はセッションのみ。科学専門家の監修前で、実験手順ではありません。</p></section>';
}
