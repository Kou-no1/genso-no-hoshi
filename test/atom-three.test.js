import test from "node:test";
import assert from "node:assert/strict";
import {neutralAtomIds,atomThreeState,atomThreeAct,atomThreeSpecies,atomThreeScene,atomSelectionText,atomThreePage} from "../src/atom-three.js";
import {trendShells} from "../src/periodic-trends.js";
import {ionConfigurationCases,ionConfigurationModel} from "../src/ion-configuration.js";
test("all neutral atoms preserve canonical shell counts and do not guess orbitals",()=>{
 assert.deepEqual(neutralAtomIds,Array.from({length:36},(_,i)=>i+1));
 for(const z of neutralAtomIds){const s=atomThreeState(String(z)),p=atomThreeSpecies(s),m=atomThreeScene(p);
  assert.deepEqual(p.shells,trendShells(z));assert.equal(p.electrons,z);assert.equal(p.charge,0);assert.equal(m.atoms.length,z+1);assert.equal(m.atoms[0].protons,z);
  for(let i=0;i<p.shells.length;i++){const sites=m.atoms.filter(x=>x.kind==="electron"&&x.shell===i);assert.equal(sites.length,p.shells[i]);assert.ok(sites.every(x=>Math.abs(Math.hypot(x.x,x.y,x.z)-(.35+.29*i))<1e-10));}
  assert.equal(m.edges.length,144*p.shells.length);assert.equal(m.bonds.length,0);assert.match(atomSelectionText(p,m,0),/陽子/);assert.match(atomSelectionText(p,m,1),/位置や動く道ではなく/);
  const h=atomThreePage(s);assert.equal((h.match(/data-a3-shell=/g)||[]).length,p.shells.length);assert.match(h,/電子雲/);assert.match(h,/data-atom-three/);
 }
 assert.equal(atomThreeState("118").z,6);
});
test("ten target ions show known configurations only after a correct check",()=>{
 for(const c of ionConfigurationCases){let s=atomThreeState(c.id);assert.equal(atomThreeSpecies(s).kind,"中性原子");assert.equal(atomThreeAct(s,"view","target"),s);
  for(let i=0;i<Math.abs(c.charge);i++){s=atomThreeAct(s,"electron",-Math.sign(c.charge));assert.equal(atomThreeSpecies(s).kind,"中性原子");}
  s=atomThreeAct(s,"check");const p=atomThreeSpecies(s),expected=ionConfigurationModel(c.id,-c.charge);
  assert.equal(p.kind,"目標イオン");assert.equal(p.z,c.z);assert.equal(p.electrons,c.reference);assert.equal(p.charge,c.charge);assert.deepEqual(p.shells,expected.targetShells);assert.equal(atomThreeScene(p).atoms.length,c.reference+1);assert.match(atomThreePage(s),/data-a3-result="correct"/);
  s=atomThreeAct(s,"view","reference");const ref=atomThreeSpecies(s);assert.equal(ref.z,c.reference);assert.equal(ref.charge,0);assert.deepEqual(ref.shells,p.shells);assert.notEqual(ref.z,p.z);
  s=atomThreeAct(s,"reset");assert.equal(atomThreeSpecies(s).kind,"中性原子");assert.equal(s.ion.delta,0);
 }
 let s=atomThreeState("na");s=atomThreeAct(s,"electron",1);s=atomThreeAct(s,"check");assert.equal(atomThreeSpecies(s).kind,"中性原子");assert.match(atomThreePage(s),/data-a3-result="retry"/);assert.equal(atomThreeAct(s,"view","reference"),s);
});
test("reject unsupported populations",()=>{assert.equal(atomThreeScene(null),null);assert.equal(atomThreeScene({z:11,electrons:10,charge:0,shells:[2,8]}),null);assert.equal(atomThreeScene({z:11,electrons:10,charge:1,shells:[2,7]}),null);});
