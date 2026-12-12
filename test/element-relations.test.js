import test from "node:test";
import assert from "node:assert/strict";
import {elements,byZ} from "../src/elements.js";
import {relationSeed,elementRelations,relationCompareIds,explicitComparison,relationsPage} from "../src/element-relations.js";
test("all 118 relation views reproduce existing positions and family classification without self links",()=>{
 for(const e of elements){
  const {element,sections:[g,p,f]}=elementRelations(e.z);assert.equal(element,e);
  assert.deepEqual(g.ids,e.group===null?[]:elements.filter(x=>x.z!==e.z&&x.group===e.group).map(x=>x.z));
  assert.deepEqual(p.ids,elements.filter(x=>x.z!==e.z&&x.period===e.period).map(x=>x.z));
  assert.deepEqual(f.ids,elements.filter(x=>x.z!==e.z&&x.family===e.family).map(x=>x.z));
  for(const s of [g,p,f]){const ids=relationCompareIds(e.z,s.ids);assert.equal(ids[0],e.z);assert.ok(ids.length<=3);assert.equal(ids.length,new Set(ids).size);if(ids.length>1)assert.deepEqual(explicitComparison(ids.join("-")),ids);}
 }
});
test("series and hydrogen are not conflated with group numbers or chemical family",()=>{
 const h=elementRelations(1).sections;assert.ok(h[0].ids.includes(3));assert.ok(!h[2].ids.includes(3));assert.match(h[0].note,/水素は1族ですがアルカリ金属ではありません/);
 const la=elementRelations(57).sections;assert.deepEqual(la[0].ids,[]);assert.ok(la[1].ids.includes(71));assert.ok(la[2].ids.includes(71));
 const ac=elementRelations(89).sections;assert.deepEqual(ac[0].ids,[]);assert.ok(ac[1].ids.includes(103));
});
test("comparison URLs are strict and invalid relation seeds are safe",()=>{
 assert.deepEqual(explicitComparison("26-27-28"),[26,27,28]);assert.deepEqual(explicitComparison("1-8"),[1,8]);
 for(const bad of ["1-1","0-1","1-119","1-2-3-4","<img>","26",undefined])assert.equal(explicitComparison(bad),null);
 for(const bad of [null,undefined,"<img>","119","-1",NaN])assert.equal(relationSeed(bad),6);
 const html=relationsPage("26");for(const id of ["group","period","family"]){assert.ok(html.includes('data-relation="'+id+'"'));assert.ok(html.includes('data-relation-compare="'+id+'"'));}
 assert.match(html,/#compare\/26-/);assert.match(html,/#element\/26/);assert.ok(!relationsPage("57").includes('data-relation-compare="group"'));
});
