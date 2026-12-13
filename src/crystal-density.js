// Educational values rounded for problem solving, not certified lattice parameters or measured densities.
import {crystalExhibits,crystalModel,crystalProjection} from "./crystal-museum.js";
import {standardWeight,atomicWeightSource} from "./atomic-weights.js";
import {avogadro} from "./advanced-chemistry.js";
export const densitySources={lattice:"https://openstax.org/books/chemistry-2e/pages/10-6-lattice-structures-in-crystalline-solids",mass:atomicWeightSource.url,avogadro:"https://www.bipm.org/en/si-base-units/mole"};
export const densityCases=[
 {id:"iron",edgePm:287,atoms:[{z:26,symbol:"Fe"}],unit:"原子",formula:"Fe",countText:"頂点8個 × 1/8 ＋ 体心1個 ＝ 2個分"},
 {id:"copper",edgePm:362,atoms:[{z:29,symbol:"Cu"}],unit:"原子",formula:"Cu",countText:"頂点8個 × 1/8 ＋ 面心6個 × 1/2 ＝ 4個分"},
 {id:"salt",edgePm:564,atoms:[{z:11,symbol:"Na⁺"},{z:17,symbol:"Cl⁻"}],unit:"式単位",formula:"NaCl",countText:"Na⁺ は辺心12個 × 1/4 ＋ 体心1個、Cl⁻ は頂点8個 × 1/8 ＋ 面心6個 × 1/2。各4個分なので4式単位。"}
];
export const densityStages=[["count","単位格子を数える"],["units","長さを換算する"],["density","密度を求める"],["inverse","一辺の長さを逆算する"]];
export const densityScales=[90,100,110];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function densityModel(id,edgePm){
 const c=densityCases.find(x=>x.id===id);if(!c)return null;
 const a=edgePm===undefined?c.edgePm:edgePm;
 if(!Number.isFinite(a)||a<=0)return null;
 const model=crystalModel(c.id,1),counts=c.atoms.map(x=>model.count[x.symbol]);
 if(!counts.every(n=>Number.isInteger(n)&&n>0)||!counts.every(n=>n===counts[0]))return null;
 const units=counts[0],molarMass=c.atoms.reduce((sum,x)=>sum+Number(standardWeight(x.z).value),0),edgeCm=a*1e-10;
 const cellMass=units*molarMass/avogadro,volume=edgeCm**3,density=cellMass/volume;
 return {id,edgePm:a,edgeCm,units,molarMass,cellMass,volume,density,counts};
}
export function densityInverse(id,rho){
 const m=densityModel(id);return m&&Number.isFinite(rho)&&rho>0?Math.cbrt(m.cellMass/rho)*1e10:null;
}
const supers=n=>String(n).replace(/[-0-9]/g,c=>c==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]);
export function densityScientific(n,sig=3){
 if(!Number.isFinite(n)||n===0)return String(n);
 const [mantissa,exponent]=n.toExponential(sig-1).split("e");
 return mantissa+" × 10"+supers(Number(exponent));
}
const sig=n=>Number(n.toPrecision(3)).toString();
const close=(a,b)=>Math.abs(a-b)<=Math.abs(b)*1e-12;
export function densityQuestion(id,stage){
 const c=densityCases.find(x=>x.id===id),m=densityModel(id);if(!c||!m||!densityStages.some(([k])=>k===stage))return null;
 let answer,wrong,prompt,format,explain,hint;
 if(stage==="count"){
  answer=m.units;wrong=[m.units+1,m.units*2,crystalModel(id,1).sites.length];
  prompt="1単位格子に含まれる "+c.formula+" は何"+(c.unit==="原子"?"原子分":"式単位分")+"？";
  format=n=>n+(c.unit==="原子"?"個分":"式単位分");explain=c.countText;hint="頂点は1/8、辺は1/4、面は1/2、内部は1として数える。";
 }else if(stage==="units"){
  answer=m.edgeCm;wrong=[m.edgeCm*10,m.edgeCm/100,m.edgePm*1e-12];
  // The last two candidates are identical; use distinct factors below.
  wrong=[m.edgeCm*10,m.edgeCm/100,m.edgeCm*100];
  prompt="一辺 "+m.edgePm+" pm を cm に換算しよう。";format=n=>densityScientific(n)+" cm";
  explain="1 pm = 10⁻¹² m = 10⁻¹⁰ cm。"+m.edgePm+" × 10⁻¹⁰ cm = "+densityScientific(m.edgeCm)+" cm。";hint="1 m = 100 cm。pm は10⁻¹² m。";
 }else if(stage==="density"){
  answer=m.density;wrong=[m.density/m.units,m.density*10,m.density/1000];
  prompt="この単位格子の密度は何 g/cm³？";format=n=>sig(n)+" g/cm³";
  explain="質量 = "+m.units+" × "+sig(m.molarMass)+" ÷ Nₐ ≈ "+densityScientific(m.cellMass)+" g。体積 = a³ ≈ "+densityScientific(m.volume)+" cm³。密度はその商で "+sig(m.density)+" g/cm³。";
  hint="密度 = 質量 ÷ 体積。質量は1格子に入る粒子（または式単位）の数を使う。";
 }else{
  // Rounded given density is the actual input to the inverse question.
  const rho=Number(m.density.toPrecision(3));answer=densityInverse(id,rho);wrong=[answer*10,answer/10,answer*Math.cbrt(m.units)];
  prompt="密度を "+rho+" g/cm³ として、一辺 a を pm で逆算しよう。";format=n=>sig(n)+" pm";
  explain="a = ³√(Z × M ÷ (Nₐ × ρ))（cm）。pm に戻して約 "+sig(answer)+" pm。与えた密度を丸めているため、元の設定値とわずかに違う場合がある。";
  hint="まず単位格子の質量を密度で割って体積を求め、立方根を取る。cm から pm へは10¹⁰倍。";
 }
 const shift=(densityCases.indexOf(c)+densityStages.findIndex(([k])=>k===stage))%4;
 const values=[...wrong];values.splice(shift,0,answer);
 return {id,stage,prompt,options:values.map(format),correct:shift,answer,explain,hint};
}
export function densityState(id="iron"){return {id:densityCases.some(c=>c.id===id)?id:"iron",stage:"count",choice:null,checked:false,solved:{},scale:100}}
export function densityAct(s,action,v){
 if(action==="case"&&densityCases.some(c=>c.id===v))return {...densityState(v),solved:s.solved};
 if(action==="stage"&&densityStages.some(([k])=>k===v))return {...s,stage:v,choice:null,checked:false};
 if(action==="choose"&&Number.isInteger(v)&&v>=0&&v<4)return {...s,choice:v,checked:false};
 if(action==="check"&&s.choice!==null){const q=densityQuestion(s.id,s.stage);return {...s,checked:true,solved:s.choice===q.correct?{...s.solved,[s.id+":"+s.stage]:true}:s.solved};}
 if(action==="scale"&&densityScales.includes(v))return {...s,scale:v};
 if(action==="reset")return {...densityState(s.id),solved:s.solved};
 return s;
}
const btn=(a,v,t,on)=>'<button type="button" class="cd-option" data-cd-action="'+esc(a)+'" data-cd-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+'>'+esc(t)+'</button>';
function cellFigure(id){
 const m=crystalModel(id,1),p=crystalProjection(m,35,24,1),parts=[];
 for(const [a,b] of p.edges)parts.push({depth:(a.z+b.z)/2,html:'<line x1="'+a.sx+'" y1="'+a.sy+'" x2="'+b.sx+'" y2="'+b.sy+'" class="cd-edge"/>'});
 for(const q of p.sites){const ion=q.symbol==="Na⁺"||q.symbol==="Cl⁻",mark=q.symbol==="Na⁺"?"+":q.symbol==="Cl⁻"?"−":"";
  parts.push({depth:q.z+.0001,html:'<circle data-cd-site="'+q.i+'" cx="'+q.sx+'" cy="'+q.sy+'" r="'+(ion?9:12)+'" class="cd-site '+(q.symbol==="Cl⁻"?"cd-anion":"")+'"><title>'+esc(q.symbol+" / "+q.weight)+'</title></circle>'+(mark?'<text x="'+q.sx+'" y="'+q.sy+'" class="cd-sign">'+mark+'</text>':"")});
 }
 return '<figure class="cd-figure"><svg viewBox="0 0 320 270" role="img" aria-label="単位格子の理想座標の投影。粒子の位置を観察する。">'+parts.sort((a,b)=>a.depth-b.depth).map(v=>v.html).join("")+'</svg><figcaption>既存3D座標モデルの1単位格子。枠線は結合を表さない。</figcaption></figure>';
}
export function densityEntry(){return '<a class="cd-entry" href="#gallery/crystal-density"><div class="cd-entry-art" aria-hidden="true">ρ = m / V</div><div><small>CRYSTAL DENSITY LAB</small><h2>単位格子から密度を計算する</h2><p>鉄・銅・食塩、粒子数から逆算まで12の段階別演習。</p><strong>結晶密度演習へ ›</strong></div></a>'}
export function densityPage(s){
 const c=densityCases.find(c=>c.id===s.id),m=densityModel(s.id),q=densityQuestion(s.id,s.stage),ex=crystalExhibits.find(c=>c.id===s.id),success=s.checked&&s.choice===q.correct;
 const stageIndex=densityStages.findIndex(([id])=>id===s.stage),next=densityStages[stageIndex+1],variant=densityModel(s.id,m.edgePm*s.scale/100);
 const result=!s.checked?"答えを選んで確かめよう。":success?"正解！ "+q.explain:"もう一度考えよう。ヒントを開いて確認できるよ。";
 return '<section class="cd-shell"><header class="gallery-museum-head"><div class="eyebrow">CRYSTAL DENSITY / HIGH SCHOOL</div><h1>結晶密度演習ラボ</h1><p>粒子の数・質量・体積をつないで密度を導こう。</p><a class="btn back" href="#gallery/crystal-3d">3D結晶ミュージアムへ ›</a> <a class="btn back" href="#gallery/crystal-section/'+c.id+'">層と境界粒子を観察 ›</a></header><section class="panel cd-work"><h2>題材を選ぶ</h2><div class="cd-options">'+densityCases.map(c=>btn("case",c.id,crystalExhibits.find(x=>x.id===c.id).name,c.id===s.id)).join("")+'</div><div class="cd-progress" aria-live="polite">この学習中に解けた問題：'+Object.keys(s.solved).length+' / 12</div><div class="cd-layout">'+cellFigure(c.id)+'<div class="cd-givens"><h2>'+esc(ex.name)+'</h2><p>'+esc(ex.kind)+'</p><dl><div><dt>一辺 a（問題用設定値）</dt><dd>'+m.edgePm+' pm</dd></div><div><dt>モル質量 M（近似）</dt><dd>'+m.molarMass.toFixed(3).replace(/0+$/,"").replace(/\.$/,"")+' g/mol</dd></div><div><dt>アボガドロ定数 Nₐ</dt><dd>6.02214076 × 10²³ mol⁻¹</dd></div></dl><p>NaClの場合は原子量の和から式単位のモル質量を求める。設定した一辺は問題用の丸め値で、実測値ではない。</p></div></div><h2>段階別演習</h2><div class="cd-stages">'+densityStages.map(([id,t],i)=>btn("stage",id,(i+1)+". "+t+(s.solved[s.id+":"+id]?" ✓":""),id===s.stage)).join("")+'</div><section class="cd-question"><h3>'+esc(q.prompt)+'</h3><div class="cd-choices">'+q.options.map((v,i)=>btn("choose",i,v,s.choice===i)).join("")+'</div><details><summary>ヒントを見る</summary><p>'+esc(q.hint)+'</p></details><button class="btn primary" type="button" data-cd-action="check" data-cd-value="" '+(s.choice===null?"disabled":"")+'>確かめる</button><div class="cd-feedback" role="status" data-result="'+(s.checked?success?"correct":"retry":"pending")+'">'+esc(result)+'</div>'+(success&&next?btn("stage",next[0],"次の段階へ ›"):"")+'</section><h2>発展：一辺の長さと密度の関係</h2><p>粒子数・モル質量を固定した数学的モデル。一辺の長さだけを仮に変えよう。</p><div class="cd-options">'+densityScales.map(v=>btn("scale",v,v+"%",v===s.scale)).join("")+'</div><div class="cd-bars" aria-label="基準密度との比較">'+[["基準",m.density],["変更後",variant.density]].map(([name,v])=>'<div><span>'+name+'：'+sig(v)+' g/cm³</span><div class="cd-bar-track"><i style="width:'+(v/(m.density/(.9**3))*100)+'%"></i></div></div>').join("")+'</div><p class="cd-note">一辺 '+sig(variant.edgePm)+' pm、体積は基準の '+sig((s.scale/100)**3)+' 倍。密度は '+sig(variant.density/m.density)+' 倍。実物を圧縮・膨張させる実験や物性の変化を表しません。</p></section><section class="panel cd-limit"><h2>計算の根拠・資料</h2><p>ρ = ZM/(Nₐa³)。Zは1慣用立方単位格子内の原子数または式単位数、Mはg/mol、aはcm。原子量からモル質量を近似して使用。体積・密度計算では丸め前の値を使い、選択肢は有効数字3桁を目安に表示します。値は学習用で、実物の温度や圧力・純度による変化を扱いません。</p><p><a href="'+densitySources.lattice+'" target="_blank" rel="noopener noreferrer">OpenStax 10.6</a> ／ <a href="'+densitySources.mass+'" target="_blank" rel="noopener noreferrer">CIAAW</a> ／ <a href="'+densitySources.avogadro+'" target="_blank" rel="noopener noreferrer">BIPM</a></p><p>この画面内の解答状況は一時的な表示です。既存の学習履歴には保存しません。</p></section></section>';
}
