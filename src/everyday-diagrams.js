// Semantic observation diagrams, not generated photographs, anatomy plates, or engineering drawings.
// Each region is a conceptual locator for a pre-existing learning part. No quantities or product-specific geometry.
export const everydayDiagrams={
 phone:{caption:"スマートフォンの3つの機能部位を離して示した模式図。実際の配置・縮尺・分解手順ではない。",layout:"phone",regions:[
  {id:"display",x:50,y:22,label:"画面のガラス"},
  {id:"chip",x:28,y:65,label:"半導体チップ"},
  {id:"wiring",x:73,y:65,label:"電子回路の配線"}
 ]},
 battery:{caption:"充電池の正極・負極・電解質を区別する概念図。実際の電池内部の配置・材料・構造を再現したものではない。",layout:"battery",regions:[
  {id:"ions",x:50,y:29,label:"電解質とイオン"},
  {id:"negative",x:22,y:70,label:"負極の材料"},
  {id:"positive",x:78,y:70,label:"正極の材料"}
 ]},
 body:{caption:"骨・血液・体内の水を別々の観察対象として並べた概念図。人体の正確な位置図ではなく、体内の水は全身に存在する。",layout:"body",regions:[
  {id:"bone",x:23,y:38,label:"骨と歯"},
  {id:"blood",x:77,y:38,label:"赤血球"},
  {id:"water",x:50,y:76,label:"体内の水"}
 ]},
 car:{caption:"内燃機関を持つ自動車の部品の例を示した模式図。車種によって部位や材料は異なる。排気装置のない電気自動車には当てはまらない。",layout:"car",regions:[
  {id:"frame",x:29,y:72,label:"車体の骨組み"},
  {id:"light",x:48,y:48,label:"軽量化する部品"},
  {id:"exhaust",x:78,y:72,label:"排気ガスの浄化装置"}
 ]},
 building:{caption:"鉄筋コンクリート建物の構成材料を示す学習用模式図。実際の建物の構造・配筋・寸法を表さない。",layout:"building",regions:[
  {id:"steel",x:22,y:70,label:"鉄筋"},
  {id:"concrete",x:78,y:70,label:"コンクリートの結合材"},
  {id:"window",x:50,y:25,label:"窓ガラス"}
 ]}
};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const art={
 phone:'<i class="em-shape phone-display"></i><i class="em-shape phone-board"></i><i class="em-shape phone-chip"></i><i class="em-shape phone-traces"></i>',
 battery:'<i class="em-shape battery-case"></i><i class="em-shape battery-cap"></i><i class="em-shape battery-neg"></i><i class="em-shape battery-pos"></i><i class="em-shape battery-ion"></i>',
 body:'<i class="em-shape body-bone"></i><i class="em-shape body-blood"></i><i class="em-shape body-water"></i>',
 car:'<i class="em-shape car-body"></i><i class="em-shape car-window"></i><i class="em-shape car-light"></i><i class="em-shape car-beam"></i><i class="em-shape car-exhaust"></i><i class="em-shape car-wheel left"></i><i class="em-shape car-wheel right"></i>',
 building:'<i class="em-shape building-frame"></i><i class="em-shape building-window"></i><i class="em-shape building-steel"></i><i class="em-shape building-concrete"></i>'
};
export function everydayDiagram(room,activePart=null){
 const d=everydayDiagrams[room.id];if(!d)return "";
 const markers=room.parts.map((p,i)=>{
  const r=d.regions.find(r=>r.id===p.id);
  if(!r)return "";
  return '<button type="button" class="em-hotspot" data-everyday-hotspot="'+esc(p.id)+'" aria-controls="em-part-'+esc(p.id)+'" aria-expanded="'+String(activePart===p.id)+'" aria-label="'+(i+1)+' '+esc(p.title)+'を調べる" style="--hx:'+r.x+'%;--hy:'+r.y+'%"><span aria-hidden="true">'+(i+1)+'</span></button>';
 }).join("");
 const legend=room.parts.map((p,i)=>'<li><b>'+(i+1)+'</b><span>'+esc(p.title)+'</span></li>').join("");
 return '<section class="em-diagram-panel" aria-label="'+esc(room.title)+'の部位模式図"><header><div><small>INTERACTIVE MATERIAL MAP</small><h3>番号を押して、部位を調べよう</h3></div><span class="em-model-tag">学習用模式図</span></header><div class="em-blueprint em-blueprint-'+d.layout+'"><div class="em-diagram-art" aria-hidden="true">'+art[d.layout]+'</div>'+markers+'</div><ol class="em-diagram-legend">'+legend+'</ol><p class="em-diagram-caption">'+esc(d.caption)+'</p></section>';
}
