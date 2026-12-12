# rc.16 水溶液と電気化学（master v2.5）
## 学習目標
- 小6 水溶液の性質：BTBの色名と酸性・中性・アルカリ性を関連づける。pH・イオン濃度の計算は発展扱い。
- 中3 化学変化とイオン：亜鉛側の酸化、銅側の還元、電子の収支と水の分解で原子数が保存されること。
- 高校：pHとpOH、濃度近似、酸化還元の半反応と電子の移動。電位・電気量の定量は未実装。
## 科学モデルの範囲
BTB: pH 3,5,6,7,8,9,11。変色域は概ね6.0〜7.6。色は近似で測定用ではない。pH+pOH=14は25℃付近の理想希薄水溶液。活量を濃度で近似する。pH=7で中性は当該条件に限定。
電池: Zn/Cu酸化還元を5条件で記帳する概念モデル。各金属元素の総数と電子の放出・受容数を検算。対イオン・水・イオン移動経路は省略。各区画の実際の電気的中性はイオン移動によって保たれる。装置、薬品調製、電圧、実験手順は示さない。
水分解: 2H₂O→2H₂+O₂、5条件の記号上の個数を比較。実測の収率、実際の気体体積、電力、電解質、装置、運転条件を扱わない。家庭での再現を促さない。
各モデルの確認問題はセッション内だけで評価。全単元の習得とはしない。
## 参考
OpenStax Chemistry 2e（2026-12-09検索確認）14.2 pH and pOH https://openstax.org/books/chemistry-2e/pages/14-2-ph-and-poh
14.7 Acid-Base Titrations https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations
17.2 Galvanic Cells https://openstax.org/books/chemistry-2e/pages/17-2-galvanic-cells
17.7 Electrolysis https://openstax.org/books/chemistry-2e/pages/17-7-electrolysis
原理の参考。個別画面は科学専門家レビュー前。
## QA・保存
rc.15 Chromium CTAの単元不明画面の描画待ちと、学年選択後のおすすめの描画待ちを追加。元のrc.15は通常回帰とWebKitが合格、Chromium互換性の一部が不合格、配布ビルドはスキップ。rc.16は新規単体テスト、17条件の科学レビューCSV、7代表幅での操作・はみ出し・正誤、既存のデータ比較・PWAを回帰対象とする。新規学習状態はセッションのみ、既存v4・学年選択設定のキーと旧IDを維持。公開mainに反映しない。
