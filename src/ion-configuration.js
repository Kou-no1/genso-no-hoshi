// Common main-group monatomic ions in compounds; intermediate charge is only a counting model.
import {byZ} from "./elements.js";
import {properties} from "./atlas-data.js";
import {chargedLabel} from "./advanced-chemistry.js";
import {trendShells} from "./periodic-trends.js";
export const ionConfigurationSources=[
 ["OpenStax Chemistry 2e §6.4 電子配置","https://openstax.org/books/chemistry-2e/pages/6-4-electronic-structure-of-atoms-electron-configurations"],
 ["OpenStax Chemistry 2e §6.5 周期的性質","https://openstax.org/books/chemistry-2e/pages/6-5-periodic-variations-in-element-properties"],
 ["OpenStax Chemistry 2e §7.1 イオン結合","https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"]
];
export const ionConfigurationCases=[
 ["li",3,1,"塩化リチウム"],["na",11,1,"塩化ナトリウム"],["k",19,1,"塩化カリウム"],
 ["mg",12,2,"酸化マグネシウム"],["ca",20,2,"酸化カルシウム"],["al",13,3,"酸化アルミニウムの形式的イオン"],
 ["f",9,-1,"フッ化ナトリウム"],["cl",17,-1,"塩化ナトリウム"],["o",8,-2,"酸化マグネシウム"],["s",16,-2,"硫化ナトリウム"]
].map(([id,z,charge,example])=>Object.freeze({id,z,charge,example,reference:z-charge}));
const families=[["all","全10例"],["positive","正イオン"],["negative","負イオン"]];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const noble={2:"1s²",10:"1s² 2s² 2p⁶",18:"1s² 2s² 2p⁶ 3s² 3p⁶"};
const fmt=s=>String(s).replace(/([spdf])(\d+)/g,(_,o,n)=>o+Array.from(n,c=>"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join(""));
const sign=q=>q>0?"+"+q:String(q);
const find=id=>ionConfigurationCases.find(c=>c.id===id);
const available=filter=>ionConfigurationCases.filter(c=>filter==="all"||(filter==="positive"?c.charge>0:c.charge<0));
export function ionConfigurationState(id){return {id:find(id)?.id||"na",delta:0,checked:false,reason:null,filter:"all"}}
export function ionConfigurationModel(id,delta){
 const c=find(id);if(!c||!Number.isInteger(delta)||delta< -3||delta>3||c.z+delta<0)return null;
 const electrons=c.z+delta,charge=c.z-electrons,correct=charge===c.charge;
 return {id,z:c.z,electrons,charge,correct,delta,neutralShells:trendShells(c.z),targetShells:correct?trendShells(c.reference):null,reference:correct?c.reference:null,targetLabel:chargedLabel(byZ[c.z].symbol,c.charge),resultLabel:chargedLabel(byZ[c.z].symbol,charge)};
}
export function ionConfigurationAct(s,action,value){
 if(action==="case"&&available(s.filter).some(c=>c.id===value))return {...ionConfigurationState(value),filter:s.filter};
 if(action==="filter"&&families.some(([id])=>id===value)){
  const list=available(value);return {...(list.some(c=>c.id===s.id)?s:ionConfigurationState(list[0].id)),filter:value};
 }
 if(action==="electron"&&[1,-1].includes(value)&&ionConfigurationModel(s.id,s.delta+value))return {...s,delta:s.delta+value,checked:false,reason:null};
 if(action==="check")return {...s,checked:true,reason:null};
 if(action==="reset")return {...ionConfigurationState(s.id),filter:s.filter};
 if(action==="reason"&&s.checked&&ionConfigurationModel(s.id,s.delta)?.correct&&[0,1,2].includes(value))return {...s,reason:value};
 return s;
}
function shellRows(shells){
 return '<div class="ic-shell-rows" aria-label="電子殻ごとの電子数 '+shells.join("、")+'個">'+shells.map((n,i)=>'<div class="ic-shell-row"><b>'+["K","L","M","N"][i]+'殻</b><span class="ic-dots" aria-hidden="true">'+Array.from({length:n},()=>'<i></i>').join("")+'</span><strong>'+n+'個</strong></div>').join("")+'</div>';
}
function card(z,electrons,charge,shells,config,kind){
 return '<article class="ic-species" data-ic-species="'+esc(kind)+'"><small>'+esc(kind)+'</small><h3>'+esc(chargedLabel(byZ[z].symbol,charge))+'</h3><div class="ic-counts"><span>陽子 <b>'+z+'</b></span><span>電子 <b>'+electrons+'</b></span><span>電荷 <b>'+sign(charge)+'</b></span></div>'+shellRows(shells)+'<p class="ic-configuration">'+esc(config)+'</p></article>';
}
export function ionConfigurationEntry(){return '<a class="ic-entry" href="#gallery/ion-config"><div class="ic-entry-art" aria-hidden="true"><b>Na</b><span>− e⁻ →</span><b>Na⁺</b></div><div><small>ION CONFIGURATION LAB</small><h2>電子を動かし、イオンの配置を調べる</h2><p>10種類の代表例で電子数・電荷・希ガスと共通する電子配置を考えよう。</p><strong>電子配置探究ラボへ ›</strong></div></a>'}
export function ionConfigurationPage(s,{label=e=>esc(e.name)}={}){
 const c=find(s.id)||find("na"),m=ionConfigurationModel(c.id,s.delta),e=byZ[c.z],success=s.checked&&m.correct,ref=byZ[c.reference];
 const filters=families.map(([id,name])=>'<button type="button" class="ic-filter" data-ic-filter="'+id+'" aria-pressed="'+(s.filter===id)+'">'+esc(name)+'</button>').join("");
 const cases=available(s.filter).map(x=>'<button type="button" class="ic-case" data-ic-case="'+x.id+'" aria-pressed="'+(x.id===s.id)+'"><b>'+esc(chargedLabel(byZ[x.z].symbol,x.charge))+'</b><span>'+label(byZ[x.z])+'</span></button>').join("");
 const neutral=card(c.z,c.z,0,m.neutralShells,fmt(properties[c.z].configuration),"中性原子");
 const after=success?card(c.z,m.electrons,m.charge,m.targetShells,noble[c.reference],"目標イオン"):'<article class="ic-species ic-unconfirmed"><small>電子数の計算モデル</small><h3>'+esc(m.resultLabel)+'</h3><div class="ic-counts"><span>陽子 <b>'+m.z+'</b></span><span>電子 <b>'+m.electrons+'</b></span><span>電荷 <b>'+sign(m.charge)+'</b></span></div><p>途中の電荷は計算上の状態です。電子配置や安定性を示していません。</p></article>';
 const feedback=s.checked?(success?'<strong>目標イオンと一致！</strong><p>電子の'+(m.delta<0?"減少":"増加")+'：'+Math.abs(m.delta)+'個。陽子数は変わりません。</p>':'<strong>電荷をもう一度考えよう。</strong><p>陽子数 − 電子数で電荷を計算しよう。</p>'):'<p>電子の数を変えてから「確かめる」を押そう。</p>';
 const choices=["陽子数が異なるから","電子数が同じなら同じ元素だから","陽子数も変化したから"];
 const comparison=success?'<section class="ic-reference"><h2>希ガスの原子と電子配置を比較する</h2><div class="ic-pair">'+card(c.z,m.electrons,m.charge,m.targetShells,noble[c.reference],"目標イオン")+card(ref.z,ref.z,0,trendShells(ref.z),noble[ref.z],"希ガス原子")+'</div><p>この代表例では電子数と基底状態の電子配置が共通しますが、陽子数・電荷・性質は異なります。半径が同じという意味でもありません。</p><h3>考察：なぜ '+esc(m.targetLabel)+' と '+esc(ref.symbol)+' は別の元素？</h3><div class="ic-reason-choices">'+choices.map((q,i)=>'<button type="button" data-ic-reason="'+i+'" aria-pressed="'+(s.reason===i)+'">'+esc(q)+'</button>').join("")+'</div><p class="ic-reason-feedback" role="status">'+(s.reason===null?"考えた理由を選んでね。":s.reason===0?"正解！ 元素の種類を決めるのは陽子数です。":"電子数だけでなく陽子数を比べてみよう。")+'</p></section>':"";
 return '<section class="ic-shell"><header class="gallery-museum-head"><div class="eyebrow">ION CONFIGURATION / ELECTRON EVIDENCE</div><h1>電子配置探究ラボ</h1><p>陽子数を変えずに電子数を変え、代表的なイオンの電荷と電子配置を考えよう。</p><a class="btn back" href="#gallery/trends">周期表ビジュアル研究所へ ›</a> <a class="btn back" href="#advanced/ion">イオンの基本研究へ ›</a></header><section class="panel ic-work"><h2>1. 調べるイオンを選ぶ</h2><div class="ic-filters">'+filters+'</div><div class="ic-cases">'+cases+'</div><h2>2. 電子数を変える</h2><p class="ic-goal">目標：<b>'+esc(m.targetLabel)+'</b> ／ '+e.group+'族<small>物質の例：'+esc(c.example)+'</small></p><div class="ic-pair">'+neutral+after+'</div><div class="ic-actions"><button type="button" class="btn" data-ic-electron="-1" '+(ionConfigurationModel(s.id,s.delta-1)?"":"disabled")+'>電子を1個減らす</button><button type="button" class="btn" data-ic-electron="1" '+(ionConfigurationModel(s.id,s.delta+1)?"":"disabled")+'>電子を1個増やす</button><button type="button" class="btn primary" data-ic-check>確かめる</button><button type="button" class="btn" data-ic-reset>中性原子へ戻す</button></div><div class="ic-charge" aria-live="polite">電荷（電気素量を単位とする数）＝ '+m.z+' − '+m.electrons+' ＝ <b>'+sign(m.charge)+'</b></div><div class="ic-feedback" role="status" data-result="'+(s.checked?success?"correct":"retry":"pending")+'">'+feedback+'</div>'+comparison+'</section><section class="panel ic-limit"><h2>学習モデルの範囲</h2><p>代表的な典型元素の単原子イオン10例。物質中の形式的なイオンの電子配置を扱い、すべての電荷状態が安定に存在するとはしません。電子を受け渡す相手、エネルギー、溶媒、結晶環境は省略。電子殻は電子数の模式表示で実際の軌道・寸法ではありません。希ガス型は代表例の理解に役立ちますが、全元素・全イオンに適用できる規則ではありません。共有結合や遷移元素の電子配置は別の学習内容です。</p><p>参照：'+ionConfigurationSources.map(([name,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+'</a>').join(" ／ ")+'</p><p><a class="btn" href="#element/'+c.z+'">この元素の図鑑へ ›</a></p></section></section>';
}
