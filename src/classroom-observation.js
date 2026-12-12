// Reuse accepted specimen photographs. Observation prompts are not definitive visual diagnoses.
import {byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const observationWorksheetId="genso-classroom-specimen-comparison-v1";
export const observationPairs=[
 {id:"iron-copper",ids:[26,29],title:"鉄と銅",focus:"表面の形・光沢",guide:"電解鉄と自然銅の標本。写真に見える面、凹凸、光の反射を言葉にしよう。撮影条件と標本の形が異なるため、写真だけで金属固有の色や密度を断定しない。"},
 {id:"aluminium-gold",ids:[13,79],title:"アルミニウムと金",focus:"箔の形・光の反射",guide:"どちらも箔の標本写真。薄いシート状の形やしわ、光の反射を観察する。写真から厚さ、質量、強度、純度を比較しない。白黒印刷では色の違いはデジタル写真で確かめる。"},
 {id:"carbon-bismuth",ids:[6,83],title:"炭素とビスマス",focus:"標本の形・表面",guide:"炭素には同素体があり、この標本だけが全ての形ではない。ビスマス結晶の色には酸化膜の影響がある。写真の色を元素固有の色と断定しない。"},
 {id:"silicon-silver",ids:[14,47],title:"ケイ素と銀",focus:"光沢・凹凸",guide:"高純度のケイ素と天然の銀の塊の写真。光沢や表面を観察する。見た目だけでは金属・半金属の分類や導電性を判定できない。図鑑の情報と区別して記録する。"}
];
export function observationPair(id){return observationPairs.find(p=>p.id===id)||observationPairs[0];}
export function observationReviewRows(){return observationPairs.map(p=>[observationWorksheetId,p.id,p.title,p.ids.join(" / "),p.focus,p.guide,"gallery/compare/"+p.ids.join("-"),p.ids.map(z=>verifiedPhotos[z].page).join(" / "),p.ids.map(z=>verifiedPhotos[z].licenseName).join(" / "),"未レビュー"]);}
function photo(z,letter){
 const e=byZ[z],p=verifiedPhotos[z],file=decodeURIComponent(p.page.split("/").pop().replace(/^File:/,""));
 return '<figure class="co-photo" data-observation-z="'+z+'"><h3>'+letter+'　'+esc(e.name)+'（'+esc(e.symbol)+'）</h3><img src="'+esc(p.local)+'" alt="'+esc(p.caption)+'" width="'+p.renderedSize[0]+'" height="'+p.renderedSize[1]+'" loading="eager" decoding="async"><figcaption><strong>'+esc(p.caption)+'</strong><small>'+esc(p.credit)+(p.attribution?" ／ "+esc(p.attribution):"")+' ／ <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName)+'</a><br><a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">Commons: '+esc(file)+'</a>（WebP変換・表示サイズ調整）</small></figcaption></figure>';
}
const photos=p=>'<div class="co-photos">'+p.ids.map((z,i)=>photo(z,i===0?"A":"B")).join("")+'</div>';
const caution="写真は同じ倍率・照明・撮影条件ではありません。写真の大きさは実寸ではなく、純度・密度・硬さは写真だけでは判断できません。実物の採集や実験は行いません。";
const lines=n=>'<div class="co-lines" aria-label="記入欄">'+Array.from({length:n},()=>'<div></div>').join("")+'</div>';
export function observationSheetBody(id,ink="mono",answer=false){
 const p=observationPair(id);
 const prompts=answer?'<section class="co-guidance"><h3>観察と考察の指導例（正答を一つに限定しない）</h3><p>'+esc(p.guide)+'</p><h3>見えた事実と、別の資料で確認する性質</h3><p>標本写真から説明できる特徴を根拠にする。密度や硬さなど、画像だけで分からないことは資料で確認する。白黒印刷では色の観察を無理に求めない。</p><h3>授業での確認</h3><p>図鑑で原子番号・仲間・用途を調べ、観察した標本と元素全体の性質を区別して説明する。</p><p>デジタル比較：<a href="#gallery/compare/'+p.ids.join("-")+'">標本比較観察へ</a></p></section>':'<section class="co-fields"><div><h3>① それぞれの写真から見える特徴</h3><p>Aの形・表面・光沢</p>'+lines(2)+'<p>Bの形・表面・光沢</p>'+lines(2)+'</div><div><h3>② 同じところ・違うところ</h3>'+lines(3)+'</div><div><h3>③ 写真だけでは分からないこと</h3>'+lines(2)+'</div><div><h3>④ 資料で確かめたこと・次の問い</h3>'+lines(2)+'</div></section>';
 return '<div class="co-sheet '+(ink==="color"?"co-color":"co-mono")+'" data-observation-pair="'+p.id+'" data-observation-part="'+(answer?"answers":"questions")+'" data-worksheet-id="'+observationWorksheetId+'"><p class="co-focus">観察テーマ：'+esc(p.focus)+'。白黒印刷では色は画面で確かめよう。</p>'+photos(p)+'<p class="co-caution">'+caution+'</p>'+prompts+'</div>';
}
export function observationProjection(id,reveal=false){
 const p=observationPair(id);
 return '<section class="co-projection" data-observation-pair="'+p.id+'"><h2>'+esc(p.title)+'の標本をくらべよう</h2><p class="co-focus">'+esc(p.focus)+'に注目して、同じところ・違うところを説明しよう。</p>'+photos(p)+'<p class="co-caution">'+caution+'</p>'+(reveal?'<section class="co-projection-guide" role="status"><h3>観察のポイント・考察例</h3><p>'+esc(p.guide)+'</p><p>写真だけでは分からない性質は図鑑や資料値で確かめよう。</p><a class="btn" href="#gallery/compare/'+p.ids.join("-")+'">デジタル標本比較へ ›</a></section>':'<p class="co-before-guide">観察してから、先生がポイントを表示できます。</p>')+'</section>';
}
