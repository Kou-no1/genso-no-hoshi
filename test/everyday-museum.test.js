import test from "node:test";
import assert from "node:assert/strict";
import {everydayRooms,everydaySources,everydayPage,everydayEntry} from "../src/everyday-museum.js";
import {byZ} from "../src/elements.js";
import {verifiedPhotos} from "../src/verified-photos.js";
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
