// Recommendations, not a certified full curriculum. Routes reuse the existing application.
import {reactionTrainingSummary,trainingQuestions} from "./reaction-training.js";
import {passportSummary} from "./passport.js";
import {highStudyEntry} from "./high-school-study.js";
const coreCourseLevels=[
 {id:"e3",label:"小学3年",theme:"身の回りの物と重さ",tasks:[["compare","金属の重さをくらべる","同じ体積でも重さが違うことに気づく","lab/density","metal"],["atlas","身近な材料を調べる","鉄やアルミニウムを図鑑で見る","element/26","specimen"],["passport","元素探検に出発する","身近な20元素を集める（発展）","passport","passport"]]},
 {id:"e4",label:"小学4年",theme:"水と温度・三態",tasks:[["phase","水のすがたを変える","氷・水・水蒸気の粒子モデル（発展）","particles/phase","phase"],["temp","温度と状態を調べる","温度シミュレーターで変化を見る（発展）","lab/temperature","phase"],["atlas","酸素を調べる","身近な物質のひみつを図鑑で見る（発展）","element/8","specimen"]]},
 {id:"e5",label:"小学5年",theme:"物の溶け方",tasks:[["solution","砂糖が溶ける様子を見る","水と砂糖の重さをくらべる","particles/solution","solution"],["phase","水の変化を振り返る","固体・液体・気体を粒子で考える（発展）","particles/phase","phase"],["passport","身の回りの元素を探す","表示や資料から調べる（発展）","passport","passport"]]},
 {id:"e6",label:"小学6年",theme:"燃焼と水溶液",tasks:[["oxygen","酸素を調べる","燃焼と関係する元素を見る","element/8","specimen"],["indicator","水溶液の性質を調べる","BTBの色と酸性・中性・アルカリ性（pH計算は発展）","electro/ph","ph"],["carbon","炭素と酸素を考える","二酸化炭素の生成モデル（中学への発展）","reaction/carbon","reaction"],["solution","溶け方を振り返る","溶けても重さが変わらないモデル","particles/solution","solution"],["neutral","中和を粒子で考える","酸とアルカリのイオンモデル（中学への発展）","advanced/neutral","neutral"]],pending:"リトマス紙・気体の識別・金属と水溶液の専用モデルは準備中。"},
 {id:"j1",label:"中学1年",theme:"物質の性質・溶解・状態変化",tasks:[["phase","三態を粒子で説明する","水分子数が変わらないことを確認","particles/phase","phase"],["solution","溶解と濃度を考える","質量パーセント濃度と重さの保存","particles/solution","solution"],["temp","融点と沸点を調べる","温度で状態が変化する様子を見る","lab/temperature","phase"],["review","状態変化と溶解を復習する","5問で考え方を確かめる","chem-review/particle","review"],["density","密度をくらべる","同体積の金属の質量を比較","lab/density","metal"]]},
 {id:"j2",label:"中学2年",theme:"原子・分子と化学変化",tasks:[["atom","原子を組み立てる","陽子と元素の関係を調べる","lab/atom","atom"],["molecule","分子の原子数を数える","8種類の分子を組み立てる","lab/molecule","atom"],["geometry","分子を立体で観察する","8種類の分子を回転して形をくらべる（発展）","structure/water","geometry"],["reaction","反応式を完成させる","20式の係数を操作して原子数をそろえる","reaction/water","reaction"],["training","化学反応式を練習する","標準レベルの問題に挑戦","reaction-training/standard","training"]]},
 {id:"j3",label:"中学3年",theme:"化学変化とイオン",tasks:[["ion","電子を動かしてイオンをつくる","陽子と電子の数から電荷を考える","advanced/ion","ion"],["electrolyte","電離と溶解をくらべる","食塩・塩化カルシウム・砂糖の違い","advanced/electrolyte","electrolyte"],["neutral","酸とアルカリの中和を考える","水素イオンと水酸化物イオンの数を比べる","advanced/neutral","neutral"],["reaction","化学反応式を復習する","原子数の保存を確かめる","reaction-training/standard","training"],["cell","電池の電子移動を考える","酸化・還元の記号を追う","electro/cell","cell"],["split","電気分解の前後を数える","水の分解と原子数の保存","electro/split","split"],["ph","指示薬で水溶液の性質を考える","pHと色の対応（定量は発展）","electro/ph","ph"],["review","イオンを復習する","5問から理解を確かめる","chem-review/ion","review"]],pending:"電気分解の半反応・電池の電圧計算は準備中。"},
 {id:"high",label:"高校・学び直し",theme:"化学基礎・物質量と反応",tasks:[["mole","モルを粒子数・質量に換算する","5物質のモル質量とアボガドロ定数","advanced/mole","mole"],["geometry","分子の立体構造と極性を調べる","結合角・分子の形・極性をくらべる","structure/water","geometry"],["bonding","3種類の化学結合を比較する","共有結合・イオン結合・金属結合","structure/bonds","bonding"],["stoich","反応の量と余りを計算する","係数比・理論生成量・限界反応物","advanced/stoich","stoich"],["ion","イオンの電荷を復習する","電子を変えて電荷を確かめる","advanced/ion","ion"],["reaction","発展の反応式に挑戦する","酸化・総括式を練習","reaction-training/advanced","training"],["compare","元素の性質を比較する","2〜3元素の物性をくらべる","compare","metal"],["ph","pHとpOHの関係を考える","25℃の理想水溶液で濃度を近似","electro/ph","ph"],["cell","酸化と還元を対応させる","電子の収支・電池の原理","electro/cell","cell"],["review","化学の総合問題に挑戦する","8分野40問・間違えた問題の復習","chem-review","review"]],pending:"弱酸・弱塩基の平衡、電位・電気量の定量計算は準備中。"}
];
// Supplemental museum explorations are optional, not new certified curriculum units.
export const courseExtensions={
 e3:[["museum-materials","金属の標本を見くらべる","色・形・光沢の観察。写真だけで重さを判断しない。","gallery/materials","specimen"],["museum-everyday","道具に使われる材料を探す","建物の部位に関わる材料を調べる。元素は発展学習。","gallery/everyday/building","everyday"]],
 e4:[["museum-conditions","いろいろな状態の標本を見る","撮影時の条件と常温付近の状態を区別する。","gallery/conditions","phase"],["museum-water","からだと水のつながり","体内の水の資料を読み、水分子の考え方に触れる。","gallery/everyday/body/water","everyday"]],
 e5:[["museum-forms","材料の形を調べる","身近な材料がどんな形で存在するか考える。","gallery/everyday/forms","everyday"],["museum-elements","写真から元素を見つける","身近な15部位の発見ミッション（発展）。","gallery/everyday/mission","specimen"]],
 e6:[["museum-forms","単体・化合物の違いに触れる","存在する形の15問。中学校につながる発展。","gallery/everyday/forms","everyday"],["museum-relations","炭素の仲間を調べる","同じ族・周期・仲間を区別する発展学習。","gallery/relations/6","relations"]],
 j1:[["museum-compare","標本と物性の資料を比較する","鉄・銅・金の写真と密度の資料値を比べる。","gallery/compare/26-29-79","metal"],["museum-forms","材料の存在する形を考える","元素と物質を区別する15問。","gallery/everyday/forms","everyday"]],
 j2:[["museum-relations","周期表のつながりを調べる","族・周期・仲間を比較して元素の位置を確かめる。","gallery/relations/8","relations"],["museum-evidence","写真だけでは分からない元素を学ぶ","発見の資料と原子番号・陽子数を確認する。","gallery/evidence/113","atom"]],
 j3:[["museum-battery","充電池の材料とイオンを調べる","充電池の展示で元素の存在形態を確かめる。","gallery/everyday/battery","cell"],["museum-ions","電子配置と電荷を確かめる","電子数・電荷と等電子配置の関係（発展）。","gallery/ion-config","ion"]],
 high:[["museum-trends","周期表の規則性を資料で確かめる","共有結合半径・電気陰性度・イオン化エネルギーの比較。","gallery/trends","relations"],["museum-crystal","結晶の計算を図解ワークで確かめる","問題と解答を分けて使う印刷見本。","gallery/crystal-workbook","paper"]]
};
export const courseLevels=coreCourseLevels.map(c=>({...c,coreTaskCount:c.tasks.length,tasks:[...c.tasks,...courseExtensions[c.id]]}));
export function courseTaskCounts(grade){const c=courseFor(grade);return c?{core:c.coreTaskCount,extension:c.tasks.length-c.coreTaskCount,total:c.tasks.length}:null;}
const sourceElementary="https://www.mext.go.jp/content/20211020-mxt_kyoiku02-100002607_05.pdf";
const sourceMiddle="https://www.mext.go.jp/content/20230522-mxt_kyoikujinzai02-000033060_04.pdf";
const sourceHigh="https://www.mext.go.jp/content/20230522-mxt_kyoikujinzai02-000033060_05.pdf";
export const curriculumSources=[sourceElementary,sourceMiddle,sourceHigh];
export const courseFor=id=>courseLevels.find(x=>x.id===id)||null;
const art={metal:"Fe · Al",specimen:"O · Fe",passport:"H · C · O",phase:"氷 → 水 → 気体",solution:"水 ＋ 砂糖",reaction:"H₂ → H₂O",atom:"H · O",training:"□ → ✓",crystal:"Na⁺ · Cl⁻",ion:"Na → Na⁺",electrolyte:"Na⁺ · Cl⁻",neutral:"H⁺ + OH⁻",mole:"1 mol",stoich:"2 : 1 : 2",ph:"黄・緑・青",cell:"Zn → e⁻ → Cu",split:"H₂O → H₂",geometry:"H₂O · 3D",bonding:"Na⁺ · Cl⁻",review:"40問 · ✓",everyday:"くらし · 元素",relations:"族 · 周期",paper:"A4 · 図解"};
export const courseNavigationKey="manabitane.genso.course-nav.v1";
export const emptyCourseChoice=()=>({version:1,grade:null,unit:null});
export function courseUnit(grade,unit){const c=courseFor(grade);return c?.tasks.find(t=>t[0]===unit)||null;}
export function normalizeCourseChoice(raw){
 if(!raw||raw.version!==1||!courseFor(raw.grade))return emptyCourseChoice();
 return {version:1,grade:raw.grade,unit:courseUnit(raw.grade,raw.unit)?raw.unit:null};
}
// Isolated optional navigation preferences. Never reads or mutates the v4 progress key.
export function createCourseNavigation(storage){
 let choice=emptyCourseChoice(),status="ready";
 function read(){
  try{const raw=storage.getItem(courseNavigationKey);if(raw===null)return {choice:emptyCourseChoice(),status:"ready"};
   let parsed;try{parsed=JSON.parse(raw)}catch{return {choice:emptyCourseChoice(),status:"unreadable"}}
   if(!parsed||parsed.version!==1||!courseFor(parsed.grade)||parsed.unit!==null&&!courseUnit(parsed.grade,parsed.unit))return {choice:emptyCourseChoice(),status:"unreadable"};
   return {choice:normalizeCourseChoice(parsed),status:"ready"};
  }catch{return {choice:emptyCourseChoice(),status:"unavailable"}}
 }
 function refresh(){const result=read();if(result.status==="ready"&&(status==="ready"||result.choice.grade!==null))choice=result.choice;status=result.status;return choice;}
 refresh();
 function write(next){
  // Preserve unreadable bytes until the user explicitly clears this preference.
  const current=read();choice=next;status=current.status;if(status!=="ready")return false;
  try{const raw=JSON.stringify(next);storage.setItem(courseNavigationKey,raw);if(storage.getItem(courseNavigationKey)!==raw)throw Error("write not retained");status="ready";return true}catch{status="unavailable";return false}
 }
 return {get choice(){return choice},get status(){return status},refresh,
  selectGrade(grade){if(!courseFor(grade))return false;const old=read();const previous=old.status==="ready"?old.choice:choice;return write({version:1,grade,unit:previous.grade===grade?previous.unit:null})},
  selectUnit(grade,unit){if(!courseUnit(grade,unit))return false;return write({version:1,grade,unit})},
  clear(){choice=emptyCourseChoice();try{storage.removeItem(courseNavigationKey);if(storage.getItem(courseNavigationKey)!==null)throw Error("clear not retained");status="ready";return true}catch{status="unavailable";return false}}
 };
}
export function courseEvidence(task,data={}){
 const route=task[3],parts=route.split("/"),[page,id]=parts;
 if(page==="element"){const found=Array.isArray(data.found)&&data.found.includes(Number(id));return {known:found,label:found?"カード登録済み":"カード未登録"}}
 if(page==="lab"){const done=Array.isArray(data.labDone)&&data.labDone.includes(id);return {known:done,label:done?"観察記録あり":"観察記録なし"}}
 if(page==="reaction"&&id){const done=Array.isArray(data.reaction?.balanced)&&data.reaction.balanced.includes(id);return {known:done,label:done?"反応式クリア済み":"式のクリア記録なし"}}
 if(page==="reaction-training"){
  const level={intro:"入門",standard:"標準",advanced:"発展"}[id],qs=trainingQuestions.filter(q=>!level||q.level===level),answers=data.reaction?.answers||{};
  const correct=qs.filter(q=>answers[q.id]?.correct>0).length,review=qs.filter(q=>answers[q.id]?.needsReview===true).length;
  return {known:correct===qs.length&&!review,label:"正解済み "+correct+" / "+qs.length+(review?" · 復習 "+review+"題":"")};
 }
 if(page==="passport"){const p=passportSummary(data);return {known:p.registered===p.total,label:"カード登録 "+p.registered+" / "+p.total}}
 return {known:false,label:"このモデルの達成記録は未計測"};
}
export function courseRecommendation(grade,choice,data){
 const c=courseFor(grade);if(!c)return null;const selected=choice?.grade===grade?courseUnit(grade,choice.unit):null;
 if(selected)return {task:selected,reason:"前に選んだ題材をもう一度開けます。"};
 const core=c.tasks.slice(0,c.coreTaskCount);const task=core.find(t=>!courseEvidence(t,data).known)||core[0];
 return {task,reason:"選んだ学年の学習順と、この端末の記録を参考にしたおすすめ。"};
}
export function courseEntry(){return '<a class="course-home-link" href="#course"><span aria-hidden="true">▤</span> 学年から選ぶ ›</a>'}
export function courseResume(choice,data){
 const c=courseFor(choice?.grade);if(!c)return "";
 const rec=courseRecommendation(c.id,choice,data),t=rec.task,selected=choice.unit===t[0];
 return '<div class="course-resume"><a class="course-resume-link" href="#'+(selected?t[3]:"course/"+c.id)+'" '+(selected?'data-course-grade="'+c.id+'" data-course-unit="'+t[0]+'"':"")+'><span class="course-resume-mark" aria-hidden="true">▶</span><span><small>'+c.label+'向け · '+(selected?"前に選んだ題材":"きょうのおすすめ")+'</small><strong>'+t[1]+'</strong><small>'+(selected?"この題材の入口を開く（操作状態の再開ではありません）":"学年コースで学ぶ内容を確認")+'</small></span><b aria-hidden="true">›</b></a></div>';
}
const scenes=[
 ["e3","同じ大きさでも重さが違う","Fe · Al"],["e4","氷・水・水蒸気を調べる","氷 → 水"],["e5","水に物が溶けるところを見る","水 ＋ 砂糖"],["e6","物が燃える仕組みを調べる","C · O₂"],["j1","物質の性質や濃度を調べる","質量 · 体積"],["j2","原子・分子や反応式を学ぶ","H₂O · CO₂"],["j3","イオン・中和を学ぶ","Na⁺ · Cl⁻"],["high","molや反応の量を計算する","1 mol"]
];
function sceneChooser(){return '<section class="course-selected"><h2>どんなことを勉強している？</h2><p>教科書の単元名が分からなくても、場面から近いコースを探せるよ。学年は決めつけません。</p><div class="course-task-grid">'+scenes.map(([id,title,preview])=>'<a class="course-scene course-task" href="#course/'+id+'"><span class="course-art" aria-hidden="true">'+preview+'</span><span><strong>'+title+'</strong><span>'+courseFor(id).label+'向けの関連コースを見る</span></span><b aria-hidden="true">›</b></a>').join("")+'</div></section>'}
export function coursePage(id,data,choice=emptyCourseChoice(),status="ready"){
 const c=courseFor(id),chem=reactionTrainingSummary(data?.reaction),rec=c?courseRecommendation(c.id,choice,data):null,remembered=courseFor(choice?.grade);
 const chooser='<div class="course-grade-grid" aria-label="学年を選ぶ">'+courseLevels.map(x=>'<a class="course-grade" data-course-grade="'+x.id+'" href="#course/'+x.id+'" '+(x.id===id?'aria-current="page"':"")+'><strong>'+x.label+'</strong><span>'+x.theme+'</span><span class="course-count">'+x.coreTaskCount+'題材 ＋ 発展'+(x.tasks.length-x.coreTaskCount)+'題材</span><small>'+(x.id===id?"✓ 選択中":x.id===choice.grade?"前回選んだ学年":"コースを見る ›")+'</small></a>').join("")+'</div>';
 const renderTask=(t,i)=>{const [unit,title,detail,route,kind]=t,evidence=courseEvidence(t,data),recommended=t===rec.task,extension=i>=c.coreTaskCount;return '<a class="course-task '+(recommended?"recommended":"")+'" href="#'+route+'" data-course-grade="'+c.id+'" data-course-unit="'+unit+'"><span class="course-art" aria-hidden="true">'+art[kind]+'</span><span><small>'+(extension?"発展 "+(i-c.coreTaskCount+1):"STEP "+(i+1))+(recommended?" · おすすめ":"")+'</small><strong>'+title+'</strong><span>'+detail+'</span><small class="course-evidence">'+evidence.label+'</small></span><b aria-hidden="true">›</b></a>';};
 const taskList=c?'<section class="course-selected"><h2>'+c.label+'：'+c.theme+'</h2><p>今、学校で学んでいることを選ぼう。上から順に学んでも、気になる題材から始めても大丈夫。</p><div class="course-recommend"><strong>まずは：'+rec.task[1]+'</strong><p>'+rec.reason+'</p></div><h3 class="course-part-heading">おすすめの関連学習（'+c.coreTaskCount+'題材）</h3><div class="course-task-grid">'+c.tasks.slice(0,c.coreTaskCount).map(renderTask).join("")+'</div><section class="course-extensions" aria-label="発展学習"><h3>博物館で広げる発展学習（'+(c.tasks.length-c.coreTaskCount)+'題材）</h3><p>興味があるときに自由に選ぶ追加の題材です。学校の必修単元や学習達成の認定ではありません。</p><div class="course-task-grid">'+c.tasks.slice(c.coreTaskCount).map((t,i)=>renderTask(t,i+c.coreTaskCount)).join("")+'</div></section>'+(c.pending?'<p class="course-pending">'+c.pending+'</p>':"")+'</section>':id==="find"?sceneChooser():'<p class="course-help">自分の学年を選ぶと、おすすめの学習順が出てくるよ。学年を決めなくても自由に学べます。</p>';
 const settings='<section class="panel prose course-preferences"><h2>学年・単元の設定</h2><p>'+(remembered?"前に選んだ学年： "+remembered.label+(choice.unit?" ／ "+courseUnit(choice.grade,choice.unit)[1]:""):"学年・単元の設定はまだありません。")+'</p><p class="muted">学年・最後に選んだ題材だけを、この端末の学習記録とは別の設定に保存します。名前などは不要です。共用端末では使う人が変わるときに解除できます。バックアップの学習記録には含めません。</p>'+(status!=="ready"?'<p class="course-pending" role="status">設定を保存できないか、以前の設定を読み取れません。この画面では選べます。必要なら設定だけを解除してください。</p>':"")+'<button type="button" class="btn" data-course-clear>学年・単元の設定だけ解除する</button></section>';
 return '<div class="backrow"><a class="btn back" href="#home">ホームへ戻る</a><a class="btn back" href="#lab">研究所へ</a></div><section class="rx-hero"><div class="eyebrow">SCIENCE LEARNING PATH</div><h1>学年から学ぶ</h1><p>いまの学年や、学校で学んでいることに合わせて選ぼう。</p><p class="course-caption">学年は目安。興味や理解に合わせて自由に選べます。</p></section>'+(id==="high"?highStudyEntry():"")+(c||id==="find"?taskList:"")+'<div class="course-purpose"><a class="rx-filter" href="#course/find" '+(id==="find"?'aria-current="page"':"")+'>単元名が分からない</a><a class="rx-filter" href="#home">学年を選ばず学ぶ</a><a class="rx-filter" href="#reaction-training/review">苦手を復習する</a></div><h2>'+(c||id==="find"?"別の学年を選ぶ":"学年を選ぶ")+'</h2>'+chooser+(!c&&id!=="find"?taskList:"")+'<section class="panel prose"><h2>学習記録を確認</h2><p>反応式 '+chem.balanced+' / 20、練習 '+chem.mastered+' / 60、復習 '+chem.review+'題。学年を変えても記録は消えません。</p><p class="muted">観察記録や正解済みの問題数を表示し、操作モデルを開いただけでは達成としません。文部科学省の理科の単元構成を参考にしたおすすめコースです。全単元対応や学年配当の認定を意味しません。小学校の原子・分子は発展的なモデルです。</p><p>参考：'+curriculumSources.map((url,i)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+["小学校","中学校","高等学校"][i]+' 学習指導要領解説 理科</a>').join(" ／ ")+'</p></section>'+settings;
}
