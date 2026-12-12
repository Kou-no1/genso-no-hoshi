import test from "node:test";
import assert from "node:assert/strict";
import {searchAtlasElements,specimenRooms,specimenIds,gallerySelection,specimenGallery,specimenPresets,parseSpecimenSelection,specimenSelectionKey,toggleSpecimenSelection,specimenComparePage} from "../src/specimen-gallery.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {byZ} from "../src/elements.js";
const render=id=>specimenGallery(id,{photo:(z)=>'<img data-stub="'+z+'" alt="photo">'});
test("nine observation rooms cover all 79 accepted photos exactly once",()=>{
 assert.equal(specimenRooms.length,9);
 const ids=specimenRooms.flatMap(r=>r.ids);
 assert.equal(ids.length,79);assert.equal(new Set(ids).size,79);assert.deepEqual([...ids].sort((a,b)=>a-b),specimenIds);
 assert.equal(new Set(specimenRooms.map(r=>r.id)).size,9);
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

test("photo-only selection permits 0–3 unique IDs; invalid URLs cannot inject markup",()=>{
 assert.deepEqual(parseSpecimenSelection(undefined),[26,29,79]);
 assert.deepEqual(parseSpecimenSelection("none"),[]);
 assert.deepEqual(parseSpecimenSelection("1-1-118"),[1]);
 assert.deepEqual(parseSpecimenSelection("1-2-3-4"),[]);
 assert.deepEqual(parseSpecimenSelection("<img>"),[]);
 for(const z of specimenIds){assert.deepEqual(parseSpecimenSelection(specimenSelectionKey([z])),[z]);}
 assert.deepEqual(toggleSpecimenSelection([26,29,79],6),[26,29,79]);
 assert.deepEqual(toggleSpecimenSelection([26,29,79],29),[26,79]);
 assert.deepEqual(toggleSpecimenSelection([26,79],6),[26,79,6]);
 assert.deepEqual(toggleSpecimenSelection([],118),[]);
});
test("comparison displays accepted caption, source link and reference labels for each selected specimen",()=>{
 for(const p of [...specimenPresets,{ids:[]},{ids:[6]},{ids:[1,2]}]){
  const h=specimenComparePage(specimenSelectionKey(p.ids),{photo:z=>'<img data-stub="'+z+'" alt="photo">'});
  assert.deepEqual([...h.matchAll(/data-specimen-plate="(\d+)"/g)].map(x=>Number(x[1])),p.ids);
  assert.equal((h.match(/data-specimen-pick=/g)||[]).length,79);
  assert.equal((h.match(/aria-pressed="true"/g)||[]).length,p.ids.length);
  for(const z of p.ids){assert.ok(h.includes(verifiedPhotos[z].caption));assert.ok(h.includes('href="#element/'+z+'"')); }
  assert.match(h,/同じ倍率/);
  assert.match(h,/厳密な同条件の比較ではありません/);
 }
});

test("atlas finder separates accepted photo coverage and preserves all element IDs",()=>{
 const ids=searchAtlasElements().map(e=>e.z),photos=searchAtlasElements("","all","all","all","verified").map(e=>e.z),archive=searchAtlasElements("","all","all","all","archive").map(e=>e.z);
 assert.equal(ids.length,118);assert.deepEqual(photos,specimenIds);assert.equal(archive.length,39);
 assert.deepEqual([...photos,...archive].sort((a,b)=>a-b),ids);
 for(const n of ["4","6","7"]){assert.ok(searchAtlasElements("","all","all",n).every(e=>String(e.period)===n));}
 assert.ok(searchAtlasElements("","lanth","all","6").some(e=>e.z===57));
 assert.ok(searchAtlasElements("","act","all","7").some(e=>e.z===89));
 assert.deepEqual(searchAtlasElements("","noble","all","2","verified").map(e=>e.z),[10]);
 assert.deepEqual(searchAtlasElements("","noble","all","2","archive"),[]);
});
test("atlas finder accepts common atomic-number notation without altering shared search semantics",()=>{
 for(const q of ["026","原子番号26","原子番号：２６","No. 026","#26","２６"]){assert.deepEqual(searchAtlasElements(q).map(e=>e.z),[26]);}
 for(const q of ["鉄","てつ","Ｆｅ"]){assert.ok(searchAtlasElements(q).some(e=>e.z===26));}
 for(const q of ["原子番号119","0","99999","<img>"])assert.deepEqual(searchAtlasElements(q),[]);
 assert.deepEqual(searchAtlasElements("26","all","all","3","verified"),[]);
});
