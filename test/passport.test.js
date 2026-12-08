import test from "node:test";
import assert from "node:assert/strict";
import {passportRows,passportSummary,passportEntry,passportPage} from "../src/passport.js";
import {classBasic} from "../src/classroom-engine.js";
import {initial,normalize} from "../src/storage.js";
test("passport uses the existing 20-element classroom scope and valid unique identities",()=>{const r=passportRows(initial());assert.deepEqual(r.map(x=>x.z),classBasic);assert.equal(r.length,20);assert.equal(new Set(r.map(x=>x.z)).size,20);assert.ok(r.every(x=>x.symbol&&x.name&&x.object&&x.task&&x.method));assert.equal(r.find(x=>x.z===80).method,"資料限定");assert.match(r.find(x=>x.z===80).task,/資料だけ/);});
test("passport reads existing discoveries without changing progress or counting unrelated elements",()=>{const d=normalize({...initial(),found:[1,6,26,118]});const before=JSON.stringify(d);assert.equal(passportSummary(d).registered,3);assert.equal(passportSummary(d).total,20);assert.equal(JSON.stringify(d),before);assert.equal(passportSummary({found:[1,1,118]}).registered,1);});
test("passport links each element, separates physical observation from collection and prints all rows",()=>{const h=passportPage({...initial(),found:[6]});for(const z of classBasic)assert.ok(h.includes('href="#element/'+z+'"'));assert.equal((h.match(/class="passport-card"/g)||[]).length,20);assert.equal((h.match(/<tr>/g)||[]).length,21);assert.match(h,/カード登録は実物の観察完了を意味しません/);assert.match(h,/分解しない/);assert.match(h,/data-passport-print/);assert.match(passportEntry(initial()),/href="#passport"/);assert.doesNotMatch(h,/購入|広告|https?:/);});
