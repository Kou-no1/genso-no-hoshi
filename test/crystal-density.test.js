import test from "node:test";
import assert from "node:assert/strict";
import {densityCases,densityStages,densityScales,densityModel,densityInverse,densityScientific,densityQuestion,densityState,densityAct,densityPage,densitySources} from "../src/crystal-density.js";
import {crystalModel} from "../src/crystal-museum.js";
import {avogadro} from "../src/advanced-chemistry.js";
const close=(a,b)=>Math.abs(a-b)<Math.abs(b)*1e-10;
test("mass, volume, density, inverse edge and cubic scaling for three cases",()=>{
 const expected={iron:[2,55.845,7.844],copper:[4,63.546,8.899],salt:[4,58.44,2.164]};
 for(const c of densityCases){const m=densityModel(c.id),[n,mass,rho]=expected[c.id];
 assert.equal(m.units,n);assert.ok(close(m.molarMass,mass));assert.ok(Math.abs(m.density-rho)<.08);
 assert.equal(m.edgeCm,c.edgePm*1e-10);assert.ok(close(m.cellMass,n*mass/avogadro));assert.ok(close(m.volume,m.edgeCm**3));
 assert.ok(close(densityInverse(c.id,m.density),c.edgePm));
 for(const p of densityScales)assert.ok(close(densityModel(c.id,c.edgePm*p/100).density/m.density,(100/p)**3));}
 assert.equal(densityModel("bad"),null);assert.equal(densityModel("iron",0),null);assert.equal(densityInverse("iron",-1),null);
 assert.equal(densityScientific(2.87e-8),"2.87 × 10⁻⁸");
});
test("12 four-choice questions have unique options, one correct index, and preserved solved state",()=>{
 let s=densityState();
 for(const c of densityCases)for(const [stage] of densityStages){const q=densityQuestion(c.id,stage);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4,c.id+":"+stage);assert.ok(q.explain&&q.hint);assert.ok(q.correct>=0&&q.correct<4);
 s=densityAct(s,"case",c.id);s=densityAct(s,"stage",stage);assert.equal(s.choice,null);s=densityAct(s,"check");assert.equal(s.checked,false);
 s=densityAct(s,"choose",(q.correct+1)%4);s=densityAct(s,"check");assert.match(densityPage(s),/もう一度考えよう/);
 s=densityAct(s,"choose",q.correct);s=densityAct(s,"check");assert.match(densityPage(s),/正解！/);}
 assert.equal(Object.keys(s.solved).length,12);
 assert.equal(densityQuestion("iron","bad"),null);assert.deepEqual(densityAct(s,"choose",99),s);
});
test("model uses the original cell sites and discloses exercise values and sources",()=>{
 for(const c of densityCases){const h=densityPage(densityState(c.id));assert.equal((h.match(/data-cd-site=/g)||[]).length,crystalModel(c.id,1).sites.length);assert.match(h,/問題用の丸め値/);assert.match(h,/既存の学習履歴には保存しません/);for(const url of Object.values(densitySources))assert.ok(h.includes(url));}
});
