// Presentation of existing accepted sources; no invented photo or inferred numerical data.
import {elements,byZ} from "./elements.js";
import {verifiedPhotos,supplementalPhotos} from "./verified-photos.js";
import {specimenCandidateEntry,specimenCandidateDetail} from "./specimen-candidates.js";
import {archiveEntry,archiveDetailLink,archiveFacts} from "./evidence-archive.js";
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
 return '<section class="panel ae-overview" aria-label="図鑑資料の収録状況"><div class="ae-overview-head"><div><small>ATLAS EVIDENCE</small><h2>写真と科学データの収録状況</h2><p>全118元素の基本資料。収録済み・未収録を区別して学べます。</p></div><a class="btn" href="#gallery/trends">数値を比較する ›</a></div><div class="ae-cover-grid">'+bar("写真資料",c.photos,c.n)+Object.entries(c.metrics).map(([k,v])=>bar(trendMetrics[k].label,v,c.n)).join("")+'</div><p class="ae-note">写真未収録：'+c.noPhotos+'元素。元素記号のデザインで表示し、実物写真の代わりとして扱いません。資料値の収録は科学専門家による監修済みという意味ではありません。</p><a class="btn" href="#gallery">写真資料を観察する ›</a></section>'+evidenceCatalogEntry()+archiveEntry()+specimenCandidateEntry();
}
export function supplementalSpecimenPanel(z){
 const p=Object.hasOwn(supplementalPhotos,z)?supplementalPhotos[z]:null;
 if(!p)return "";
 return '<section class="ae-supplement" data-supplement-z="'+z+'"><div class="eyebrow">ANOTHER SPECIMEN</div><h3>もう一つの標本を観察</h3><p>上の写真と形や表面を見比べてみよう。撮影条件や倍率は異なります。ラベルの数値は図鑑の標準原子量とは区別します。</p><figure><img src="'+esc(p.local)+'" alt="'+esc(p.caption)+'" width="'+p.renderedSize[0]+'" height="'+p.renderedSize[1]+'" loading="lazy" decoding="async"><figcaption><strong>'+esc(p.caption)+'</strong><span>'+esc(p.credit)+(p.attribution?' / '+esc(p.attribution):'')+' ／ <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName)+'</a> ／ <a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">原資料</a></span><small>WebP変換・サイズ調整 '+p.renderedSize.join(" × ")+' px。原画像と同じライセンス。</small></figcaption></figure><p class="ae-note">写真だけで純度、実寸、物性を断定しない。実物の採集や取り扱いは行いません。</p></section>';
}
export function elementEvidencePanel(z){
 const e=atlasEvidence(z);if(!e)return "";
 return '<section class="panel ae-detail" aria-label="写真と科学データの出典"><div class="ae-overview-head"><div><small>ATLAS EVIDENCE</small><h2>研究データと写真資料</h2><p>観察に使える資料を確かめよう。</p></div><a class="btn" href="#gallery/trends/'+z+'">この元素から数値を比較する ›</a><a class="btn" href="#gallery/evidence-index">資料台帳 ›</a></div><div class="ae-photo-status"><strong>写真資料：'+(e.photo?"登録済み":"未収録")+'</strong><p>'+(e.photo?esc(e.photo.kind+" ／ "+e.photo.caption)+'。写真の状態と常温付近の単体の状態は同じとは限りません。':'現在は元素記号で表示しています。架空の標本写真は掲載しません。')+'</p></div>'+supplementalSpecimenPanel(z)+archiveDetailLink(z)+specimenCandidateDetail(z)+'<div class="ae-metrics">'+e.metrics.map(m=>'<article class="ae-metric" data-ae-key="'+m.key+'" data-ae-available="'+m.available+'"><small>'+esc(m.label)+'</small><strong>'+esc(m.text)+'</strong><small class="ae-source-status">'+esc(m.status)+'</small>'+(m.key==="ion"&&ionizationRecord(z)?'<small>NIST原資料：'+esc(ionizationRecord(z).sourceValue)+' eV</small>':"")+'<a href="'+esc(m.url)+'" target="_blank" rel="noopener noreferrer">'+(m.key==="radius"?"Pyykkö・Atsumi 原著":m.key==="en"?"PubChem 尺度資料":"NIST ASD v5.12")+' ›</a></article>').join("")+'</div><p class="ae-note">半径は分子単結合共有結合半径の当てはめ値、電気陰性度はポーリング尺度、第1イオン化エネルギーは孤立中性原子の資料値です。空欄は0ではありません。イオン化エネルギーはNIST ASD v5.12の1〜108番に統一しました。◇は半経験的推定値、△は理論値等。表示は最大小数3桁、原資料の数値と記号も確認できます。<a href="'+nistIonizationSource.help+'" target="_blank" rel="noopener noreferrer">NISTの記号と不確かさの説明</a>。</p></section>';
}

 // A display-size audit, not a judgment of scientific accuracy or photo quality.
export const smallPhotoShortEdge=700;
export function evidenceCatalogRecord(z){
 const e=atlasEvidence(z);if(!e)return null;
 const element=byZ[z],photos=[e.photo,supplementalPhotos[z]].filter(Boolean);
 return {element,photos,primarySmall:!!e.photo&&Math.min(...e.photo.renderedSize)<smallPhotoShortEdge,
  availableMetrics:e.metrics.filter(m=>m.available).length,metrics:e.metrics,archive:!e.photo?archiveFacts[z]??null:null};
}
export const evidenceCatalogScopes=[["all","全元素"],["photos","写真収録"],["archive","写真未収録・研究資料"],["small","主写真の短辺700px未満"],["extra","別標本あり"]];
export function evidenceCatalogSelection(scope){
 const records=elements.map(e=>evidenceCatalogRecord(e.z));
 return records.filter(r=>scope==="photos"?r.photos.length>0:scope==="archive"?r.photos.length===0:scope==="small"?r.primarySmall:scope==="extra"?r.photos.length>1:true);
}
export function evidencePhotoReviewRows(){
 return evidenceCatalogSelection("photos").flatMap(r=>r.photos.map((p,i)=>[r.element.z,r.element.symbol,i===0?"主写真":"別標本",p.kind,p.caption,p.local,p.credit,p.attribution||"",p.licenseName,p.license,p.page,p.renderedSize.join(" × "),p.bytes,p.sha256,Math.min(...p.renderedSize)<smallPhotoShortEdge?"短辺700px未満":"短辺700px以上","科学監修未確認"]));
}
export function evidenceCatalogEntry(){return '<section class="panel ec-entry"><div><small>DOCUMENTATION CATALOG</small><h2>写真・研究資料の台帳</h2><p>118元素の資料の種類、写真の出典、表示画像の寸法を一覧で確認する。</p></div><a class="btn" href="#gallery/evidence-index">資料台帳へ ›</a></section>';}
function catalogPhoto(p,index){
 return '<div class="ec-photo" data-ec-photo="'+esc(index===0?"primary":"extra")+'"><strong>'+esc(index===0?"主写真":"別標本")+' · '+esc(p.kind)+'</strong><p>'+esc(p.caption)+'</p><p class="muted">表示用 WebP：'+p.renderedSize.join(" × ")+' px'+(Math.min(...p.renderedSize)<smallPhotoShortEdge?"（短辺700px未満）":"")+'</p><p class="muted">'+esc(p.credit)+(p.attribution?" ／ "+esc(p.attribution):"")+' ／ <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName)+'</a> ／ <a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">原資料</a></p></div>';
}
export function evidenceCatalogPage(raw){
 const scope=evidenceCatalogScopes.some(([id])=>id===raw)?raw:"all",records=evidenceCatalogSelection(scope);
 const counts=Object.fromEntries(evidenceCatalogScopes.map(([id])=>[id,evidenceCatalogSelection(id).length]));
 const photoCount=evidencePhotoReviewRows().length;
 const nav=evidenceCatalogScopes.map(([id,label])=>'<a class="btn'+(id===scope?' primary':'')+'" href="#gallery/evidence-index/'+id+'"'+(id===scope?' aria-current="page"':'')+'>'+esc(label)+' <span>'+counts[id]+'</span></a>').join("");
 const cards=records.map(r=>{const e=r.element,z=e.z;
  return '<article class="panel ec-card" data-ec-z="'+z+'"><div class="ec-card-top"><span class="ec-symbol"><small>'+z+'</small><b>'+esc(e.symbol)+'</b></span><div><h2>'+esc(e.name)+'</h2><p>'+esc(r.photos.length?"写真 "+r.photos.length+"枚":"実物写真未収録")+'</p></div></div><div class="ec-links"><a class="btn" href="#element/'+z+'">元素図鑑 ›</a>'+(r.photos.length?'':'<a class="btn" href="#gallery/evidence/'+z+'">研究資料 ›</a>')+'</div>'+(r.photos.length?'<details class="ec-details"><summary>写真の出典・寸法を見る</summary>'+r.photos.map(catalogPhoto).join("")+'</details>':'<p class="ec-archive-title">'+esc(r.archive?.title??"個別資料を確認する")+'</p>')+'<details class="ec-details"><summary>研究データの収録 '+r.availableMetrics+' / 3</summary><dl>'+r.metrics.map(m=>'<div><dt>'+esc(m.label)+'</dt><dd>'+esc(m.status)+' ／ '+esc(m.text)+'</dd></div>').join("")+'</dl><a href="#gallery/trends/'+z+'">資料値の比較へ ›</a></details></article>';
 }).join("");
 return '<section class="ec-shell"><header class="gallery-museum-head"><div class="eyebrow">DOCUMENTATION CATALOG</div><h1>写真・研究資料の台帳</h1><p>図鑑の収録状況を確認する資料一覧。写真は'+counts.photos+'元素・'+photoCount+'枚、写真未収録は'+counts.archive+'元素です。</p><div class="actions"><a class="btn" href="#atlas">元素図鑑 ›</a><a class="btn" href="#gallery">標本ギャラリー ›</a></div></header><p class="panel ec-note">短辺700px未満は表示用画像の寸法による確認区分です。科学的な正確さや写真の鮮明さを判定するものではありません。写真のない元素は研究資料で学びます。採用済みと科学専門家による監修済みは別です。外部の原資料はオンラインで閲覧できます。</p><nav class="ec-nav" aria-label="資料の種類">'+nav+'</nav><p class="muted" data-ec-count>'+records.length+' / 118 元素</p><div class="ec-grid">'+cards+'</div></section>';
}
