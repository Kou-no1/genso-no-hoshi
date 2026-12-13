import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {structures,bondAngle,geometryPage,newGeometryState} from "../src/molecular-geometry.js";
import {moleculeScene,moleculeThreePanel} from "../src/molecule-three.js";
import {defaultView,viewAction} from "../src/manabitane-3d.js";
test("all eight 3D scenes reuse exact canonical positions, symbols and bond orders",()=>{
 for(const m of structures){const s=moleculeScene(m);assert.deepEqual(s.atoms.map(({symbol,x,y,z})=>({symbol,x,y,z})),m.atoms);assert.deepEqual(s.bonds,m.bonds);assert.equal(new Set(s.atoms.map(a=>a.label)).size,m.atoms.length);assert.ok(s.atoms.every(a=>a.radius>0));
  if(m.angle!==null)assert.ok(Math.abs(bondAngle(s.atoms[1],s.atoms[0],s.atoms[2])-m.angle)<.01);
  const h=moleculeThreePanel(m);assert.match(h,/3Dで観察する/);assert.equal((h.match(/data-m3-action="select"/g)||[]).length,m.atoms.length);assert.match(h,/原子半径・結合距離/);
 }
 assert.equal(moleculeScene(null),null);
 const h=geometryPage("water",newGeometryState());assert.match(h,/geom-viewer/);assert.match(h,/data-molecule-three/);assert.match(h,/geom-quiz/);assert.doesNotMatch(geometryPage("bonds",newGeometryState()),/data-molecule-three/);
});
test("camera state limits, discrete viewpoints, quality and reset",()=>{
 let s=defaultView();s=viewAction(s,"pitch",1000);assert.equal(s.pitch,90);s=viewAction(s,"pitch",-1000);assert.equal(s.pitch,-90);s=viewAction(s,"zoom",10);assert.equal(s.zoom,1.6);s=viewAction(s,"zoom",.1);assert.equal(s.zoom,.7);
 s=viewAction(s,"side");assert.equal(s.yaw,90);s=viewAction(s,"top");assert.equal(s.pitch,90);s=viewAction(s,"quality","normal");s=viewAction(s,"select",1);assert.equal(s.selected,1);s=viewAction(s,"reset");assert.deepEqual(s,{...defaultView(),quality:"normal"});
});
test("pinned original MIT vendor files have exact upstream blob hashes and offline paths",()=>{
 const read=p=>readFileSync(new URL("../"+p,import.meta.url));const lock=JSON.parse(read("vendor/three/vendor-lock.json"));assert.equal(lock.version,"0.180.0");assert.equal(lock.license,"MIT");const sw=read("sw.js").toString(),shell=JSON.parse(sw.match(/const SHELL=(\[.*?\]);/)[1]);
 for(const [name,v] of Object.entries(lock.files)){const path="vendor/three/"+name,b=read(path);assert.equal(createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex"),v.gitBlobSha);assert.ok(shell.includes("./"+path));}
 for(const p of ["./src/manabitane-3d.js","./src/molecule-three.js","./vendor/three/vendor-lock.json"])assert.ok(shell.includes(p));
 assert.match(read("src/manabitane-3d.js").toString(),/import\("\.\.\/vendor\/three\/three\.module\.min\.js"\)/);
});
