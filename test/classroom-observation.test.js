import test from "node:test";
import assert from "node:assert/strict";
import {observationPairs,observationPair,observationSheetBody,observationProjection,observationReviewRows} from "../src/classroom-observation.js";
import {classInitial,classAct,classPageParts,classKinds} from "../src/classroom-engine.js";
import {classPreview,classroomPage,projectionPage} from "../src/classroom-ui.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {researchPhotoIds} from "../src/classroom-research.js";
test("four comparisons use approved printable photos with exact attribution and adequate size",()=>{
 assert.equal(observationPairs.length,4);assert.equal(observationReviewRows().length,4);
 for(const p of observationPairs){
  const h=observationSheetBody(p.id);assert.equal((h.match(/data-observation-z=/g)||[]).length,2);
  assert.equal((h.match(/class="co-lines"/g)||[]).length,5);assert.doesNotMatch(h,/co-guidance/);assert.match(h,/撮影条件/);
  for(const z of p.ids){const v=verifiedPhotos[z];assert.ok(researchPhotoIds.includes(z));assert.ok(Math.min(...v.renderedSize)/46*25.4>=298);assert.ok(h.includes(v.local));assert.ok(h.includes(v.licenseName));assert.ok(h.includes(v.page.replace(/&/g,"&amp;")));}
  const teacher=observationSheetBody(p.id,"color",true);assert.match(teacher,/正答を一つに限定しない/);assert.ok(teacher.includes(p.guide));
  assert.doesNotMatch(observationProjection(p.id,false),/co-projection-guide/);assert.ok(observationProjection(p.id,true).includes(p.guide));
 }
 assert.equal(observationPair("<img>").id,observationPairs[0].id);
});
test("print parts and projection reveal remain independent of element scope",()=>{
 let s={...classInitial(),kind:"observation",scope:"custom",custom:[]};assert.equal(classKinds.length,6);
 assert.deepEqual(classPageParts(s),["questions","answers"]);assert.equal((classPreview(s).match(/class="class-sheet portrait"/g)||[]).length,2);
 for(const part of ["questions","answers"]){s=classAct(s,"part",part);const h=classPreview(s);assert.equal((h.match(/class="class-sheet portrait"/g)||[]).length,1);assert.ok(h.includes('data-observation-part="'+part+'"'));}
 assert.match(classroomPage(s),/観察する組み合わせ/);assert.doesNotMatch(classroomPage(s),/data-class-action="scope"|data-class-action="count"/);
 s=classAct(s,"projection","specimens");assert.doesNotMatch(projectionPage(s),/co-projection-guide/);
 s=classAct(s,"project-reveal","1");assert.match(projectionPage(s),/co-projection-guide/);
 s=classAct(s,"specimen-pair","carbon-bismuth");assert.equal(s.projectReveal,false);assert.match(projectionPage(s),/炭素とビスマス/);assert.equal(classAct(s,"specimen-pair","bad"),s);
});
