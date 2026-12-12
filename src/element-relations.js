// Relationships reflect the museum's existing periodic table, not predicted properties.
import {elements,byZ,families} from "./elements.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function relationSeed(raw){
 if(typeof raw==="number"&&Number.isInteger(raw)&&Object.hasOwn(byZ,raw))return raw;
 if(typeof raw==="string"&&/^\d{1,3}$/.test(raw)&&Object.hasOwn(byZ,Number(raw)))return Number(raw);
 return 6;
}
export function elementRelations(raw){
 const z=relationSeed(raw),e=byZ[z],other=elements.filter(x=>x.z!==z);
 const family=families.find(f=>f[0]===e.family)[1];
 return {element:e,sections:[
 {id:"group",title:e.group===null?"族・系列表示":e.group+"族の元素",note:e.group===null?"この周期表ではランタノイド・アクチノイドの族番号を一律に割り当てていません。同じ系列は「同じ仲間」で確認できます。":"周期表の同じ縦列です。同じ族でも性質がすべて同じとは限りません。水素は1族ですがアルカリ金属ではありません。",ids:e.group===null?[]:other.filter(x=>x.group===e.group).map(x=>x.z)},
 {id:"period",title:"第"+e.period+"周期の元素",note:"周期表の同じ周期。第6・7周期は下段に示した系列も含みます。原子番号を順に見てみよう。",ids:other.filter(x=>x.period===e.period).map(x=>x.z)},
 {id:"family",title:"同じ仲間："+family,note:"この図鑑で使う学習上の分類。族や周期とは別の分け方です。超重元素には推定や未確定の性質があります。",ids:other.filter(x=>x.family===e.family).map(x=>x.z)}
 ]};
}
export function relationCompareIds(z,ids){
 z=relationSeed(z);
 return [z,...[...new Set(ids)].filter(x=>Number.isInteger(x)&&x!==z&&Object.hasOwn(byZ,x)).sort((a,b)=>Math.abs(a-z)-Math.abs(b-z)||a-b).slice(0,2)];
}
export function explicitComparison(raw){
 if(typeof raw!=="string"||!/^\d{1,3}(?:-\d{1,3}){1,2}$/.test(raw))return null;
 const ids=raw.split("-").map(Number);
 return new Set(ids).size===ids.length&&ids.every(z=>Object.hasOwn(byZ,z))?ids:null;
}
export function relationsPage(raw,{label=e=>esc(e.name),card=e=>'<a class="btn" href="#element/'+e.z+'">'+esc(e.symbol)+' '+esc(e.name)+'</a>'}={}){
 const {element:e,sections}=elementRelations(raw);
 const presets=[1,6,8,11,17,26,57,118];
 return '<section class="gallery-museum"><header class="gallery-museum-head"><div class="eyebrow">ELEMENT CONNECTIONS</div><h1>元素のつながり研究館</h1><p>ひとつの元素から、同じ族・周期・仲間へ。位置と性質を分けて考えよう。</p><a class="btn back" href="#atlas">図鑑から元素を選ぶ ›</a></header><section class="panel"><h2>起点の元素</h2><div class="detail-identity"><div class="element-square"><small>'+e.z+'</small><strong>'+esc(e.symbol)+'</strong></div><div><h3>'+label(e)+'</h3><p>第'+e.period+'周期 ／ '+(e.group===null?"系列表示":e.group+"族")+'</p><a class="btn" href="#element/'+e.z+'">元素図鑑へ ›</a></div></div><h3>別の元素から始める</h3><div class="chips" aria-label="起点の例">'+presets.map(z=>'<a class="btn" href="#gallery/relations/'+z+'"'+(z===e.z?' aria-current="page"':'')+'>'+esc(byZ[z].symbol)+' '+label(byZ[z])+'</a>').join("")+'</div></section>'+sections.map(s=>{
 const ids=relationCompareIds(e.z,s.ids);
 return '<section class="panel related" data-relation="'+s.id+'"><div class="gallery-room-heading"><h2>'+esc(s.title)+'</h2><strong>'+s.ids.length+'元素</strong></div><p>'+esc(s.note)+'</p>'+(ids.length>1?'<div class="actions"><a class="btn primary" data-relation-compare="'+s.id+'" href="#compare/'+ids.join("-")+'">'+ids.map(z=>esc(byZ[z].symbol)).join("・")+' をくらべる ›</a></div>':'')+(s.ids.length?'<div class="element-grid compact">'+s.ids.map(z=>card(byZ[z])).join("")+'</div>':'<p class="muted">この分類で表示する別の元素はありません。</p>')+'</section>';
 }).join("")+'<section class="panel"><h2>位置から性質を予想する</h2><p>共通点を見つけたら、周期表ビジュアル研究所で資料値を確かめよう。予想と観測は区別します。</p><div class="actions"><a class="btn" href="#gallery/trends">周期表ビジュアル研究所 ›</a><a class="btn" href="#sources">データの出典 ›</a></div></section></section>';
}
