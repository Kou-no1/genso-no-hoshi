import test from "node:test";
import assert from "node:assert/strict";
import {photoDetectiveCases,detectiveCase,photoDetectiveState,photoDetectiveAct,photoDetectivePage,photoDetectiveEntry} from "../src/photo-detective.js";
import {verifiedPhotos} from "../src/verified-photos.js";
const photo=z=>'<img data-test-photo="'+z+'">';
test("eight evidence tasks reuse only registered photographs and canonical sources",()=>{
 assert.equal(photoDetectiveCases.length,8);assert.equal(new Set(photoDetectiveCases.map(q=>q.id)).size,8);
 for(const c of photoDetectiveCases){assert.ok(c.ids.every(z=>verifiedPhotos[z]));assert.equal(new Set(c.options).size,3);assert.ok([0,1,2].includes(c.answer));const h=photoDetectivePage(photoDetectiveState(c.id),{photo});assert.equal((h.match(/data-pd-z=/g)||[]).length,c.ids.length);assert.doesNotMatch(h,/data-result="correct"|class="pd-next"/);for(const z of c.ids){assert.ok(h.includes(verifiedPhotos[z].caption));assert.ok(h.includes(verifiedPhotos[z].page));assert.ok(h.includes(verifiedPhotos[z].license));}}
 assert.match(photoDetectiveEntry(photo),/gallery\/photo-detective/);
});
test("wrong and correct choices, next and reset remain transient; no advance before response",()=>{
 let s=photoDetectiveState();assert.equal(photoDetectiveAct(s,"check").checked,false);assert.deepEqual(photoDetectiveAct(s,"next"),s);
 for(const c of photoDetectiveCases){s=photoDetectiveAct(s,"case",c.id);s=photoDetectiveAct(s,"choice",(c.answer+1)%3);s=photoDetectiveAct(s,"check");assert.match(photoDetectivePage(s,{photo}),/data-result="retry"/);assert.equal(s.solved[c.id],undefined);assert.deepEqual(photoDetectiveAct(s,"next"),s);s=photoDetectiveAct(s,"choice",c.answer);s=photoDetectiveAct(s,"check");assert.match(photoDetectivePage(s,{photo}),/data-result="correct"/);assert.equal(s.solved[c.id],true);}
 assert.equal(Object.keys(s.solved).length,8);assert.deepEqual(photoDetectiveAct(s,"reset").solved,{});assert.equal(detectiveCase("invalid").id,"container");assert.deepEqual(photoDetectiveAct(s,"choice",9),s);
});

test("next requires the current answer to be checked and correct, and preserves solved history",()=>{
 let s=photoDetectiveState();s=photoDetectiveAct(s,"choice",detectiveCase(s.id).answer);assert.deepEqual(photoDetectiveAct(s,"next"),s);s=photoDetectiveAct(s,"check");const n=photoDetectiveAct(s,"next");assert.equal(n.id,photoDetectiveCases[1].id);assert.equal(n.choice,null);assert.equal(n.checked,false);assert.deepEqual(n.solved,{container:true});
});
