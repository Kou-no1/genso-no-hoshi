// Presentation of existing accepted sources; no invented photo or inferred numerical data.
import {elements,byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
import {specimenCandidateEntry,specimenCandidateDetail} from "./specimen-candidates.js";
import {trendMetrics,trendSources,trendValue,trendStatus,trendText} from "./periodic-trends.js";
import {ionizationRecord,nistIonizationSource} from "./nist-ionization.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const atlasEvidenceKeys=["radius","en","ion"];
export function atlasEvidence(z){
 if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;
 return {z,photo:verifiedPhotos[z]??null,metrics:atlasEvidenceKeys.map(key=>({key,label:trendMetrics[key].label,text:trendText(z,key),status:trendStatus(z,key),available:trendValue(z,key)!==null,url:trendSources[key]}))};
}
export function atlasEvidenceSummary(){
 const n=elements.length,photos=elements.filter(e=>Object.hasOwn(verifiedPhotos,e.z)).length;
 return {n,photos,noPhotos:n-photos,metrics:Object.fromEntries(Object.keys(trendMetrics).map(k=>[k,elements.filter(e=>trendValue(e.z,k)!==null).length]))};
}
const bar=(label,n,total)=>'<div class="ae-coverage"><div><strong>'+esc(label)+'</strong><span>'+n+' / '+total+'</span></div><div class="ae-track" role="img" aria-label="'+esc(label+" "+n+" / "+total)+'"><i style="width:'+(n/total*100)+'%"></i></div></div>';
export function atlasEvidenceEntry(){
 const c=atlasEvidenceSummary();
 return '<section class="panel ae-overview" aria-label="図鑑資料の収録状況"><div class="ae-overview-head"><div><small>ATLAS EVIDENCE</small><h2>写真と科学データの収録状況</h2><p>全118元素の基本資料。収録済み・未収録を区別して学べます。</p></div><a class="btn" href="#gallery/trends">数値を比較する ›</a></div><div class="ae-cover-grid">'+bar("写真資料",c.photos,c.n)+Object.entries(c.metrics).map(([k,v])=>bar(trendMetrics[k].label,v,c.n)).join("")+'</div><p class="ae-note">写真未収録：'+c.noPhotos+'元素。元素記号のデザインで表示し、実物写真の代わりとして扱いません。資料値の収録は科学専門家による監修済みという意味ではありません。</p><a class="btn" href="#gallery">写真資料を観察する ›</a></section>'+specimenCandidateEntry();
}
export function elementEvidencePanel(z){
 const e=atlasEvidence(z);if(!e)return "";
 return '<section class="panel ae-detail" aria-label="写真と科学データの出典"><div class="ae-overview-head"><div><small>ATLAS EVIDENCE</small><h2>研究データと写真資料</h2><p>観察に使える資料を確かめよう。</p></div><a class="btn" href="#gallery/trends/'+z+'">この元素から数値を比較する ›</a></div><div class="ae-photo-status"><strong>写真資料：'+(e.photo?"登録済み":"未収録")+'</strong><p>'+(e.photo?esc(e.photo.kind+" ／ "+e.photo.caption)+'。写真の状態と常温付近の単体の状態は同じとは限りません。':'現在は元素記号で表示しています。架空の標本写真は掲載しません。')+'</p></div>'+specimenCandidateDetail(z)+'<div class="ae-metrics">'+e.metrics.map(m=>'<article class="ae-metric" data-ae-key="'+m.key+'" data-ae-available="'+m.available+'"><small>'+esc(m.label)+'</small><strong>'+esc(m.text)+'</strong><small class="ae-source-status">'+esc(m.status)+'</small>'+(m.key==="ion"&&ionizationRecord(z)?'<small>NIST原資料：'+esc(ionizationRecord(z).sourceValue)+' eV</small>':"")+'<a href="'+esc(m.url)+'" target="_blank" rel="noopener noreferrer">'+(m.key==="radius"?"Pyykkö・Atsumi 原著":m.key==="en"?"PubChem 尺度資料":"NIST ASD v5.12")+' ›</a></article>').join("")+'</div><p class="ae-note">半径は分子単結合共有結合半径の当てはめ値、電気陰性度はポーリング尺度、第1イオン化エネルギーは孤立中性原子の資料値です。空欄は0ではありません。イオン化エネルギーはNIST ASD v5.12の1〜108番に統一しました。◇は半経験的推定値、△は理論値等。表示は最大小数3桁、原資料の数値と記号も確認できます。<a href="'+nistIonizationSource.help+'" target="_blank" rel="noopener noreferrer">NISTの記号と不確かさの説明</a>。</p></section>';
}
