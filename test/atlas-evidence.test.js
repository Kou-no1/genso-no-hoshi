import test from "node:test";
import assert from "node:assert/strict";
import {atlasEvidence,atlasEvidenceSummary,atlasEvidenceEntry,elementEvidencePanel} from "../src/atlas-evidence.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {trendValue} from "../src/periodic-trends.js";
test("all 118 evidence cards reuse accepted photo metadata and canonical values",()=>{
 assert.deepEqual(atlasEvidenceSummary(),{n:118,photos:73,noPhotos:45,metrics:{mass:84,radius:83,en:76,ion:108}});
 for(let z=1;z<=118;z++){const e=atlasEvidence(z),h=elementEvidencePanel(z);assert.equal(e.photo,verifiedPhotos[z]??null);assert.equal(e.metrics.length,3);assert.ok(h.includes('#gallery/trends/'+z+'"'));for(const m of e.metrics){assert.equal(m.available,trendValue(z,m.key)!==null);assert.ok(h.includes(m.url.replace(/&/g,"&amp;")));}}
 assert.equal(atlasEvidence(119),null);assert.equal(elementEvidencePanel(0),"");
 assert.match(elementEvidencePanel(79),/124 pm/);assert.match(elementEvidencePanel(79),/2.54/);
 assert.match(elementEvidencePanel(118),/写真資料：未収録/);assert.match(elementEvidencePanel(61),/資料値なし/);assert.match(atlasEvidenceEntry(),/45元素/);
});
