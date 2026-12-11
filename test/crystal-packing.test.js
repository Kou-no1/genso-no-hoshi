import test from "node:test";
import assert from "node:assert/strict";
import {packingCases,packingStages,packingModel,packingGeometry,packingQuestion,packingState,packingAct,packingPage,packingEdges,packingSource} from "../src/crystal-packing.js";
const close=(a,b)=>Math.abs(a-b)<1e-9;
test("hard sphere formulas and weighted sites match SC BCC FCC",()=>{
 const values=[[1,6,Math.PI/6],[2,8,Math.PI*Math.sqrt(3)/8],[4,12,Math.PI*Math.sqrt(2)/6]];
 for(const [i,c] of packingCases.entries()){
  const [n,coord,fill]=values[i],g=packingGeometry(c.id);assert.equal(g.sites.length,[8,9,14][i]);
  assert.equal(g.count.X,n);
  for(const edge of packingEdges){const m=packingModel(c.id,edge);assert.equal(m.n,n);assert.equal(m.coord,coord);assert.ok(close(m.packing,fill));assert.ok(close(m.r*c.radii,m.contact));assert.ok(close(m.packing+m.void,1));}
  const path=c.path;for(const [j,p] of path.entries()){assert.ok(g.sites.some(s=>s.x===p[0]&&s.y===p[1]&&s.z===p[2]));if(j){const d=Math.hypot(...p.map((x,k)=>x-path[j-1][k]));assert.ok(close(d,2*packingModel(c.id,1).r));}}
 }
 assert.equal(packingModel("no"),null);assert.equal(packingModel("sc",0),null);
});
test("12 unique-answer exercises and transient solved count",()=>{
 let s=packingState();
 for(const c of packingCases)for(const [stage] of packingStages){const q=packingQuestion(c.id,stage);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4,c.id+stage);s=packingAct(s,"case",c.id);s=packingAct(s,"stage",stage);assert.equal(s.choice,null);s=packingAct(s,"choice",q.correct);s=packingAct(s,"check");assert.match(packingPage(s),/正解！/);}
 assert.equal(Object.keys(s.solved).length,12);
});
test("contact line toggles, rotate and edge change leave question and packing independent",()=>{
 let s=packingState();assert.equal((packingPage(s).match(/class="pk-contact-line"/g)||[]).length,1);
 s=packingAct(s,"contact");assert.equal((packingPage(s).match(/class="pk-contact-line"/g)||[]).length,0);s=packingAct(s,"yaw",30);assert.equal(s.yaw,65);
 s=packingAct(s,"edge",420);assert.equal(s.edge,420);assert.match(packingPage(s),/一辺300 pm/);assert.ok(packingPage(s).includes(packingSource));
 assert.deepEqual(packingAct(s,"edge",-1),s);assert.equal(packingGeometry("bad"),null);
});
