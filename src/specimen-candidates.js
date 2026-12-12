// Source-page metadata only. No candidate is an accepted image or loaded from an external URL.
import {verifiedPhotos} from "./verified-photos.js";
import {byZ} from "./elements.js";
export const specimenCandidates=Object.freeze([
  {
    "z": 21,
    "file": "Crystals of scandium.jpg",
    "credit": "Rrausch1974",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "licenseName": "CC BY-SA 3.0",
    "caption": "容器に入ったスカンジウム結晶",
    "originalSize": [
      2770,
      1950
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Crystals_of_scandium.jpg",
    "note": "写真の容器と標本を区別する。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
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
    "file": "Cobalt-cathode.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "コバルトの陰極片（原資料の説明）",
    "originalSize": [
      1160,
      1160
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Cobalt-cathode.jpg",
    "note": "前回の合焦合成写真とは別の原資料。電池の正極材などに使う化合物と金属コバルトを区別する。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual",
    "previousCandidate": {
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
    }
  },
  {
    "z": 32,
    "file": "Polycrystalline-germanium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "多結晶ゲルマニウムの標本",
    "originalSize": [
      1056,
      1056
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Polycrystalline-germanium.jpg",
    "note": "半導体材料。写真のみで純度・結晶方位は判断しない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 33,
    "file": "Arsenic.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "Public domain",
    "caption": "容器と袋入りのヒ素標本（写真資料で観察する）",
    "originalSize": [
      1283,
      1622
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Arsenic.jpg",
    "note": "有害なため写真資料での観察のみ。純度は原資料の説明であり写真から判定しない。 容器と袋に入った標本の両方が写る。写真から純度は認定しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 34,
    "file": "Selenium (powder form).jpg",
    "credit": "Leiem",
    "license": "https://creativecommons.org/licenses/by/4.0/",
    "licenseName": "CC BY 4.0",
    "caption": "粉末状のセレン標本",
    "originalSize": [
      1830,
      1657
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Selenium_(powder_form).jpg",
    "note": "粉末の見え方を全同素体の固有色とみなさない。原資料の純度表記を目視で認定しない。 粉末状標本。色をセレンの全同素体に一般化しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 35,
    "file": "Bromine-ampoule.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "保護されたガラスアンプル内の液体臭素（原資料の説明）",
    "originalSize": [
      1384,
      1384
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Bromine-ampoule.jpg",
    "note": "液体の見た目は光路長・照明などで異なる。有害なため写真での観察に限定。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 36,
    "file": "Krypton-glow.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "クリプトンの放電管",
    "originalSize": [
      1016,
      1016
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Krypton-glow.jpg",
    "note": "放電中の光であり通常の気体の色ではない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 37,
    "file": "Rb5.JPG",
    "credit": "Dnn87",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "密閉ガラス管中のルビジウム（原資料では液体状態）",
    "originalSize": [
      4000,
      3000
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Rb5.JPG",
    "note": "原資料は液体状態と説明。管内の着色は酸化物等の影響もあるため、単体の固有色と断定しない。以前の保留候補より標本が見やすいか要目視確認。危険物の取り扱いは求めない。 密閉ガラス管内の金属の光沢が明瞭。反射・ガラス・金属の見え方を区別する。状態は原資料の説明に基づく。旧保留写真は置換せず審査履歴に保存。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual",
    "previousCandidate": {
      "z": 37,
      "file": "Rubidium.jpg",
      "credit": "Choij",
      "license": "https://creativecommons.org/publicdomain/mark/1.0/",
      "licenseName": "Public domain",
      "caption": "アルゴンで保護されたルビジウム金属",
      "originalSize": [
        1419,
        1561
      ],
      "page": "https://commons.wikimedia.org/wiki/File:Rubidium.jpg",
      "note": "撮影時の保護条件を示す。反応性が高いため実物の取り扱い・採集は行わない。 容器の占める面積が大きく、金属標本が小さく暗く見える。高視認性の代替資料を探す。 画像取得・寸法・SHA-256・目視審査済み。",
      "checked": "2026-12-11",
      "status": "held-visual-quality"
    }
  },
  {
    "z": 38,
    "file": "Strontium-1.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "パラフィン油中のストロンチウム金属片",
    "originalSize": [
      1044,
      1044
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Strontium-1.jpg",
    "note": "原資料の保管条件を説明。赤い発光は化合物の利用例であり金属固有色ではない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 39,
    "file": "Yttrium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "樹枝状のイットリウム結晶（原資料ではアクリル封入）",
    "originalSize": [
      1216,
      1216
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Yttrium.jpg",
    "note": "原資料に基づく標本の説明。蛍光体などは主に化合物の用途。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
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
    "z": 44,
    "file": "Ruthenium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "エッチングされたルテニウム標本",
    "originalSize": [
      852,
      852
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Ruthenium.jpg",
    "note": "表面処理を記載し、固有の色や形と断定しない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 45,
    "file": "Rhodium (Element - 45) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "ロジウムの元素展示写真候補",
    "originalSize": [
      3386,
      2536
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Rhodium_(Element_-_45)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 標本が小さく、展示ラベルと容器の占有面積が大きい。実物の表面を観察しにくいため保留。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "held-visual-quality"
  },
  {
    "z": 46,
    "file": "Palladium crystals.jpg",
    "credit": "Hi-Res Images of Chemical Elements",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "小さなパラジウム結晶の集合",
    "originalSize": [
      1004,
      1004
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Palladium_crystals.jpg",
    "note": "撮影倍率は比較写真間で異なる。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 48,
    "file": "Cadmium.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "Public domain",
    "caption": "容器入りカドミウム標本（写真資料で観察する）",
    "originalSize": [
      826,
      1087
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Cadmium.jpg",
    "note": "有害なため写真資料で観察する。純度は原資料の説明であって目視判定ではない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 49,
    "file": "Indium sample 5g.jpg",
    "credit": "Leiem",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0",
    "caption": "容器に入ったインジウム金属片（原資料の説明）",
    "originalSize": [
      2448,
      3264
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Indium_sample_5g.jpg",
    "note": "CommonsのEXIFは90度時計回り。原本SHA1と回転前・後の寸法を照合して再審査する。透明導電膜の酸化物と金属単体は区別する。 画像取得・寸法・SHA-256・目視確認済み。 取得報告のEXIFタグは8、回転前3264×2448、回転後2448×3264。原資料ページの回転方向表記との違いは残るため、実ファイルの検証記録を保持。表示画像の向きは目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual",
    "previousCandidate": {
      "z": 49,
      "file": "Indium sample 5g.jpg",
      "credit": "Leiem",
      "license": "https://creativecommons.org/licenses/by-sa/4.0/",
      "licenseName": "CC BY-SA 4.0",
      "caption": "インジウムの金属標本（原資料は5gと説明）",
      "originalSize": [
        2448,
        3264
      ],
      "page": "https://commons.wikimedia.org/wiki/File:Indium_sample_5g.jpg",
      "note": "透明導電膜の酸化物と金属単体を区別。元写真の回転情報は変換時に保持して向きを補正。 取得時の画像寸法と原資料の寸法照合に失敗したため保留。EXIF回転との関係を別途確認する。",
      "checked": "2026-12-11",
      "status": "held-dimension-mismatch"
    }
  },
  {
    "z": 50,
    "file": "Tin-2.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "スズの金属塊",
    "originalSize": [
      1144,
      1144
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Tin-2.jpg",
    "note": "前回のCC0候補とは別のCC BY 3.0原資料。はんだは合金の場合がある。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual",
    "previousCandidate": {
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
    }
  },
  {
    "z": 51,
    "file": "Antimony-piece.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "金属状アンチモンの標本",
    "originalSize": [
      1074,
      1074
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Antimony-piece.jpg",
    "note": "金属状の単体と難燃材料などの化合物用途を区別。有害性に配慮。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 52,
    "file": "Tellurium crystals.jpg",
    "credit": "Hi-Res Images of Chemical Elements",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "テルル結晶の表面",
    "originalSize": [
      968,
      968
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Tellurium_crystals.jpg",
    "note": "太陽電池・熱電材料の一部ではテルル化物が使われる。写真から化学組成を独自に認定しない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 53,
    "file": "Iodine crystals.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "ヨウ素の結晶",
    "originalSize": [
      1024,
      1024
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Iodine_crystals.jpg",
    "note": "原資料にはLanthanum-138の転載情報もあるため、APIの著作者・帰属表記を採用時に確認。ヨウ素を含む化合物の用途とは区別。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 54,
    "file": "Xenon-glow.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "キセノンの放電管",
    "originalSize": [
      1140,
      1140
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Xenon-glow.jpg",
    "note": "放電中の光を通常の気体の色と混同しない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 55,
    "file": "Cesium.jpg",
    "credit": "Dnn87",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "licenseName": "CC BY-SA 3.0",
    "caption": "密閉ガラス管中のセシウム金属標本",
    "originalSize": [
      4000,
      3000
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Cesium.jpg",
    "note": "写真だけで温度・相・保護気体を判定しない。実物の取り扱いを求めない。 密閉管中の金属標本。温度・状態は写真だけでは断定しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 56,
    "file": "Barium.jpg",
    "credit": "Wilco Oelen",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "licenseName": "CC BY-SA 3.0",
    "caption": "鉱油中のバリウム金属（元画像600×700px）",
    "originalSize": [
      600,
      700
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Barium.jpg",
    "note": "低解像度のため元寸法を明示。拡大生成はせず、高精細代替も探す。単体と硫酸バリウムなどの化合物を区別。 保管容器越しに標本が見える。元画像600×700pxを明示し、拡大生成しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 57,
    "file": "Lanthanum.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "ランタンの金属片（元画像672×672px）",
    "originalSize": [
      672,
      672
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Lanthanum.jpg",
    "note": "元画像の寸法を明示する。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 58,
    "file": "Cerium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "セリウムの金属片（元画像676×676px）",
    "originalSize": [
      676,
      676
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Cerium.jpg",
    "note": "単体の標本と酸化物を区別する。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 59,
    "file": "Praseodymium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "プラセオジムの金属片（原資料ではアルゴン中）",
    "originalSize": [
      848,
      848
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Praseodymium.jpg",
    "note": "原資料の保護気体の説明を保持。写真から純度・表面状態を断定しない。 金属片の表面が見える。保護気体は原資料の説明であり目視判定しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 60,
    "file": "Neodymium.jpg",
    "credit": "Wilco Oelen",
    "license": "https://creativecommons.org/licenses/by-sa/3.0/",
    "licenseName": "CC BY-SA 3.0",
    "caption": "ネオジムの削り片と金属塊（元画像500×667px）",
    "originalSize": [
      500,
      667
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Neodymium.jpg",
    "note": "元画像は500×667px。磁石は単体ネオジムと同一ではない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 62,
    "file": "Samarium.ვკ.jpg",
    "credit": "Vano3333",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0",
    "caption": "サマリウムの金属片",
    "originalSize": [
      960,
      960
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Samarium.%E1%83%95%E1%83%99.jpg",
    "note": "以前の保留理由を保持。単体標本か、容器・反射・背景を含めて目視審査する。磁石材料や化合物の写真とは区別する。 複数の金属片の形と表面が観察しやすい。色や表面状態から純度を認定しない。旧保留記録を保持。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual",
    "previousCandidate": {
      "z": 62,
      "file": "Samarium.jpg",
      "credit": "Choij",
      "license": "https://creativecommons.org/publicdomain/mark/1.0/",
      "licenseName": "Public domain",
      "caption": "アルゴンで保護されたサマリウム金属塊",
      "originalSize": [
        1178,
        1461
      ],
      "page": "https://commons.wikimedia.org/wiki/File:Samarium.jpg",
      "note": "サマリウムを含む磁石材料と単体標本を区別する。 着色容器越しに金属塊の形や表面が明瞭に見えない。代替資料を探す。 画像取得・寸法・SHA-256・目視審査済み。",
      "checked": "2026-12-11",
      "status": "held-visual-quality"
    }
  },
  {
    "z": 63,
    "file": "Weakly oxidized europium, hence slightly yellowish, 1.5 grams.jpg",
    "credit": "Hi-Res Images of Chemical Elements",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "ガラス管中のユウロピウム金属片（原資料では弱い表面酸化）",
    "originalSize": [
      1084,
      1084
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Weakly_oxidized_europium%2C_hence_slightly_yellowish%2C_1.5_grams.jpg",
    "note": "原資料にある表面酸化を明示。発光材料の化合物と金属単体を区別する。 封入管の中の金属片の形が明瞭。表面酸化は原資料の記述に基づく。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 64,
    "file": "Gadolinium-2.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "ガドリニウムの金属塊（原資料ではアクリル樹脂に封入）",
    "originalSize": [
      1144,
      858
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Gadolinium-2.jpg",
    "note": "原資料の保護条件を記載。公開原画像には以前の版からの編集履歴がある。MRI用化合物と金属単体を区別する。 金属塊の凹凸が明瞭。アクリル封入は原資料の説明であり、画像だけで判断しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 65,
    "file": "Terbium (Element - 65) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "容器入りテルビウム標本と展示ラベル",
    "originalSize": [
      3289,
      2936
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Terbium_(Element_-_65)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 容器入り金属片の形状が明瞭。展示ラベルの数値は図鑑の標準原子量と区別する。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 66,
    "file": "Dysprosium (Element - 66) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "容器入りのジスプロシウム標本と展示ラベル",
    "originalSize": [
      2783,
      2425
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Dysprosium_(Element_-_66)_1.jpg",
    "note": "CommonsのFlickrライセンス確認記録あり。写真が元素標本を示すか目視し、展示ラベルや化合物の写真を混同しない。 容器中の複数の標本片が確認できる。元素記号付きの展示ラベルも写る。ラベルの数値は図鑑の標準原子量と混同しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 67,
    "file": "Holmium (1).jpg",
    "credit": "Jurii . Lanthanum-138 at en.wikipedia",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "波状のホルミウム金属片",
    "originalSize": [
      992,
      992
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Holmium_(1).jpg",
    "note": "原資料にはLanthanum-138による転載情報がある。APIの著作者と帰属を確認・保存する。純度は見た目から断定しない。 波状の金属片が明瞭。原資料の著作者表記と転載情報を保持。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 68,
    "file": "Erbium metal.jpg",
    "credit": "Keresluna",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0",
    "caption": "表面に変色があるエルビウム金属片",
    "originalSize": [
      1219,
      828
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Erbium_metal.jpg",
    "note": "原資料の表面状態を反映する。全標本の色を代表するとみなさない。光ファイバーなどの用途では化合物や添加材料との違いを示す。 金属片の表面の変色と凹凸が観察できる。撮影状態を全ての標本の色と一般化しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 69,
    "file": "Thulium (Element - 69) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "ガラス管中のツリウム標本と展示ラベル",
    "originalSize": [
      3409,
      2648
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Thulium_(Element_-_69)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 ガラス管の中に金属片が確認できる。ラベルや容器の反射と標本を区別する。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 70,
    "file": "Ytterbium (Element - 70) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "複数の容器に入ったイッテルビウム標本",
    "originalSize": [
      2875,
      2618
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Ytterbium_(Element_-_70)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 複数の容器に入った金属標本の形が明瞭。色や純度を写真だけで断定しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 71,
    "file": "Lutetium.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "ルテチウムの金属塊（元画像788×788px）",
    "originalSize": [
      788,
      788
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Lutetium.jpg",
    "note": "元画像寸法を表示する。より高精細な代替候補も継続検討。単体標本と医療等で用いる化合物を区別する。 金属塊の表面が明瞭。元画像788×788pxを明示し拡大生成しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 72,
    "file": "Hafnium.jpg",
    "credit": "Choij",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "Public domain",
    "caption": "Hfと記された容器入りハフニウム標本",
    "originalSize": [
      768,
      1024
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Hafnium.jpg",
    "note": "原資料は金属標本と記載。表面の状態や純度は目視で判定しない。 Hfと記された容器内に標本が見える。ラベルと写真の観察結果を区別する。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 73,
    "file": "Tantalum.jpg",
    "credit": "Jurii",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "タンタルの金属片（元画像739×739px）",
    "originalSize": [
      739,
      739
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Tantalum.jpg",
    "note": "電子部品との関連。元画像の解像度を明示。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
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
    "z": 75,
    "file": "Rhenium (Element - 75) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "容器入りのレニウム標本と展示ラベル",
    "originalSize": [
      3025,
      2790
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Rhenium_(Element_-_75)_1.jpg",
    "note": "CommonsのFlickrライセンス確認記録あり。標本・展示ラベル・化合物の区別を目視審査する。 容器入りの金属標本と展示用の記号ラベルが観察できる。ラベルの数値は図鑑の標準原子量と混同しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 76,
    "file": "Osmium (Element - 76) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "オスミウムの代替元素展示写真候補",
    "originalSize": [
      3133,
      2836
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Osmium_(Element_-_76)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 旧候補は標本が小さすぎたため、占有面積と細部を比較する。 標本が極めて小さく、展示ラベルや包装が中心となる。以前の保留理由も維持し、近接写真を探索する。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "held-visual-quality",
    "previousCandidate": {
      "z": 76,
      "file": "1.17 grams of osmium.jpg",
      "credit": "Scientific Alan 2",
      "license": "https://creativecommons.org/licenses/by-sa/3.0/",
      "licenseName": "CC BY-SA 3.0",
      "caption": "オスミウム金属片の標本写真候補",
      "originalSize": [
        4608,
        3456
      ],
      "page": "https://commons.wikimedia.org/wiki/File:1.17_grams_of_osmium.jpg",
      "note": "原資料はインゴット由来と説明。帰属はScientific Alan 2 at English Wikipediaを維持。写真だけで純度や密度は測定できない。危険物の取り扱いは行わない。 標本が画面中央に極端に小さく写り、余白が多く細部を観察しにくい。高解像度でも有効な標本画素数が不足するため保留。近接写真を探す。 画像取得・寸法・SHA-256・目視審査済み。",
      "checked": "2026-12-12",
      "status": "held-visual-quality"
    }
  },
  {
    "z": 77,
    "file": "Iridium.jpg",
    "credit": "Greenhorn1",
    "license": "https://creativecommons.org/publicdomain/mark/1.0/",
    "licenseName": "Public domain",
    "caption": "円盤状のイリジウム標本（元画像728×697px）",
    "originalSize": [
      728,
      697
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Iridium.jpg",
    "note": "原資料は溶融して成形した標本。低解像度を明示し、形を単体固有の形とみなさない。 円盤状の金属標本。元画像728×697pxを明示し、光沢や形を一般化しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 78,
    "file": "Platinum crystals.jpg",
    "credit": "Periodictableru",
    "license": "https://creativecommons.org/licenses/by/3.0/",
    "licenseName": "CC BY 3.0",
    "caption": "白金の結晶（原資料では気相輸送で成長）",
    "originalSize": [
      2084,
      1460
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Platinum_crystals.jpg",
    "note": "触媒や装飾に関係する金属。撮影時の結晶の形を全ての標本に一般化しない。 画像取得・寸法・SHA-256・目視確認済み。",
    "checked": "2026-12-11",
    "status": "accepted-visual"
  },
  {
    "z": 80,
    "file": "Mercury (Element - 80) 1.jpg",
    "credit": "James St. John",
    "license": "https://creativecommons.org/licenses/by/2.0/",
    "licenseName": "CC BY 2.0",
    "caption": "密閉容器中の水銀標本と展示ラベル（写真資料で観察）",
    "originalSize": [
      3100,
      2747
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Mercury_(Element_-_80)_1.jpg",
    "note": "原資料の元素名と標本の種類・展示ラベルを目視で照合する。ラベルの値や写真の色から純度・物性を断定しない。 有害なため画像のみで学び、取り扱いを求めない。 密閉容器内の液状標本が明瞭。写真資料のみで観察し、実物の操作を求めない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
    "status": "accepted-visual"
  },
  {
    "z": 81,
    "file": "Thallium sample.jpg",
    "credit": "2x910",
    "license": "https://creativecommons.org/licenses/by-sa/4.0/",
    "licenseName": "CC BY-SA 4.0",
    "caption": "密閉ガラス管中のタリウム標本（写真資料で観察）",
    "originalSize": [
      3264,
      2448
    ],
    "page": "https://commons.wikimedia.org/wiki/File:Thallium_sample.jpg",
    "note": "有害なため写真資料のみ。容器の開封、採集、実験は行わない。純度は写真で判定しない。 密閉ガラス管中の標本が確認できる。写真のみで観察し、純度は断定しない。 画像取得・寸法・SHA-256・目視審査済み。",
    "checked": "2026-12-12",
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
const pendingLabel=c=>c.status.startsWith("held-")?"画像未登録・採用保留":"画像未登録・取得／審査待ち";
function info(c){return '<p>'+esc(c.caption)+'</p><small>原資料：'+esc(c.credit)+' ／ '+esc(c.licenseName)+' ／ '+c.originalSize.join(" × ")+' px</small><p class="spc-note">'+esc(c.note)+'</p>'+(c.previousCandidate?'<details><summary>以前の候補と保留理由</summary><p>'+esc(c.previousCandidate.note)+'</p><a href="'+esc(c.previousCandidate.page)+'" target="_blank" rel="noopener noreferrer">以前の原資料 ›</a></details>':"")+'<a class="btn" href="'+esc(c.page)+'" target="_blank" rel="noopener noreferrer">Commonsの原資料を見る ›</a>';}
export function specimenCandidateDetail(z){const c=specimenCandidate(z);return c?'<aside class="spc-detail" data-spc-z="'+z+'"><strong>外部の標本資料候補（図鑑未登録）</strong>'+info(c)+'<p class="spc-note">図鑑に未登録の資料候補です。画像の取得・照合・目視確認が完了するまでは採用しません。</p></aside>':"";}
export function specimenCandidateEntry(){const n=pendingSpecimenCandidates().length;return '<section class="panel spc-entry"><div><small>SPECIMEN SOURCE INDEX</small><h2>未収録元素の標本資料を探す</h2><p>外部資料候補 '+n+'元素。採用済みの図鑑写真とは別に表示します。</p></div><a class="btn" href="#gallery/specimen-candidates">原資料候補一覧へ ›</a></section>';}
export function specimenCandidatePage(){const rows=pendingSpecimenCandidates();return '<section class="spc-shell"><header class="gallery-museum-head"><div class="eyebrow">SPECIMEN SOURCE INDEX</div><h1>標本写真の原資料候補</h1><p>未登録の候補について、取得・審査状況と保留理由を確認できます。外部リンクはオンラインで開きます。</p><a class="btn back" href="#atlas">元素図鑑へ ›</a> <a class="btn back" href="#gallery">採用済み写真の展示へ ›</a></header>'+(rows.length?"":'<p class="panel spc-empty" role="status">今回の候補はすべて審査済みです。写真未収録の元素は引き続き資料を探します。</p>')+'<div class="spc-grid">'+rows.map(c=>'<article class="panel spc-card" data-spc-z="'+c.z+'"><div class="spc-head"><span aria-hidden="true">'+esc(byZ[c.z].symbol)+'</span><div><small>原子番号 '+c.z+'</small><h2>'+esc(byZ[c.z].name)+'</h2></div></div>'+info(c)+'<p class="spc-note">'+esc(pendingLabel(c))+'</p><a href="#element/'+c.z+'">元素図鑑へ ›</a></article>').join("")+'</div><p class="spc-note">写真の原資料説明は撮影時の状態を示します。画像・キャプションを科学的に精査してから正式採用します。実物の採集や実験を求めません。最終審査日 2026-12-12。</p></section>';}
