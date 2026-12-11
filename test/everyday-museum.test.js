import test from "node:test";
import assert from "node:assert/strict";
import {everydayRooms,everydaySources,everydayPage,everydayEntry} from "../src/everyday-museum.js";
import {byZ} from "../src/elements.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {everydayDiagrams,everydayDiagram} from "../src/everyday-diagrams.js";
const photo=z=>'<img data-test-photo="'+z+'" alt="標本">';
test("five exhibits and fifteen parts have valid element IDs, accepted covers and source references",()=>{
 assert.equal(everydayRooms.length,5);assert.equal(new Set(everydayRooms.map(r=>r.id)).size,5);
 assert.equal(everydayRooms.flatMap(r=>r.parts).length,15);
 for(const room of everydayRooms){
  assert.ok(room.cover.every(z=>verifiedPhotos[z]));assert.ok(room.answer&&room.question&&room.lab);
  assert.equal(new Set(room.parts.map(p=>p.id)).size,3);
  for(const p of room.parts){assert.ok(p.zs.every(z=>byZ[z]));assert.ok(p.form&&p.role&&p.hint);assert.ok(p.source.length&&p.source.every(key=>everydaySources[key]?.url.startsWith("https://")));}
 }
});
test("rooms reveal representative roles and maintain links; never invent missing specimen photos",()=>{
 for(const r of everydayRooms){
  const h=everydayPage(r.id,{photo});assert.equal((h.match(/data-everyday-part=/g)||[]).length,3);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1);
  assert.ok(h.includes('href="#'+r.lab+'"'));assert.ok(h.includes("製品の分解"));
  for(const p of r.parts){assert.ok(h.includes(p.form));for(const z of p.zs){assert.ok(h.includes('href="#element/'+z+'"'));if(!verifiedPhotos[z])assert.ok(!h.includes('data-test-photo="'+z+'"'));}for(const k of p.source)assert.ok(h.includes(everydaySources[k].url));}
 }
 assert.equal(everydayPage("invalid",{photo}),everydayPage(undefined,{photo}));assert.ok(everydayEntry(photo).includes("#gallery/everyday"));
});

test("five schematic maps connect all 15 stable part IDs to accessible non-overlapping buttons",()=>{
 assert.deepEqual(Object.keys(everydayDiagrams).sort(),everydayRooms.map(r=>r.id).sort());
 for(const r of everydayRooms){
  const d=everydayDiagrams[r.id],diagram=everydayDiagram(r),page=everydayPage(r.id,{photo});
  assert.deepEqual(d.regions.map(p=>p.id).sort(),r.parts.map(p=>p.id).sort());
  assert.equal((diagram.match(/data-everyday-hotspot=/g)||[]).length,3);
  assert.ok(diagram.includes("学習用模式図"));assert.ok(diagram.includes(d.caption));
  for(const p of d.regions){
   assert.ok(p.x>=15&&p.x<=85&&p.y>=15&&p.y<=85);
   assert.ok(page.includes('aria-controls="em-part-'+p.id+'"'));
   assert.ok(page.includes('id="em-part-'+p.id+'"'));
   assert.ok(page.includes('data-everyday-return="'+p.id+'"'));
   for(const q of d.regions.filter(q=>q.id!==p.id)){
    assert.ok(Math.hypot((p.x-q.x)*2.2,(p.y-q.y)*2.38)>48,"minimum mobile marker distance");
   }
  }
 }
 assert.equal(everydayDiagram({id:"invalid"}),"");
});
