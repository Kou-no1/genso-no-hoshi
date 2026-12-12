// Additional exhibit text checked against the cited institutions on 2026-12-12.
// Dates describe the event in `kind`; they are not interchangeable discovery dates.
const rsc=(z,name)=>["RSC 元素資料",`https://periodic-table.rsc.org/element/${z}/${name}`];
const berkeley=["Berkeley Lab 元素発見の記録","https://periodictable.lbl.gov/about"];
const gsi=["GSI 元素発見の記録","https://www.gsi.de/en/researchaccelerators/research_an_overview/new_elements"];
const names1997=["IUPAC 101〜109番元素の正式名称","https://publications.iupac.org/news/archives/1997/august97.html"];
const names2012=["IUPAC 114・116番元素の正式命名","https://publications.iupac.org/pac/84/7/1669/index.html"];
const cooperation2012=["IUPAC 共同研究と名前の由来","https://media.iupac.org/publications/ci/2012/3404/iw1_periodic_table.html"];

export const additionalArchiveFacts={
 84:{
  title:"鉱石の中の小さな手がかり",
  text:"1898年、マリー・キュリーとピエール・キュリーは、ウランの鉱石に含まれる新しい元素を見いだした。放射線を調べることが、目で見分けにくい物質を探す手がかりになった。",
  kind:"発見の報告",date:"1898年",
  sources:[rsc(84,"polonium"),["ベクレル ノーベル賞講演（英語PDF）","https://www.nobelprize.org/uploads/2018/06/becquerel-lecture.pdf"]]
 },
 85:{
  title:"85番元素を実験で確かめる",
  text:"1940年、カリフォルニア大学の研究者たちが、実験でつくった85番元素を確認した。調べられる量がとても少なく、大きなかたまりの見た目が分かっているとは限らない。",
  kind:"実験による元素の確認",date:"1940年",
  sources:[rsc(85,"astatine"),berkeley]
 },
 88:{
  title:"光の線も発見の証拠に",
  text:"1898年、キュリー夫妻はウランの鉱石の研究からラジウムを発見した。物質が出す光を分けて調べると、新しい線が見つかり、新元素の手がかりになった。",
  kind:"発見と光の観測",date:"1898年",
  sources:[rsc(88,"radium"),["ベクレル ノーベル賞講演（英語PDF）","https://www.nobelprize.org/uploads/2018/06/becquerel-lecture.pdf"]]
 },
 89:{
  title:"別々の研究を照らし合わせる",
  text:"1899年にドビエルヌが新元素を報告し、その後ギーゼルもウランの鉱石から同じ元素を調べた。最初の報告をほかの研究と比べることも、発見を確かめる大切な仕事だ。",
  kind:"初期の発見報告",date:"1899年",
  sources:[rsc(89,"actinium")]
 },
 90:{
  title:"元素を見つけた後にも新発見",
  text:"1898年、シュミットとマリー・キュリーは、トリウムも放射線を出すことを調べた。これはトリウムという元素を初めて見つけた年ではなく、性質を確かめた研究の年だ。",
  kind:"放射能という性質の研究",date:"1898年",
  sources:[["ピエール・キュリー ノーベル賞講演（英語PDF）","https://www.nobelprize.org/uploads/2018/06/pierre-curie-lecture.pdf"],rsc(90,"thorium")]
 },
 91:{
  title:"同じ元素にも違う仲間がある",
  text:"1913年、ファヤンスとゲーリングは、ウランから生じる物質の中に91番元素の仲間を見つけた。後には、もっとゆっくり変化する別の同位体も調べられた。",
  kind:"短寿命の同位体の発見報告",date:"1913年",
  sources:[rsc(91,"protactinium")]
 },
 92:{
  title:"新元素の発見と金属の取り出し",
  text:"1789年、クラプロートは鉱石から新しい元素の存在を見いだした。金属そのものが取り出されたのは1841年で、元素の発見と単体を得ることには時間差があった。",
  kind:"元素の発見 → 金属単体の単離",date:"1789年 → 1841年",
  sources:[rsc(92,"uranium")]
 },
 93:{
  title:"ウランの次の席を確かめる",
  text:"1940年、バークレーのマクミランとアベルソンが93番元素を確認した。ウランより原子番号が大きい元素の研究が、ここから広がっていった。",
  kind:"実験による元素の確認",date:"1940年",
  sources:[rsc(93,"neptunium"),berkeley]
 },
 94:{
  title:"宇宙探査を支える熱",
  text:"1940年末につくられ、翌年に94番元素として確かめられた。仲間の一つであるプルトニウム238は、出す熱を電気に変えて宇宙探査機に使われる。すべての同位体が同じ用途をもつわけではない。",
  kind:"最初の合成 → 元素の確認",date:"1940年 → 1941年",
  sources:[rsc(94,"plutonium"),["NASA プルトニウム238と宇宙探査","https://science.nasa.gov/planetary-science/programs/radioisotope-power-systems/about-plutonium-238/"]]
 },
 95:{
  title:"煙を知らせる装置とのつながり",
  text:"1944年、シカゴの研究チームがアメリシウムをつくって確認した。煙を検知する装置の一部にはアメリシウムが利用されるが、すべての火災警報器に入っているわけではない。",
  kind:"研究による最初の合成",date:"1944年",
  sources:[rsc(95,"americium"),berkeley]
 },
 96:{
  title:"発見した年と知らせた年",
  text:"1944年に研究でつくられたキュリウムは、1945年に世の中へ公表された。発見した時期と、研究結果が広く知られた時期は同じとは限らない。",
  kind:"合成・確認 → 公表",date:"1944年 → 1945年",
  sources:[rsc(96,"curium"),berkeley]
 },
 97:{
  title:"目に見える量になる前の発見",
  text:"1949年、バークレーの研究チームがバークリウムを確認した。初めの発見から、目で確認できるほどの量が得られるまでには、さらに年月がかかった。",
  kind:"最初の合成と確認",date:"1949年",
  sources:[rsc(97,"berkelium"),berkeley]
 },
 98:{
  title:"わずかな原子から分かったこと",
  text:"1950年、バークレーでカリホルニウムがつくられた。得られた原子はわずかだったが、研究者は新しい元素だと確かめることができた。",
  kind:"実験による元素の確認",date:"1950年",
  sources:[rsc(98,"californium"),berkeley]
 },
 99:{
  title:"試料に残された元素の手がかり",
  text:"1952年の核実験で生じた物質の分析から、99番元素が見つかった。結果が公表されたのは1955年で、試料が生じた年と公表年は区別して記録される。",
  kind:"発見につながる試料 → 公表",date:"1952年 → 1955年",
  sources:[rsc(99,"einsteinium")]
 },
 101:{
  title:"原子を一つずつ確かめる",
  text:"1955年、バークレーの研究者たちは、17個の原子から新元素メンデレビウムを確認した。目に見える大きな標本がなくても、原子ごとの証拠を調べられる。",
  kind:"原子ごとの生成と確認",date:"1955年",
  sources:[["Berkeley Lab メンデレビウム発見の記録","https://newscenter.lbl.gov/2011/01/03/ghiorso-obit/"],rsc(101,"mendelevium")]
 },
 103:{
  title:"加速器の発明者にちなむ名前",
  text:"ローレンシウムの名前は、粒子を速く動かす装置サイクロトロンを発明したローレンスにちなむ。1997年のIUPACの決定では、すでに使われていたこの名前を保つことが確認された。",
  kind:"使われていた元素名の維持を確認",date:"1997年",
  sources:[names1997,rsc(103,"lawrencium")]
 },
 104:{
  title:"発見の議論と名前の決定",
  text:"104番元素の発見には、複数の研究チームによる議論があった。IUPACは1997年、正式名称をラザホージウム、記号をRfとする勧告を承認した。これは最初につくられた年ではない。",
  kind:"正式名称と記号の承認",date:"1997年",
  sources:[names1997,rsc(104,"rutherfordium")]
 },
 105:{
  title:"研究のまちにちなむ名前",
  text:"1997年、IUPACは105番元素の正式名称をドブニウム、記号をDbとする勧告を承認した。名前は、重い元素の研究に貢献したドゥブナの研究所にちなむ。",
  kind:"正式命名と名前の由来",date:"1997年",
  sources:[names1997,rsc(105,"dubnium")]
 },
 106:{
  title:"研究者の名前が周期表へ",
  text:"106番元素は1974年に確認され、1997年にシーボーギウムという名前が正式に決まった。元素の確認と、研究者シーボーグをたたえる命名は別の出来事だ。",
  kind:"元素の確認 → 正式命名",date:"1974年 → 1997年",
  sources:[["Berkeley Lab シーボーグの年表","https://www2.lbl.gov/Science-Articles/Archive/seaborg-timeline.html"],names1997]
 },
 107:{
  title:"ボーアにちなむ107番元素",
  text:"1981年、ドイツのGSIで107番元素の証拠が得られた。ボーリウムという名前は、原子の研究をしたニールス・ボーアにちなむ。",
  kind:"GSIでの実験による確認",date:"1981年",
  sources:[gsi,rsc(107,"bohrium")]
 },
 108:{
  title:"研究所のある州の名前から",
  text:"1984年、ドイツのGSIで108番元素が確認された。ハッシウムという名前は、研究所があるヘッセン州にちなむ。",
  kind:"GSIでの実験による確認",date:"1984年",
  sources:[gsi,rsc(108,"hassium")]
 },
 109:{
  title:"マイトナーの研究をたたえる",
  text:"1982年、ドイツのGSIで109番元素が確認された。マイトネリウムという名前は、核分裂の理解に貢献したリーゼ・マイトナーにちなむ。",
  kind:"GSIでの実験による確認",date:"1982年",
  sources:[gsi,rsc(109,"meitnerium")]
 },
 110:{
  title:"発見のまちが元素名に",
  text:"1994年、ドイツのGSIで110番元素が確認された。ダームスタチウムという名前は、研究所のあるダルムシュタットというまちにちなむ。",
  kind:"GSIでの実験による確認",date:"1994年",
  sources:[gsi,rsc(110,"darmstadtium")]
 },
 111:{
  title:"X線を見つけた人にちなむ",
  text:"1994年、ドイツのGSIで111番元素が確認された。レントゲニウムという名前は、X線を発見したレントゲンをたたえるものだ。",
  kind:"GSIでの実験による確認",date:"1994年",
  sources:[gsi,rsc(111,"roentgenium")]
 },
 112:{
  title:"天文学者の名をもつ元素",
  text:"1996年、ドイツのGSIで112番元素が確認された。コペルニシウムという名前は、天文学者コペルニクスにちなむ。",
  kind:"GSIでの実験による確認",date:"1996年",
  sources:[gsi,rsc(112,"copernicium")]
 },
 114:{
  title:"研究所への敬意を名前に",
  text:"114番元素は2011年に発見が認められ、2012年にフレロビウム、記号Flという名前が正式に決まった。名前は、重い元素を研究するフリョロフ核反応研究所にちなむ。",
  kind:"発見認定 → 正式命名",date:"2011年 → 2012年",
  sources:[names2012,cooperation2012]
 },
 116:{
  title:"国をこえた共同研究",
  text:"116番元素の発見には、ロシアと米国の研究所が協力した。2011年の発見認定を経て、2012年にリバモリウム、記号Lvと命名され、米国のローレンス・リバモア国立研究所にちなむ名前になった。",
  kind:"発見認定 → 正式命名",date:"2011年 → 2012年",
  sources:[names2012,cooperation2012]
 }
};
