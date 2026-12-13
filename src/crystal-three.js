// A display adapter for the canonical crystal model; no independent crystallographic dataset.
import {mountThreePanel} from "./molecule-three.js";
const styles={Fe:{color:0x8197aa,radius:1},Cu:{color:0xc78552,radius:1},C:{color:0x8796a4,radius:1},"Na⁺":{color:0x7f9ae5,radius:.72},"Cl⁻":{color:0x78bf98,radius:1.12}};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const boundaryName=w=>({"0.125":"外側の頂点","0.25":"外側の辺","0.5":"外側の面","1":"表示範囲の内部"}[w]||"有限部分の粒子");
export const weightText=w=>({"0.125":"1/8","0.25":"1/4","0.5":"1/2","1":"1"}[w]||"");
export function crystalScene(model,showEdges=true,frameModel=model){
 if(!model?.sites?.length||model.sites.some(p=>!Object.hasOwn(styles,p.symbol)))return null;
 const sites=model.sites,frame=frameModel.sites,center=["x","y","z"].map(k=>(Math.min(...frame.map(p=>p[k]))+Math.max(...frame.map(p=>p[k])))/2);
 const norm=Math.max(...frame.map(p=>Math.hypot(p.x-center[0],p.y-center[1],p.z-center[2])))||1;
 const scale=1.18/norm,project=p=>({x:(p.x-center[0])*scale,y:(p.y-center[1])*scale,z:(p.z-center[2])*scale});
 const radius=frame.length>80?.075:frame.length>32?.105:frame.length>18?.135:.18;
 return {atoms:sites.map(p=>({...p,...project(p),radius:radius*styles[p.symbol].radius,color:styles[p.symbol].color,label:p.symbol,labelScale:.34})),bonds:model.bonds.map(([i,j])=>[i,j,1]),edges:model.edges.map(([a,b])=>[project(a),project(b)]),instanced:true,labelMode:"selected",showEdges,center,scale};
}
const btn=(a,t,v="",pressed)=>'<button type="button" class="btn" data-m3-action="'+a+'" data-m3-value="'+esc(v)+'"'+(typeof pressed==="boolean"?' aria-pressed="'+pressed+'"':'')+'>'+esc(t)+'</button>';
const coord=p=>[p.x,p.y,p.z].map(x=>Number(x.toFixed(3))).join(", ");
export function crystalSelectionText(model,i){
 if(i===null||!model?.sites?.[i])return "粒子を選ぶと模型上で強調します。番号・位置・境界の重みを確かめよう。";
 const p=model.sites[i],prefix="粒子 "+(i+1)+" / "+model.sites.length+"："+p.symbol+"（模型座標 "+coord(p)+"）";
 return prefix+(Number.isInteger(p.sourceIndex)?"、全体の番号 "+(p.sourceIndex+1):"")+"。"+(p.weight===null?"有限部分の粒子。単位格子の個数として数えません。":boundaryName(p.weight)+"、この表示範囲で数える重み "+weightText(p.weight)+" 個分。");
}
export function crystalThreePanel(c,model,wire=true,frameModel=model,section=false){
 const scene=crystalScene(model,wire,frameModel);if(!scene)return "";
 const list=model.sites.map((p,i)=>btn("select",(i+1)+" "+p.symbol+" · "+coord(p),i,false)).join("");
 return '<section class="m3-panel c3-panel" data-crystal-three aria-label="結晶のインタラクティブ3D"><div class="m3-head"><div><small>INTERACTIVE CRYSTAL LAB</small><h3>'+(section?"選んだ範囲を3Dで観察":"結晶を手で回して確かめる")+'</h3><p>正面・側面・真上から見ると、粒子はどう重なる？ 予想してから観察しよう。</p></div>'+btn("open","3Dで観察する")+'</div><p class="m3-status" role="status" aria-live="polite">'+(section?"層の資料と同じ粒子配置です。全体と層で模型の縮尺を保ちます。":"上の2D模型と同じ粒子配置・学習問題です。")+'ボタンを押したときに3Dを読み込みます。</p><div class="m3-work" hidden><div class="m3-stage c3-stage" tabindex="0" role="region" aria-label="結晶3D操作。矢印キーで回転、プラス・マイナスで拡大、Homeでリセット"></div><div class="m3-controls" role="group" aria-label="視点操作">'+btn("yaw","← 左",-15)+btn("yaw","右 →",15)+btn("pitch","↑ 上",15)+btn("pitch","↓ 下",-15)+btn("front","正面")+btn("side","側面")+btn("top","真上")+btn("zoom-out","縮小 −")+btn("zoom-in","拡大 ＋")+btn("reset","視点リセット")+btn("quality","低負荷","low")+btn("quality","標準","normal")+(c.cubic?btn("wire","格子の枠","",wire):"")+'</div><h4>粒子を選んで確かめる</h4><div class="c3-select-nav">'+btn("select-prev","← 前の粒子")+btn("select-next","次の粒子 →")+'</div><p class="m3-selection" aria-live="polite">'+esc(crystalSelectionText(model,null))+'</p><details class="c3-site-list"><summary>粒子一覧から選ぶ（'+model.sites.length+'個）</summary><div class="m3-atoms" role="group" aria-label="粒子番号と模型座標">'+list+'</div></details>'+btn("close","3Dを閉じる・2Dで学ぶ")+'</div><p class="muted">粒子の直径・色は説明用。Na⁺とCl⁻は大きさも変えて識別し、選んだ粒子の記号を表示します。格子の枠は化学結合ではありません。座標は模型内の相対値で実寸ではありません。'+(section?"層では選んだ平面上に中心がある粒子を表示します。球そのものを切断した3D図ではありません。2Dの層図でも学べます。":"3D非対応時は既存の2D模型と同じ問題で学べます。")+'</p></section>';
}
export function mountCrystalThree(root,model,wire=true,autoOpen=false,frameModel=model){
 return mountThreePanel(root.querySelector("[data-crystal-three]"),crystalScene(model,wire,frameModel),{describe:i=>crystalSelectionText(model,i),autoOpen});
}
