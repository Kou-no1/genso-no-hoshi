// Coordinate-based learning models. Not measured molecular structures, orbitals, or simulation of synthesis.
import {moleculeThreePanel} from "./molecule-three.js";
export const geometrySources={shape:"https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity",ionic:"https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding",covalent:"https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding",solid:"https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"};
const rad=d=>d*Math.PI/180;
const atom=(symbol,x,y,z)=>({symbol,x,y,z});
const central=s=>atom(s,0,0,0);
const bent=(centralSymbol,outerSymbol,angle)=>[central(centralSymbol),atom(outerSymbol,-Math.sin(rad(angle/2)),-Math.cos(rad(angle/2)),0),atom(outerSymbol,Math.sin(rad(angle/2)),-Math.cos(rad(angle/2)),0)];
const ammoniaHeight=-Math.sqrt((Math.cos(rad(107))+0.5)/1.5),ammoniaRadius=Math.sqrt(1-ammoniaHeight**2);
const ammonia=[central("N"),...Array.from({length:3},(_,i)=>atom("H",ammoniaRadius*Math.cos(rad(90+i*120)),ammoniaHeight,ammoniaRadius*Math.sin(rad(90+i*120))))];
const methane=[central("C"),...[ [1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1] ].map(([x,y,z])=>atom("H",x/Math.sqrt(3),y/Math.sqrt(3),z/Math.sqrt(3)))];
const diatomic=s=>[atom(s,-0.72,0,0),atom(s,0.72,0,0)];
const spokes=(count,order=1)=>Array.from({length:count},(_,i)=>[0,i+1,order]);
export const structures=[
 {id:"water",name:"水",formula:"H₂O",shape:"折れ線形",angle:104.5,polarity:"極性分子",atoms:bent("O","H",104.5),bonds:spokes(2),note:"Oには非共有電子対が2組。結合するHの位置は直線にならず、結合角は約104.5°。"},
 {id:"carbon-dioxide",name:"二酸化炭素",formula:"CO₂",shape:"直線形",angle:180,polarity:"無極性分子",atoms:[central("C"),atom("O",-1,0,0),atom("O",1,0,0)],bonds:spokes(2,2),note:"2本のC=O結合は一直線上にあり、結合の極性が互いに打ち消し合う。"},
 {id:"ammonia",name:"アンモニア",formula:"NH₃",shape:"三角すい形",angle:107,polarity:"極性分子",atoms:ammonia,bonds:spokes(3),note:"3つのHがNの周囲に三角すい形に配置される。Nには非共有電子対が1組。結合角は約107°。"},
 {id:"methane",name:"メタン",formula:"CH₄",shape:"正四面体形",angle:109.471220634,polarity:"無極性分子",atoms:methane,bonds:spokes(4),note:"4つのHが正四面体の頂点に位置し、中心にCがある。H–C–H結合角は約109.5°。"},
 {id:"hydrogen",name:"水素分子",formula:"H₂",shape:"二原子分子（直線形）",angle:null,polarity:"無極性分子",atoms:diatomic("H"),bonds:[[0,1,1]],note:"2つのH原子が結合。原子が2つなので3原子で定義する結合角はない。"},
 {id:"oxygen",name:"酸素分子",formula:"O₂",shape:"二原子分子（直線形）",angle:null,polarity:"無極性分子",atoms:diatomic("O"),bonds:[[0,1,2]],note:"2つのO原子。通常のルイス構造で二重結合を示す。電子のスピン状態はこの模型では扱わない。"},
 {id:"nitrogen",name:"窒素分子",formula:"N₂",shape:"二原子分子（直線形）",angle:null,polarity:"無極性分子",atoms:diatomic("N"),bonds:[[0,1,3]],note:"2つのN原子を三重結合の模式表記で示す。"},
 {id:"ozone",name:"オゾン",formula:"O₃",shape:"折れ線形",angle:117,polarity:"極性分子",atoms:bent("O","O",117),bonds:spokes(2,1.5),note:"約117°の折れ線形。2つのO–O結合は共鳴により等価で、ここでは等しい2本の結合として示す（固定した単結合・二重結合ではない）。"}
];
export const structureById=Object.fromEntries(structures.map(m=>[m.id,m]));
export function bondAngle(a,b,c){const u=[a.x-b.x,a.y-b.y,a.z-b.z],v=[c.x-b.x,c.y-b.y,c.z-b.z],den=Math.hypot(...u)*Math.hypot(...v);return den?Math.acos(Math.max(-1,Math.min(1,u.reduce((n,x,i)=>n+x*v[i],0)/den)))*180/Math.PI:null;}
export function rotatePoint(p,yaw,pitch){
 const cy=Math.cos(rad(yaw)),sy=Math.sin(rad(yaw)),cx=Math.cos(rad(pitch)),sx=Math.sin(rad(pitch)),x=p.x*cy+p.z*sy,z=-p.x*sy+p.z*cy;
 return {...p,x,y:p.y*cx-z*sx,z:p.y*sx+z*cx};
}
export function projectStructure(m,yaw,pitch,zoom){
 if(!m||!Number.isFinite(yaw)||!Number.isFinite(pitch)||![0.8,1,1.2].includes(zoom))return null;
 return m.atoms.map((p,i)=>{const r=rotatePoint(p,yaw,pitch);return {...r,i,sx:50+r.x*28*zoom,sy:50-r.y*28*zoom};});
}
export const bondingTypes=[
 {id:"covalent",label:"共有結合",example:"水分子 H₂O",preview:"H · O · H",description:"原子間で電子対を共有する結合。分子をつくるものもあれば、ダイヤモンドのように網目状に広がるものもある。",link:"structure/water"},
 {id:"ionic",label:"イオン結合",example:"塩化ナトリウム NaCl",preview:"Na⁺ · Cl⁻",description:"陽イオンと陰イオンの静電気的な引力でまとまる。固体の食塩はイオンが規則的に並ぶ結晶で、独立したNaCl分子の集まりではない。",link:"lab/crystal"},
 {id:"metallic",label:"金属結合",example:"銅 Cu",preview:"Cu · Cu · Cu",description:"金属原子由来の電子が結晶全体に広がることにより、金属の原子の集まりが結びつく。電気伝導性などの性質につながる。",link:"element/29"}
];
const quizData=[
 ["water","水分子の形は？",["直線形","折れ線形","正四面体形"],1,"水分子の結合角は約104.5°。"],
 ["carbon-dioxide","CO₂の分子全体の極性は？",["無極性","極性","必ず正の電荷"],0,"直線形で左右の結合の極性が打ち消し合う。"],
 ["ammonia","アンモニアの形は？",["平面の三角形","直線形","三角すい形"],2,"Nと3つのHが三角すい形をつくる。"],
 ["methane","メタンのH–C–Hの結合角の目安は？",["90°","約109.5°","180°"],1,"正四面体の結合角は約109.5°。"],
 ["hydrogen","H₂の原子は何個？",["1個","3個","2個"],2,"Hの原子2個が結合している。"],
 ["oxygen","O₂の通常のルイス構造で示す結合は？",["二重結合","三重結合","イオン結合"],0,"O₂は通常、二重結合で表す。"],
 ["nitrogen","N₂の通常の結合表記は？",["単結合","三重結合","金属結合"],1,"N₂は三重結合で表す。"],
 ["ozone","オゾンの2本のO–O結合は？",["固定した単結合と二重結合","結合していない","共鳴により等価"],2,"2本の結合を固定した単結合と二重結合に分けない。"],
 ["covalent","共有結合は何を共有する？",["陽子","電子対","原子核"],1,"原子間の電子対の共有を表す。"],
 ["ionic","食塩の固体について適切なのは？",["独立したNaCl分子の集まり","金属だけの集まり","陽イオン・陰イオンの結晶"],2,"Na⁺とCl⁻が規則的に並ぶ。"],
 ["metallic","金属結合の説明は？",["電子が結晶全体に広がる","すべて独立した分子","電子がなくなる"],0,"金属の電子が広がることが結合や電気伝導に関係する。"]
];
export const geometryQuestions=quizData.map(([id,prompt,options,correct,explain])=>({id,prompt,options,correct,explain}));
export const newGeometryState=()=>({id:"water",yaw:30,pitch:15,zoom:1,answers:{}});
export function geometryAction(s,action,value){
 const n=Number(value);
 if(action==="choose"&&Object.hasOwn(structureById,value))return {...s,id:value,yaw:30,pitch:15,zoom:1};
 if((action==="yaw"||action==="pitch")&&[-30,30].includes(n))return {...s,[action]:((s[action]+n)%360+360)%360};
 if(action==="zoom"&&[0.8,1,1.2].includes(n))return {...s,zoom:n};
 if(action==="reset")return {...s,yaw:30,pitch:15,zoom:1};
 if(action==="quiz"){const [id,v]=String(value).split(":");const q=geometryQuestions.find(x=>x.id===id),i=Number(v);if(q&&Number.isInteger(i)&&i>=0&&i<q.options.length)return {...s,answers:{...s.answers,[id]:i}}}
 return s;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn=(a,v,t,extra="")=>'<button type="button" data-geometry-action="'+a+'" data-geometry-value="'+esc(v)+'" '+extra+'>'+esc(t)+'</button>';
const sizes={H:9,C:14,N:14,O:15};
function structureArt(m,s){
 const points=projectStructure(m,s.yaw,s.pitch,s.zoom),parts=[];
 for(const [a,b,order] of m.bonds){const p=points[a],q=points[b],dx=q.sx-p.sx,dy=q.sy-p.sy,len=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI;parts.push({depth:(p.z+q.z)/2,html:'<span class="geom-bond order-'+(order===1.5?"res":order)+'" style="--x:'+p.sx.toFixed(4)+'%;--y:'+p.sy.toFixed(4)+'%;--len:'+len.toFixed(4)+'%;--angle:'+angle.toFixed(3)+'deg" aria-hidden="true"><i></i><i></i><i></i></span>'});}
 for(const p of points)parts.push({depth:p.z+0.001,html:'<span class="geom-atom geom-'+p.symbol+'" style="--x:'+p.sx.toFixed(4)+'%;--y:'+p.sy.toFixed(4)+'%;--diam:'+sizes[p.symbol]*s.zoom+'%" aria-hidden="true">'+p.symbol+'</span>'});
 parts.sort((a,b)=>a.depth-b.depth);
 return '<div class="geom-viewer" role="img" aria-label="'+m.name+' '+m.formula+' '+m.shape+'の回転可能な球棒モデル。原子数 '+m.atoms.length+'個">'+parts.map(p=>p.html).join("")+'<span class="geom-viewer-label">'+m.formula+' · '+m.shape+'</span></div>';
}
function quiz(id,s){const q=geometryQuestions.find(x=>x.id===id);if(!q)return "";const selected=s.answers[id];return '<section class="panel geom-quiz"><h3>わかったか確かめよう</h3><p>'+q.prompt+'</p><div class="training-options">'+q.options.map((o,i)=>btn("quiz",id+":"+i,o,'class="training-option" aria-pressed="'+(selected===i)+'"')).join("")+'</div>'+(Number.isInteger(selected)?'<p class="particle-result" role="status"><strong>'+(selected===q.correct?"✓ 正解！":"もう一度考えよう")+'</strong><span>'+q.explain+'</span></p>':"")+'</section>';}
export function geometryEntry(){return '<a class="reaction-entry geometry-entry" href="#structure/water"><span class="reaction-entry-art" aria-hidden="true">H₂O · 3D</span><span><strong>分子を立体で観察する</strong><small>8種類の分子・2D／操作型3D・化学結合</small></span><span aria-hidden="true">›</span></a>';}
export function geometryPage(mode,s){
 const bonds=mode==="bonds",m=structureById[s.id]||structureById.water;
 const chooser='<div class="geom-pick-grid">'+structures.map(x=>btn("choose",x.id,x.formula+" "+x.name,'class="rx-filter" aria-pressed="'+(x.id===m.id)+'"')).join("")+'</div>';
 const molecular='<section class="panel adv-work"><h2>分子を選んで回してみよう</h2>'+chooser+'<div class="geom-layout"><div>'+structureArt(m,s)+'<p class="muted">球の色・記号は元素を区別するためのもの。原子半径・結合距離は縮尺どおりではありません。</p>'+moleculeThreePanel(m)+'</div><div class="geom-details"><h3>'+m.name+' '+m.formula+'</h3><div class="geom-metrics"><div><small>分子の形</small><strong>'+m.shape+'</strong></div><div><small>結合角（目安）</small><strong>'+(m.angle===null?"該当なし":"約 "+Number(m.angle.toFixed(1))+"°")+'</strong></div><div><small>極性</small><strong>'+m.polarity+'</strong></div><div><small>原子数</small><strong>'+m.atoms.length+'個</strong></div></div><p>'+m.note+'</p><h3>向きを変える</h3><div class="geom-controls">'+btn("yaw",-30,"← 左へ",'class="btn"')+btn("yaw",30,"右へ →",'class="btn"')+btn("pitch",30,"↑ 上へ",'class="btn"')+btn("pitch",-30,"下へ ↓",'class="btn"')+'</div><h3>大きさ</h3><div class="rx-filters">'+[0.8,1,1.2].map(n=>btn("zoom",n,Math.round(n*100)+"%",'class="rx-filter" aria-pressed="'+(s.zoom===n)+'"')).join("")+btn("reset","","最初の向き",'class="btn"')+'</div></div></div><p class="muted">理想化した3D座標を画面へ投影した球棒モデル。非共有電子対・電子軌道・分子の動き・結合の強さを描画していません。二原子分子には結合角がありません。回転しても分子の構造は変わりません。</p></section>'+quiz(m.id,s);
 const compare='<section class="panel adv-work"><h2>3種類の化学結合を比較する</h2><p>結びつき方の代表的な分類と例。実際の結合の性質は連続的に変化することもある。</p><div class="geom-bond-cards">'+bondingTypes.map(t=>'<article class="geom-bond-card"><div class="geom-bond-preview" aria-hidden="true">'+t.preview+'</div><h3>'+t.label+'</h3><strong>'+t.example+'</strong><p>'+t.description+'</p><a class="btn" href="#'+t.link+'">関連モデルを見る ›</a>'+quiz(t.id,s)+'</article>').join("")+'</div></section>';
 return '<div class="backrow"><a class="btn back" href="#lab/molecule">分子ビルダーへ</a><a class="btn back" href="#course">学年から学ぶ</a></div><section class="rx-hero"><div class="eyebrow">MOLECULAR GEOMETRY LAB</div><h1>分子の立体構造と化学結合</h1><p>同じ原子でも組み合わせ方・形・結合で物質の性質が変わる。</p></section><div class="adv-tabs"><a class="rx-filter" href="#structure" '+(!bonds?'aria-current="page"':"")+'>立体分子を観察</a><a class="rx-filter" href="#structure/bonds" '+(bonds?'aria-current="page"':"")+'>化学結合を比較</a></div>'+(bonds?compare:molecular)+'<section class="panel prose"><h2>モデルの約束と参考資料</h2><p>操作と回答はセッション内だけに保持。実験の方法や条件は扱いません。科学専門家の監修前の学習モデルです。</p><p><a href="'+geometrySources.shape+'" target="_blank" rel="noopener noreferrer">分子の形と極性（OpenStax）</a> ／ <a href="'+geometrySources.covalent+'" target="_blank" rel="noopener noreferrer">共有結合</a> ／ <a href="'+geometrySources.ionic+'" target="_blank" rel="noopener noreferrer">イオン結合</a> ／ <a href="'+geometrySources.solid+'" target="_blank" rel="noopener noreferrer">固体の構造</a></p></section>';
}
