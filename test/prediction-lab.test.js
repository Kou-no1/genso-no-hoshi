import test from "node:test";
import assert from "node:assert/strict";
import {byZ,rows} from "../src/elements.js";
import {metricValue} from "../src/compare.js";
import {predictionCases,predictionState,predictionAct,predictionResult,predictionPage} from "../src/prediction-lab.js";
test("three cases have one correct interval calculated from canonical atomic weights",()=>{
 assert.equal(predictionCases.length,3);
 for(const c of predictionCases){
  assert.ok(byZ[c.z]);assert.ok(c.source.every(url=>url.startsWith("https://periodic-table.rsc.org/")));
  assert.equal(c.ranges.filter((_,i)=>predictionResult(c.id,i).correct).length,1);
  const v=metricValue(c.z,"mass");
  assert.ok(metricValue(c.neighbors[0],"mass")<v&&metricValue(c.neighbors[1],"mass")>v);
  if(c.axis==="column")for(const z of c.neighbors)assert.equal(byZ[z].group,byZ[c.z].group);
  else assert.deepEqual(c.neighbors,[c.z-1,c.z+1]);
  assert.equal(predictionResult(c.id,99),null);
 }
 assert.equal(predictionResult("bad",0),null);
});
test("prediction result is hidden before successful check; reset and invalid actions safe",()=>{
 let s=predictionState("eka-aluminium");
 assert.equal(s.choice,null);assert.deepEqual(predictionAct(s,"check"),s);
 assert.deepEqual(predictionAct(s,"choose",3),s);
 assert.doesNotMatch(predictionPage(s),/予測成功！|エカアルミニウム/);
 s=predictionAct(s,"choose",0);s=predictionAct(s,"check");
 assert.match(predictionPage(s),/範囲を見直そう/);assert.doesNotMatch(predictionPage(s),/エカアルミニウム/);
 s=predictionAct(s,"choose",1);assert.equal(s.checked,false);s=predictionAct(s,"check");
 assert.match(predictionPage(s),/予測成功！ ガリウム/);assert.match(predictionPage(s),/原子量約68/);
 assert.deepEqual(predictionAct(s,"reset"),predictionState("eka-aluminium"));
 assert.equal(predictionState("bad").caseId,"eka-aluminium");
});
test("modern-fragment disclaimer and explicit historical references on every page",()=>{
 for(const c of predictionCases){
  const s=predictionState(c.id),h=predictionPage(s);
  assert.match(h,/当時の周期表の再現ではありません/);
  assert.equal((h.match(/data-prediction-choice=/g)||[]).length,3);
  assert.equal((h.match(/class="pl-tile pl-unknown"/g)||[]).length,1);
  for(const url of c.source)assert.ok(h.includes(url));
 }
});
