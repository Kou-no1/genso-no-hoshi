import test from "node:test";
import assert from "node:assert/strict";
import {ionConfigurationCases,ionConfigurationModel,ionConfigurationState,ionConfigurationAct,ionConfigurationPage,ionConfigurationSources} from "../src/ion-configuration.js";
test("all ten typical ions: unique electron change, fixed protons, matching noble gas configuration",()=>{
 assert.equal(ionConfigurationCases.length,10);assert.equal(new Set(ionConfigurationCases.map(c=>c.id)).size,10);
 for(const c of ionConfigurationCases){
  assert.ok([2,10,18].includes(c.reference));assert.equal(c.reference,c.z-c.charge);
  const states=Array.from({length:7},(_,i)=>ionConfigurationModel(c.id,i-3));
  const matching=states.filter(m=>m?.correct);assert.equal(matching.length,1);
  for(const m of states.filter(Boolean)){assert.equal(m.z,c.z);assert.equal(m.charge,m.z-m.electrons);assert.ok(m.electrons>=0);if(!m.correct){assert.equal(m.targetShells,null);assert.equal(m.reference,null);}}
  const m=matching[0];assert.equal(m.delta,-c.charge);assert.equal(m.targetShells.reduce((n,v)=>n+v,0),m.electrons);assert.equal(m.neutralShells.reduce((n,v)=>n+v,0),c.z);
 }
 assert.equal(ionConfigurationModel("bad",0),null);assert.equal(ionConfigurationModel("na",4),null);
});
test("explicit verification reveals configuration; incorrect changes, filter and reset stay safe",()=>{
 let s=ionConfigurationState("na");assert.deepEqual(ionConfigurationAct(s,"reason",0),s);assert.doesNotMatch(ionConfigurationPage(s),/data-ic-species="目標イオン"/);
 s=ionConfigurationAct(s,"electron",1);s=ionConfigurationAct(s,"check");assert.match(ionConfigurationPage(s),/電荷をもう一度考えよう/);assert.doesNotMatch(ionConfigurationPage(s),/data-ic-species="希ガス原子"/);
 s=ionConfigurationAct(s,"reset");s=ionConfigurationAct(s,"electron",-1);assert.doesNotMatch(ionConfigurationPage(s),/目標イオンと一致！/);
 s=ionConfigurationAct(s,"check");assert.match(ionConfigurationPage(s),/目標イオンと一致！/);assert.match(ionConfigurationPage(s),/data-ic-species="希ガス原子"/);
 s=ionConfigurationAct(s,"reason",0);assert.match(ionConfigurationPage(s),/正解！ 元素の種類を決めるのは陽子数/);
 s=ionConfigurationAct(s,"filter","negative");assert.equal(s.filter,"negative");assert.equal(s.checked,false);assert.equal((ionConfigurationPage(s).match(/data-ic-case=/g)||[]).length,4);
 assert.deepEqual(ionConfigurationAct(s,"case","na"),s);
 s=ionConfigurationAct(s,"case","o");s=ionConfigurationAct(s,"electron",1);s=ionConfigurationAct(s,"electron",1);s=ionConfigurationAct(s,"check");assert.match(ionConfigurationPage(s),/目標イオンと一致！/);
});
test("all cases include explicit limits and sources",()=>{
 for(const c of ionConfigurationCases){let s=ionConfigurationState(c.id);const h=ionConfigurationPage(s);assert.match(h,/途中の電荷は計算上/);assert.match(h,/実際の軌道・寸法/);for(const [,url] of ionConfigurationSources)assert.ok(h.includes(url));for(let i=0;i<Math.abs(c.charge);i++)s=ionConfigurationAct(s,"electron",Math.sign(-c.charge));s=ionConfigurationAct(s,"check");assert.match(ionConfigurationPage(s),/電子数と基底状態の電子配置が共通/);}
});
