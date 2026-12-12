// Explicit, limited-source snapshot. Radius is a fitted molecular single-bond covalent radius,
// not a universal atomic size or a van der Waals radius. No inference for missing elements.
import {elements,byZ,rows} from "./elements.js";
import {metricValue,formatMetric} from "./compare.js";
import {properties} from "./atlas-data.js";
import {firstIonization,ionizationRecord,ionizationMark,ionizationStatus,ionizationDisplay,nistIonizationSource} from "./nist-ionization.js";
export {firstIonization} from "./nist-ionization.js";
export const trendCheckedAt="2026-12-11";
export const trendSources={
 mass:"https://ciaaw.org/abridged-atomic-weights.htm",
 radius:"https://doi.org/10.1002/chem.200800987",
 radiusTable:"https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Atomic_and_Molecular_Properties/A3%3A_Covalent_Radii",
 en:"https://pubchem.ncbi.nlm.nih.gov/ptable/electronegativity/",
 ion:nistIonizationSource.url,
 ionNist:nistIonizationSource.help
};
// Z=1–83. Pyykko & Atsumi (2009), single bond column, pm, as tabulated by LibreTexts.
export const covalentRadius=Object.freeze(Object.fromEntries([32,46,133,102,85,75,71,63,64,67,155,139,126,116,111,103,99,96,196,171,148,136,134,122,119,116,111,110,112,118,124,121,121,116,114,117,210,185,163,154,147,138,128,125,125,120,128,136,142,140,140,136,133,131,232,196,180,163,176,174,173,172,168,169,168,167,166,165,164,170,162,152,146,137,131,129,122,123,124,133,144,144,151].map((v,i)=>[i+1,v])));
// PubChem Pauling scale, Z=1–83. He, Ne, Ar, Pm, Eu, Tb, Yb are blank in this source. Entries beyond Bi are deliberately not yet included.
export const electronegativity=Object.freeze(Object.fromEntries([2.20,null,0.98,1.57,2.04,2.55,3.04,3.44,3.98,null,0.93,1.31,1.61,1.90,2.19,2.58,3.16,null,0.82,1.00,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,1.81,2.01,2.18,2.55,2.96,3.00,0.82,0.95,1.22,1.33,1.6,2.16,1.9,2.2,2.28,2.2,1.93,1.69,1.78,1.96,2.05,2.1,2.66,2.6,0.79,0.89,1.1,1.12,1.13,1.14,null,1.17,null,1.2,null,1.22,1.23,1.24,1.25,null,1.27,1.3,1.5,2.36,1.9,2.2,2.2,2.28,2.54,2,1.62,2.33,2.02].map((v,i)=>[i+1,v])));
// First ionization energy uses NIST ASD records only; legacy values retained in nist-ionization.js for audit.
export const trendMetrics={
 mass:{label:"標準原子量",unit:"単位なし",max:250,ticks:[0,50,100,150,200,250],note:"CIAAW 2024年簡約標準原子量。標準原子量がない元素は対象外。原子番号順に必ず増えるわけではありません。"},
 radius:{label:"共有結合半径",unit:"pm",max:250,ticks:[0,50,100,150,200,250],note:"Pyykkö・Atsumiの分子単結合共有結合半径（2009年）。実験値・理論値に基づく当てはめモデル。原子の境界や実際の大きさを直接測った値ではありません。収録1〜83番。"},
 en:{label:"電気陰性度",unit:"単位なし",max:4,ticks:[0,1,2,3,4],note:"PubChemのポーリング尺度。結合中の電子を引きつける傾向を相対的に表した値。電子を失う・受け取る能力そのものではありません。収録1〜83番。資料にない値は空欄のままです。"},
 ion:{label:"第1イオン化エネルギー",unit:"eV",max:25,ticks:[0,5,10,15,20,25],note:"孤立した基底状態の中性原子から電子1個を取り去るのに必要なエネルギー。NIST ASD v5.12の中性原子の資料値（eV/原子、1〜108番）。△は理論値等、◇は半経験的推定値、無印は評価資料値。109〜118番は今回の一覧に値なし。電気陰性度・電子親和力とは異なります。"}
};
export const trendScopes=[
 ["period2","第2周期"],["period3","第3周期"],["period4","第4周期"],["period5","第5周期"],["period6","第6周期"],["period7","第7周期"],["group1","1族"],["group17","17族"],["first36","1〜36番"],["first83","1〜83番"],["first108","1〜108番"],["all","全118元素"]
];
export const trendMissions=[
 {id:"size",metric:"radius",scope:"period3",z:11,reference:17,title:"原子の大きさの目安を比べる",prompt:"第3周期の Na と Cl の共有結合半径を比べよう。横方向の変化に注目。"},
 {id:"pull",metric:"en",scope:"period2",z:9,reference:3,title:"電子を引きつける傾向を比べる",prompt:"第2周期の Li と F の電気陰性度を比べよう。希ガスの空欄は0ではない。"},
 {id:"reversal",metric:"mass",scope:"first36",z:19,reference:18,title:"原子量の逆転を探す",prompt:"第3周期の Ar と第4周期の K を比べよう。原子番号が増えても原子量が減る例がある。"},
 {id:"ion-period",metric:"ion",scope:"period2",z:10,reference:3,title:"電子を取り去るには？",prompt:"Li と Ne の第1イオン化エネルギーを比較しよう。同じ第2周期でも値が大きく違う。"},
 {id:"ion-exception",metric:"ion",scope:"period2",z:8,reference:7,title:"周期の傾向の例外を探す",prompt:"N と O を比べよう。右に進むほど第1イオン化エネルギーが必ず増えるわけではない。電子殻の個数だけでは説明できず、副殻や電子間の相互作用も関係する。"},
 {id:"shell-down",metric:"radius",scope:"group1",z:19,reference:11,title:"電子殻と半径の違い",prompt:"Na と K の電子殻と共有結合半径を比べよう。1族の下方向で殻が増える例。水素は1族だがアルカリ金属ではない。"},
 {id:"heavy-radius",metric:"radius",scope:"group1",z:55,reference:37,title:"第5・6周期の半径を比べる",prompt:"Rb と Cs の分子単結合共有結合半径を比べよう。原子の実寸を測った値ではない。"},
 {id:"halogen",metric:"en",scope:"group17",z:53,reference:9,title:"ハロゲンの電気陰性度",prompt:"F・Cl・Br・I のポーリング電気陰性度を比べよう。収録範囲外の At・Ts は0ではない。"},
 {id:"ion-heavy",metric:"ion",scope:"period7",z:103,reference:104,title:"資料値の種類を見分ける",prompt:"LrとRfの第1イオン化エネルギーを比べよう。Rfには理論値等の記号が付く。数値の出典・精度を区別して考える。"}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function trendValue(z,key){
 if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;
 if(key==="mass")return metricValue(z,"mass");
 if(key==="radius")return covalentRadius[z]??null;
 if(key==="en")return electronegativity[z]??null;
 if(key==="ion")return firstIonization[z]??null;
 return null;
}
export const trendCoverageLimit={radius:83,en:83,ion:108};
export function trendStatus(z,key){
 const v=trendValue(z,key);
 if(key==="ion")return ionizationStatus(z);
 if(v!==null)return "収録値";
 if(key==="mass")return "標準原子量なし";
 if(z>(trendCoverageLimit[key]??0))return "今回の収録範囲外";
 return "資料値なし";
}
export function trendText(z,key){
 const v=trendValue(z,key);
 if(v===null)return trendStatus(z,key);
 if(key==="mass")return formatMetric(z,"mass");
 if(key==="radius")return v+" pm";
 if(key==="ion")return ionizationDisplay(z);
 return v.toFixed(2);
}
export function trendIds(scope){
 const s=trendScopes.some(([id])=>id===scope)?scope:"period3";
 return elements.filter(e=>s==="all"||s==="first36"&&e.z<=36||s==="first83"&&e.z<=83||s==="first108"&&e.z<=108||s.startsWith("period")&&e.period===Number(s.slice(6))||s.startsWith("group")&&e.group===Number(s.slice(5))).map(e=>e.z);
}
export function trendState(z){if(Number.isInteger(z)&&Object.hasOwn(byZ,z))return {metric:"radius",scope:"all",z,reference:null,mission:null};return {metric:"radius",scope:"period3",z:11,reference:17,mission:"size"}}
export function trendAct(s,action,value){
 if(action==="metric"&&Object.hasOwn(trendMetrics,value))return {...s,metric:value,mission:null};
 if(action==="scope"&&trendScopes.some(([id])=>id===value)){const ids=trendIds(value);return {...s,scope:value,z:ids.includes(s.z)?s.z:ids[0],mission:null};}
 if(action==="element"&&Number.isInteger(value)&&Object.hasOwn(byZ,value))return {...s,z:value,scope:trendIds(s.scope).includes(value)?s.scope:"all"};
 if(action==="pin"&&Number.isInteger(s.z)&&Object.hasOwn(byZ,s.z))return {...s,reference:s.z,mission:null};
 if(action==="clear-reference")return {...s,reference:null,mission:null};
 if(action==="mission"){const m=trendMissions.find(x=>x.id===value);if(m)return {metric:m.metric,scope:m.scope,z:m.z,reference:m.reference,mission:m.id};}
 if(action==="reset")return trendState();
 return s;
}
const colors=["#e4eff4","#b5d5e5","#79b4d1","#397da6","#205472"];
export function trendBand(z,key){
 const v=trendValue(z,key),m=trendMetrics[key];
 return v===null||!m?-1:Math.min(4,Math.max(0,Math.floor(v/m.max*5)));
}
export function trendPlotData(scope,key){
 const ids=trendIds(scope),m=trendMetrics[key]||trendMetrics.radius;
 return ids.map(z=>({z,value:trendValue(z,key),ratio:trendValue(z,key)===null?null:trendValue(z,key)/m.max}));
}
export function trendEntry(){return '<a class="tr-entry" href="#gallery/trends"><div class="tr-entry-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div><small>PERIODIC TRENDS LAB</small><h2>周期表の規則性を見つける</h2><p>原子量・共有結合半径・電気陰性度・第1イオン化エネルギーを、表とグラフで比べよう。</p><strong>ビジュアル研究所へ ›</strong></div></a>'}
function plot(s){
 const m=trendMetrics[s.metric],data=trendPlotData(s.scope,s.metric),min=data[0].z,max=data.at(-1).z;
 const x=z=>48+(max===min?.5:(z-min)/(max-min))*536;
 const y=v=>208-v/m.max*176;
 const circle=(p)=>'<circle cx="'+x(p.z).toFixed(2)+'" cy="'+y(p.value).toFixed(2)+'" r="'+(p.z===s.z?6:3.5)+'" fill="'+(p.z===s.z?"#e9bf67":"#7dc0e2")+'" stroke="'+(p.z===s.z?"#fff":"#284d65")+'" stroke-width="'+(p.z===s.z?2:1)+'" data-tr-plot-z="'+p.z+'"><title>'+esc(byZ[p.z].symbol+" "+trendText(p.z,s.metric))+'</title></circle>';
 const point=p=>{
  const mark=s.metric==="ion"?ionizationMark(p.z):"";
  if(!mark)return circle(p);
  const px=x(p.z),py=y(p.value),r=p.z===s.z?7:5;
  const points=(mark==="△"?[[px,py-r],[px+r,py+r],[px-r,py+r]]:[[px,py-r],[px+r,py],[px,py+r],[px-r,py]]).map(a=>a.map(n=>n.toFixed(2)).join(",")).join(" ");
  return '<polygon data-tr-plot-z="'+p.z+'" data-ion-kind="'+ionizationRecord(p.z).kind+'" points="'+points+'" fill="none" stroke="'+(p.z===s.z?"#e9bf67":"#e2ebf5")+'" stroke-width="1.5"><title>'+esc(byZ[p.z].symbol+" "+trendText(p.z,"ion")+" "+ionizationStatus(p.z))+'</title></polygon>';
 };
 const ticks=data.length<=18?data.map(p=>p.z):Array.from({length:6},(_,i)=>Math.round(min+(max-min)*i/5));
 return '<figure class="tr-graph"><figcaption>'+esc(m.label)+' — 原子番号で比べる</figcaption><svg viewBox="0 0 612 260" role="img" aria-label="'+esc(m.label+"の散布図。下に数値一覧があります。")+'"><rect x="48" y="32" width="536" height="176" rx="3" fill="#132d43"/>'+m.ticks.map(v=>'<path d="M48 '+y(v)+' H584" stroke="#46637a" stroke-width="1"/><text x="42" y="'+(y(v)+4)+'" text-anchor="end" fill="#edf4f8" font-size="12">'+v+'</text>').join("")+ticks.map(z=>'<text x="'+x(z)+'" y="225" text-anchor="middle" fill="#edf4f8" font-size="11">'+(data.length<=18?byZ[z].symbol:z)+'</text>').join("")+data.filter(p=>p.value!==null).map(point).join("")+'<text x="316" y="248" text-anchor="middle" fill="#edf4f8" font-size="12">原子番号（横軸）</text><text x="48" y="18" fill="#edf4f8" font-size="12">'+esc(m.unit)+'</text></svg><p>点の高さが資料値です。欠損値は点を描きません。横軸の間隔は原子番号の差です。</p>'+(s.metric==="ion"?'<p class="tr-ion-legend">○ 無印の評価資料値 ／ ◇ 半経験的推定値 ／ △ 理論値等。記号はNISTの原資料の区分です。</p>':"")+'</figure>';
}
// Limit the shell observation view to 1–36; this is not an orbital or scale model.
export function trendShells(z){
 if(!Number.isInteger(z)||z<1||z>36)return null;
 const shells=properties[z]?.shells;
 if(!Array.isArray(shells)||!shells.length||shells.some(n=>!Number.isInteger(n)||n<1)||shells.reduce((a,b)=>a+b,0)!==z)return null;
 return [...shells];
}
function shellFigure(z){
 const shells=trendShells(z);
 if(!shells)return '<p class="tr-shell-missing">電子殻比較は1〜36番の収録範囲のみです。</p>';
 return '<div class="tr-shell-rows" aria-label="電子殻ごとの電子数。'+shells.join("、")+'個">'+shells.map((n,i)=>'<div class="tr-shell-row"><b>'+["K","L","M","N"][i]+'殻</b><span class="tr-electrons" aria-hidden="true">'+Array.from({length:n},()=>'<i></i>').join("")+'</span><strong>'+n+'個</strong></div>').join("")+'</div>';
}
function atomCard(z,label,kind){
 const e=byZ[z];
 if(!e)return '<article class="tr-atom-card tr-empty"><h3>比較する元素</h3><p>周期表で元素を選び、「比較に固定」を押そう。</p></article>';
 const shells=trendShells(z);
 return '<article class="tr-atom-card" data-tr-atom="'+z+'"><small>'+kind+'</small><h3>'+esc(e.symbol)+' '+label(e)+'</h3>'+shellFigure(z)+'<dl><div><dt>電子が入っている殻の数</dt><dd>'+(shells?shells.length+"殻":"範囲外")+'</dd></div><div><dt>共有結合半径</dt><dd>'+esc(trendText(z,"radius"))+'</dd></div><div><dt>第1イオン化エネルギー</dt><dd>'+esc(trendText(z,"ion"))+'</dd></div></dl></article>';
}
export function trendAtomComparison(s,label=e=>esc(e.name)){
 return '<section class="tr-atom-compare" aria-label="電子殻と資料値の比較"><h2>電子殻と性質を並べて観察する</h2><p class="tr-note">一方を固定し、周期表で別の元素を選ぼう。電子を殻ごとに数える模式図であり、軌道・電子の位置・原子の寸法を示すものではありません。</p><div class="tr-atom-actions"><button type="button" class="btn" data-tr-pin>選んだ元素を比較に固定</button><button type="button" class="btn" data-tr-clear '+(s.reference==null?"disabled":"")+'>固定を解除</button></div><div class="tr-atom-grid">'+atomCard(s.reference,label,"固定した元素")+atomCard(s.z,label,"選んだ元素")+'</div>'+(s.reference===s.z?'<p class="tr-note">同じ元素を表示中。周期表で別の元素を選んでね。</p>':'')+'<p class="tr-note">電子殻の数・核電荷・遮蔽・副殻などが性質に関わります。殻の数だけで半径やイオン化エネルギーを断定できません。比較値は実測の同じ条件を保証するものではありません。</p></section>';
}
export function trendPage(s,{label=e=>esc(e.name)}={}){
 const m=trendMetrics[s.metric],ids=trendIds(s.scope),active=new Set(ids),e=byZ[s.z],mission=trendMissions.find(m=>m.id===s.mission);
 const grid=rows.map((row,i)=>'<span class="tr-period">'+(i===7?"La–Lu":i===8?"Ac–Lr":i+1)+'</span>'+row.map(z=>{
  if(!Number.isInteger(z))return '<span class="tr-gap">'+(z==="L"?"57–71":z==="A"?"89–103":"")+'</span>';
  const b=trendBand(z,s.metric),value=trendText(z,s.metric),hit=s.z===z;
  return '<button type="button" class="tr-cell'+(b<0?" tr-missing":"")+(active.has(z)?"":" tr-out")+'" data-tr-element="'+z+'" aria-pressed="'+hit+'" aria-label="'+esc(byZ[z].name+"、"+value)+'" style="--tr-fill:'+(b<0?"#e6e8ea":colors[b])+';--tr-ink:'+(b>=3?"#fff":"#173348")+'"><small>'+z+'</small><b>'+byZ[z].symbol+'</b><span>'+(b<0?"—":esc(s.metric==="ion"?ionizationDisplay(z,false):String(trendValue(z,s.metric))))+'</span></button>';
 }).join("")).join("");
 const values=ids.map(z=>'<tr><th scope="row"><button type="button" data-tr-element="'+z+'" class="tr-data-button">'+esc(byZ[z].symbol)+' '+label(byZ[z])+'</button></th><td>'+z+'</td><td>'+esc(trendText(z,s.metric))+'</td></tr>').join("");
 const metricButtons=Object.entries(trendMetrics).map(([k,v])=>'<button type="button" class="tr-option" data-tr-metric="'+k+'" aria-pressed="'+(s.metric===k)+'">'+esc(v.label)+'</button>').join("");
 const scopeButtons=trendScopes.map(([k,v])=>'<button type="button" class="tr-option" data-tr-scope="'+k+'" aria-pressed="'+(s.scope===k)+'">'+esc(v)+'</button>').join("");
 return '<section class="tr-shell"><header class="gallery-museum-head"><div class="eyebrow">PERIODIC TRENDS / VISUAL LAB</div><h1>周期表ビジュアル研究所</h1><p>118元素の位置と資料値から、周期・族の規則性を見つけよう。</p><a class="btn back" href="#map">周期表へ ›</a> <a class="btn back" href="#gallery/prediction">未知元素の予測へ ›</a></header><section class="panel tr-missions"><h2>おすすめ観察ミッション</h2><div class="tr-mission-grid">'+trendMissions.map(q=>'<button type="button" class="tr-mission" data-tr-mission="'+q.id+'" aria-pressed="'+(s.mission===q.id)+'"><strong>'+esc(q.title)+'</strong><span>'+esc(q.prompt)+'</span></button>').join("")+'</div></section><section class="panel tr-work"><h2>1. 見る性質を選ぶ</h2><div class="tr-options">'+metricButtons+'</div><p class="tr-note">'+esc(m.note)+'</p><h2>2. 観察範囲を選ぶ</h2><div class="tr-options">'+scopeButtons+'</div><p class="tr-note">選択範囲：'+ids.length+'元素 / 資料値あり '+ids.filter(z=>trendValue(z,s.metric)!==null).length+'元素。範囲外の元素も押すと全元素表示に切り替わります。</p>'+(mission?'<p class="tr-prompt">'+esc(mission.prompt)+'</p>':'')+'<div class="tr-legend"><span>小さい</span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join("")+'<span>大きい</span><span>— 資料なし・対象外</span>'+(s.metric==="ion"?'<span>◇ 半経験的推定値　△ 理論値等</span>':"")+'</div><div class="tr-table-scroll" tabindex="0" role="region" aria-label="周期表。横にスクロールできます。"><div class="tr-periodic"><span></span>'+Array.from({length:18},(_,i)=>'<span class="tr-period">'+(i+1)+'</span>').join("")+grid+'</div></div><p class="tr-note">淡い枠は選択範囲外。下2段は第6・7周期の系列。色は選んだ性質の値の段階表示です。</p><aside class="tr-selected" aria-live="polite"><div><small>選んだ元素</small><h3>'+e.symbol+' '+label(e)+'</h3><strong>'+esc(trendText(e.z,s.metric))+'</strong><p>原子番号 '+e.z+' ｜ '+esc(trendStatus(e.z,s.metric))+'</p></div><a class="btn" href="#element/'+e.z+'">図鑑で詳しく ›</a></aside>'+trendAtomComparison(s,label)+'<h2>3. グラフで比べる</h2>'+plot(s)+'<details class="tr-values"><summary>数値一覧（'+ids.length+'元素）</summary><table><thead><tr><th>元素</th><th>原子番号</th><th>'+esc(m.label)+'</th></tr></thead><tbody>'+values+'</tbody></table></details></section><section class="panel tr-sources"><h2>資料と科学的な限界</h2><p>原子量は現代の標準原子量。半径は共有結合のモデルに限ります。電気陰性度はポーリング尺度のみ。第1イオン化エネルギーは孤立した中性原子の資料値。電子殻は既存図鑑の粒子数データに基づきます。未収録値を0で補いません。周期・族の傾向には例外があります。実物の採集や実験は行いません。</p><p>参照日 '+trendCheckedAt+'：<a href="'+trendSources.mass+'" target="_blank" rel="noopener noreferrer">CIAAW</a> ／ <a href="'+trendSources.radius+'" target="_blank" rel="noopener noreferrer">Pyykkö・Atsumi（原著）</a> ／ <a href="'+trendSources.radiusTable+'" target="_blank" rel="noopener noreferrer">共有結合半径表</a> ／ <a href="'+trendSources.en+'" target="_blank" rel="noopener noreferrer">PubChem 電気陰性度</a> ／ <a href="'+esc(trendSources.ion)+'" target="_blank" rel="noopener noreferrer">NIST ASD v5.12 第1イオン化エネルギー</a> ／ <a href="'+trendSources.ionNist+'" target="_blank" rel="noopener noreferrer">NIST 記号・不確かさの解説</a></p></section></section>';
}
