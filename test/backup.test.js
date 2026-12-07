import test from "node:test";
import assert from "node:assert/strict";
import {initial,normalize} from "../src/storage.js";
import {makeBackup,parseBackup,backupFormat} from "../src/backup.js";
import {uiHome,uiNavigation,uiIcons,uiMobileNavigation,uiMorePage} from "../src/ui-shell.js";
test("backup roundtrip preserves all records",()=>{const d=normalize({...initial(),found:[1,6],solved:["space-0"],study:{"6:2":{attempts:1,correct:1}},labDone:["atom"],tower:{"f1-q1":{attempts:1,correct:1}}});assert.deepEqual(parseBackup(makeBackup(d)).data,d)});
test("reject unrelated, malformed and unsupported files",()=>{for(const x of ["null","{bad",JSON.stringify({format:"other",backupVersion:1,data:initial()}),JSON.stringify({format:backupFormat,backupVersion:1,data:{version:99,found:[],solved:[]}}),JSON.stringify({format:backupFormat,backupVersion:1,data:{version:3,found:[999],solved:[]}})])assert.throws(()=>parseBackup(x))});
test("v1 backup migrates",()=>{const d=parseBackup(JSON.stringify({format:backupFormat,backupVersion:1,data:{version:1,found:[1],solved:["space-0"]}})).data;assert.equal(d.version,3);assert.deepEqual(d.found,[1]);assert.ok(d.field["space-0"].done)});
test("home contains eight clear destinations and counts",()=>{const h=uiHome({...initial(),found:[1,6]},4,2,true);assert.equal((h.match(/class="home-mode /g)||[]).length,8);assert.ok(h.includes("118の元素"));assert.ok(h.includes("きみの探究記録"));assert.equal((uiNavigation("map").match(/aria-current="page"/g)||[]).length,1);assert.ok(uiNavigation("map").includes('href="#map" aria-current="page"'));assert.ok(Object.keys(uiIcons).length>=8)});

test("mobile menu provides five buttons and access to all secondary learning modes",()=>{const h=uiMobileNavigation("lab");assert.equal((h.match(/<a /g)||[]).length,5);assert.ok(h.includes('href="#more" aria-current="location"'));assert.ok(uiMobileNavigation("map").includes('href="#map" aria-current="page"'));const m=uiMorePage(true);for(const id of ["lab","tower","collection","compare","classroom","settings","sources"])assert.ok(m.includes('href="#'+id+'"'))});
