import test from "node:test";
import assert from "node:assert/strict";
import {trendValue,trendText,trendStatus,trendIds,trendBand,trendPlotData,trendState,trendAct,trendPage,trendMetrics,covalentRadius,electronegativity,trendMissions,firstIonization,trendShells,trendAtomComparison} from "../src/periodic-trends.js";
import {metricValue} from "../src/compare.js";
import {byZ} from "../src/elements.js";
test("source snapshot coverage and sentinel values; never substitute zero for missing",()=>{
 assert.equal(Object.keys(covalentRadius).length,83);assert.equal(Object.values(electronegativity).filter(v=>v!==null).length,76);
 for(let z=1;z<=118;z++){assert.equal(trendValue(z,"mass"),metricValue(z,"mass"));if(z>83){assert.equal(trendValue(z,"radius"),null);assert.equal(trendValue(z,"en"),null)}}
 assert.equal(trendValue(11,"radius"),155);assert.equal(trendValue(17,"radius"),99);assert.equal(trendValue(9,"en"),3.98);assert.equal(trendValue(19,"en"),0.82);
 for(const z of [2,10,18,61,63,65,70]){assert.equal(trendValue(z,"en"),null);assert.equal(trendStatus(z,"en"),"資料値なし");assert.equal(trendBand(z,"en"),-1)}
 assert.ok(trendValue(18,"mass")>trendValue(19,"mass"));assert.equal(trendText(118,"mass"),"標準原子量なし");
 assert.equal(trendValue(0,"mass"),null);assert.equal(trendValue(6,"bad"),null);
});
test("scope filters and selected cells are consistent with canonical periodic table",()=>{
 assert.deepEqual(trendIds("period2"),[3,4,5,6,7,8,9,10]);assert.deepEqual(trendIds("period3"),[11,12,13,14,15,16,17,18]);assert.equal(trendIds("period4").length,18);assert.equal(trendIds("all").length,118);
 for(const z of trendIds("group17"))assert.equal(byZ[z].group,17);
 let s=trendState();s=trendAct(s,"element",79);assert.equal(s.scope,"all");assert.equal(s.z,79);s=trendAct(s,"scope","period2");assert.equal(s.z,3);
 assert.deepEqual(trendAct(s,"metric","bad"),s);assert.deepEqual(trendAct(s,"element",999),s);
 for(const m of trendMissions){const q=trendAct(s,"mission",m.id);assert.ok(trendIds(q.scope).includes(q.z));assert.equal(q.metric,m.metric);}
});
test("plots omit missing observations; table keeps 118 selectable IDs and accessible values",()=>{
 for(const metric of Object.keys(trendMetrics)){
  const s={...trendState(),scope:"all",metric},h=trendPage(s);
  const data=trendPlotData("all",metric);assert.equal(data.length,118);
  assert.equal((h.match(/class="tr-cell/g)||[]).length,118);
  assert.equal((h.match(/data-tr-plot-z=/g)||[]).length,data.filter(p=>p.value!==null).length);
  assert.ok(data.every(p=>p.ratio===null||p.ratio>=0&&p.ratio<=1));assert.match(h,/欠損値は点を描きません/);assert.match(h,/数値一覧/);
 }
});

test("NIST first ionization data preserves source values and all 108 rows",()=>{
 assert.equal(Object.keys(firstIonization).length,108);
 assert.equal(trendValue(1,"ion"),13.598434599702);assert.equal(trendValue(2,"ion"),24.587389011);
 assert.equal(trendText(11,"ion"),"5.139 eV");assert.equal(trendText(36,"ion"),"14.000 eV");
 assert.ok(trendValue(7,"ion")>trendValue(8,"ion"));assert.ok(trendValue(4,"ion")>trendValue(5,"ion"));
 assert.equal(trendValue(37,"ion"),4.1771281);assert.equal(trendValue(109,"ion"),null);assert.equal(trendValue(118,"ion"),null);assert.equal(trendBand(118,"ion"),-1);
});
test("shell counts are valid and comparisons can pin, switch, clear, and preserve selection",()=>{
 for(let z=1;z<=36;z++){const a=trendShells(z);assert.ok(a,z);assert.equal(a.reduce((s,v)=>s+v,0),z);assert.equal(a.length,byZ[z].period);}
 assert.deepEqual(trendShells(11),[2,8,1]);assert.deepEqual(trendShells(19),[2,8,8,1]);assert.equal(trendShells(37),null);
 let s=trendAct(trendState(),"mission","shell-down");assert.equal(s.reference,11);assert.equal(s.z,19);
 const h=trendAtomComparison(s);assert.match(h,/data-tr-atom="11"/);assert.match(h,/data-tr-atom="19"/);assert.match(h,/196 pm/);assert.match(h,/155 pm/);
 assert.equal((h.match(/class="tr-electrons"/g)||[]).length,7);
 s=trendAct(s,"pin");assert.equal(s.reference,19);s=trendAct(s,"element",11);assert.equal(s.reference,19);
 s=trendAct(s,"metric","ion");assert.equal(s.reference,19);s=trendAct(s,"clear-reference");assert.equal(s.reference,null);assert.match(trendAtomComparison(s),/比較に固定/);
});

test("expanded source values retain explicit gaps and fixed chart bounds",()=>{
 const checks=[[37,210,.82],[54,131,2.6],[55,232,.79],[61,173,null],[71,162,1.27],[79,124,2.54],[83,151,2.02]];
 for(const [z,r,en] of checks){assert.equal(trendValue(z,"radius"),r);assert.equal(trendValue(z,"en"),en);}
 assert.equal(trendMetrics.radius.max,250);assert.equal(trendStatus(84,"radius"),"今回の収録範囲外");assert.equal(trendStatus(37,"ion"),"NIST評価資料値（無印）");assert.equal(trendStatus(109,"ion"),"今回のNIST一覧に値なし");assert.equal(trendIds("first83").length,83);assert.equal(trendIds("period5").length,18);assert.equal(trendIds("period6").length,32);
 const s=trendState(79);assert.equal(s.z,79);assert.equal(s.scope,"all");assert.match(trendPage(s),/124 pm/);assert.equal(trendState(119).z,11);
});
