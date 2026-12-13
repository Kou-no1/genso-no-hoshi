// Same canonical molecular geometry as the existing 2D projection. No new scientific dataset.
import {loadThree,createModelViewer,defaultView} from "./manabitane-3d.js";
const styles={H:{radius:.16,color:0xe8edf2},C:{radius:.25,color:0x566674},N:{radius:.24,color:0x4787da},O:{radius:.25,color:0xd95c52}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function moleculeScene(m){
 if(!m?.atoms?.length||!m.atoms.every(a=>Object.hasOwn(styles,a.symbol)))return null;
 return {atoms:m.atoms.map((a,i)=>({...a,...styles[a.symbol],label:a.symbol+(m.atoms.filter(x=>x.symbol===a.symbol).length>1?String(m.atoms.slice(0,i+1).filter(x=>x.symbol===a.symbol).length):"")})),bonds:m.bonds.map(x=>[...x])};
}
const button=(action,label,value="")=>'<button type="button" class="btn" data-m3-action="'+action+'" data-m3-value="'+value+'">'+label+'</button>';
export function moleculeThreePanel(m){
 const model=moleculeScene(m);
 if(!model)return "";
 return '<section class="m3-panel" data-molecule-three aria-label="分子のインタラクティブ3D"><div class="m3-head"><div><small>INTERACTIVE 3D LAB</small><h3>分子を手で回して確かめる</h3><p>別の方向から見ると、形はどう見える？ 予想してから操作しよう。</p></div>'+button("open","3Dで観察する")+'</div><p class="m3-status" role="status" aria-live="polite">3Dはボタンを押したときに読み込みます。上の2D模型と同じ座標・学習問題です。</p><div class="m3-work" hidden><div class="m3-stage" tabindex="0" role="region" aria-label="分子3D操作。矢印キーで回転、プラス・マイナスで拡大、Homeでリセット"></div><div class="m3-controls" role="group" aria-label="視点操作">'+button("yaw","← 左",-15)+button("yaw","右 →",15)+button("pitch","↑ 上",15)+button("pitch","↓ 下",-15)+button("front","正面")+button("side","側面")+button("top","真上")+button("zoom-out","縮小 −")+button("zoom-in","拡大 ＋")+button("reset","視点リセット")+button("quality","低負荷","low")+button("quality","標準","normal")+'</div><h4>原子を選んで確かめる</h4><div class="m3-atoms" role="group" aria-label="原子一覧">'+model.atoms.map((a,i)=>'<button type="button" class="btn" data-m3-action="select" data-m3-value="'+i+'" aria-pressed="false">'+esc(a.label)+'（'+(i+1)+'）</button>').join("")+'</div><p class="m3-selection" aria-live="polite">原子を選ぶと模型上で強調します。</p>'+button("close","3Dを閉じる・2Dで学ぶ")+'</div><p class="muted">球と棒は説明用。実際の原子半径・結合距離・電子軌道を再現していません。原子数、結合角、学習問題は既存の座標データを使います。3D非対応時も上の2D模型で同じ学習ができます。</p></section>';
}
export function mountMoleculeThree(root,m){return mountThreePanel(root.querySelector("[data-molecule-three]"),moleculeScene(m));}
// Shared HTML controller, used by molecule and crystal panels. No scientific calculations.
export function mountThreePanel(panel,model,{describe,autoOpen=false}={}){
 if(!panel||!model)return ()=>{};
 const work=panel.querySelector(".m3-work"),host=panel.querySelector(".m3-stage"),status=panel.querySelector(".m3-status"),open=panel.querySelector('[data-m3-action="open"]'),selection=panel.querySelector(".m3-selection");
 let viewer=null,disposed=false,generation=0,loading=false,view=defaultView();
 const setStatus=t=>{status.textContent=t;};
 function close(failed=false){
  const restoreFocus=work.contains(document.activeElement)||document.activeElement===open;
  generation++;loading=false;viewer?.dispose();viewer=null;host.replaceChildren();work.hidden=true;open.disabled=false;open.hidden=false;
  panel.dataset.m3State=failed?"fallback":"closed";
  open.setAttribute("aria-expanded","false");if(restoreFocus)open.focus({preventScroll:true});
  setStatus(failed?"3Dを表示できません。この端末では上の2D模型と同じ問題で学習できます。":"3Dを閉じました。上の2D模型でも学習できます。");
 }
 function updateUI(v){
  view=v;
  for(const b of panel.querySelectorAll('[data-m3-action="select"]'))b.setAttribute("aria-pressed",String(Number(b.dataset.m3Value)===v.selected));
  for(const b of panel.querySelectorAll('[data-m3-action="quality"]'))b.setAttribute("aria-pressed",String(b.dataset.m3Value===v.quality));
  for(const b of panel.querySelectorAll('[data-m3-action="wire"]'))b.setAttribute("aria-pressed",String(!!v.wire));
  const message=describe?describe(v.selected):v.selected===null?"原子を選ぶと模型上で強調します。":model.atoms[v.selected].label+"（原子 "+(v.selected+1)+" / "+model.atoms.length+"）を選択中。";
  if(selection.textContent!==message)selection.textContent=message;
 }
 async function start(){
  if(disposed||viewer||loading)return;loading=true;const token=++generation;open.disabled=true;panel.dataset.m3State="loading";setStatus("3Dを準備しています。");
  try{
   const THREE=await loadThree();if(disposed||token!==generation)return;
   work.hidden=false;const initial=defaultView();initial.quality=view.quality;
   viewer=createModelViewer(THREE,host,model,{initial,onView:updateUI,onFailure:()=>{if(!disposed&&token===generation)close(true);}});
   if(disposed||token!==generation){viewer?.dispose();viewer=null;return;}
   loading=false;open.setAttribute("aria-expanded","true");panel.dataset.m3State="ready";open.hidden=true;open.disabled=false;setStatus("ドラッグ・ピンチ、または下のボタンで操作できます。");
   if(!autoOpen||document.activeElement===open)host.focus({preventScroll:true});
  }catch{if(!disposed&&token===generation)close(true);}
 }
 function click(e){
  const b=e.target.closest("[data-m3-action]");if(!b||!panel.contains(b))return;
  const action=b.dataset.m3Action,v=b.dataset.m3Value;
  if(action==="open"){start();return;}
  if(action==="close"){close();open.focus({preventScroll:true});return;}
  if(!viewer)return;
  if(action==="zoom-in"||action==="zoom-out")viewer.update("zoom",view.zoom+(action==="zoom-in"?.15:-.15));
  else if(action==="select-next"||action==="select-prev"){const n=model.atoms.length,i=view.selected;viewer.update("select",i===null?(action==="select-next"?0:n-1):(i+(action==="select-next"?1:n-1))%n);}
  else viewer.update(action,action==="select"?Number(v):v);
 }
 panel.dataset.m3State="closed";open.setAttribute("aria-expanded","false");panel.addEventListener("click",click);if(autoOpen)start();
 return ()=>{disposed=true;generation++;panel.removeEventListener("click",click);viewer?.dispose();viewer=null;};
}
