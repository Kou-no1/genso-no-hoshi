// Photo-led exhibitions, not a chemical classification. Reuse accepted photographs only.
import {byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
export const specimenRooms=[
 {id:"glow",title:"光る放電管",subtitle:"光の色の違いを見つける",ids:[1,2,7,10,18],cover:10,prompt:"放電管の写真を見比べよう。光の色や明るい部分にどんな違いが見える？",note:"放電中の光の写真。通常の気体の色や定量的なスペクトルを示すものではない。撮影条件も異なる。",lab:"lab/spectrum",labLabel:"発光スペクトルを調べる"},
 {id:"conditions",title:"特別な条件の標本",subtitle:"温度や容器に注目する",ids:[3,8,9,17],cover:8,prompt:"写真の説明を読んで、どんな条件で観察されているか比べよう。",note:"極低温の液体、アルゴン中の金属、密閉標本を含む。常温の状態と写真の状態は同じとは限らない。実物を扱わない。",lab:"lab/temperature",labLabel:"温度と状態変化を調べる"},
 {id:"materials",title:"くらしを支える金属",subtitle:"色や光沢・形を比べる",ids:[13,22,24,26,28,29,30,47,79],cover:29,prompt:"色・光沢・表面の形を比べよう。写真から分かることと、資料で調べたい性質を分けてみよう。",note:"箔、結晶、天然標本、電解金属など形や撮影条件が異なる。写真だけで密度・硬さ・純度は判断できない。",lab:"lab/density",labLabel:"同体積の質量を比べる"},
 {id:"crystals",title:"金属の姿と表面",subtitle:"結晶・粒・表面の模様を観察する",ids:[4,11,12,19,20,31,83],cover:83,prompt:"表面の形や色が違って見えるのはなぜだろう？ 標本の説明も読もう。",note:"形状は標本ごとに異なる。ビスマスの色には酸化膜の影響がある。写真の形と結晶模型・原子の大きさを区別する。",lab:"lab/crystal",labLabel:"結晶の学習模型を見る"},
 {id:"diversity",title:"金属以外の多彩な標本",subtitle:"炭素・硫黄などの姿を観察する",ids:[5,6,14,15,16],cover:16,prompt:"金属以外にも光沢のある標本があるかな？ 色や形、同素体という言葉に注目しよう。",note:"非金属・半金属の写真資料。炭素やリンなど、同じ元素でも単体の構造が異なる例がある。掲載写真だけで全ての形を代表しない。",lab:"lab/crystal",labLabel:"構造の学習模型を見る"}
];
export const specimenIds=Object.keys(verifiedPhotos).map(Number).sort((a,b)=>a-b);
export function gallerySelection(id){
 const room=specimenRooms.find(r=>r.id===id)||null;
 return {room,ids:room?[...room.ids]:[...specimenIds]};
}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function specimenGallery(id,{photo,label=(e)=>esc(e.name)}){
 const {room,ids}=gallerySelection(id);
 const nav=specimenRooms.map(r=>'<a class="gallery-room-link" href="#gallery/'+r.id+'"'+(room===r?' aria-current="page"':'')+'><div class="gallery-room-art">'+photo(r.cover,true)+'</div><div class="gallery-room-copy"><small>'+r.ids.length+' 点の写真</small><strong>'+esc(r.title)+'</strong><span>'+esc(r.subtitle)+'</span></div><span aria-hidden="true">›</span></a>').join("");
 const cards=ids.map(z=>{const e=byZ[z],p=verifiedPhotos[z];return '<a class="gallery-exhibit" href="#element/'+z+'" data-exhibit="'+z+'">'+photo(z,true)+'<div class="gallery-exhibit-copy"><small>'+esc(p.kind)+'</small><div class="gallery-identity"><strong>'+esc(e.symbol)+'</strong><span>'+label(e)+'</span><small>No. '+String(z).padStart(3,"0")+'</small></div><p>'+esc(p.caption)+'</p><span class="gallery-exhibit-more">図鑑・出典を見る ›</span></div></a>'}).join("");
 return '<section class="gallery-museum"><header class="gallery-museum-head"><div class="eyebrow">SPECIMEN MUSEUM / PHOTO ARCHIVE</div><h1>元素の標本ギャラリー</h1><p>写真資料で出会う30元素。色・形・撮影条件に注目して、気になる展示室をのぞこう。</p><a class="btn back" href="#atlas">全118元素の図鑑へ ›</a></header><nav aria-label="展示室を選ぶ"><div class="gallery-room-heading"><h2>5つの展示室</h2><a class="btn" href="#gallery"'+(!room?' aria-current="page"':'')+'>全30点を見る</a></div><div class="gallery-room-grid">'+nav+'</div></nav><section class="gallery-display"><div class="gallery-room-heading"><div><div class="eyebrow">EXHIBITION</div><h2>'+esc(room?.title||"すべての写真資料")+'</h2></div><strong>'+ids.length+' / '+specimenIds.length+' 点</strong></div>'+(room?'<aside class="gallery-observe"><h3>観察ミッション</h3><p>'+esc(room.prompt)+'</p><p class="gallery-observe-note">'+esc(room.note)+'</p><a class="btn" href="#'+room.lab+'">'+esc(room.labLabel)+' ›</a></aside>':'<p class="gallery-observe-note">掲載写真の状態や大きさは、通常の単体や同じ倍率を示すものではありません。写真を開くと出典・著作者・ライセンスを確認できます。</p>')+'<div class="gallery-exhibits">'+cards+'</div><p class="muted">展示室は観察のテーマによる分類で、化学的な元素分類ではありません。実物の採集や実験は行いません。</p></section></section>';
}
