import {uiIcon} from "./ui-shell.js";
export const guideSteps=[
 {id:"explore",title:"まずは元素を見つけよう",description:"周期表や図鑑で、気になる元素をえらぶ。名前や記号、身近な使い道を調べよう。",route:"map",action:"周期表へ",icon:"map",image:"./assets/specimens/026.webp",kind:"電解鉄の標本写真"},
 {id:"collect",title:"カードを集めよう",description:"元素の図鑑で「カードを集める」を押すと、自分のコレクションに登録されるよ。",route:"element/6",action:"炭素の図鑑をひらく",icon:"collection",image:"./assets/specimens/006.webp",kind:"炭素の標本写真"},
 {id:"research",title:"研究してカードを育てよう",description:"集めたカードの研究クイズに答えると、レベルが1から5まで上がる。間違えても何度でも挑戦できるよ。",route:"collection",action:"カードをひらく",icon:"lab",image:"./assets/fields/museum.webp",kind:"科学博物館の概念イラスト"}
];
const guideModes=[
 ["quest","元素の大冒険","7つの世界で2つの資料を観察し、手がかりから元素を推理する。","探検に出る","./assets/fields/mine.webp","概念イラスト"],
 ["lab","バーチャル研究所","原子・分子・温度・密度・光・結晶のモデルを操作して比べる。","研究所へ","./assets/fields/museum.webp","概念イラスト"],
 ["tower","元素研究者の塔","1階ずつクイズを解く。10階ごとの試験で称号を獲得する。","塔に挑戦","./assets/fields/future.webp","概念イラスト"]
];
const gLink=(route,label,primary=false)=>'<a class="btn '+(primary?"primary":"")+'" href="#'+route+'">'+label+' <span aria-hidden="true">›</span></a>';
export function beginnerStrip(hasProgress){
 return '<section class="beginner-strip" aria-label="使い方"><span class="beginner-icon">'+uiIcon("atlas")+'</span><div><strong>'+(hasProgress?"使い方を確認する":"はじめての探検へ")+'</strong><small>'+(hasProgress?"いつでも操作ガイドを見られます":"見つける → 集める → 研究する")+'</small></div>'+gLink("guide","使い方を見る")+'</section>';
}
export function guidePage(){
 return '<div class="backrow">'+gLink("home","ホームへ")+'</div><section class="guide-hero"><div><div class="eyebrow">FIRST STEPS</div><h1>はじめての元素探検</h1><p>世界のひみつを、ひとつずつ見つけよう。</p><p>どの学習から始めても大丈夫。カードを集めながら、自分のペースで進めてね。</p>'+gLink("element/6","まず炭素を調べてみる",true)+'</div><img src="./assets/fields/museum.webp" alt="" decoding="async"><small>科学博物館の概念イラスト</small></section><section class="guide-section"><h2>3つのステップで学ぼう</h2><div class="guide-steps">'+guideSteps.map((s,i)=>'<article class="guide-step"><div class="guide-step-art"><img src="'+s.image+'" alt="" loading="lazy"><small>'+s.kind+'</small></div><div class="guide-step-copy"><span class="guide-step-no">STEP '+(i+1)+'</span><h3>'+s.title+'</h3><p>'+s.description+'</p>'+gLink(s.route,s.action,i===0)+'</div></article>').join("")+'</div></section><section class="guide-section"><h2>もっと体験してみよう</h2><div class="guide-mode-grid">'+guideModes.map(([route,name,desc,action,img,kind])=>'<article class="guide-mode"><img src="'+img+'" alt="" loading="lazy"><div><h3>'+name+'</h3><p>'+desc+'</p><small>'+kind+'</small>'+gLink(route,action)+'</div></article>').join("")+'</div></section><section class="panel guide-help"><h2>困ったときは</h2><details><summary>学習の記録はどこに保存される？</summary><p>このブラウザーの中に保存するよ。別の端末に移るときは、設定からバックアップを保存して復元してね。</p>'+gLink("settings","設定へ")+'</details><details><summary>写真がない元素もあるの？</summary><p>30元素には出典付きの写真があるよ。写真がない元素は元素記号で表示する。探検の景色は生成イラスト、原子などは学習用の模式図だよ。</p>'+gLink("sources","出典を見る")+'</details><details><summary>本物の元素を集めるの？</summary><p>集めるのは画面のデジタルカードだけ。実物の採集、加熱、混合、危険な物質の操作はしないでね。</p></details></section><section class="panel guide-adults"><h2>保護者・先生の方へ</h2><p>小学生は身近な元素と図鑑から、中学生・高校生は物性比較、原子・分子、研究者試験へ。進度に合わせて自由に選べます。教材作成室では、問題・解答の印刷と授業用投影ができます。</p><div class="actions">'+gLink("classroom","教材作成室へ")+'<a class="btn" href="./guide/">アプリ紹介ページ ›</a></div></section><div class="actions">'+gLink("home","ホームに戻る",true)+'</div>';
}
