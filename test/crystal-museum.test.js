import test from "node:test";
import assert from "node:assert/strict";
import {crystalExhibits,crystalSources,crystalModel,crystalProjection,crystalState,crystalAct,crystalMuseumPage} from "../src/crystal-museum.js";
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
test("cubic cells have exact sites and boundary-weighted counts for one and eight cells",()=>{
 const expected={iron:[9,35],copper:[14,63],salt:[27,125]};
 for(const c of crystalExhibits.filter(c=>c.cubic))for(const n of [1,2]){
  const m=crystalModel(c.id,n);assert.equal(m.cells,n**3);assert.equal(m.sites.length,expected[c.id][n-1]);
  assert.equal(new Set(m.sites.map(p=>[p.x,p.y,p.z].join(","))).size,m.sites.length);
  assert.deepEqual(m.count,Object.fromEntries(Object.entries(c.perCell).map(([k,v])=>[k,v*n**3])));
  assert.ok(m.sites.every(p=>[1/8,1/4,1/2,1].includes(p.weight)));
  if(c.id==="salt"){const central=m.sites.find(p=>p.x===.5&&p.y===.5&&p.z===.5);assert.equal(central.symbol,"Na⁺");assert.equal(m.sites.filter(p=>Math.abs(dist(central,p)-.5)<1e-8&&p.symbol==="Cl⁻").length,6);}
 }
});
test("diamond tetrahedron and expanded cluster use correct nearest bonds and angles",()=>{
 for(const n of [1,2]){
  const m=crystalModel("diamond",n);assert.equal(m.sites.length,n===1?5:17);assert.equal(m.bonds.length,n===1?4:16);
  const first=m.sites.slice(1,5);for(const p of first)assert.ok(Math.abs(dist(m.sites[0],p)-Math.sqrt(3))<1e-8);
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const a=first[i],b=first[j];assert.ok(Math.abs((a.x*b.x+a.y*b.y+a.z*b.z)/3+1/3)<1e-8)}
  assert.ok(m.bonds.every(([i,j])=>Math.abs(dist(m.sites[i],m.sites[j])-Math.sqrt(3))<1e-8));
 }
});
test("graphite layers are distinct, only in-plane nearest bonds; no invented interlayer covalent bonds",()=>{
 for(const n of [1,2]){
  const m=crystalModel("graphite",n);
  assert.equal(m.sites.length,4*(n+1)**2);assert.deepEqual([...new Set(m.sites.map(p=>p.y))],[0,2.36]);
  const degree=Array(m.sites.length).fill(0);
  for(const [i,j] of m.bonds){assert.equal(m.sites[i].y,m.sites[j].y);assert.ok(Math.abs(dist(m.sites[i],m.sites[j])-1)<1e-8);degree[i]++;degree[j]++}
  assert.ok(degree.every(d=>d<=3));assert.ok(degree.includes(3));
 }
});
test("orthographic rotation preserves 3D distances; all sites stay inside view at maximum zoom",()=>{
 for(const c of crystalExhibits)for(const extent of [1,2])for(const yaw of [0,35,90,180,270])for(const pitch of [0,24,90,180]){
  const m=crystalModel(c.id,extent),p=crystalProjection(m,yaw,pitch,1.15);
  assert.equal(p.sites.length,m.sites.length);
  assert.ok(p.sites.every(q=>q.sx>=25&&q.sx<=295&&q.sy>=13&&q.sy<=257));
  assert.ok(p.sites.every(q=>Number.isFinite(q.z)));
  assert.deepEqual(p.bonds,m.bonds);
  const initial=crystalProjection(m,0,0,1.15);
  assert.ok(Math.abs(dist(p.sites[0],p.sites.at(-1))-dist(initial.sites[0],initial.sites.at(-1)))<1e-8);
 }
 assert.equal(crystalModel("invalid",1),null);assert.equal(crystalModel("salt",3),null);
});
test("controls reset view and quiz correctly; all pages distinguish scientific model and source",()=>{
 let s=crystalState();s=crystalAct(s,"yaw",30);assert.equal(s.yaw,65);
 s=crystalAct(s,"extent",2);assert.equal(s.extent,2);s=crystalAct(s,"view-reset");assert.equal(s.extent,2);assert.equal(s.yaw,35);
 for(const c of crystalExhibits){s=crystalAct(s,"choose",c.id);assert.equal(s.extent,1);assert.equal(s.answer,null);
  let h=crystalMuseumPage(s);assert.equal((h.match(/data-cm-site=/g)||[]).length,crystalModel(c.id,1).sites.length);assert.match(h,/実際の寸法/);
  for(const url of Object.values(crystalSources))assert.ok(h.includes(url));
  s=crystalAct(s,"quiz",c.answer);assert.match(crystalMuseumPage(s),/正解！/);
 }
});

test("ionic signs are visible on every site and legend",()=>{const h=crystalMuseumPage(crystalAct(crystalState(),"choose","salt"));assert.equal((h.match(/class="cm-site-sign"/g)||[]).length,27);assert.match(h,/cm-legend-dot cm-sodium[^>]*>\+<\/i>Na⁺/);assert.match(h,/cm-legend-dot cm-chloride[^>]*>−<\/i>Cl⁻/);});
