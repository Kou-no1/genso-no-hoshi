import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {specimenCandidates,pendingSpecimenCandidates,specimenCandidate,specimenCandidateDetail,specimenCandidatePage} from "../src/specimen-candidates.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
test("19 source records, 7 accepted and 12 pending; prior rejected sources retained",()=>{
 const json=JSON.parse(readFileSync(new URL("../assets/specimen-candidates.json",import.meta.url),"utf8"));
 assert.deepEqual(specimenCandidates,json);assert.equal(specimenCandidates.length,19);assert.deepEqual(pendingSpecimenCandidates().map(c=>c.z),[27,32,35,38,39,49,50,51,52,53,73,78]);
 for(const c of specimenCandidates){assert.ok(byZ[c.z]);assert.ok(c.page.startsWith("https://commons.wikimedia.org/wiki/File:"));assert.ok(c.license.startsWith("https://creativecommons.org/"));assert.ok(c.credit&&c.caption&&c.note);if(c.status==="accepted-visual"){assert.ok(verifiedPhotos[c.z]);assert.equal(specimenCandidateDetail(c.z),"");}else{assert.equal(c.status,"source-checked-pending-image-review");assert.equal(verifiedPhotos[c.z],undefined);const h=specimenCandidateDetail(c.z);assert.match(h,/図鑑未登録/);assert.ok(h.includes(c.page));assert.doesNotMatch(h,/<img|<picture|src=/);}}
 assert.equal(specimenCandidate(79),null);assert.equal(specimenCandidate(118),null);
 const h=specimenCandidatePage();assert.equal((h.match(/data-spc-z=/g)||[]).length,12);assert.doesNotMatch(h,/<img|<picture|src=/);
});

test("alternate source choices preserve the earlier review decisions",()=>{
 for(const [z,oldStatus,oldFile,newFile] of [[27,"held-visual-quality","Cobalt Sample.jpg","Cobalt-cathode.jpg"],[50,"held-license-mismatch","Tin sample.jpg","Tin-2.jpg"]]){
  const c=specimenCandidate(z);assert.equal(c.file,newFile);assert.equal(c.previousCandidate.status,oldStatus);assert.equal(c.previousCandidate.file,oldFile);assert.match(specimenCandidateDetail(z),/以前の候補と保留理由/);
 }
});
