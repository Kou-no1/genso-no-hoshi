import test from "node:test";
import assert from "node:assert/strict";
import {crystalExhibits,crystalModel,crystalMuseumPage,crystalState,crystalAct} from "../src/crystal-museum.js";
import {crystalScene,crystalSelectionText,crystalThreePanel} from "../src/crystal-three.js";
import {defaultView,viewAction} from "../src/manabitane-3d.js";
test("all ten 3D crystal scenes preserve canonical sites, edges, bonds and scale ratios",()=>{
 for(const c of crystalExhibits)for(const extent of [1,2]){
  const m=crystalModel(c.id,extent),v=crystalScene(m,false);
  assert.equal(v.atoms.length,m.sites.length);assert.equal(v.instanced,true);assert.equal(v.labelMode,"selected");
  assert.deepEqual(v.atoms.map(x=>[x.symbol,x.weight]),m.sites.map(x=>[x.symbol,x.weight]));
  assert.deepEqual(v.bonds,m.bonds.map(([i,j])=>[i,j,1]));assert.equal(v.edges.length,m.edges.length);assert.equal(v.showEdges,false);
  for(let i=0;i<m.sites.length;i++)for(const k of ["x","y","z"]){assert.ok(Math.abs(v.atoms[i][k]-(m.sites[i][k]-v.center[["x","y","z"].indexOf(k)])*v.scale)<1e-10);}
  assert.ok(v.atoms.every(x=>Math.hypot(x.x,x.y,x.z)<=1.180001&&x.radius>0));
  for(let i=0;i<m.sites.length;i++){const t=crystalSelectionText(m,i);assert.ok(t.includes(m.sites[i].symbol));assert.ok(t.includes("粒子 "+(i+1)+" / "));}
  const html=crystalThreePanel(c,m);assert.equal((html.match(/data-m3-action="select"/g)||[]).length,m.sites.length);assert.equal(html.includes('data-m3-action="wire"'),c.cubic);assert.match(html,/実寸ではありません/);
 }
 assert.equal(crystalScene(null),null);
});
test("lattice weights remain distinct from visible sphere counts and wire is presentation only",()=>{
 const iron=crystalModel("iron",1);assert.match(crystalSelectionText(iron,0),/1\/8/);assert.equal(iron.count.Fe,2);
 const center=iron.sites.findIndex(x=>x.weight===1);assert.match(crystalSelectionText(iron,center),/内部/);
 assert.match(crystalSelectionText(crystalModel("diamond"),0),/単位格子の個数として数えません/);
 const salt=crystalScene(crystalModel("salt",2));assert.equal(salt.atoms.length,125);assert.equal(salt.bonds.length,0);assert.notEqual(salt.atoms.find(x=>x.symbol==="Na⁺").radius,salt.atoms.find(x=>x.symbol==="Cl⁻").radius);
 const s={...defaultView(),wire:true};assert.equal(viewAction(s,"wire").wire,false);assert.equal(viewAction({...s,wire:false},"reset").wire,false);
 const html=crystalMuseumPage(crystalAct(crystalState(),"choose","salt"));assert.match(html,/data-crystal-three/);assert.match(html,/class="cm-view"/);assert.match(html,/cm-quiz/);assert.match(html,/Na⁺/);
});
