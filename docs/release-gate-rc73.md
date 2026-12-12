# rc.73 総合公開候補の検証
対象：rc.64公開版以降のrc.65〜73。公開変更は別工程。
## 基点の根拠
rc.72 (56cd1300f3acd90bf6f2a103a9d1e90304418c7b) の総合CI 48982083681、配布検証 48982083686、旧版更新 48982083759 は成功。
main は rc.64 (f4117f5d85dead24df1692a3a512139a6c8d5963)。rc.64とrc.72のstorage.js、reaction-training.js、progress-session.js、backup.jsは同一blob。rc.73はこれらを変更しない。
## 今回の追加ゲート
- rc.8 v3 → rc.73 と、現行rc.64 v4 → rc.73を別ジョブで同一パスのSW実更新で検証。
- rc.64の反応式クリア・正誤記録・復習、前回選んだ学年題材も合成記録で確認。更新待機中と更新直後の元記録バイト、次の発見、別コンテキストのバックアップ復元を確認。
- 展開済み配布ZIPで検索、関連展示、存在する形ミッション、資料台帳、発展学習、観察教材・投影をオンライン／オフライン検証。学習記録の不変性を確認。
- Chromium/WebKitの互換検証に新画面とオフライン経路を追加。
- 版番号・キャッシュ版をrc.73に更新。科学レビュー資料と公開配布物を分離。
## 実行結果（対象コミット固定）
- [総合CI 48985371422](https://github.com/Kou-no1/genso-no-hoshi/actions/runs/48985371422)：quality、Chromium、WebKit、release_candidate の4ジョブが成功。
- [配布検証 48985371384](https://github.com/Kou-no1/genso-no-hoshi/actions/runs/48985371384)：package 成功。live はスキップ（本番検証未実施）。
- [更新リハーサル 48985371403](https://github.com/Kou-no1/genso-no-hoshi/actions/runs/48985371403)：rc.8、rc.64 両ジョブ成功。
- 総合CI成果物：genso-ui-qa 16621536419、genso-science-review 16621402262、genso-compat-chromium 16621362121、genso-compat-webkit 16621352391、genso-release-candidate 16620889727。存在と有効期限を確認。画像/PDFの目視完了とは扱わない。

## 判定
- [x] rc.73コミット 48b691f6350121435b204e24a671f248999e13c7 で全CI合格。
- [ ] 新しい画面証跡とPDFを目視確認。
- [ ] 物理端末・実物印刷・児童の初見理解・科学専門家レビュー。
- [ ] 本番反映承認、反映後のPagesデプロイ、独立HTTPS検証。
既存本番・実利用者データは変更しない。CIは実機・監修を代替しない。正式版表記への変更は行わない。
