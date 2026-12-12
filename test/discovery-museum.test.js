import test from "node:test";
import assert from "node:assert/strict";
import {discoveryEvents,discoveryEras,discoveryList,discoveryAnswer,discoveryPage} from "../src/discovery-museum.js";
import {byZ} from "../src/elements.js";
import {verifiedPhotos} from "../src/verified-photos.js";
const photo=z=>'<img data-stub-photo="'+z+'" alt="参照標本">';
test("eight events have distinct IDs, source links, ordered milestones and valid answers",()=>{
 assert.equal(discoveryEvents.length,8);assert.equal(new Set(discoveryEvents.map(e=>e.id)).size,8);
 assert.deepEqual(discoveryList().map(e=>e.id),discoveryEvents.map(e=>e.id));
 for(const e of discoveryEvents){assert.ok(byZ[e.z]&&e.date&&e.type&&e.evidence&&e.reason);assert.ok(e.sources.every(([n,url])=>n&&url.startsWith("https://")));assert.equal(new Set(e.choices).size,3);assert.equal(e.choices.filter((_,i)=>discoveryAnswer(e.id,i).correct).length,1);assert.equal(discoveryAnswer(e.id,-1),null);}
 assert.equal(discoveryAnswer("invalid",0),null);assert.equal(discoveryAnswer("gold",99),null);
 assert.deepEqual(discoveryEvents.find(e=>e.id==="nihonium").milestones.map(m=>m[0]),["2004年","2005年・2012年","2015年","2016年"]);
});
test("era filters cover all events exactly once; all pages preserve element and source links",()=>{
 assert.equal(discoveryEras.slice(1).flatMap(([id])=>discoveryList(id)).length,8);
 assert.equal(new Set(discoveryEras.slice(1).flatMap(([id])=>discoveryList(id).map(e=>e.id))).size,8);
 for(const [id] of discoveryEras){
  const h=discoveryPage(id,{photo}),events=discoveryList(id);
  assert.equal((h.match(/data-discovery-event=/g)||[]).length,events.length);
  assert.equal((h.match(/data-discovery-choice=/g)||[]).length,events.length*3);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1);
  for(const e of events){assert.ok(h.includes('href="#element/'+e.z+'"'));assert.equal(h.includes('data-stub-photo="'+e.z+'"'),Object.hasOwn(verifiedPhotos,e.z));for(const [,url] of e.sources)assert.ok(h.includes(url));}
  assert.match(h,/間隔は実際の年数に比例しません/);
 }
 assert.deepEqual(discoveryList("bad"),discoveryList());
});
