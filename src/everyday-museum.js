// Representative material examples, not a complete bill of materials or a disassembly guide.
import {byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
import {everydayDiagram} from "./everyday-diagrams.js";
import {everydayArtFigure} from "./everyday-art.js";
import {sceneArtSource} from "./field-art.js";
export const everydaySources={
 mobile:{label:"USGS · Minerals in Mobile Devices",url:"https://www.usgs.gov/media/images/minerals-mobile-devices-infographic"},
 battery:{label:"Argonne National Laboratory · Science 101: Batteries",url:"https://www.anl.gov/science-101/batteries"},
 batteryDOE:{label:"U.S. Department of Energy · Batteries",url:"https://www.energy.gov/science/doe-explainsbatteries"},
 iron:{label:"NIH · Iron",url:"https://ods.od.nih.gov/factsheets/iron-consumer/"},
 calcium:{label:"NIH NIAMS · Calcium and Vitamin D",url:"https://www.niams.nih.gov/health-topics/calcium-and-vitamin-d-important-bone-health"},
 water:{label:"USGS · Water and the Human Body",url:"https://www.usgs.gov/water-science-school/science/water-you-water-and-human-body"},
 h2o:{label:"USGS · Dissolved Oxygen and Water",url:"https://www.usgs.gov/water-science-school/science/dissolved-oxygen-and-water"},
 steel:{label:"Royal Society of Chemistry · Iron",url:"https://periodic-table.rsc.org/element/26/iron"},
 transport:{label:"British Geological Survey · Critical minerals in infrastructure",url:"https://www.bgs.ac.uk/discovering-geology/maps-and-resources/critical-raw-materials-resources/modern-life-doesnt-grow-on-trees/critical-minerals-in-infrastructure/"},
 aluminum:{label:"Geoscience Australia · Aluminium",url:"https://www.ga.gov.au/education/minerals-energy/australian-mineral-facts/aluminium"},
 catalyst:{label:"USGS · Platinum-Group Metals",url:"https://www.usgs.gov/centers/national-minerals-information-center/platinum-group-metals-statistics-and-information"},
 cement:{label:"American Cement Association · How Cement Is Made",url:"https://www.cement.org/cement-concrete/how-cement-is-made/"},
 glass:{label:"USGS · Minerals and Uses Activity",url:"https://www.usgs.gov/programs/mineral-resources-program/minerals-and-uses-activity"}
};
export const everydayRooms=[
 {id:"phone",title:"スマートフォン",subtitle:"画面・半導体・配線",cover:[14,29,3],question:"同じケイ素でも、ガラスと半導体では存在する形が違うのはなぜ？",answer:"ガラスでは酸化物などの化合物、半導体では高純度のケイ素を材料とする例がある。元素名が同じでも、物質の組成や構造が違えば性質が変わる。",lab:"lab/atom",labLabel:"原子のつくりを調べる",parts:[
 {id:"display",title:"画面のガラス",hint:"透明な画面を支える材料は？",zs:[14,8],form:"酸化物・ガラス",role:"ケイ素と酸素を含むシリカ系のガラスは、画面の材料の一例。",source:["mobile"]},
 {id:"chip",title:"半導体チップ",hint:"小さな回路の土台となる元素は？",zs:[14],form:"高純度の単体を材料にする例",role:"ケイ素は集積回路の基板に広く使われる。",source:["mobile"]},
 {id:"wiring",title:"電子回路の配線",hint:"電気をよく通す金属は？",zs:[29],form:"金属",role:"銅は電気を通す配線などに利用される。",source:["mobile"]}]},
 {id:"battery",title:"充電池",subtitle:"イオンと電極材料",cover:[3,6,28],question:"リチウムイオン電池の中には、いつも金属リチウムの塊が入っているの？",answer:"一般的なリチウムイオン電池では、リチウムがイオンとして移動し、電極材料に蓄えられる。金属リチウムの標本写真は電池内部の実物写真ではない。",lab:"electro",labLabel:"電気化学の学習室へ",parts:[
 {id:"ions",title:"電解質とイオン",hint:"電池の中を移動する粒子は？",zs:[3],form:"リチウムイオン",role:"充放電ではリチウムイオンが電極間を移動する。",source:["battery","batteryDOE"]},
 {id:"negative",title:"負極の材料",hint:"鉛筆の黒い芯にも関係する元素は？",zs:[6],form:"黒鉛（グラファイト）の例",role:"一般的な負極材料の一つは黒鉛。炭素の構造の違いに注目しよう。",source:["battery"]},
 {id:"positive",title:"正極の材料",hint:"正極に用いられる金属元素の例は？",zs:[28,25,27],form:"金属酸化物などの化合物",role:"ニッケル・マンガン・コバルトを含む正極の例がある。電池の種類によって材料は異なる。",source:["battery"]}]},
 {id:"body",title:"人のからだ",subtitle:"骨・血液・水",cover:[20,26,8],question:"骨にカルシウムがあるということは、金属カルシウムが入っているということ？",answer:"いいえ。骨のカルシウムは主に無機質の化合物に含まれる。元素の種類と、実際に存在する物質の形を区別しよう。",lab:"lab/molecule",labLabel:"分子の組成を調べる",parts:[
 {id:"bone",title:"骨と歯",hint:"硬い組織に関わる元素は？",zs:[20],form:"カルシウムを含む化合物",role:"骨や歯の無機質にはカルシウムが含まれ、構造を支える。",source:["calcium"]},
 {id:"blood",title:"赤血球",hint:"酸素を運ぶたんぱく質に関わる元素は？",zs:[26],form:"ヘモグロビン中の鉄",role:"ヘモグロビンに含まれる鉄は、酸素を運ぶ働きに関係する。金属の鉄の塊ではない。",source:["iron"]},
 {id:"water",title:"体内の水",hint:"水分子をつくる二つの元素は？",zs:[1,8],form:"水分子 H₂O",role:"水は水素と酸素からなる化合物で、体内で物質を運ぶなどの働きを担う。",source:["water","h2o"]}]},
 {id:"car",title:"自動車",subtitle:"車体・軽量材料・排気浄化",cover:[26,13,29],question:"鉄だけでなくアルミニウム合金なども使うのはなぜ？",answer:"強度、重さ、加工しやすさなど、部品の働きに合う材料を選ぶため。車種や部品で使う材料は異なる。",lab:"lab/density",labLabel:"同じ体積の質量を比べる",parts:[
 {id:"frame",title:"車体の骨組み",hint:"鋼の主な元素は？",zs:[26,6],form:"鋼（合金）",role:"鉄を主成分に炭素などを含む鋼は、車体などに使われる。",source:["steel","transport"]},
 {id:"light",title:"軽量化する部品",hint:"密度が小さい金属の例は？",zs:[13],form:"アルミニウム合金など",role:"アルミニウム合金は軽さを活かし、車の部品に用いられることがある。",source:["aluminum"]},
 {id:"exhaust",title:"排気ガスの浄化装置",hint:"内燃機関の排気を浄化する触媒に使う元素の例は？",zs:[78,46,45],form:"白金族金属を含む触媒",role:"白金・パラジウム・ロジウムなどは排気浄化用触媒の例。電気自動車には内燃機関の排気装置はない。",source:["catalyst"]}]},
 {id:"building",title:"建物",subtitle:"鉄筋・コンクリート・窓",cover:[26,20,14],question:"コンクリートと鉄筋はどうして組み合わせることがあるの？",answer:"コンクリートは圧縮に強く、鋼の鉄筋は引張力を負担できる。異なる材料の性質を活かした構造の例。",lab:"lab/crystal",labLabel:"物質の構造を調べる",parts:[
 {id:"steel",title:"鉄筋",hint:"鉄筋コンクリートの鉄筋はどの元素が主成分？",zs:[26,6],form:"鋼（合金）",role:"鉄を主成分とする鋼が鉄筋に使われる。",source:["steel"]},
 {id:"concrete",title:"コンクリートの結合材",hint:"セメントの主要成分にはどの元素がある？",zs:[20,14,8],form:"カルシウム・ケイ素などを含む化合物",role:"セメントの主な原料は石灰石など。カルシウムやケイ素の化合物を含み、水と反応して固まる結合材になる。",source:["cement"]},
 {id:"window",title:"窓ガラス",hint:"ガラスの主成分に関係する元素は？",zs:[14,8],form:"シリカを含むガラス",role:"一般的な窓ガラスはシリカを主体とするガラスの一例。",source:["glass"]}]}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function sourceLinks(keys){return keys.map(key=>{const s=everydaySources[key];return '<a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.label)+'</a>'}).join(" ／ ")}
const tile=(z,photo,label)=>{const e=byZ[z];return '<a class="em-element" href="#element/'+z+'">'+(Object.hasOwn(verifiedPhotos,z)?photo(z,true):'<div class="em-no-photo"><b>'+esc(e.symbol)+'</b><small>記号表示</small></div>')+'<strong>'+esc(e.symbol)+' '+label(e)+'</strong><small>元素図鑑へ ›</small></a>'};
const cover=(zs,photo)=>'<div class="em-cover" aria-hidden="true">'+zs.map(z=>photo(z,true)).join("")+'</div>';
export function everydayEntry(photo){return '<a class="em-entry" href="#gallery/everyday">'+cover([14,26,20],photo)+'<div><small>EVERYDAY SCIENCE</small><h2>身の回りの元素を探す</h2><p>スマートフォン・充電池・人体・自動車・建物。部位から元素の働きを調べよう。</p><strong>5つのテーマへ ›</strong></div></a>'}
// Derive the reverse index from the existing sourced parts; never maintain a second chemistry dataset.
export const everydayElementIds=Object.freeze([...new Set(everydayRooms.flatMap(room=>room.parts.flatMap(p=>p.zs)))].sort((a,b)=>a-b));
export function everydayUses(z){
 if(!Number.isInteger(z)||!everydayElementIds.includes(z))return [];
 return everydayRooms.flatMap(room=>room.parts.filter(p=>p.zs.includes(z)).map(part=>({room,part})));
}
export function everydayUseEntry(z){
 const uses=everydayUses(z);if(!uses.length)return "";
 return '<a class="em-use-entry" href="#gallery/everyday/element-'+z+'"><strong>身の回りでどんな働きをする？</strong><span>'+uses.length+'つの部位・材料の例を見つける ›</span></a>';
}
export function everydayReversePage(z,{photo,label=e=>esc(e.name)}={}){
 const selected=everydayElementIds.includes(z)?z:null,uses=everydayUses(selected);
 const cards=everydayElementIds.map(id=>{
  const e=byZ[id],count=everydayUses(id).length;
  return '<a class="em-reverse-card" data-everyday-element="'+id+'" href="#gallery/everyday/element-'+id+'"'+(selected===id?' aria-current="page"':'')+'>'+ (Object.hasOwn(verifiedPhotos,id)?photo(id,true):'<div class="em-no-photo"><b>'+esc(e.symbol)+'</b><small>記号表示</small></div>')+'<strong>'+esc(e.symbol)+'</strong><span>'+label(e)+'</span><small>'+count+'つの例</small></a>';
 }).join("");
 const results=selected?'<section class="panel em-use-results"><h2>'+esc(byZ[selected].symbol)+' '+label(byZ[selected])+'が関わる場所</h2><div class="em-use-grid">'+uses.map(({room,part})=>'<a class="em-use-card" data-use-room="'+room.id+'" data-use-part="'+part.id+'" href="#gallery/everyday/'+room.id+'/'+part.id+'"><small>'+esc(room.title)+'</small><strong>'+esc(part.title)+'</strong><span>'+esc(part.form)+'</span><b>部位を調べる ›</b></a>').join("")+'</div><a class="btn" href="#element/'+selected+'">元素図鑑へ ›</a></section>':'';
 return '<section class="em-shell"><header class="gallery-museum-head"><div class="eyebrow">ELEMENT TO EVERYDAY LIFE</div><h1>元素から身の回りを探す</h1><p>元素を選ぶと、関わりのある部位・材料の例が見つかるよ。</p><a class="btn back" href="#gallery/everyday">テーマから探す ›</a></header><a class="em-mission-entry" href="#gallery/everyday/mission"><strong>発見ミッションに挑戦</strong><span>元素15問・存在する形15問 ›</span></a>'+results+'<h2>元素を選ぶ（'+everydayElementIds.length+'元素）</h2><div class="em-reverse-grid">'+cards+'</div><p class="gallery-observe-note">写真は元素の参照標本。製品や体内では化合物・合金・イオンなどの形でも存在します。この図鑑に収録した代表例で、用途の全リストではありません。実物の分解・採集・実験は行いません。</p></section>';
}
export function everydayPage(id,{photo,label=e=>esc(e.name),artRegistry,partId}={}){
 if(id==="elements")return everydayReversePage(null,{photo,label});
 if(typeof id==="string"&&/^element-[1-9][0-9]{0,2}$/.test(id))return everydayReversePage(Number(id.slice(8)),{photo,label});
 const room=everydayRooms.find(r=>r.id===id);
 const activePart=room?.parts.some(p=>p.id===partId)?partId:null;
 const nav='<nav class="em-nav" aria-label="身の回りの元素のテーマ">'+everydayRooms.map(r=>'<a class="em-room" href="#gallery/everyday/'+r.id+'"'+(room===r?' aria-current="page"':'')+'>'+cover(r.cover,photo)+'<strong>'+esc(r.title)+'</strong><span>'+esc(r.subtitle)+'</span></a>').join("")+'</nav>';
 const parts=room?'<section class="panel em-parts"><h2>'+esc(room.title)+'の部位を調べよう</h2><p>手がかりから予想し、開いて確かめよう。写真は元素の参照標本であり、製品の部品や体内の実物写真ではありません。</p>'+everydayArtFigure(room.id,artRegistry) +everydayDiagram(room,activePart)+room.parts.map((p,i)=>'<details class="em-part" id="em-part-'+p.id+'" data-everyday-part="'+p.id+'"'+(activePart===p.id?' open':'')+'><summary><span class="em-number">'+(i+1)+'</span><span><strong>'+esc(p.title)+'</strong><small>'+esc(p.hint)+'</small></span><span aria-hidden="true" class="em-expand">＋</span></summary><div class="em-part-body"><div class="em-role"><h3>存在する形：'+esc(p.form)+'</h3><p>'+esc(p.role)+'</p></div><p class="em-photo-label">関連元素・参照標本（同じ物質とは限らない）</p><div class="em-elements">'+p.zs.map(z=>tile(z,photo,label)).join("")+'</div><p class="em-source">参考資料：'+sourceLinks(p.source)+'</p><button type="button" class="btn em-return" data-everyday-return="'+p.id+'">模式図の番号へ戻る ↑</button></div></details>').join("")+'<details class="em-reflect"><summary>考えてみよう：'+esc(room.question)+'</summary><p>'+esc(room.answer)+'</p></details><a class="btn primary" href="#'+room.lab+'">'+esc(room.labLabel)+' ›</a></section>':'<section class="panel em-intro"><figure class="em-museum-scene"><img src="'+sceneArtSource("museum")+'" alt="架空の科学博物館の概念イラスト" width="835" height="470" decoding="async"><figcaption>GPT Imagesによる科学博物館の概念画（実在の施設写真ではありません）</figcaption></figure><h2>元素はどこに、どんな形である？</h2><p>上のテーマを選ぶと部位ごとの手がかりを調べられます。元素は原子の種類。身の回りでは単体だけでなく、化合物・イオン・合金などの形でも存在します。</p></section>';
 return '<section class="em-shell"><header class="gallery-museum-head"><div class="eyebrow">EVERYDAY ELEMENT MUSEUM</div><h1>身の回りの元素ミュージアム</h1><p>5つのテーマ・15の部位から、元素の存在する形と役割を見つけよう。</p><a class="btn back" href="#gallery">標本ギャラリーへ ›</a></header><h2>テーマを選ぶ</h2><a class="em-mission-entry" href="#gallery/everyday/mission"><strong>身近な元素 発見ミッション</strong><span>元素と物質の形を考える30問に挑戦 ›</span></a><a class="em-use-entry" href="#gallery/everyday/elements"><strong>元素から探す</strong><span>写真・記号を選んで用途を逆引き ›</span></a>'+nav+parts+'<p class="gallery-observe-note">代表例を選んだ学習資料です。製品・部品の全成分や実際の含有量を示しません。製品の分解、電池の開封、標本の採集や実験は行いません。</p></section>';
}
