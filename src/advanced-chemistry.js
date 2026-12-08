// Symbolic educational models: no real experiment instructions or reaction conditions.
import {reactionById,reactionSpecies,formulaHtml} from "./reaction.js";
export const advancedSources={
 ions:"https://openstax.org/books/chemistry-2e/pages/2-summary",
 electrolytes:"https://openstax.org/books/chemistry-2e/pages/11-2-electrolytes",
 acid:"https://openstax.org/books/chemistry-2e/pages/4-2-classifying-chemical-reactions",
 mole:"https://www.bipm.org/en/si-base-units/mole",
 stoich:"https://openstax.org/books/chemistry-2e/pages/4-3-reaction-stoichiometry",
 yield:"https://openstax.org/books/chemistry-2e/pages/4-summary"
};
export const ionExamples=[
 ["Na","ナトリウム",11,1],["Mg","マグネシウム",12,2],["Al","アルミニウム",13,3],["Cl","塩素",17,-1],["Ca","カルシウム",20,2]
].map(([id,name,z,target])=>({id,name,z,target}));
const superNum=n=>String(n).replace(/[0-9]/g,d=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)]);
export function chargedLabel(id,q){return id+(q?(Math.abs(q)===1?"":superNum(Math.abs(q)))+(q>0?"⁺":"⁻"):"");}
export function ionModel(id,delta){
 const e=ionExamples.find(x=>x.id===id);if(!e||!Number.isInteger(delta)||delta< -3||delta>3)return null;
 const electrons=e.z+delta,charge=e.z-electrons;
 return {...e,electrons,charge,label:chargedLabel(id,charge),targetLabel:chargedLabel(id,e.target),matches:charge===e.target,neutral:charge===0};
}
export const electrolyteExamples=[
 {id:"salt",label:"食塩",formula:"NaCl",kind:"イオン結晶",species:[["Na⁺",1,1],["Cl⁻",1,-1]],equation:"NaCl(s) → Na⁺(aq) + Cl⁻(aq)",note:"水中で結晶をつくるイオンが分かれて広がる。水分子による水和は図で省略。"},
 {id:"calcium",label:"塩化カルシウム",formula:"CaCl₂",kind:"イオン結晶",species:[["Ca²⁺",1,2],["Cl⁻",2,-1]],equation:"CaCl₂(s) → Ca²⁺(aq) + 2Cl⁻(aq)",note:"1式単位あたり正イオン1個と負イオン2個。イオンの個数は違っても全電荷は0。"},
 {id:"sugar",label:"砂糖（スクロース）",formula:"C₁₂H₂₂O₁₁",kind:"分子性物質",species:[["C₁₂H₂₂O₁₁",1,0]],equation:"C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)",note:"砂糖は分子のまま水に広がり、溶けるだけではイオンにならない。"}
];
export const electrolyteAmounts=[1,2,3,4];
export function electrolyteModel(id,units){
 const e=electrolyteExamples.find(x=>x.id===id);if(!e||!electrolyteAmounts.includes(units))return null;
 const particles=e.species.map(([label,ratio,charge])=>({label,count:ratio*units,charge}));
 return {...e,units,particles,total:particles.reduce((n,p)=>n+p.count,0),netCharge:particles.reduce((n,p)=>n+p.count*p.charge,0)};
}
export const acidAmounts=[1,2,3,4,5,6];
export function neutralizationModel(h,oh){
 if(!acidAmounts.includes(h)||!acidAmounts.includes(oh))return null;
 const pairs=Math.min(h,oh),leftH=h-pairs,leftOH=oh-pairs;
 return {h,oh,pairs,leftH,leftOH,water:pairs,kind:leftH?"酸性側":leftOH?"アルカリ性側":"中性の目安",netChargeBefore:h-oh,netChargeAfter:leftH-leftOH};
}
export const avogadro=6.02214076e23;
export const moleExamples=[
 ["water","水","H₂O","分子",18.0],["carbon-dioxide","二酸化炭素","CO₂","分子",44.0],["oxygen","酸素","O₂","分子",32.0],["carbon","炭素","C","原子",12.0],["salt","塩化ナトリウム","NaCl","式単位",58.5]
].map(([id,name,formula,entity,molarMass])=>({id,name,formula,entity,molarMass}));
export const moleAmounts=[0.5,1,2,3];
export function moleModel(id,n){
 const e=moleExamples.find(x=>x.id===id);if(!e||!moleAmounts.includes(n))return null;
 return {...e,n,mass:n*e.molarMass,entities:n*avogadro};
}
export const stoichIds=["carbon","magnesium","water"];
export const stoichAmounts=[1,2,3,4,6];
export function stoichModel(id,a,b){
 if(!stoichIds.includes(id)||!stoichAmounts.includes(a)||!stoichAmounts.includes(b))return null;
 const r=reactionById[id],coeff=r.answer,left=r.left,right=r.right,available=[a,b],extent=Math.min(...available.map((n,i)=>n/coeff[i]));
 const reactants=left.map((symbol,i)=>({symbol,initial:available[i],used:extent*coeff[i],remaining:available[i]-extent*coeff[i],limiting:available[i]-extent*coeff[i]===0}));
 const products=right.map((symbol,i)=>({symbol,amount:extent*coeff[left.length+i]}));
 return {id,r,extent,reactants,products,limiting:reactants.filter(x=>x.limiting).map(x=>x.symbol)};
}
export const advancedModes=[
 ["ion","イオンをつくる"],["electrolyte","電離・溶解"],["neutral","中和を考える"],["mole","物質量 mol"],["stoich","反応量"]
];
export const newAdvancedState=()=>({ion:"Na",delta:0,electrolyte:"salt",units:2,dissolved:false,h:3,oh:2,neutralized:false,mole:"water",n:1,stoich:"carbon",a:2,b:1});
export function advancedAction(s,action,value){
 const n=Number(value);
 switch(action){
 case "ion":return ionExamples.some(x=>x.id===value)?{...s,ion:value,delta:0}:s;
 case "electron":return [1,-1].includes(n)?{...s,delta:Math.min(3,Math.max(-3,s.delta+n))}:s;
 case "ion-reset":return {...s,delta:0};
 case "electrolyte":return electrolyteExamples.some(x=>x.id===value)?{...s,electrolyte:value,dissolved:false}:s;
 case "units":return electrolyteAmounts.includes(n)?{...s,units:n,dissolved:false}:s;
 case "dissolve":return {...s,dissolved:true};
 case "dissolve-reset":return {...s,dissolved:false};
 case "h":case "oh":return acidAmounts.includes(n)?{...s,[action]:n,neutralized:false}:s;
 case "neutralize":return {...s,neutralized:true};
 case "neutral-reset":return {...s,neutralized:false};
 case "mole":return moleExamples.some(x=>x.id===value)?{...s,mole:value}:s;
 case "n":return moleAmounts.includes(n)?{...s,n}:s;
 case "stoich":return stoichIds.includes(value)?{...s,stoich:value}:s;
 case "a":case "b":return stoichAmounts.includes(n)?{...s,[action]:n}:s;
 default:return s;
 }
}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn=(a,v,label,extra="")=>'<button type="button" data-advanced-action="'+a+'" data-advanced-value="'+esc(v)+'" '+extra+'>'+esc(label)+'</button>';
const pick=(a,v,label,selected)=>btn(a,v,label,'class="rx-filter" aria-pressed="'+selected+'"');
const picks=(a,values,current,suffix="")=>'<div class="rx-filters">'+values.map(n=>pick(a,n,n+suffix,current===n)).join("")+'</div>';
const chips=(label,count,q=0)=>Array.from({length:count},()=>'<span class="adv-chip '+(q>0?"plus":q<0?"minus":"neutral")+'" aria-hidden="true">'+esc(label)+'</span>').join("");
const panel=(heading,body)=>'<section class="panel adv-work"><h2>'+heading+'</h2>'+body+'</section>';
const num=n=>Number(n.toFixed(3)).toString();
const eq=r=>r.left.map((id,i)=>(r.answer[i]===1?"":r.answer[i])+formulaHtml(id)).join(" ＋ ")+" → "+r.right.map((id,i)=>(r.answer[r.left.length+i]===1?"":r.answer[r.left.length+i])+formulaHtml(id)).join(" ＋ ");
export function advancedEntry(mode="ion"){
 const high=mode==="mole";return '<a class="reaction-entry advanced-entry" href="#advanced/'+mode+'"><span class="reaction-entry-art" aria-hidden="true">'+(high?'1 mol':'Na → Na⁺')+'</span><span><strong>'+(high?'モルと反応量を計算する':'イオンと中和をためす')+'</strong><small>'+(high?'高校化学 · 粒子数・質量・反応の比':'中学理科 · 電子・電離・電荷の保存')+'</small></span><span aria-hidden="true">›</span></a>';
}
function ionPage(s){
 const m=ionModel(s.ion,s.delta);
 const charge=m.charge>0?"+"+m.charge:String(m.charge);
 return panel("電子を増やしたり減らしたりしよう",'<p>陽子の数は変えず、電子の数だけ変えて電荷を計算するモデル。</p><div class="rx-filters">'+ionExamples.map(e=>pick("ion",e.id,e.name+" "+e.id,s.ion===e.id)).join("")+'</div><div class="adv-target">目標：代表的なイオン <strong>'+m.targetLabel+'</strong></div><div class="adv-atom-layout"><div class="adv-nucleus" role="img" aria-label="陽子'+m.z+'個、電子'+m.electrons+'個"><div class="adv-core"><strong>'+m.id+'</strong><small>陽子 '+m.z+'個</small></div><div class="adv-electrons">'+chips("e⁻",m.electrons,-1)+'</div><small>電子 '+m.electrons+'個（個数の模式図）</small></div><div><div class="rx-actions">'+btn("electron",-1,"電子を1個減らす",'class="btn primary" '+(s.delta===-3?"disabled":""))+btn("electron",1,"電子を1個増やす",'class="btn" '+(s.delta===3?"disabled":""))+btn("ion-reset","","中性原子に戻す",'class="btn"')+'</div><div class="particle-result" aria-live="polite"><strong>電荷 '+charge+'</strong><span>陽子 '+m.z+' − 電子 '+m.electrons+' ＝ '+charge+'</span><span>'+(m.neutral?"中性原子":m.charge>0?"正の電荷":"負の電荷")+'</span><strong class="adv-ion-label">'+m.label+'</strong><span>'+(m.matches?"✓ 目標のイオンになった！":"目標の電荷に合う電子数を考えよう。")+'</span></div></div></div><p class="muted">電子をやり取りする相手は省略。自由に設定した電荷は計算上のモデルで、すべての状態の安定性・実在性を保証しない。電子配置・軌道や原子核の大きさは表さない。</p>');
}
function electrolytePage(s){
 const m=electrolyteModel(s.electrolyte,s.units),after=s.dissolved;
 return panel("水に溶けるとイオンはどうなる？",'<p>溶ける前の式単位・分子と、水中の粒子の違いを見よう。</p><div class="rx-filters">'+electrolyteExamples.map(e=>pick("electrolyte",e.id,e.label,s.electrolyte===e.id)).join("")+'</div><h3>モデルの組数</h3>'+picks("units",electrolyteAmounts,s.units," 組")+'<div class="adv-equation">'+esc(m.equation)+'</div><div class="particle-compare"><div><h3>溶ける前</h3><div class="adv-particle-field" role="img" aria-label="'+m.formula+' '+m.units+'組">'+chips(m.formula,m.units)+'</div></div><div><h3>'+(after?"溶けた後":"溶ける前")+'</h3><div class="adv-particle-field '+(after?"spread":"")+'" role="img" aria-label="'+(after?m.particles.map(p=>p.label+" "+p.count+"個").join("、"):m.formula+" "+m.units+"組")+'">'+(after?m.particles.map(p=>chips(p.label,p.count,p.charge)).join(""):chips(m.formula,m.units))+'</div></div></div><div class="rx-actions">'+btn("dissolve","","モデルで溶かす",'class="btn primary" '+(after?"disabled":""))+btn("dissolve-reset","","元に戻す",'class="btn"')+'</div><div class="particle-result" aria-live="polite"><strong>全電荷 0</strong><span>'+(after?m.particles.map(p=>p.label+" "+p.count+"個").join(" ＋ "):m.formula+" "+m.units+"組")+'</span>'+(after?'<span>'+m.note+'</span>':"")+'</div><p class="muted">全量が溶ける希薄な理想モデル。水分子・水和・溶解度・濃度・実験条件は省略。実際の電離の程度を予測しない。</p>');
}
function neutralPage(s){
 const m=neutralizationModel(s.h,s.oh),done=s.neutralized;
 return panel("水素イオンと水酸化物イオンの組をつくる",'<p>酸とアルカリの中和を表す簡略な粒子モデル。</p><div class="adv-equation">H⁺ ＋ OH⁻ → H₂O</div><div class="particle-condition"><div><h3>H⁺ の数</h3>'+picks("h",acidAmounts,s.h," 個")+'</div><div><h3>OH⁻ の数</h3>'+picks("oh",acidAmounts,s.oh," 個")+'</div></div><div class="adv-particle-field" role="img" aria-label="'+(done?"水 "+m.water+"、残りH⁺ "+m.leftH+"、残りOH⁻ "+m.leftOH:"H⁺ "+m.h+"、OH⁻ "+m.oh)+'">'+(done?chips("H₂O",m.water)+chips("H⁺",m.leftH,1)+chips("OH⁻",m.leftOH,-1):chips("H⁺",m.h,1)+chips("OH⁻",m.oh,-1))+'</div><div class="rx-actions">'+btn("neutralize","","中和モデルを動かす",'class="btn primary" '+(done?"disabled":""))+btn("neutral-reset","","元に戻す",'class="btn"')+'</div><div class="particle-result" aria-live="polite">'+(done?'<strong>'+m.kind+'</strong><span>水 '+m.water+'組を生成、H⁺ '+m.leftH+'個・OH⁻ '+m.leftOH+'個が残る</span><span>表示したイオンの電荷：'+m.netChargeBefore+' → '+m.netChargeAfter+'</span>':'<strong>中和前</strong><span>H⁺とOH⁻が1対1で組になるよ。</span>')+'</div><p class="muted">強酸・強塩基の中和の概念図。H⁺は水中の水和した水素イオンを簡略表記（H₃O⁺ + OH⁻ → 2H₂O）。対イオンと元の水は省略。溶液全体の電荷は0。個数は任意のモデル単位で、pHや実際の量・混合条件は計算しない。</p>');
}
function molePage(s){
 const m=moleModel(s.mole,s.n);
 return panel("1 mol はどれくらい？",'<p>粒子の個数をまとめて数える単位。物質によって、同じmolでも質量は異なる。</p><div class="rx-filters">'+moleExamples.map(e=>pick("mole",e.id,e.name+" "+e.formula,s.mole===e.id)).join("")+'</div><h3>物質量 n</h3>'+picks("n",moleAmounts,s.n," mol")+'<div class="adv-particle-field mol-field" role="img" aria-label="'+m.n+' molの模式的な束">'+Array.from({length:m.n*2},()=>'<div class="adv-mol-bundle"><div>'+chips("•",6)+'</div><strong>0.5 mol</strong></div>').join("")+'</div><div class="adv-metrics"><div><small>物質量</small><strong>'+m.n+' mol</strong></div><div><small>質量（概算）</small><strong>'+num(m.mass)+' g</strong></div><div><small>'+m.entity+'数（概算表示）</small><strong>'+(m.entities/1e23).toPrecision(5)+' × 10²³</strong></div></div><div class="particle-result"><span>モル質量 M ≈ '+m.molarMass+' g/mol</span><span>m = n × M = '+m.n+' × '+m.molarMass+' ≈ '+num(m.mass)+' g</span><span>N = n × Nₐ、Nₐ = 6.02214076 × 10²³ mol⁻¹（正確な定義値）</span></div><p class="muted">丸は粒子数そのものではなく、0.5 molを表す束のアイコン。モル質量は学習用の丸め値、表示は概算。対象粒子（分子・原子・式単位）を区別する。</p>');
}
function stoichPage(s){
 const m=stoichModel(s.stoich,s.a,s.b),r=m.r;
 return panel("係数比と反応量をつなげよう",'<p>正しい化学反応式の係数を使って、理論上の消費量・生成量・余りを計算する。</p><div class="rx-filters">'+stoichIds.map(id=>pick("stoich",id,reactionById[id].title,s.stoich===id)).join("")+'</div><div class="adv-equation">'+eq(r)+'</div><div class="particle-condition"><div><h3>'+formulaHtml(r.left[0])+' の物質量</h3>'+picks("a",stoichAmounts,s.a," mol")+'</div><div><h3>'+formulaHtml(r.left[1])+' の物質量</h3>'+picks("b",stoichAmounts,s.b," mol")+'</div></div><div class="adv-stoich-chart">'+m.reactants.map(x=>'<div><strong>'+formulaHtml(x.symbol)+'：'+num(x.initial)+' mol</strong><div class="adv-bar" role="img" aria-label="反応する量 '+num(x.used)+'、残る量 '+num(x.remaining)+' mol"><span style="width:'+x.used/x.initial*100+'%"></span></div><small>消費 '+num(x.used)+' mol ／ 余り '+num(x.remaining)+' mol</small></div>').join("")+'</div><div class="particle-result" aria-live="polite"><strong>'+(m.limiting.length===2?"係数比どおり：両方を使い切る":"不足する側（限界反応物）："+m.limiting.map(formulaHtml).join("、"))+'</strong><span>理論生成量 '+m.products.map(p=>formulaHtml(p.symbol)+" "+num(p.amount)+" mol").join("、")+'</span><span>反応進行量 ξ = min('+s.a+'/'+r.answer[0]+', '+s.b+'/'+r.answer[1]+') = '+num(m.extent)+' mol</span></div><p class="muted">反応式の量的関係を扱う計算モデル。完全に反応すると仮定した理論値であり、実際の収率・条件・装置・混合手順は扱わない。家庭で再現しない。</p><a class="btn" href="#reaction/'+r.id+'">係数を動かして確かめる ›</a>');
}
export function advancedPage(mode,s){
 const id=advancedModes.some(x=>x[0]===mode)?mode:"ion";
 const views={ion:ionPage,electrolyte:electrolytePage,neutral:neutralPage,mole:molePage,stoich:stoichPage};
 return '<div class="backrow"><a class="btn back" href="#lab">研究所へ戻る</a><a class="btn back" href="#course">学年から選ぶ</a></div><section class="rx-hero"><div class="eyebrow">ADVANCED CHEMISTRY LAB</div><h1>イオンと物質量</h1><p>電子・電荷・粒子数・化学反応の量を操作して考えよう。</p></section><div class="adv-tabs" aria-label="学習テーマ">'+advancedModes.map(([key,label])=>'<a class="rx-filter" href="#advanced/'+key+'" '+(id===key?'aria-current="page"':"")+'>'+label+'</a>').join("")+'</div>'+views[id](s)+'<section class="panel prose"><h2>モデルの約束・参考資料</h2><p>すべて画面上の記号・計算モデル。実験方法ではありません。操作の状態は画面セッションのみ保持され、既存の学習記録は変更しません。</p><p><a href="'+advancedSources.ions+'" target="_blank" rel="noopener noreferrer">イオン</a> ／ <a href="'+advancedSources.electrolytes+'" target="_blank" rel="noopener noreferrer">電解質</a> ／ <a href="'+advancedSources.acid+'" target="_blank" rel="noopener noreferrer">中和</a> ／ <a href="'+advancedSources.mole+'" target="_blank" rel="noopener noreferrer">BIPM モルの定義</a> ／ <a href="'+advancedSources.stoich+'" target="_blank" rel="noopener noreferrer">量的関係</a></p><p class="muted">個別説明・学年配当は科学専門家レビュー前。</p></section>';
}
