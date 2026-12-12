import test from "node:test";
import assert from "node:assert/strict";
import {highStudyPaths,highStudyPage,highStudyEntry,crystalWorkbookEntry} from "../src/high-school-study.js";
test("four distinct paths link 16 unique existing study topics and the workbook",()=>{
 assert.equal(highStudyPaths.length,4);
 const routes=highStudyPaths.flatMap(g=>g.items.map(t=>t[1]));
 assert.equal(routes.length,16);assert.equal(new Set(routes).size,16);
 const html=highStudyPage();for(const r of routes)assert.equal(html.split('href="#'+r+'"').length-1,1);
 assert.match(highStudyEntry(),/gallery\/high-study/);assert.match(crystalWorkbookEntry(),/gallery\/crystal-workbook/);
 assert.match(html,/全単元の対応や学習達成の認定ではありません/);
});
