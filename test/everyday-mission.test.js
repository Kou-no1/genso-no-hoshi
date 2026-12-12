import test from "node:test";
import assert from "node:assert/strict";
import {byZ} from "../src/elements.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {everydayRooms} from "../src/everyday-museum.js";
import {everydayMissionCases as cases,everydayMissionState as initial,everydayMissionAct as act,everydayMissionProgress as progress,everydayMissionPage as page,everydayMissionReviewRows} from "../src/everyday-mission.js";
test("all 15 questions reuse museum parts, with one exact answer and three same-size choices",()=>{
 assert.equal(cases.length,15);assert.equal(new Set(cases.map(q=>q.id)).size,15);
 assert.deepEqual(cases.map(q=>q.id),everydayRooms.flatMap(r=>r.parts.map(p=>r.id+"/"+p.id)));
 for(const q of cases){
  assert.equal(q.options.length,3);assert.deepEqual(q.options[q.correct],q.part.zs);
  assert.equal(new Set(q.options.map(a=>[...a].sort((x,y)=>x-y).join(","))).size,3);
  for(const a of q.options){assert.equal(a.length,q.part.zs.length);assert.equal(new Set(a).size,a.length);assert.ok(a.every(z=>byZ[z]));}
 }
 assert.deepEqual([0,1,2].map(n=>cases.filter(q=>q.correct===n).length),[5,5,5]);
 assert.equal(everydayMissionReviewRows().length,15);
});
test("retry without penalty, navigation only after success, complete all 15",()=>{
 let s=initial();assert.equal(act(s,"next"),s);assert.equal(act(s,"choice",99),s);assert.equal(act(s,"room","unknown"),s);
 const q=cases[0],wrong=(q.correct+1)%3;
 s=act(s,"choice",wrong);assert.equal(progress(s),0);assert.equal(act(s,"next"),s);assert.match(page(s),/もう一度考えてみよう/);
 for(let i=0;i<15;i++){assert.equal(s.cursor,i);s=act(s,"choice",cases[i].correct);assert.equal(progress(s),i+1);assert.equal(act(s,"choice",wrong),s);s=act(s,"next");}
 assert.equal(progress(s),15);assert.match(page(s),/15の発見ミッション達成/);assert.equal(act(s,"next"),s);assert.equal(progress(act(s,"reset")),0);
});
test("theme switch keeps progress, visits an unsolved task, and links to real part",()=>{
 let s=act(initial(),"choice",cases[0].correct);s=act(s,"room","phone");assert.equal(s.cursor,1);assert.equal(progress(s),1);
 s=act(s,"room","car");assert.equal(cases[s.cursor].room.id,"car");s=act(s,"next");assert.equal(s.answer,null);
 s=act(s,"choice",cases[s.cursor].correct);assert.equal(progress(s),2);assert.ok(page(s).includes('#gallery/everyday/'+cases[s.cursor].id+'"'));assert.match(page(s),/存在する形/);
});
test("all visual cards use registered photos or explicitly marked symbol placeholders",()=>{
 for(let cursor=0;cursor<cases.length;cursor++){
  const s={...initial(),cursor},h=page(s);assert.equal((h.match(/data-edm-action="choice"/g)||[]).length,3);assert.match(h,/参照標本/);
  for(const z of cases[cursor].options.flat()){
   if(verifiedPhotos[z])assert.ok(h.includes('src="'+verifiedPhotos[z].local+'"'));
   else {assert.ok(!h.includes('data-photo="'+z+'"'));assert.match(h,/記号表示/);}
  }
 }
});

import {everydayFormCases as formCases,everydayFormReviewRows} from "../src/everyday-mission.js";
test("15 form questions reuse sourced museum examples and have unique choices",()=>{
 assert.equal(formCases.length,15);assert.deepEqual(formCases.map(q=>q.id),cases.map(q=>q.id));assert.equal(everydayFormReviewRows().length,15);
 for(const q of formCases){assert.equal(q.options.length,3);assert.equal(new Set(q.options).size,3);assert.equal(q.options[q.correct],q.part.form);assert.ok(q.part.source.length);}
 assert.deepEqual([0,1,2].map(n=>formCases.filter(q=>q.correct===n).length),[5,5,5]);
});
test("form stage retries, advances, completes separately and offers both stages",()=>{
 let s=initial(),first=act(initial(),"choice",cases[0].correct);
 s=act(s,"choice",0,true);assert.equal(progress(s,true),0);assert.match(page(s,{forms:true,otherDone:1}),/もう一度考えてみよう/);
 for(let i=0;i<15;i++){assert.equal(s.cursor,i);s=act(s,"choice",formCases[i].correct,true);assert.equal(progress(s,true),i+1);s=act(s,"next",null,true);}
 assert.equal(progress(first),1);assert.match(page(s,{forms:true,otherDone:15}),/全30問達成/);assert.equal(progress(act(s,"reset",null,true),true),0);
 for(let cursor=0;cursor<15;cursor++){const h=page({...initial(),cursor},{forms:true});assert.equal((h.match(/class="edm-form-choice"/g)||[]).length,3);assert.match(h,/関連元素/);assert.match(h,/#gallery\/everyday\/mission/);assert.match(h,/#gallery\/everyday\/forms/);}
});
