import {courseEntry,courseResume} from "./grade-course.js";
import {passportEntry} from "./passport.js";
import {fieldArtSource} from "./field-art.js";
import {rows,families,byZ} from "./elements.js";
// Shared visual language: consistent stroke icons, group hierarchy and compact navigation.
export const uiIcons={
 home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
 map:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 atlas:'<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v15c-3-1-6-1-9 1-3-2-6-2-9-1zM12 6v15M6 9h3m-3 4h3m6-4h3m-3 4h3"/>',
 quest:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-3 6-6 3 3-6zM12 2v2m0 16v2M2 12h2m16 0h2"/>',
 lab:'<path d="M9 3h6M10 3v7l-6 9a1.4 1.4 0 0 0 1.2 2h13.6a1.4 1.4 0 0 0 1.2-2l-6-9V3M7.5 15h9"/><circle cx="12" cy="17.5" r=".8"/>',
 tower:'<path d="M12 2 9 5h6zM8 6h8v4H8zM6 10h12v5H6zM4 15h16v6H4zM9 21v-3h6v3"/>',
 collection:'<rect x="7" y="3" width="14" height="15" rx="2"/><path d="M17 21H5a2 2 0 0 1-2-2V7m11 0 1.3 2.6 2.7.4-2 2 .5 2.8-2.5-1.4-2.5 1.4.5-2.8-2-2 2.7-.4z"/>',
 compare:'<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
 classroom:'<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M7 21h10m-5-5v5M7 7h10m-10 4h6"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 filter:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/>',
 more:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 offline:'<path d="M3 8a14 14 0 0 1 18 0M6 12a9 9 0 0 1 12 0m-9 4a4 4 0 0 1 6 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/>'
};
export function uiIcon(id){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+(uiIcons[id]||uiIcons.home)+'</svg>'}
export const uiNav=[["home","ホーム"],["map","周期表"],["atlas","図鑑"],["quest","探検"],["lab","研究所"],["tower","研究塔"],["collection","カード"],["classroom","教材"]];
export function uiNavigation(current){return uiNav.map(([id,label])=>'<a href="#'+id+'" '+(current===id?'aria-current="page"':'')+'><span class="nav-icon">'+uiIcon(id)+'</span><strong>'+label+'</strong></a>').join("")}
const uiMenu=[
 {id:"map",tag:"01 · EXPLORE",title:"周期表",kana:"しゅうきひょう",desc:"118元素の位置と仲間を調べる",art:"periodic"},
 {id:"atlas",tag:"02 · DISCOVER",title:"元素図鑑",kana:"げんそずかん",desc:"標本・使い道・発見の物語",art:"atlas"},
 {id:"quest",tag:"03 · ADVENTURE",title:"元素の大冒険",kana:"げんそ・だいぼうけん",desc:"7つの世界で手がかりを探す",art:"quest"},
 {id:"lab",tag:"04 · SCIENCE LAB",title:"バーチャル研究所",kana:"けんきゅうじょ",desc:"研究室で科学を体験",art:"lab"},
 {id:"tower",tag:"CHALLENGE",title:"元素研究者の塔",kana:"げんそけんきゅうしゃのとう",desc:"100階の総合クイズ"},
 {id:"collection",tag:"COLLECTION",title:"元素カード",kana:"げんそ",desc:"発見したカードを育てる"},
 {id:"compare",tag:"COMPARISON",title:"元素くらべ",kana:"げんそ",desc:"2〜3元素の性質を比較"},
 {id:"classroom",tag:"FOR CLASSROOM",title:"授業・教材作成室",kana:"じゅぎょう・きょうざいさくせいしつ",desc:"プリントと大型画面で学ぶ"}
];
// Purpose-led entrances: photos and generated scene art are kept separate from data-based previews.
function uiArt(id){
 if(id==="atlas")return '<div class="specimen-mosaic" aria-hidden="true"><img src="./assets/specimens/079.webp" alt="" loading="eager" decoding="async"><img src="./assets/specimens/083.webp" alt="" loading="lazy" decoding="async"><img src="./assets/specimens/016.webp" alt="" loading="lazy" decoding="async"></div>';
 if(id==="quest")return '<img src="'+fieldArtSource("mine")+'" alt="" decoding="async">';
 if(id==="lab")return '<div class="entry-lab-preview" aria-hidden="true"><svg viewBox="0 0 160 100"><g stroke="#f6f0e3" stroke-width="6" stroke-linecap="round"><path d="M80 39L46 66M80 39L114 66"/></g><circle cx="80" cy="39" r="22" fill="#ca4a4b" stroke="#f8aeaa" stroke-width="2"/><circle cx="46" cy="66" r="15" fill="#ebf4f8" stroke="#91b3c7"/><circle cx="114" cy="66" r="15" fill="#ebf4f8" stroke="#91b3c7"/><text x="80" y="45" text-anchor="middle" fill="#fff" font-size="18" font-weight="bold">O</text><g fill="#18334c" font-size="12" font-weight="bold" text-anchor="middle"><text x="46" y="70">H</text><text x="114" y="70">H</text></g></svg><span>水分子 H₂O</span></div>';
 const familyColors=Object.fromEntries(families.map(f=>[f[0],f[2]]));
 return '<div class="entry-periodic" aria-hidden="true"><div class="entry-table">'+rows.flat().map(z=>Number.isInteger(z)?'<i style="--cell:'+familyColors[byZ[z].family]+'"></i>':'<i class="blank"></i>').join("")+'</div><span>118元素</span></div>';
}
const entryLabels={
 map:["周期表でさがす","<ruby>周期表<rt>しゅうきひょう</rt></ruby>でさがす","118元素の位置と仲間"],
 atlas:["元素のひみつを調べる","<ruby>元素<rt>げんそ</rt></ruby>のひみつを<ruby>調<rt>しら</rt></ruby>べる","実物資料・使い道・発見の物語"],
 quest:["元素を探しに行く","<ruby>元素<rt>げんそ</rt></ruby>を<ruby>探<rt>さが</rt></ruby>しに<ruby>行<rt>い</rt></ruby>く","7つの世界で手がかりを発見"],
 lab:["研究室でためす","<ruby>研究室<rt>けんきゅうしつ</rt></ruby>でためす","原子・分子・熱・光などを操作"],
 tower:["100階に挑戦する","100<ruby>階<rt>かい</rt></ruby>に<ruby>挑戦<rt>ちょうせん</rt></ruby>する","研究者の塔・総合クイズ"],
 collection:["元素カードを育てる","<ruby>元素<rt>げんそ</rt></ruby>カードを<ruby>育<rt>そだ</rt></ruby>てる","発見と研究の記録"],
 compare:["元素の性質をくらべる","<ruby>元素<rt>げんそ</rt></ruby>の<ruby>性質<rt>せいしつ</rt></ruby>をくらべる","2〜3元素を表・グラフで比較"],
 classroom:["プリント・授業資料を作る","プリント・<ruby>授業資料<rt>じゅぎょうしりょう</rt></ruby>を作る","先生・保護者向け教材作成室"]
};
export const primaryEntryIds=["quest","atlas","map","lab"];
function uiMenuCard(item,ruby,visual){
 const [name,reading,desc]=entryLabels[item.id];
 return '<a class="home-mode '+(visual?"visual-mode":"utility-mode")+' mode-'+item.id+'" href="#'+item.id+'" aria-label="'+name+'。'+desc+'">'+(visual?'<div class="mode-art">'+uiArt(item.art)+'</div>':'<span class="utility-icon">'+uiIcon(item.id)+'</span>')+'<div class="mode-content"><h3>'+(ruby?reading:name)+'</h3><p>'+desc+'</p></div><span class="mode-arrow" aria-hidden="true">'+uiIcon("arrow")+'</span></a>'
}
export function uiHome(data,towerCleared,fieldDone,ruby,nextStep='',beginner='',started=false,courseChoice=null){
 const primary=primaryEntryIds.map(id=>uiMenu.find(m=>m.id===id));
 return '<section class="home-hero master-hero"><div class="home-hero-copy"><div class="eyebrow">MANABITANE SCIENCE</div><h1>世界は、元素でできている。</h1><p>118の元素をめぐる科学探検へ。</p></div><div class="home-hero-visual"><img src="'+fieldArtSource("space")+'" alt="" decoding="async" fetchpriority="high"></div><span class="hero-art-note">科学探検の概念イラスト</span></section><section class="home-section master-primary" aria-label="学習の入口"><div class="home-section-head"><h2>今日は何をする？</h2>'+courseEntry()+'</div>'+courseResume(courseChoice,data)+'<div class="home-mode-grid">'+primary.map(m=>uiMenuCard(m,ruby,true)).join("")+'</div></section>'+passportEntry(data)+beginner+(started?nextStep:"")+'<section class="home-progress-panel" aria-label="学習の記録"><div class="home-progress-top"><h2>きみの探究記録</h2><a href="#research-log">研究の記録 '+uiIcon("arrow")+'</a></div><div class="home-progress-grid">'+[["発見した元素",data.found.length,118,"collection"],["探検の調査",fieldDone,35,"quest"],["研究塔",towerCleared,100,"tower"]].map(([label,n,total,route])=>'<a class="home-stat" href="#'+route+'"><small>'+label+'</small><strong>'+n+'<span> / '+total+'</span></strong><progress value="'+n+'" max="'+total+'" aria-label="'+label+'"></progress></a>').join("")+'</div></section>'+(started?"":nextStep)+'<section class="home-section"><div class="home-section-head"><h2>もっと学ぶ</h2><p>知識を深め、記録に残そう</p></div><div class="home-utility-grid">'+uiMenu.slice(4).map(m=>uiMenuCard(m,ruby,false)).join("")+'</div></section><section class="home-feature"><div class="feature-emblem"><span>06</span><strong>C</strong></div><div><small>元素のひみつ</small><h2>同じ元素、ちがう姿。</h2><p>ダイヤモンドと黒鉛は、どちらも炭素からできている。</p></div><a class="btn" href="#element/6">調べる '+uiIcon("arrow")+'</a></section>'
}
 
export const uiMobileNav=[["home","ホーム"],["map","周期表"],["atlas","図鑑"],["quest","探検"],["more","メニュー"]];
export function uiMobileNavigation(current){
 const primary=["home","map","atlas","quest"],active=primary.includes(current)?current:"more";
 return uiMobileNav.map(([id,label])=>'<a href="#'+id+'" '+(id===active?'aria-current="'+(current===id?"page":"location")+'"':'')+'><span class="nav-icon">'+uiIcon(id)+'</span><strong>'+label+'</strong></a>').join("");
}
export function uiMorePage(ruby){
 return '<section class="more-head"><div class="eyebrow">LEARNING MENU</div><h1>学習メニュー</h1><p>調べる、体験する、挑戦する。やりたいことを選ぼう。</p></section><section class="home-section"><div class="home-section-head"><h2>研究・チャレンジ</h2></div><div class="more-grid">'+[uiMenu.find(m=>m.id==="lab"),...uiMenu.slice(4)].map(m=>uiMenuCard(m,ruby,false)).join("")+'</div></section><section class="home-section"><div class="home-section-head"><h2>使い方と設定</h2></div><div class="more-grid">'+[["guide","はじめての使い方","見つける・集める・研究する","atlas"],["settings","設定と学習記録","ふりがな・見やすさ・バックアップ","settings"],["sources","出典・使い方","資料と画像の出典、安全について","atlas"]].map(([id,label,desc,icon])=>'<a href="#'+id+'" class="home-mode utility-mode"><span class="utility-icon">'+uiIcon(icon)+'</span><div class="mode-content"><h3>'+label+'</h3><p>'+desc+'</p></div><span class="mode-arrow">'+uiIcon("arrow")+'</span></a>').join("")+'</div></section>';
}
