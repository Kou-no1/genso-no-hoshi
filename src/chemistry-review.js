// Cross-topic review. All question state stays in memory; never writes learning storage.
import {solutionModel,phaseModel} from "./particle-model.js";
import {ionModel,electrolyteModel,neutralizationModel,moleModel,stoichModel} from "./advanced-chemistry.js";
import {phModel,cellModel,splitModel} from "./electrochemistry.js";
import {structureById} from "./molecular-geometry.js";
export const reviewTopics=[
 ["particle","状態変化・溶解","particles/solution"],["ion","イオン・電離","advanced/ion"],["neutral","中和","advanced/neutral"],["mole","物質量・質量","advanced/mole"],["stoich","化学反応量","advanced/stoich"],["electric","電池・電気分解","electro/cell"],["ph","pH・指示薬","electro/ph"],["geometry","分子構造・結合","structure/water"]
].map(([id,label,route])=>({id,label,route}));
const q=(topic,n,prompt,answer,wrong,explain)=>({id:topic+"-"+n,topic,prompt,answer:String(answer),options:[String(answer),...wrong.map(String)],explain});
const sol=solutionModel(100,8,true),sol2=solutionModel(200,12,true),ion=ionModel("Mg",-2),chloride=ionModel("Cl",1),salt=electrolyteModel("calcium",3),neutral=neutralizationModel(5,2),neutral2=neutralizationModel(2,6),mole=moleModel("carbon-dioxide",2),mole2=moleModel("salt",0.5),st=stoichModel("water",3,1),st2=stoichModel("magnesium",2,2),cell=cellModel(3),split=splitModel(2),ph=phModel(5);
const raw=[
 q("particle",1,"氷・水・水蒸気で同じ水分子を12個ずつ表すモデル。気体になったときの分子数は？",phaseModel("gas").count+"個",["6個","24個"],"状態が変わっても、閉じた系では水分子の種類と数は変わらない。"),
 q("particle",2,"水100 gに砂糖8 gがすべて溶けるモデル。全体の質量は？",sol.total+" g",["100 g","92 g"],"100 + 8 = 108 g。外へ出ない限り全体の質量は保存される。"),
 q("particle",3,"水200 gに砂糖12 gがすべて溶けた。質量パーセント濃度の目安は？",sol2.concentration.toFixed(1)+" %",["6.0 %","17.7 %"],"溶質の質量 ÷ 溶液の質量 × 100。12 ÷ 212 × 100 ≈ 5.7 %。"),
 q("particle",4,"目に見える白い湯気の主な正体は？","小さな液体の水滴",["酸素分子","目に見える水蒸気そのもの"],"水蒸気そのものは目に見えない。冷えて生じた細かな水滴が白く見える。"),
 q("particle",5,"水が氷になるとき、何が変化する？","水分子の並び方",["水分子が水素原子に分解する","酸素原子の数が増える"],"状態変化では水分子の組成は変わらない。配置や運動の様子が変わる。"),
 q("ion",1,"Mgの陽子は12個。電子を2個失うと電荷はいくつ？","+"+ion.charge,["−2","0"],"陽子12個 − 電子10個 = +2。"),
 q("ion",2,"Clの陽子は17個。電子を1個受け取ると電子数はいくつ？",chloride.electrons+"個",["16個","17個"],"17 + 1 = 18個。負の電荷をもつ。"),
 q("ion",3,"CaCl₂の3式単位がすべて分かれる理想モデル。Cl⁻は何個？",salt.particles[1].count+"個",["3個","9個"],"1式単位につきCl⁻が2個。3 × 2 = 6個。"),
 q("ion",4,"食塩が水に溶けた理想モデルで、Na⁺とCl⁻の全電荷は？","0",["+1","−1"],"等しい個数の+1と−1を足し合わせる。溶液全体は電気的に中性。"),
 q("ion",5,"砂糖が水に溶けたとき、粒子はどう表す？","砂糖分子のまま広がる",["必ず正イオンになる","原子核が分かれる"],"砂糖は分子性の非電解質。溶けただけでイオンにはならない。"),
 q("neutral",1,"H⁺が5個、OH⁻が2個のモデル。中和後にH⁺は何個残る？",neutral.leftH+"個",["2個","7個"],"1対1で2組が反応するため、5 − 2 = 3個。"),
 q("neutral",2,"H⁺が2個、OH⁻が6個。中和後にOH⁻は何個残る？",neutral2.leftOH+"個",["2個","8個"],"6 − 2 = 4個。アルカリ性側のモデルになる。"),
 q("neutral",3,"H⁺が4個、OH⁻が4個の理想中和モデル。どちらが余る？","どちらも余らない",["H⁺だけ","OH⁻だけ"],"1対1で4組が反応する。強酸・強塩基の簡略モデル。"),
 q("neutral",4,"中和を表す簡略式 H⁺ + OH⁻ → □。□に入るものは？","H₂O",["H₂","O₂"],"水素イオンと水酸化物イオンの組から水を表す。水和した水素イオンは簡略表記している。"),
 q("neutral",5,"中和モデルで対イオンを省略して表示している。実際の溶液全体の電荷は？","電気的に中性",["必ず正","必ず負"],"酸性・アルカリ性と溶液全体の正負の電荷は別の概念。"),
 q("mole",1,"CO₂のモル質量を44 g/molとすると、2 molの質量は？",mole.mass+" g",["22 g","44 g"],"質量 = 物質量 × モル質量。2 × 44 = 88 g。"),
 q("mole",2,"NaClのモル質量を58.5 g/molとすると、0.5 molの質量は？",mole2.mass+" g",["58.5 g","117 g"],"0.5 × 58.5 = 29.25 g。NaClは式単位で数える。"),
 q("mole",3,"1 molに含まれる指定した粒子の個数の定義値は？","6.02214076 × 10²³",["6.02214076 × 10¹²","6.02214076 × 10²⁶"],"アボガドロ定数は正確に6.02214076 × 10²³ mol⁻¹。"),
 q("mole",4,"O₂を2 mol数えるとき、O原子の物質量は？","4 mol",["1 mol","2 mol"],"O₂分子1個にはO原子が2個含まれる。"),
 q("mole",5,"水18 g、CO₂44 gを学習用の丸め値で比べると、指定した分子の物質量は？","どちらも約1 mol",["CO₂だけ約2 mol","水だけ約2 mol"],"それぞれの質量を各モル質量で割ると約1 mol。"),
 q("stoich",1,"2H₂ + O₂ → 2H₂O。H₂ 3 molとO₂ 1 molの理論モデルで生成する水は？",st.products[0].amount+" mol",["1 mol","3 mol"],"O₂が不足する側で反応進行量は1 mol。水は2 mol。"),
 q("stoich",2,"同じ水生成モデルで、反応しないで残るH₂は？",st.reactants[0].remaining+" mol",["0 mol","2 mol"],"H₂ 3 molから2 mol分を消費するため1 mol余る。"),
 q("stoich",3,"2Mg + O₂ → 2MgO。Mg 2 molとO₂ 2 molの理論モデルで余るO₂は？",st2.reactants[1].remaining+" mol",["0 mol","2 mol"],"Mg 2 molにはO₂ 1 mol分が対応する。"),
 q("stoich",4,"C + O₂ → CO₂の式で、CとO₂の物質量の比は？","1 : 1",["1 : 2","2 : 1"],"化学反応式の係数は物質量の比を表す。"),
 q("stoich",5,"理論生成量と実際の生成量の関係について適切なのは？","実際は条件などにより異なり得る",["必ず同じ量になる","原子数の保存は無関係"],"理論生成量は完全に反応するという仮定での量。実際の反応や収率とは区別する。"),
 q("electric",1,"亜鉛・銅の電池モデルでZnがZn²⁺になるのは？","酸化",["還元","状態変化"],"Znは電子を2個失う。電子を失う変化が酸化。"),
 q("electric",2,"Zn/Cu記帳モデルで3回の電子移動が完了した。累計の電子数は？",cell.electrons+"個",["3個","12個"],"1回につき電子2個。3 × 2 = 6個。"),
 q("electric",3,"電子を受け取ってCu²⁺がCuになるのは？","還元",["酸化","溶解"],"電子を受け取る変化を還元という。"),
 q("electric",4,"水分解の粒子モデルで水素分子4個が生成した。酸素分子の数は？",split.oxygen+"個",["4個","8個"],"2H₂O → 2H₂ + O₂。分子数比は2:1。"),
 q("electric",5,"水分解の前後で変わらないものは？","元素ごとの原子数",["水分子だけの個数","気体分子の個数"],"化学反応の前後で原子の種類と総数が保存される。"),
 q("ph",1,"25℃付近の理想水溶液でpH 5の水素イオン濃度の近似値は？","10⁻⁵ mol/L",["10⁻⁹ mol/L","5 mol/L"],"pHを濃度で近似すると [H⁺] ≈ 10⁻⁵ mol/L。"),
 q("ph",2,"pH 5の理想モデルでpOHは？",String(ph.poh),["5","7"],"25℃付近では pH + pOH ≈ 14。"),
 q("ph",3,"pH 3とpH 5の水素イオン活量を比べる。pH 3は何倍？","100倍",["2倍","10倍"],"pHが2小さいと活量は10²倍。"),
 q("ph",4,"BTBの緑色付近が示す性質の目安は？","中性付近",["強い酸性","強いアルカリ性"],"BTBの変色域はおよそpH 6.0〜7.6。色だけで正確なpHは決まらない。"),
 q("ph",5,"指示薬の色を見ただけで分かることとして適切なのは？","酸性・中性付近・アルカリ性の目安",["正確なpHの小数値","水溶液の全成分"],"色はおおまかな性質の判断に使う。厳密なpH測定や成分の識別とは違う。"),
 q("geometry",1,"H₂OとCO₂を比較。折れ線形の分子は？","H₂O",["CO₂","どちらも直線形"],"水のOには非共有電子対が2組あり、H–O–Hは折れ線形。"),
 q("geometry",2,"CO₂の結合角の目安は？",structureById["carbon-dioxide"].angle+"°",["約104.5°","90°"],"O=C=Oは一直線上にある。"),
 q("geometry",3,"CH₄の球棒モデルを回転した。実際の結合角はどうなる？","回転前と同じ",["90°になる","回転に応じて変わる"],"見え方が変わるだけで、3D座標の原子間距離と角度は変わらない。"),
 q("geometry",4,"NH₃の分子の形を、平面の三角形ではなく何と呼ぶ？","三角すい形",["正四面体形","直線形"],"Nの非共有電子対と3つの結合を区別する。"),
 q("geometry",5,"固体の塩化ナトリウムの粒子の並びとして適切なのは？","Na⁺とCl⁻が規則的に並ぶ",["独立したNaCl分子だけが並ぶ","金属原子だけが並ぶ"],"食塩はイオン結晶。NaClは構成比を示す式単位。")
];
export const reviewQuestions=raw.map((r,i)=>{const shift=(i*2+1)%r.options.length;return {...r,options:[...r.options.slice(shift),...r.options.slice(0,shift)]}});
export const reviewById=Object.fromEntries(reviewQuestions.map(r=>[r.id,r]));
export const newReviewState=()=>({topic:"all",id:null,answers:{}});
export function reviewPool(s){return reviewQuestions.filter(q=>s.topic==="all"||s.topic==="retry"&&s.answers[q.id]!==undefined&&s.answers[q.id]!==q.answer||s.topic===q.topic);}
export function currentReviewQuestion(s){
 const list=reviewPool(s),current=Object.hasOwn(reviewById,s.id)?reviewById[s.id]:null;
 return current&&(s.topic==="retry"||list.includes(current))?current:list.find(q=>s.answers[q.id]===undefined)||list[0]||null;
}
export function reviewStats(s){const answered=reviewQuestions.filter(q=>Object.hasOwn(s.answers,q.id));return {answered:answered.length,correct:answered.filter(q=>s.answers[q.id]===q.answer).length,retry:answered.filter(q=>s.answers[q.id]!==q.answer).length};}
export function reviewAction(s,action,value){
 if(action==="topic"&&["all","retry",...reviewTopics.map(t=>t.id)].includes(value))return {...s,topic:value,id:null};
 if(action==="answer"){const q=currentReviewQuestion(s);if(q&&Number.isInteger(Number(value))&&q.options[Number(value)]!==undefined)return {...s,id:q.id,answers:{...s.answers,[q.id]:q.options[Number(value)]}}}
 if(action==="next"){const list=reviewPool(s),current=currentReviewQuestion(s),i=list.indexOf(current);return {...s,id:list.length?list[(i+1)%list.length].id:null};}
 if(action==="reset")return newReviewState();
 return s;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn=(a,v,t,extra="")=>'<button type="button" data-cross-review-action="'+a+'" data-cross-review-value="'+esc(v)+'" '+extra+'>'+esc(t)+'</button>';
export function crossReviewEntry(){return '<a class="reaction-entry cross-review-entry" href="#chem-review"><span class="reaction-entry-art" aria-hidden="true">40問</span><span><strong>化学の総合トレーニング</strong><small>8分野・確認問題・間違えた問題の復習</small></span><span aria-hidden="true">›</span></a>';}
export function crossReviewPage(s){
 const q=currentReviewQuestion(s),stats=reviewStats(s),selected=q?s.answers[q.id]:undefined,t=q?reviewTopics.find(t=>t.id===q.topic):null;
 const choose=[{id:"all",label:"全分野"},{id:"retry",label:"まちがい復習（"+stats.retry+"）"},...reviewTopics].map(t=>btn("topic",t.id,t.label,'class="rx-filter" aria-pressed="'+(t.id===s.topic)+'"')).join("");
 const content=q?'<section class="panel cross-question"><small>'+t.label+' · '+(reviewQuestions.indexOf(q)+1)+' / 40</small><h2>'+esc(q.prompt)+'</h2><div class="training-options">'+q.options.map((o,i)=>btn("answer",i,o,'class="training-option" aria-pressed="'+(o===selected)+'"')).join("")+'</div>'+(selected!==undefined?'<div class="particle-result" role="status"><strong>'+(selected===q.answer?"✓ 正解！":"もう一度考えよう")+'</strong><span>'+esc(q.explain)+'</span><a class="btn" href="#'+t.route+'">関連モデルで確認 ›</a></div>':"")+'<div class="rx-actions">'+btn("next","","次の問題へ",'class="btn primary"')+'</div></section>':'<section class="panel cross-question"><h2>復習する問題はありません</h2><p>全分野や好きな分野を選んでみよう。</p>'+btn("topic","all","全分野へ",'class="btn primary"')+'</section>';
 return '<div class="backrow"><a class="btn back" href="#lab">研究所へ</a><a class="btn back" href="#course">学年別コースへ</a></div><section class="rx-hero"><div class="eyebrow">CHEMISTRY REVIEW</div><h1>化学の総合トレーニング</h1><p>モデルで学んだことを、8分野40問で確かめよう。</p><div class="cross-stats"><span>回答 '+stats.answered+' / 40</span><span>正解 '+stats.correct+'</span><span>要復習 '+stats.retry+'</span></div></section><div class="rx-filters">'+choose+'</div>'+content+'<section class="panel prose"><h2>紙で確認したい人へ</h2><a class="btn" href="#chem-review/worksheet">無料の印刷見本（10問＋解説）を見る ›</a><p class="muted">この総合練習はセッション内のみ。ページを再読み込みするとリセットされ、既存の学習記録・バックアップを変更しません。未回答を苦手とは判定しません。</p>'+btn("reset","","この練習の回答を消す",'class="btn"')+'</section>';
}
export const worksheetQuestions=["particle-1","particle-2","particle-4","ion-1","ion-3","neutral-1","mole-1","stoich-1","ph-3","geometry-1"].map(id=>reviewById[id]);
export function reviewWorksheet(){
 const exercises=worksheetQuestions.map((q,i)=>'<li><strong>問'+(i+1)+'</strong> '+esc(q.prompt)+'<div class="cross-paper-options">'+q.options.map((o,j)=>'<span>'+String.fromCharCode(65+j)+'．'+esc(o)+'</span>').join("")+'</div><span class="cross-answer-line">答え：＿＿＿＿</span></li>').join("");
 const solutions=worksheetQuestions.map((q,i)=>'<li><strong>問'+(i+1)+'　'+String.fromCharCode(65+q.options.indexOf(q.answer))+'：'+esc(q.answer)+'</strong><p>'+esc(q.explain)+'</p></li>').join("");
 return '<div class="cross-worksheet-screen"><div class="backrow"><a class="btn back" href="#chem-review">練習へ戻る</a></div><section class="rx-hero"><h1>化学トレーニング・無料印刷見本</h1><p>基礎から発展まで10問。解答・解説は別紙。A4縦2ページ想定。</p></section><div class="rx-actions"><button class="btn primary" type="button" data-cross-print>印刷する</button><a class="btn" href="#chem-review">画面で練習する</a></div></div><div class="cross-paper"><div class="cross-paper-head"><small>まなびたね SCIENCE ／ 元素のほし</small><h1>化学トレーニング　無料見本</h1><p>基礎〜発展・10問　　日付：＿＿＿＿＿＿　　名前（任意）：＿＿＿＿＿＿</p></div><p>正しいものを1つ選び、記号を書こう。計算は余白を使おう。</p><ol class="cross-paper-questions">'+exercises+'</ol><footer>1 / 2　　学習用のモデル問題です。実験の手順ではありません。</footer></div><div class="cross-paper"><div class="cross-paper-head"><small>まなびたね SCIENCE ／ 元素のほし</small><h1>解答・解説</h1><p>間違えた問題は、対応する画面のモデルで確かめよう。</p></div><ol class="cross-paper-solutions">'+solutions+'</ol><footer>2 / 2　　無料見本・科学レビュー前</footer></div>';
}
