import test from "node:test";
import assert from "node:assert/strict";
import {elements,rows,byZ,searchElements,worlds,families} from "../src/elements.js";
import {normalize,initial,discover,save,load} from "../src/storage.js";
test("118 distinct elements and consecutive IDs",()=>{assert.equal(elements.length,118);assert.equal(new Set(elements.map(e=>e.symbol)).size,118);assert.deepEqual(elements.map(e=>e.z),Array.from({length:118},(_,i)=>i+1));});
test("periodic table 18 columns and each ID once",()=>{assert.ok(rows.every(r=>r.length===18));assert.deepEqual(rows.flat().filter(n=>typeof n==="number").sort((a,b)=>a-b),elements.map(e=>e.z));});
test("period group examples",()=>{assert.equal(byZ[1].group,1);assert.equal(byZ[2].group,18);assert.equal(byZ[26].group,8);assert.equal(byZ[57].period,6);assert.equal(byZ[71].group,null);assert.equal(byZ[89].period,7);assert.equal(byZ[113].group,13);assert.equal(byZ[118].group,18);assert.equal(byZ[1].family,"nonmetal");assert.equal(byZ[17].family,"halogen");assert.equal(byZ[60].family,"lanth");assert.ok(elements.every(e=>families.some(f=>f[0]===e.family)));});
test("search names, kana, symbols, full-width and numbers",()=>{for(const q of ["鉄","てつ","テツ","Fe","Ｆｅ","26"])assert.ok(searchElements(q).some(e=>e.z===26));assert.equal(searchElements("26").length,1);assert.equal(searchElements("","all","液体").length,2);assert.ok(searchElements("","noble").every(e=>e.family==="noble"));assert.deepEqual(searchElements("","all","all",true,[1]).map(e=>e.z),[1]);});
test("mission data is valid",()=>{assert.equal(worlds.length,4);assert.equal(worlds.flatMap(w=>w.questions).length,12);for(const w of worlds)for(const q of w.questions){assert.ok(byZ[q.z]);assert.ok(q.choices.includes(q.z));assert.equal(new Set(q.choices).size,3);assert.ok(q.choices.every(z=>byZ[z]));}});
test("versioned storage rejects corrupt data and deduplicates",()=>{assert.deepEqual(normalize({version:0,found:[1]}),initial());assert.deepEqual(normalize({version:1,found:[1,1,0,119,"2",118]}).found,[1,118]);assert.deepEqual(discover(discover(initial(),26),26).found,[26]);});
test("storage roundtrip and failure",()=>{const m=new Map(),s={getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};assert.ok(save(s,discover(initial(),1)));assert.deepEqual(load(s).found,[1]);assert.equal(save(undefined,initial()),false);assert.deepEqual(load(undefined),initial());});

test("bismuth has no stable isotope",()=>{assert.equal(byZ[83].radioactive,true);});
