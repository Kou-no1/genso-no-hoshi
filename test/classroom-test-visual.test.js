import test from "node:test";import assert from "node:assert/strict";import {towerFloors} from "../src/tower-data.js";import {classInitial,classTestQuestions,classProjectionItem,classAct} from "../src/classroom-engine.js";import {classPreview,projectionPage} from "../src/classroom-ui.js";import {testVisualAudit,testVisual,testReasonField} from "../src/classroom-test-visual.js";
const qs=towerFloors.flatMap(f=>f.questions),byId=Object.fromEntries(qs.map(q=>[q.id,q]));
test("all 120 stable IDs audited, no missing or invalid diagrams",()=>{assert.equal(testVisualAudit.length,120);assert.deepEqual(testVisualAudit.map(s=>s.id),qs.map(q=>q.id));assert.equal(new Set(testVisualAudit.map(s=>s.id)).size,120);for(const s of testVisualAudit){assert.ok(s.questionReason&&s.answerReason);const q=byId[s.id],a=testVisual(q,true),b=testVisual(q);assert.equal(!!a,s.answerVisual!=="none",s.id);assert.equal(!!b,s.questionVisual!=="none",s.id);assert.doesNotMatch(a+b,/NaN|undefined|null個/,s.id);if(a)assert.match(a,/figcaption/);if(b)assert.match(b,/□/);}assert.equal(testVisualAudit.filter(s=>s.questionVisual!=="none").length,13);assert.ok(testVisualAudit.filter(s=>s.answerVisual!=="none").length>=80);});
test("given-only prompts do not reveal derived answers",()=>{for(const [id,answer] of [["f72-q1","27 g"],["f79-q1","40 g"],["f80-q1","5 g/cm³"],["f80-q3","5倍"],["f94-q1","54 g"]]){assert.ok(!testVisual(byId[id]).includes(answer),id);assert.ok(testVisual(byId[id],true).includes(answer),id);assert.match(testReasonField(byId[id]),/途中式/);}assert.equal(testVisual(byId["f1-q1"]),"");assert.equal(testReasonField(byId["f1-q1"]),"");assert.equal(testVisual(byId["f67-q1"]),"");assert.match(testVisual(byId["f67-q1"],true),/104.5°/);assert.match(testVisual(byId["f60-q2"],true),/K殻：2個/);});
test("worksheet retains identical questions, answer letters and five per page across difficulty and print selection",()=>{for(const difficulty of ["easy","standard","advanced"]){const s={...classInitial(),kind:"test",difficulty,count:30},q=classTestQuestions(s),h=classPreview(s);assert.equal(q.length,30);assert.equal((h.match(/data-test-question=/g)||[]).length,60);assert.equal((h.match(/class="class-sheet portrait"/g)||[]).length,12);for(const x of q){assert.ok(h.includes('data-test-question="'+x.id+'"'));assert.ok(h.includes("正解："+String.fromCharCode(65+x.options.indexOf(x.correct))));}const student=classPreview({...s,printPart:"questions"});assert.doesNotMatch(student,/正解：/);assert.equal((student.match(/data-test-question=/g)||[]).length,30);assert.equal((classPreview({...s,printPart:"answers"}).match(/data-test-question=/g)||[]).length,30);}});

test("projection reuses audited visuals for all 120 stable IDs and never renders answer figures before reveal",()=>{
 const covered=new Set();
 for(const difficulty of ["easy","standard","advanced"]){
  const initial={...classInitial(),projection:"question",difficulty,count:120};
  const list=classTestQuestions(initial);
  for(let i=0;i<list.length;i++){
   const s={...initial,projectIndex:i},q=classProjectionItem(s).item;
   covered.add(q.id);
   const question=projectionPage(s),given=testVisual(q),answer=testVisual(q,true);
   assert.doesNotMatch(question,/class="project-explanation"|data-test-visual="(?!given")/);
   assert.equal(question.includes('class="project-visual-stage"'),!!given,q.id);
   if(given)assert.ok(question.includes(given),q.id);
   const shown=classAct(s,"project-reveal","1"),revealed=projectionPage(shown);
   assert.match(revealed,/class="project-explanation"/);
   assert.equal(revealed.includes('class="project-visual-stage"'),!!answer,q.id);
   if(answer)assert.ok(revealed.includes(answer),q.id);
   assert.equal(projectionPage(classAct(shown,"project-reveal","1")),question,q.id);
   const next=classAct(shown,"project-step",1);
   assert.equal(next.projectReveal,false);
   assert.doesNotMatch(projectionPage(next),/class="project-explanation"|data-test-visual="(?!given")/);
  }
 }
 assert.equal(covered.size,120);
});
