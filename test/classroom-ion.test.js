import test from "node:test";
import assert from "node:assert/strict";
import {classAct,classInitial} from "../src/classroom-engine.js";
import {classPreview,classroomPage} from "../src/classroom-ui.js";

const start={...classInitial(),scope:"custom",custom:[]};
const sheet=classAct(start,"kind","ion-sheet");
test("empty custom pool does not hide independent worksheets",()=>{
 for(const kind of ["atom-sheet","ion-sheet"]){
  const state=classAct(start,"kind",kind);
  assert.match(classPreview(state),/class-sheet portrait/);
  assert.doesNotMatch(classroomPage(state),/data-class-action="shuffle"/);
 }
 assert.match(classPreview(start),/class-empty/);
 assert.equal(classAct(sheet,"ion-id","unknown"),sheet);
 assert.equal((classroomPage(sheet).match(/data-class-action="ion-id"/g)||[]).length,10);
});

test("ion worksheets keep solutions off pupil pages and use correct electron counts",()=>{
 for(const [id,z,q] of [["li",3,1],["na",11,1],["k",19,1],["mg",12,2],["ca",20,2],["al",13,3],["f",9,-1],["cl",17,-1],["o",8,-2],["s",16,-2]]){
  const s=classAct(sheet,"ion-id",id);
  const e=z-q, [gas,counts]={2:["He","2"],10:["Ne","2 ・ 8"],18:["Ar","2 ・ 8 ・ 8"]}[e];
  const render=part=>classPreview(classAct(s,"part",part));
  const pupil=render("questions"),key=render("answers");
  assert.equal((pupil.match(/<td><\/td>/g)||[]).length,9);
  assert.doesNotMatch(pupil,/先生用|解答・解説|別の元素だ/);
  assert.ok(key.includes("電子を"+Math.abs(q)+"個"+(q>0?"失う":"受け取る")));
  assert.ok(key.includes(`<td>${z}</td><td>${e}</td><td>${counts}</td>`));
  assert.ok(key.includes(`希ガス原子 ${gas}</th><td>${e}</td><td>${e}</td><td>${counts}</td>`));
  assert.equal((render("both").match(/class-sheet portrait/g)||[]).length,2);
 }
});
