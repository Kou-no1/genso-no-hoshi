import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {specimenCandidates,pendingSpecimenCandidates,specimenCandidate,specimenCandidateDetail,specimenCandidatePage} from "../src/specimen-candidates.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
test("9 reviewed source records, 7 accepted and 2 held, never load unaccepted photos",()=>{
 const json=JSON.parse(readFileSync(new URL("../assets/specimen-candidates.json",import.meta.url),"utf8"));
 assert.deepEqual(specimenCandidates,json);assert.equal(specimenCandidates.length,9);assert.deepEqual(pendingSpecimenCandidates().map(c=>c.z),[27,50]);
 for(const c of specimenCandidates){assert.ok(byZ[c.z]);assert.ok(c.page.startsWith("https://commons.wikimedia.org/wiki/File:"));assert.ok(c.license.startsWith("https://creativecommons.org/"));assert.ok(c.credit&&c.caption&&c.note);if(c.status==="accepted-visual"){assert.ok(verifiedPhotos[c.z]);assert.equal(specimenCandidateDetail(c.z),"");}else{assert.match(c.status,/^held-/);assert.equal(verifiedPhotos[c.z],undefined);const h=specimenCandidateDetail(c.z);assert.match(h,/図鑑未登録/);assert.ok(h.includes(c.page));assert.doesNotMatch(h,/<img|<picture|src=/);}}
 assert.equal(specimenCandidate(79),null);assert.equal(specimenCandidate(118),null);
 const h=specimenCandidatePage();assert.equal((h.match(/data-spc-z=/g)||[]).length,2);assert.doesNotMatch(h,/<img|<picture|src=/);
});
