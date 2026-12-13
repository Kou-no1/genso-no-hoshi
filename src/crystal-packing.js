// Equal, touching hard spheres in ideal monatomic cubic lattices. Not measured atomic sizes.
import {crystalModel,crystalProjection} from "./crystal-museum.js";
export const packingSource="https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids";
export const packingCases=[
 {id:"sc",label:"単純立方",code:"SC",base:"iron",coord:6,path:[[0,0,0],[1,0,0]],direction:"辺",distanceFactor:1,radii:2,relation:"a = 2r",radiusFormula:"r = a / 2",countExplain:"8 × 1/8 = 1",edge:300},
 {id:"bcc",label:"体心立方",code:"BCC",base:"iron",coord:8,path:[[0,0,0],[.5,.5,.5],[1,1,1]],direction:"体対角線",distanceFactor:Math.sqrt(3),radii:4,relation:"√3 a = 4r",radiusFormula:"r = √3 a / 4",countExplain:"8 × 1/8 + 1 = 2",edge:300},
 {id:"fcc",label:"面心立方",code:"FCC",base:"copper",coord:12,path:[[0,0,0],[.5,.5,0],[1,1,0]],direction:"面対角線",distanceFactor:Math.sqrt(2),radii:4,relation:"√2 a = 4r",radiusFormula:"r = √2 a / 4",countExplain:"8 × 1/8 + 6 × 1/2 = 4",edge:300}
];
export const packingStages=[["count","粒子数"],["contact","接する方向"],["radius","半径計算"],["packing","充填率"]];
export const packingEdges=[240,300,360,420];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=(n,d=1)=>Number(n.toFixed(d)).toString();
export const packingCase=id=>packingCases.find(c=>c.id===id);
export function packingGeometry(id){
 const c=packingCase(id);if(!c)return null;
 const m=crystalModel(c.base,1);
 const sites=m.sites.filter(p=>id!=="sc"||p.weight===.125).map(p=>({...p,symbol:"X"}));
 return {...m,sites,count:{X:sites.reduce((n,p)=>n+p.weight,0)}};
}
export function packingModel(id,a){
 const c=packingCase(id);if(!c)return null;
 const edge=a===undefined?c.edge:a;if(!Number.isFinite(edge)||edge<=0)return null;
 const n=packingGeometry(id).count.X,r=edge*c.distanceFactor/c.radii,atomVolume=4/3*Math.PI*r**3,cellVolume=edge**3,filled=n*atomVolume,packing=filled/cellVolume;
 return {id,edge,n,r,coord:c.coord,atomVolume,cellVolume,filled,packing,void:1-packing,contact:edge*c.distanceFactor};
}
export function packingQuestion(id,stage){
 const c=packingCase(id),m=packingModel(id);if(!c||!packingStages.some(([k])=>k===stage))return null;
 const key=packingStages.findIndex(([k])=>k===stage),shift=(packingCases.indexOf(c)+key)%4;
 let correct,wrong,prompt,explain;
 if(stage==="count"){
  correct=m.n+"個分";wrong=[(m.n+1)+"個分",(m.n+5)+"個分",packingGeometry(id).sites.length+"個分"];
  prompt="1単位格子に含まれる原子は何個分？";explain=c.countExplain+"。境界で他の格子と共有される分を考える。";
 }else if(stage==="contact"){
  correct=c.direction;wrong=["辺","面対角線","体対角線","接する方向はない"].filter(x=>x!==correct);
  prompt="同じ大きさの球が接するのは、どの方向？";explain=c.relation+"。この方向に半径が"+c.radii+"個分並ぶ。";
 }else if(stage==="radius"){
  correct=fmt(m.r,1)+" pm";wrong=[fmt(m.r*2,1)+" pm",fmt(m.r/2,1)+" pm",fmt(m.r*1.25,1)+" pm"];
  prompt="一辺が300 pmのとき、球の半径は何pm？";explain=c.radiusFormula+"。300 pmを代入して約"+fmt(m.r,1)+" pm。";
 }else{
  correct=fmt(m.packing*100)+"%";wrong=[fmt((1-m.packing)*100)+"%","100%",fmt(m.packing*50)+"%"];
  prompt="単位格子の体積に占める球の体積の割合は？";explain="充填率 = Z × (4πr³/3) ÷ a³ × 100。"+c.relation+"を使うと約"+correct+"になる。";
 }
 const options=[...wrong];options.splice(shift,0,correct);
 return {id,stage,prompt,options,correct:shift,explain};
}
export const packingState=()=>({id:"sc",edge:300,yaw:35,pitch:24,showContact:true,stage:"count",choice:null,checked:false,solved:{}});
export function packingAct(s,a,v){
 if(a==="case"&&packingCase(v))return {...packingState(),id:v,solved:s.solved,edge:s.edge};
 if(a==="edge"&&packingEdges.includes(v))return {...s,edge:v};
 if((a==="yaw"||a==="pitch")&&[-30,30].includes(v))return {...s,[a]:(s[a]+v+360)%360};
 if(a==="contact")return {...s,showContact:!s.showContact};
 if(a==="reset-view")return {...s,yaw:35,pitch:24,showContact:true};
 if(a==="stage"&&packingStages.some(([k])=>k===v))return {...s,stage:v,choice:null,checked:false};
 if(a==="choice"&&[0,1,2,3].includes(v))return {...s,choice:v,checked:false};
 if(a==="check"&&s.choice!==null){const q=packingQuestion(s.id,s.stage);return {...s,checked:true,solved:s.choice===q.correct?{...s.solved,[s.id+":"+s.stage]:true}:s.solved};}
 return s;
}
const btn=(a,v,t,on)=>'<button type="button" class="pk-button" data-pk-action="'+a+'" data-pk-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+'>'+esc(t)+'</button>';
function cellArt(s){
 const c=packingCase(s.id),m=packingGeometry(s.id),p=crystalProjection(m,s.yaw,s.pitch,1),parts=[];
 const xyz=a=>m.sites.findIndex(p=>p.x===a[0]&&p.y===a[1]&&p.z===a[2]);
 const line=(a,b,cls)=>'<line class="'+cls+'" x1="'+fmt(a.sx,3)+'" y1="'+fmt(a.sy,3)+'" x2="'+fmt(b.sx,3)+'" y2="'+fmt(b.sy,3)+'"/>';
 for(const [a,b] of p.edges)parts.push({depth:(a.z+b.z)/2,html:line(a,b,"pk-wire")});
 const path=c.path.map(xyz),pathSet=new Set(path);
 if(s.showContact)for(let i=1;i<path.length;i++){const a=p.sites[path[i-1]],b=p.sites[path[i]];parts.push({depth:(a.z+b.z)/2,html:line(a,b,"pk-contact-line")});}
 for(const a of p.sites)parts.push({depth:a.z+.0001,html:'<circle class="pk-site'+(s.showContact&&pathSet.has(a.i)?" pk-on-contact":"")+'" data-pk-site="'+a.i+'" cx="'+fmt(a.sx,3)+'" cy="'+fmt(a.sy,3)+'" r="11"><title>共有の重み '+a.weight+'</title></circle>'});
 return '<figure class="pk-figure"><svg viewBox="0 0 320 270" role="img" aria-label="'+esc(c.label+"の格子点。接触方向は"+(s.showContact?c.direction:"非表示"))+'">'+parts.sort((a,b)=>a.depth-b.depth).map(x=>x.html).join("")+'</svg><figcaption>格子点の位置と接触方向。球の描画直径は縮尺に合わせていません。</figcaption></figure>';
}
function contactArt(c,m){
 // 1D cross-section through the centers on the contact line: two end centers plus middle if present.
 const count=c.path.length,left=52,right=268,step=(right-left)/(count-1),radius=step/2;
 return '<figure class="pk-contact"><svg viewBox="0 0 320 148" role="img" aria-label="'+esc(c.direction+"に沿った球の断面。"+c.radii+"半径分")+'"><defs><clipPath id="pk-contact-clip"><rect x="52" y="8" width="216" height="91"/></clipPath></defs><g clip-path="url(#pk-contact-clip)">'+Array.from({length:count},(_,i)=>'<circle cx="'+(left+i*step)+'" cy="53" r="'+radius+'" fill="#84b4cc" fill-opacity=".7" stroke="#d5e9f5" stroke-width="1.5"/>').join("")+'</g><line x1="52" y1="53" x2="268" y2="53" stroke="#ffe39c" stroke-width="2"/>'+Array.from({length:count},(_,i)=>'<circle cx="'+(left+i*step)+'" cy="53" r="3" fill="#ffe39c"/>').join("")+'<path d="M52 108v8h216v-8" stroke="#d5e9f5" fill="none"/><text x="160" y="136" font-size="16" text-anchor="middle" fill="#fff">'+esc(c.relation)+'</text></svg><figcaption>'+esc(c.direction)+'方向の中心線を切り出した図。端の球は表示範囲の外側を省略しています。長さ '+fmt(m.contact)+' pm。</figcaption></figure>';
}
export function packingEntry(){return '<a class="pk-entry" href="#gallery/crystal-packing"><span class="pk-entry-art" aria-hidden="true">SC · BCC · FCC</span><div><small>CRYSTAL PACKING LAB</small><h2>結晶の充填率と原子半径を導く</h2><p>3種類の格子を比較し、接する方向から計算する12問。</p><strong>充填率研究室へ ›</strong></div></a>'}
export function packingPage(s){
 const c=packingCase(s.id),m=packingModel(s.id,s.edge),q=packingQuestion(s.id,s.stage),success=s.checked&&s.choice===q.correct;
 const rows=packingCases.map(k=>{const d=packingModel(k.id,s.edge);return '<tr'+(k.id===s.id?' class="pk-current"':"")+'><th scope="row">'+k.code+'</th><td>'+d.n+'</td><td>'+d.coord+'</td><td>'+fmt(d.packing*100)+'%</td></tr>'}).join("");
 return '<section class="pk-shell"><header class="gallery-museum-head"><div class="eyebrow">CRYSTAL PACKING / HIGH SCHOOL</div><h1>結晶充填率研究室</h1><p>粒子の接する方向から半径・体積・充填率を考えよう。</p><a class="btn back" href="#gallery/crystal-density">密度演習へ ›</a> <a class="btn back" href="#gallery/crystal-3d">3D結晶展示へ ›</a> <a class="btn back" href="#gallery/crystal-section/'+(c.id==="fcc"?"copper":"iron")+'">鉄・銅の層と断面 ›</a></header><section class="panel pk-work"><h2>1. 格子を選び、接触方向を観察</h2><div class="pk-options">'+packingCases.map(k=>btn("case",k.id,k.label+"（"+k.code+"）",k.id===s.id)).join("")+'</div><div class="pk-layout">'+cellArt(s)+contactArt(c,m)+'</div><div class="pk-options">'+btn("yaw",-30,"← 左へ")+btn("yaw",30,"右へ →")+btn("pitch",30,"↑ 上へ")+btn("pitch",-30,"下へ ↓")+btn("contact","","接触線",s.showContact)+btn("reset-view","","向きリセット")+'</div><p class="pk-note">等しい大きさの球が接する理想的なモデルです。格子枠は結合ではなく、接触線は計算のための補助線です。</p><h2>2. 一辺 a を選び、半径を計算</h2><div class="pk-options">'+packingEdges.map(a=>btn("edge",a,a+" pm",a===s.edge)).join("")+'</div><div class="pk-metrics"><div><small>粒子数 Z</small><strong>'+m.n+'個分</strong></div><div><small>最近接配位数</small><strong>'+m.coord+'</strong></div><div><small>半径 r</small><strong>'+fmt(m.r)+' pm</strong></div><div><small>充填率</small><strong>'+fmt(m.packing*100)+'%</strong></div></div><p class="pk-formula">'+esc(c.radiusFormula)+' ｜ '+esc(c.countExplain)+'</p><div class="pk-fill" role="img" aria-label="球の体積 '+fmt(m.packing*100)+'%、残り '+fmt(m.void*100)+'%"><i style="width:'+m.packing*100+'%"></i></div><p>球の体積：'+fmt(m.packing*100)+'% ｜ 残り：'+fmt(m.void*100)+'%</p><p>充填率 = Z × 4πr³ / (3a³) × 100。aとrが同じ比率で変化するため、理想モデルの充填率は一辺の値を変えても一定です。</p><h2>3. 3種類を比較する</h2><table class="pk-compare"><thead><tr><th>格子</th><th>粒子数</th><th>配位数</th><th>充填率</th></tr></thead><tbody>'+rows+'</tbody></table><h2>4. 段階別演習</h2><p>解けた問題：'+Object.keys(s.solved).length+' / 12（この学習中のみ）</p><div class="pk-options">'+packingStages.map(([k,t])=>btn("stage",k,t+(s.solved[s.id+":"+k]?" ✓":""),k===s.stage)).join("")+'</div><section class="pk-question"><h3>'+esc(q.prompt)+'</h3><p class="pk-note">半径計算問題は観察用設定と別に一辺300 pmで出題します。上の資料を参照して考えよう。</p><div class="pk-choices">'+q.options.map((v,i)=>btn("choice",i,v,s.choice===i)).join("")+'</div><button class="btn primary" type="button" data-pk-action="check" data-pk-value="" '+(s.choice===null?"disabled":"")+'>確かめる</button><div class="pk-feedback" role="status" data-result="'+(s.checked?success?"correct":"retry":"pending")+'">'+(s.checked?success?"正解！ "+esc(q.explain):"もう一度、格子点と接触方向から考えよう。":"選択肢を選んでね。")+'</div></section></section><section class="panel pk-limit"><h2>資料とモデルの範囲</h2><p>単原子の等しい硬球による理想的な立方格子の幾何学的計算です。実際の原子は硬球ではありません。イオン半径の異なる結晶、欠陥、温度、圧力、実際の密度とは区別します。充填率は材質の密度や硬さを直接決めるものではありません。学習履歴は既存データに保存しません。</p><p><a href="'+packingSource+'" target="_blank" rel="noopener noreferrer">OpenStax Chemistry 2e §10.6</a></p></section></section>';
}
