import test from "node:test";
import assert from "node:assert/strict";
import {classKinds,classInitial,classAct,classPageParts} from "../src/classroom-engine.js";
import {classPreview,projectionPage} from "../src/classroom-ui.js";
import {trendShells} from "../src/periodic-trends.js";
import {byZ} from "../src/elements.js";
import {atomThreePage,atomThreeState,atomThreeSpecies} from "../src/atom-three.js";
test("electron shell worksheet uses exact canonical shell populations and separates pupil key",()=>{
 let s={...classInitial(),kind:"atom-sheet",atomZ:11,printPart:"both"};
 const h=classPreview(s);assert.equal((h.match(/class="class-sheet portrait"/g)||[]).length,2);
 assert.match(h,/年/);assert.match(h,/中性原子/);assert.match(h,/Na/);
 const q=h.slice(0,h.indexOf("解答・解説"));assert.match(q,/○/);
 const ans=h.slice(h.indexOf("解答・解説"));assert.match(ans,/2個/);assert.match(ans,/8個/);assert.match(ans,/11個/);
 for(let z=1;z<=36;z++){const html=classPreview({...s,atomZ:z,printPart:"answers"});assert.match(html,new RegExp(byZ[z].symbol));for(const n of trendShells(z))assert.ok(html.includes(n+"個"));}
 for(const part of ["questions","answers"])assert.equal((classPreview({...s,printPart:part}).match(/class="class-sheet portrait"/g)||[]).length,1);
 assert.equal(classPageParts({...s,printPart:"both"}).length,2);assert.ok(classKinds.some(x=>x[0]==="atom-sheet"));
});
test("projector uses same atomic shell data and optional 3D viewer",()=>{
 const h=projectionPage({...classInitial(),projection:"atoms"},atomThreeState("11"));
 assert.match(h,/原子・イオン3D研究室/);assert.match(h,/11個/);assert.match(h,/data-atom-three/);assert.match(h,/陽子/);
});
test("classroom atom choice is bounded and remains separate from learner data",()=>{
 const s=classAct({...classInitial(),kind:"atom-sheet"},"atom-z",17);
 assert.equal(s.atomZ,17);assert.equal(s.kind,"atom-sheet");assert.equal(classAct(s,"atom-z",118),s);
 assert.equal(atomThreeSpecies(atomThreeState("na")).electrons,11);assert.match(atomThreePage(atomThreeState("na")),/電子殻/);
});

test("question shell markers do not disclose the selected atom population",()=>{const rows=z=>[...classPreview({...classInitial(),kind:"atom-sheet",atomZ:z,printPart:"questions"}).matchAll(/class="ca-answer-row"[^>]*>(.*?)<\/div>/g)].map(m=>m[1]);assert.equal(rows(1).length,4);assert.deepEqual(rows(1),rows(36));});
