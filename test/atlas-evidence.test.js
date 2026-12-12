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

import {evidenceCatalogRecord,evidenceCatalogSelection,evidencePhotoReviewRows,evidenceCatalogPage,smallPhotoShortEdge} from "../src/atlas-evidence.js";
test("catalog covers every element and counts primary/supplemental images independently",()=>{
 const all=evidenceCatalogSelection("all"),photos=evidenceCatalogSelection("photos"),archive=evidenceCatalogSelection("archive"),small=evidenceCatalogSelection("small"),extra=evidenceCatalogSelection("extra");
 assert.equal(all.length,118);assert.equal(photos.length,79);assert.equal(archive.length,39);assert.deepEqual(extra.map(r=>r.element.z),[56,57]);
 assert.deepEqual(small.map(r=>r.element.z),[6,25,28,47,56,57,58,60,77,79]);
 for(const r of all){assert.equal(r.photos[0]??null,verifiedPhotos[r.element.z]??null);assert.equal(r.availableMetrics,r.metrics.filter(m=>m.available).length);if(!r.photos.length)assert.ok(r.archive?.title);}
 assert.equal(evidenceCatalogRecord(119),null);assert.equal(evidenceCatalogSelection("bad").length,118);assert.equal(smallPhotoShortEdge,700);
 const rows=evidencePhotoReviewRows();assert.equal(rows.length,81);assert.equal(new Set(rows.map(r=>r[5])).size,81);for(const row of rows){assert.ok(row[6]&&row[8]&&row[9]&&row[10]);assert.match(row[13],/^[a-f0-9]{64}$/);assert.equal(row[15],"科学監修未確認");}
});
test("catalog scope links and source details are exact and no fictitious image is displayed",()=>{
 for(const id of ["all","photos","archive","small","extra","<img>"]){const html=evidenceCatalogPage(id),records=evidenceCatalogSelection(id);
  assert.equal((html.match(/data-ec-z=/g)||[]).length,records.length);assert.equal((html.match(/aria-current="page"/g)||[]).length,1);assert.doesNotMatch(html,/<img|<picture/);
  for(const r of records){assert.ok(html.includes('href="#element/'+r.element.z+'"'));if(r.photos.length){for(const p of r.photos){assert.ok(html.includes(p.page.replace(/&/g,"&amp;")));assert.ok(html.includes(p.renderedSize.join(" × ")));}}else assert.ok(html.includes('href="#gallery/evidence/'+r.element.z+'"'));}
 }
 assert.match(evidenceCatalogPage("small"),/短辺700px未満/);assert.match(evidenceCatalogPage("all"),/79元素・81枚/);
});
