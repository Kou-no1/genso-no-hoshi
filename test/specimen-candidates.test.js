import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {specimenCandidates,pendingSpecimenCandidates,specimenCandidate,specimenCandidateDetail,specimenCandidatePage} from "../src/specimen-candidates.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
test("9 source candidates are not counted as accepted or loaded as images",()=>{
 const json=JSON.parse(readFileSync(new URL("../assets/specimen-candidates.json",import.meta.url),"utf8"));
 assert.deepEqual(specimenCandidates,json);assert.equal(pendingSpecimenCandidates().length,9);
 for(const c of specimenCandidates){
  assert.ok(byZ[c.z]);assert.equal(verifiedPhotos[c.z],undefined);
  assert.ok(c.page.startsWith("https://commons.wikimedia.org/wiki/File:"));assert.ok(c.license.startsWith("https://creativecommons.org/"));
  assert.match(c.status,/pending-image-review/);assert.ok(c.credit&&c.caption&&c.note);assert.ok(c.originalSize.every(v=>v>=500));
  const h=specimenCandidateDetail(c.z);assert.match(h,/図鑑未登録/);assert.ok(h.includes(c.page));assert.doesNotMatch(h,/<img|<picture|src=/);
 }
 assert.equal(specimenCandidate(79),null);assert.equal(specimenCandidate(118),null);assert.equal(specimenCandidateDetail(79),"");
 const h=specimenCandidatePage();assert.equal((h.match(/data-spc-z=/g)||[]).length,9);assert.doesNotMatch(h,/<img|<picture|src=/);
});
