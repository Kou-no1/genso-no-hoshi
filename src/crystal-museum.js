// Idealized coordinate models, not measured atom positions or actual particle radii.
import {rotatePoint} from "./molecular-geometry.js";
import {crystalThreePanel} from "./crystal-three.js";
export const crystalSources={
 solids:"https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter",
 lattice:"https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",
 ions:"https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding"
};
export const crystalExhibits=[
 {id:"iron",name:"鉄（α鉄）",formula:"Fe",kind:"体心立方格子（BCC）",cubic:true,coordination:8,perCell:{Fe:2},z:26,source:"lattice",note:"常温・常圧のα鉄の理想構造。頂点と立方体の中心に原子がある。温度などで別の構造になることがある。",question:"1単位格子に含まれる鉄原子は何個分？",choices:["9個分","2個分","8個分"],answer:1,reason:"頂点8個はそれぞれ1/8、中心1個は全体が入る。8 × 1/8 ＋ 1 ＝ 2。"},
 {id:"copper",name:"銅",formula:"Cu",kind:"面心立方格子（FCC）",cubic:true,coordination:12,perCell:{Cu:4},z:29,source:"lattice",note:"頂点と各面の中心に原子がある金属結晶。金属結合と電子の広がりが電気伝導などに関係する。",question:"面の中心にある原子は、何個分ずつ数える？",choices:["1個分","1/8個分","1/2個分"],answer:2,reason:"面を共有する2つの単位格子にまたがるため、各単位格子では1/2個分。"},
 {id:"salt",name:"塩化ナトリウム",formula:"NaCl",kind:"岩塩型のイオン結晶",cubic:true,coordination:6,perCell:{"Na⁺":4,"Cl⁻":4},z:11,source:"lattice",note:"Cl⁻を頂点と面心、Na⁺を辺の中心と体心に配置した慣用立方単位格子。双方が面心立方格子をつくる。独立したNaCl分子ではない。",question:"結晶の内部で1個のNa⁺に最も近いCl⁻は何個？",choices:["6個","1個","12個"],answer:0,reason:"3軸の正負方向に1個ずつ、計6個の異符号のイオンがある。"},
 {id:"diamond",name:"ダイヤモンド",formula:"C",kind:"三次元の共有結合の網目",cubic:false,coordination:4,z:6,source:"solids",note:"各炭素原子は4つの炭素原子と正四面体状に結合する。三次元の網目が硬さと関係する。局所構造・有限の網目を表示。",question:"内部の1個の炭素原子が最も近くで結合する原子は何個？",choices:["3個","4個","6個"],answer:1,reason:"4個の隣接原子が正四面体状に結合し、網目が三次元に広がる。"},
 {id:"graphite",name:"黒鉛",formula:"C",kind:"六角形の網目と層状構造",cubic:false,coordination:3,z:6,source:"solids",note:"炭素の六角形網目が層状に重なる。層内の共有結合と層間の弱い相互作用が異なり、すべりやすさや方向による伝導性の違いにつながる。AB積層の有限部分を表示。",question:"ダイヤモンドと黒鉛の性質が異なる主な理由は？",choices:["黒鉛には炭素がないから","陽子数が異なるから","炭素原子のつながり方が異なるから"],answer:2,reason:"同じ炭素でも、網目のつながりや層構造が異なる。同素体の例。"}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const crystalCase=id=>crystalExhibits.find(c=>c.id===id)||crystalExhibits[0];
const pt=(symbol,x,y,z,weight=null,center=false)=>({symbol,x,y,z,weight,center});
const key=p=>[p.x,p.y,p.z].map(v=>v.toFixed(6)).join(",");
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
function cubeEdges(n){
 const edges=[];
 for(let axis=0;axis<3;axis++)for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let j=0;j<n;j++){
  const p=[0,0,0],q=[0,0,0];p[axis]=j;q[axis]=j+1;p[(axis+1)%3]=q[(axis+1)%3]=a;p[(axis+2)%3]=q[(axis+2)%3]=b;
  edges.push([pt("",...p),pt("",...q)]);
 }
 return edges;
}
function cubicModel(c,extent){
 const sites=[],n=extent;
 for(let x=0;x<=2*n;x++)for(let y=0;y<=2*n;y++)for(let z=0;z<=2*n;z++){
  const odd=(x%2)+(y%2)+(z%2);
  if(c.id==="iron"&&odd!==0&&odd!==3||c.id==="copper"&&odd!==0&&odd!==2)continue;
  const symbol=c.id==="salt"?(odd%2?"Na⁺":"Cl⁻"):c.formula;
  const boundary=[x,y,z].filter(v=>v===0||v===2*n).length;
  sites.push(pt(symbol,x/2,y/2,z/2,1/2**boundary));
 }
 return {sites,edges:cubeEdges(n),bonds:[],count:sites.reduce((d,p)=>({...d,[p.symbol]:(d[p.symbol]||0)+p.weight}),{}),cells:n**3};
}
// Diamond: tetrahedral vectors in a bipartite lattice. Use local cluster or two shells.
const tetra=[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]];
function diamondModel(extent){
 const sites=[pt("C",0,0,0,null,true)],map=new Map([[key(sites[0]),0]]);
 let layer=[0];
 for(let depth=0;depth<extent;depth++){
  const next=[],sign=depth%2===0?1:-1;
  for(const i of layer)for(const [x,y,z] of tetra){
   const a=sites[i],p=pt("C",a.x+x*sign,a.y+y*sign,a.z+z*sign),k=key(p);
   if(!map.has(k)){map.set(k,sites.length);next.push(sites.length);sites.push(p);}
  }
  layer=next;
 }
 const bonds=[];
 for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++)if(Math.abs(distance(sites[i],sites[j])-Math.sqrt(3))<1e-7)bonds.push([i,j]);
 return {sites,bonds,edges:[],count:null,cells:null};
}
// Honeycomb A/B basis in x-z plane, upper layer shifted by one bond (AB).
// Interlayer spacing 2.36 relative to in-plane nearest-neighbor distance 1; illustrative rounded ratio.
function graphiteModel(extent){
 const sites=[],n=extent+1;
 for(let l=0;l<2;l++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let sub=0;sub<2;sub++)
  sites.push(pt("C",Math.sqrt(3)*(i+j/2),l*2.36,1.5*j+sub+l));
 const bonds=[];
 for(let i=0;i<sites.length;i++)for(let j=i+1;j<sites.length;j++)if(sites[i].y===sites[j].y&&Math.abs(distance(sites[i],sites[j])-1)<1e-7)bonds.push([i,j]);
 return {sites,bonds,edges:[],count:null,cells:null};
}
export function crystalModel(id,extent=1){
 const c=crystalExhibits.find(c=>c.id===id);if(!c||![1,2].includes(extent))return null;
 return c.cubic?cubicModel(c,extent):id==="diamond"?diamondModel(extent):graphiteModel(extent);
}
export function crystalState(){return {id:"iron",extent:1,yaw:35,pitch:24,zoom:1,wire:true,answer:null}}
export function crystalAct(s,action,v){
 if(action==="choose"&&crystalExhibits.some(c=>c.id===v))return {...crystalState(),id:v};
 if(action==="extent"&&[1,2].includes(v))return {...s,extent:v};
 if((action==="yaw"||action==="pitch")&&[-30,30].includes(v))return {...s,[action]:(s[action]+v+360)%360};
 if(action==="zoom"&&[0.8,1,1.15].includes(v))return {...s,zoom:v};
 if(action==="wire")return {...s,wire:!s.wire};
 if(action==="view-reset")return {...s,yaw:35,pitch:24,zoom:1};
 if(action==="quiz"&&Number.isInteger(v)&&v>=0&&v<crystalCase(s.id).choices.length)return {...s,answer:v};
 return s;
}
export function crystalProjection(model,yaw,pitch,zoom){
 if(!model||!Number.isFinite(yaw)||!Number.isFinite(pitch)||![0.8,1,1.15].includes(zoom))return null;
 const sites=model.sites,center=["x","y","z"].map(k=>(Math.min(...sites.map(p=>p[k]))+Math.max(...sites.map(p=>p[k])))/2);
 const norm=Math.max(...sites.map(p=>Math.hypot(p.x-center[0],p.y-center[1],p.z-center[2])))||1;
 const project=p=>{const r=rotatePoint({...p,x:(p.x-center[0])/norm,y:(p.y-center[1])/norm,z:(p.z-center[2])/norm},yaw,pitch);
  return {...r,sx:160+r.x*105*zoom,sy:135-r.y*105*zoom};
 };
 return {sites:sites.map((p,i)=>({...project(p),i})),edges:model.edges.map(([a,b])=>[project(a),project(b)]),bonds:model.bonds};
}
const btn=(a,v,t,on)=>'<button type="button" class="cm-option" data-cm-action="'+a+'" data-cm-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+'>'+esc(t)+'</button>';
const fmt=n=>Number(n.toFixed(3)).toString();
function art(c,m,s){
 const p=crystalProjection(m,s.yaw,s.pitch,s.zoom),line=(a,b,cls)=>'<line class="'+cls+'" x1="'+fmt(a.sx)+'" y1="'+fmt(a.sy)+'" x2="'+fmt(b.sx)+'" y2="'+fmt(b.sy)+'"/>';
 const parts=[];
 if(s.wire)for(const [a,b] of p.edges)parts.push({depth:(a.z+b.z)/2,html:line(a,b,"cm-wire")});
 for(const [i,j] of p.bonds){const a=p.sites[i],b=p.sites[j];parts.push({depth:(a.z+b.z)/2,html:line(a,b,"cm-bond")});}
 for(const q of p.sites){
  const r=(m.sites.length>80?4.6:m.sites.length>32?7:11)*(q.symbol==="Cl⁻"?1.15:q.symbol==="Na⁺"?.78:1)*s.zoom;
  const cls=q.symbol==="Na⁺"?"sodium":q.symbol==="Cl⁻"?"chloride":q.symbol==="Cu"?"copper":q.symbol==="Fe"?"iron":"carbon";
  const weight=q.weight===null?"":"、境界の重み "+q.weight;
  const sign=q.symbol==="Na⁺"?"+":q.symbol==="Cl⁻"?"−":"";
  parts.push({depth:q.z+.0001,html:'<circle class="cm-site cm-'+cls+(q.center?" cm-central":"")+'" data-cm-site="'+q.i+'" cx="'+fmt(q.sx)+'" cy="'+fmt(q.sy)+'" r="'+fmt(r)+'"><title>'+esc(q.symbol+weight)+'</title></circle>'+(sign?'<text class="cm-site-sign" aria-hidden="true" x="'+fmt(q.sx)+'" y="'+fmt(q.sy)+'" font-size="'+fmt(r*1.04)+'">'+sign+'</text>':"")});
 }
 parts.sort((a,b)=>a.depth-b.depth);
 return '<figure class="cm-figure"><svg class="cm-view" viewBox="0 0 320 270" role="img" aria-label="'+esc(c.name+"、回転できる"+c.kind+"の座標模式図")+'">'+parts.map(x=>x.html).join("")+'</svg><figcaption>'+esc(c.kind)+' ｜ 理想構造の投影・色と粒子の直径は説明用</figcaption></figure>';
}
function countCard(c,m){
 if(!c.cubic)return '<section class="cm-facts"><h3>内部の原子のつながり</h3><p><strong>'+c.coordination+'配位</strong>：内部の原子が結合する最近接原子の数。表示した有限部分の端では、一部の隣接原子を省略しています。</p><p>有限部分の球の数を単位格子内の原子数とはみなしません。</p></section>';
 const totals=Object.entries(m.count).map(([symbol,n])=>'<span><b>'+esc(symbol)+'</b> '+fmt(n)+'個分</span>').join("");
 const one=Object.entries(c.perCell).map(([symbol,n])=>esc(symbol)+" "+n+"個分").join("、");
 const weightRows=[["頂点",1/8],["辺",1/4],["面",1/2],["内部",1]].map(([label,w])=>{
  const sites=m.sites.filter(p=>p.weight===w);
  return '<tr><th>'+label+'</th><td>'+sites.length+'</td><td>'+({0.125:"1/8",0.25:"1/4",0.5:"1/2",1:"1"}[w])+'</td><td>'+fmt(sites.length*w)+'</td></tr>';
 }).join("");
 return '<section class="cm-facts"><h3>粒子を数える：'+m.cells+'単位格子分</h3><div class="cm-counts">'+totals+'</div><p>1単位格子あたり：'+one+'。内部の最近接配位数 '+c.coordination+'。</p><details><summary>境界の重みと数え方</summary><p>表示範囲の外側の境界で共有される分を数えます。内部の格子境界では重複を除いた全粒子として数えます。</p><table><thead><tr><th>外側境界</th><th>球の数</th><th>重み</th><th>合計</th></tr></thead><tbody>'+weightRows+'</tbody></table></details></section>';
}
export function crystalMuseumEntry(){return '<a class="cm-entry" href="#gallery/crystal-3d"><div class="cm-entry-art" aria-hidden="true"><span>Fe</span><span>NaCl</span><span>C</span></div><div><small>CRYSTAL MUSEUM / 3D</small><h2>結晶を回して、粒子の並びを調べる</h2><p>鉄・銅・食塩・ダイヤモンド・黒鉛の立体構造を観察しよう。</p><strong>3D結晶ミュージアムへ ›</strong></div></a>'}
export function crystalMuseumPage(s,{photo}={}){
 const c=crystalCase(s.id),m=crystalModel(c.id,s.extent),types=[...new Set(m.sites.map(p=>p.symbol))];
 return '<section class="cm-shell"><header class="gallery-museum-head"><div class="eyebrow">CRYSTAL MUSEUM / 3D</div><h1>3D結晶ミュージアム</h1><p>粒子の配列をいろいろな方向から観察し、物質の性質と結びつけよう。</p><a class="btn back" href="#lab/crystal">結晶の基本へ ›</a> <a class="btn back" href="#gallery/bond-lab">化学結合へ ›</a></header><section class="panel cm-work"><h2>展示を選ぶ</h2><div class="cm-cases">'+crystalExhibits.map(x=>btn("choose",x.id,x.name,x.id===c.id)).join("")+'</div><h2>'+esc(c.name)+' ｜ '+esc(c.kind)+'</h2><p>'+esc(c.note)+'</p><div class="cm-options">'+btn("extent",1,c.cubic?"1単位格子":"小さな部分",s.extent===1)+btn("extent",2,c.cubic?"2×2×2単位格子":"広い部分",s.extent===2)+(c.cubic?btn("wire","","格子の枠",s.wire):"")+'</div>'+art(c,m,s)+crystalThreePanel(c,m,s.wire)+'<div class="cm-legend">'+types.map(t=>'<span><i class="cm-legend-dot cm-'+(t==="Na⁺"?"sodium":t==="Cl⁻"?"chloride":t==="Cu"?"copper":t==="Fe"?"iron":"carbon")+'" aria-hidden="true">'+(t==="Na⁺"?"+":t==="Cl⁻"?"−":"")+'</i>'+esc(t)+'</span>').join("")+'</div><h3>向きと拡大率を変える</h3><div class="cm-options">'+btn("yaw",-30,"← 左へ")+btn("yaw",30,"右へ →")+btn("pitch",30,"↑ 上へ")+btn("pitch",-30,"下へ ↓")+'</div><div class="cm-options">'+[0.8,1,1.15].map(n=>btn("zoom",n,Math.round(n*100)+"%",s.zoom===n)).join("")+btn("view-reset","","最初の向き")+'</div><p class="cm-note">回転しても粒子の位置関係・個数は変わりません。枠線は結合ではありません。実際の寸法、距離、電子密度、温度による振動を再現しません。</p>'+countCard(c,m)+'<p><a class="btn primary" href="#gallery/crystal-section/'+c.id+'">層・断面と粒子の数え方を調べる ›</a></p><section class="cm-quiz"><h3>観察したことを確かめよう</h3><p>'+esc(c.question)+'</p><div class="cm-quiz-options">'+c.choices.map((v,i)=>btn("quiz",i,v,s.answer===i)).join("")+'</div><div class="cm-feedback" role="status" data-result="'+(s.answer===null?"pending":s.answer===c.answer?"correct":"retry")+'">'+(s.answer===null?"模型を見ながら考えてね。":s.answer===c.answer?"正解！ "+esc(c.reason):"もう一度考えてみよう。 "+esc(c.reason))+'</div></section><a class="btn" href="#element/'+c.z+'">関連元素の図鑑へ ›</a></section><section class="panel cm-limit"><h2>出典とモデルの範囲</h2><p>理想的な配列の幾何モデル。金属・イオン結晶の立方格子、ダイヤモンドの四面体局所構造、黒鉛の二層網目を区別して表示します。黒鉛の層間隔は説明用の概数で、模型は実測構造や物性値のシミュレーションではありません。</p><p>'+Object.entries(crystalSources).map(([k,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">OpenStax '+({solids:"10.5",lattice:"10.6",ions:"7.1"}[k])+'</a>').join(" ／ ")+'</p></section></section>';
}
