// v2.7: independently chosen visual aids for existing stable question IDs.
// All quantities/positions use existing educational data or values in the question.
// No changes to questions, answers, scoring, progress, or saved state.
import {towerFloors} from "./tower-data.js";
import {byZ,rows} from "./elements.js";
import {properties} from "./atlas-data.js";
import {labAtom,labMolecules,labMass,labSpectra} from "./lab-engine.js";
import {structureById,rotatePoint} from "./molecular-geometry.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=(n,d=2)=>Number(n.toFixed(d)).toString();
const tile=(z)=>{const e=byZ[z];return '<span class="ct-tile"><small>'+e.z+'</small><b>'+esc(e.symbol)+'</b><small>'+esc(e.name)+'</small></span>'};
const tokens=(a)=>'<div class="ct-tokens">'+a.map(x=>'<span>'+esc(x)+'</span>').join("")+'</div>';
const row=(...parts)=>'<div class="ct-row-data">'+parts.join("")+'</div>';
const arrow='<span class="ct-arrow" aria-hidden="true">→</span>';
const eq=s=>'<div class="ct-equation">'+esc(s)+'</div>';
const pairs=a=>'<dl class="ct-pairs">'+a.map(([k,v])=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>').join("")+'</dl>';
const wrap=(kind,body,caption)=>'<figure class="ct-visual" data-test-visual="'+kind+'">'+body+'<figcaption>'+esc(caption)+'</figcaption></figure>';
const answerSpecs=new Map(),questionSpecs=new Map();
function add(map,ids,kind,fn,reason){for(const id of ids){if(map.has(id))throw Error("duplicate visual "+id);map.set(id,{kind,fn,reason});}}
const A=(ids,kind,fn,reason="解答と根拠の関係を視覚化")=>add(answerSpecs,ids,kind,fn,reason);
const Q=(ids,fn)=>add(questionSpecs,ids,"given",fn,"問題文にある条件だけを整理し、求める値は空欄");
const qids=(...f)=>f.map(n=>"f"+n+"-q1");
const idElement=q=>Number(q.route.split("/")[1]);
const pos=(z)=>{const e=byZ[z];return "第"+e.period+"周期"+(e.group?"・"+e.group+"族":"・系列")};
function identity(z){return wrap("identity",row(tile(z),pairs([["原子番号",z],["陽子数",z]])),"元素の名前・記号・原子番号の対応");}
function periodGrid(zs){
 const active=new Set(zs),cells=rows.slice(0,7).map((r,i)=>r.map((v,j)=>{
 if(v==null)return "";
 const x=4+j*10,y=4+i*9,hit=active.has(v);
 return '<rect x="'+x+'" y="'+y+'" width="8.5" height="7.5" fill="'+(hit?"#d1e3ed":"white")+'" stroke="'+(hit?"#142b45":"#9aaab5")+'" stroke-width="'+(hit?1.5:.55)+'"/>'+(hit?'<text x="'+(x+4.25)+'" y="'+(y+5.7)+'" font-size="6" text-anchor="middle" font-weight="bold" fill="#142b45">'+esc(byZ[v].symbol)+'</text>':"");
 }).join("")).join("");
 return wrap("periodic",'<svg viewBox="0 0 186 68" role="img" aria-label="周期表の位置">'+cells+'</svg>'+tokens(zs.map(z=>byZ[z].symbol+" "+pos(z))),"太枠が対象元素。下2系列は省略。");
}
function phase(state,caption){return wrap("phase",'<div class="ct-phases">'+["固体","液体","気体"].map(s=>'<span '+(s===state?'class="ct-emphasis"':"")+'>'+esc(s)+(s===state?" ✓":"")+'</span>').join("")+'</div>',caption);}
function temperature(z,t){const p=properties[z],mp=p.melting-273.15,bp=p.boiling-273.15;return wrap("temperature",pairs([["融点",num(mp,1)+" ℃"],["温度",t+" ℃"],["沸点",num(bp,1)+" ℃"]]),"常圧の資料値（概数）。"+(t<mp?"温度は融点より低い。":t<bp?"融点と沸点の間。":"温度は沸点より高い。"));}
function atomCounts(z,mass,fields){const m=labAtom(z,mass);return wrap("atom",row(tile(z),pairs(fields.map(([label,key])=>[label,m[key]]))),"粒子数の整理（原子の大きさや軌道を示す図ではない）");}
function moleculeTokens(ids,n=1){
 return wrap("composition",'<div class="ct-composition">'+ids.map(id=>{const m=labMolecules.find(x=>x.id===id);return '<div><b>'+esc(m.formula)+(n>1?" × "+n:"")+'</b>'+tokens(Object.entries(m.counts).map(([s,c])=>s+" "+c*n+"個"))+'</div>'}).join("")+'</div>',"分子の組成と原子数。");
}
function geometry(id){
 const m=structureById[id],rot=m.id==="methane",a=m.atoms.map(p=>rot?rotatePoint(p,23,18):p),pts=a.map(p=>({x:50+29*p.x,y:31-29*p.y,z:p.z,s:p.symbol}));
 const bonds=m.bonds.map(([i,j])=>'<line x1="'+pts[i].x+'" y1="'+pts[i].y+'" x2="'+pts[j].x+'" y2="'+pts[j].y+'" stroke="#344858" stroke-width="1.5" '+(rot&&Math.min(pts[i].z,pts[j].z)<-.1?'stroke-dasharray="3 2"':"")+'/>').join("");
 const nodes=[...pts].sort((a,b)=>a.z-b.z).map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="7" stroke="#344858" fill="'+(p.s==="H"?"white":"#dce8ef")+'"/><text x="'+p.x+'" y="'+(p.y+3)+'" font-size="9" text-anchor="middle" fill="#172b3c">'+p.s+'</text>').join("");
 return wrap("geometry",'<svg viewBox="0 0 100 64" role="img" aria-label="'+esc(m.name+"の形の模式図")+'">'+bonds+nodes+'</svg>'+eq(m.formula+"　"+m.shape),"理想座標の投影。結合角の目安 "+num(m.angle,1)+"°。線は位置関係。");
}
function densityBars(zs){const ms=zs.map(z=>({e:byZ[z],m:labMass(z,10)})),max=Math.max(...ms.map(x=>x.m.grams));return wrap("density",'<div class="ct-bars">'+ms.map(({e,m})=>'<div><span>'+esc(e.symbol)+'</span><i style="--ct-bar:'+100*m.grams/max+'%"></i><b>'+num(m.grams,2)+' g</b></div>').join("")+'</div>',"同体積10 cm³の質量（資料値から計算）");}
function given(a){return wrap("given",pairs(a),"問題文にある条件を整理する。");}
function calculation(a,s,caption="与えられた値から計算"){return wrap("calculation",pairs(a)+eq(s),caption);}
const pf=[["陽子","protons"],["電子","electrons"]],nf=[["質量数","massNumber"],["陽子","protons"],["中性子","neutrons"]];
for(const f of towerFloors)for(const q of f.questions){if((f.tier===1||f.tier===3)&&/^element\/\d+$/.test(q.route))A([q.id],"identity",q=>identity(idElement(q)),"解答だけに記号・番号・陽子数の対応を示す");}
A(qids(13,88,93),"composition",()=>wrap("composition",row(tile(11),tile(17),eq("NaCl")),"構成元素と化合物の式。単体の混合手順ではない。"));
A(["f20-q3"],"composition",()=>wrap("composition",row(tile(60),tile(26),tile(5)),"ネオジム磁石の主な構成元素。配合比は示さない。"));
A(qids(17,61),"composition",()=>moleculeTokens(["water"]));
A(qids(31,32,33,34,39),"phase",q=>{const states={"f31-q1":"気体","f32-q1":"固体","f33-q1":"液体","f34-q1":"液体","f39-q1":"気体"};return phase(states[q.id],"常温付近・常圧の単体。実物は扱わない。");});
A(qids(35,36,37,38),"phase-change",q=>{const x={"f35-q1":["固体","液体"],"f36-q1":["液体","固体"],"f37-q1":["気体","液体"],"f38-q1":["固体","気体"]}[q.id];return wrap("phase-change",row(tokens([x[0]]),arrow,tokens([x[1]])),q.correct+"：変化の向きを確認");});
A(["f40-q1","f40-q2"],"temperature",q=>temperature(31,q.id==="f40-q1"?20:40));
A(qids(41,42),"periodic-axis",q=>wrap("periodic-axis",'<svg viewBox="0 0 120 45" role="img" aria-label="行と列の模式図">'+Array.from({length:12},(_,i)=>'<rect x="'+(4+i%4*25)+'" y="'+(4+Math.floor(i/4)*13)+'" width="23" height="11" stroke="#607786" fill="'+((q.id==="f41-q1"?Math.floor(i/4)===1:i%4===1)?"#cbdde8":"white")+'"/>').join("")+'</svg>',q.id==="f41-q1"?"横の行が周期":"縦の列が族"));
const locationIds={"f43-q1":[1],"f44-q1":[6],"f45-q1":[6,14],"f46-q1":[11],"f47-q1":[20],"f48-q1":[17],"f49-q1":[2,10],"f50-q1":[26],"f96-q1":[11,19]};
for(const [id,zs] of Object.entries(locationIds))A([id],"periodic",()=>periodGrid(zs));
A(["f50-q2","f50-q3"],"periodic-order",q=>wrap("periodic-order",row(...(q.id==="f50-q2"?[1,2,3,4]:[57,58,70,71]).map(tile)),q.id==="f50-q2"?"原子番号順。":"57〜71番の範囲（途中の元素は省略）。"));
A(qids(51),"atom",()=>wrap("atom",eq("原子番号 ＝ 陽子の数"),"元素を決めるのは陽子数。"));
A(qids(52),"atom",()=>atomCounts(6,null,pf));
A(qids(53),"atom",()=>atomCounts(8,null,pf));
for(const [id,z,mass] of [["f54-q1",6,12],["f55-q1",6,14],["f56-q1",1,2],["f60-q3",17,35],["f91-q1",6,13]])A([id],"atom",()=>atomCounts(z,mass,id==="f91-q1"?[...nf,["電子","electrons"]]:nf));
A(qids(57),"isotopes",()=>wrap("isotopes",row(...[12,14].map(a=>{const m=labAtom(6,a);return pairs([["炭素"+a,""],["陽子",m.protons],["中性子",m.neutrons]]);})), "同位体：陽子数は同じ、中性子数は異なる。"));
A(qids(58,59),"charge",q=>wrap("charge",row(tokens(["中性 0"]),arrow,tokens([q.id==="f58-q1"?"電子1個を失う":"電子1個を受け取る"]),arrow,tokens([q.correct])),"電荷＝陽子数−電子数。"));
A(["f60-q1"],"atom",()=>wrap("atom",row(tokens(["原子核"]),arrow,tokens(["陽子","中性子"])),"通常の水素原子核には中性子がない。"));
A(["f60-q2"],"shells",()=>wrap("shells",tokens(labAtom(11).shells.map((n,i)=>["K","L","M"][i]+"殻："+n+"個")),"電子殻ごとの個数（軌道の形ではない）。"));
const molIds={"f62-q1":["carbon-dioxide"],"f63-q1":["nitrogen"],"f64-q1":["ozone"],"f65-q1":["ammonia"],"f66-q1":["methane"],"f70-q1":["oxygen"],"f70-q3":["carbon-dioxide","methane"],"f92-q1":["water","hydrogen"],"f97-q1":["nitrogen","oxygen"]};
for(const [id,ids] of Object.entries(molIds))A([id],"composition",()=>moleculeTokens(ids));
A(["f70-q2"],"composition",()=>moleculeTokens(["water"],2));
for(const [id,m] of [["f67-q1","water"],["f68-q1","carbon-dioxide"],["f69-q1","methane"]])A([id],"geometry",()=>geometry(m));
A(qids(71),"calculation",()=>wrap("calculation",eq("密度 ＝ 質量 ÷ 体積"),"1 cm³あたりの質量。"));
for(const [id,v] of [["f72-q1",10],["f94-q1",20]])A([id],"calculation",()=>{const m=labMass(13,v);return calculation([["密度",num(m.density)+" g/cm³"],["体積",v+" cm³"]],num(m.density)+" × "+v+" ＝ "+num(m.grams)+" g");});
A(qids(73),"density",()=>densityBars([79,13]));A(qids(75),"density",()=>densityBars([26,13]));
A(qids(74),"ratio",()=>wrap("ratio",row(tokens(["体積 1","質量 1"]),arrow,tokens(["体積 2","質量 2"])),"同じ金属・同じ条件では比例。"));
A(qids(76),"temperature",()=>wrap("temperature",pairs([74,31,80,50].map(z=>[byZ[z].symbol,num(properties[z].melting-273.15,1)+" ℃"])),"融点の資料値（概数）。"));
A(qids(77),"temperature",()=>temperature(31,20));
A(qids(78),"comparison",()=>wrap("comparison",tokens(["温度","圧力","状態"]),"比較するときは条件をそろえる。"));
A(qids(79),"calculation",()=>calculation([["密度","8 g/cm³"],["体積","5 cm³"]],"8 × 5 ＝ 40 g"));
A(["f80-q1"],"calculation",()=>calculation([["質量","100 g"],["体積","20 cm³"]],"100 ÷ 20 ＝ 5 g/cm³"));
A(["f80-q2"],"phase",()=>phase("液体","一定圧力で融点と沸点の間。"));
A(["f80-q3"],"ratio",()=>calculation([["Aの密度","10 g/cm³"],["Bの密度","2 g/cm³"]],"10 ÷ 2 ＝ 5倍","同じ体積で比較。"));
A(qids(84),"spectrum",()=>{const l=labSpectra.find(x=>x.z===1);return wrap("spectrum",'<svg viewBox="0 0 180 28" role="img" aria-label="水素の代表的な発光線"><rect x="4" y="2" width="172" height="15" fill="white" stroke="#738797"/>'+l.lines.map(n=>'<path d="M'+(4+(n-380)/400*172)+' 2 V17" stroke="#172b3c" stroke-width="1.3"/>').join("")+'<text x="4" y="25" font-size="7">380</text><text x="176" y="25" font-size="7" text-anchor="end">780 nm</text></svg>',"代表的な線の位置（波長）を示す。白黒でも比較できる。");});
A(qids(85),"identity",()=>identity(6));
A(["f90-q3"],"identity",()=>identity(113));
A(qids(95),"atom",()=>atomCounts(17,null,pf));
A(["f100-q2"],"atom",()=>wrap("atom",row(tokens(["陽子数"]),arrow,tokens(["元素の種類"]))+row(tokens(["電子配置など"]),arrow,tokens(["化学的性質"])),"元素の種類と性質に関わる要因を区別。"));
for(const [id,a] of Object.entries({
 "f40-q1":[["融点","約29.8 ℃"],["温度","20 ℃"],["平衡状態","□"]],
 "f40-q2":[["融点","約29.8 ℃"],["温度","40 ℃"],["平衡状態","□"]],
 "f54-q1":[["質量数","12"],["陽子","6個"],["中性子","□"]],
 "f55-q1":[["質量数","14"],["陽子","6個"],["中性子","□"]],
 "f56-q1":[["質量数","2"],["陽子","1個"],["中性子","□"]],
 "f60-q3":[["質量数","35"],["陽子","17個"],["中性子","□"]],
 "f70-q2":[["水分子","2個"],["酸素原子の合計","□"]],
 "f72-q1":[["密度","2.7 g/cm³"],["体積","10 cm³"],["質量","□"]],
 "f79-q1":[["密度","8 g/cm³"],["体積","5 cm³"],["質量","□"]],
 "f80-q1":[["質量","100 g"],["体積","20 cm³"],["密度","□"]],
 "f80-q3":[["A","10 g/cm³"],["B","2 g/cm³"],["質量の比","□"]],
 "f91-q1":[["原子番号","6"],["質量数","13"],["粒子の数","□"]],
 "f94-q1":[["密度","2.7 g/cm³"],["体積","20 cm³"],["質量","□"]]
}))Q([id],()=>given(a));
const questionRows=towerFloors.flatMap(f=>f.questions.map(q=>({q,tier:f.tier})));
export const testVisualAudit=questionRows.map(({q,tier})=>{
 const a=answerSpecs.get(q.id),b=questionSpecs.get(q.id);
 return {id:q.id,tier,route:q.route,questionVisual:b?.kind||"none",answerVisual:a?.kind||"none",questionReason:b?.reason||"想起・判断条件を変えず、答えが見える図を入れない",answerReason:a?.reason||(q.route==="lab/crystal"?"結晶の正確な構造図は別途レビュー。元の文章解説を維持。":"正答と元の説明文を優先。新しい図の根拠や有用性を別途確認。"),review:"内部設計・科学レビュー前"};
});
export function testVisual(q,answer=false){const s=(answer?answerSpecs:questionSpecs).get(q.id);return s?s.fn(q):"";}
export function testReasonField(q){return questionSpecs.has(q.id)?'<div class="ct-reason"><small>途中式・考え方：</small><div></div></div>':"";}
