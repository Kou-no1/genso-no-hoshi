import test from "node:test";
import assert from "node:assert/strict";
import {ionicCases,covalentCases,metallicCases,propertyCases,bondModes,bondSources,ionicModel,covalentModel,metallicModel,bondLabState,bondLabAct,bondLabPage} from "../src/bond-lab.js";
test("three ionic compounds have unique minimal whole-number neutral ratios",()=>{
 for(const c of ionicCases){const solutions=[];for(let a=1;a<=6;a++)for(let b=1;b<=6;b++){const m=ionicModel(c.id,a,b);assert.equal(m.charge,a*c.qPositive+b*c.qNegative);if(m.simplest)solutions.push([a,b]);}
 assert.deepEqual(solutions,[c.ratio]);}
 assert.equal(ionicModel("salt",2,2).balanced,true);assert.equal(ionicModel("salt",2,2).simplest,false);
 assert.equal(ionicModel("salt",0,1),null);assert.equal(ionicModel("invalid",1,1),null);
});
test("five Lewis models conserve valence electron counts; wrong guesses have no drawn structure",()=>{
 for(const c of covalentCases){for(const p of [1,2,3]){const m=covalentModel(c.id,p);if(p===c.pairs){assert.ok(m.correct);assert.equal(m.shared+2*m.lone.reduce((a,b)=>a+b,0),m.total);assert.ok(m.lone.every(Number.isInteger));}else{assert.equal(m.shared,null);assert.equal(m.lone,null);}}}
 assert.equal(covalentModel("bad",1),null);
});
test("metal model shows opposite electron drift and conventional current without quantitative claims",()=>{
 for(const c of metallicCases)for(const field of [-1,0,1]){const m=metallicModel(c.id,field);assert.equal(m.drift,-field);assert.equal(m.current,field);}
 assert.equal(metallicModel("copper",2),null);
});
test("reveal only after correct guess, valid actions, property exceptions and sources",()=>{
 let s=bondLabState();s=bondLabAct(s,"ionic","magnesium");s=bondLabAct(s,"check");assert.match(bondLabPage(s),/調整しよう/);s=bondLabAct(s,"b",2);s=bondLabAct(s,"check");assert.match(bondLabPage(s),/最簡整数比 1 : 2/);
 s=bondLabAct(s,"mode","covalent");s=bondLabAct(s,"covalent","oxygen");s=bondLabAct(s,"check");assert.doesNotMatch(bondLabPage(s),/class="bl-lewis"/);s=bondLabAct(s,"pairs",2);s=bondLabAct(s,"check");assert.match(bondLabPage(s),/class="bl-lewis"/);
 s=bondLabAct(s,"mode","properties");assert.equal(bondLabAct(s,"check").checked,false);s=bondLabAct(s,"property","graphite");s=bondLabAct(s,"guess",1);s=bondLabAct(s,"check");assert.match(bondLabPage(s),/正解！/);
 assert.equal(propertyCases.length,5);assert.equal(bondModes.length,4);
 for(const url of Object.values(bondSources))assert.ok(bondLabPage(s).includes(url));assert.deepEqual(bondLabAct(s,"a",99),s);
});
