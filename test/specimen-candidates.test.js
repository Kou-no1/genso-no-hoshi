import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {specimenCandidates,pendingSpecimenCandidates,specimenCandidate,specimenCandidateDetail,specimenCandidatePage} from "../src/specimen-candidates.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
test("28 source records all accepted; earlier held source records retained",()=>{
 const json=JSON.parse(readFileSync(new URL("../assets/specimen-candidates.json",import.meta.url),"utf8"));
 assert.deepEqual(specimenCandidates,json);assert.equal(specimenCandidates.length,28);assert.deepEqual(pendingSpecimenCandidates(),[]);
 for(const c of specimenCandidates){assert.ok(byZ[c.z]);assert.ok(c.page.startsWith("https://commons.wikimedia.org/wiki/File:"));assert.ok(c.license.startsWith("https://creativecommons.org/"));assert.ok(c.credit&&c.caption&&c.note);if(c.status==="accepted-visual"){assert.ok(verifiedPhotos[c.z]);assert.equal(specimenCandidateDetail(c.z),"");}else{assert.equal(c.status,"source-checked-pending-image-review");assert.equal(verifiedPhotos[c.z],undefined);const h=specimenCandidateDetail(c.z);assert.match(h,/図鑑未登録/);assert.ok(h.includes(c.page));assert.doesNotMatch(h,/<img|<picture|src=/);}}
 assert.equal(specimenCandidate(79),null);assert.equal(specimenCandidate(118),null);
 const h=specimenCandidatePage();assert.equal((h.match(/data-spc-z=/g)||[]).length,0);assert.match(h,/今回の候補はすべて審査済み/);assert.doesNotMatch(h,/<img|<picture|src=/);
});

test("alternate source choices preserve the earlier review decisions",()=>{
 for(const [z,oldStatus,oldFile,newFile] of [[27,"held-visual-quality","Cobalt Sample.jpg","Cobalt-cathode.jpg"],[50,"held-license-mismatch","Tin sample.jpg","Tin-2.jpg"]]){
  const c=specimenCandidates.find(c=>c.z===z);assert.equal(c.file,newFile);assert.equal(c.previousCandidate.status,oldStatus);assert.equal(c.previousCandidate.file,oldFile);assert.equal(c.status,"accepted-visual");assert.equal(verifiedPhotos[z].page,c.page);assert.equal(specimenCandidate(z),null);
 }
});

test("indium recheck preserves the previous dimension mismatch",()=>{const c=specimenCandidates.find(c=>c.z===49);assert.equal(c.previousCandidate.status,"held-dimension-mismatch");assert.deepEqual(c.originalSize,[2448,3264]);assert.equal(c.status,"accepted-visual");assert.match(c.note,/EXIF/);assert.equal(specimenCandidate(49),null);});
