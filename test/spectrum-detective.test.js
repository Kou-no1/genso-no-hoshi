import test from "node:test";
import assert from "node:assert/strict";
import {labSpectra} from "../src/lab-engine.js";
import {spectrumCases,spectrumCandidates,spectrumState,spectrumAct,spectrumMatch,spectrumPosition,spectrumPage} from "../src/spectrum-detective.js";
test("five unknown cases have exactly one matching reference based on identical wavelengths",()=>{
 assert.equal(spectrumCases.length,5);
 assert.equal(new Set(spectrumCases.map(c=>c.id)).size,5);
 assert.deepEqual([...spectrumCases.map(c=>c.z)].sort((a,b)=>a-b),[...spectrumCandidates].sort((a,b)=>a-b));
 for(const c of spectrumCases){
  assert.deepEqual(spectrumCandidates.filter(z=>spectrumMatch(c.id,z).correct),[c.z]);
  assert.equal(spectrumMatch(c.id,c.z).common,labSpectra.find(s=>s.z===c.z).lines.length);
 }
 assert.equal(spectrumMatch("bad",2),null);assert.equal(spectrumMatch("light-01",999),null);
 assert.equal(spectrumPosition(380),0);assert.equal(spectrumPosition(780),100);assert.equal(spectrumPosition(580),50);
});
test("reference selection and check are reversible and don't reveal the answer before check",()=>{
 let s=spectrumState("light-01");assert.equal(s.reference,null);
 assert.deepEqual(spectrumAct(s,"check"),s);assert.deepEqual(spectrumAct(s,"reference",113),s);
 s=spectrumAct(s,"reference",1);assert.equal(s.checked,false);
 s=spectrumAct(s,"check");assert.match(spectrumPage(s),/まだ一致していません/);
 s=spectrumAct(s,"reference",2);assert.equal(s.checked,false);assert.doesNotMatch(spectrumPage(s),/照合成功！/);
 s=spectrumAct(s,"check");const h=spectrumPage(s);assert.match(h,/照合成功！ ヘリウム/);assert.match(h,/href="#element\/2"/);assert.match(h,/light-02/);
 assert.deepEqual(spectrumAct(s,"reset"),spectrumState("light-01"));
 assert.equal(spectrumState("bad").caseId,"light-01");
});
test("all plots use the canonical dataset and retain accessible numeric labels",()=>{
 for(const c of spectrumCases){
  const s=spectrumState(c.id),h=spectrumPage(s),lines=labSpectra.find(x=>x.z===c.z).lines;
  assert.deepEqual([...h.matchAll(/data-wavelength="([\d.]+)"/g)].map(x=>Number(x[1])),lines);
  assert.match(h,/波長の数値/);assert.match(h,/実測データ/);assert.match(h,/色だけでなく位置・数値/);
  assert.equal((h.match(/data-spectrum-reference=/g)||[]).length,5);
 }
});
