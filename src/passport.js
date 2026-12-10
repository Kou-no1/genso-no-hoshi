import {byZ} from "./elements.js";
import {classBasic} from "./classroom-engine.js";

// These are observation prompts, not claims that a particular object contains an element.
// No collecting, chemical handling, opening, disassembling, heating or tasting.
const prompts={
 1:["水","水の化学式を図鑑で調べよう。","資料"],
 2:["風船の資料","ヘリウムが使われる場合を図鑑で調べよう。","資料"],
 3:["充電池の表示","リチウムの表記があるか、説明書で確認しよう。","表示"],
 6:["えんぴつ","黒鉛とダイヤモンドを図鑑で比べよう。","観察"],
 7:["空気の資料","空気に含まれる窒素の割合を資料で調べよう。","資料"],
 8:["水と空気の資料","水と空気で酸素がどんな形で存在するか調べよう。","資料"],
 10:["ネオン管の写真","発光するネオンの色を資料で観察しよう。","資料"],
 11:["食品の表示","栄養成分表示にナトリウムや食塩相当量があるか調べよう。","表示"],
 12:["食品の表示","マグネシウムが記載された資料や表示を探そう。","表示"],
 13:["アルミホイルの包装","材質表示を読み、何に使われるか調べよう。","表示"],
 14:["ガラスの資料","二酸化ケイ素とガラスの関係を図鑑で調べよう。","資料"],
 16:["硫黄の標本写真","色や形を写真で観察しよう。実物には近づかない。","資料"],
 17:["食塩の資料","食塩の化学式と元素記号を図鑑で確かめよう。","資料"],
 19:["食品の表示","カリウムの栄養成分表示や成分資料を探そう。","表示"],
 20:["食品の表示","カルシウムの成分表示や資料を探そう。","表示"],
 26:["金属製品","製品の材質表示で鉄や鋼の記載を探そう。","表示"],
 29:["銅の標本写真","銅の色を写真で観察し、用途を調べよう。","資料"],
 47:["銀の製品資料","銀の用途を図鑑や製品資料で調べよう。","資料"],
 79:["金の標本写真","金の色と用途を図鑑で調べよう。","資料"],
 80:["水銀の標本資料","水銀の性質と危険性を資料だけで調べよう。","資料限定"]
};
const safeText="見る・表示を読む・資料で調べるだけ。薬品や危険物を集めない、触れない、開けない、分解しない、加熱しない。成分は見た目で断定せず、表示や資料で確認しよう。";
export function passportRows(data={}){
 const found=new Set(Array.isArray(data.found)?data.found:[]);
 return classBasic.map(z=>{const e=byZ[z],[object,task,method]=prompts[z];return {z,symbol:e.symbol,name:e.name,kana:e.kana,object,task,method,registered:found.has(z)}});
}
export function passportSummary(data){const rows=passportRows(data);return {rows,registered:rows.filter(r=>r.registered).length,total:rows.length}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const displayName=(r,ruby)=>ruby&&r.name!==r.kana&&/[一-龯]/.test(r.name)?'<ruby>'+esc(r.name)+'<rt>'+esc(r.kana)+'</rt></ruby>':esc(r.name);
export function passportEntry(data){
 const p=passportSummary(data);
 return '<a class="passport-entry" href="#passport"><span class="passport-preview" aria-hidden="true"><b>Fe</b><b>C</b><b>O</b></span><span><strong>身近な20元素を集める</strong><small>探検パスポート · カード登録 '+p.registered+' / '+p.total+' · 観察シート</small></span><span class="passport-arrow" aria-hidden="true">›</span></a>';
}
export function passportPage(data){
 const p=passportSummary(data);
 const rows=p.rows.map(r=>'<a class="passport-card" href="#element/'+r.z+'" aria-label="'+esc(r.name)+'の図鑑を開く。'+(r.registered?'カード登録済み':'カード未登録')+'"><span class="passport-symbol"><small>'+r.z+'</small><b>'+esc(r.symbol)+'</b></span><span class="passport-copy"><strong>'+displayName(r,data.ruby)+'</strong><span>'+esc(r.object)+' · '+esc(r.method)+'</span><small>'+esc(r.task)+'</small></span><span class="passport-state">'+(r.registered?'✓ 登録済み':'未登録')+'<span aria-hidden="true"> ›</span></span></a>').join("");
 const sheet='<section class="passport-sheet" aria-label="印刷用元素探検シート"><div class="passport-sheet-head"><p>まなびたね SCIENCE ｜ 元素のほし</p><h1>身近な20元素 探検パスポート</h1><p>名前：________________________　日付：________________</p><p>カード登録 '+p.registered+' / '+p.total+'（アプリの記録）。実際に見た物・表示・資料と、分かったことを記録しよう。</p><p>'+safeText+'</p></div><table><thead><tr><th scope="col">元素</th><th scope="col">カード</th><th scope="col">探す手がかり</th><th scope="col">見た物・資料／分かったこと</th></tr></thead><tbody>'+p.rows.map(r=>'<tr><th scope="row">'+esc(r.symbol)+' '+esc(r.name)+'</th><td>'+(r.registered?'済':'未')+'</td><td>'+esc(r.object)+'</td><td></td></tr>').join("")+'</tbody></table><p class="passport-reflection">ふり返り：意外だったこと・もっと調べたいこと</p><div class="passport-writing"></div><p class="passport-sheet-foot">元素のほし #passport ｜ 図鑑の出典は各元素ページで確認できます。</p></section>';
 return '<section class="passport-screen"><div class="backrow"><a class="btn back" href="#home">ホームへ戻る</a></div><div class="passport-hero"><div class="eyebrow">ELEMENT FIELD PASSPORT</div><h1>身近な20元素を集めよう</h1><p>図鑑でカードを集めて、実物の表示や資料を調べよう。</p><div class="passport-total"><strong>'+p.registered+' / '+p.total+'</strong><span>カード登録</span></div><progress value="'+p.registered+'" max="'+p.total+'" aria-label="20元素のカード登録数"></progress><div class="passport-actions"><a class="btn primary" href="#passport/notebook">図で考える探検ノート（4ページ）</a><button class="btn" type="button" data-passport-print>20元素一覧を印刷（1ページ）</button><a class="btn" href="#collection">全118元素のカードへ</a></div><p class="passport-caution">'+safeText+' カード登録は実物の観察完了を意味しません。</p></div><h2>20の探検ミッション</h2><div class="passport-grid">'+rows+'</div><div class="passport-note"><h2>紙で記録しよう</h2><p>20元素の一覧シートはそのまま使えるよ。詳しく調べるときは図・スケッチ・根拠の記入欄がある探検ノートへ。観察の記録は紙に残ります。</p><a class="btn" href="#passport/notebook">探検ノートを見る ›</a><button class="btn primary" type="button" data-passport-print>観察シートを印刷・PDF保存</button></div></section>'+sheet;
}
