// Photo-led exhibitions, not a chemical classification. Reuse accepted photographs only.
import {byZ,searchElements} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
import {formatMetric,propertyReference} from "./compare.js";
import {photoDetectiveEntry} from "./photo-detective.js";
export const specimenRooms=[
 {id:"rare-earths",title:"希土類の金属標本",subtitle:"スカンジウム・ランタノイドの多彩な標本",ids:[21,57,58,59,60,62,63,64,65,66,67,68,69,70,71],cover:21,prompt:"容器や標本の形、光沢を比べよう。元素の名前と利用される化合物や合金の違いを調べよう。",note:"希土類の一部を展示。ランタン・セリウム・ネオジム・ルテチウムは元画像の解像度を明示。展示ラベルの数値は図鑑の標準原子量と区別する。写真だけで純度や酸化状態は判定できない。実物を扱わない。",lab:"lab/crystal",labLabel:"粒子の配列を学ぶ"},
 {id:"technology",title:"電子・光・触媒を支える元素",subtitle:"半導体や機能材料につながる標本",ids:[27,32,39,44,46,49,50,51,52,73,77,78],cover:78,prompt:"金属状の光沢、結晶、凹凸を見つけよう。用途の説明を読み、単体と化合物・合金の違いも考えよう。",note:"写真は撮影時の標本。電子部品には化合物や合金も使われる。色・光沢だけでは組成や純度は判断できない。",lab:"lab/crystal",labLabel:"粒子の配列を学ぶ"},
 {id:"stored-samples",title:"液体・結晶・保管条件",subtitle:"臭素・ストロンチウム・カドミウムなど",ids:[35,37,38,48,53,55,56,80,81],cover:35,prompt:"写真の状態と容器、キャプションを比較しよう。単体の状態は温度や圧力によって変わる。",note:"液体臭素、油中のストロンチウム、容器入りカドミウム、ヨウ素結晶、密閉管中のルビジウムとセシウム、油中のバリウム、密閉容器中の水銀・タリウムの写真。実物の採集・開封・加熱・取り扱いは行わない。",lab:"lab/temperature",labLabel:"温度と状態変化を調べる"},
 {id:"metal-surfaces",title:"金属標本の形と表面",subtitle:"容器・結晶・酸化した表面を観察する",ids:[23,25,40,41,42,72,74,75,82],cover:42,prompt:"金属片、容器入り標本、棒の形や表面を比べよう。",note:"写真の表面には酸化や撮影条件の影響がある。マンガンは元画像が小さめ。レニウムの展示ラベルは図鑑の標準原子量と区別する。写真から純度や硬さを断定しない。鉛などを実際に採集・扱わない。",lab:"lab/density",labLabel:"資料値で重さを比べる"},
 {id:"glow",title:"光る放電管",subtitle:"光の色の違いを見つける",ids:[1,2,7,10,18,36,54],cover:54,prompt:"放電管の写真を見比べよう。光の色や明るい部分にどんな違いが見える？",note:"放電中の光の写真。通常の気体の色や定量的なスペクトルを示すものではない。撮影条件も異なる。",lab:"lab/spectrum",labLabel:"発光スペクトルを調べる"},
 {id:"conditions",title:"特別な条件の標本",subtitle:"温度や容器に注目する",ids:[3,8,9,17],cover:8,prompt:"写真の説明を読んで、どんな条件で観察されているか比べよう。",note:"極低温の液体、アルゴン中の金属、密閉標本を含む。常温の状態と写真の状態は同じとは限らない。実物を扱わない。",lab:"lab/temperature",labLabel:"温度と状態変化を調べる"},
 {id:"materials",title:"くらしを支える金属",subtitle:"色や光沢・形を比べる",ids:[13,22,24,26,28,29,30,47,79],cover:29,prompt:"色・光沢・表面の形を比べよう。写真から分かることと、資料で調べたい性質を分けてみよう。",note:"箔、結晶、天然標本、電解金属など形や撮影条件が異なる。写真だけで密度・硬さ・純度は判断できない。",lab:"lab/density",labLabel:"同体積の質量を比べる"},
 {id:"crystals",title:"金属の姿と表面",subtitle:"結晶・粒・表面の模様を観察する",ids:[4,11,12,19,20,31,83],cover:83,prompt:"表面の形や色が違って見えるのはなぜだろう？ 標本の説明も読もう。",note:"形状は標本ごとに異なる。ビスマスの色には酸化膜の影響がある。写真の形と結晶模型・原子の大きさを区別する。",lab:"lab/crystal",labLabel:"結晶の学習模型を見る"},
 {id:"diversity",title:"金属以外の多彩な標本",subtitle:"炭素・硫黄などの姿を観察する",ids:[5,6,14,15,16,33,34],cover:16,prompt:"金属以外にも光沢のある標本があるかな？ 色や形、同素体という言葉に注目しよう。",note:"非金属・半金属の写真資料。炭素やリンなど、同じ元素でも単体の構造が異なる例がある。掲載写真だけで全ての形を代表しない。ヒ素など有害物質は写真資料でのみ観察する。",lab:"lab/crystal",labLabel:"構造の学習模型を見る"}
];
export const specimenIds=Object.keys(verifiedPhotos).map(Number).sort((a,b)=>a-b);
// Atlas-only filters. A missing approved photo never implies the element does not exist.
export function searchAtlasElements(query="",family="all",state="all",period="all",photo="all"){
 const q=query.normalize("NFKC").trim();
 const number=q.match(/^(?:原子番号\s*[:：]?\s*|no\.?\s*|#\s*)?(\d+)$/i);
 const normalized=number?String(Number(number[1])):q;
 return searchElements(normalized,family,state).filter(e=>
  (period==="all"||String(e.period)===period)&&
  (photo==="all"||(photo==="verified"&&Object.hasOwn(verifiedPhotos,e.z))||(photo==="archive"&&!Object.hasOwn(verifiedPhotos,e.z))));
}
export function gallerySelection(id){
 const room=specimenRooms.find(r=>r.id===id)||null;
 return {room,ids:room?[...room.ids]:[...specimenIds]};
}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function specimenGallery(id,{photo,label=(e)=>esc(e.name)}){
 const {room,ids}=gallerySelection(id);
 const nav=specimenRooms.map(r=>'<a class="gallery-room-link" href="#gallery/'+r.id+'"'+(room===r?' aria-current="page"':'')+'><div class="gallery-room-art">'+photo(r.cover,true)+'</div><div class="gallery-room-copy"><small>'+r.ids.length+' 点の写真</small><strong>'+esc(r.title)+'</strong><span>'+esc(r.subtitle)+'</span></div><span aria-hidden="true">›</span></a>').join("");
 const cards=ids.map(z=>{const e=byZ[z],p=verifiedPhotos[z];return '<a class="gallery-exhibit" href="#element/'+z+'" data-exhibit="'+z+'">'+photo(z,true)+'<div class="gallery-exhibit-copy"><small>'+esc(p.kind)+'</small><div class="gallery-identity"><strong>'+esc(e.symbol)+'</strong><span>'+label(e)+'</span><small>No. '+String(z).padStart(3,"0")+'</small></div><p>'+esc(p.caption)+'</p><span class="gallery-exhibit-more">図鑑・出典を見る ›</span></div></a>'}).join("");
 return '<section class="gallery-museum"><header class="gallery-museum-head"><div class="eyebrow">SPECIMEN MUSEUM / PHOTO ARCHIVE</div><h1>元素の標本ギャラリー</h1><p>写真資料で出会う'+specimenIds.length+'元素。色・形・撮影条件に注目して、気になる展示室をのぞこう。</p><a class="btn back" href="#atlas">全118元素の図鑑へ ›</a></header>'+photoDetectiveEntry(photo)+'<nav aria-label="展示室を選ぶ"><div class="gallery-room-heading"><h2>'+specimenRooms.length+'つの展示室</h2><a class="btn" href="#gallery"'+(!room?' aria-current="page"':'')+'>全'+specimenIds.length+'点を見る</a></div><div class="gallery-room-grid">'+nav+'</div></nav><section class="gallery-display"><div class="gallery-room-heading"><div><div class="eyebrow">EXHIBITION</div><h2>'+esc(room?.title||"すべての写真資料")+'</h2></div><strong>'+ids.length+' / '+specimenIds.length+' 点</strong></div>'+(room?'<aside class="gallery-observe"><h3>観察ミッション</h3><p>'+esc(room.prompt)+'</p><p class="gallery-observe-note">'+esc(room.note)+'</p><a class="btn" href="#'+room.lab+'">'+esc(room.labLabel)+' ›</a></aside>':'<p class="gallery-observe-note">掲載写真の状態や大きさは、通常の単体や同じ倍率を示すものではありません。写真を開くと出典・著作者・ライセンスを確認できます。</p>')+'<div class="gallery-compare-entry"><div class="gallery-compare-entry-art">'+(room?room.ids.slice(0,3):[26,29,79]).map(z=>photo(z,true)).join("")+'</div><div><h3>標本を並べてくらべる</h3><p>2〜3点の写真を並べ、見える特徴と資料値を比べよう。</p><a class="btn primary" href="#gallery/compare/'+(room?room.ids.slice(0,3):[26,29,79]).join("-")+'">比較観察を始める ›</a></div></div><div class="gallery-exhibits">'+cards+'</div><p class="muted">展示室は観察のテーマによる分類で、化学的な元素分類ではありません。実物の採集や実験は行いません。</p></section></section>';
}

export const specimenPresets=[
 {id:"metals",label:"鉄・銅・金",ids:[26,29,79],prompt:"色や光沢はどう違う？ 写真では分からない密度も資料で比べよう。"},
 {id:"glow",label:"放電管の光",ids:[2,10,18],prompt:"発光色の違いを観察しよう。通常の気体の色や定量的なスペクトルとは区別しよう。"},
 {id:"conditions",label:"液体・密閉標本",ids:[8,9,17],prompt:"極低温や密閉など、キャプションにある観察条件に注目しよう。"},
 {id:"diversity",label:"色と表面の違い",ids:[6,16,83],prompt:"色や形を比べ、同素体や酸化膜などの影響について調べよう。"},
 {id:"surface",label:"表面と形の違い",ids:[25,42,74],prompt:"金属片・結晶・棒の形と光沢を比べよう。酸化した表面と金属固有の色は区別する。"},
 {id:"technology",label:"機能材料につながる標本",ids:[32,52,78],prompt:"光沢や結晶の形を観察し、単体と利用される材料の違いを考えよう。"},
 {id:"stored",label:"液体と保管条件",ids:[35,38,53],prompt:"容器・状態・撮影条件を区別しよう。実物を扱わない。"},
 {id:"noble-gases",label:"希ガスの放電光",ids:[18,36,54],prompt:"アルゴン・クリプトン・キセノンの放電光を比べよう。通常の気体の色と区別する。"},
 {id:"rare-earths",label:"希土類の標本",ids:[21,57,60],prompt:"標本の形や容器を比較し、写真から分かることを整理しよう。"}
];
const validPhoto=z=>Number.isInteger(z)&&Object.hasOwn(verifiedPhotos,z);
export const normalizeSpecimenSelection=ids=>[...new Set(Array.isArray(ids)?ids.filter(validPhoto):[])].slice(0,3);
export function parseSpecimenSelection(raw){
 if(raw===undefined||raw==="")return [...specimenPresets[0].ids];
 if(raw==="none")return [];
 if(typeof raw!=="string"||!/^\d{1,3}(?:-\d{1,3}){0,2}$/.test(raw))return [];
 return normalizeSpecimenSelection(raw.split("-").map(Number));
}
export const specimenSelectionKey=ids=>normalizeSpecimenSelection(ids).join("-")||"none";
export function toggleSpecimenSelection(ids,z){
 const a=normalizeSpecimenSelection(ids);
 if(a.includes(z))return a.filter(x=>x!==z);
 return validPhoto(z)&&a.length<3?[...a,z]:a;
}
export function specimenComparePage(raw,{photo,label=(e)=>esc(e.name)}){
 const ids=parseSpecimenSelection(raw);
 const preset=specimenPresets.find(p=>p.ids.length===ids.length&&p.ids.every(z=>ids.includes(z)));
 const selected=ids.map(z=>{
  const e=byZ[z],p=verifiedPhotos[z];
  const row=(k,v)=>'<div><dt>'+esc(k)+'</dt><dd>'+esc(v)+'</dd></div>';
  return '<article class="sc-plate" data-specimen-plate="'+z+'"><figure>'+photo(z,false)+'<figcaption><small>'+esc(p.kind)+'</small><h3><b>'+esc(e.symbol)+'</b> '+label(e)+'</h3><p>'+esc(p.caption)+'</p><a href="#element/'+z+'">図鑑・写真の出典 ›</a></figcaption></figure><dl class="sc-properties">'+row("原子番号",z)+row("標準原子量（単位なし）",formatMetric(z,"mass"))+row("常温付近の単体",e.state)+row("密度の参考値",propertyReference(z,"density").text)+row("融点の参考値",propertyReference(z,"melting").text)+row("沸点の参考値",propertyReference(z,"boiling").text)+'</dl></article>';
 }).join("");
 const picker=specimenRooms.map(room=>'<section class="sc-picker-room"><h3>'+esc(room.title)+'</h3><div class="sc-picker-grid">'+room.ids.map(z=>{const e=byZ[z],on=ids.includes(z);return '<button type="button" class="sc-pick" data-specimen-pick="'+z+'" aria-pressed="'+on+'" '+(!on&&ids.length>=3?'disabled':'')+'><span class="sc-pick-art">'+photo(z,true)+'</span><b>'+esc(e.symbol)+'</b><span>'+label(e)+'</span><span class="sc-pick-status">'+(on?'選択済み ✓':'選ぶ')+'</span></button>'}).join("")+'</div></section>').join("");
 return '<section class="sc-shell"><header class="gallery-museum-head"><div class="eyebrow">OBSERVATION TABLE / COMPARE</div><h1>標本を並べてくらべる</h1><p>2〜3点の写真から、同じところ・違うところを見つけよう。</p><a class="btn back" href="#gallery">標本ギャラリーへ ›</a></header><section class="panel sc-presets"><h2>おすすめの組み合わせ</h2><div class="sc-preset-grid">'+specimenPresets.map(p=>'<a class="sc-preset" href="#gallery/compare/'+specimenSelectionKey(p.ids)+'"'+(preset===p?' aria-current="true"':'')+'><span class="sc-preset-art">'+p.ids.map(z=>photo(z,true)).join("")+'</span><strong>'+esc(p.label)+'</strong><span>'+esc(p.prompt)+'</span></a>').join("")+'</div></section><section class="panel sc-observation"><div class="gallery-room-heading"><h2>比較観察台</h2><span class="sc-count" aria-live="polite">'+ids.length+' / 3 点</span></div><p class="sc-question">'+esc(preset?.prompt||"色・光沢・形の違いを観察しよう。写真の説明も読んで、資料値との違いを考えよう。")+'</p><p class="gallery-observe-note">写真は同じ倍率・照明・温度ではありません。写真の色や大きさから実際の寸法・密度・硬さを断定しません。放電管の色は通常の気体の色ではありません。</p>'+(ids.length?'<div class="sc-plates" style="--plate-count:'+ids.length+'">'+selected+'</div>':'<p class="sc-empty">下の標本から2〜3点を選んでみよう。</p>')+(ids.length===1?'<p class="sc-empty">あと1〜2点選ぶと見比べられます。</p>':'')+'<p class="gallery-observe-note">資料値は既存図鑑と共通。気体・固体の密度は測定条件が異なり、厳密な同条件の比較ではありません。同素体・圧力・温度によって変わります。</p><a class="btn" href="#sources">物性データの出典・注意事項 ›</a></section><section class="panel sc-picker"><div class="gallery-room-heading"><h2>標本を選ぶ（最大3点）</h2><button class="btn" type="button" data-specimen-clear>選択をすべて外す</button></div><p>選択済みの標本を押すと外せます。3点選んだら、1点外して入れ替えよう。</p>'+picker+'</section></section>';
}
