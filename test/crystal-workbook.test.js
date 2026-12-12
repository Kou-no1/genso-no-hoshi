import test from "node:test";
import assert from "node:assert/strict";
import {workbookSpecs,workbookSections,workbookItem,crystalWorkbookPage} from "../src/crystal-workbook.js";
import {packingQuestion} from "../src/crystal-packing.js";
import {densityQuestion} from "../src/crystal-density.js";
const count=(h,re)=>(h.match(re)||[]).length;
test("12 unique written problems exactly match the canonical quiz engines",()=>{
 assert.equal(workbookSections.length,4);assert.equal(workbookSpecs.length,12);assert.equal(new Set(workbookSpecs.map(x=>x.id)).size,12);
 for(const s of workbookSpecs){const q=workbookItem(s),base=s.section==="density"?densityQuestion(s.caseId,"density"):packingQuestion(s.caseId,s.section);assert.equal(q.answer,base.options[base.correct]);assert.equal(q.explain,base.explain);assert.ok(q.given&&q.source&&q.route);}
});
test("student only has given visuals and writing areas; answer mode separate; both exactly eight pages",()=>{
 const h=crystalWorkbookPage("student"),a=crystalWorkbookPage("answer"),b=crystalWorkbookPage("both");
 assert.equal(count(h,/data-cw-sheet="student"/g),4);assert.equal(count(h,/data-cw-visual="given"/g),12);assert.equal(count(h,/class="cw-write"/g),12);assert.doesNotMatch(h,/data-cw-sheet="answer"|class="cw-correct"|class="cw-contact"|class="cw-explain"/);
 assert.equal(count(a,/data-cw-sheet="answer"/g),4);assert.equal(count(a,/data-cw-visual="solution"/g),12);assert.equal(count(a,/class="cw-correct"/g),12);assert.doesNotMatch(a,/class="cw-write"/);assert.ok(count(a,/class="cw-contact"/g)>0);
 assert.equal(count(b,/data-cw-sheet=/g),8);assert.equal(count(b,/data-cw-item=/g),24);assert.equal(crystalWorkbookPage("bad"),h);
});
