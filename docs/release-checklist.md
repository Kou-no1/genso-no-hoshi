# 正式公開前チェックリスト — v1.0.0-rc.9
## 確認済みの基盤
- 118元素の図鑑・周期表、35調査地点、472研究クイズ、120塔問題、7研究室、教材5種・投影4種。
- 30枚の出典確認済み写真、7世界と博物館の8生成背景。実物・概念画・模式図を区別。
- 同一オリジンの学習記録・バックアップ。外部サービスへの学習記録送信なし。
- rc.8（e2b25a1275cb553b2509fd799240caacb62f7a6a）は84テスト、全4CIジョブ、241表示検証、WebKit互換性170表示検証、印刷・オフライン・88ファイルの配布ZIP生成に合格。Actions run 47798777518。
## 正式公開前に必要
- [ ] 最新コミットで自動テスト・ブラウザー検証が緑。
- [ ] 最新の画面画像を目視し、文字欠け・写真帰属・主要操作を確認。
- [ ] iPhone Safari、iPad Safari、Android Chromeでホーム画面追加、オフライン、更新、バックアップ復元、回転、印刷を確認。
- [ ] 科学専門家が118元素の記述・問題文・代表値と出典の範囲をレビュー。
- [ ] GitHub Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save。
- [ ] 公開後に公開URLの本体・guide/・相対リンク・HTTPS・Service Workerのスコープを確認。
- [ ] 公開候補表記を正式版に変更し、リリースノートとタグを作る。
## 注意
GitHub Pagesは2026-12-08確認時点で未有効。公開URLが実際に応答するまでは公開済みと表記しない。アプリ本体と紹介ページは同じリポジトリ内の相対リンクで結ばれる。個人の学習記録を外部送信しないが、ホスティング事業者のアクセスログ等は別途サービスのポリシーに従う。専門家監修の完了を表明しない。

rc.4ではWebKit/Chromiumのタッチ・縦横画面・GitHub Pages相当のサブパス・保存競合とオフラインの互換テストを追加。実行結果はActionsを参照。Linux上のエンジン検証を物理端末試験と区別する。

rc.4のCIで77通常テスト、235表示チェック、WebKit/Chromium各166表示チェックと各10オフライン経路が成功。rc.5では横向き画面と画像読み込み後の証跡を再確認する。

## rc.6 配布と科学レビュー
- CIの `genso-release-candidate` は公開用の静的ファイルとSHA-256台帳。`genso-science-review` は118元素・627問・研究所のレビューCSV。全CI合格後に生成する。
- 公開元は `main / (root)` で設定できる。別のホスティングへは `genso-site.zip` を展開した中身をHTTPS配信する。ローカルファイル直開きは不可。
- 公開候補版の想定URL: https://kou-no1.github.io/genso-no-hoshi/ （Pages有効化・応答確認前は公開済みと扱わない）。紹介ページは `guide/`。実機の操作・オフライン・バックアップ・印刷を確認し、科学レビュー資料を確認したうえで正式版へ進む。

## 公開後のチェック
`npm run build:release` → `npm run qa:production -- https://kou-no1.github.io/genso-no-hoshi/` で本番の静的ファイルを検証（.nojekyllはホスト側の設定ファイルなので照合対象外）。成功はファイル一致の意味で、実機や専門家監修を代替しない。物性の比較除外・用語解説はrc.7で更新。

## 配布ZIP・公開先のワンクリック検査
`Release package and live site verification` ワークフローを追加。配布ZIPを展開し、ファイル台帳の全件一致と、GitHub Pages相当のサブパスでブラウザーを検査する。実際の公開先の検査はPages有効化後、Actions → Release package and live site verification → Run workflow（main、verify_liveを有効）で実行する。公開先の全対象バイトの照合、Service Workerのスコープ、図鑑・学習・紹介ページ・オフラインを新規ブラウザーコンテキストで確認する。公開設定を変更するワークフローではない。rc.8のアプリ実行ファイルは変更していない。

## rc.9検証ブランチ
2026-12-08マスターv2.3のホーム改善をreview/master-v23-ctaで実施。既存公開rc.8・保存形式・教材・URLは変更しない。最新版の回帰テスト、CTA実測、目視、実機と児童の初見理解は区別し、承認後に本番へ反映。
