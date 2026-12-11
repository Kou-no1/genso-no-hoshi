// Qualitative models: ionic formula ratios, Lewis electron counts, metallic charge transport.
// No actual synthesis, field strength, thermal simulation, orbital density or crystal geometry.
export const bondSources={
 ionic:"https://openstax.org/books/chemistry-2e/pages/7-1-ionic-bonding",
 covalent:"https://openstax.org/books/chemistry-2e/pages/7-2-covalent-bonding",
 lewis:"https://openstax.org/books/chemistry-2e/pages/7-3-lewis-symbols-and-structures",
 solid:"https://openstax.org/books/chemistry-2e/pages/10-5-the-solid-state-of-matter"
};
export const bondModes=[["ionic","イオン結合"],["covalent","共有結合"],["metallic","金属結合"],["properties","物質の性質"]];
export const ionicCases=[
 {id:"salt",formula:"NaCl",name:"塩化ナトリウム",positive:"Na⁺",negative:"Cl⁻",qPositive:1,qNegative:-1,ratio:[1,1]},
 {id:"magnesium",formula:"MgCl₂",name:"塩化マグネシウム",positive:"Mg²⁺",negative:"Cl⁻",qPositive:2,qNegative:-1,ratio:[1,2]},
 {id:"aluminium",formula:"Al₂O₃",name:"酸化アルミニウム",positive:"Al³⁺",negative:"O²⁻",qPositive:3,qNegative:-2,ratio:[2,3]}
];
export const covalentCases=[
 {id:"hydrogen",formula:"H₂",name:"水素分子",atoms:["H","H"],valence:[1,1],pairs:1,polar:false,note:"H–Hの電子対は等しく共有される。Hは2電子の配置で表す。"},
 {id:"chlorine",formula:"Cl₂",name:"塩素分子",atoms:["Cl","Cl"],valence:[7,7],pairs:1,polar:false,note:"Cl–Clの電子対は等しく共有される。それぞれに非共有電子対が3組ある。"},
 {id:"hydrogen-chloride",formula:"HCl",name:"塩化水素分子",atoms:["H","Cl"],valence:[1,7],pairs:1,polar:true,note:"共有電子対の電子密度はCl側に偏る。δ＋・δ−は部分電荷で、Na⁺・Cl⁻のような単原子イオンではない。"},
 {id:"oxygen",formula:"O₂",name:"酸素分子",atoms:["O","O"],valence:[6,6],pairs:2,polar:false,note:"通常のルイス構造では二重結合と非共有電子対を示す。実際のスピンや分子軌道の性質はこの図では扱わない。"},
 {id:"nitrogen",formula:"N₂",name:"窒素分子",atoms:["N","N"],valence:[5,5],pairs:3,polar:false,note:"通常のルイス構造では三重結合を示す。結合の数と非共有電子対の数を見比べよう。"}
];
export const metallicCases=[{id:"copper",symbol:"Cu",name:"銅",z:29},{id:"aluminium",symbol:"Al",name:"アルミニウム",z:13}];
export const propertyCases=[
 {id:"salt-solid",name:"塩化ナトリウム（固体）",kind:"イオン結晶",answer:0,explain:"イオンは格子の周囲で振動するが、通常の固体では自由に移動しにくい。"},
 {id:"salt-molten",name:"塩化ナトリウム（融解した状態）",kind:"イオン性の液体",answer:1,explain:"融解するとイオンが移動でき、電荷を運ぶ。加熱方法や実際の実験は扱わない。"},
 {id:"copper-solid",name:"銅（固体）",kind:"金属結晶",answer:1,explain:"結晶全体に広がる電子が電荷を運ぶ。"},
 {id:"diamond",name:"純粋なダイヤモンド（固体）",kind:"共有結合の網目",answer:0,explain:"通常の純粋なダイヤモンドは電気を通しにくい。"},
 {id:"graphite",name:"黒鉛（固体・層に平行な方向）",kind:"共有結合の層状構造",answer:1,explain:"層内に広がる電子が関わるため、共有結合を含む物質でも電気を通す例がある。方向によって伝導性は異なる。"}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const gcd=(a,b)=>b?gcd(b,a%b):a;
export function ionicModel(id,a,b){
 const c=ionicCases.find(x=>x.id===id);if(!c||![a,b].every(n=>Number.isInteger(n)&&n>=1&&n<=6))return null;
 const charge=a*c.qPositive+b*c.qNegative,d=gcd(a,b);
 return {id,a,b,charge,balanced:charge===0,simplest:charge===0&&d===1,reduced:[a/d,b/d]};
}
export function covalentModel(id,pairs){
 const c=covalentCases.find(x=>x.id===id);if(!c||![1,2,3].includes(pairs))return null;
 const correct=pairs===c.pairs;
 // An incorrect count is only a guess, never rendered as a stable molecule.
 return {id,pairs,correct,shared:correct?2*pairs:null,lone:correct?c.valence.map(v=>(v-pairs)/2):null,total:c.valence.reduce((a,b)=>a+b,0)};
}
export function metallicModel(id,field){
 const c=metallicCases.find(x=>x.id===id);if(!c||![-1,0,1].includes(field))return null;
 return {id,field,drift:-field,current:field};
}
export const bondLabState=()=>({mode:"ionic",ionic:"salt",a:1,b:1,covalent:"hydrogen",pairs:1,metallic:"copper",field:0,property:"salt-solid",guess:null,checked:false});
export function bondLabAct(s,action,value){
 if(action==="mode"&&bondModes.some(([id])=>id===value))return {...s,mode:value,checked:false};
 if(action==="ionic"&&ionicCases.some(c=>c.id===value))return {...s,ionic:value,a:1,b:1,checked:false};
 if(action==="covalent"&&covalentCases.some(c=>c.id===value))return {...s,covalent:value,pairs:1,checked:false};
 if(action==="metallic"&&metallicCases.some(c=>c.id===value))return {...s,metallic:value,field:0,checked:false};
 if(action==="property"&&propertyCases.some(c=>c.id===value))return {...s,property:value,guess:null,checked:false};
 if((action==="a"||action==="b")&&Number.isInteger(value)&&value>=1&&value<=6)return {...s,[action]:value,checked:false};
 if(action==="pairs"&&[1,2,3].includes(value))return {...s,pairs:value,checked:false};
 if(action==="field"&&[-1,0,1].includes(value))return {...s,field:value};
 if(action==="guess"&&[0,1].includes(value))return {...s,guess:value,checked:false};
 if(action==="check"&&(s.mode!=="properties"||s.guess!==null))return {...s,checked:true};
 if(action==="reset"){const n=bondLabState();return {...n,mode:s.mode};}
 return s;
}
const btn=(a,v,t,on)=>'<button type="button" class="bl-option" data-bl-action="'+esc(a)+'" data-bl-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+'>'+esc(t)+'</button>';
const select=(a,cs,id,key="formula")=>'<div class="bl-options">'+cs.map(c=>btn(a,c.id,c[key]+" "+c.name,c.id===id)).join("")+'</div>';
const feedback=(result,body)=>'<div class="bl-feedback" data-result="'+result+'" role="status">'+body+'</div>';
const countBtns=(a,n)=>'<div class="bl-options">'+[1,2,3,4,5,6].map(v=>btn(a,v,v+"個",n===v)).join("")+'</div>';
const check=(disabled=false)=>'<button type="button" class="btn primary" data-bl-action="check" data-bl-value="" '+(disabled?"disabled":"")+'>確かめる</button>';
function ionicPanel(s){
 const c=ionicCases.find(x=>x.id===s.ionic),m=ionicModel(c.id,s.a,s.b);
 const chips=(n,symbol,cls)=>Array.from({length:n},()=>'<span class="bl-ion '+cls+'">'+esc(symbol)+'</span>').join("");
 const answer=s.checked?(m.balanced?(m.simplest?"正解！ 電荷が打ち消し合い、最簡整数比です。":"電荷は0です。ただし両方を同じ数で割って最簡整数比にしよう。"):"正負の電荷の合計が0になるように調整しよう。"):"数を選び、電荷の合計が0になる最簡整数比を探そう。";
 return '<h2>イオンの数の比を調べる</h2>'+select("ionic",ionicCases,c.id)+'<p>陽イオンと陰イオンが互いに引き合う結合です。ここでは電荷の合計を考えます。</p><div class="bl-two"><div><h3>'+esc(c.positive)+' の個数</h3>'+countBtns("a",s.a)+'</div><div><h3>'+esc(c.negative)+' の個数</h3>'+countBtns("b",s.b)+'</div></div><div class="bl-ion-stage" role="img" aria-label="陽イオン '+s.a+'個、陰イオン '+s.b+'個"><div>'+chips(s.a,c.positive,"bl-positive")+'</div><div>'+chips(s.b,c.negative,"bl-negative")+'</div></div><p class="bl-equation">('+s.a+' × +'+c.qPositive+') + ('+s.b+' × '+c.qNegative+') = <b>'+m.charge+'</b></p>'+check()+feedback(s.checked?m.simplest?"correct":"retry":"pending",'<p>'+esc(answer)+'</p>')+(s.checked&&m.simplest?'<p class="bl-result">最簡整数比 '+m.reduced.join(" : ")+' → '+c.formula+'</p>':'')+'<p class="bl-note">並べた丸は個数比を表すだけで、結晶の形ではありません。イオン結晶は独立した分子の集合ではありません。</p><a class="btn" href="#lab/crystal">結晶の模式図へ ›</a>';
}
function lewisArt(c,m){
 const dots=n=>Array.from({length:n},()=>'<span class="bl-lone-pair"><i></i><i></i></span>').join("");
 return '<div class="bl-lewis" role="img" aria-label="'+esc(c.formula+"：共有電子対 "+m.pairs+"組、非共有電子対 左 "+m.lone[0]+"組、右 "+m.lone[1]+"組")+'"><div class="bl-lewis-end"><small>非共有電子対 '+m.lone[0]+'組</small><div>'+dots(m.lone[0])+'</div><b>'+c.atoms[0]+'</b>'+(c.polar?'<span>δ＋</span>':'')+'</div><div class="bl-shared"><small>共有電子対</small>'+Array.from({length:m.pairs},()=>'<span><i></i><i></i></span>').join("")+'</div><div class="bl-lewis-end"><small>非共有電子対 '+m.lone[1]+'組</small><div>'+dots(m.lone[1])+'</div><b>'+c.atoms[1]+'</b>'+(c.polar?'<span>δ−</span>':'')+'</div></div>';
}
function covalentPanel(s){
 const c=covalentCases.find(x=>x.id===s.covalent),m=covalentModel(c.id,s.pairs),show=s.checked&&m.correct;
 return '<h2>共有電子対の組数を予想する</h2>'+select("covalent",covalentCases,c.id)+'<p>価電子数：'+c.atoms[0]+' は '+c.valence[0]+'個、'+c.atoms[1]+' は '+c.valence[1]+'個。通常のルイス構造を考えよう。</p><div class="bl-options">'+[1,2,3].map(n=>btn("pairs",n,n+"組",s.pairs===n)).join("")+'</div>'+check()+(show?lewisArt(c,m):'<div class="bl-pair-placeholder" aria-label="電子配置は正答後に表示"><b>'+c.atoms[0]+'</b><strong>？</strong><b>'+c.atoms[1]+'</b></div>')+feedback(s.checked?show?"correct":"retry":"pending",'<p>'+(show?'正解！ '+esc(c.note):s.checked?"価電子の数と共有する電子対を考え直そう。":"共有する電子対の数を選んでね。")+'</p>')+'<p class="bl-note">電子対を数えるための模式図です。位置・軌道・電子密度・結合の強さを表しません。物質の合成実験ではありません。</p><a class="btn" href="#structure/water">立体の分子模型へ ›</a>';
}
function metallicPanel(s){
 const c=metallicCases.find(x=>x.id===s.metallic),m=metallicModel(c.id,s.field);
 const arrow=d=>d===0?"—":d>0?"→":"←";
 return '<h2>結晶全体に広がる電子</h2>'+select("metallic",metallicCases,c.id,"symbol")+'<p>金属の電気伝導を、電場に対する電子の平均的な移動方向で観察しよう。</p><div class="bl-options">'+[[-1,"電場 ←"],[0,"電場なし"],[1,"電場 →"]].map(([n,t])=>btn("field",n,t,s.field===n)).join("")+'</div><div class="bl-metal-stage" role="img" aria-label="'+esc(c.name+"の金属結合の概念図。電場 "+arrow(m.field)+"、電子の平均的な移動 "+arrow(m.drift))+'"><div class="bl-metal-cores" aria-hidden="true">'+Array.from({length:12},()=>'<span>'+c.symbol+'</span>').join("")+'</div><div class="bl-electron-cloud" aria-hidden="true">'+Array.from({length:6},()=>'<span>e⁻ '+arrow(m.drift)+'</span>').join("")+'</div></div><div class="bl-directions"><div>電場 <b>'+arrow(m.field)+'</b></div><div>電子の平均的な移動 <b>'+arrow(m.drift)+'</b></div><div>慣用的な電流 <b>'+arrow(m.current)+'</b></div></div><p>'+(m.field===0?"電場がないときは正味の移動を0として表します。電子の運動そのものが止まるわけではありません。":"負の電荷を持つ電子の平均的な移動は電場と逆向き。慣用的な電流は電場と同じ向きです。")+'</p><p class="bl-note">金属原子由来の電子の広がりを表す概念図。正電荷を持つ原子核と内殻電子のまとまりを記号で示すだけで、格子・電子数・軌道・移動速度・電流値を実測どおりに再現しません。</p><a class="btn" href="#element/'+c.z+'">元素の図鑑へ ›</a>';
}
function propertiesPanel(s){
 const c=propertyCases.find(x=>x.id===s.property);
 return '<h2>結びつき方と電気の通りやすさ</h2><div class="bl-options">'+propertyCases.map(p=>btn("property",p.id,p.name,p.id===c.id)).join("")+'</div><p class="bl-result">'+esc(c.name)+' ／ '+esc(c.kind)+'</p><p>この条件では電気を通しやすい？</p><div class="bl-options">'+[["通しにくい",0],["通しやすい",1]].map(([t,n])=>btn("guess",n,t,s.guess===n)).join("")+'</div>'+check(s.guess===null)+feedback(s.checked?s.guess===c.answer?"correct":"retry":"pending",s.checked?'<strong>'+(s.guess===c.answer?"正解！":"もう一度考えよう")+'</strong><p>'+esc(c.explain)+'</p>':'<p>電荷を運ぶ粒子が移動できるか考えよう。</p>')+'<p class="bl-note">代表的な純物質の通常条件における定性的比較です。温度、純度、結晶方向などで変わります。</p>';
}
export function bondLabEntry(){return '<a class="bl-entry" href="#gallery/bond-lab"><div class="bl-entry-art" aria-hidden="true"><b>Na⁺ Cl⁻</b><b>H : H</b><b>Cu e⁻</b></div><div><small>BONDING VISUAL LAB</small><h2>化学結合を操作して比べる</h2><p>イオンの個数比、共有電子対、金属の電気伝導、物質の性質。</p><strong>化学結合ビジュアル研究所へ ›</strong></div></a>'}
export function bondLabPage(s){
 const mode=bondModes.find(([id])=>id===s.mode)?.[0]||"ionic";
 const body=mode==="ionic"?ionicPanel(s):mode==="covalent"?covalentPanel(s):mode==="metallic"?metallicPanel(s):propertiesPanel(s);
 return '<section class="bl-shell"><header class="gallery-museum-head"><div class="eyebrow">BONDING VISUAL LAB</div><h1>化学結合ビジュアル研究所</h1><p>粒子のつながりと電子の役割を、4つの観察モードで比べよう。</p><a class="btn back" href="#structure/bonds">結合の基本へ ›</a> <a class="btn back" href="#gallery/ion-config">電子配置探究へ ›</a></header><section class="panel bl-work"><div class="bl-mode-grid">'+bondModes.map(([id,t])=>btn("mode",id,t,mode===id)).join("")+'</div>'+body+'<div class="bl-reset"><button type="button" class="btn" data-bl-action="reset" data-bl-value="">このモードを初期状態に戻す</button></div></section><section class="panel bl-limits"><h2>資料と学習上の注意</h2><p>3種類の結合は代表的なモデルです。実際の結合の性質は連続的に変わり、すべての物質が単純な分類で説明できるわけではありません。実験・薬品・加熱・電気配線は行いません。</p><p>出典：'+Object.entries(bondSources).map(([id,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">OpenStax '+({ionic:"7.1",covalent:"7.2",lewis:"7.3",solid:"10.5"}[id])+'</a>').join(" ／ ")+'</p></section></section>';
}
