// Supplemental study paths, not a certified comprehensive curriculum.
export const highStudyPaths=[
 {id:"periodic",title:"元素と周期律",mark:"Li · Na · K",description:"発見の証拠から周期表の規則性へ。",items:[
  ["元素発見の歴史","gallery/history","発見・分離・命名の違い"],
  ["分光探偵ラボ","gallery/spectra","未知試料の発光線を照合"],
  ["メンデレーエフ研究室","gallery/prediction","空席の原子量を予測"],
  ["周期表ビジュアル研究所","gallery/trends","周期・族、半径・電気陰性度・イオン化エネルギー"]
 ]},
 {id:"bonds",title:"電子配置と化学結合",mark:"Na → Na⁺",description:"電子数と粒子の結びつき方を理解する。",items:[
  ["電子配置探究ラボ","gallery/ion-config","電子数・電荷・等電子配置"],
  ["化学結合ビジュアル研究所","gallery/bond-lab","3種類の結合と電気伝導"],
  ["立体分子研究","structure/water","分子の形と極性"]
 ]},
 {id:"crystals",title:"結晶と物性の計算",mark:"a³ · ρ",description:"配置の観察から半径・充填率・密度の計算へ。",items:[
  ["3D結晶ミュージアム","gallery/crystal-3d","粒子配列と単位格子"],
  ["結晶充填率研究室","gallery/crystal-packing","接触方向・半径・充填率"],
  ["結晶密度演習ラボ","gallery/crystal-density","粒子数・体積・密度・逆算"]
 ]},
 {id:"reaction",title:"物質量・反応・総合演習",mark:"mol · H⁺",description:"計算モデルと練習で考え方を確かめる。",items:[
  ["物質量と質量","advanced/mole","モルの意味と換算"],
  ["反応量と余り","advanced/stoich","係数比・限界反応物"],
  ["pHと水溶液","electro/ph","25℃の理想水溶液のモデル"],
  ["電池と電子の移動","electro/cell","酸化還元の収支"],
  ["反応式の発展練習","reaction-training/advanced","既存の反応式トレーニング"],
  ["化学の総合トレーニング","chem-review","既存8分野40問"]
 ]}
];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function highStudyEntry(){return '<a class="hs-entry" href="#gallery/high-study"><div class="hs-mark" aria-hidden="true">H₂O · ρ · mol</div><div><small>HIGH SCHOOL CHEMISTRY</small><h2>高校化学を順序よく学ぶ</h2><p>4つの学習ルート・16の研究と演習・印刷教材をまとめて選べる。</p><strong>高校化学学習センターへ ›</strong></div></a>'}
export function crystalWorkbookEntry(){return '<a class="hs-entry hs-paper-entry" href="#gallery/crystal-workbook"><div class="hs-mark" aria-hidden="true">A4 · 12問</div><div><small>CRYSTAL WORKBOOK</small><h2>結晶・半径・密度の図解ワークブック</h2><p>問題4ページ＋解答4ページ。式や考え方を書いて確かめよう。</p><strong>印刷見本へ ›</strong></div></a>'}
export function highStudyPage(){
 const sections=highStudyPaths.map((g,i)=>'<section class="panel hs-group" id="hs-'+g.id+'"><div class="hs-group-head"><span aria-hidden="true">'+esc(g.mark)+'</span><div><small>PATH 0'+(i+1)+'</small><h2>'+esc(g.title)+'</h2><p>'+esc(g.description)+'</p></div></div><div class="hs-task-grid">'+g.items.map(([title,route,note],j)=>'<a class="hs-task" href="#'+esc(route)+'"><small>STEP '+(j+1)+'</small><strong>'+esc(title)+'</strong><span>'+esc(note)+'</span><b aria-hidden="true">›</b></a>').join("")+'</div></section>').join("");
 return '<section class="hs-shell"><header class="gallery-museum-head"><div class="eyebrow">HIGH SCHOOL CHEMISTRY / LEARNING CENTER</div><h1>高校化学学習センター</h1><p>元素の性質・結合・結晶・計算を、研究モデルから演習へつなげよう。</p><a class="btn back" href="#course/high">学年別コースへ ›</a> <a class="btn back" href="#lab">研究所一覧へ ›</a></header><div class="hs-overview">'+highStudyPaths.map((g,i)=>'<div><small>PATH 0'+(i+1)+'</small><b>'+esc(g.title)+'</b><span>'+g.items.length+'題材</span></div>').join("")+'</div>'+crystalWorkbookEntry()+sections+'<p class="hs-note">高校・学び直し向けのおすすめ順です。興味のある題材から自由に開けます。全単元の対応や学習達成の認定ではありません。既存の学習記録を変更しません。</p></section>';
}
