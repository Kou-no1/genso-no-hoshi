import test from "node:test";
import assert from "node:assert/strict";
import {everydayRooms,everydayElementIds,everydayUses,everydayPage,everydayUseEntry} from "../src/everyday-museum.js";
import {verifiedPhotos} from "../src/verified-photos.js";
const photo=z=>'<img data-test-photo="'+z+'" alt="標本">';
test("reverse index covers each existing sourced element-part relation exactly once",()=>{
 const expected=everydayRooms.flatMap(room=>room.parts.flatMap(part=>part.zs.map(z=>[z,room.id,part.id]))).map(x=>x.join("/")).sort();
 const actual=everydayElementIds.flatMap(z=>everydayUses(z).map(({room,part})=>[z,room.id,part.id].join("/"))).sort();
 assert.deepEqual(actual,expected);assert.equal(new Set(actual).size,actual.length);
 assert.equal(everydayElementIds.length,15);assert.equal(actual.length,26);
 assert.deepEqual(everydayUses(999),[]);assert.equal(everydayUseEntry(999),"");
});
test("reverse cards and result links distinguish registered photos and exact source parts",()=>{
 const index=everydayPage("elements",{photo});
 assert.equal((index.match(/data-everyday-element=/g)||[]).length,everydayElementIds.length);
 for(const z of everydayElementIds){
  const h=everydayPage("element-"+z,{photo});
  assert.ok(h.includes('data-everyday-element="'+z+'"'));
  assert.equal((h.match(/data-use-part=/g)||[]).length,everydayUses(z).length);
  assert.ok(everydayUseEntry(z).includes('#gallery/everyday/element-'+z));
  if(!verifiedPhotos[z])assert.ok(!h.includes('data-test-photo="'+z+'"'));
  for(const {room,part} of everydayUses(z))assert.ok(h.includes('#gallery/everyday/'+room.id+'/'+part.id+'"'));
 }
 assert.match(index,/代表例/);assert.doesNotMatch(everydayPage("element-999",{photo}),/data-use-part=/);
});
test("deep links open only the intended part and mark its schematic button",()=>{
 for(const room of everydayRooms){
  for(const part of room.parts){
   const h=everydayPage(room.id,{photo,partId:part.id});
   assert.ok(h.includes('data-everyday-part="'+part.id+'" open>'));
   assert.ok(h.includes('data-everyday-hotspot="'+part.id+'" aria-controls="em-part-'+part.id+'" aria-expanded="true"'));
   assert.equal((h.match(/data-everyday-part="[^"]+" open>/g)||[]).length,1);
   assert.equal((h.match(/aria-expanded="true"/g)||[]).length,1);
  }
  assert.doesNotMatch(everydayPage(room.id,{photo,partId:"invalid"}),/data-everyday-part="[^"]+" open>/);
 }
});
