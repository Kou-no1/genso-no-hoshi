// A present-day teaching model inspired by Mendeleev's predictions, not a reproduction of his historical table.
import {byZ,families} from "./elements.js";
import {formatMetric,metricValue,propertyReference} from "./compare.js";
const sourceHistory="https://periodic-table.rsc.org/about";
export const predictionCases=[
 {id:"eka-aluminium",z:31,title:"アルミニウムの下の空席",alias:"エカアルミニウム",year:1875,axis:"column",neighbors:[13,49],question:"空席の元素は、どの原子量の範囲に入りそう？",ranges:[[10,30],[60,80],[150,180]],historical:"RSCの解説では、当時の予測は原子量約68、固体の密度約6.0 g/cm³、低い融点。",result:"1875年にガリウムが発見された。低い融点や密度などが予測とよく対応した。",compareDensity:true,source:[sourceHistory,"https://periodic-table.rsc.org/element/31/gallium"]},
 {id:"eka-boron",z:21,title:"カルシウムとチタンの間",alias:"エカホウ素",year:1879,axis:"row",neighbors:[20,22],question:"空席の元素の原子量は、どの範囲に入りそう？",ranges:[[5,15],[90,110],[40,48]],historical:"カルシウムとチタンの間に未発見の元素を予想した。酸化物の組成は X₂O₃ になると予測した。",result:"1879年にスカンジウムが発見された。酸化物 Sc₂O₃ の組成も予測に対応した。",compareDensity:false,source:[sourceHistory,"https://periodic-table.rsc.org/element/21/scandium"]},
 {id:"eka-silicon",z:32,title:"ケイ素の下の空席",alias:"エカケイ素",year:1886,axis:"column",neighbors:[14,50],question:"空席の元素は、どの原子量の範囲に入りそう？",ranges:[[60,85],[10,25],[130,160]],historical:"RSCの元素解説では、原子量は70台前半、密度は約5.5 g/cm³と予測したとされる。",result:"1886年にゲルマニウムが発見された。性質の研究からケイ素の下の空席に対応することが分かった。",compareDensity:true,source:[sourceHistory,"https://periodic-table.rsc.org/element/32/germanium"]}
];
export const predictionCheckedAt="2026-12-11";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const predictionCase=id=>predictionCases.find(c=>c.id===id)||predictionCases[0];
export const predictionState=id=>({caseId:predictionCase(id).id,choice:null,checked:false});
export function predictionResult(id,choice){
 const c=predictionCases.find(c=>c.id===id);
 if(!c||!Number.isInteger(choice)||!c.ranges[choice])return null;
 const value=metricValue(c.z,"mass"),range=c.ranges[choice];
 if(!Number.isFinite(value))return null;
 return {correct:value>=range[0]&&value<=range[1],value,range:[...range]};
}
export function predictionAct(s,action,value){
 if(action==="choose"&&predictionResult(s.caseId,value))return {...s,choice:value,checked:false};
 if(action==="check"&&predictionResult(s.caseId,s.choice))return {...s,checked:true};
 if(action==="reset")return predictionState(s.caseId);
 return s;
}
const mass=z=>formatMetric(z,"mass");
const family=z=>families.find(f=>f[0]===byZ[z].family)?.[1]||"";
function tile(z,label,revealed=true){
 if(!revealed)return '<div class="pl-tile pl-unknown"><small>未発見の空席</small><b>？</b><span>原子量：？</span></div>';
 const e=byZ[z];
 return '<div class="pl-tile"><small>第'+e.period+'周期・'+e.group+'族</small><b>'+esc(e.symbol)+'</b><span>'+label(e)+'</span><span>原子量 '+esc(mass(z))+'</span></div>';
}
export function predictionEntry(){return '<a class="pl-entry" href="#gallery/prediction"><div class="pl-entry-art" aria-hidden="true"><span>Al</span><b>？</b><span>In</span></div><div><small>MENDELEEV LAB</small><h2>周期表の空席を推理する</h2><p>既知の元素の規則性から、まだ知られていない元素の性質を予想しよう。</p><strong>3つの推理ミッションへ ›</strong></div></a>'}
export function predictionPage(state,{label=e=>esc(e.name)}={}){
 const c=predictionCase(state.caseId),idx=predictionCases.indexOf(c),result=state.checked?predictionResult(c.id,state.choice):null,show=!!result?.correct;
 const nav=predictionCases.map((m,i)=>'<a class="pl-case" href="#gallery/prediction/'+m.id+'"'+(m===c?' aria-current="page"':'')+'><small>CASE '+(i+1)+'</small><strong>'+esc(m.title)+'</strong></a>').join("");
 const clue=c.axis==="column"?"現在の周期表で同じ族の上下の元素を見比べよう。":"現在の周期表で左右に並ぶ元素を見比べよう。";
 const choices=c.ranges.map(([lo,hi],i)=>'<button class="pl-choice" type="button" data-prediction-choice="'+i+'" aria-pressed="'+(i===state.choice)+'">'+lo+'〜'+hi+'</button>').join("");
 const found=byZ[c.z],density=c.compareDensity?'<div><dt>単体の密度（資料値）</dt><dd>'+esc(propertyReference(c.z,"density").text)+'</dd></div>':"";
 const feedback=!result?'<p>手がかりを読んで範囲を選ぼう。</p>':!result.correct?'<strong>範囲を見直そう。</strong><p>周囲の元素の原子量と位置を比べて、別の範囲を選んでみよう。</p>':'<strong>予測成功！ '+esc(found.name)+'</strong><p>現代の資料値は '+esc(mass(c.z))+'。選んだ範囲に入っています。</p><dl><div><dt>当時の仮称</dt><dd>'+esc(c.alias)+'</dd></div><div><dt>発見年</dt><dd>'+c.year+'年</dd></div><div><dt>現代の分類</dt><dd>'+esc(family(c.z))+'</dd></div>'+density+'</dl><div class="pl-history-compare"><h3>歴史上の予測と発見</h3><p>'+esc(c.historical)+'</p><p>'+esc(c.result)+'</p></div><a class="btn" href="#element/'+c.z+'">元素図鑑へ ›</a>'+(idx<predictionCases.length-1?'<a class="btn primary" href="#gallery/prediction/'+predictionCases[idx+1].id+'">次の空席へ ›</a>':'<a class="btn primary" href="#gallery/history/chemistry">発見の歴史へ ›</a>');
 return '<section class="pl-shell"><header class="gallery-museum-head"><div class="eyebrow">MENDELEEV LAB / PERIODIC PREDICTION</div><h1>メンデレーエフ研究室</h1><p>周期表の規則性を手がかりに、未知の元素を予測してみよう。</p><a class="btn back" href="#gallery/history">発見の歴史へ ›</a> <a class="btn back" href="#map">現代の周期表へ ›</a></header><nav class="pl-cases" aria-label="予測ミッションを選ぶ">'+nav+'</nav><section class="panel pl-work"><h2>CASE '+(idx+1)+'：'+esc(c.title)+'</h2><p class="pl-note">現代の周期表から一部を切り出した学習用モデルです。当時の周期表の再現ではありません。</p><p>'+clue+'</p><div class="pl-board pl-'+c.axis+'" aria-label="元素の位置と原子量">'+tile(c.neighbors[0],label)+tile(c.z,label,show)+tile(c.neighbors[1],label)+'</div><h3>'+esc(c.question)+'</h3><div class="pl-choices">'+choices+'</div><div class="pl-actions"><button class="btn primary" type="button" data-prediction-check '+(state.choice===null?"disabled":"")+'>予測を確かめる</button><button class="btn" type="button" data-prediction-reset>やり直す</button></div><div class="pl-feedback" role="status" aria-live="polite" data-result="'+(result?show?"correct":"retry":"pending")+'">'+feedback+'</div></section><section class="panel pl-limit"><h2>科学の予測と限界</h2><p>当時は原子量と化学的性質などを使って元素を並べた。現在の周期表は原子番号順。ここでの範囲選択は学習用の簡略化で、元素の発見や性質を原子量だけから断定できるわけではない。予測が外れることもあり、観察・測定による検証が必要です。</p><p>原子量には単位がありません。表示値は既存図鑑の資料値で、当時の測定値ではありません。資料確認日：'+predictionCheckedAt+'</p><p>歴史資料：'+c.source.map((url,i)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+(i===0?"RSC 周期表の発展":"RSC 元素の歴史")+'</a>').join(" ／ ")+' ｜ <a href="#sources">図鑑データの出典</a></p></section></section>';
}
