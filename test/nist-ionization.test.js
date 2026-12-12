import test from "node:test";
import assert from "node:assert/strict";
import {nistIonization,nistIonizationSource,ionizationRecord,ionizationDisplay,ionizationMark,ionizationStatus,ionizationChanges,legacyIonization} from "../src/nist-ionization.js";
import {trendPage,trendState,trendAct,trendValue} from "../src/periodic-trends.js";
import {elementEvidencePanel} from "../src/atlas-evidence.js";
test("complete 108-row transcription with source markers and no inferred tail",()=>{
 assert.equal(Object.keys(nistIonization).length,108);
 assert.deepEqual(Object.values(nistIonization).filter(r=>r.kind==="theoretical").map(r=>r.z),[1,104,105]);
 assert.deepEqual(Object.values(nistIonization).filter(r=>r.kind==="semiempirical").map(r=>r.z),[59,91,100,101,106,107,108]);
 for(let z=1;z<=108;z++){const r=ionizationRecord(z);assert.equal(r.z,z);assert.ok(r.value>0&&r.value<25);assert.equal(trendValue(z,"ion"),r.value);}
 for(let z=109;z<=118;z++){assert.equal(ionizationRecord(z),null);assert.equal(trendValue(z,"ion"),null);}
 assert.equal(ionizationRecord(43).sourceValue,"7.11938");assert.equal(ionizationRecord(103).value,4.96);
 assert.equal(ionizationDisplay(104),"6.02 eV△");assert.equal(ionizationDisplay(91),"5.89 eV◇");assert.equal(ionizationDisplay(105),"6.8 eV△");
 assert.equal(ionizationDisplay(33),"9.789 eV");
 assert.equal(Object.keys(legacyIonization).length,36);
 assert.deepEqual(ionizationChanges().map(r=>r.z),[32,33]);
});
test("plot shapes, raw provenance and null values visible without relying on color",()=>{
 let s=trendAct(trendState(),"mission","ion-heavy");
 const h=trendPage(s);assert.match(h,/data-ion-kind="theoretical"/);assert.match(h,/data-ion-kind="semiempirical"/);
 assert.match(h,/NIST ASD v5.12/);assert.match(h,/109〜118番/);
 assert.equal(ionizationMark(104),"△");assert.equal(ionizationMark(106),"◇");assert.equal(ionizationMark(43),"");
 assert.match(elementEvidencePanel(104),/NIST原資料：\(6\.02\) eV/);
 assert.match(elementEvidencePanel(91),/半経験的推定値/);assert.match(elementEvidencePanel(118),/今回のNIST一覧に値なし/);
 assert.ok(elementEvidencePanel(43).includes(nistIonizationSource.url.replace(/&/g,"&amp;")));
});
