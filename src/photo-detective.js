// Evidence literacy with locally stored, reviewed photographs. No invented specimens or new numerical measurements.
import {byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
export const photoDetectiveCases=[
 {id:"container",title:"容器と中身",ids:[21],prompt:"写真を見て、直接確かめられることは？",options:["標本の純度は100%","透明な容器の中に粒状のものが見える","容器の中の気体の種類が分かる"],answer:1,explain:"容器と粒状の見た目は観察できる。純度や封入された気体の成分は、写真だけでは確認できない。",source:"標本名は原資料の説明を読んで確認する。"},
 {id:"glow",title:"光の色",ids:[36,54],prompt:"この2枚を比較した説明で適切なのは？",options:["放電中の光の見え方が異なる","通常の気体の色が必ず異なる","写真から発光線の波長を正確に読み取れる"],answer:0,explain:"写真は放電中の光を写したもの。見かけの色は比較できるが、通常の気体の色や波長の精密測定の代わりにはならない。",source:"同じ撮影条件とは限らない。波長はスペクトル資料で調べる。"},
 {id:"surface",title:"表面の模様",ids:[44,74],prompt:"色や模様の違いについて、どう考えればよい？",options:["明るい面ほど必ず硬い","見た目だけで純度が分かる","表面の処理や酸化の説明も読んで考える"],answer:2,explain:"ルテニウムの表面処理、タングステンの酸化は原資料に記載されている。写真の模様だけで元素固有の色・硬さ・純度は決められない。",source:"原資料にある撮影時の状態と、物質の性質を区別する。"},
 {id:"crystal-size",title:"小さな結晶",ids:[46],prompt:"写真の小さな粒について、言えることは？",options:["複数の小さな粒が集まって見える","一つの粒が一つの原子である","倍率がなくても各粒の実寸が求まる"],answer:0,explain:"見える粒は原子の集まりで、原子一個を写したものではない。寸法はスケールや原資料が必要。",source:"原資料の標本説明では結晶とされる。"},
 {id:"label",title:"ラベルを読む",ids:[48],prompt:"容器入りの標本で、写真からは判断できないことは？",options:["透明な容器が写っていること","ラベルが付いていること","標本の正確な化学的純度"],answer:2,explain:"容器やラベルは見える。ラベルの情報は資料として扱うが、写真そのものは純度の測定結果ではない。有害な物質は写真資料だけで学ぶ。",source:"容器の開封や標本の取り扱いは行わない。"},
 {id:"image-size",title:"画像の大きさ",ids:[49],prompt:"画像の寸法が1350×1800pxと分かった。これは何の大きさ？",options:["標本の実際の長さ（mm）","掲載している画像の画素数","インジウム原子の半径"],answer:1,explain:"pxは画像の画素を数える単位。標本の寸法や原子の半径とは異なる。元画像は向きの補正をして掲載している。",source:"原資料と変換後の画像寸法を図鑑の出典欄で確認する。"},
 {id:"appearance",title:"似た見た目",ids:[57,58],prompt:"金属片が似て見えるとき、元素の種類を確認するには？",options:["写真の光沢だけで判断する","写真の表示サイズで決める","原資料の標本説明や元素データを確認する"],answer:2,explain:"外見が似ていることと、同じ元素であることは別。元素の種類を決めるのは原子番号で、写真の色だけでは判定できない。",source:"ランタンとセリウムの原資料・元素図鑑を比較する。"},
 {id:"alloy",title:"標本と製品",ids:[60],prompt:"ネオジムの標本写真から、製品について考えよう。適切なのは？",options:["写真の標本は単体の資料。ネオジム磁石は別の材料として調べる","写真に写る金属片はすべて完成した磁石である","写真だけで磁石の強さが分かる"],answer:0,explain:"ネオジムの単体標本と、ネオジムを含む磁石材料は同一ではない。磁性の強さは外観だけで測れない。",source:"単体・化合物・合金・製品の区別を図鑑で確かめる。"}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const detectiveCase=id=>photoDetectiveCases.find(c=>c.id===id)||photoDetectiveCases[0];
export function photoDetectiveState(id){return {id:detectiveCase(id).id,choice:null,checked:false,solved:{}}}
export function photoDetectiveAct(s,a,v){
 if(a==="case"&&photoDetectiveCases.some(c=>c.id===v))return {...photoDetectiveState(v),solved:s.solved};
 if(a==="choice"&&[0,1,2].includes(v))return {...s,choice:v,checked:false};
 if(a==="check"&&s.choice!==null){const correct=s.choice===detectiveCase(s.id).answer;return {...s,checked:true,solved:correct?{...s.solved,[s.id]:true}:s.solved};}
 if(a==="next"&&s.checked&&s.choice===detectiveCase(s.id).answer){const n=photoDetectiveCases.findIndex(c=>c.id===s.id);if(n>=0&&n+1<photoDetectiveCases.length)return {...photoDetectiveState(photoDetectiveCases[n+1].id),solved:s.solved};}
 if(a==="reset")return photoDetectiveState(s.id);
 return s;
}
export function photoDetectiveEntry(photo){return '<a class="pd-entry" href="#gallery/photo-detective"><div class="pd-entry-art" aria-hidden="true">'+photo(36,true)+photo(54,true)+'</div><div><small>PHOTO DETECTIVE</small><h2>写真から分かることを見つけよう</h2><p>写真を見て、観察と推測を区別する8つのミッション。</p><strong>標本観察探偵へ ›</strong></div></a>'}
function card(z,photo,label){
 const p=verifiedPhotos[z],e=byZ[z];return '<figure class="pd-photo" data-pd-z="'+z+'">'+photo(z,false)+'<figcaption><strong>'+esc(e.symbol)+' '+label(e)+'</strong><span>'+esc(p.caption)+'</span><small>'+esc(p.credit)+' ／ <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName)+'</a> ／ <a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">原資料</a></small><small>WebP変換・サイズ調整 '+p.renderedSize.join(" × ")+' px</small></figcaption></figure>';
}
export function photoDetectivePage(s,{photo,label=e=>esc(e.name)}){
 const c=detectiveCase(s.id),n=photoDetectiveCases.indexOf(c),ok=s.checked&&s.choice===c.answer;
 const controls=photoDetectiveCases.map((q,i)=>'<button type="button" class="pd-tab" data-pd-action="case" data-pd-value="'+q.id+'" aria-pressed="'+(q.id===c.id)+'"><small>MISSION '+(i+1)+'</small><b>'+esc(q.title)+'</b>'+(s.solved[q.id]?'<span>✓ 正解済み</span>':"")+'</button>').join("");
 const options=c.options.map((t,i)=>'<button type="button" class="pd-option" data-pd-action="choice" data-pd-value="'+i+'" aria-pressed="'+(s.choice===i)+'">'+esc(t)+'</button>').join("");
 return '<section class="pd-shell"><header class="gallery-museum-head"><div class="eyebrow">PHOTO DETECTIVE / EVIDENCE</div><h1>標本観察探偵</h1><p>実物の写真資料を見て、見えることと、資料を調べることを区別しよう。</p><a class="btn back" href="#gallery">標本ギャラリーへ ›</a></header><section class="panel pd-work"><div class="pd-status" aria-live="polite">解けたミッション '+Object.keys(s.solved).length+' / '+photoDetectiveCases.length+'</div><div class="pd-tabs">'+controls+'</div><h2>MISSION '+(n+1)+'　'+esc(c.title)+'</h2><div class="pd-photos" style="--pd-count:'+c.ids.length+'">'+c.ids.map(z=>card(z,photo,label)).join("")+'</div><h3>'+esc(c.prompt)+'</h3><div class="pd-options">'+options+'</div><button type="button" class="btn primary" data-pd-action="check" data-pd-value="" '+(s.choice===null?"disabled":"")+'>確かめる</button><div class="pd-feedback" role="status" data-result="'+(s.checked?ok?"correct":"retry":"pending")+'">'+(ok?'<strong>正解！</strong><p>'+esc(c.explain)+'</p><p>'+esc(c.source)+'</p>':s.checked?"もう一度、写真で見えることと資料を読まないと分からないことを考えてみよう。":"写真の説明も読んで考えよう。")+'</div>'+(ok?'<div class="pd-next">'+c.ids.map(z=>'<a class="btn" href="#element/'+z+'">'+esc(byZ[z].symbol)+' の図鑑へ ›</a>').join("")+(n+1<photoDetectiveCases.length?'<button type="button" class="btn primary" data-pd-action="next" data-pd-value="">次のミッション ›</button>':'<a class="btn" href="#gallery">展示室に戻る ›</a>')+'</div>':"")+'<button type="button" class="btn pd-reset" data-pd-action="reset" data-pd-value="">この練習の回答を消す</button></section><p class="pd-note">掲載済み写真を使用。写真の外観から化学組成・純度・硬さ・実寸を断定しない。実物の採集や実験を求めません。この練習は画面内の一時的な記録です。</p></section>';
}
