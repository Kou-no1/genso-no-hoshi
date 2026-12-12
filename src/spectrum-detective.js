// Educational matching exercise. All lines are reused from the existing NIST-based reference dataset.
// Unknowns are exact copies of representative neutral-atom emission lines, not real measured spectra.
import {byZ} from "./elements.js";
import {labSpectra,labWavelengthColor} from "./lab-engine.js";
const referenceByZ=new Map(labSpectra.map(s=>[s.z,s]));
export const spectrumCases=[
 {id:"light-01",title:"太陽の光にヒント",z:2},
 {id:"light-02",title:"赤い線の手がかり",z:1},
 {id:"light-03",title:"たくさんの発光線",z:10},
 {id:"light-04",title:"近い2本の線",z:11},
 {id:"light-05",title:"青・緑の線を照合",z:80}
];
export const spectrumCandidates=labSpectra.map(s=>s.z);
export const spectrumCasesCount=spectrumCases.length;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const spectrumCase=id=>spectrumCases.find(c=>c.id===id)||spectrumCases[0];
export const spectrumPosition=nm=>(nm-380)/400*100;
export function spectrumState(id){return {caseId:spectrumCase(id).id,reference:null,checked:false}}
export function spectrumAct(state,action,z){
 if(action==="reference"&&spectrumCandidates.includes(z))return {...state,reference:z,checked:false};
 if(action==="check"&&spectrumCandidates.includes(state.reference))return {...state,checked:true};
 if(action==="reset")return spectrumState(state.caseId);
 return state;
}
export function spectrumMatch(caseId,z){
 const c=spectrumCases.find(c=>c.id===caseId),ref=referenceByZ.get(z);
 if(!c||!ref)return null;
 const lines=referenceByZ.get(c.z).lines;
 // Exact equality is intentionally restricted to the idealized model, not a real spectrometer.
 const common=lines.filter(n=>ref.lines.includes(n)).length;
 return {correct:lines.length===ref.lines.length&&common===lines.length,common,unknownCount:lines.length,referenceCount:ref.lines.length};
}
function spectrumPlot(lines,name){
 return '<figure class="sd-plot"><figcaption>'+esc(name)+'</figcaption><div class="sd-track" role="img" aria-label="'+esc(name)+'：'+lines.join("、")+' nm">'+lines.map(n=>'<i class="sd-line" data-wavelength="'+n+'" style="--position:'+spectrumPosition(n)+'%;--wave:'+labWavelengthColor(n)+'"></i>').join("")+'</div><div class="sd-axis" aria-hidden="true"><span>380</span><span>480</span><span>580</span><span>680</span><span>780 nm</span></div><details class="sd-values"><summary>波長の数値を確認する</summary><div>'+lines.map(n=>'<span>'+n.toFixed(3).replace(/0+$/,"").replace(/\.$/,"")+' nm</span>').join("")+'</div></details></figure>';
}
export function spectrumEntry(){return '<a class="sd-entry" href="#gallery/spectra"><div class="sd-entry-art" aria-hidden="true"><i style="--pos:14%"></i><i style="--pos:32%"></i><i style="--pos:71%"></i><i style="--pos:88%"></i></div><div><small>SPECTRUM DETECTIVE</small><h2>光の証拠から元素を見つける</h2><p>未知の発光線と5元素の資料を照合する研究ミッション。</p><strong>分光探偵ラボへ ›</strong></div></a>'}
export function spectrumPage(state,{label=e=>esc(e.name)}={}){
 const c=spectrumCase(state.caseId),unknown=referenceByZ.get(c.z),ref=referenceByZ.get(state.reference),result=state.checked&&ref?spectrumMatch(c.id,ref.z):null;
 const current=spectrumCases.indexOf(c);
 const caseNav=spectrumCases.map((m,i)=>'<a class="sd-case" href="#gallery/spectra/'+m.id+'"'+(m===c?' aria-current="page"':'')+'><small>FILE '+(i+1)+'</small><strong>'+esc(m.title)+'</strong></a>').join("");
 const picks=spectrumCandidates.map(z=>'<button type="button" class="sd-reference" data-spectrum-reference="'+z+'" aria-pressed="'+(state.reference===z)+'"><b>'+esc(byZ[z].symbol)+'</b><span>'+label(byZ[z])+'</span></button>').join("");
 const feedback=result?result.correct?'<strong>照合成功！ '+esc(byZ[c.z].name)+'</strong><p>この学習モデルでは'+result.common+'本の波長が一致しました。線の位置と本数が同じ資料を選べたね。</p><a class="btn" href="#element/'+c.z+'">元素図鑑で調べる ›</a>'+(current<spectrumCases.length-1?'<a class="btn primary" href="#gallery/spectra/'+spectrumCases[current+1].id+'">次の未知試料へ ›</a>':'<a class="btn" href="#gallery/history/chemistry">発見の歴史に戻る ›</a>'):'<strong>まだ一致していません。</strong><p>線の位置と本数をもう一度比べよう。必要なら波長の数値を開いて確認してね。</p>':'<p>資料を選んで、同じ位置に線があるか確認しよう。</p>';
 return '<section class="sd-shell"><header class="gallery-museum-head"><div class="eyebrow">SPECTRUM DETECTIVE / LIGHT EVIDENCE</div><h1>分光探偵ラボ</h1><p>光に隠れた元素の手がかりを読み取ろう。5つの未知試料を調べられます。</p><a class="btn back" href="#gallery/history">発見の歴史へ ›</a> <a class="btn back" href="#lab/spectrum">自由比較の研究所へ ›</a></header><nav class="sd-cases" aria-label="未知試料を選ぶ">'+caseNav+'</nav><section class="panel sd-work"><h2>FILE '+(current+1)+'：'+esc(c.title)+'</h2><p class="sd-note">この試料はNISTの代表的な発光線を使った学習モデルです。実測データ・太陽の観測記録ではありません。</p>'+spectrumPlot(unknown.lines,"未知試料")+'<h3>比較する元素を選ぶ</h3><div class="sd-reference-grid">'+picks+'</div>'+(ref?spectrumPlot(ref.lines,"参照資料："+byZ[ref.z].name):'<div class="sd-placeholder">元素のボタンを押すと比較用の発光線が表示されます。</div>')+'<div class="sd-actions"><button type="button" class="btn primary" data-spectrum-check '+(!ref?"disabled":"")+'>波長を照合する</button><button type="button" class="btn" data-spectrum-reset>やり直す</button></div><div class="sd-feedback" role="status" aria-live="polite" data-result="'+(result?result.correct?"correct":"retry":"pending")+'">'+feedback+'</div></section><section class="panel sd-limit"><h2>研究で大切なこと</h2><p>実際の分光では観測条件・測定誤差・線の強度・他の元素との混合などを考慮します。このラボでは代表線の位置が完全一致する簡略モデルを使い、実際の試料を同定できることは保証しません。線の色や太さは説明用で、線の強度や正確な見え方を表しません。色だけでなく位置・数値でも比較できます。</p><p>出典：<a href="https://physics.nist.gov/PhysRefData/Handbook/" target="_blank" rel="noopener noreferrer">NIST Atomic Spectra Database 関連ハンドブック</a>（既存研究所と同じ資料）</p></section></section>';
}
