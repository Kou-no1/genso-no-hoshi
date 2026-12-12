// v2.7: visual research sheets. Pure data rendering; no stored answers or student data.
import {byZ,rows} from "./elements.js";
import {verifiedPhotos} from "./verified-photos.js";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const researchWorksheetId="genso-classroom-element-research-v2";
// Reuse only verified, safe-to-view photos that fit the 38 mm print frame at >=300 ppi.
export const researchPhotoIds=[6,13,14,26,29,47,79,83];
export function researchSheetModel(z){
 if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;
 const e=byZ[z],r=rows.findIndex(row=>row.includes(z)),c=rows[r].indexOf(z);
 const p=researchPhotoIds.includes(z)?verifiedPhotos[z]:null;
 return {z,symbol:e.symbol,name:e.name,period:e.period,group:e.group,row:r,col:c,photo:p||null,uncertain:e.state==="未確定・推定を含む",route:"element/"+z,lessonId:"research-"+String(z).padStart(3,"0")};
}
export const researchWorksheetSpecs=Object.keys(byZ).map(Number).map(z=>{
 const m=researchSheetModel(z);return {worksheetId:researchWorksheetId,lessonId:m.lessonId,z,operation:"観察・分類・比較・根拠説明",route:m.route,visual:m.photo?"周期表の位置図・標本写真":"周期表の位置図・観察枠",writing:"観察事実・根拠・比較・スケッチ・次の問い",photoSource:m.photo?.page||"",license:m.photo?.licenseName||"",review:"未レビュー"};
});
export function researchLocator(z,color=false){
 const m=researchSheetModel(z);if(!m)return "";
 const cell=10,gap=1,x0=17,y0=13;
 const position=rows.flatMap((row,r)=>row.map((v,c)=>{
   if(v==null)return "";const x=x0+c*(cell+gap),y=y0+r*(cell+gap)+(r>=7?5:0);
   if(typeof v!=="number")return '<rect x="'+x+'" y="'+y+'" width="10" height="10" fill="#fff" stroke="#9ba6ae" stroke-dasharray="2 1"/>';
   const hit=v===z;return '<rect data-locator-z="'+v+'" '+(hit?'data-locator-selected="true" ':"")+'x="'+x+'" y="'+y+'" width="10" height="10" rx=".65" fill="'+(hit?(color?"#d4e9f5":"#d9d9d9"):"#fff")+'" stroke="'+(hit?"#172b3c":"#a2aeb6")+'" stroke-width="'+(hit?1.8:.55)+'"/>'+(hit?'<text x="'+(x+5)+'" y="'+(y+7)+'" font-size="6.4" font-weight="bold" text-anchor="middle" fill="#152637">'+esc(m.symbol)+'</text>':"");
 }).join("")).join("");
 const top=[1,2,3,13,14,15,16,17,18].map(n=>'<text x="'+(x0+(n-1)*11+5)+'" y="8" font-size="5.5" text-anchor="middle" fill="#344858">'+n+'</text>').join("");
 const side=rows.map((_,r)=>'<text x="14" y="'+(y0+r*11+(r>=7?5:0)+7)+'" font-size="6" text-anchor="end" fill="#344858">'+(r===7?"La–Lu":r===8?"Ac–Lr":r+1)+'</text>').join("");
 return '<figure class="cr-locator"><svg viewBox="0 0 218 119" role="img" aria-label="'+esc(m.name+"の周期表での位置")+'">'+top+side+position+'</svg><figcaption>太枠：'+esc(m.symbol)+' ／ 第'+m.period+'周期'+(m.group?'・第'+m.group+'族':'・'+(m.row===7?'ランタノイド':'アクチノイド'))+'</figcaption></figure>';
}
const field=(title,body)=>'<section class="cr-field"><h3>'+esc(title)+'</h3>'+body+'</section>';
const lines=(n=2)=>'<div class="cr-writing" aria-label="記入欄">'+Array.from({length:n},()=>'<div></div>').join("")+'</div>';
function referencePhoto(m){
 const p=m.photo;if(!p)return '<div class="cr-no-photo"><b>観察の準備</b><p>図鑑や本で、単体・化合物・用途のどれを見ているか確かめよう。</p><p>標本写真がない場合や不明な性質は「未確認」と書いてよい。</p></div>';
 const file=p.page.split("/").pop().replace(/^File:/,"");
 return '<figure class="cr-photo"><img src="'+esc(p.local)+'" alt="'+esc(p.caption)+'" loading="eager"><figcaption>'+esc(p.caption)+'（標本写真）<br>© '+esc(p.credit)+' ／ <a href="'+esc(p.license)+'" target="_blank" rel="noopener noreferrer">'+esc(p.licenseName)+'</a><br><a href="'+esc(p.page)+'" target="_blank" rel="noopener noreferrer">Commons: '+esc(decodeURIComponent(file))+'</a><small>縮小・WebP化済み</small></figcaption></figure>';
}
export function researchVisualBody(z,ink="mono"){
 const m=researchSheetModel(z);if(!m)return "";
 return '<div class="cr-visual '+(ink==="color"?"cr-color":"cr-mono")+'" data-research-element="'+z+'" data-worksheet-id="'+researchWorksheetId+'"><div class="cr-intro"><div class="cr-identity"><span class="cr-symbol"><small>'+z+'</small><b>'+esc(m.symbol)+'</b></span><div><small>調べる元素</small><h2>'+esc(m.name)+'</h2><p>原子番号 '+z+'</p></div></div>'+researchLocator(z,ink==="color")+referencePhoto(m)+'</div><p class="cr-guide"><b>調べる → 比べる → 根拠を書く</b>　図鑑や安全な資料で観察しよう。薬品・危険物を採集したり、触ったりしません。'+(m.uncertain?' この元素の単体の性質には未確定・推定が含まれます。':"")+'</p><div class="cr-grid">'+
 field("① 基本情報と分類",'<p>常温付近の単体の状態：＿＿＿＿＿＿</p><p>仲間・周期表で気づいたこと：</p>'+lines(1))+
 field("② 観察した事実",'<p>色・形・性質など、資料で確かめたこと。</p>'+lines(2))+
 field("③ 身近な用途と材料",'<p>単体・化合物・合金のどれ？</p>'+lines(2))+
 field("④ 比較して考える",'<p>比べる元素：＿＿＿＿　違い・共通点</p>'+lines(2))+
 field("⑤ スケッチ・模式図",'<p>見たものを描き、名前や特徴を書こう。</p><div class="cr-sketch" aria-label="観察スケッチ欄"></div>')+
 field("⑥ 根拠・次の問い",'<p>どの資料の何を根拠にした？</p>'+lines(2)+'<p>次に調べたいこと：</p>'+lines(1))+
 '</div><div class="cr-source"><strong>資料の記録</strong>（本・サイト・ページなど）<div class="cr-source-line"></div><small>図鑑で発見の歴史・名前の由来も調べてみよう。判断できないときは「未確認」と記入。</small></div></div>';
}
