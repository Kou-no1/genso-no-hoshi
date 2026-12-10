// Visual observation sheets; no input collection, network, storage writes, or physical experiment.
import {byZ} from "./elements.js";
import {labMass,labMolecules} from "./lab-engine.js";
import {structureById} from "./molecular-geometry.js";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const notebookId="genso-passport-notebook-v1";
export const notebookSpecs=[
 {id:"compare-metals",operation:"比較・条件をそろえる・根拠説明",route:"lab/density",elements:[13,26],writing:"予想・スケッチ・結果・理由"},
 {id:"read-evidence",operation:"観察・分類・資料と推測の区別",route:"element/11",elements:[11,17],writing:"実際の表示・資料・判断・次に調べること"},
 {id:"count-particles",operation:"数える・組成の比較・説明",route:"lab/molecule",elements:[1,8],writing:"原子数・比較・スケッチ・理由"}
];
const metalIds=[13,26],volume=10;
export function notebookModels(){
 const metals=metalIds.map(z=>({z,symbol:byZ[z].symbol,name:byZ[z].name,...labMass(z,volume)}));
 const molecules=["water","oxygen"].map(id=>{const m=labMolecules.find(x=>x.id===id);return {id,name:m.name,formula:m.formula,counts:m.counts,structure:structureById[id]}});
 return {volume,metals,molecules};
}
const num=n=>Number(n.toFixed(1)).toString();
const writing=(label,kind="lines")=>'<div class="pn-writing"><strong>'+esc(label)+'</strong><div class="pn-blank pn-'+kind+'" aria-label="'+esc(label)+'の記入欄"></div></div>';
const tile=(z)=>'<span class="pn-tile"><small>'+z+'</small><b>'+esc(byZ[z].symbol)+'</b><small>'+esc(byZ[z].name)+'</small></span>';
const cube=(m)=>'<figure class="pn-cube"><svg viewBox="0 0 112 86" role="img" aria-label="'+esc(m.name+'、体積'+m.volume+' cm³の模式図')+'"><path d="M18 30 L51 10 L92 30 L59 51 Z M18 30 L18 65 L59 84 L59 51 M59 51 L92 30 L92 65 L59 84" fill="#edf3f7" stroke="#223f53" stroke-width="1.5"/><path d="M18 30 L59 51 L59 84 L18 65 Z" fill="#fff" stroke="#223f53" stroke-width="1.5"/><text x="39" y="55" text-anchor="middle" font-size="13" font-weight="bold" fill="#173951">'+m.symbol+'</text></svg><figcaption>'+esc(m.name)+' / '+m.volume+' cm³</figcaption></figure>';
function moleculeArt(m){
 const a=m.structure.atoms.map(p=>({s:p.symbol,x:50+32*p.x,y:25-32*p.y})),lines=m.structure.bonds.map(([i,j])=>'<line x1="'+a[i].x+'" y1="'+a[i].y+'" x2="'+a[j].x+'" y2="'+a[j].y+'" stroke="#456073" stroke-width="2"/>').join("");
 return '<figure class="pn-molecule"><svg viewBox="0 0 100 64" role="img" aria-label="'+esc(m.name+'の球棒模式図')+'">'+lines+a.map(p=>'<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(p.s==="O"?10:8)+'" fill="'+(p.s==="O"?"#e0ebf1":"white")+'" stroke="#223f53" stroke-width="1.5"/><text x="'+p.x+'" y="'+(p.y+3)+'" text-anchor="middle" font-size="10" font-weight="bold" fill="#173951">'+p.s+'</text>').join("")+'</svg><figcaption>'+esc(m.name)+' '+m.formula+'</figcaption></figure>';
}
const header=(n,title,subtitle,body)=>'<section class="passport-sheet pn-sheet" data-notebook-page="'+n+'"><header class="pn-head"><small>まなびたね SCIENCE / 元素のほし</small><h1>'+esc(title)+'</h1><p>'+esc(subtitle)+'</p></header>'+body+'<footer class="pn-foot">'+n+' / 4　｜　元素探検ノート　｜　学習用の資料・模式図。実験の手順ではありません。</footer></section>';
const section=(title,body)=>'<section class="pn-block"><h2>'+esc(title)+'</h2>'+body+'</section>';
const note=(s)=>'<p class="pn-note">'+esc(s)+'</p>';
export function passportNotebookPage(){
 const {metals,molecules}=notebookModels();
 const a=metals[0],b=metals[1],water=molecules[0],oxygen=molecules[1];
 const metalRows=metals.map(m=>'<tr><th scope="row">'+esc(m.name)+'（'+m.symbol+'）</th><td>'+m.volume+'</td><td></td></tr>').join("");
 const p1=header(1,"01　同じ大きさの金属を比べよう","小学3年からの発展・比較と予想　　日付：＿＿＿＿＿＿＿＿",
 section("①　同じ体積の金属を想像する",'<div class="pn-two">'+metals.map(cube).join("")+'</div>'+note("同じ体積の純金属を比較する模型。図は大きさの縮尺を示さない。"))+
 section("②　予想する",writing("どちらが重いと思う？ その理由は？"))+
 section("③　図鑑・研究所の「重さくらべ」で調べる",'<table class="pn-table"><thead><tr><th>金属</th><th>体積（cm³）</th><th>質量（g）</th></tr></thead><tbody>'+metalRows+'</tbody></table>'+note("モデルは10 cm³に設定。家で金属を切ったり、同じ大きさに加工したりしない。"))+
 section("④　比べて気づいたこと",writing("予想と結果はどう違った？ 同じにした条件は何？")));
 const p2=header(2,"02　表示を読んで、証拠を集めよう","小学5年からの発展・資料の読み取り　　日付：＿＿＿＿＿＿＿＿",
 section("①　どこを見ればよい？",'<div class="pn-two"><div class="pn-sample-label"><small>架空の食品表示・練習用</small><b>原材料名</b><p>小麦粉、砂糖、食塩</p><b>栄養成分表示</b><p>食塩相当量の欄</p></div><div class="pn-evidence-flow"><b>見る</b><span>↓</span><b>表示・資料を読む</b><span>↓</span><b>根拠を残す</b></div></div>'+note("これは説明用の見本で、実在する食品の成分値ではない。"))+
 section("②　身近な食品の表示か資料を調べる",writing("商品・資料名、見つけた言葉（分からなければ未確認と書く）")+writing("表示の一部を写す・スケッチする","sketch"))+
 section("③　考える",'<div class="pn-tiles">'+tile(11)+tile(17)+'</div>'+writing("食塩と、ナトリウム・塩素の単体は同じ物質？ 根拠は？")+note("薬品・洗剤・危険物は触らない。表示だけを見る。食塩相当量は食塩そのものの量を直接測った値ではない。")));
 const particleRows=molecules.map(m=>'<tr><th scope="row">'+esc(m.formula)+'</th><td></td><td></td><td></td></tr>').join("");
 const p3=header(3,"03　水と酸素の粒子を比べよう","中学理科への接続・組成の比較（小学校は発展）",
 section("①　模式図を観察しよう",'<div class="pn-two">'+molecules.map(moleculeArt).join("")+'</div>'+note("Hは水素原子、Oは酸素原子。球の大きさ・色は実際の原子の見た目ではない。結合の線は位置関係の模式表示。"))+
 section("②　分子1個に含まれる原子を数える",'<table class="pn-table"><thead><tr><th>化学式</th><th>Hの数</th><th>Oの数</th><th>合計</th></tr></thead><tbody>'+particleRows+'</tbody></table>')+
 section("③　別の向きから見た粒子を描こう",writing("アプリで分子を回して、形をスケッチする","sketch"))+
 section("④　説明してみよう",writing("両方にOがあるのに、水と酸素が同じ物質ではないのはなぜ？")));
 const answerRows=molecules.map(m=>'<tr><th scope="row">'+m.formula+'</th><td>'+(m.counts.H||0)+'</td><td>'+(m.counts.O||0)+'</td><td>'+Object.values(m.counts).reduce((s,n)=>s+n,0)+'</td></tr>').join("");
 const p4=header(4,"解答・記録の例","自由記述は一例。実物観察の答えを決めつけない。",
 section("01　重さの比較",'<div class="pn-bars">'+metals.map(m=>'<div><span>'+esc(m.name)+'</span><i style="--bar:'+100*m.grams/Math.max(...metals.map(x=>x.grams))+'%"></i><b>約 '+num(m.grams)+' g</b></div>').join("")+'</div><p>体積 '+volume+' cm³をそろえると、資料値では'+esc(b.name)+'の質量が大きい。質量＝密度×体積。実際の製品は合金や形が異なることがある。</p>')+
 section("02　証拠の記録",'<p>見本の原材料名には「食塩」とある。ここから食塩が使われていると読み取れる。食塩（NaCl）はナトリウムと塩素からなる化合物で、どちらの単体とも違う。実物の記録では資料名と記載を確かめ、分からなければ未確認でよい。</p><div class="pn-tiles">'+tile(11)+'<b>＋</b>'+tile(17)+'<b>→ NaCl（化合物）</b></div>'+note("元素の組成を示す関係図。単体を混ぜる実験の指示ではない。"))+
 section("03　水と酸素の分子",'<table class="pn-table"><thead><tr><th>式</th><th>Hの数</th><th>Oの数</th><th>合計</th></tr></thead><tbody>'+answerRows+'</tbody></table><p>水はHが'+water.counts.H+'個とOが'+water.counts.O+'個からなる分子。酸素分子はOが'+oxygen.counts.O+'個。含まれる原子の種類と組み合わせが異なる。</p>')+
 section("次にアプリで確かめる",'<p>研究所 → 重さくらべ／分子ビルダー／分子の立体構造。図鑑 → ナトリウム・塩素。紙の観察記録とアプリのカード登録は別です。</p>'));
 return '<div class="passport-screen"><div class="backrow"><a class="btn back" href="#passport">20元素パスポートへ戻る</a></div><section class="passport-hero"><h1>図で考える 元素探検ノート</h1><p>観察・比較・根拠説明を紙に残そう。A4縦4ページ（活動3＋解説1）。記録は紙だけに残ります。</p><div class="passport-actions"><button class="btn primary" data-passport-print type="button">探検ノートを印刷・PDF保存</button><a class="btn" href="#passport">20元素の一覧シートへ</a></div><p class="passport-caution">危険な物質には触れない。表示や資料の観察だけ。実験手順ではありません。</p></section><div class="pn-links"><a class="btn" href="#lab/density">金属の重さを比べる ›</a><a class="btn" href="#element/11">ナトリウムを調べる ›</a><a class="btn" href="#element/17">塩素を調べる ›</a><a class="btn" href="#lab/molecule">分子を組み立てる ›</a><a class="btn" href="#structure/water">分子を立体で観察する ›</a></div></div>'+p1+p2+p3+p4;
}
