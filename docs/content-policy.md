# 内容・画像ポリシー
- IUPAC https://iupac.org/what-we-do/periodic-table-of-elements/ 、PubChem https://pubchem.ncbi.nlm.nih.gov/periodic-table/ を参照先とする。
- Phase 1: 118元素の記号・名称・位置、教育用分類・状態、主要元素の短い解説と4フィールド12問。全元素の数値物性・詳細文章は未収録。個別の性質は公開前に再監修する。
- 57–71 / 89–103は下段に表示し、族は系列表示とする。超重元素の族による分類は学習用の便宜的分類であり、観測済みの性質を断定しない。
- 常温付近は概ね20–25°C、標準的な圧力の単体。アスタチン・フランシウム・104番以降はこの版では未確定・推定を含むと明記。
- 単体と化合物・混合物を区別。実物と生成科学イラスト、模式図、想像図を区別する。
- 人工元素の架空標本を写真として表示しない。危険元素を採集・実験させない。
- 写真は商用可否、著作者、出典URL、ライセンス、改変条件を個別記録し、審査済みの素材だけをアプリ内に保存する。外部画像の直リンクは避ける。
- 現在のhero.svg・mark.svgは抽象的な自作SVGであり、GPT Images生成写真ではない。
- 今後の画像台帳：elementId、assetPath、kind(photo/scientific-illustration/diagram/concept)、sourceUrl、author、license、reviewStatus、caption、alt、credit。WebPサムネイルと高精細閲覧用の2サイズ。

## v0.2.0
- 数値はPubChem periodic-table CSV（https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV）に由来するOpen-Apps-Studio/periodic-table/data-sources/pubchem.csvのスナップショットを使用。最新の公式値・個別条件は原資料で確認する。電子殻数は同リポジトリのelements.jsonから総電子数が原子番号に一致する配列を採用。
- 30件の画像台帳は同リポジトリの個別画像メタデータに基づく。原資料・著作者・ライセンスを表示。出典の個別条件を優先する。CC BY-SA画像を変換した場合もその画像に同じライセンスを維持。
- 鉄隕石は純鉄ではない。発光・液化した状態は常温の気体の色ではない。
- 写真参照カタログ先行。ローカルファイルがなければ外部原画像を暫定表示。個別の目視・寸法・画像バイトの検証は別工程。ローカル化スクリプトで解像度・SHA256を記録。
- 原子量は資料上の代表値。放射性元素は代表同位体の参考値を含む。融点・沸点・密度は条件依存。炭素・ヘリウムの相変化は一般的な数値比較に適さない。

## v0.3.0
- 全118元素に日本語学習用の用途・観察ポイント・発見の物語を用意。執筆した要約であり専門家監修前。参照先: IUPAC周期表、PubChem個別元素ページ、Royal Society of Chemistry周期表（https://www.rsc.org/periodic-table）。
- 原子量比較ではCIAAW標準原子量表（https://ciaaw.org/atomic-weights.htm）の区分を使用。Bi、Th、Pa、Uは安定同位体がなくても標準原子量がある。Tc、Pm、Po〜Ac、Np以降は比較の原子量値を対象外とする。元の資料値は個別図鑑に別ラベルで残す。
- 融点・沸点は℃へ換算。条件依存・未確定の炭素、ヘリウム（融点）、At、Fr、104番以降の一部物性は比較から除外。密度は資料値で気体・固体・液体の測定条件を同一とみなさない。
- 超重元素に架空の外観や未確認の一般用途を記載しない。写真のローカル化と個別目視審査は未完了。
