# 概念画2枚の登録引継ぎ

**2026-12-12 更新:** 下記パックの2枚は rc.61 で登録済み。登録結果は [rc.61 の記録](everyday-art-rc61.md) を参照。以下は登録前の引継ぎ記録として保持する。

回収済み素材パック genso-rc58-concept-art.zip の内容を確認済み。下記は原本の代わりになるものではなく、登録前に照合する期待値。

| ID | 寸法 | PNG SHA256 | WebP SHA256 | WebP bytes |
|---|---|---|---|---:|
| phone | 1536×1024 | 06674d325fec029d3b5671dc36db2b5f9d8fae658847aa96864e53d80cb6e2cc | 382e780e070938eab89b9a0a38831b887afe4f844e3ea959affabf9afbd56316 | 365314 |
| battery | 1536×1024 | 0744a2b19a5d66bd8530989873f7b167b19f5cb95c6eb537b57dce8c6d6a3e13 | 7cf37da0f666c0022ecf60f093f23f3e7295ba39f772e29f2887372ce999f02f | 456228 |

画像実ファイルは現在のGitHub接続から転送できないため未登録。ZIPを展開し、開発ブランチの作業ディレクトリで `node scripts/register-everyday-art.mjs --batch /path/to/manifest.json --approve-concept --dry-run` を実行して確認後、dry-runを外す。登録後にテスト、画像読み込み、320px・横向き・オフライン、公開用ビルドを検証する。生成概念画は実物写真・製品の正確な構造図と区別する。登録ツールは勝手にpushしない。
