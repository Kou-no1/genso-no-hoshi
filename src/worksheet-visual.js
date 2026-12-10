// master v2.7: question/answer diagrams from the same validated numerical models as the quiz.
// This module is pure rendering. No storage, network, generated scientific imagery or experimental procedures.
import {phaseModel,solutionModel} from "./particle-model.js";
import {ionModel,electrolyteModel,neutralizationModel,moleModel,stoichModel} from "./advanced-chemistry.js";
import {phModel} from "./electrochemistry.js";
import {structureById} from "./molecular-geometry.js";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const visualWorksheetId="genso-s68-visual-review-v1";
export const worksheetSpecs=[
 ["particle-1","保存・予測","particles/phase","粒子の数を予想し、根拠を書く"],
 ["particle-2","量の合成・保存","particles/solution","質量の式を書く"],
 ["particle-4","現象の識別","particles/phase","白く見える部分の正体を説明する"],
 ["ion-1","増減・電荷","advanced/ion","陽子と電子の差を書く"],
 ["ion-3","まとまり・数量関係","advanced/electrolyte","式単位とイオンの個数の関係を書く"],
 ["neutral-1","対応・残数","advanced/neutral","1対1の組を考え、残る数を書く"],
 ["mole-1","比例・単位","advanced/mole","物質量と質量の途中式を書く"],
 ["stoich-1","比・条件推理","advanced/stoich","係数比から計算する"],
 ["ph-3","指数・比","electro/ph","指数の差から倍率を考える"],
 ["geometry-1","形の識別・説明","structure/water","分子の形を描いて説明する"]
].map(([questionId,operation,route,writing])=>({worksheetId:visualWorksheetId,questionId,operation,route,writing,review:"未レビュー"}));
const token=(s,kind="")=>'<span class="ws-token '+kind+'">'+esc(s)+'</span>';
const group=(label,tokens)=>'<div class="ws-group"><small>'+esc(label)+'</small><div class="ws-tokens">'+tokens+'</div></div>';
const arrow='<span class="ws-arrow" aria-hidden="true">→</span>';
const blank='<span class="ws-blank">?</span>';
const repeat=(n,label,kind="")=>Array.from({length:n},()=>token(label,kind)).join("");
const flow=(...parts)=>'<div class="ws-flow">'+parts.join(arrow)+'</div>';
const eq=(s)=>'<div class="ws-eq">'+esc(s)+'</div>';
const answerOnly=(a,student,teacher)=>a?teacher:student;
export function worksheetDiagram(id,answer=false){
 let body="",label="";
 switch(id){
 case "particle-1":{
  const m=phaseModel("solid"),g=phaseModel("gas");
  label=answer?"水分子の数を比べる模式図（○1つ＝水分子1個）":"氷と気体の予想欄（○1つ＝水分子1個）";
  body=flow(group("氷",repeat(m.count,"","dot")),group("気体",answer?repeat(g.count,"","dot"):blank));break;}
 case "particle-2":{
  const m=solutionModel(100,8,true);label="水と砂糖の質量関係";
  body=flow(group("混ぜる前",token(m.water+" g")+token("＋")+token(m.sugar+" g")),group("溶けた後",answer?token(m.total+" g"):blank));break;}
 case "particle-4":
  label=answer?"水蒸気と白い湯気の違い":"白い湯気を考える模式図";
  body=answer?flow(group("水蒸気",token("見えない")),group("白い湯気",repeat(5,"","dot")+token("水滴"))):'<div class="ws-plume" aria-hidden="true"><span>○ ○</span><span>○ ○ ○</span><span>○ ○</span><b>白い部分 ?</b></div>';break;
 case "ion-1":{
  const m=ionModel("Mg",-2);label="陽子と電子の個数の関係";
  body=flow(group("中性原子",token("陽子 "+m.z)+token("電子 "+m.z)),group("電子を2個失う",token("陽子 "+m.z)+(answer?token("電子 "+m.electrons)+token("電荷 +"+m.charge):blank)));break;}
 case "ion-3":{
  const m=electrolyteModel("calcium",3);label="塩化カルシウムの式単位とイオン";
  body=flow(group("式単位",repeat(m.units,"CaCl₂")),group("水中",answer?repeat(m.particles[0].count,"Ca²⁺","positive")+repeat(m.particles[1].count,"Cl⁻","negative"):blank));break;}
 case "neutral-1":{
  const m=neutralizationModel(5,2);label="中和前後の粒子数を表す簡略図";
  body=flow(group("中和前",repeat(m.h,"H⁺","positive")+repeat(m.oh,"OH⁻","negative")),group("中和後",answer?repeat(m.leftH,"H⁺","positive")+repeat(m.water,"H₂O"):blank));break;}
 case "mole-1":{
  const m=moleModel("carbon-dioxide",2);label="二酸化炭素の物質量と質量";
  body=flow(group("1 molあたり",token(m.molarMass+" g")),group(m.n+" mol",answer?token(m.mass+" g"):blank));break;}
 case "stoich-1":{
  const m=stoichModel("water",3,1);label="水生成の理論物質量モデル";
  body=flow(group("反応前",token("H₂ "+m.reactants[0].initial+" mol")+token("O₂ "+m.reactants[1].initial+" mol")),group("反応後",answer?token("H₂O "+m.products[0].amount+" mol")+token("余るH₂ "+m.reactants[0].remaining+" mol"):blank));break;}
 case "ph-3":{
  const a=phModel(3),b=phModel(5);label="pHの値の比較";
  body=answer?eq("10⁻³ ÷ 10⁻⁵ ＝ 100"):flow(group("pH "+a.ph,token("10⁻³")),group("pH "+b.ph,token("10⁻⁵")))+eq("倍率 ＝ ?");break;}
 case "geometry-1":{
  const a=structureById.water,b=structureById["carbon-dioxide"];const pts=a.atoms.map(p=>[50+35*p.x,16-35*p.y]);const [o,h1,h2]=pts;const dot=(p,r,s)=>'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+r+'" fill="white" stroke="currentColor"/><text x="'+p[0]+'" y="'+(p[1]+3)+'" font-size="10" fill="currentColor" text-anchor="middle">'+s+'</text>';label=answer?"水分子の折れ線形と二酸化炭素の直線形":"分子式から形を考える欄";
  body=answer?'<div class="ws-geometry"><div><svg viewBox="0 0 100 60" role="img" aria-label="水分子の折れ線形"><path d="M'+o.join(" ")+' L'+h1.join(" ")+' M'+o.join(" ")+' L'+h2.join(" ")+'" stroke="currentColor" stroke-width="2"/>'+dot(o,11,"O")+dot(h1,8,"H")+dot(h2,8,"H")+'</svg><small>'+a.formula+' 約'+a.angle+'°（模式図）</small></div><div>'+eq("O=C=O")+'<small>'+b.formula+' '+b.angle+'°</small></div></div>':flow(group(a.formula,blank),group(b.formula,blank));break;}
 default:throw Error("Unknown visual worksheet question "+id);
 }
 return '<figure class="ws-diagram" aria-label="'+esc(label)+'">'+body+'<figcaption>'+esc(label)+'</figcaption></figure>';
}
function writeArea(q,number){const spec=worksheetSpecs.find(s=>s.questionId===q.id);return '<div class="ws-write"><span class="ws-answer">答え（記号）：<span></span></span><small>'+esc(spec.writing)+'</small><div class="ws-lines" data-writing-kind="'+(q.id==='geometry-1'?'sketch':'reason')+'" aria-label="考えを書く欄"></div></div>';}
export function renderVisualWorksheet(questions){
 if(questions.length!==10||questions.some((q,i)=>q.id!==worksheetSpecs[i].questionId))throw Error("Worksheet question order mismatch");
 const render=(q,i,answer)=>'<li class="ws-item" data-worksheet-question="'+q.id+'"><div class="ws-item-title"><strong>問'+(i+1)+'</strong> '+esc(answer?String.fromCharCode(65+q.options.indexOf(q.answer))+'：'+q.answer:q.prompt)+'</div><div class="ws-item-grid">'+worksheetDiagram(q.id,answer)+'<div class="ws-content">'+(answer?'<p>'+esc(q.explain)+'</p><small class="ws-next">アプリで確かめる：'+esc(worksheetSpecs[i].operation)+'</small>':'<div class="cross-paper-options">'+q.options.map((o,j)=>'<span>'+String.fromCharCode(65+j)+'．'+esc(o)+'</span>').join("")+'</div>'+writeArea(q,i+1))+'</div></div></li>';
 const page=(start,answer,index)=>'<div class="cross-paper ws-sheet" data-sheet-kind="'+(answer?"answer":"student")+'"><div class="cross-paper-head"><small>まなびたね SCIENCE ／ 元素のほし</small><h1>'+(answer?"解答・解説":"化学の見えない粒子を考えよう")+'</h1><p>'+(answer?"図と計算を使って考え方を確かめよう。":"問"+(start+1)+"〜"+(start+5)+"　日付：＿＿＿＿＿＿　名前（任意）：＿＿＿＿＿＿")+'</p></div><p class="ws-instruction">'+(answer?"正答と考え方。図は学習用の模式図です。":"図を見て選び、答えと考え方を記入しよう。? の枠には必要に応じて図や数を書いてね。")+'</p><ol class="'+(answer?"cross-paper-solutions":"cross-paper-questions")+'">'+questions.slice(start,start+5).map((q,i)=>render(q,start+i,answer)).join("")+'</ol><footer>'+index+' / 4　｜　無料見本　｜　実験手順ではありません。'+(answer?"　科学レビュー前":"")+'</footer></div>';
 return '<div class="cross-worksheet-screen"><div class="backrow"><a class="btn back" href="#chem-review">練習へ戻る</a></div><section class="rx-hero"><h1>化学トレーニング・図解付き無料見本</h1><p>10問・A4縦4ページ。前半2ページは問題、後半2ページは解答解説。紙だけでも学べます。</p></section><div class="rx-actions"><button class="btn primary" type="button" data-cross-print>印刷する（A4・4ページ）</button><a class="btn" href="#chem-review">画面で練習する</a></div><p>アプリでは研究所の各モデルを操作し、紙で考えて、総合トレーニングへ戻って復習できます。</p></div>'+page(0,false,1)+page(5,false,2)+page(0,true,3)+page(5,true,4);
}
