// Coordinate sections of the canonical crystal models. No new crystallographic data.
// Center-layer extraction is distinct from the ideal equal-hard-sphere cross-section.
import {crystalExhibits,crystalCase,crystalModel} from "./crystal-museum.js";
import {crystalThreePanel,weightText,boundaryName} from "./crystal-three.js";
import {packingModel,packingSource} from "./crystal-packing.js";
const axes=["x","y","z"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=n=>Number(n.toFixed(4)).toString();
const coordKey=n=>Math.round(n*1e8)/1e8;
export function sectionLevels(model,axis){
 if(!model?.sites?.length||!axes.includes(axis))return [];
 return [...new Set(model.sites.map(p=>coordKey(p[axis])))].sort((a,b)=>a-b);
}
export function centerLayer(model,axis,level){
 if(!sectionLevels(model,axis).some(x=>Math.abs(x-level)<1e-8))return null;
 const indices=model.sites.flatMap((p,i)=>Math.abs(p[axis]-level)<1e-8?[i]:[]);
 const map=new Map(indices.map((i,j)=>[i,j]));
 const sites=indices.map(i=>({...model.sites[i],sourceIndex:i}));
 return {sites,indices,edges:model.edges,bonds:model.bonds.filter(([i,j])=>map.has(i)&&map.has(j)).map(([i,j])=>[map.get(i),map.get(j)]),count:null,cells:null,
  symbols:sites.reduce((r,p)=>({...r,[p.symbol]:(r[p.symbol]||0)+1}),{})};
}
export function sharingModel(weight){
 if(![.125,.25,.5,1].includes(weight))return null;
 const parts=1/weight,planes=Math.log2(parts);
 return {weight,parts,planes,label:boundaryName(weight),equation:planes?Array(planes).fill("2").join(" × ")+" = "+parts:"1 = 1"};
}
export function hardSphereSection(id,extent,axis,level){
 // Equal touching spheres only. Rock-salt ions and carbon networks are not this model.
 const kind={iron:"bcc",copper:"fcc"}[id];
 if(!kind||![1,2].includes(extent)||!axes.includes(axis)||!Number.isFinite(level)||level<0||level>extent)return null;
 const m=crystalModel(id,extent),p=packingModel(kind,1),other=axes.filter(k=>k!==axis);
 const circles=m.sites.flatMap((site,i)=>{
  const d=Math.abs(site[axis]-level),square=p.r**2-d*d;
  return square>1e-12?[{sourceIndex:i,u:site[other[0]],v:site[other[1]],radius:Math.sqrt(square)}]:[];
 });
 return {kind,radius:p.r,packing:p.packing,level,extent,axis,other,circles};
}
export function sectionState(id="iron"){
 const c=crystalCase(id),axis="z",extent=1,levels=sectionLevels(crystalModel(c.id,extent),axis);
 return {id:c.id,extent,axis,levelIndex:Math.floor(levels.length/2),display:"layer",weight:.125,prediction:null};
}
export function sectionAct(s,a,v){
 if(a==="case"&&crystalExhibits.some(c=>c.id===v))return sectionState(v);
 if(a==="extent"&&[1,2].includes(v)){const levels=sectionLevels(crystalModel(s.id,v),s.axis);return {...s,extent:v,levelIndex:Math.floor(levels.length/2),prediction:null};}
 if(a==="axis"&&axes.includes(v)){const levels=sectionLevels(crystalModel(s.id,s.extent),v);return {...s,axis:v,levelIndex:Math.floor(levels.length/2),prediction:null};}
 const levels=sectionLevels(crystalModel(s.id,s.extent),s.axis);
 if(a==="level"&&Number.isInteger(v)&&v>=0&&v<levels.length)return {...s,levelIndex:v,prediction:null};
 if(a==="step"&&[-1,1].includes(v))return {...s,levelIndex:Math.max(0,Math.min(levels.length-1,s.levelIndex+v)),prediction:null};
 if(a==="display"&&["all","layer"].includes(v))return {...s,display:v};
 if(a==="weight"&&sharingModel(v))return {...s,weight:v};
 if(a==="predict"&&[.125,.25,.5,1].includes(v))return {...s,prediction:v};
 return s;
}
export function sectionData(s){
 const full=crystalModel(s.id,s.extent),levels=sectionLevels(full,s.axis),level=levels[s.levelIndex],layer=centerLayer(full,s.axis,level);
 return {full,levels,level,layer,visible:s.display==="all"?full:layer,hard:hardSphereSection(s.id,s.extent,s.axis,level)};
}
const btn=(a,v,t,on,disabled=false)=>'<button type="button" class="btn cs-button" data-cs-action="'+a+'" data-cs-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+(disabled?' disabled':'')+'>'+esc(t)+'</button>';
const symbolColor=s=>({"Na⁺":"#5479be","Cl⁻":"#3b8961",Fe:"#566e84",Cu:"#b66d35",C:"#536474"}[s]||"#52677a");
function planeArt(full,layer,axis){
 const [u,v]=axes.filter(k=>k!==axis),minU=Math.min(...full.sites.map(p=>p[u])),maxU=Math.max(...full.sites.map(p=>p[u])),minV=Math.min(...full.sites.map(p=>p[v])),maxV=Math.max(...full.sites.map(p=>p[v]));
 const scale=220/Math.max(maxU-minU,maxV-minV,1e-8),cx=(minU+maxU)/2,cy=(minV+maxV)/2,x=p=>150+(p[u]-cx)*scale,y=p=>140-(p[v]-cy)*scale;
 const r=full.sites.length>80?9:full.sites.length>32?12:16;
 const marks=layer.sites.map(p=>'<g data-section-site="'+p.sourceIndex+'"><circle cx="'+fmt(x(p))+'" cy="'+fmt(y(p))+'" r="'+r+'" fill="'+symbolColor(p.symbol)+'" stroke="#fff" stroke-width="1.2"/><text x="'+fmt(x(p))+'" y="'+fmt(y(p)+3.5)+'" font-size="'+(r===9?7.5:10)+'" fill="#fff" text-anchor="middle">'+esc(p.symbol)+'</text></g>').join("");
 return '<figure class="cs-figure"><svg viewBox="0 0 300 285" role="img" aria-label="'+esc(axis+"軸に垂直な層の粒子中心 "+layer.sites.length+"個")+'"><rect x="20" y="10" width="260" height="260" rx="8" fill="#e7eff4" stroke="#a4bac8"/><path d="M24 263h22m-22 0v-22" fill="none" stroke="#536e82" stroke-width="1.5"/><text x="49" y="265" font-size="10" fill="#34556e">'+u+'</text><text x="22" y="238" font-size="10" fill="#34556e">'+v+'</text>'+marks+'</svg><figcaption>粒子の中心を抜き出して、'+esc(axis)+'軸の方向から見た図。円の大きさは記号表示用。</figcaption></figure>';
}
function sphereArt(h){
 const x=v=>38+244*v/h.extent,y=v=>282-244*v/h.extent,s=244/h.extent;
 return '<figure class="cs-figure cs-hard"><svg viewBox="0 0 320 320" role="img" aria-label="等しい硬球が平面と交わる円の断面"><defs><clipPath id="cs-hard-clip"><rect x="38" y="38" width="244" height="244"/></clipPath></defs><rect x="38" y="38" width="244" height="244" fill="#f2f5f7" stroke="#34556e" stroke-width="1.5"/><g clip-path="url(#cs-hard-clip)">'+h.circles.map(c=>'<circle data-hard-site="'+c.sourceIndex+'" cx="'+fmt(x(c.u))+'" cy="'+fmt(y(c.v))+'" r="'+fmt(c.radius*s)+'" fill="#769db8" fill-opacity=".85" stroke="#31576f" stroke-width="1"/>').join("")+'</g><text x="160" y="306" text-anchor="middle" font-size="12" fill="#34556e">'+esc(h.other[0])+' 軸 →</text><text x="23" y="160" text-anchor="middle" font-size="12" fill="#34556e">'+esc(h.other[1])+'</text></svg><figcaption>理想硬球を同じ平面で切ったときの円（枠の外側は省略）。中心が平面にない球でも、平面に交われば円が現れます。</figcaption></figure>';
}
function sharingPanel(s,full){
 const m=sharingModel(s.weight),shares=full.sites.filter(p=>p.weight===s.weight).length;
 return '<section class="panel cs-sharing"><h2>なぜ粒子を分数で数えるの？</h2><p>表示範囲の外側で、いくつの格子が球を共有するかを考えよう。</p><div class="cs-actions" role="group" aria-label="境界の種類">'+[.125,.25,.5,1].map(w=>btn("weight",w,boundaryName(w),s.weight===w)).join("")+'</div><div class="cs-share-result" data-cs-share="'+s.weight+'"><h3>'+esc(m.label)+'</h3><p>'+m.planes+'枚の境界面で球を半分ずつ分けると、'+m.parts+'個の同じ体積の部分になります。</p><div class="cs-share-pieces" role="img" aria-label="'+m.parts+'等分のうち1つを強調">'+Array.from({length:m.parts},(_,i)=>'<span class="'+(i===0?"cs-share-one":"")+'">'+esc(weightText(m.weight))+'</span>').join("")+'</div><p>'+m.equation+'。1つの格子が数えるのは <strong>'+esc(weightText(m.weight))+'個分</strong>。全体模型にはこの種類の粒子が '+shares+'個表示されています。</p><p class="muted">等分を表す図で、実際の球の断面形ではありません。2×2×2表示の内部境界は重複を除いた全粒子として数えます。</p></div><h3>確かめよう：外側の面の中心にある粒子は何個分？</h3><div class="cs-actions" role="group" aria-label="解答">'+[.125,.25,.5,1].map(w=>btn("predict",w,weightText(w)+"個分",s.prediction===w)).join("")+'</div><p class="cs-feedback" role="status">'+(s.prediction===null?"予想してから選ぼう。":s.prediction===.5?"正解！ 1枚の面で半分ずつ、2つの格子が共有するので1/2個分です。":"もう一度考えよう。面の両側に格子は何個あるかな？")+'</p></section>';
}
export function crystalSectionPage(s){
 const c=crystalCase(s.id),d=sectionData(s),counts=Object.entries(d.layer.symbols).map(([symbol,n])=>esc(symbol)+" "+n+"個").join(" ／ ");
 const layerControls=d.levels.map((v,i)=>btn("level",i,fmt(v),i===s.levelIndex)).join("");
 const hard=d.hard?'<section class="panel cs-sphere"><h2>硬球を本当に平面で切ると？（理想モデル）</h2><p>上の層図は中心が平面にある粒子だけ。ここでは同じ大きさの球が接する'+(d.hard.kind==="bcc"?"体心立方":"面心立方")+'モデルを使い、球と平面が交わる円を計算します。</p>'+sphereArt(d.hard)+'<p>半径は一辺 a の '+fmt(d.hard.radius)+'倍。理想充填率は約 '+(d.hard.packing*100).toFixed(1)+'%。この一枚の断面積の割合と、立体全体の充填率は別です。</p><p><a class="btn" href="#gallery/crystal-packing">接触方向・充填率の計算へ ›</a> <a class="btn" href="#gallery/crystal-density">密度の計算へ ›</a></p><p class="muted">等しい硬球の幾何学モデルで、実際の原子の大きさ・密度・電子分布を表しません。<a href="'+packingSource+'" target="_blank" rel="noopener noreferrer">参考 OpenStax 10.6</a></p></section>':'<section class="panel"><h2>この結晶の断面の考え方</h2><p>異なるイオンや共有結合の網目には等しい硬球の充填率モデルをそのまま適用しません。粒子中心の層と、つながり方を観察します。</p></section>';
 return '<section class="cs-shell"><header class="gallery-museum-head"><div class="eyebrow">CRYSTAL SECTION LAB</div><h1>結晶の層・断面研究室</h1><p>全体を見て、層を抜き出し、粒子の数え方を確かめよう。</p><a class="btn" href="#gallery/crystal-3d">3D結晶ミュージアムへ ›</a></header><section class="panel"><h2>1. 結晶と見る範囲を選ぶ</h2><div class="cs-actions">'+crystalExhibits.map(x=>btn("case",x.id,x.name,x.id===s.id)).join("")+'</div><div class="cs-actions">'+[1,2].map(n=>btn("extent",n,c.cubic?(n===1?"1単位格子":"2×2×2単位格子"):(n===1?"小さな部分":"広い部分"),n===s.extent)).join("")+'</div><h2>2. 粒子中心がある層を選ぶ</h2><div class="cs-actions" role="group" aria-label="見る軸">'+axes.map(axis=>btn("axis",axis,axis.toUpperCase()+" 軸に垂直",s.axis===axis)).join("")+'</div><div class="cs-actions" role="group" aria-label="層の位置">'+layerControls+'</div><div class="cs-actions">'+btn("step",-1,"← 前の層",undefined,s.levelIndex===0)+btn("step",1,"次の層 →",undefined,s.levelIndex===d.levels.length-1)+'</div><p class="cs-layer-count" data-cs-layer-count="'+d.layer.sites.length+'" aria-live="polite">'+s.axis+' = '+fmt(d.level)+' ／ '+d.layer.sites.length+'個の粒子中心（'+counts+'）</p>'+planeArt(d.full,d.layer,s.axis)+'<p class="muted">模型全体は'+d.full.sites.length+'個の粒子中心を表示。層の個数と、境界の重みを合計した単位格子内の個数分は別です。</p><h2>3. 3Dで全体と層を比べる</h2><div class="cs-actions">'+btn("display","all","全体を表示",s.display==="all")+btn("display","layer","選んだ層だけ",s.display==="layer")+'</div>'+crystalThreePanel(c,d.visible,true,d.full,true)+'</section>'+(c.cubic?sharingPanel(s,d.full):'<section class="panel"><h2>有限部分の観察</h2><p>表示した網目は有限部分です。粒子の数を単位格子内の原子数とはみなしません。</p></section>')+hard+'<p class="muted">学習状態はこの利用中だけ保持し、既存の学習記録に保存しません。採集・実験は行いません。</p></section>';
}
