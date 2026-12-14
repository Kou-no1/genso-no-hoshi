# rc.78 release gate — 2026-12-14
Validated source: a7610a9dbc7e0e3478eefa5ad613053b7980bb78
CI: https://github.com/Kou-no1/genso-no-hoshi/actions/runs/49106737452
All four jobs passed: quality, Chromium, WebKit, release candidate.
Artifacts (existence checked, contents not visually reviewed):
- genso-compat-chromium — 16673600312 (expired: false)
- genso-release-candidate — 16673521434 (expired: false)
- genso-compat-webkit — 16673237322 (expired: false)
- genso-science-review — 16672843455 (expired: false)
- genso-ui-qa — 16672549379 (expired: false)

## 実機確認手順（未実施）
- Chromebook / iPad / Android / PC: 初回起動、分子8種、結晶5種、層抽出、原子・イオン、投影を順に確認。
- 低負荷と標準を比較。回転・拡大の応答、初回表示秒数、端末・OS・ブラウザーを記録。目標30fps、初回2秒以内は実測前の目標。
- 機内モードで再起動し、3Dと2D代替を確認。WebGL非対応時も問題を解けること。
- キーボードで開閉、回転、選択、フォーカス復帰。タッチでスクロールと模型操作を確認。
- 原子ワークと周期表のA4実物印刷、余白・文字・解答分離を確認。
- 科学監修: 電子殻の概念模型、結晶の有限範囲と境界重み、理想硬球と実測の区別、分子の結合角と模型の限界。
- 旧版移行と配布検証は以前のrc.78コミットで成功。最終ソースでの独立移行再検証は未確認。
- 本番反映は承認後。mainの変更なし。公開後HTTPS・PWA更新確認を別途実施。
