// Printed exercises reuse the canonical geometry and exact question engines.
// Question panels contain given information only; solutions are only rendered in answer mode.
import {packingCases,packingGeometry,packingModel,packingQuestion,packingSource} from "./crystal-packing.js";
import {densityCases,densityModel,densityQuestion,densitySources} from "./crystal-density.js";
import {crystalModel,crystalProjection,crystalExhibits} from "./crystal-museum.js";
export const workbookSections=[
 {id:"count",title:"単位格子の粒子数",instruction:"境界で隣の格子と共有される割合を考えて数えよう。"},
 {id:"radius",title:"格子の一辺と半径",instruction:"球が接する方向を考え、半径を求めよう。"},
 {id:"packing",title:"結晶の充填率",instruction:"球と単位格子の体積から、球が占める割合を求めよう。"},
 {id:"density",title:"結晶の密度",instruction:"単位格子の粒子数から質量と体積を求め、密度を計算しよう。"}
];
export const workbookSpecs=workbookSections.flatMap(g=>(g.id==="density"?densityCases:packingCases).map(c=>({id:g.id+"-"+c.id,section:g.id,caseId:c.id})));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function workbookItem(spec){
 const density=spec.section==="density",q=density?densityQuestion(spec.caseId,"density"):packingQuestion(spec.caseId,spec.section);
 const c=density?densityCases.find(x=>x.id===spec.caseId):packingCases.find(x=>x.id===spec.caseId);
 if(!q||!c)return null;
 const m=density?densityModel(c.id):packingModel(c.id);
 const title=density?crystalExhibits.find(x=>x.id===c.id).name:c.label+"（"+c.code+"）";
 const given=density?"一辺 a = "+m.edgePm+" pm、モル質量 M ≈ "+m.molarMass.toFixed(3).replace(/0+$/,"").replace(/\.$/,"")+" g/mol、Nₐ = 6.02214076 × 10²³ mol⁻¹。":"同じ大きさの球が接する理想格子。"+(spec.section==="radius"?"一辺 a = 300 pm。":"");
 const instruction=spec.section==="radius"?"半径は小数第1位まで。":spec.section==="packing"?"百分率は小数第1位まで。":density?"1 pm = 10⁻¹⁰ cm。密度は有効数字3桁で答えよう。":"考え方も書こう。";
 return {...spec,title,given,instruction,prompt:q.prompt,answer:q.options[q.correct],explain:q.explain,source:density?Object.values(densitySources).join(" / "):packingSource,route:density?"gallery/crystal-density":"gallery/crystal-packing"};
}
function diagram(spec,answer){
 const d=spec.section==="density",m=d?crystalModel(spec.caseId,1):packingGeometry(spec.caseId),p=crystalProjection(m,35,24,1);
 const parts=[],n=v=>v.toFixed(2);
 const line=(a,b,cls)=>'<line x1="'+n(a.sx)+'" y1="'+n(a.sy)+'" x2="'+n(b.sx)+'" y2="'+n(b.sy)+'" class="'+cls+'"/>';
 for(const [a,b] of p.edges)parts.push({depth:(a.z+b.z)/2,html:line(a,b,"cw-edge")});
 // Only answer sheets show the contact direction. The student diagram is strictly givens.
 if(answer&&!d&&["radius","packing"].includes(spec.section)){
  const c=packingCases.find(x=>x.id===spec.caseId),path=c.path.map(v=>m.sites.findIndex(q=>q.x===v[0]&&q.y===v[1]&&q.z===v[2]));
  for(let i=1;i<path.length;i++){const a=p.sites[path[i-1]],b=p.sites[path[i]];parts.push({depth:10,html:line(a,b,"cw-contact")});}
 }
 for(const q of p.sites){
  const mark=q.symbol==="Na⁺"?"+":q.symbol==="Cl⁻"?"−":"";
  parts.push({depth:q.z+.0001,html:'<circle cx="'+n(q.sx)+'" cy="'+n(q.sy)+'" r="'+(mark?9:12)+'" class="cw-site'+(mark==="−"?" cw-anion":"")+'"/>'+(mark?'<text x="'+n(q.sx)+'" y="'+n(q.sy)+'" class="cw-sign">'+mark+'</text>':"")});
 }
 const caption=d&&spec.caseId==="salt"?"＋：Na⁺　−：Cl⁻":"格子点と立方体の枠";
 return '<figure class="cw-diagram" data-cw-visual="'+(answer?"solution":"given")+'"><svg viewBox="0 0 320 270" role="img" aria-label="'+esc(caption)+'">'+parts.sort((a,b)=>a.depth-b.depth).map(x=>x.html).join("")+'</svg><figcaption>'+caption+'（模式図）'+(answer&&!d&&["radius","packing"].includes(spec.section)?"・太線は接触方向":"")+'</figcaption></figure>';
}
function item(spec,answer){
 const q=workbookItem(spec),index=workbookSpecs.findIndex(x=>x.id===spec.id)+1;
 return '<article class="cw-item" data-cw-item="'+q.id+'"><h2>問'+index+'　'+esc(q.title)+'</h2><div class="cw-item-grid">'+diagram(spec,answer)+'<div class="cw-copy"><p class="cw-given">'+esc(q.given)+'</p><p class="cw-prompt">'+esc(q.prompt)+'</p>'+(answer?'<p class="cw-correct">答え：'+esc(q.answer)+'</p><p class="cw-explain">'+esc(q.explain)+'</p>':'<p class="cw-instruction">'+esc(q.instruction)+'</p><div class="cw-write" aria-label="途中式と考え方を書く欄"><span>途中式・考え方</span><i></i><i></i></div><div class="cw-answer-line">答え：<span></span></div>')+'</div></div></article>';
}
function page(g,i,answer){
 return '<section class="cw-page" data-cw-sheet="'+(answer?"answer":"student")+'"><header class="cw-head"><small>まなびたね SCIENCE ／ 元素のほし　高校化学</small><h1>'+(answer?"解答・解説":"結晶の図解ワークブック")+'</h1><p><strong>'+esc(g.title)+'</strong>　'+(answer?"考え方を確かめる":"日付：＿＿＿＿＿＿　名前（任意）：＿＿＿＿＿＿")+'</p><p>'+esc(g.instruction)+'</p></header><div class="cw-items">'+workbookSpecs.filter(s=>s.section===g.id).map(s=>item(s,answer)).join("")+'</div><footer>結晶ワークブック　'+(answer?"解答":"問題")+' '+(i+1)+' / 4　｜　理想モデル・問題用設定値　｜　科学レビュー前</footer></section>';
}
export function crystalWorkbookPage(mode){
 const active=["student","answer","both"].includes(mode)?mode:"student";
 const nav=[["student","問題のみ（4ページ）"],["answer","解答のみ（4ページ）"],["both","問題＋解答（8ページ）"]].map(([id,title])=>'<a class="btn" href="#gallery/crystal-workbook/'+id+'"'+(id===active?' aria-current="page"':"")+'>'+title+'</a>').join("");
 const student=active==="student"||active==="both"?workbookSections.map((g,i)=>page(g,i,false)).join(""):"";
 const answer=active==="answer"||active==="both"?workbookSections.map((g,i)=>page(g,i,true)).join(""):"";
 return '<div class="cw-screen"><header class="gallery-museum-head"><div class="eyebrow">CRYSTAL WORKBOOK / PRINTABLE</div><h1>結晶・半径・密度の図解ワークブック</h1><p>12問、各問に格子図と途中式の欄。問題と解答を分けて印刷できます。</p><a class="btn back" href="#gallery/high-study">高校化学学習センターへ ›</a></header><nav class="cw-nav" aria-label="印刷する内容">'+nav+'</nav><button type="button" class="btn primary" data-cw-print>印刷する（A4・'+(active==="both"?8:4)+'ページ）</button><p>ブラウザーの印刷画面でPDF保存も可能です。格子定数は問題用の設定値。図は実寸や測定結果ではありません。参照：<a href="'+packingSource+'" target="_blank" rel="noopener noreferrer">OpenStax 10.6</a> ／ <a href="'+densitySources.mass+'" target="_blank" rel="noopener noreferrer">CIAAW</a> ／ <a href="'+densitySources.avogadro+'" target="_blank" rel="noopener noreferrer">BIPM</a></p></div>'+student+answer;
}
