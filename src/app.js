import {mountHeroMedia} from "./hero-media.js";
import {mountMoleculeThree} from "./molecule-three.js";
import {mountCrystalThree} from "./crystal-three.js";
import {atomThreeState,atomThreeAct,atomThreePage,atomThreeEntry,mountAtomThree} from "./atom-three.js";
import {sectionState,sectionAct,sectionData,crystalSectionPage} from "./crystal-section.js";
import {hubGroupId} from "./lab-hub.js";
import {newReviewState,reviewAction,crossReviewPage,crossReviewEntry,reviewWorksheet,reviewTopics} from "./chemistry-review.js";
import {newGeometryState,geometryAction,geometryPage,geometryEntry,structureById} from "./molecular-geometry.js";
import {newElectroState,electroAction,electroPage,electroEntry} from "./electrochemistry.js";
import {newAdvancedState,advancedAction,advancedPage,advancedEntry} from "./advanced-chemistry.js";
import {newParticleState,particleAction,particlePage,particleEntry} from "./particle-model.js";
import {coursePage,courseEntry,createCourseNavigation,courseNavigationKey} from "./grade-course.js";
import {newTrainingState,trainingAction,trainingPage,trainingEntry,reactionTrainingSummary} from "./reaction-training.js";
import {newReactionState,reactionAction,reactionPage} from "./reaction.js";
import {passportNotebookPage} from "./passport-notebook.js";
import {passportEntry,passportPage} from "./passport.js";
import {formatStandardWeight} from "./atomic-weights.js";
import {guidePage,beginnerStrip} from "./guide-ui.js";
import {discoveryReward,studyReward,labReward} from "./journey.js";
import {journeyNext,journeyAlbum,journeyReward} from "./journey-ui.js";
import {fieldArtSource,fieldArtKind} from "./field-art.js";
import {uiIcon,uiNavigation,uiHome,uiMobileNavigation,uiMorePage} from "./ui-shell.js";
import {makeBackup,parseBackup,backupMaxBytes} from "./backup.js";
import {initPwa,canInstall,hasUpdate,offlineReady,requestInstall,requestUpdate,pwaStatus,prepareOffline} from "./pwa.js";
import {classInitial,classAct} from "./classroom-engine.js";
import {classroomPage,classPreview,classCustomResults,projectionPage} from "./classroom-ui.js";
import {towerQuestion,recordTower,towerProgress} from "./tower-engine.js";
import {towerMenu,towerFloorPage,towerReviewPage,towerLogPage} from "./tower-ui.js";
import {labIds,newLabState,applyLabAction} from "./lab-engine.js";
import {labPage,labStage,labResult,labLiveResult} from "./lab-ui.js";
import {fieldWorlds,fieldById,fieldMissionById,legacyFieldMap} from "./field-data.js";
import {fieldRecord,inspectField,answerField,fieldProgress,adventureSummary} from "./field-engine.js";
import {stages,levelOf,questionFor,allowedStudy,recordStudy,reviewQueue,studySummary,achievements,earnedAchievements} from "./study.js";
import {extraResearch} from "./research-extra.js";
import {metrics,colors,metricValue,metricBand,formatMetric,normalizeComparison,toggleComparison,noStandardWeight,propertyReference,bulkPropertyNote} from "./compare.js";
import {properties,research,toCelsius} from "./atlas-data.js";
import {verifiedPhotos as photoCatalog,supplementalPhotos} from "./verified-photos.js";
import {relationsPage,explicitComparison} from "./element-relations.js";
import {searchAtlasElements,specimenGallery,specimenComparePage,parseSpecimenSelection,specimenSelectionKey,toggleSpecimenSelection} from "./specimen-gallery.js";
import {photoDetectivePage,photoDetectiveState,photoDetectiveAct} from "./photo-detective.js";
let specimenDetective=photoDetectiveState();
import {everydayEntry,everydayPage,everydayUseEntry} from "./everyday-museum.js";
import {everydayMissionPage,everydayMissionState,everydayMissionAct,everydayMissionProgress} from "./everyday-mission.js";
let everydayMission=everydayMissionState(),everydayForms=everydayMissionState();
import {discoveryEntry,discoveryPage,discoveryAnswer} from "./discovery-museum.js";
import {spectrumEntry,spectrumPage,spectrumState,spectrumAct,spectrumCase} from "./spectrum-detective.js";
import {predictionEntry,predictionPage,predictionState,predictionAct,predictionCase} from "./prediction-lab.js";
import {trendEntry,trendPage,trendState,trendAct} from "./periodic-trends.js";
import {atlasEvidenceEntry,elementEvidencePanel,evidenceCatalogPage,evidenceCatalogEntry} from "./atlas-evidence.js";
import {archivePage,archiveEntry} from "./evidence-archive.js";
import {specimenCandidatePage,specimenCandidateEntry} from "./specimen-candidates.js";
import {ionConfigurationEntry,ionConfigurationPage,ionConfigurationState,ionConfigurationAct} from "./ion-configuration.js";
import {bondLabEntry,bondLabPage,bondLabState,bondLabAct} from "./bond-lab.js";
import {crystalMuseumEntry,crystalMuseumPage,crystalState,crystalAct,crystalModel} from "./crystal-museum.js";
import {densityEntry,densityPage,densityState,densityAct} from "./crystal-density.js";
import {packingEntry,packingPage,packingState,packingAct} from "./crystal-packing.js";
import {highStudyPage,highStudyEntry,crystalWorkbookEntry} from "./high-school-study.js";
import {crystalWorkbookPage} from "./crystal-workbook.js";
let packingStudy=packingState();
let crystalDensityStudy=densityState();
let crystalStudy=crystalState(),sectionStudy=sectionState(),activeSectionRoute=null,atomThreeStudy=atomThreeState(),activeAtomThreeRoute=null;
let bondStudy=bondLabState();
let ionConfiguration=ionConfigurationState();
let periodicTrend=trendState(),activeTrendRoute=null;
let periodicPrediction=predictionState();
let detectiveState=spectrumState();
import {elements,byZ,rows,families,searchElements,worlds} from "./elements.js";
import {discover,progressKey} from "./storage.js";
import {createProgressSession,progressWarnings} from "./progress-session.js";
let storage;try{storage=localStorage}catch{}
const progressSession=createProgressSession(storage);
const courseNavigation=createCourseNavigation(storage);
let data=progressSession.data,query="",family="all",state="all",finderPeriod="all",finderPhoto="all",view=innerWidth<760?"cards":"table",mode="family";
const allResearch={...research,...extraResearch};
let comparison=[6,14],compareQuery="",compareMetric="mass",lastComparePreset=null;
const featuredIds=Object.keys(photoCatalog).map(Number).sort((a,b)=>a-b);
const photoCount=featuredIds.length+Object.keys(supplementalPhotos).length;
let labState=newLabState(),towerOutcome=null,reactionState=newReactionState(data.reaction.balanced),trainingState=newTrainingState(),particleState=newParticleState(),advancedState=newAdvancedState(),electroState=newElectroState(),geometryState=newGeometryState(),crossReviewState=newReviewState();
let activeStructureRoute=null,activeCrossReviewRoute=null;
let classroomState=classInitial(),classQuery="";
let backupPending=null,backupReadId=0,noticeTimer=null,advancedFilters=false,mapViews={map:innerWidth<760?"cards":"table",atlas:"cards"};
let collectionView="found",collectionQuery="",collectionFamily="all",collectionSort="number",studyOutcome=null,fieldOutcome=null;
const main=document.querySelector("#main"),nav=document.querySelector("#nav"),notice=document.querySelector("#notice");
const tabs=[["home","ホーム","⌂"],["map","周期表","▦"],["atlas","図鑑","▤"],["quest","探検","✦"],["lab","研究所","◎"],["tower","研究塔","▥"],["collection","コレクション","★"],["classroom","教材","▤"]];
const familyInfo=Object.fromEntries(families.map(f=>[f[0],f]));
const r=(word,kana)=>data.ruby&&word==="元素くらべ"?"<ruby>元素<rt>げんそ</rt></ruby>くらべ":data.ruby&&word==="標本コレクション"?"<ruby>標本<rt>ひょうほん</rt></ruby>コレクション":data.ruby&&word!==kana&&/[一-龯]/.test(word)?"<ruby>"+word+"<rt>"+kana+"</rt></ruby>":word;
const title=(english,jp,desc)=>'<div class="section-head"><div><div class="eyebrow">'+english+'</div><h1>'+jp+'</h1><p>'+desc+'</p></div></div>';
const go=path=>{location.hash=path};
function showStorageWarning(){const banner=document.querySelector("#storage-warning");if(!banner)return;const status=progressSession.status;banner.hidden=status==="ready";const message=banner.querySelector("span");if(message)message.textContent=progressWarnings[status]||""}
function persist(){const ok=progressSession.commit(data);showStorageWarning();return ok}
function toast(msg){if(progressSession.status!=="ready"&&/登録しました|保存しました|復元しました/.test(msg))msg="この画面に反映しました。端末には未保存です。";notice.textContent=msg;if(noticeTimer!==null&&typeof window.clearTimeout==="function")window.clearTimeout(noticeTimer);if(typeof window.setTimeout==="function")noticeTimer=window.setTimeout(()=>{if(notice.textContent===msg)notice.textContent=""},4500)}
function setTheme(){document.documentElement.dataset.mono=String(data.mono);document.documentElement.dataset.light=String(data.light)}
function progress(){return '<div class="progress"><div class="progress-label"><strong>発見した元素</strong><strong>'+data.found.length+' <span>/ 118</span></strong></div><progress aria-label="発見した元素" max="118" value="'+data.found.length+'"></progress></div>'}
function button(label,path,cls="btn"){return '<a class="'+cls+'" href="#'+path+'">'+label+' <span aria-hidden="true">›</span></a>'}
function home(){const tower=towerProgress(data.tower).cleared,field=adventureSummary(data).done,started=Boolean(data.found.length||tower||field||data.labDone.length||Object.keys(data.field).length||Object.keys(data.tower).length||data.reaction.balanced.length||Object.keys(data.reaction.answers).length);return uiHome(data,tower,field,data.ruby,journeyNext(data),beginnerStrip(started),started,courseNavigation.choice)}
function cell(e,card=false,dim=false,displayMode="family"){
 const found=data.found.includes(e.z),f=familyInfo[e.family],m=Object.hasOwn(metrics,displayMode),band=m?metricBand(e.z,displayMode):-1;
 const style="--family:"+f[2]+(m?";--metric:"+(band<0?"#e5e8ec":colors[band]):"");
 const metric=m?(band<0?"—":formatMetric(e.z,displayMode)):"";
 return '<a href="#element/'+e.z+'" class="element '+(card?"element-card":"tile")+(dim?" dim":"")+(m?" metric-tile":"")+(band<0&&m?" missing-metric":"")+'" style="'+style+'" data-state="'+e.state+'" data-info="'+(displayMode==="state"?(e.state.startsWith("未確定")?"未確定":e.state):f[1])+'" data-family="'+e.family+'" data-found="'+found+'" aria-label="'+e.z+' '+e.name+' '+e.symbol+(found?" 発見済み":"")+(m?" "+metrics[displayMode].label+" "+formatMetric(e.z,displayMode):" "+(displayMode==="state"?e.state:f[1]))+'"><span class="tile-top"><span>'+e.z+'</span>'+(found?'<span class="found" aria-hidden="true">★</span>':'')+'</span><strong>'+e.symbol+'</strong><span class="element-name">'+(card?r(e.name,e.kana):e.name)+'</span>'+(m?'<span class="metric-value">'+metric+'</span>':card?'<small>'+f[1]+' · '+(displayMode==="state"?e.state:"第"+e.period+"周期")+'</small>':'')+'</a>'
}
function metricLegend(){if(mode==="state")return '<div class="metric-legend state-legend"><div class="legend-row">'+[["固体","#416985"],["液体","#18827d"],["気体","#8751a3"],["未確定・推定","#7d7d7d"]].map(([label,color])=>'<span><i style="--swatch:'+color+'"></i>'+label+'</span>').join("")+'</div></div>';if(mode==="family"&&view==="table")return '<details class="family-legend"><summary>色分けの凡例（10種類）</summary><div class="legend-row">'+families.map(f=>'<span><i style="--swatch:'+f[2]+'"></i>'+f[1]+'</span>').join("")+'</div></details>';if(!Object.hasOwn(metrics,mode))return "";const m=metrics[mode];return '<div class="metric-legend panel"><strong>'+m.label+'の色分け</strong><div class="legend-row">'+m.ranges.map((s,i)=>'<span><i style="--swatch:'+colors[i]+'"></i>'+s+'</span>').join("")+'<span><i class="unknown-swatch"></i>対象外・未確定</span></div><p class="muted">'+m.note+' 各元素の数値でも確認できます。</p></div>'}
function finderFilterCount(){return [family,state,finderPeriod,finderPhoto].filter(x=>x!=="all").length;}
function finderFilterSummary(){
 const labels=[];
 if(family!=="all")labels.push(families.find(f=>f[0]===family)?.[1]||family);
 if(state!=="all")labels.push(state);
 if(finderPeriod!=="all")labels.push("第"+finderPeriod+"周期");
 if(finderPhoto!=="all")labels.push(finderPhoto==="verified"?"写真収録あり":"写真未収録・研究資料");
 return labels.length?"絞り込み中："+labels.join(" ／ ")+"。クリアで全元素に戻れます。":"";
}
function filters(){
 const count=finderFilterCount(),narrowed=count>0;
 return '<div class="filter-box panel finder"><div class="finder-top"><label for="search">元素をさがす</label><div class="finder-search"><span>'+uiIcon("search")+'</span><input id="search" type="search" placeholder="鉄・Fe・原子番号26 など" aria-label="元素名・記号・原子番号で検索" autocomplete="off"><button type="button" class="finder-clear" data-search-clear aria-label="検索と絞り込みをクリア">クリア</button></div></div><div class="finder-views"><div class="filter-row view-switch" role="group" aria-label="表示切り替え"><button data-view="table" aria-pressed="'+(view==="table")+'">'+uiIcon("map")+' 周期表</button><button data-view="cards" aria-pressed="'+(view==="cards")+'">'+uiIcon("atlas")+' 一覧</button></div><button type="button" class="finder-advanced" data-filter-toggle aria-expanded="'+advancedFilters+'" aria-controls="advanced-filters">'+uiIcon("filter")+' 絞り込み'+(count?"（"+count+"）":"")+' <span aria-hidden="true">'+(advancedFilters?"−":"＋")+'</span></button></div><div class="finder-mode"><h3>色分けで調べる</h3><div class="filter-row" role="group" aria-label="色分けの種類"><button data-mode="family" aria-pressed="'+(mode==="family")+'">仲間</button><button data-mode="state" aria-pressed="'+(mode==="state")+'">状態</button>'+Object.entries(metrics).map(([k,m])=>'<button data-mode="'+k+'" aria-pressed="'+(mode===k)+'">'+m.label+'</button>').join("")+'</div></div><div id="advanced-filters" '+(advancedFilters?"":"hidden")+'><h3>元素の仲間</h3><div class="chips" role="group" aria-label="元素の仲間"><button data-family="all" aria-pressed="'+(family==="all")+'">すべて</button>'+families.map(f=>'<button style="--family:'+f[2]+'" data-family="'+f[0]+'" aria-pressed="'+(family===f[0])+'"><i></i>'+f[1]+'</button>').join("")+'</div><h3>状態</h3><div class="chips states" role="group" aria-label="状態">'+["all","固体","液体","気体","未確定・推定を含む"].map(s=>'<button data-state="'+s+'" aria-pressed="'+(state===s)+'">'+(s==="all"?"すべての状態":s)+'</button>').join("")+'</div><h3>周期</h3><div class="chips" role="group" aria-label="周期">'+["all","1","2","3","4","5","6","7"].map(v=>'<button type="button" data-finder-period="'+v+'" aria-pressed="'+(finderPeriod===v)+'">'+(v==="all"?"すべての周期":"第"+v+"周期")+'</button>').join("")+'</div><h3>写真・研究資料</h3><div class="chips" role="group" aria-label="写真・研究資料">'+[["all","すべての資料"],["verified","写真収録あり"],["archive","写真未収録・研究資料"]].map(([v,label])=>'<button type="button" data-finder-photo="'+v+'" aria-pressed="'+(finderPhoto===v)+'">'+label+'</button>').join("")+'</div><p class="muted">写真未収録の元素も、図鑑と研究資料で学べます。</p></div>'+'<p class="muted finder-active" '+(narrowed?"":"hidden")+'>'+finderFilterSummary()+'</p>'+'</div>'
}
function drawResults(){const result=document.querySelector("#results");if(!result)return;const list=searchAtlasElements(query,family,state,finderPeriod,finderPhoto);document.querySelector("#result-count").textContent=list.length+" / 118 元素"+(view==="table"?"（一致しない元素は薄く表示）":"");const ids=new Set(list.map(e=>e.z));result.dataset.mode=mode;
if(view==="cards"){result.innerHTML=metricLegend()+(list.length?'<div class="element-grid">'+list.map(e=>cell(e,true,false,mode)).join("")+'</div>':'<div class="panel">見つかりませんでした。別の言葉や絞り込み条件でさがしてみよう。</div>');return}
result.innerHTML=metricLegend()+(!list.length?'<div class="panel">条件に一致する元素が見つかりません。検索や絞り込みをクリアしてみよう。</div>':'')+'<p class="muted table-tip">横にスクロールできます。元素を押すと図鑑へ。色分けは'+(Object.hasOwn(metrics,mode)?metrics[mode].label:mode==="state"?"常温付近の状態（推定を含む）":"元素の仲間")+'です。</p><div class="period-scroll" tabindex="0" role="region" aria-label="周期表、横スクロール可能"><div class="period-grid"><span></span>'+Array.from({length:18},(_,i)=>'<span class="group-num">'+(i+1)+'</span>').join("")+rows.map((row,i)=>'<span class="group-num">'+(i===7?"La–Lu":i===8?"Ac–Lr":i+1)+'</span>'+row.map(z=>typeof z==="number"?cell(byZ[z],false,!ids.has(z),mode):z?'<span class="series-marker">'+(z==="L"?"57–71":"89–103")+'</span>':'<span></span>').join("")).join("")+'</div></div><p class="muted">下2段は第6・7周期の系列。超重元素の分類・状態には推定や未確定の情報があります。色だけでなく図鑑の文字でも確認できます。</p>'}
function mapPage(atlas=false){return '<div class="map-top">'+title(atlas?"ELEMENT ATLAS":"PERIODIC TABLE",atlas?r("元素図鑑","げんそずかん"):r("周期表探検","しゅうきひょうたんけん"),"118の元素から、気になる元素をえらぼう。")+'<div class="map-actions">'+button("元素くらべを開く","compare")+button("周期表ビジュアル研究所","gallery/trends")+button("元素のつながり研究館","gallery/relations")+'</div></div>'+filters()+'<p id="result-count" class="result-count" aria-live="polite"></p><div id="results"></div>'}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=v=>v==null||v===""||!Number.isFinite(Number(v))?"未収録":Number(v).toLocaleString("ja-JP",{maximumSignificantDigits:5});
const temp=k=>k==null?"条件による・未収録":num(toCelsius(k))+" ℃";
function photo(z,small=false){
 const p=photoCatalog[z];if(!p)return "";
 return '<div class="photo-frame '+(small?"thumb":"")+'"><img src="'+esc(p.local)+'" data-photo="'+z+'" alt="'+esc(p.caption)+'" loading="'+(small?"lazy":"eager")+'" decoding="async" referrerpolicy="no-referrer"><span class="photo-fallback" hidden><span class="fallback-number">ELEMENT '+String(z).padStart(3,"0")+'</span><strong>'+esc(byZ[z].symbol)+'</strong><span>写真を表示できません</span><small>元素記号の模式表示</small></span></div>'
}
function photoCredit(z){const p=photoCatalog[z];return p?'<div class="photo-credit"><strong>'+esc(p.kind)+' · '+esc(p.caption)+'</strong><span>'+esc(p.sourceTitle)+'</span><span>'+esc(p.credit)+(p.attribution?' / '+esc(p.attribution):'')+' / <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName||"ライセンス")+'</a> / <a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">原資料</a></span><small>原資料からWebPに変換・サイズ調整。'+p.renderedSize.join(" × ")+' px。原画像と同じライセンス。</small></div>':""}
function atomDiagram(z){
 const shells=properties[z]?.shells||[];if(!shells.length)return '<p class="muted">電子殻データは未収録です。</p>';
 const cx=150,cy=142,step=112/shells.length;let rings="",electrons="";
 shells.forEach((n,i)=>{const rad=15+(i+1)*step;rings+='<circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="none" stroke="#a5bdcf" stroke-width="1"/>';for(let j=0;j<n;j++){const a=2*Math.PI*j/n-Math.PI/2;electrons+='<circle cx="'+(cx+rad*Math.cos(a)).toFixed(2)+'" cy="'+(cy+rad*Math.sin(a)).toFixed(2)+'" r="'+(shells.length>5?3:4.5)+'" fill="#286c93" stroke="white" stroke-width=".8"/>'}});
 return '<div class="atom-layout"><svg class="atom-diagram" viewBox="0 0 300 285" role="img" aria-label="電子殻の模式図：'+shells.join("、")+'個">'+rings+'<circle cx="'+cx+'" cy="'+cy+'" r="17" fill="#d8aa57"/><text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle" fill="#142b45" font-size="12" font-weight="700">'+z+'</text>'+electrons+'</svg><div><h3>陽子 '+z+'個・電子 '+z+'個</h3><p>中性原子の電子殻：'+shells.join(" ・ ")+'</p><p class="muted">学習用模式図。中性子は省略。電子の実際の軌道・大きさ・距離を表したものではありません。</p></div></div>'
}
function featuredAtlas(preview=false){const ids=preview?[6,10,26,29,79,83]:featuredIds;return '<section class="featured-atlas"><div class="section-head"><div><div class="eyebrow">SPECIMEN GALLERY</div><h2>標本をながめる</h2><p>収録済み'+featuredIds.length+'元素の写真資料から、気になる元素をえらぼう。</p></div></div><div class="specimen-grid">'+ids.map(z=>{const e=byZ[z];return '<a href="#element/'+z+'" class="specimen-card">'+photo(z,true)+'<div><span class="specimen-num">'+String(z).padStart(3,"0")+'</span><strong>'+e.symbol+'</strong><span>'+r(e.name,e.kana)+'</span></div></a>'}).join("")+'</div><p class="muted">写真の出典・著作者・ライセンスは各元素のページで確認できます。</p>'+(preview?button(featuredIds.length+"元素の写真をすべて見る","gallery","btn primary"):"")+'</section>'}
function scienceTerms(){return '<details class="science-terms"><summary>物性データの用語を確認する</summary><dl><div><dt>元素・単体</dt><dd>元素は原子の種類。単体は1種類の元素だけでできた物質。たとえば酸素分子O₂は酸素の単体、水H₂Oは化合物。</dd></div><div><dt>原子量・原子質量・質量数</dt><dd>原子量は同位体の存在比を考慮した相対的な質量で、単位がない。原子質量は個々の原子の質量（uなど）、質量数は陽子と中性子の数の合計（整数）。</dd></div><div><dt>融点・沸点</dt><dd>固体と液体、液体と気体が平衡になる温度。圧力や物質の構造によって変わる。</dd></div><div><dt>密度</dt><dd>単位体積あたりの質量。温度・圧力・状態で変わる。g/cm³は1 cm³あたりの質量（g）。</dd></div><div><dt>未収録・推定・未確定</dt><dd>「未収録」はこの資料に値がないこと。「未確定・推定を含む」は十分な実測情報が得られていない場合など。空欄は0を意味しないよ。</dd></div></dl></details>'}
function detail(z){const e=byZ[z];if(!e)return title("NOT FOUND","元素が見つかりません","周期表から選び直してね。")+button("周期表へ","map");const f=familyInfo[e.family],found=data.found.includes(z),p=properties[z],a=allResearch[z],pic=photoCatalog[z];
const other=elements.filter(x=>x.family===e.family&&x.z!==e.z).sort((a,b)=>Math.abs(a.z-z)-Math.abs(b.z-z)).slice(0,6);
const image=pic?'<figure class="specimen-figure">'+photo(z)+photoCredit(z)+'<button type="button" class="btn zoom-button" data-zoom="'+z+'">＋ 写真を大きく見る</button></figure>':'<div class="element-hero" style="--family:'+f[2]+'"><div class="sample-mark big"><small>ATOMIC NUMBER '+z+'</small><strong>'+e.symbol+'</strong><span>'+e.en.toUpperCase()+'</span></div><p>元素記号デザイン · 実物標本写真ではありません</p></div>';
return '<div class="backrow">'+button("周期表へ","map","btn back")+button("図鑑へ","atlas","btn back")+'</div><header class="element-intro"><div class="eyebrow">ELEMENT '+String(z).padStart(3,"0")+' / 118</div><div class="detail-identity"><div class="element-square" style="--family:'+f[2]+'"><small>'+z+'</small><strong>'+e.symbol+'</strong></div><div><h1>'+r(e.name,e.kana)+'</h1><p class="muted">'+e.en+'</p></div></div><p class="detail-sub">'+(e.note?e.note[0]:a?.headline||"元素の基本データ")+'</p><div class="element-quick-actions">'+button("性質をくらべる","compare/"+z)+'<button class="btn primary" data-discover="'+z+'" '+(found?'disabled':'')+'>'+(found?"★ 発見済み":"★ カードを集める")+'</button></div><div id="element-reward"></div></header><section class="detail-layout"><div>'+image+'<div class="element-step">'+(z>1?button("← "+byZ[z-1].symbol,"element/"+(z-1)):"<span></span>")+'<span>'+z+' / 118</span>'+(z<118?button(byZ[z+1].symbol+" →","element/"+(z+1)):"<span></span>")+'</div></div><div class="panel element-detail"><p>'+(e.note?e.note[1]:a?.observation||"周期表で位置と仲間を調べてみよう。")+'</p><dl><div><dt>原子番号</dt><dd>'+z+'</dd></div><div><dt>周期</dt><dd>第'+e.period+'周期</dd></div><div><dt>族</dt><dd>'+(e.group?e.group+"族":"系列表示")+'</dd></div><div><dt>仲間</dt><dd>'+f[1]+'</dd></div><div><dt>単体の状態（常温付近）</dt><dd>'+e.state+'</dd></div><div><dt>安定同位体</dt><dd>'+(e.radioactive?"なし":"あり")+'</dd></div></dl>'+(a?'<div class="learn-box"><h3>どこで使われている？</h3><p>'+a.uses+'</p><h3>観察のポイント</h3><p>'+a.observation+'</p></div>':'')+(e.radioactive?'<p class="caution">放射性元素は専門施設の資料で学ぶものです。実物を集めたり扱ったりしません。</p>':'')+'<div id="element-study-status">'+studyStatus(z)+'</div><p class="muted">集めるのはデジタルカードです。実物の採集・実験は行いません。</p></div></section>'+everydayUseEntry(z)+elementEvidencePanel(z)+'<details class="panel research-panel"><summary><span><small class="eyebrow">RESEARCH LAB</small><strong>もっと研究する</strong></span><span aria-hidden="true">＋</span></summary><div class="research-content"><h2>原子の構造</h2>'+atomDiagram(z)+'<h2>物性データ</h2><dl class="property-grid"><div><dt>'+(noStandardWeight(z)?"代表同位体の原子質量（資料値）":"標準原子量（簡約値）")+'</dt><dd>'+(noStandardWeight(z)?num(p?.mass)+(p?.mass!=null?" u":""):formatStandardWeight(z,true))+'</dd></div><div><dt>融点の参考値</dt><dd>'+esc(propertyReference(z,"melting").text)+'</dd></div><div><dt>沸点の参考値</dt><dd>'+esc(propertyReference(z,"boiling").text)+'</dd></div><div><dt>密度の参考値</dt><dd>'+esc(propertyReference(z,"density").text)+'</dd></div><div><dt>電子配置</dt><dd>'+esc(p?.configuration||"未収録")+'</dd></div></dl><p class="muted">標準原子量はCIAAWの2024年簡約値（±は同表の不確かさ）。それ以外の物性はPubChem由来の参考値で、圧力・温度・同素体によって変わります。標準原子量のない元素は、資料に掲載された代表同位体の原子質量（u）を示しています。原子量と質量数は異なります。単体の物性が未確定の元素（アスタチン・フランシウム・100番以降）は物性比較から外します。気体と固体の密度は同一条件を保証しません。</p>'+(bulkPropertyNote(z)?'<aside class="property-context"><strong>物性を読むときの注意</strong><p>'+esc(bulkPropertyNote(z))+'</p><a href="https://periodic-table.rsc.org/element/'+z+'/" target="_blank" rel="noopener noreferrer">RSCの元素資料（英語） ›</a></aside>':"")+scienceTerms()+(a?'<h2>発見の物語</h2><p>'+a.history+'</p>':'')+'<p class="muted"><a href="https://pubchem.ncbi.nlm.nih.gov/element/'+z+'" target="_blank" rel="noopener noreferrer">PubChemの元素情報（英語）</a> ｜ <a href="#sources">データの出典</a></p></div></details><section class="panel related"><h2>同じ仲間の元素</h2><p>族・周期・仲間の違いを見つけよう。</p><div class="actions">'+button("この元素のつながりを見る","gallery/relations/"+z)+'</div><div class="element-grid compact">'+other.map(e=>cell(e,true)).join("")+'</div></section><dialog id="photo-dialog" class="photo-dialog" aria-label="写真の拡大観察"><div class="dialog-top"><strong>拡大観察</strong><button class="quiet" data-close-photo>閉じる ×</button></div><div class="dialog-image" id="dialog-image"></div></dialog>'}
function comparePage(raw){
 const preset=explicitComparison(raw),seed=Number(raw);
 if(preset){if(lastComparePreset!==raw){comparison=preset;compareQuery="";}lastComparePreset=raw;}
 else{lastComparePreset=null;if(Number.isInteger(seed)&&Object.hasOwn(byZ,seed)&&!comparison.includes(seed))comparison=normalizeComparison([...comparison.slice(0,2),seed]);}
 return title("ELEMENT COMPARISON","元素くらべ","2〜3種類の元素を並べて、同じところ・ちがうところを見つけよう。")+'<div class="panel compare-pick"><h2>くらべる元素をえらぶ</h2><p class="muted">最大3種類。名前・記号・原子番号で検索できます。</p><div id="compare-selected"></div><label for="compare-search">元素をさがす</label><input id="compare-search" type="search" placeholder="例：鉄、Fe、26" autocomplete="off"><div id="compare-options"></div></div><div id="compare-results"></div>'
}
function drawCompare(){
 const picked=document.querySelector("#compare-selected"),opts=document.querySelector("#compare-options"),result=document.querySelector("#compare-results");if(!picked||!opts||!result)return;
 picked.innerHTML='<div class="picked-grid">'+Array.from({length:3},(_,i)=>{const z=comparison[i],e=byZ[z];return e?'<button class="picked" data-cmp="'+z+'" aria-label="'+e.name+'を比較から外す"><strong>'+e.symbol+'</strong><span>'+r(e.name,e.kana)+'</span><b aria-hidden="true">×</b></button>':'<span class="pick-empty">＋ 元素を選ぶ</span>'}).join("")+'</div>';
 const choices=compareQuery.trim()?searchElements(compareQuery):[1,2,6,7,8,11,13,14,20,26,29,47,79,83].map(z=>byZ[z]);
 opts.innerHTML='<div class="compare-options">'+choices.map(e=>'<button class="cmp-option" data-cmp="'+e.z+'" aria-pressed="'+comparison.includes(e.z)+'" '+(!comparison.includes(e.z)&&comparison.length===3?'disabled':'')+'><strong>'+e.symbol+'</strong><span>'+r(e.name,e.kana)+'</span></button>').join("")+'</div>'+(choices.length?'':'<p class="muted">見つかりません。別の名前でさがそう。</p>');
 if(comparison.length<2){result.innerHTML='<div class="panel empty"><h2>あと'+(2-comparison.length)+'種類えらぼう</h2><p>選んだ元素の数値や性質を比べられます。</p></div>';return}
 const es=comparison.map(z=>byZ[z]),m=metrics[compareMetric];
 const tableRows=[["原子番号",e=>e.z],["元素の仲間",e=>familyInfo[e.family][1]],["常温付近の状態",e=>e.state],...Object.keys(metrics).map(key=>[metrics[key].label,e=>formatMetric(e.z,key)]),["電子殻",e=>properties[e.z]?.shells?.join("・")||"未収録"]];
 result.innerHTML='<section class="panel comparison-panel"><h2>性質をくらべる</h2><div class="compare-table-scroll" tabindex="0" role="region" aria-label="比較表、横スクロール可能"><table class="compare-table"><thead><tr><th scope="col">項目</th>'+es.map(e=>'<th scope="col"><a href="#element/'+e.z+'"><strong>'+e.symbol+'</strong><span>'+r(e.name,e.kana)+'</span></a></th>').join("")+'</tr></thead><tbody>'+tableRows.map(([label,get])=>'<tr><th scope="row">'+label+'</th>'+es.map(e=>'<td>'+esc(get(e))+'</td>').join("")+'</tr>').join("")+'</tbody></table></div><p class="muted">原子量はCIAAWの2024年簡約標準原子量（中心値）。その他の物性は資料上の参考値で、測定条件や同素体によって変わります。標準原子量のない元素・未確定の物性は対象外。</p></section><section class="panel compare-chart"><h2>グラフでくらべる</h2><div class="filter-row" role="group" aria-label="比較する物性">'+Object.entries(metrics).map(([key,v])=>'<button data-cmetric="'+key+'" aria-pressed="'+(compareMetric===key)+'">'+v.label+'</button>').join("")+'</div>'+compareBars(es,compareMetric)+'<p class="muted">'+m.note+((compareMetric==="melting"||compareMetric==="boiling")?" 棒の長さは絶対温度（K）を基準にし、表示は℃です。":" 棒の長さは0からの値を表します。")+'</p></section><section class="panel"><h2>どこで使われている？</h2><div class="compare-uses">'+es.map(e=>'<div><h3>'+e.symbol+' '+r(e.name,e.kana)+'</h3><p>'+esc(allResearch[e.z].uses)+'</p><p class="muted">'+esc(allResearch[e.z].observation)+'</p>'+button("図鑑を見る","element/"+e.z)+'</div>').join("")+'</div></section>'
}
function compareBars(es,key){
 const values=es.map(e=>metricValue(e.z,key)),isTemp=key==="melting"||key==="boiling";
 const scale=v=>v==null?null:isTemp?Math.max(0,v+273.15):Math.max(0,v);
 const max=Math.max(0,...values.map(v=>scale(v)??0));
 return '<div class="compare-bars">'+es.map((e,i)=>{const v=values[i],n=scale(v),pct=n!=null&&max>0?Math.max(0,Math.min(100,n/max*100)):0;return '<div class="bar-item"><div><strong>'+e.symbol+' '+r(e.name,e.kana)+'</strong><span>'+formatMetric(e.z,key)+'</span></div>'+(n==null?'<div class="bar-track unavailable">対象外</div>':'<div class="bar-track"><i style="width:'+pct+'%"></i></div>')+'</div>'}).join("")+'</div>'
}

function fieldArt(w,cls=""){return '<img class="field-art '+cls+'" src="'+fieldArtSource(w.id)+'" data-field-art="'+w.id+'" data-art-kind="'+fieldArtKind(w.id)+'" alt="" aria-hidden="true" decoding="async" '+(cls==="field-card-image"?'loading="lazy"':'')+'>'}
function adventureProgress(){const s=adventureSummary(data);return '<div class="adventure-summary"><div><small>調査を終えた地点</small><strong>'+s.done+' / '+s.total+'</strong></div><div><small>調査完了ワールド</small><strong>'+s.completed+' / '+s.worlds+'</strong></div><div class="adventure-meter"><progress aria-label="調査地点の進捗" value="'+s.done+'" max="'+s.total+'"></progress></div></div>'}
function quest(){return title("ELEMENT ADVENTURE",r("元素","げんそ")+"の大冒険","7つの世界に出発し、観察・推理・発見で調査記録を完成させよう。")+'<section class="panel adventure-intro">'+adventureProgress()+'<p>調査地点を選ぶ → 2つの資料を観察 → 元素を推理 → 発見カードを登録。</p></section><div class="adventure-grid">'+fieldWorlds.map(w=>{const p=fieldProgress(data,w);return '<a class="field-card" href="#field/'+w.id+'" style="--field-accent:'+w.accent+'">'+fieldArt(w,"field-card-image")+'<div class="field-card-content"><span class="field-number">WORLD '+String(w.number).padStart(2,"0")+'</span><h2>'+w.title+'</h2><p>'+w.subtitle+'</p><div class="field-card-foot"><span>'+p.done+' / '+p.total+' 地点</span><strong>'+(p.complete?"✓ 調査完了":"出発する ›")+'</strong></div><progress aria-label="ワールドの調査進捗" value="'+p.done+'" max="'+p.total+'"></progress></div></a>'}).join("")+'</div><p class="muted">探検フィールドは学習用の架空の概念イラスト（全7世界・GPT Images生成画）です。実際の場所や標本の写真ではありません。危険な元素・環境は資料や模型で観察します。</p>'}
function fieldPage(id){const w=fieldById[id];if(!Object.hasOwn(fieldById,id))return quest();const p=fieldProgress(data,w);
 return '<div class="backrow">'+button("全ワールドへ","quest","btn back")+'</div>'+title("WORLD "+String(w.number).padStart(2,"0"),w.title,w.story)+'<div class="field-map" style="--field-accent:'+w.accent+'">'+fieldArt(w)+'<div class="field-map-label">'+w.baseName+'</div>'+w.missions.map((m,i)=>{const rec=fieldRecord(data,m.id);return '<a href="#investigate/'+m.id+'" class="field-point '+(rec.done?"solved":rec.mask?"started":"")+'" style="--x:'+m.x+'%;--y:'+m.y+'%" aria-label="調査地点 '+(i+1)+' '+m.label+(rec.done?" 調査完了":"")+'"><span>'+(rec.done?"✓":i+1)+'</span></a>'}).join("")+'</div><section class="panel field-task-list"><div class="field-list-head"><div><h2>調査地点</h2><p class="muted">地図の番号を押すか、下の一覧から調査してね。</p></div><strong>'+p.done+' / '+p.total+'</strong></div><progress aria-label="ワールドの調査進捗" value="'+p.done+'" max="'+p.total+'"></progress>'+(p.complete?'<div class="field-complete" role="status"><strong>✦ ワールド調査完了！</strong><p>すべての地点で元素を発見したよ。何度でも観察できます。</p>'+button("次の世界を選ぶ","quest","btn primary")+'</div>':'<div class="field-continue">'+button(p.done?"調査を続ける":"最初の未調査地点へ","investigate/"+p.next.id,"btn primary")+'</div>')+'<div class="field-locations">'+w.missions.map((m,i)=>{const rec=fieldRecord(data,m.id);return '<a href="#investigate/'+m.id+'"><span class="location-index">'+(rec.done?"✓":i+1)+'</span><span><strong>'+m.label+'</strong><small>'+(rec.done?"調査完了 · "+byZ[m.z].name:rec.mask?"観察途中":"未調査")+'</small></span><span aria-hidden="true">›</span></a>'}).join("")+'</div></section><p class="muted">背景は架空の概念イラストです。番号は調査地点の目印で、実際の地形・鉱物分布・位置を示すものではありません。</p>'
}
function investigate(id){if(!Object.hasOwn(fieldMissionById,id))return quest();const m=fieldMissionById[id],w=fieldById[id.slice(0,id.lastIndexOf("-"))],rec=fieldRecord(data,id),e=byZ[m.z],ready=rec.mask===3,done=rec.done;
 const out=fieldOutcome?.id===id?fieldOutcome:null,complete=fieldProgress(data,w).complete;
 const clueCards=m.clues.map((clue,i)=>{const seen=(rec.mask&(1<<i))!==0;return '<div class="scan-card '+(seen?"scanned":"")+'"><div class="scan-label"><span>資料 '+(i+1)+'</span><strong>'+(seen?"観察済み":"未確認")+'</strong></div>'+(seen?'<p>'+esc(clue)+'</p>':'<p>調査して、元素の手がかりを見つけよう。</p><button type="button" class="btn primary" data-field-scan="'+i+'" data-field-id="'+id+'">観察する</button>')+'</div>'}).join("");
 return '<div class="backrow">'+button(w.title+"へ","field/"+w.id,"btn back")+button("全ワールドへ","quest","btn back")+'</div><section class="panel investigation"><div class="eyebrow">FIELD INVESTIGATION · '+String(w.number).padStart(2,"0")+' / '+(w.missions.indexOf(m)+1)+'</div><h1>'+m.label+'</h1><div class="investigation-banner">'+fieldArt(w)+'<div><strong>'+w.baseName+'</strong><span>資料観察モード</span></div></div><h2>1. 手がかりを集めよう</h2><div class="scan-grid">'+clueCards+'</div><p class="muted">観察 '+((rec.mask&1?1:0)+(rec.mask&2?1:0))+' / 2</p><h2>2. 元素の正体を推理しよう</h2>'+(ready?'<div class="field-answers">'+m.choices.map(z=>'<button type="button" class="field-answer '+(done&&z===m.z?"correct-field":"")+(out&&!out.correct&&out.answer===z?"wrong-field":"")+'" data-field-answer="'+z+'" data-field-id="'+id+'" '+(done?"disabled":"")+'><strong>'+byZ[z].symbol+'</strong><span>'+r(byZ[z].name,byZ[z].kana)+'</span>'+(done&&z===m.z?'<small>正解</small>':'')+'</button>').join("")+'</div>':'<div class="scan-locked">🔎 2つの資料を観察すると推理できます。</div>')+(done?'<div class="field-discovery" role="status"><div class="discovery-symbol" aria-hidden="true">'+e.symbol+'</div><div><div class="eyebrow">ELEMENT DISCOVERED</div><h2>発見！ '+r(e.name,e.kana)+'</h2><p>'+esc(m.explanation)+'</p><p class="muted">'+(complete?"この世界の全調査を完了したよ！":"元素カードに登録済み。研究レベルも引き上げられるよ。")+'</p></div></div>'+(out?.reward?journeyReward(out.reward):"")+'<div class="actions">'+(complete?button("別の世界へ","quest","btn primary"):button("次の調査地点へ","investigate/"+fieldProgress(data,w).next.id,"btn primary"))+button("元素図鑑へ","element/"+m.z)+button("研究カードへ","collection")+'</div>':out&&!out.correct?'<div class="study-feedback retry" role="status"><h2>もう一度考えてみよう</h2><p>2つの手がかりを読み直して、別の元素を選んでみよう。</p></div>':'')+'<p class="muted">観察は画面内の資料・模型で行います。実際の採集や実験はしないでね。</p></section>'
}
function mission(id,index){const dest=legacyFieldMap[id+"-"+index];return dest?investigate(dest):quest()}
function starLine(level){return '<span class="study-stars" aria-label="研究レベル '+level+' / 5"><span aria-hidden="true">'+"★".repeat(level)+"☆".repeat(5-level)+'</span></span>'}
function studyStatus(z){const lv=levelOf(data,z);
 return '<section class="study-status"><div class="eyebrow">RESEARCH LEVEL</div><div class="level-line"><strong>研究レベル '+lv+' / 5</strong>'+starLine(lv)+'</div><div class="level-meter" role="img" aria-label="研究レベル '+lv+' / 5">'+[1,2,3,4,5].map(k=>'<span class="'+(k<=lv?"complete":"")+'">'+k+'</span>').join("")+'</div><p class="muted">'+(lv===0?"まずは元素を発見しよう。":lv===5?"すべての研究を達成したよ。何度でも復習できる。":"次の研究： "+stages[lv+1])+'</p>'+(lv?button(lv===5?"もう一度研究する":"研究クイズに挑戦","study/"+z+"/"+(lv===5?2:lv+1),"btn primary"):"")+(lv>=2?'<div class="stage-links" aria-label="復習する段階">'+Array.from({length:lv-1},(_,i)=>i+2).map(k=>button("Lv."+k+" "+stages[k],"study/"+z+"/"+k,"btn stage-link")).join("")+'</div>':"")+'</section>'
}
function collectibleCard(e){
 const lv=levelOf(data,e.z),p=photoCatalog[e.z],f=familyInfo[e.family];
 return '<article class="collectible '+(lv?"owned":"unowned")+(lv===5?" mastered":"")+'" data-level="'+lv+'" style="--family:'+f[2]+'"><a class="collectible-main" href="#element/'+e.z+'" aria-label="'+e.name+' 図鑑、研究レベル '+lv+'"><div class="collectible-top"><span>No. '+String(e.z).padStart(3,"0")+'</span><span class="collectible-level">'+(lv?"Lv."+lv:"未発見")+'</span></div><div class="collectible-art">'+(lv&&p?photo(e.z,true):'<div class="card-symbol-art"><span>'+e.symbol+'</span></div>')+'</div><div class="collectible-body"><strong class="collectible-symbol">'+e.symbol+'</strong><span class="collectible-name">'+r(e.name,e.kana)+'</span><small>'+f[1]+'</small>'+starLine(lv)+'<div class="card-level-track" aria-hidden="true">'+[1,2,3,4,5].map(k=>'<i class="'+(k<=lv?"filled":"")+'"></i>').join("")+'</div><span class="collectible-rank">'+(lv?stages[lv]:"まだ発見していない")+'</span></div></a>'+(lv?button(lv===5?"復習する":"研究する","study/"+e.z+"/"+(lv===5?2:lv+1),"card-research-btn"):button("図鑑をひらく","element/"+e.z,"card-research-btn"))+'</article>'
}
function collection(){const s=studySummary(data);
 return title("MY COLLECTION",r("標本","ひょうほん")+"コレクション","発見した元素を集め、研究してカードを育てよう。")+'<section class="panel collection-summary">'+progress()+'<div class="study-stat-grid"><div><small>研究レベル5</small><strong>'+s.mastered+'<small> / 118</small></strong></div><div><small>獲得した星</small><strong>'+s.stars+'<small> / 590</small></strong></div><div><small>復習したい問題</small><strong>'+s.review+'</strong></div></div><div class="actions">'+button("研究の記録・称号","research-log")+button("苦手な問題を復習","review","btn primary")+'</div></section>'+passportEntry(data)+journeyAlbum(data,collectionFamily)+'<section class="panel collection-controls"><div class="filter-row" role="group" aria-label="カードの表示">'+[["found","発見済み"],["all","全118元素"],["unfound","未発見"],["learning","研究中"],["master","研究レベル5"]].map(([id,name])=>'<button data-coll-view="'+id+'" aria-pressed="'+(collectionView===id)+'">'+name+'</button>').join("")+'</div><label for="collection-search">カードをさがす</label><input id="collection-search" type="search" placeholder="元素名・記号・原子番号" autocomplete="off"><div class="chips" role="group" aria-label="元素の仲間">'+[["all","すべて"],...families].map(([id,name,color])=>'<button data-coll-family="'+id+'" aria-pressed="'+(collectionFamily===id)+'" style="--family:'+(color||"#142b45")+'"><i></i>'+name+'</button>').join("")+'</div><div class="filter-row" role="group" aria-label="並び順">'+[["number","原子番号順"],["level","研究レベル順"]].map(([id,name])=>'<button data-coll-sort="'+id+'" aria-pressed="'+(collectionSort===id)+'">'+name+'</button>').join("")+'</div></section><div id="collection-results"></div>'
}
function drawCollection(){
 const out=document.querySelector("#collection-results");if(!out)return;
 const list=searchElements(collectionQuery,collectionFamily).filter(e=>collectionView==="all"||(collectionView==="unfound"?!data.found.includes(e.z):collectionView==="learning"?levelOf(data,e.z)>=1&&levelOf(data,e.z)<5:collectionView==="master"?levelOf(data,e.z)===5:data.found.includes(e.z)));
 if(collectionSort==="level")list.sort((a,b)=>levelOf(data,b.z)-levelOf(data,a.z)||a.z-b.z);
 out.innerHTML='<p class="result-count" aria-live="polite">'+list.length+'枚</p>'+(list.length?'<div class="collectible-grid">'+list.map(collectibleCard).join("")+'</div>':'<div class="panel empty"><span aria-hidden="true">✧</span><h2>'+(data.found.length?"条件に合うカードがありません":"はじめての発見へ")+'</h2><p>図鑑や探検で元素カードを集めよう。</p>'+button("探検に出る","quest","btn primary")+button("周期表をひらく","map")+'</div>');
}
function syncCollection(){for(const b of main.querySelectorAll("button[data-album-family],button[data-coll-view],button[data-coll-family],button[data-coll-sort]")){const d=b.dataset;b.setAttribute("aria-pressed",String(d.albumFamily!==undefined?d.albumFamily===collectionFamily:d.collView!==undefined?d.collView===collectionView:d.collFamily!==undefined?d.collFamily===collectionFamily:d.collSort===collectionSort))}drawCollection()}
function researchLog(){
 const s=studySummary(data),earned=earnedAchievements(data);
 return title("RESEARCH JOURNAL","研究の記録","どこまで研究したか、振り返ってみよう。")+'<section class="panel">'+progress()+'<div class="study-stat-grid"><div><small>研究した問題</small><strong>'+s.attempts+'</strong></div><div><small>正解した回数</small><strong>'+s.correct+'</strong></div><div><small>研究レベル5</small><strong>'+s.mastered+'</strong></div></div><h2>研究レベルの内訳</h2><div class="rank-distribution">'+[0,1,2,3,4,5].map(k=>'<div><span>'+(k===0?"未発見":"Lv."+k+" "+stages[k])+'</span><div class="rank-track"><i style="width:'+s.counts[k]/118*100+'%"></i></div><strong>'+s.counts[k]+'</strong></div>').join("")+'</div></section><section class="panel"><h2>研究者の称号</h2><p class="muted">達成した学習内容に応じて、称号が増えていきます。</p><div class="achievement-grid">'+achievements.map(a=>'<div class="achievement '+(earned.includes(a.id)?"earned":"")+'"><span class="medal" aria-hidden="true">'+(earned.includes(a.id)?"✦":"◇")+'</span><div><strong>'+a.name+'</strong><small>'+a.description+'</small><span class="earned-label">'+(earned.includes(a.id)?"達成":"これから")+'</span></div></div>').join("")+'</div></section><div class="actions">'+button("コレクションに戻る","collection")+button("復習する","review","btn primary")+'</div>'
}
function reviewPage(){
 const queue=reviewQueue(data);
 return title("REVIEW LAB","苦手な問題を復習","間違えた問題をもう一度考えてみよう。")+'<div class="panel"><h2>復習リスト（'+queue.length+'問）</h2><p class="muted">正解するとこのリストから外れます。研究レベルは下がりません。</p>'+(queue.length?'<div class="review-list">'+queue.map(q=>'<a href="#study/'+q.z+'/'+q.stage+'/review"><span class="review-symbol">'+byZ[q.z].symbol+'</span><span><strong>'+r(byZ[q.z].name,byZ[q.z].kana)+'</strong><small>'+stages[q.stage]+' · 間違えた回数 '+q.misses+'</small></span><span aria-hidden="true">›</span></a>').join("")+'</div>':'<div class="empty"><span aria-hidden="true">✓</span><h3>復習する問題はないよ</h3><p>図鑑やカードから新しい研究に挑戦しよう。</p></div>')+'</div>'+button("コレクションへ","collection")
}
function studyPage(z,stage,origin){
 const e=byZ[z];if(!e||!allowedStudy(data,z,stage))return title("RESEARCH QUEST","研究クイズ","元素を発見し、順番に研究レベルを上げよう。")+(e?button("元素図鑑へ","element/"+z,"btn primary"):button("コレクションへ","collection","btn primary"));
 const id=z+":"+stage,record=data.study[id],out=studyOutcome?.id===id?studyOutcome:null,q=out?out.question:questionFor(z,stage,record?.attempts||0),lv=levelOf(data,z),back=origin==="review"?"review":"collection";
 return '<div class="backrow">'+button("もどる",back,"btn back")+button("図鑑で調べる","element/"+z,"btn back")+'</div><section class="panel study-mission"><div class="eyebrow">RESEARCH QUEST · LEVEL '+stage+'</div><div class="study-heading"><div class="element-square" style="--family:'+familyInfo[e.family][2]+'" aria-hidden="true"><strong>?</strong></div><div><h1>'+r(e.name,e.kana)+'の研究</h1><p>'+stages[stage]+' · 現在のレベル '+lv+' / 5</p></div></div>'+starLine(lv)+'<div class="study-prompt"><h2>'+esc(q.prompt)+'</h2><p class="muted">4つの選択肢から1つえらぼう。</p></div><div class="study-answers">'+q.options.map((v,i)=>'<button type="button" class="study-answer'+(out&&v===q.correct?" is-correct":"")+(out&&!out.correct&&v===out.answer?" is-wrong":"")+'" data-study-answer="'+i+'" '+(out?"disabled":"")+'><span class="answer-index">'+(i+1)+'</span><strong>'+esc(v)+'</strong>'+(out&&v===q.correct?'<span class="answer-mark">正解</span>':'')+'</button>').join("")+'</div>'+(out?'<div class="study-feedback '+(out.correct?"passed":"retry")+'" role="status"><h2>'+(out.correct?(out.levelAfter>out.levelBefore?"研究レベルアップ！":"正解！"):"もう一度、研究してみよう")+'</h2><p>'+esc(q.explanation)+'</p>'+(out.newTitles.length?'<p class="new-title">新しい称号： '+esc(out.newTitles.join("・"))+'</p>':'')+'</div>'+(out.correct?journeyReward(studyReward(out)):"")+'<div class="actions study-next">'+(out.correct?(origin==="review"?button("復習リストに戻る","review","btn primary"):stage<5&&allowedStudy(data,z,stage+1)?button("次の研究へ","study/"+z+"/"+(stage+1),"btn primary"):button("カードを確認","collection","btn primary")):'<button class="btn primary" data-study-retry>もう一度挑戦</button>')+button("図鑑で確認する","element/"+z)+(out.correct?"":button("あとで復習する","review"))+'</div>':'<p class="muted">間違えても研究レベルは下がらないよ。</p>')+'</section>'
}
function settingsPage(){
 const settings=[["ruby","ふりがな","漢字の元素名に読みがなを表示"],["mono","色に頼らない表示","周期表やカードをモノクロ表示"],["light","明るい探検画面","ホームの背景を明るくする"]];
 const pending=backupPending?.data;
 return title("SETTINGS","設定と学習記録","見やすさ・端末内の記録・オフライン学習を管理する。")+'<div class="settings-grid"><section class="panel preferences"><h2>見やすさ</h2>'+settings.map(([key,name,desc])=>'<button class="preference" data-pref="'+key+'" aria-pressed="'+data[key]+'"><span><strong>'+name+'</strong><small>'+desc+'</small></span><b>'+(data[key]?"ON":"OFF")+'</b></button>').join("")+'</section><section class="panel backup-panel"><h2>学習記録のバックアップ</h2><p>学習記録のバックアップは、この画面の内容をファイルに保存します。別の端末へ移る前や、保存できないときに利用してね。</p><button class="btn primary" data-backup-action="export">バックアップを保存</button><label for="backup-file">バックアップから復元</label><input id="backup-file" type="file" accept=".json,application/json"><p class="muted">ファイルは外部に送信されません。復元は今の記録を置き換えます。</p>'+(pending?'<div class="backup-confirm" role="status"><h3>復元する記録を確認</h3><p>発見 '+pending.found.length+' / 118元素、研究塔 '+towerProgress(pending.tower).cleared+' / 100階、探検 '+adventureSummary(pending).done+' / 35地点、化学反応式 '+reactionTrainingSummary(pending.reaction).balanced+' / 20、化学練習 '+reactionTrainingSummary(pending.reaction).mastered+' / 60題。</p><p>端末の保存済み記録（別タブで更新された記録も含む）を置き換えます。必要なら先にバックアップを保存してください。</p><div class="actions"><button class="btn primary" data-backup-action="restore">この記録に置き換える</button><button class="btn" data-backup-action="cancel">キャンセル</button></div></div>':'')+'</section><section class="panel pwa-panel"><h2>アプリとして使う</h2><p>'+ (({ready:"オフライン学習の準備ができています。",update:"新しい版を利用できます。今の学習を保存してから更新できます。",preparing:"オフライン学習の準備中です。初回は通信が必要です。",failed:"オフラインの準備に失敗しました。通信状況を確認して再試行してください。",unsupported:"この環境はオフライン機能に対応していません。オンラインで利用できます。"})[pwaStatus()])+'</p>'+ (typeof navigator!=="undefined"&&canInstall()?'<button class="btn primary" data-pwa-action="install">ホーム画面に追加</button>':'<p class="muted">iPhone・iPadはSafariの共有メニューから「ホーム画面に追加」。対応ブラウザーではインストールメニューを利用できます。</p>')+(typeof navigator!=="undefined"&&hasUpdate()?'<button class="btn" data-pwa-action="update">新しい版に更新する</button>':'')+(pwaStatus()==="failed"?'<button class="btn" data-pwa-action="retry">オフライン準備を再試行</button>':'')+'<p class="muted">採用済み'+featuredIds.length+'元素・'+photoCount+'枚の写真資料（別標本を含む）、図鑑データ・模式図・探検背景・展示概念画・クイズ・教材を端末内にキャッシュします。初回に教材資産の読み込みが必要です。ヒーロー動画はオフライン用キャッシュの対象外で、通信できないときは静止画になります。</p><details class="update-help"><summary>以前の「元素のほし」から更新するには？</summary><p>同じ端末・ブラウザー・URLで開くと、学習記録を引き継げます。更新前にバックアップを保存し、新しい版の更新ボタンが表示されたら押してください。学習中の強制再読み込みやブラウザーデータの削除は不要です。</p></details></section></div>'
}
function sources(){return title("ABOUT","出典・使い方","科学的な正確さと、画像の権利を大切にします。")+'<section class="panel prose"><h2>調べるための資料</h2><p><a href="#guide">はじめての使い方</a> ／ <a href="./guide/">保護者・先生向け紹介ページ</a></p><p><a href="https://iupac.org/what-we-do/periodic-table-of-elements/" target="_blank" rel="noopener noreferrer">IUPAC 周期表</a> ／ <a href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/" target="_blank" rel="noopener noreferrer">PubChem 周期表</a></p><p>118元素の名称、記号、原子番号、位置を収録。分類は学習用の便宜的な区分です。アスタチン・フランシウム・100番以降の元素の通常の単体物性は、学習上保守的に比較対象外としています。未収録・推定・未確定を区別し、資料の数値を実測済みの事実とみなさないようにします。収録済み'+featuredIds.length+'元素・'+photoCount+'枚の写真資料（別標本を含む）、全118元素の用途・観察のポイント・発見の物語と、PubChem由来の物性参考値（欠損・推定を含む）を収録しています。標準原子量は<a href="https://ciaaw.org/abridged-atomic-weights.htm" target="_blank" rel="noopener noreferrer">CIAAWの2024年簡約標準原子量表</a>（84元素）に統一しています。図鑑では同表の不確かさも表示します。標準原子量のない元素（テクネチウム、プロメチウムなど）は原子量の比較対象から外します。ビスマス、トリウム、プロトアクチニウム、ウランは安定同位体がなくても標準原子量があります。</p><p>研究所の炎色は<a href="https://edu.rsc.org/resources/flame-colours-a-demonstration/760.article" target="_blank" rel="noopener noreferrer">Royal Society of Chemistryの教育資料</a>、発光線の代表波長は<a href="https://physics.nist.gov/PhysRefData/Handbook/" target="_blank" rel="noopener noreferrer">NISTの原子スペクトル資料</a>を参考にしています。</p><h2>画像と安全性</h2><p><a href="#gallery/evidence-index">写真・研究資料の台帳</a>で収録状況・出典・表示画像の寸法を確認できます。</p><p>写真は個別に出典・著作者・ライセンスを表示します。写真資料のない元素は記号デザインを表示し、実物写真とは区別します。採用済み写真はアプリ内に保存し、個別ライセンスを表示します。未確認の写真は表示しません。原資料リンクは別途オンラインで閲覧できます。探検7世界・科学博物館の背景と、身の回りミュージアムの展示概念画は、GPT Imagesによる架空の概念イラストです。顕微鏡像、実際の天体観測画像・施設写真、正確な製品構造図ではありません。元素の標本写真や科学的な模式図とは区別します。危険な物質を実際に採集したり触れたりしないでください。</p><h2>写真のない元素を調べる</h2><p><a href="#gallery/evidence">写真のない元素の研究館</a>で、原子番号・陽子数・発見や研究の資料を確認できます。陽子数の数え方の図は、原子核の形・実際の配置・大きさを示すものではありません。原資料へのリンクを各元素に表示します。</p><h2>保存について</h2><p>発見記録・研究レベル・復習リスト・探検の観察状況・研究所の観察記録・塔の到達階と復習記録は端末内に保存されます。ブラウザーのデータを消すと記録も消えます。カードは学習用のデジタル標本で、写真のない元素は元素記号を表示します。</p></section>'}
let activeReactionRoute=null,activeTrainingRoute=null;
let disposeHeroMedia=()=>{},disposeMoleculeThree=()=>{},disposeCrystalThree=()=>{},disposeAtomThree=()=>{};
function render(focus=true){const reopenAtom=(location.hash.split("/").slice(0,2).join("/")==="#gallery/atom-3d"||location.hash==="#projection"&&classroomState.projection==="atoms")&&["ready","loading"].includes(main.querySelector("[data-atom-three]")?.dataset.m3State);disposeAtomThree();disposeAtomThree=()=>{};const nextCrystalRoute=location.hash.split("/").slice(0,2).join("/"),oldCrystalPanel=main.querySelector("[data-crystal-three]"),reopenCrystal=!!oldCrystalPanel&&(oldCrystalPanel.closest(".cs-shell")?nextCrystalRoute==="#gallery/crystal-section":nextCrystalRoute==="#gallery/crystal-3d")&&["ready","loading"].includes(oldCrystalPanel.dataset.m3State);disposeCrystalThree();disposeCrystalThree=()=>{};disposeMoleculeThree();disposeMoleculeThree=()=>{};disposeHeroMedia();showStorageWarning();setTheme();const [page,id,idx,origin]=(location.hash.slice(1)||"home").split("/");const current=page==="element"||page==="gallery"?"atlas":["mission","field","investigate"].includes(page)?"quest":["study","review","research-log","passport"].includes(page)?"collection":["tower-floor","tower-review","tower-log"].includes(page)?"tower":page==="projection"?"classroom":["reaction","reaction-training","particles","advanced","electro","structure","chem-review"].includes(page)?"lab":page==="course"?"home":page==="guide"?"more":page;
 if(page==="reaction"&&id&&id!==activeReactionRoute){reactionState=reactionAction(reactionState,"select",id);reactionState={...reactionState,filter:"all"}}
 if(page==="reaction-training"&&id&&id!==activeTrainingRoute){const modes={intro:"入門",standard:"標準",advanced:"発展",review:"review"};if(Object.hasOwn(modes,id))trainingState=trainingAction(trainingState,data.reaction,"mode",modes[id]).state;}
 activeReactionRoute=page==="reaction"?id||null:null;activeTrainingRoute=page==="reaction-training"?id||null:null;
 document.documentElement.dataset.route=page;
 const trendRoute=page==="gallery"&&id==="trends"?location.hash:null;
 if(trendRoute&&trendRoute!==activeTrendRoute&&/^[1-9][0-9]{0,2}$/.test(idx||"")&&Object.hasOwn(byZ,Number(idx)))periodicTrend=trendState(Number(idx));
 activeTrendRoute=trendRoute;
 document.documentElement.dataset.crystalWorkbook=String(page==="gallery"&&id==="crystal-workbook");
 if(page==="gallery"&&id==="spectra"&&detectiveState.caseId!==spectrumCase(idx).id)detectiveState=spectrumState(idx);
 if(page==="gallery"&&id==="prediction"&&periodicPrediction.caseId!==predictionCase(idx).id)periodicPrediction=predictionState(idx);
 document.documentElement.dataset.classPage=page==="classroom"?"classroom":page==="projection"?"projection":"";
 document.documentElement.dataset.classOrientation=classroomState.kind==="periodic"?"landscape":"portrait";
 nav.innerHTML=uiNavigation(current);
 const mobileNav=document.querySelector("#mobile-nav");if(mobileNav)mobileNav.innerHTML=uiMobileNavigation(current);
 if(page==="atlas"||page==="map")view=mapViews[page];
 if(page==="structure"&&id&&id!==activeStructureRoute&&Object.hasOwn(structureById,id))geometryState=geometryAction(geometryState,"choose",id);
 activeStructureRoute=page==="structure"?id||"":null;
 if(page==="gallery"&&id==="crystal-section"){if(idx!==activeSectionRoute&&idx)sectionStudy=sectionState(idx);activeSectionRoute=idx||"";}else activeSectionRoute=null;
 if(page==="gallery"&&id==="atom-3d"){if(idx!==activeAtomThreeRoute&&idx)atomThreeStudy=atomThreeState(idx);activeAtomThreeRoute=idx||"";}else activeAtomThreeRoute=null;
 if(page==="chem-review"&&id&&id!==activeCrossReviewRoute&&reviewTopics.some(t=>t.id===id))crossReviewState=reviewAction(crossReviewState,"topic",id);
 activeCrossReviewRoute=page==="chem-review"?id||"":null;
 if(page!=="compare")lastComparePreset=null;
 const routes={home,guide:guidePage,more:()=>courseEntry()+uiMorePage(data.ruby)+passportEntry(data),course:()=>coursePage(id,data,courseNavigation.choice,courseNavigation.status),particles:()=>particlePage(id,particleState),advanced:()=>advancedPage(id,advancedState)+(id==="ion"?ionConfigurationEntry()+atomThreeEntry():""),electro:()=>electroPage(id,electroState),structure:()=>geometryPage(id,geometryState)+(id==="bonds"?bondLabEntry():""),"chem-review":()=>id==="worksheet"?reviewWorksheet():crossReviewPage(crossReviewState)+highStudyEntry(),passport:()=>id==="notebook"?passportNotebookPage():passportPage(data),reaction:()=>reactionPage(reactionState),"reaction-training":()=>trainingPage(trainingState,data.reaction),map:()=>mapPage(false),atlas:()=>mapPage(true),compare:()=>comparePage(id),gallery:()=>id==="relations"?relationsPage(idx,{label:e=>r(e.name,e.kana),card:e=>cell(e,true)}):id==="compare"?specimenComparePage(idx,{photo,label:e=>r(e.name,e.kana)}):id==="everyday"?((idx==="mission"||idx==="forms")?everydayMissionPage(idx==="forms"?everydayForms:everydayMission,{label:e=>r(e.name,e.kana),forms:idx==="forms",otherDone:idx==="forms"?everydayMissionProgress(everydayMission):everydayMissionProgress(everydayForms,true)}):everydayPage(idx,{photo,label:e=>r(e.name,e.kana),partId:origin})):id==="history"?discoveryPage(idx,{photo,label:e=>r(e.name,e.kana)})+spectrumEntry()+predictionEntry():id==="spectra"?spectrumPage(detectiveState,{label:e=>r(e.name,e.kana)}):id==="prediction"?predictionPage(periodicPrediction,{label:e=>r(e.name,e.kana)})+trendEntry():id==="trends"?trendPage(periodicTrend,{label:e=>r(e.name,e.kana)})+ionConfigurationEntry():id==="atom-3d"?atomThreePage(atomThreeStudy):id==="ion-config"?ionConfigurationPage(ionConfiguration,{label:e=>r(e.name,e.kana)})+bondLabEntry()+atomThreeEntry():id==="bond-lab"?bondLabPage(bondStudy)+crystalMuseumEntry():id==="crystal-3d"?crystalMuseumPage(crystalStudy)+densityEntry()+packingEntry():id==="crystal-section"?crystalSectionPage(sectionStudy):id==="crystal-density"?densityPage(crystalDensityStudy)+packingEntry()+crystalWorkbookEntry():id==="crystal-packing"?packingPage(packingStudy)+crystalWorkbookEntry():id==="high-study"?highStudyPage():id==="crystal-workbook"?crystalWorkbookPage(idx):id==="evidence-index"?evidenceCatalogPage(idx):id==="evidence"?archivePage(idx):id==="specimen-candidates"?specimenCandidatePage():id==="photo-detective"?photoDetectivePage(specimenDetective,{photo,label:e=>r(e.name,e.kana)}):specimenGallery(id,{photo,label:e=>r(e.name,e.kana)})+everydayEntry(photo)+discoveryEntry(photo)+evidenceCatalogEntry()+archiveEntry()+specimenCandidateEntry(),element:()=>detail(Number(id)),quest,field:()=>fieldPage(id),investigate:()=>investigate(id),mission:()=>mission(id,Number(idx)),collection,lab:()=>labPage(id,labState,data.labDone,data.reaction)+(id==="temperature"?particleEntry():"")+(id==="spectrum"?spectrumEntry():"")+(id==="molecule"?geometryEntry()+trainingEntry(data.reaction):"")+(id==="atom"||id==="crystal"?advancedEntry("ion"):"")+(id==="atom"?atomThreeEntry():"")+(id==="crystal"?bondLabEntry()+crystalMuseumEntry():""),tower:()=>towerMenu(data.tower),"tower-floor":()=>towerFloorPage(data.tower,Number(id),towerOutcome),"tower-review":()=>towerReviewPage(data.tower,id,towerOutcome),"tower-log":()=>towerLogPage(data.tower),classroom:()=>classroomPage(classroomState,classQuery),projection:()=>projectionPage(classroomState,atomThreeStudy),study:()=>studyPage(Number(id),Number(idx),origin),review:reviewPage,"research-log":researchLog,settings:settingsPage,sources};
 main.innerHTML=(Object.hasOwn(routes,page)?routes[page]:home)();
 disposeHeroMedia=mountHeroMedia(main);
 if(page==="structure"&&id!=="bonds")disposeMoleculeThree=mountMoleculeThree(main,structureById[geometryState.id]||structureById.water);
 if(page==="gallery"&&id==="crystal-3d")disposeCrystalThree=mountCrystalThree(main,crystalModel(crystalStudy.id,crystalStudy.extent),crystalStudy.wire,reopenCrystal);
 if(page==="gallery"&&id==="crystal-section"){const d=sectionData(sectionStudy);disposeCrystalThree=mountCrystalThree(main,d.visible,true,reopenCrystal,d.full);}
 if((page==="gallery"&&id==="atom-3d"||page==="projection"&&classroomState.projection==="atoms"))disposeAtomThree=mountAtomThree(main,atomThreeStudy,reopenAtom||page==="projection"&&main.querySelector("[data-atom-three]")?.dataset.m3State==="ready");
 if(["map","atlas"].includes(page)){document.querySelector("#search").value=query;drawResults()}
 if(page==="compare"){document.querySelector("#compare-search").value=compareQuery;drawCompare()}
 if(page==="collection"){document.querySelector("#collection-search").value=collectionQuery;drawCollection()}
 if(page==="atlas"){const filter=main.querySelector(".filter-box");filter.insertAdjacentHTML("afterend",'<a class="atlas-gallery-entry gallery-visual-entry" href="#gallery"><div class="gallery-mini-art" aria-hidden="true">'+[26,29,79].map(z=>'<img src="'+photoCatalog[z].local+'" alt="" loading="lazy">').join("")+'</div><div><strong>標本ギャラリー</strong><small>9つの展示室で'+featuredIds.length+'元素の写真資料を見比べよう</small></div><span class="gallery-entry-arrow">'+uiIcon("arrow")+'</span></a>'+everydayEntry(photo)+discoveryEntry(photo)+atlasEvidenceEntry())}
 if(focus){
  const target=page==="gallery"&&id==="everyday"&&origin?[...main.querySelectorAll("details[data-everyday-part][open]")].find(p=>p.dataset.everydayPart===origin)?.querySelector("summary"):null;
  if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start",behavior:"auto"});}
  else{main.focus({preventScroll:true});window.scrollTo({top:0,behavior:"auto"});}
 }}
function syncFinderStatus(){const b=main.querySelector("[data-filter-toggle]");if(b){const count=finderFilterCount();b.innerHTML=uiIcon("filter")+" 絞り込み"+(count?"（"+count+"）":"")+' <span aria-hidden="true">'+(advancedFilters?"−":"＋")+'</span>';b.setAttribute("aria-expanded",String(advancedFilters));}const section=document.querySelector("#advanced-filters");if(section)section.hidden=!advancedFilters;const status=main.querySelector(".finder-active");if(status){status.hidden=finderFilterCount()===0;status.textContent=finderFilterSummary();}}
function filterButtons(){for(const b of main.querySelectorAll("button[data-family],button[data-view],button[data-mode],button[data-state],button[data-finder-period],button[data-finder-photo]")){const d=b.dataset;b.setAttribute("aria-pressed",String(d.family!==undefined?d.family===family:d.view!==undefined?d.view===view:d.mode!==undefined?d.mode===mode:d.finderPeriod!==undefined?d.finderPeriod===finderPeriod:d.finderPhoto!==undefined?d.finderPhoto===finderPhoto:d.state===state));}drawResults()}
main.addEventListener("change",async e=>{if(e.target.id!=="backup-file")return;const file=e.target.files?.[0],readId=++backupReadId;backupPending=null;if(!file){render(false);return}try{if(file.size>backupMaxBytes)throw Error("2MB以下のバックアップファイルを選んでください。");const result=parseBackup(await file.text());if(location.hash==="#settings"&&readId===backupReadId){backupPending=result;render(false)}}catch(error){if(location.hash==="#settings"&&readId===backupReadId){render(false);toast(error.message||"バックアップを読み込めませんでした。")}}});
main.addEventListener("input",e=>{if(e.target.id==="class-search"){classQuery=e.target.value;const out=document.querySelector("#class-custom-results");if(out)out.innerHTML=classCustomResults(classroomState,searchElements(classQuery));return}if(e.target.dataset?.labSlider){const action=e.target.dataset.labSlider;labState=applyLabAction(labState,action,e.target.value);const id=location.hash.slice(1).split("/")[1],out=document.querySelector("#lab-result"),label=document.querySelector("#"+e.target.id+"-value");if(out&&labIds.includes(id)){out.innerHTML=labResult(id,labState);const live=document.querySelector("#lab-live");if(live)live.innerHTML=labLiveResult(id,labState)}if(label)label.textContent=Number(e.target.value).toLocaleString("ja-JP",{maximumFractionDigits:2})+(action==="temperature"?" ℃":action==="volume"?" cm³":"");if(action==="atom"||action==="volume")for(const b of main.querySelectorAll("[data-lab-action="+action+"]"))b.setAttribute("aria-pressed",String(Number(b.dataset.labValue)===Number(e.target.value)));return}if(e.target.id==="search"){query=e.target.value;drawResults()}if(e.target.id==="compare-search"){compareQuery=e.target.value;drawCompare()}if(e.target.id==="collection-search"){collectionQuery=e.target.value;drawCollection()}});
main.addEventListener("error",e=>{const img=e.target;if(img.tagName!=="IMG")return;if(img.dataset.everydayArt){img.hidden=true;const fallback=img.parentElement.querySelector(".em-concept-fallback");if(fallback)fallback.hidden=false;return}if(!img.dataset.photo)return;img.hidden=true;const fallback=img.parentElement.querySelector(".photo-fallback");if(fallback)fallback.hidden=false;img.closest(".specimen-figure")?.classList.add("photo-unavailable")},true);
main.addEventListener("toggle",e=>{
 const panel=e.target;if(!panel.matches?.("details[data-everyday-part]"))return;
 const marker=[...main.querySelectorAll("[data-everyday-hotspot]")].find(x=>x.dataset.everydayHotspot===panel.dataset.everydayPart);
 marker?.setAttribute("aria-expanded",String(panel.open));
},true);
main.addEventListener("click",e=>{
 const courseLink=e.target.closest("a[data-course-grade]");
 if(courseLink&&!e.defaultPrevented&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){
  const grade=courseLink.dataset.courseGrade,unit=courseLink.dataset.courseUnit;
  const saved=unit?courseNavigation.selectUnit(grade,unit):courseNavigation.selectGrade(grade);
  if(!saved)toast("学年・単元の設定はこの画面でのみ使えます。学習記録は変更していません。");
  if(courseLink.hash===location.hash){e.preventDefault();render(false);}
  return;
 }
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.edmAction!==undefined){
  const forms=location.hash==="#gallery/everyday/forms";if(!forms&&location.hash!=="#gallery/everyday/mission")return;
  const action=d.edmAction,raw=d.edmValue,y=window.scrollY;
  const value=action==="choice"?Number(raw):raw;if(forms)everydayForms=everydayMissionAct(everydayForms,action,value,true);else everydayMission=everydayMissionAct(everydayMission,action,value);render(false);
  const target=action==="choice"?(main.querySelector(".edm-success")||[...main.querySelectorAll("[data-edm-action=choice]")].find(x=>x.dataset.edmValue===raw)):action==="room"?main.querySelector(".edm-room[aria-pressed=true]"):main.querySelector("[data-edm-action=choice]");
  target?.focus({preventScroll:true});if(action==="next"||action==="reset")target?.scrollIntoView({block:"center",behavior:"auto"});else window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.pdAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/photo-detective")return;
  const a=d.pdAction,raw=d.pdValue,y=window.scrollY;
  specimenDetective=photoDetectiveAct(specimenDetective,a,a==="choice"?Number(raw):raw);render(false);
  const target=[...main.querySelectorAll("[data-pd-action]")].find(x=>x.dataset.pdAction===a&&x.dataset.pdValue===raw&&!x.disabled)||main.querySelector('.pd-tab[aria-pressed="true"]');
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.cwPrint!==undefined){if(location.hash.split("/").slice(0,2).join("/")==="#gallery/crystal-workbook")window.print();return}
 if(d.pkAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/crystal-packing")return;
  const action=d.pkAction,raw=d.pkValue,value=["edge","yaw","pitch","choice"].includes(action)?Number(raw):raw;
  const y=window.scrollY;packingStudy=packingAct(packingStudy,action,value);render(false);
  const target=[...main.querySelectorAll("[data-pk-action]")].find(x=>x.dataset.pkAction===action&&x.dataset.pkValue===raw&&!x.disabled);
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.cdAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/crystal-density")return;
  const action=d.cdAction,raw=d.cdValue,value=["choose","scale"].includes(action)?Number(raw):raw;
  const y=window.scrollY,open=main.querySelector(".cd-question details")?.open;
  crystalDensityStudy=densityAct(crystalDensityStudy,action,value);render(false);
  const details=main.querySelector(".cd-question details");if(details&&action!=="stage"&&action!=="case")details.open=!!open;
  const controls=[...main.querySelectorAll("[data-cd-action]")],target=controls.find(x=>x.dataset.cdAction===action&&x.dataset.cdValue===raw&&!x.disabled);
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.a3Action!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/atom-3d"&&!(location.hash==="#projection"&&classroomState.projection==="atoms"))return;
  const action=d.a3Action,raw=d.a3Value,value=["atom","electron"].includes(action)?Number(raw):raw,y=window.scrollY;
  atomThreeStudy=atomThreeAct(atomThreeStudy,action,value);render(false);
  const target=[...main.querySelectorAll("[data-a3-action]")].find(x=>x.dataset.a3Action===action&&x.dataset.a3Value===raw&&!x.disabled)||main.querySelector("[data-a3-action=check]");target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.csAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/crystal-section")return;
  const action=d.csAction,raw=d.csValue,value=["extent","level","step","weight","predict"].includes(action)?Number(raw):raw,y=window.scrollY;
  sectionStudy=sectionAct(sectionStudy,action,value);render(false);
  const target=[...main.querySelectorAll("[data-cs-action]")].find(x=>x.dataset.csAction===action&&x.dataset.csValue===raw&&!x.disabled);
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.cmAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/crystal-3d")return;
  const action=d.cmAction,raw=d.cmValue,value=["extent","yaw","pitch","zoom","quiz"].includes(action)?Number(raw):raw;
  const y=window.scrollY,open=main.querySelector(".cm-facts details")?.open;
  crystalStudy=crystalAct(crystalStudy,action,value);render(false);
  const details=main.querySelector(".cm-facts details");if(details&&action!=="choose")details.open=!!open;
  const target=[...main.querySelectorAll("[data-cm-action]")].find(x=>x.dataset.cmAction===action&&x.dataset.cmValue===raw);
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.blAction!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/bond-lab")return;
  const action=d.blAction,raw=d.blValue,value=["a","b","pairs","field","guess"].includes(action)?Number(raw):raw;
  const y=window.scrollY;bondStudy=bondLabAct(bondStudy,action,value);render(false);
  const controls=[...main.querySelectorAll("[data-bl-action]")],target=controls.find(x=>x.dataset.blAction===action&&x.dataset.blValue===raw&&!x.disabled)||controls.find(x=>x.dataset.blAction==="mode"&&x.getAttribute("aria-pressed")==="true");
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.icCase!==undefined||d.icFilter!==undefined||d.icElectron!==undefined||d.icCheck!==undefined||d.icReset!==undefined||d.icReason!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/ion-config")return;
  const [action,value,attr]=d.icCase!==undefined?["case",d.icCase,"icCase"]:d.icFilter!==undefined?["filter",d.icFilter,"icFilter"]:d.icElectron!==undefined?["electron",Number(d.icElectron),"icElectron"]:d.icReason!==undefined?["reason",Number(d.icReason),"icReason"]:d.icCheck!==undefined?["check",null,"icCheck"]:["reset",null,"icReset"];
  const y=window.scrollY;ionConfiguration=ionConfigurationAct(ionConfiguration,action,value);render(false);
  const target=[...main.querySelectorAll("button")].find(x=>x.dataset[attr]!==undefined&&(value===null||x.dataset[attr]===String(value))&&!x.disabled)||main.querySelector("[data-ic-check]");
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.trMetric!==undefined||d.trScope!==undefined||d.trElement!==undefined||d.trMission!==undefined||d.trPin!==undefined||d.trClear!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/trends")return;
  const [action,value]=d.trPin!==undefined?["pin",null]:d.trClear!==undefined?["clear-reference",null]:d.trMetric!==undefined?["metric",d.trMetric]:d.trScope!==undefined?["scope",d.trScope]:d.trMission!==undefined?["mission",d.trMission]:["element",Number(d.trElement)];
  const y=window.scrollY,oldScroll=main.querySelector(".tr-table-scroll")?.scrollLeft||0,detailsOpen=main.querySelector(".tr-values")?.open;
  const wasData=b.classList.contains("tr-data-button");
  periodicTrend=trendAct(periodicTrend,action,value);render(false);
  const table=main.querySelector(".tr-table-scroll");if(table)table.scrollLeft=oldScroll;
  const details=main.querySelector(".tr-values");if(details)details.open=!!detailsOpen;
  const selector=action==="metric"?"[data-tr-metric]":action==="scope"?"[data-tr-scope]":action==="mission"?"[data-tr-mission]":wasData?".tr-data-button[data-tr-element]":".tr-cell[data-tr-element]";
  const attr=action==="metric"?"trMetric":action==="scope"?"trScope":action==="mission"?"trMission":"trElement";
  const target=action==="pin"||action==="clear-reference"?main.querySelector("[data-tr-pin]"):[...main.querySelectorAll(selector)].find(x=>x.dataset[attr]===String(value));target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.predictionChoice!==undefined||d.predictionCheck!==undefined||d.predictionReset!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/prediction")return;
  const action=d.predictionChoice!==undefined?"choose":d.predictionCheck!==undefined?"check":"reset";
  periodicPrediction=predictionAct(periodicPrediction,action,Number(d.predictionChoice));
  const y=window.scrollY;render(false);
  const target=action==="choose"?[...main.querySelectorAll("[data-prediction-choice]")].find(x=>x.dataset.predictionChoice===d.predictionChoice):main.querySelector(action==="check"?"[data-prediction-check]":"[data-prediction-reset]");
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.spectrumReference!==undefined||d.spectrumCheck!==undefined||d.spectrumReset!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/spectra")return;
  const action=d.spectrumReference!==undefined?"reference":d.spectrumCheck!==undefined?"check":"reset";
  detectiveState=spectrumAct(detectiveState,action,Number(d.spectrumReference));
  const y=window.scrollY;render(false);
  const target=action==="reference"?[...main.querySelectorAll("[data-spectrum-reference]")].find(x=>x.dataset.spectrumReference===d.spectrumReference):main.querySelector(action==="check"?"[data-spectrum-check]":"[data-spectrum-reset]");
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.discoveryChoice!==undefined){
  if(location.hash.split("/").slice(0,2).join("/")!=="#gallery/history")return;
  const card=b.closest("[data-discovery-event]"),result=discoveryAnswer(card?.dataset.discoveryEvent,Number(d.discoveryChoice));
  if(!result)return;
  for(const choice of card.querySelectorAll("[data-discovery-choice]"))choice.setAttribute("aria-pressed",String(choice===b));
  const feedback=card.querySelector(".dh-feedback");feedback.textContent=result.message;feedback.dataset.result=result.correct?"correct":"retry";
  return;
 }
 if(d.everydayHotspot!==undefined||d.everydayReturn!==undefined){
  const [page,mode]=location.hash.slice(1).split("/");
  if(page!=="gallery"||mode!=="everyday")return;
  const id=d.everydayHotspot??d.everydayReturn;
  const panel=[...main.querySelectorAll("details[data-everyday-part]")].find(x=>x.dataset.everydayPart===id);
  const marker=[...main.querySelectorAll("[data-everyday-hotspot]")].find(x=>x.dataset.everydayHotspot===id);
  if(!panel||!marker)return;
  if(d.everydayHotspot!==undefined){
   panel.open=true;marker.setAttribute("aria-expanded","true");
   const target=panel.querySelector("summary");target?.focus({preventScroll:true});target?.scrollIntoView({block:"start",behavior:"auto"});
  }else{
   marker.focus({preventScroll:true});marker.scrollIntoView({block:"center",behavior:"auto"});
  }
  return;
 }
 if(d.specimenPick!==undefined||d.specimenClear!==undefined){
  const [page,mode,key]=location.hash.slice(1).split("/");
  if(page!=="gallery"||mode!=="compare")return;
  const ids=d.specimenClear!==undefined?[]:toggleSpecimenSelection(parseSpecimenSelection(key),Number(d.specimenPick));
  const y=window.scrollY;
  history.replaceState(history.state,"","#gallery/compare/"+specimenSelectionKey(ids));render(false);
  const target=d.specimenClear!==undefined?main.querySelector("[data-specimen-clear]"):[...main.querySelectorAll("[data-specimen-pick]")].find(x=>x.dataset.specimenPick===d.specimenPick);
  target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return;
 }
 if(d.courseClear!==undefined){if(document.documentElement.dataset.route!=="course")return;const ok=courseNavigation.clear();render(false);main.querySelector("[data-course-clear]")?.focus({preventScroll:true});toast(ok?"学年・単元の設定だけを解除しました。":"端末の学年・単元の設定を解除できませんでした。");return}
 if(d.hubGroup!==undefined){if(document.documentElement.dataset.route!=="lab")return;const group=hubGroupId(d.hubGroup);if(group){const section=document.getElementById("hub-"+group);section?.focus({preventScroll:true});section?.scrollIntoView({block:"start",behavior:"auto"});}return}
 if(d.hubTop!==undefined){if(document.documentElement.dataset.route!=="lab")return;main.querySelector(".lab-hub-jump")?.focus({preventScroll:true});main.querySelector(".lab-hub-start")?.scrollIntoView({block:"start",behavior:"auto"});return}
 if(d.crossPrint!==undefined){if(location.hash==="#chem-review/worksheet")window.print();return}
 if(d.crossReviewAction!==undefined){if(document.documentElement.dataset.route!=="chem-review"||location.hash==="#chem-review/worksheet")return;crossReviewState=reviewAction(crossReviewState,d.crossReviewAction,d.crossReviewValue);const y=window.scrollY;render(false);const target=[...main.querySelectorAll("[data-cross-review-action]")].find(x=>x.dataset.crossReviewAction===d.crossReviewAction&&x.dataset.crossReviewValue===d.crossReviewValue);target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.geometryAction!==undefined){if(document.documentElement.dataset.route!=="structure")return;geometryState=geometryAction(geometryState,d.geometryAction,d.geometryValue);const y=window.scrollY;render(false);const target=[...main.querySelectorAll("[data-geometry-action]")].find(x=>x.dataset.geometryAction===d.geometryAction&&x.dataset.geometryValue===d.geometryValue);target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.electroAction!==undefined){if(document.documentElement.dataset.route!=="electro")return;electroState=electroAction(electroState,d.electroAction,d.electroValue);const y=window.scrollY;render(false);const target=[...main.querySelectorAll("[data-electro-action]")].find(x=>x.dataset.electroAction===d.electroAction&&x.dataset.electroValue===d.electroValue);target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.advancedAction!==undefined){if(document.documentElement.dataset.route!=="advanced")return;advancedState=advancedAction(advancedState,d.advancedAction,d.advancedValue);const y=window.scrollY;render(false);const controls=[...main.querySelectorAll("[data-advanced-action]")];const target=controls.find(x=>x.dataset.advancedAction===d.advancedAction&&x.dataset.advancedValue===d.advancedValue&&!x.disabled)||controls.find(x=>x.dataset.advancedAction===d.advancedAction&&!x.disabled)||controls.find(x=>!x.disabled);target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.particleAction!==undefined){if(document.documentElement.dataset.route!=="particles")return;particleState=particleAction(particleState,d.particleAction,d.particleValue);const y=window.scrollY;render(false);const controls=[...main.querySelectorAll("[data-particle-action]")];const target=controls.find(x=>x.dataset.particleAction===d.particleAction&&x.dataset.particleValue===d.particleValue&&!x.disabled)||controls.find(x=>x.dataset.particleAction==="unmix");target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.trainingAction!==undefined){if(document.documentElement.dataset.route!=="reaction-training")return;const r=trainingAction(trainingState,data.reaction,d.trainingAction,d.trainingValue);trainingState=r.state;if(r.changed){data={...data,reaction:r.progress};persist()}const y=window.scrollY;render(false);const target=d.trainingAction==="answer"?main.querySelector('[data-training-action="next"]'):d.trainingAction==="next"?main.querySelector('[data-training-action="answer"]'):[...main.querySelectorAll('[data-training-action="mode"]')].find(x=>x.dataset.trainingValue===d.trainingValue);target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.rxAction!==undefined){if(document.documentElement.dataset.route!=="reaction")return;reactionState=reactionAction(reactionState,d.rxAction,d.rxValue);if(d.rxAction==="check"&&reactionState.solved.length>data.reaction.balanced.length){data={...data,reaction:{...data.reaction,balanced:reactionState.solved}};persist()}const y=window.scrollY;render(false);if(d.rxAction==="select"){const work=main.querySelector("#rx-work");work?.focus({preventScroll:true});work?.scrollIntoView({block:"start",behavior:"auto"});return}const controls=[...main.querySelectorAll("[data-rx-action]")];const target=controls.find(x=>x.dataset.rxAction===d.rxAction&&x.dataset.rxValue===d.rxValue&&!x.disabled)||controls.find(x=>["inc","dec"].includes(x.dataset.rxAction)&&x.dataset.rxValue===d.rxValue&&!x.disabled)||controls.find(x=>x.dataset.rxAction==="check");target?.focus({preventScroll:true});window.scrollTo({top:y,behavior:"auto"});return}
 if(d.passportPrint!==undefined){if(document.documentElement.dataset.route==="passport")window.print();return}
 if(d.labJump!==undefined){const result=document.querySelector("#lab-result");result?.scrollIntoView({block:"start",behavior:"auto"});result?.focus({preventScroll:true});return}
 if(d.filterToggle!==undefined){advancedFilters=!advancedFilters;syncFinderStatus();return}
 if(d.searchClear!==undefined){query="";family="all";state="all";finderPeriod="all";finderPhoto="all";const input=document.querySelector("#search");if(input){input.value="";input.focus()}filterButtons();syncFinderStatus();return}
 if(d.backupAction!==undefined){
  if(d.backupAction==="export"){const blob=new Blob([makeBackup(data)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="genso-no-hoshi-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast("バックアップファイルを作成しました。");return}
  if(d.backupAction==="cancel"){backupReadId++;backupPending=null;render(false);return}
  if(d.backupAction==="restore"&&backupPending){if(!progressSession.commit(backupPending.data,{replace:true})){showStorageWarning();toast("保存できないため復元しませんでした。");return}showStorageWarning();data=backupPending.data;reactionState=newReactionState(data.reaction.balanced);trainingState=newTrainingState();backupPending=null;studyOutcome=null;fieldOutcome=null;towerOutcome=null;render(false);toast("学習記録を復元しました。");return}
 }
 if(d.pwaAction==="install"){requestInstall().catch(()=>toast("インストールできませんでした。"));return}
 if(d.pwaAction==="update"){if(progressSession.check()!=="ready"){showStorageWarning();toast("更新前にバックアップを保存してください。");return}if(!requestUpdate())toast("現在、更新はありません。");return}
 if(d.pwaAction==="retry"){prepareOffline();return}
 if(d.classAction!==undefined){
 const page=location.hash.slice(1).split("/")[0];if(page!=="classroom"&&page!=="projection")return;
 if(d.classAction==="print"){if(page==="classroom"&&!b.disabled){document.documentElement.dataset.classOrientation=classroomState.kind==="periodic"?"landscape":"portrait";window.print()}return}
 if(d.classAction==="fullscreen"){try{const result=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();if(result?.catch)result.catch(()=>toast("この端末では全画面表示を利用できません。"));if(!result&&!document.fullscreenElement)toast("この端末では全画面表示を利用できません。")}catch{toast("全画面表示を利用できません。")}return}
 classroomState=classAct(classroomState,d.classAction,d.classValue);
 const scroll=window.scrollY;render(false);const found=Array.from(main.querySelectorAll("[data-class-action]")).find(x=>x.dataset.classAction===d.classAction&&x.dataset.classValue===d.classValue&&!x.disabled);found?.focus({preventScroll:true});if(Number.isFinite(scroll))window.scrollTo({top:scroll,behavior:"auto"});return
 }
 if(d.towerAction!==undefined){
  const [page,routeId]=location.hash.slice(1).split("/"),review=page==="tower-review";
  if(page!=="tower-floor"&&!review)return;
  if(d.towerAction==="continue"){towerOutcome=null;render(false);main.querySelector(".tower-answer:not(:disabled)")?.focus({preventScroll:true});return}
  if(d.towerAction!=="answer"||towerOutcome)return;
  const id=d.towerId,p=towerProgress(data.tower);if(review?id!==routeId:!id||Number(routeId)!==p.floor||p.questionId!==id)return;
  const q=towerQuestion(id,data.tower[id]?.attempts||0),option=q?.options[Number(d.towerOption)];if(option===undefined)return;
  const result=recordTower(data.tower,id,option,review);if(!result.accepted)return;
  data={...data,tower:result.state};towerOutcome=result;persist();render(false);main.querySelector(".tower-feedback")?.scrollIntoView({block:"nearest",behavior:"auto"});main.querySelector(".tower-next .btn")?.focus({preventScroll:true});return
 }
 if(d.labAction!==undefined){const [page,id]=location.hash.slice(1).split("/");if(page!=="lab"||!labIds.includes(id))return;
 if(d.labAction==="record"){if(d.labValue===id){const before=data;data={...data,labDone:labIds.filter(x=>data.labDone.includes(x)||x===id)};persist();b.disabled=true;b.textContent="✓ 観察記録済み";const message=labReward(before,data,id);if(message)main.querySelector(".lab-record")?.insertAdjacentHTML("afterend",journeyReward(message));toast("研究所の観察記録を保存しました。")}return}
 labState=applyLabAction(labState,d.labAction,d.labValue);const stage=document.querySelector("#lab-stage");if(stage){stage.innerHTML=labStage(id,labState);const next=Array.from(stage.querySelectorAll("[data-lab-action]")).find(x=>x.dataset.labAction===d.labAction&&x.dataset.labValue===d.labValue&&!x.disabled);if(next)next.focus({preventScroll:true});else stage.querySelector("button:not(:disabled)")?.focus({preventScroll:true})}return}
 if(d.fieldScan!==undefined){const id=d.fieldId;data=inspectField(data,id,Number(d.fieldScan));persist();fieldOutcome=null;render(false);main.querySelector(".scan-card:not(.scanned) button,.field-answer:not(:disabled)")?.focus({preventScroll:true});return}
 if(d.fieldAnswer!==undefined){const id=d.fieldId,z=Number(d.fieldAnswer),before=data,out=answerField(data,id,z);if(!out.accepted)return;data=out.data;fieldOutcome={id,answer:z,correct:out.correct,reward:out.correct?discoveryReward(before,out.data,z,id):null};persist();render(false);main.querySelector(out.correct?".field-discovery":".study-feedback")?.scrollIntoView({block:"nearest",behavior:"auto"});return}
 if(d.albumFamily!==undefined&&Object.hasOwn(familyInfo,d.albumFamily)){collectionFamily=d.albumFamily;collectionView="all";collectionQuery="";const input=document.querySelector("#collection-search");if(input)input.value="";syncCollection();main.querySelector(".collection-controls")?.scrollIntoView({block:"start",behavior:"auto"});return}
 if(d.collView!==undefined){collectionView=d.collView;syncCollection();return}
 if(d.collFamily!==undefined){collectionFamily=d.collFamily;syncCollection();return}
 if(d.collSort!==undefined){collectionSort=d.collSort;syncCollection();return}
 if(d.studyRetry!==undefined){studyOutcome=null;render(false);main.querySelector(".study-answer")?.focus();return}
 if(d.studyAnswer!==undefined){
  if(studyOutcome)return;
  const [page,zs,ss]=(location.hash.slice(1)||"").split("/"),z=Number(zs),stage=Number(ss),id=z+":"+stage;
  if(page!=="study")return;
  const question=questionFor(z,stage,data.study[id]?.attempts||0),answer=question?.options[Number(d.studyAnswer)];if(!question||answer===undefined)return;
  const before=earnedAchievements(data),result=recordStudy(data,z,stage,answer);
  if(!result.accepted)return;
  data=result.data;const newTitles=earnedAchievements(data).filter(x=>!before.includes(x)).map(x=>achievements.find(a=>a.id===x).name);
  studyOutcome={...result,id,answer,newTitles};persist();render(false);main.querySelector(".study-feedback")?.scrollIntoView({block:"nearest",behavior:"auto"});main.querySelector(".study-next .btn")?.focus({preventScroll:true});return
 }
 if(d.cmp!==undefined){comparison=toggleComparison(comparison,Number(d.cmp));drawCompare();return}
 if(d.cmetric!==undefined&&Object.hasOwn(metrics,d.cmetric)){compareMetric=d.cmetric;drawCompare();return}
 if(d.zoom){const p=photoCatalog[Number(d.zoom)],dialog=document.querySelector("#photo-dialog");if(p&&dialog){document.querySelector("#dialog-image").innerHTML=photo(p.z)+photoCredit(p.z)+'<p><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">原画像を別タブで開く</a></p>';dialog.showModal();}return}
 if(d.closePhoto!==undefined){document.querySelector("#photo-dialog")?.close();return}
 if(d.family!==undefined){family=d.family;filterButtons();syncFinderStatus()}
 if(d.view!==undefined){view=d.view;const p=location.hash.slice(1).split("/")[0];if(p==="atlas"||p==="map")mapViews[p]=view;filterButtons()}
 if(d.mode!==undefined){mode=d.mode;filterButtons()}
 if(d.state!==undefined){state=d.state;filterButtons();syncFinderStatus()}
 if(d.finderPeriod!==undefined){finderPeriod=d.finderPeriod;filterButtons();syncFinderStatus();return}
 if(d.finderPhoto!==undefined){finderPhoto=d.finderPhoto;filterButtons();syncFinderStatus();return}
 if(d.discover){const z=Number(d.discover),before=data;if(!Object.hasOwn(byZ,z)||data.found.includes(z))return;data=discover(data,z);persist();b.disabled=true;b.textContent="★ 発見済み";const status=document.querySelector("#element-study-status");if(status)status.innerHTML=studyStatus(z);const reward=document.querySelector("#element-reward");if(reward)reward.innerHTML=journeyReward(discoveryReward(before,data,z));toast("発見カードを登録しました！") }
 if(["ruby","mono","light"].includes(d.pref)){data={...data,[d.pref]:!data[d.pref]};persist();setTheme();b.setAttribute("aria-pressed",String(data[d.pref]));b.querySelector("b").textContent=data[d.pref]?"ON":"OFF"}

});
document.querySelector("#settings").addEventListener("click",()=>go("settings"));
document.querySelector(".skip")?.addEventListener("click",event=>{event.preventDefault();main.focus({preventScroll:true});main.scrollIntoView({block:"start",behavior:"auto"})});
window.addEventListener("storage",event=>{if(event.key===progressKey||event.key===null){progressSession.check();showStorageWarning()}if(event.key===courseNavigationKey||event.key===null){courseNavigation.refresh();if(["home","course"].includes(document.documentElement.dataset.route))render(false)}});
window.addEventListener("hashchange",()=>{studyOutcome=null;fieldOutcome=null;towerOutcome=null;backupReadId++;backupPending=null;render()});
render(false);
if(typeof navigator!=="undefined"&&typeof window.dispatchEvent==="function"){window.addEventListener("genso-pwa-change",()=>{if(location.hash==="#settings"&&!backupPending&&!document.querySelector("#backup-file")?.files?.length)render(false)});initPwa()}
