import test from "node:test";import assert from "node:assert/strict";
import {courseNavigationKey,createCourseNavigation,emptyCourseChoice,normalizeCourseChoice,courseRecommendation,courseEvidence,courseUnit,courseResume,coursePage,courseLevels} from "../src/grade-course.js";
import {initial,progressKey} from "../src/storage.js";
const memory=(entries=[])=>{const map=new Map(entries);return {map,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}};
test("navigation preference key is isolated; selecting and clearing leaves v4 progress bytes intact",()=>{const raw=JSON.stringify({...initial(),found:[6,26],reaction:{balanced:["water"],answers:{}}}),s=memory([[progressKey,raw]]),a=createCourseNavigation(s);assert.deepEqual(a.choice,emptyCourseChoice());assert.equal(s.getItem(courseNavigationKey),null);assert.ok(a.selectGrade("e5"));assert.ok(a.selectUnit("e5","solution"));assert.equal(s.getItem(progressKey),raw);assert.deepEqual(createCourseNavigation(s).choice,{version:1,grade:"e5",unit:"solution"});assert.ok(a.selectGrade("e5"));assert.equal(a.choice.unit,"solution");assert.ok(a.selectGrade("j3"));assert.equal(a.choice.unit,null);assert.equal(a.selectUnit("j3","bad"),false);assert.ok(a.clear());assert.equal(s.getItem(courseNavigationKey),null);assert.equal(s.getItem(progressKey),raw)});
test("unknown, damaged or blocked settings never write existing learning data",()=>{const s=memory([[courseNavigationKey,'{broken'],[progressKey,'existing raw']]),a=createCourseNavigation(s);assert.equal(a.status,"unreadable");assert.equal(a.selectUnit("e5","solution"),false);assert.equal(s.getItem(courseNavigationKey),'{broken');assert.equal(a.choice.unit,"solution");assert.equal(s.getItem(progressKey),'existing raw');assert.ok(a.clear());assert.equal(s.getItem(progressKey),'existing raw');const blocked=createCourseNavigation({getItem(){throw Error("blocked")},setItem(){throw Error("blocked")},removeItem(){throw Error("blocked")}});assert.equal(blocked.selectGrade("e4"),false);assert.equal(blocked.choice.grade,"e4");assert.equal(blocked.status,"unavailable");assert.equal(blocked.clear(),false)});
test("allowlisted IDs, no invented completed units, and selected unit resumes by real route",()=>{assert.deepEqual(normalizeCourseChoice({version:1,grade:"__proto__",unit:"bad"}),emptyCourseChoice());assert.equal(courseUnit("e5","bad"),null);const d=initial();assert.equal(courseEvidence(courseUnit("e5","solution"),d).known,false);const c={version:1,grade:"e5",unit:"solution"};assert.equal(courseRecommendation("e5",c,d).task[0],"solution");assert.match(courseResume(c,d),/href="#particles\/solution"/);assert.match(courseResume(c,d),/操作状態の再開ではありません/);assert.equal(courseEvidence(courseUnit("j2","reaction"),{...d,reaction:{balanced:["water"],answers:{}}}).label,"反応式クリア済み");assert.match(coursePage("find",d),/どんなことを勉強している/);for(const g of courseLevels){assert.equal((coursePage(g.id,d).match(/class="course-task recommended"/g)||[]).length,1)}assert.match(coursePage("e5",d,c),/学年・単元の設定だけ解除/);assert.match(coursePage("",d),/学年を選ばず学ぶ/)});
test("a new explicit selection observes the latest preference from a different tab",()=>{const s=memory(),a=createCourseNavigation(s),b=createCourseNavigation(s);assert.ok(a.selectUnit("e5","solution"));assert.ok(b.selectGrade("e5"));assert.equal(b.choice.unit,"solution");assert.ok(b.selectGrade("j2"));assert.equal(a.refresh().grade,"j2");assert.equal(a.choice.unit,null)});

import {courseExtensions,courseTaskCounts} from "../src/grade-course.js";
test("all eight grades have two optional museum explorations and preserve existing core routes",()=>{
 let core=0,total=0;
 for(const c of courseLevels){
  const n=courseTaskCounts(c.id);core+=n.core;total+=n.total;
  assert.equal(n.extension,2);assert.equal(new Set(c.tasks.map(t=>t[0])).size,n.total);
  assert.deepEqual(c.tasks.slice(c.coreTaskCount),courseExtensions[c.id]);
  const html=coursePage(c.id,initial());assert.match(html,/博物館で広げる発展学習/);assert.match(html,/必修単元/);
  assert.ok(c.tasks.slice(c.coreTaskCount).every(t=>html.includes('href="#'+t[3]+'"')));
  assert.ok(c.tasks.slice(0,c.coreTaskCount).includes(courseRecommendation(c.id,emptyCourseChoice(),initial()).task));
 }
 assert.equal(core,42);assert.equal(total,58);assert.equal(courseTaskCounts("unknown"),null);
 const s=memory([[progressKey,"original"]]),nav=createCourseNavigation(s);assert.ok(nav.selectUnit("e5","museum-forms"));
 assert.equal(s.getItem(progressKey),"original");assert.equal(createCourseNavigation(s).choice.unit,"museum-forms");
 assert.match(courseResume(nav.choice,initial()),/#gallery\/everyday\/forms/);
 assert.equal((coursePage("e5",initial(),nav.choice).match(/class="course-task recommended"/g)||[]).length,1);
});
test("scene-based course finder now includes middle school year one",()=>{
 const h=coursePage("find",initial());assert.equal((h.match(/class="course-scene course-task"/g)||[]).length,8);assert.match(h,/物質の性質や濃度を調べる/);
});
