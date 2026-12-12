// Identity data and published evidence, never invented specimen imagery.
import {elements,byZ} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
import {specimenCandidate} from "./specimen-candidates.js";
import {discoveryEvents} from "./discovery-museum.js";
import {additionalArchiveFacts} from "./evidence-archive-facts.js";
export const archiveCheckedAt="2026-12-12";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const iupac="https://iupac.org/what-we-do/periodic-table-of-elements/";
const assigned="https://iupac.org/discovery-and-assignment-of-elements-with-atomic-numbers-113-115-117-and-118/";
const named="https://iupac.org/iupac-announces-the-names-of-the-elements-113-115-117-and-118/";
const rsc=(z,name)=>"https://periodic-table.rsc.org/element/"+z+"/"+name;
export const archiveCategories=[
 {id:"specimen",title:"標本写真を探している元素",short:"写真資料の探索",note:"採用済みの写真がないことと、実物が存在しないことは別です。出典・権利・標本の見やすさを確認します。"},
 {id:"radioactive",title:"放射性元素の資料",short:"放射性元素",note:"自然界に存在するものと人工的に作られるものがあり、写真がない理由は一様ではありません。専門施設の公開資料で学びます。"},
 {id:"late-actinides",title:"重いアクチノイドの研究",short:"100〜103番",note:"ごく少量の物質や原子を扱う専門研究の領域です。大量の単体の外観や物性を実測済みとみなさないようにします。"},
 {id:"superheavy",title:"超重元素の発見を追う",short:"104〜118番",note:"専門研究の証拠から性質を調べます。元素の認定に肉眼で見える標本写真が必要というわけではありません。"}
];
export function archiveCategory(z){if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;return archiveCategories.find(c=>c.id===(z>=104?"superheavy":z>=100?"late-actinides":z===43||z===61||z>=84?"radioactive":"specimen"));}
export const archiveElements=Object.freeze(elements.filter(e=>!Object.hasOwn(verifiedPhotos,e.z)).map(e=>e.z).sort((a,b)=>a-b));
const historyFact=(id,title)=>{const d=discoveryEvents.find(e=>e.id===id);return {title,text:d.story,kind:d.type,date:d.date,sources:d.sources,route:"#gallery/history/modern"};};
const fact=(z,name,title,text,kind,date)=>({title,text,kind,date,sources:[["RSC 元素資料",rsc(z,name)]]});
const formal=(title,text)=>({title,text,kind:"発見認定と命名",date:"2015年 → 2016年",sources:[["IUPAC 発見認定",assigned],["IUPAC 正式名称",named]]});
export const archiveFacts={
 ...additionalArchiveFacts,
 43:historyFact("technetium","周期表の43番の空席"),
 45:{...fact(45,"rhodium","白金族金属の一つ","1803年に発見された白金族の金属。自動車の排気ガスをきれいにする触媒にも利用される。身の回りの製品と元素のつながりを調べてみよう。","発見と用途","1803年"),route:"#gallery/everyday/car/exhaust"},
 61:fact(61,"promethium","ネオジムとサマリウムの間","1945年、オークリッジで61番元素が確認された。安定同位体がない。元素の存在と標本写真が用意できるかは別の問題。","元素の確認","1945年"),
 76:fact(76,"osmium","白金族の仲間","1803年、テナントの研究からオスミウムとイリジウムが見いだされた。白金の鉱石を調べる研究が、別の元素を見つける手がかりになった。","発見の歴史","1803年"),
 86:fact(86,"radon","色が見えなくても調べられる","ラドンは無色の放射性の気体。ラジウムなどの崩壊に伴い自然に生じる。色を見る以外の観測が研究に役立つ。","観測と自然での存在","1899〜1900年の研究"),
 87:fact(87,"francium","放射能の証拠から見つける","1939年、マルグリット・ペレーのアクチニウムの研究から87番元素が発見された。放射線の観測が、新しい元素を見つける手がかりになった。","放射性の証拠","1939年"),
 100:fact(100,"fermium","ごく少量の元素を調べる","フェルミウムは専門研究でごく少量が得られる元素。通常の金属標本と同じように外観を確認できるとは限らない。","研究資料","研究対象"),
 102:fact(102,"nobelium","名前と発見の証拠","ノーベリウムの初期の発見主張には争いがあり、証拠の検証が重ねられた。元素名の提案と発見認定は同じではない。","発見の検証","20世紀"),
 113:historyFact("nihonium","日本から周期表へ"),
 115:formal("115番元素の名前が決まる","2015年の発見認定を経て、2016年にモスコビウムという名称と記号Mcが正式承認された。"),
 117:formal("117番元素の名前が決まる","2015年の発見認定と2016年の正式命名は別の段階。名称は米国テネシー州の研究への貢献にちなむ。"),
 118:formal("118番元素の名前が決まる","2015年に発見が認定され、2016年に正式名称と記号が承認された。名称は研究者オガネシアンにちなむ。18族という位置だけで外観や常温の状態は断定できない。")
};
export function archiveSelection(id){return archiveCategories.some(c=>c.id===id)?archiveElements.filter(z=>archiveCategory(z).id===id):[...archiveElements];}
export function archiveRecord(z){if(!archiveElements.includes(z))return null;const e=byZ[z];return {z,symbol:e.symbol,name:e.name,period:e.period,group:e.group,category:archiveCategory(z),candidate:specimenCandidate(z),fact:archiveFacts[z]??null,protons:z,source:"https://pubchem.ncbi.nlm.nih.gov/element/"+z};}
export function protonGroups(z){if(!Number.isInteger(z)||z<1||z>118)return [];return [...Array(Math.floor(z/10)).fill(10),...(z%10?[z%10]:[])];}
export function protonTally(z){const groups=protonGroups(z);if(!groups.length)return "";return '<figure class="ea-protons"><div class="ea-proton-heading"><div><small>原子番号 = 陽子の数</small><strong>'+z+'個</strong></div><b>'+Math.floor(z/10)+' × 10 ＋ '+z%10+' ＝ '+z+'</b></div><div class="ea-tally" role="img" aria-label="陽子'+z+'個の数え方">'+groups.map(n=>'<span class="ea-ten" data-proton-group="'+n+'" aria-hidden="true">'+Array.from({length:n},()=>'<i class="ea-dot"></i>').join("")+'</span>').join("")+'</div><figcaption>点1つを陽子1個として数える図です。原子核の形・実際の配置・大きさを表しません。中性子は描いていません。</figcaption></figure>';}
const links=ss=>ss.map(([label,url])=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' ›</a>').join(" ／ ");
const tile=r=>'<span class="ea-symbol"><small>No. '+r.z+'</small><b>'+esc(r.symbol)+'</b><span>'+esc(r.name)+'</span></span>';
export function archiveEntry(){return '<a class="ea-entry" href="#gallery/evidence"><span class="ea-entry-art" aria-hidden="true"><b>Tc</b><b>Nh</b><b>Og</b></span><span><strong>写真がなくても、元素は学べる</strong><small>未収録'+archiveElements.length+'元素の研究資料へ ›</small></span></a>';}
export function archiveDetailLink(z){return archiveRecord(z)?'<a class="ea-detail-link" href="#gallery/evidence/'+z+'"><strong>この元素の研究資料を見る</strong><small>原子番号・陽子数・確認できる証拠 ›</small></a>':"";}
export function archiveNeighbours(z){const index=archiveElements.indexOf(z);return index<0?null:{index,total:archiveElements.length,previous:archiveElements[index-1]??null,next:archiveElements[index+1]??null};}
function archiveTrail(z){const n=archiveNeighbours(z);if(!n)return "";const link=(id,direction)=>{const e=byZ[id];return e?'<a class="ea-trail-link" data-archive-'+direction+'="'+id+'" href="#gallery/evidence/'+id+'"><small>'+(direction==='previous'?'‹ 前の元素':'次の元素 ›')+'</small><strong>'+esc(e.symbol)+' '+esc(e.name)+'</strong></a>':'<span class="ea-trail-edge">'+(direction==='previous'?'最初の元素':'最後の元素')+'</span>';};return '<nav class="ea-trail" aria-label="前後の元素を読む">'+link(n.previous,"previous")+'<span class="ea-trail-count">'+(n.index+1)+' / '+n.total+'</span>'+link(n.next,"next")+'</nav>';}
function detail(r){const f=r.fact,c=r.candidate;const evidence=f?'<section class="panel ea-fact"><small class="eyebrow">'+esc(f.kind)+' · '+esc(f.date)+'</small><h2>'+esc(f.title)+'</h2><p>'+esc(f.text)+'</p><p class="ea-source">参考資料：'+links(f.sources)+'</p>'+(f.route?'<a class="btn" href="'+f.route+'">関連する学習へ ›</a>':'')+'</section>':'<section class="panel ea-fact"><h2>個別の科学資料を調べる</h2><p>この展示の個別発見解説は未収録です。原子番号・周期表上の位置を確認し、原資料で研究の内容を調べよう。</p><p class="ea-source">'+links([["PubChem 元素資料",r.source],["IUPAC 周期表",iupac]])+'</p></section>';const candidate=c?'<aside class="panel ea-candidate"><strong>写真資料：採用保留・審査中</strong><p>'+esc(c.note)+'</p><a class="btn" href="#gallery/specimen-candidates">写真候補の審査記録を見る ›</a></aside>':'';
return '<section class="ea-focus" data-archive-detail="'+r.z+'"><div class="panel ea-identity">'+tile(r)+'<div><small>'+esc(r.category.short)+'</small><h2>'+esc(r.name)+'の研究資料</h2><p>第'+r.period+'周期'+(r.group?' ／ '+r.group+'族':' ／ 系列表示')+'</p><p>実物標本写真は未収録です。</p><a class="btn" href="#element/'+r.z+'">元素図鑑へ ›</a></div></div>'+evidence+protonTally(r.z)+candidate+'<p class="ea-note">原子番号は元素を区別する基本情報です。未確認の外観・単体の状態・物性は、この数え方の図から判断できません。</p>'+archiveTrail(r.z)+'<a class="btn" href="#gallery/evidence/'+r.category.id+'">同じ展示テーマへ ›</a></section>';}
export function archivePage(id){const selected=typeof id==="string"&&/^[1-9][0-9]{0,2}$/.test(id)?archiveRecord(Number(id)):null;const active=selected?.category.id??(archiveCategories.some(c=>c.id===id)?id:"all"),ids=archiveSelection(active),group=archiveCategories.find(c=>c.id===active);
const nav='<nav class="ea-nav" aria-label="研究資料の展示を選ぶ"><a class="ea-filter" href="#gallery/evidence"'+(active==="all"?' aria-current="page"':'')+'><b>すべて</b><span>'+archiveElements.length+'元素</span></a>'+archiveCategories.map(c=>'<a class="ea-filter" href="#gallery/evidence/'+c.id+'"'+(active===c.id?' aria-current="page"':'')+'><b>'+esc(c.short)+'</b><span>'+archiveSelection(c.id).length+'元素</span></a>').join("")+'</nav>';
const cards=ids.map(z=>{const r=archiveRecord(z);return '<a class="ea-card" data-archive-z="'+z+'" href="#gallery/evidence/'+z+'"'+(selected?.z===z?' aria-current="true"':'')+'>'+tile(r)+'<span>'+esc(r.fact?.title??r.category.short)+'</span><small>研究資料へ ›</small></a>';}).join("");
return '<section class="ea-shell"><header class="gallery-museum-head"><div class="eyebrow">ELEMENT EVIDENCE ARCHIVE</div><h1>写真のない元素の研究館</h1><p>実物写真が未収録の'+archiveElements.length+'元素。写真がないことと、元素が存在しないことは別です。</p><a class="btn back" href="#atlas">全118元素の図鑑へ ›</a> <a class="btn back" href="#gallery">実物写真の展示へ ›</a></header>'+nav+(selected?detail(selected):'')+'<section class="panel ea-list"><h2>'+esc(group?.title??"研究資料を選ぶ")+'</h2>'+(group?'<p>'+esc(group.note)+'</p>':'')+'<p class="ea-note">元素カードは記号デザインで、実物標本写真ではありません。</p><div class="ea-grid">'+cards+'</div>'+(!ids.length?'<p>この展示の対象元素は現在ありません。</p>':'')+'</section><p class="gallery-observe-note">実物の採集・実験は行いません。科学資料の参照と専門家監修済みであることは別です。</p><p class="ea-source">'+links([["IUPAC 周期表",iupac]])+'</p></section>';}
export function archiveReviewRows(){return archiveElements.map(z=>{const r=archiveRecord(z);return [z,r.symbol,r.name,r.category.id,r.protons,r.candidate?.status??"未収録",r.fact?.kind??"個別解説未収録",r.fact?.date??"",r.fact?.text??"",r.source,(r.fact?.sources??[]).map(x=>x[1]).join(" / "),archiveCheckedAt];});}
