import test from "node:test";
import assert from "node:assert/strict";
import {atlasEvidence,atlasEvidenceSummary,atlasEvidenceEntry,elementEvidencePanel,supplementalSpecimenPanel} from "../src/atlas-evidence.js";
import {verifiedPhotos,supplementalPhotos} from "../src/verified-photos.js";
import {trendValue} from "../src/periodic-trends.js";
test("all 118 evidence cards reuse accepted photo metadata and canonical values",()=>{
 assert.deepEqual(atlasEvidenceSummary(),{n:118,photos:79,noPhotos:39,metrics:{mass:84,radius:83,en:76,ion:108}});
 for(let z=1;z<=118;z++){const e=atlasEvidence(z),h=elementEvidencePanel(z);assert.equal(e.photo,verifiedPhotos[z]??null);assert.equal(e.metrics.length,3);assert.ok(h.includes('#gallery/trends/'+z+'"'));for(const m of e.metrics){assert.equal(m.available,trendValue(z,m.key)!==null);assert.ok(h.includes(m.url.replace(/&/g,"&amp;")));}}
 assert.equal(atlasEvidence(119),null);assert.equal(elementEvidencePanel(0),"");
 assert.match(elementEvidencePanel(79),/124 pm/);assert.match(elementEvidencePanel(79),/2.54/);
 assert.match(elementEvidencePanel(118),/写真資料：未収録/);assert.match(elementEvidencePanel(61),/資料値なし/);assert.match(atlasEvidenceEntry(),/39元素/);
});

test("supplemental photographs render only for Ba and La, with separate credit and without changing element coverage",()=>{for(let z=1;z<=118;z++){const html=supplementalSpecimenPanel(z);if([56,57].includes(z)){const p=supplementalPhotos[z];assert.ok(verifiedPhotos[z]);assert.notEqual(p.local,verifiedPhotos[z].local);assert.ok(html.includes(p.local));assert.ok(html.includes(p.page));assert.ok(html.includes(p.credit));assert.ok(html.includes(p.license));assert.ok(elementEvidencePanel(z).includes(html));}else assert.equal(html,"");}assert.equal(atlasEvidenceSummary().photos,79);assert.equal(supplementalSpecimenPanel(999),"");});
