import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {specimenCandidates,pendingSpecimenCandidates,specimenCandidate,specimenCandidateDetail,specimenCandidatePage} from "../src/specimen-candidates.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
test("51 source records; eight unregistered candidates",()=>{
 const json=JSON.parse(readFileSync(new URL("../assets/specimen-candidates.json",import.meta.url),"utf8"));
 assert.deepEqual(specimenCandidates,json);assert.equal(specimenCandidates.length,51);assert.deepEqual(pendingSpecimenCandidates().map(c=>c.z),[45,63,65,69,70,76,80,81]);assert.equal(new Set(specimenCandidates.map(c=>c.z)).size,51);
 for(const c of specimenCandidates){assert.ok(byZ[c.z]);assert.ok(c.page.startsWith("https://commons.wikimedia.org/wiki/File:"));assert.ok(c.license.startsWith("https://creativecommons.org/"));assert.ok(c.credit&&c.caption&&c.note);if(c.status==="accepted-visual"){assert.ok(verifiedPhotos[c.z]);assert.equal(specimenCandidateDetail(c.z),"");}else{assert.equal(c.status,"source-checked-pending-image-review");assert.equal(verifiedPhotos[c.z],undefined);const h=specimenCandidateDetail(c.z);assert.match(h,/図鑑未登録/);assert.ok(h.includes(c.page));assert.doesNotMatch(h,/<img|<picture|src=/);}}
 assert.equal(specimenCandidate(79),null);assert.equal(specimenCandidate(118),null);
 const h=specimenCandidatePage();assert.equal((h.match(/data-spc-z=/g)||[]).length,8);assert.doesNotMatch(h,/今回の候補はすべて審査済み/);assert.doesNotMatch(h,/<img|<picture|src=/);
});

test("alternate source choices preserve the earlier review decisions",()=>{
 for(const [z,oldStatus,oldFile,newFile] of [[27,"held-visual-quality","Cobalt Sample.jpg","Cobalt-cathode.jpg"],[50,"held-license-mismatch","Tin sample.jpg","Tin-2.jpg"]]){
  const c=specimenCandidates.find(c=>c.z===z);assert.equal(c.file,newFile);assert.equal(c.previousCandidate.status,oldStatus);assert.equal(c.previousCandidate.file,oldFile);assert.equal(c.status,"accepted-visual");assert.equal(verifiedPhotos[z].page,c.page);assert.equal(specimenCandidate(z),null);
 }
});

test("indium recheck preserves the previous dimension mismatch",()=>{const c=specimenCandidates.find(c=>c.z===49);assert.equal(c.previousCandidate.status,"held-dimension-mismatch");assert.deepEqual(c.originalSize,[2448,3264]);assert.equal(c.status,"accepted-visual");assert.match(c.note,/EXIF/);assert.equal(specimenCandidate(49),null);});

test("new source candidates have explicit attribution, dimensions and no accepted photos",()=>{
 for(const c of pendingSpecimenCandidates()){assert.equal(c.status,"source-checked-pending-image-review");assert.ok(c.originalSize.every(n=>Number.isInteger(n)&&n>=500));assert.ok(c.originalSize[0]*c.originalSize[1]<=30000000);assert.ok(c.credit);assert.ok(c.license);assert.ok(c.note);assert.equal(verifiedPhotos[c.z],undefined);assert.ok(specimenCandidatePage().includes(c.page));}assert.match(specimenCandidates.find(c=>c.z===56).note,/低解像度/);assert.match(specimenCandidates.find(c=>c.z===77).note,/低解像度/);assert.match(specimenCandidates.find(c=>c.z===37).previousCandidate.note,/小さく暗く/);assert.match(specimenCandidates.find(c=>c.z===62).previousCandidate.note,/着色容器/);
});

test("rc.54 alternate sources preserve the full earlier held record; no prior accepted image is replaced",()=>{
 for(const [z,oldFile,newFile] of [[37,"Rubidium.jpg","Rb5.JPG"],[62,"Samarium.jpg","Samarium.ვკ.jpg"]]){const c=specimenCandidates.find(c=>c.z===z);assert.equal(c.file,newFile);assert.equal(c.previousCandidate.file,oldFile);assert.equal(c.previousCandidate.status,"held-visual-quality");assert.equal(c.status,"accepted-visual");assert.equal(verifiedPhotos[z].page,c.page);assert.notEqual(verifiedPhotos[z].page,c.previousCandidate.page);assert.equal(specimenCandidateDetail(z),"");}
 assert.equal(Object.keys(verifiedPhotos).length,73);
});

test("osmium alternate retains the earlier held source",()=>{const c=specimenCandidate(76);assert.equal(c.file,"Osmium (Element - 76) 1.jpg");assert.equal(c.previousCandidate.file,"1.17 grams of osmium.jpg");assert.equal(c.previousCandidate.status,"held-visual-quality");assert.equal(verifiedPhotos[76],undefined);});
test("resolution-upgrade candidates are separate from accepted and unregistered catalogs",()=>{const rows=JSON.parse(readFileSync(new URL("../assets/specimen-replacement-candidates.json",import.meta.url),"utf8"));assert.deepEqual(rows.map(c=>c.z),[25,56,57,60]);for(const c of rows){const p=verifiedPhotos[c.z];assert.ok(p);assert.equal(c.expectedCurrent.sha256,p.sha256);assert.equal(c.expectedCurrent.sourcePage,p.page);assert.deepEqual(c.expectedCurrent.renderedSize,p.renderedSize);assert.notEqual(c.page,p.page);assert.ok(Math.min(...c.originalSize)>Math.min(...p.renderedSize));assert.equal(specimenCandidate(c.z),null);}});
