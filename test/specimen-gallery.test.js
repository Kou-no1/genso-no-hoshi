import test from "node:test";
import assert from "node:assert/strict";
import {specimenRooms,specimenIds,gallerySelection,specimenGallery} from "../src/specimen-gallery.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
const render=id=>specimenGallery(id,{photo:(z)=>'<img data-stub="'+z+'" alt="photo">'});
test("five observation rooms cover all 30 accepted photos exactly once",()=>{
 assert.equal(specimenRooms.length,5);
 const ids=specimenRooms.flatMap(r=>r.ids);
 assert.equal(ids.length,30);assert.equal(new Set(ids).size,30);assert.deepEqual([...ids].sort((a,b)=>a-b),specimenIds);
 assert.equal(new Set(specimenRooms.map(r=>r.id)).size,5);
 for(const r of specimenRooms){assert.ok(r.ids.includes(r.cover)&&r.prompt&&r.note&&r.lab);assert.ok(r.ids.every(z=>byZ[z]&&verifiedPhotos[z]));assert.match(r.lab,/^lab\/(spectrum|temperature|density|crystal)$/);}
 const glow=specimenRooms.find(r=>r.id==="glow");assert.ok(glow.ids.every(z=>verifiedPhotos[z].kind==="放電管の写真"));
});
test("room and all views preserve stable element links, exact captions and counts",()=>{
 for(const room of [null,...specimenRooms]){
  const id=room?.id,h=render(id),expected=gallerySelection(id).ids;
  assert.deepEqual([...h.matchAll(/data-exhibit="(\d+)"/g)].map(x=>Number(x[1])),expected);
  assert.equal((h.match(/aria-current="page"/g)||[]).length,1);
  for(const z of expected){assert.ok(h.includes('href="#element/'+z+'"'));assert.ok(h.includes(verifiedPhotos[z].caption));assert.ok(h.includes(verifiedPhotos[z].kind));}
  if(room){assert.ok(h.includes(room.note));assert.ok(h.includes('href="#'+room.lab+'"'));}
 }
 assert.deepEqual(gallerySelection("invalid").ids,specimenIds);assert.equal(render("invalid"),render(null));
});
