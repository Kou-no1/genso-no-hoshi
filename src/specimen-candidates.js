// Source-page metadata only. No candidate is an accepted image or loaded from an external URL.
import {verifiedPhotos} from "./verified-photos.js";
import {byZ} from "./elements.js";
export const specimenCandidates=Object.freeze([
  {
    "z": 23,
    "file": "Vanadium.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "パブリックドメイン",
    "caption": "容器入りバナジウム金属標本（ラベルに純度99.7%の表記）",
    "originalSize": [
      768,
      923
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Vanadium.jpg",
    "note": "純金属の色・光沢を観察する。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 25,
    "file": "Manganese element.jpg",
    "credit": "W. Oelen",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "licenseName": "CC BY-SA 3.0",
    "caption": "マンガン金属の2片（原資料667×500px）",
    "originalSize": [
      667,
      500
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Manganese_element.jpg",
    "note": "元画像の解像度が比較的小さいため代替高精細資料も探す。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 27,
    "file": "Cobalt Sample.jpg",
    "credit": "Tim Denholm",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0",
    "caption": "コバルトの金属標本（約1cm幅、フォーカススタッキング合成）",
    "originalSize": [
      1400,
      896
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Cobalt_Sample.jpg",
    "note": "取得・権利・寸法検証済み。合焦合成の境界と黒い余白が目立つため代替写真を探す。",
    "checked": "2026-12-11",
    "status": "held-visual-quality"
  },
  {
    "z": 40,
    "file": "Zirconium.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "パブリックドメイン",
    "caption": "容器に入ったジルコニウムの金属片",
    "originalSize": [
      909,
      1430
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Zirconium.jpg",
    "note": "ジルコン鉱物やジルコニアと区別。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 41,
    "file": "Niobium.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "パブリックドメイン",
    "caption": "Nbと記された容器と金属片（原資料はニオブ標本）",
    "originalSize": [
      1191,
      1465
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Niobium.jpg",
    "note": "原資料の説明は元素名のみ。目視審査で標本種を確認。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 42,
    "file": "Molybdenum.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "モリブデン結晶（原資料は陽極酸化による着色ありと説明）",
    "originalSize": [
      1180,
      1180
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Molybdenum.jpg",
    "note": "色を純金属の固有色と断定しない。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 50,
    "file": "Tin sample.jpg",
    "credit": "Nefronus",
    "license": "https://creativecommons.org/publicdomain/zero/1.0/",
    "licenseName": "CC0 1.0",
    "caption": "時計皿の上のスズの粒",
    "originalSize": [
      2556,
      2556
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Tin_sample.jpg",
    "note": "原資料ページはCC0表記だがAPIのライセンス照合で不一致。再確認まで登録しない。",
    "checked": "2026-12-11",
    "status": "held-license-mismatch"
  },
  {
    "z": 74,
    "file": "Tungsten rod with oxidized surface, 80 grams. Original size in cm - 1.3 x 3.jpg",
    "credit": "Hi-Res Images of Chemical Elements",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "表面が酸化したタングステン棒",
    "originalSize": [
      1160,
      1160
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Tungsten_rod_with_oxidized_surface%2C_80_grams._Original_size_in_cm_-_1.3_x_3.jpg",
    "note": "表面酸化を明示し、無処理の金属の色と混同しない。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 82,
    "file": "Lead.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "鉛の金属粒（写真資料で観察する）",
    "originalSize": [
      1076,
      1076
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Lead.jpg",
    "note": "有害性があるため写真資料の観察に限定。 画像バイト・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  }
]);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const pendingSpecimenCandidates=()=>specimenCandidates.filter(c=>!Object.hasOwn(verifiedPhotos,c.z));
export const specimenCandidate=z=>Number.isInteger(z)?pendingSpecimenCandidates().find(c=>c.z===z)||null:null;
function info(c){return '<p>'+esc(c.caption)+'</p><small>原資料：'+esc(c.credit)+' ／ '+esc(c.licenseName)+' ／ '+c.originalSize.join(" × ")+' px</small><p class="spc-note">'+esc(c.note)+'</p><a class="btn" href="'+esc(c.page)+'" target="_blank" rel="noopener noreferrer">Commonsの原資料を見る ›</a>';}
export function specimenCandidateDetail(z){const c=specimenCandidate(z);return c?'<aside class="spc-detail" data-spc-z="'+z+'"><strong>外部の標本資料候補（図鑑未登録）</strong>'+info(c)+'<p class="spc-note">正式採用を保留した原資料候補です。理由を確認し、必要に応じて原資料を開けます。</p></aside>':"";}
export function specimenCandidateEntry(){const n=pendingSpecimenCandidates().length;return '<section class="panel spc-entry"><div><small>SPECIMEN SOURCE INDEX</small><h2>未収録元素の標本資料を探す</h2><p>外部資料候補 '+n+'元素。採用済みの図鑑写真とは別に表示します。</p></div><a class="btn" href="#gallery/specimen-candidates">原資料候補一覧へ ›</a></section>';}
export function specimenCandidatePage(){const rows=pendingSpecimenCandidates();return '<section class="spc-shell"><header class="gallery-museum-head"><div class="eyebrow">SPECIMEN SOURCE INDEX</div><h1>標本写真の原資料候補</h1><p>正式採用を保留した原資料候補です。画像品質・ライセンス照合などの理由を表示しています。外部リンクはオンラインで開きます。</p><a class="btn back" href="#atlas">元素図鑑へ ›</a> <a class="btn back" href="#gallery">採用済み写真の展示へ ›</a></header><div class="spc-grid">'+rows.map(c=>'<article class="panel spc-card" data-spc-z="'+c.z+'"><div class="spc-head"><span aria-hidden="true">'+esc(byZ[c.z].symbol)+'</span><div><small>原子番号 '+c.z+'</small><h2>'+esc(byZ[c.z].name)+'</h2></div></div>'+info(c)+'<p class="spc-note">画像未登録・採用保留</p><a href="#element/'+c.z+'">元素図鑑へ ›</a></article>').join("")+'</div><p class="spc-note">写真の原資料説明は撮影時の状態を示します。画像・キャプションを科学的に精査してから正式採用します。実物の採集や実験を求めません。確認日 2026-12-11。</p></section>';}
