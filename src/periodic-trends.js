// Explicit, limited-source snapshot. Radius is a fitted molecular single-bond covalent radius,
// not a universal atomic size or a van der Waals radius. No inference for missing elements.
import {elements,byZ,rows} from "./elements.js";
import {metricValue,formatMetric} from "./compare.js";
export const trendCheckedAt="2026-12-11";
export const trendSources={
 mass:"https://ciaaw.org/abridged-atomic-weights.htm",
 radius:"https://doi.org/10.1002/chem.200800987",
 radiusTable:"https://chem.libretexts.org/Ancillary_Materials/Reference/Reference_Tables/Atomic_and_Molecular_Properties/A3%3A_Covalent_Radii",
 en:"https://pubchem.ncbi.nlm.nih.gov/ptable/electronegativity/"
};
// Z=1–36. Pyykko & Atsumi (2009), single bond column, pm, as tabulated by LibreTexts.
export const covalentRadius=Object.freeze(Object.fromEntries([32,46,133,102,85,75,71,63,64,67,155,139,126,116,111,103,99,96,196,171,148,136,134,122,119,116,111,110,112,118,124,121,121,116,114,117].map((v,i)=>[i+1,v])));
// PubChem Pauling scale, Z=1–36. He, Ne, Ar are blank in this source.
export const electronegativity=Object.freeze(Object.fromEntries([2.20,null,0.98,1.57,2.04,2.55,3.04,3.44,3.98,null,0.93,1.31,1.61,1.90,2.19,2.58,3.16,null,0.82,1.00,1.36,1.54,1.63,1.66,1.55,1.83,1.88,1.91,1.90,1.65,1.81,2.01,2.18,2.55,2.96,3.00].map((v,i)=>[i+1,v])));
export const trendMetrics={
 mass:{label:"標準原子量",unit:"単位なし",max:250,ticks:[0,50,100,150,200,250],note:"CIAAW 2024年簡約標準原子量。標準原子量がない元素は対象外。原子番号順に必ず増えるわけではありません。"},
 radius:{label:"共有結合半径",unit:"pm",max:200,ticks:[0,50,100,150,200],note:"Pyykkö・Atsumiの分子単結合共有結合半径（2009年）。実験値・理論値に基づく当てはめモデル。原子の境界や実際の大きさを直接測った値ではありません。初期収録1〜36番。"},
 en:{label:"電気陰性度",unit:"単位なし",max:4,ticks:[0,1,2,3,4],note:"PubChemのポーリング尺度。結合中の電子を引きつける傾向を相対的に表した値。電子を失う・受け取る能力そのものではありません。初期収録1〜36番、資料の空欄を維持。"}
};
export const trendScopes=[
 ["period2","第2周期"],["period3","第3周期"],["period4","第4周期"],["group1","1族"],["group17","17族"],["first36","1〜36番"],["all","全118元素"]
];
export const trendMissions=[
 {id:"size",metric:"radius",scope:"period3",z:11,title:"原子の大きさの目安を比べる",prompt:"第3周期の Na と Cl の共有結合半径を比べよう。横方向の変化に注目。"},
 {id:"pull",metric:"en",scope:"period2",z:9,title:"電子を引きつける傾向を比べる",prompt:"第2周期の Li と F の電気陰性度を比べよう。希ガスの空欄は0ではない。"},
 {id:"reversal",metric:"mass",scope:"period4",z:19,title:"原子量の逆転を探す",prompt:"第3周期の Ar と第4周期の K を比べるには1〜36番を選ぼう。原子番号が増えても原子量が減る例がある。"}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function trendValue(z,key){
 if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;
 if(key==="mass")return metricValue(z,"mass");
 if(key==="radius")return covalentRadius[z]??null;
 if(key==="en")return electronegativity[z]??null;
 return null;
}
export function trendStatus(z,key){
 const v=trendValue(z,key);
 if(v!==null)return "収録値";
 if(key==="mass")return "標準原子量なし";
 if(z>36)return "今回の収録範囲外";
 return "資料値なし";
}
export function trendText(z,key){
 const v=trendValue(z,key);
 if(v===null)return trendStatus(z,key);
 if(key==="mass")return formatMetric(z,"mass");
 if(key==="radius")return v+" pm";
 return v.toFixed(2);
}
export function trendIds(scope){
 const s=trendScopes.some(([id])=>id===scope)?scope:"period3";
 return elements.filter(e=>s==="all"||s==="first36"&&e.z<=36||s.startsWith("period")&&e.period===Number(s.slice(6))||s.startsWith("group")&&e.group===Number(s.slice(5))).map(e=>e.z);
}
export function trendState(){return {metric:"radius",scope:"period3",z:11,mission:"size"}}
export function trendAct(s,action,value){
 if(action==="metric"&&Object.hasOwn(trendMetrics,value))return {...s,metric:value,mission:null};
 if(action==="scope"&&trendScopes.some(([id])=>id===value)){const ids=trendIds(value);return {...s,scope:value,z:ids.includes(s.z)?s.z:ids[0],mission:null};}
 if(action==="element"&&Number.isInteger(value)&&Object.hasOwn(byZ,value))return {...s,z:value,scope:trendIds(s.scope).includes(value)?s.scope:"all"};
 if(action==="mission"){const m=trendMissions.find(x=>x.id===value);if(m)return {metric:m.metric,scope:m.id==="reversal"?"first36":m.scope,z:m.z,mission:m.id};}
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
export function trendEntry(){return '<a class="tr-entry" href="#gallery/trends"><div class="tr-entry-art" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div><small>PERIODIC TRENDS LAB</small><h2>周期表の規則性を見つける</h2><p>原子量・共有結合半径・電気陰性度を、表とグラフで比べよう。</p><strong>ビジュアル研究所へ ›</strong></div></a>'}
function plot(s){
 const m=trendMetrics[s.metric],data=trendPlotData(s.scope,s.metric),min=data[0].z,max=data.at(-1).z;
 const x=z=>48+(max===min?.5:(z-min)/(max-min))*536;
 const y=v=>208-v/m.max*176;
 const point=(p)=>'<circle cx="'+x(p.z).toFixed(2)+'" cy="'+y(p.value).toFixed(2)+'" r="'+(p.z===s.z?6:3.5)+'" fill="'+(p.z===s.z?"#e9bf67":"#7dc0e2")+'" stroke="'+(p.z===s.z?"#fff":"#284d65")+'" stroke-width="'+(p.z===s.z?2:1)+'" data-tr-plot-z="'+p.z+'"><title>'+esc(byZ[p.z].symbol+" "+trendText(p.z,s.metric))+'</title></circle>';
 const ticks=data.length<=18?data.map(p=>p.z):Array.from({length:6},(_,i)=>Math.round(min+(max-min)*i/5));
 return '<figure class="tr-graph"><figcaption>'+esc(m.label)+' — 原子番号で比べる</figcaption><svg viewBox="0 0 612 260" role="img" aria-label="'+esc(m.label+"の散布図。下に数値一覧があります。")+'"><rect x="48" y="32" width="536" height="176" rx="3" fill="#132d43"/>'+m.ticks.map(v=>'<path d="M48 '+y(v)+' H584" stroke="#46637a" stroke-width="1"/><text x="42" y="'+(y(v)+4)+'" text-anchor="end" fill="#edf4f8" font-size="12">'+v+'</text>').join("")+ticks.map(z=>'<text x="'+x(z)+'" y="225" text-anchor="middle" fill="#edf4f8" font-size="11">'+(data.length<=18?byZ[z].symbol:z)+'</text>').join("")+data.filter(p=>p.value!==null).map(point).join("")+'<text x="316" y="248" text-anchor="middle" fill="#edf4f8" font-size="12">原子番号（横軸）</text><text x="48" y="18" fill="#edf4f8" font-size="12">'+esc(m.unit)+'</text></svg><p>点の高さが資料値です。欠損値は点を描きません。横軸の間隔は原子番号の差です。</p></figure>';
}
export function trendPage(s,{label=e=>esc(e.name)}={}){
 const m=trendMetrics[s.metric],ids=trendIds(s.scope),active=new Set(ids),e=byZ[s.z],mission=trendMissions.find(m=>m.id===s.mission);
 const grid=rows.map((row,i)=>'<span class="tr-period">'+(i===7?"La–Lu":i===8?"Ac–Lr":i+1)+'</span>'+row.map(z=>{
  if(!Number.isInteger(z))return '<span class="tr-gap">'+(z==="L"?"57–71":z==="A"?"89–103":"")+'</span>';
  const b=trendBand(z,s.metric),value=trendText(z,s.metric),hit=s.z===z;
  return '<button type="button" class="tr-cell'+(b<0?" tr-missing":"")+(active.has(z)?"":" tr-out")+'" data-tr-element="'+z+'" aria-pressed="'+hit+'" aria-label="'+esc(byZ[z].name+"、"+value)+'" style="--tr-fill:'+(b<0?"#e6e8ea":colors[b])+';--tr-ink:'+(b>=3?"#fff":"#173348")+'"><small>'+z+'</small><b>'+byZ[z].symbol+'</b><span>'+(b<0?"—":esc(s.metric==="mass"?String(trendValue(z,s.metric)):String(trendValue(z,s.metric))))+'</span></button>';
 }).join("")).join("");
 const values=ids.map(z=>'<tr><th scope="row"><button type="button" data-tr-element="'+z+'" class="tr-data-button">'+esc(byZ[z].symbol)+' '+label(byZ[z])+'</button></th><td>'+z+'</td><td>'+esc(trendText(z,s.metric))+'</td></tr>').join("");
 const metricButtons=Object.entries(trendMetrics).map(([k,v])=>'<button type="button" class="tr-option" data-tr-metric="'+k+'" aria-pressed="'+(s.metric===k)+'">'+esc(v.label)+'</button>').join("");
 const scopeButtons=trendScopes.map(([k,v])=>'<button type="button" class="tr-option" data-tr-scope="'+k+'" aria-pressed="'+(s.scope===k)+'">'+esc(v)+'</button>').join("");
 return '<section class="tr-shell"><header class="gallery-museum-head"><div class="eyebrow">PERIODIC TRENDS / VISUAL LAB</div><h1>周期表ビジュアル研究所</h1><p>118元素の位置と資料値から、周期・族の規則性を見つけよう。</p><a class="btn back" href="#map">周期表へ ›</a> <a class="btn back" href="#gallery/prediction">未知元素の予測へ ›</a></header><section class="panel tr-missions"><h2>おすすめ観察ミッション</h2><div class="tr-mission-grid">'+trendMissions.map(q=>'<button type="button" class="tr-mission" data-tr-mission="'+q.id+'" aria-pressed="'+(s.mission===q.id)+'"><strong>'+esc(q.title)+'</strong><span>'+esc(q.prompt)+'</span></button>').join("")+'</div></section><section class="panel tr-work"><h2>1. 見る性質を選ぶ</h2><div class="tr-options">'+metricButtons+'</div><p class="tr-note">'+esc(m.note)+'</p><h2>2. 観察範囲を選ぶ</h2><div class="tr-options">'+scopeButtons+'</div><p class="tr-note">選択範囲：'+ids.length+'元素 / 資料値あり '+ids.filter(z=>trendValue(z,s.metric)!==null).length+'元素。範囲外の元素も押すと全元素表示に切り替わります。</p>'+(mission?'<p class="tr-prompt">'+esc(mission.prompt)+'</p>':'')+'<div class="tr-legend"><span>小さい</span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join("")+'<span>大きい</span><span>— 資料なし・対象外</span></div><div class="tr-table-scroll" tabindex="0" role="region" aria-label="周期表。横にスクロールできます。"><div class="tr-periodic"><span></span>'+Array.from({length:18},(_,i)=>'<span class="tr-period">'+(i+1)+'</span>').join("")+grid+'</div></div><p class="tr-note">淡い枠は選択範囲外。下2段は第6・7周期の系列。色は選んだ性質の値の段階表示です。</p><aside class="tr-selected" aria-live="polite"><div><small>選んだ元素</small><h3>'+e.symbol+' '+label(e)+'</h3><strong>'+esc(trendText(e.z,s.metric))+'</strong><p>原子番号 '+e.z+' ｜ '+esc(trendStatus(e.z,s.metric))+'</p></div><a class="btn" href="#element/'+e.z+'">図鑑で詳しく ›</a></aside><h2>3. グラフで比べる</h2>'+plot(s)+'<details class="tr-values"><summary>数値一覧（'+ids.length+'元素）</summary><table><thead><tr><th>元素</th><th>原子番号</th><th>'+esc(m.label)+'</th></tr></thead><tbody>'+values+'</tbody></table></details></section><section class="panel tr-sources"><h2>資料と科学的な限界</h2><p>原子量は現代の標準原子量。半径は共有結合のモデルに限ります。電気陰性度はポーリング尺度のみ。未収録値を0で補いません。周期・族の傾向には例外があります。実物の採集や実験は行いません。</p><p>参照日 '+trendCheckedAt+'：<a href="'+trendSources.mass+'" target="_blank" rel="noopener noreferrer">CIAAW</a> ／ <a href="'+trendSources.radius+'" target="_blank" rel="noopener noreferrer">Pyykkö・Atsumi（原著）</a> ／ <a href="'+trendSources.radiusTable+'" target="_blank" rel="noopener noreferrer">共有結合半径表</a> ／ <a href="'+trendSources.en+'" target="_blank" rel="noopener noreferrer">PubChem</a></p></section></section>';
}
