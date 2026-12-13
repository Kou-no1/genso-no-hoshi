// Symbolic shell populations, not electron trajectories, probability clouds, or actual size.
import {byZ} from "./elements.js";
import {trendShells} from "./periodic-trends.js";
import {ionConfigurationCases,ionConfigurationState,ionConfigurationAct,ionConfigurationModel,ionConfigurationSources} from "./ion-configuration.js";
import {mountThreePanel} from "./molecule-three.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sign=q=>q>0?"+"+q:String(q), names=["K","L","M","N"];
const find=id=>ionConfigurationCases.find(c=>c.id===id);
export const neutralAtomIds=Object.freeze(Array.from({length:36},(_,i)=>i+1).filter(z=>!!trendShells(z)));
export function atomThreeState(route){
 const z=typeof route==="string"&&/^[1-9][0-9]?$/.test(route)?Number(route):6,c=find(route);
 return {mode:c?"ion":"atom",z:neutralAtomIds.includes(z)?z:6,ion:ionConfigurationState(c?.id||"na"),view:"neutral"};
}
export function atomThreeAct(s,a,v){
 if(a==="mode"&&["atom","ion"].includes(v))return {...s,mode:v,view:"neutral"};
 if(a==="atom"&&neutralAtomIds.includes(v))return {...s,z:v,mode:"atom",view:"neutral"};
 if(a==="case"&&find(v))return {...s,mode:"ion",ion:ionConfigurationState(v),view:"neutral"};
 if(a==="electron"&&s.mode==="ion"&&[1,-1].includes(v)){const ion=ionConfigurationAct(s.ion,"electron",v);return ion===s.ion?s:{...s,ion,view:"neutral"};}
 if(a==="check"&&s.mode==="ion"){const ion=ionConfigurationAct(s.ion,"check"),m=ionConfigurationModel(ion.id,ion.delta);return {...s,ion,view:m.correct?"target":"neutral"};}
 if(a==="reset"&&s.mode==="ion")return {...s,ion:ionConfigurationAct(s.ion,"reset"),view:"neutral"};
 if(a==="view"&&s.mode==="ion"&&["neutral","target","reference"].includes(v)){const m=ionConfigurationModel(s.ion.id,s.ion.delta);if(v==="neutral"||s.ion.checked&&m.correct)return {...s,view:v};}
 return s;
}
export function atomThreeSpecies(s){
 if(s.mode==="atom"){const z=s.z,sh=trendShells(z);return sh?{z,electrons:z,charge:0,shells:sh,label:byZ[z].symbol,kind:"中性原子"}:null;}
 const c=find(s.ion.id),m=c&&ionConfigurationModel(c.id,s.ion.delta);if(!m)return null;
 if(s.ion.checked&&m.correct&&s.view==="target")return {z:c.z,electrons:m.electrons,charge:m.charge,shells:m.targetShells,label:m.targetLabel,kind:"目標イオン"};
 if(s.ion.checked&&m.correct&&s.view==="reference")return {z:c.reference,electrons:c.reference,charge:0,shells:trendShells(c.reference),label:byZ[c.reference].symbol,kind:"希ガス原子"};
 return {z:c.z,electrons:c.z,charge:0,shells:m.neutralShells,label:byZ[c.z].symbol,kind:"中性原子"};
}
const radius=i=>.35+.29*i;
export function atomThreeScene(p){
 if(!p||!Array.isArray(p.shells)||!p.shells.length||p.shells.length>4||p.shells.some(n=>!Number.isInteger(n)||n<1)||p.shells.reduce((a,b)=>a+b,0)!==p.electrons||p.z-p.electrons!==p.charge)return null;
 const atoms=[{x:0,y:0,z:0,radius:.16,color:0xc9954e,label:"核",kind:"nucleus",protons:p.z}],edges=[];
 p.shells.forEach((n,i)=>{
  const r=radius(i),step=Math.PI*(3-Math.sqrt(5));
  for(let j=0;j<n;j++){const y=n===1?0:1-2*(j+.5)/n,rad=Math.sqrt(1-y*y),angle=j*step+i*.8;atoms.push({x:r*rad*Math.cos(angle),y:r*y,z:r*rad*Math.sin(angle),radius:.043,color:0x60c5de,label:"e⁻",kind:"electron",shell:i,index:j+1});}
  for(let plane=0;plane<3;plane++)for(let j=0;j<48;j++){
   const point=k=>{const t=2*Math.PI*k/48,c=r*Math.cos(t),d=r*Math.sin(t);return plane===0?{x:c,y:d,z:0}:plane===1?{x:c,y:0,z:d}:{x:0,y:c,z:d};};
   edges.push([point(j),point(j+1)]);
  }
 });
 return {atoms,bonds:[],edges,instanced:true,labelMode:"selected",showEdges:true};
}
export function atomSelectionText(p,scene,index){
 const a=index===null?null:scene.atoms[index];if(!a)return "核や電子の記号を選び、個数と意味を確かめよう。";
 if(a.kind==="nucleus")return "原子核の記号。陽子 "+p.z+"個。中性子数や核の内部構造・大きさは表していません。";
 return names[a.shell]+"殻の電子 "+a.index+" / "+p.shells[a.shell]+"個。電子の位置や動く道ではなく、電子数を示す記号です。";
}
const button=(a,v,t,on,disabled=false)=>'<button type="button" class="btn a3-button" data-a3-action="'+a+'" data-a3-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+(disabled?" disabled":"")+'>'+esc(t)+'</button>';
const mbtn=(a,t,v="",on)=>'<button type="button" class="btn" data-m3-action="'+a+'" data-m3-value="'+esc(v)+'"'+(typeof on==="boolean"?' aria-pressed="'+on+'"':'')+'>'+esc(t)+'</button>';
function shellRows(p){return '<div class="a3-shell-rows" aria-label="電子殻ごとの電子数 '+p.shells.join("、")+'個">'+p.shells.map((n,i)=>'<div class="a3-shell-row" data-a3-shell="'+i+'"><strong>'+names[i]+'殻</strong><span class="a3-electrons" aria-hidden="true">'+Array.from({length:n},()=>'<i></i>').join("")+'</span><b>'+n+'個</b></div>').join("")+'</div>';}
function viewer(p,scene){
 return '<section class="m3-panel a3-viewer" data-atom-three aria-label="原子と電子殻の3D個数模型"><div class="m3-head"><div><small>ATOMIC SHELL COUNT MODEL</small><h3>電子殻の個数を3Dで確かめる</h3><p>向きを変えても、陽子数と各殻の電子数は同じです。</p></div>'+mbtn("open","3Dで観察する")+'</div><p class="m3-status" role="status" aria-live="polite">上の個数図と同じ電子数です。ボタンを押すと3Dを読み込みます。</p><div class="m3-work" hidden><div class="m3-stage a3-stage" tabindex="0" role="region" aria-label="電子数模型。矢印キーで回転、プラス・マイナスで拡大、Homeでリセット"></div><div class="m3-controls" role="group" aria-label="視点操作">'+mbtn("yaw","← 左",-15)+mbtn("yaw","右 →",15)+mbtn("pitch","↑ 上",15)+mbtn("pitch","↓ 下",-15)+mbtn("front","正面")+mbtn("side","側面")+mbtn("top","真上")+mbtn("zoom-out","縮小 −")+mbtn("zoom-in","拡大 ＋")+mbtn("reset","視点リセット")+mbtn("quality","低負荷","low")+mbtn("quality","標準","normal")+mbtn("wire","電子殻の補助線","",true)+'</div><div class="a3-select-controls">'+mbtn("select","原子核",0,false)+mbtn("select-prev","← 前の記号")+mbtn("select-next","次の記号 →")+'</div><p class="m3-selection" aria-live="polite">'+esc(atomSelectionText(p,scene,null))+'</p><details class="a3-site-list"><summary>電子の記号を一覧で選ぶ（'+p.electrons+'個）</summary><div class="m3-atoms" role="group" aria-label="電子殻と電子の番号">'+scene.atoms.slice(1).map((a,i)=>mbtn("select",names[a.shell]+"殻 "+a.index,i+1,false)).join("")+'</div></details>'+mbtn("close","3Dを閉じる・2Dで学ぶ")+'</div><p class="muted">球面と補助線は電子数の分類を示す記号です。電子の実際の位置・軌道・電子雲・軌道形状、原子半径や原子核の寸法、エネルギー準位の間隔を表しません。電子を動く粒子としてアニメーションしません。</p></section>';
}
export function atomThreeEntry(){return '<a class="ic-entry" href="#gallery/atom-3d"><div class="ic-entry-art" aria-hidden="true"><b>核</b><span>e⁻</span><b>3D</b></div><div><small>ATOMIC COUNT LAB / 3D</small><h2>原子・イオンの電子数を3Dで調べる</h2><p>36元素・代表イオン10例の電子数と電荷を確かめる。</p><strong>原子・イオン3D研究室へ ›</strong></div></a>';}
function ionWork(s){
 const c=find(s.ion.id),m=ionConfigurationModel(c.id,s.ion.delta),success=s.ion.checked&&m.correct;
 return '<section class="panel a3-ion"><h2>電子を増減して、目標イオンをつくろう</h2><div class="a3-actions" role="group" aria-label="イオンを選ぶ">'+ionConfigurationCases.map(x=>button("case",x.id,ionConfigurationModel(x.id,-x.charge).targetLabel,x.id===c.id)).join("")+'</div><p>目標：<strong>'+esc(m.targetLabel)+'</strong> ／ '+esc(c.example)+'</p><div class="a3-counts"><span>陽子 <b>'+m.z+'</b>個</span><span>電子 <b>'+m.electrons+'</b>個</span><span>電荷 <b>'+sign(m.charge)+'</b></span></div><p class="a3-equation" aria-live="polite">'+m.z+' − '+m.electrons+' ＝ '+sign(m.charge)+'</p><div class="a3-actions">'+button("electron",-1,"電子を1個減らす",undefined,!ionConfigurationModel(c.id,s.ion.delta-1))+button("electron",1,"電子を1個増やす",undefined,!ionConfigurationModel(c.id,s.ion.delta+1))+button("check","","確かめる")+button("reset","","中性原子に戻す")+'</div><p class="a3-feedback" data-a3-result="'+(s.ion.checked?(success?"correct":"retry"):"pending")+'" role="status">'+(s.ion.checked?(success?"正解！ 陽子数を変えずに、目標の電子数になりました。":"陽子数 − 電子数が目標の電荷になるように考えよう。"):"目標に合う電子数を予想し、操作して確かめよう。")+'</p><p class="muted">途中の電荷は計算上の状態です。途中の電子配置・安定性は推定しません。確認するまでは中性原子だけを模型で表示します。</p>'+(success?'<h3>電子配置を比べる</h3><div class="a3-actions">'+[["neutral","中性原子"],["target","目標イオン"],["reference","同じ電子配置の希ガス"]].map(([id,label])=>button("view",id,label,s.view===id)).join("")+'</div><p>目標イオンと希ガス原子の電子数・配置は同じ例です。陽子数・電荷・半径・性質が同じという意味ではありません。</p>':"")+'</section>';
}
export function atomThreePage(s){
 const p=atomThreeSpecies(s),scene=atomThreeScene(p);
 const selector=s.mode==="atom"?'<section class="panel"><h2>元素を選ぶ（原子番号1〜36）</h2><div class="a3-actions a3-elements">'+neutralAtomIds.map(z=>button("atom",z,z+" "+byZ[z].symbol+" "+byZ[z].name,z===s.z)).join("")+'</div><p class="muted">基底状態の既存収録データを使用。原子番号37以降はこの研究室の範囲外です。</p></section>':ionWork(s);
 return '<section class="a3-shell"><header class="gallery-museum-head"><div class="eyebrow">ATOM &amp; ION / 3D COUNT LAB</div><h1>原子・イオン3D研究室</h1><p>陽子数は元素を決め、電子数との差は電荷を決める。</p><a class="btn back" href="#lab/atom">原子ビルダーへ ›</a> <a class="btn back" href="#gallery/ion-config">電子配置探究ラボへ ›</a></header><div class="a3-actions" role="group" aria-label="学習を選ぶ">'+button("mode","atom","中性原子を調べる",s.mode==="atom")+button("mode","ion","イオンをつくる",s.mode==="ion")+'</div>'+selector+'<section class="panel a3-species" data-a3-species="'+esc(p.kind)+'"><h2>'+esc(p.kind)+"："+esc(p.label)+'</h2><div class="a3-counts"><span>陽子 <b data-a3-protons>'+p.z+'</b>個</span><span>電子 <b data-a3-electrons>'+p.electrons+'</b>個</span><span>電荷 <b data-a3-charge>'+sign(p.charge)+'</b></span></div>'+shellRows(p)+viewer(p,scene)+'<a class="btn" href="#element/'+p.z+'">元素図鑑へ ›</a></section><section class="panel"><h2>模型と資料の範囲</h2><p>電子数・陽子数・電荷、殻ごとの個数だけを示す概念模型。電子の受け渡し相手やエネルギー・溶媒・結晶環境を省略しています。自由な電荷が実在・安定することは保証しません。中性子数や同位体は原子ビルダーで学べます。</p><p>参考：'+ionConfigurationSources.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>').join(" ／ ")+'</p><p class="muted">この学習中の設定・答えは既存の学習記録に保存しません。科学専門家の監修前です。</p></section></section>';
}
export function mountAtomThree(root,s,autoOpen=false){const p=atomThreeSpecies(s),scene=atomThreeScene(p);return mountThreePanel(root.querySelector("[data-atom-three]"),scene,{describe:i=>atomSelectionText(p,scene,i),autoOpen});}
