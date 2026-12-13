import test from "node:test";
import assert from "node:assert/strict";
import {crystalExhibits,crystalModel} from "../src/crystal-museum.js";
import {crystalScene} from "../src/crystal-three.js";
import {sectionLevels,centerLayer,sharingModel,hardSphereSection,sectionState,sectionAct,sectionData,crystalSectionPage} from "../src/crystal-section.js";
test("all ten structures partition exactly into center layers along each of three axes",()=>{
 for(const c of crystalExhibits)for(const extent of [1,2]){
  const full=crystalModel(c.id,extent),whole=crystalScene(full);
  for(const axis of ["x","y","z"]){
   const levels=sectionLevels(full,axis),parts=levels.map(v=>centerLayer(full,axis,v));
   assert.deepEqual(parts.flatMap(m=>m.indices).sort((a,b)=>a-b),full.sites.map((_,i)=>i));
   for(const m of parts){const scene=crystalScene(m,true,full);assert.equal(scene.scale,whole.scale);assert.deepEqual(scene.center,whole.center);
    m.indices.forEach((i,j)=>{for(const key of ["x","y","z","radius","symbol","weight"])assert.equal(scene.atoms[j][key],whole.atoms[i][key]);});
    assert.ok(m.bonds.every(([i,j])=>m.sites[i][axis]===m.sites[j][axis]));
   }
  }
 }
});
test("BCC and FCC ideal hard sphere sections use analytic circle radii and known packing values",()=>{
 const b=hardSphereSection("iron",1,"z",.5),f=hardSphereSection("copper",1,"z",0);
 assert.equal(b.circles.length,1);assert.ok(Math.abs(b.radius-Math.sqrt(3)/4)<1e-10);
 assert.ok(Math.abs(b.circles[0].radius-b.radius)<1e-10);assert.ok(Math.abs(b.packing-Math.PI*Math.sqrt(3)/8)<1e-10);
 assert.ok(Math.abs(f.packing-Math.PI/(3*Math.sqrt(2)))<1e-10);
 const off=hardSphereSection("iron",1,"z",.25);assert.equal(off.circles.length,5);assert.deepEqual(off.circles.map(c=>c.sourceIndex).sort((a,b)=>a-b),crystalModel("iron",1).sites.flatMap((p,i)=>p.z===0||p.z===.5?[i]:[]));assert.ok(off.circles.every(c=>c.radius<b.radius));
 for(const id of ["salt","diamond","graphite"])assert.equal(hardSphereSection(id,1,"z",0),null);
 assert.equal(hardSphereSection("iron",1,"bad",0),null);assert.equal(hardSphereSection("iron",1,"z",-1),null);
});
test("boundary sharing and independent 2D/3D learning controls",()=>{
 for(const [weight,n,planes] of [[.125,8,3],[.25,4,2],[.5,2,1],[1,1,0]]){const m=sharingModel(weight);assert.equal(m.parts,n);assert.equal(m.planes,planes);}
 assert.equal(sharingModel(.3),null);
 let s=sectionState("iron");assert.equal(sectionData(s).layer.sites.length,1);
 s=sectionAct(s,"level",0);assert.equal(sectionData(s).layer.sites.length,4);assert.equal(sectionData(s).visible.sites.length,4);
 s=sectionAct(s,"display","all");assert.equal(sectionData(s).visible.sites.length,9);assert.equal(sectionData(s).layer.sites.length,4);
 s=sectionAct(s,"weight",.25);s=sectionAct(s,"predict",.5);
 let h=crystalSectionPage(s);assert.match(h,/正解！/);assert.equal((h.match(/data-section-site=/g)||[]).length,4);assert.match(h,/硬球/);assert.match(h,/data-crystal-three/);
 assert.equal(sectionAct(s,"axis","bad"),s);assert.equal(sectionAct(s,"level",99),s);assert.equal(sectionAct(s,"weight",.3),s);
 h=crystalSectionPage(sectionState("salt"));assert.doesNotMatch(h,/data-hard-site=/);assert.match(h,/適用しません/);
 h=crystalSectionPage(sectionState("graphite"));assert.doesNotMatch(h,/data-cs-share=/);assert.match(h,/有限部分/);
});
