// Upgrade rehearsal: exact old main and candidate distribution, same origin/scope.
// A fresh browser context contains synthetic learner records only. No public-site writes.
import {chromium} from "playwright";
import {createServer} from "node:http";
import {readFile,writeFile,mkdir,stat} from "node:fs/promises";
import {createReadStream} from "node:fs";
import {resolve,sep,extname} from "node:path";
import assert from "node:assert/strict";

const [oldDir,newDir]=process.argv.slice(2);
assert.ok(oldDir&&newDir,"Usage: node scripts/upgrade-smoke.mjs <legacy-site> <candidate-site>");
const oldRoot=resolve(oldDir),newRoot=resolve(newDir);
const versionOf=async root=>(await readFile(resolve(root,"sw.js"),"utf8")).match(/const VERSION="genso-shell-(1\.0\.0-rc\.\d+)"/)?.[1];
const oldVersion=await versionOf(oldRoot),newVersion=await versionOf(newRoot);
assert.equal(oldVersion,"1.0.0-rc.8");assert.ok(newVersion&&Number(newVersion.split(".").at(-1))>=64);
let served=oldRoot;
const prefix="/genso-no-hoshi/",mime={".html":"text/html; charset=utf-8",".js":"application/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".webmanifest":"application/manifest+json",".webp":"image/webp",".png":"image/png",".svg":"image/svg+xml",".mp4":"video/mp4",".webm":"video/webm",".md":"text/plain; charset=utf-8"};
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,"http://127.0.0.1"),pathname=decodeURIComponent(url.pathname);
  if(!["GET","HEAD"].includes(req.method)||!pathname.startsWith(prefix)){res.writeHead(404).end();return;}
  const rel=pathname.slice(prefix.length),file=resolve(served,rel.endsWith("/")||!rel?rel+"index.html":rel);
  if(!file.startsWith(served+sep)){res.writeHead(404).end();return;}
  const st=await stat(file);if(!st.isFile()){res.writeHead(404).end();return;}
  // Fresh script bytes are always served to the browser's actual SW update algorithm.
  res.writeHead(200,{"Content-Type":mime[extname(file)]??"application/octet-stream","Content-Length":st.size,"Cache-Control":"no-store"});
  if(req.method==="HEAD")res.end();else createReadStream(file).pipe(res);
 }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise((ok,fail)=>{server.once("error",fail);server.listen(0,"127.0.0.1",ok);});
const base="http://127.0.0.1:"+server.address().port+prefix,out=resolve("deployment-check/upgrade"),key="manabitane.genso.v1";
const report={from:oldVersion,to:newVersion,base,checks:[],pageErrors:[],failures:[],limitations:["Chromium browser-engine simulation; not a physical device or live-site update.","Only synthetic learner records."]};
await mkdir(out,{recursive:true});
let browser,ctx;
const record=page=>page.evaluate(k=>localStorage.getItem(k),key);
const cacheKeys=page=>page.evaluate(async()=>(await caches.keys()).filter(k=>k.startsWith("genso-shell-")).sort());
const visit=async(page,route,selector)=>{
 await page.goto(base+"#"+route);
 await page.locator(selector).first().waitFor({state:"visible"});
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),true,route+" overflow");
};
async function restore(page,text){
 await visit(page,"settings","#backup-file");
 await page.locator("#backup-file").setInputFiles({name:"synthetic-legacy-backup.json",mimeType:"application/json",buffer:Buffer.from(text)});
 await page.locator('[data-backup-action="restore"]').click();
 await page.locator(".backup-confirm").waitFor({state:"detached"});
}
async function exportBackup(page){
 const promise=page.waitForEvent("download");
 await page.locator('[data-backup-action="export"]').click();
 const download=await promise,local=await download.path();
 assert.ok(local,"download path");return readFile(local,"utf8");
}
const fixture={
 version:3,found:[1,6,26],solved:["space-0"],ruby:false,mono:true,light:true,
 study:{"6:2":{attempts:2,correct:1,needsReview:false},"26:2":{attempts:1,correct:0,needsReview:true}},
 field:{"space-0":{mask:3,done:true,attempts:2},"space-1":{mask:1,done:false,attempts:0}},
 labDone:["atom","molecule"],tower:{"f1-q1":{attempts:1,correct:1,needsReview:false}}
};
try{
 browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,acceptDownloads:true,reducedMotion:"reduce"});
 const p=await ctx.newPage();p.on("pageerror",e=>report.pageErrors.push(String(e)));
 await p.goto(base);
 await p.locator(".home-hero").waitFor();
 await p.waitForFunction(()=>Boolean(navigator.serviceWorker.controller),null,{timeout:60000});
 assert.equal(await p.evaluate(async()=>(await navigator.serviceWorker.getRegistration()).scope),base);
 assert.deepEqual(await cacheKeys(p),["genso-shell-"+oldVersion]);
 assert.match(await p.locator("footer").innerText(),new RegExp(oldVersion.replaceAll(".","\\.")));
 const synthetic=await p.evaluate(async({base,fixture})=>{
  const m=await import(base+"src/backup.js");
  return m.makeBackup(fixture,"2026-12-01T00:00:00.000Z");
 },{base,fixture});
 await restore(p,synthetic);
 const raw=await record(p),saved=JSON.parse(raw);
 assert.equal(saved.version,3);assert.deepEqual(saved.found,[1,6,26]);
 assert.equal(saved.ruby,false);assert.equal(saved.mono,true);assert.equal(saved.light,true);
 assert.deepEqual(saved.study,fixture.study);assert.ok(saved.field["space-0"].done);assert.equal(saved.field["space-1"].mask,1);
 assert.deepEqual(saved.labDone,fixture.labDone);assert.deepEqual(saved.tower,fixture.tower);
 const legacyBackup=await exportBackup(p);
 assert.deepEqual(JSON.parse(legacyBackup).data,saved);
 report.checks.push("rc.8 restore, real backup export and nonempty v3 learner record");
 await visit(p,"element/6",'[data-discover="6"]');
 assert.ok(await p.locator('[data-discover="6"]').isDisabled());
 const origin=await p.evaluate(()=>performance.timeOrigin);
 // Switch only the static files at the same origin and path; no data is seeded again.
 served=newRoot;
 await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
 await p.waitForFunction(async()=>Boolean((await navigator.serviceWorker.getRegistration())?.waiting),null,{timeout:90000});
 assert.equal(await p.evaluate(()=>performance.timeOrigin),origin,"must not reload automatically while studying");
 assert.equal(await record(p),raw,"waiting update must leave old learner bytes unchanged");
 assert.ok(await p.locator('[data-discover="6"]').isDisabled());
 report.checks.push("actual SW waiting state, old page and record preserved until explicit update");
 await visit(p,"settings",'[data-pwa-action="update"]');
 await p.locator('[data-pwa-action="update"]').click();
 await p.waitForFunction(v=>document.querySelector("footer")?.innerText.includes(v),newVersion,{timeout:90000});
 await p.waitForFunction(async v=>{const ks=(await caches.keys()).filter(k=>k.startsWith("genso-shell-"));return ks.length===1&&ks[0]==="genso-shell-"+v;},newVersion,{timeout:60000});
 assert.equal(await p.evaluate(async()=>(await navigator.serviceWorker.getRegistration()).scope),base);
 assert.equal(await record(p),raw,"migration on read must not overwrite raw v3 bytes");
 assert.equal(await p.locator('[data-pref="ruby"]').getAttribute("aria-pressed"),"false");
 assert.equal(await p.locator('[data-pref="mono"]').getAttribute("aria-pressed"),"true");
 assert.equal(await p.locator('[data-pref="light"]').getAttribute("aria-pressed"),"true");
 report.checks.push("user-triggered update, same scope, old cache removed, v3 bytes and preferences preserved");
 await visit(p,"home",".museum-hero");
 assert.match(await p.locator(".museum-hero h1").innerText(),/元素大図鑑/);
 await p.waitForFunction(()=>document.querySelector("[data-hero-poster]")?.naturalWidth>0);
 assert.equal(await p.locator("[data-hero-video] source").count(),0);
 await p.screenshot({path:out+"/upgraded-home.png",fullPage:false,animations:"disabled"});
 await visit(p,"element/26",'[data-discover="26"]');assert.ok(await p.locator('[data-discover="26"]').isDisabled());
 assert.equal(await record(p),raw,"viewing new atlas must not write storage");
 await visit(p,"element/29",'[data-discover="29"]');await p.locator('[data-discover="29"]').click();
 const newRaw=await record(p),updated=JSON.parse(newRaw);
 assert.equal(updated.version,4);
 assert.deepEqual(updated,{...saved,version:4,found:[...saved.found,29].sort((a,b)=>a-b),reaction:{balanced:[],answers:{}}});
 report.checks.push("new discovery migrates to v4 without losing any old study, field, tower, lab or setting records");
 await ctx.setOffline(true);await p.reload();
 await p.locator('[data-discover="29"]').waitFor();assert.ok(await p.locator('[data-discover="29"]').isDisabled());
 await visit(p,"gallery/evidence/113",'[data-archive-detail="113"]');
 assert.equal(await p.locator(".ea-dot").count(),113);
 await visit(p,"home",".museum-hero");await p.waitForFunction(()=>document.querySelector("[data-hero-poster]")?.naturalWidth>0);
 assert.equal(await p.locator("[data-hero-video] source").count(),0);assert.equal(await record(p),newRaw);
 report.checks.push("newly collected card, new 39-element archive and registered poster work offline");
 await ctx.close();ctx=null;
 // A second fresh context checks that the actual exported legacy backup is restorable.
 ctx=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true,reducedMotion:"reduce"});
 const q=await ctx.newPage();q.on("pageerror",e=>report.pageErrors.push(String(e)));
 await q.goto(base);await q.locator(".museum-hero").waitFor();await restore(q,legacyBackup);
 const restored=JSON.parse(await record(q));
 assert.deepEqual(restored,{...saved,version:4,reaction:{balanced:[],answers:{}}});
 const newBackup=JSON.parse(await exportBackup(q));
 assert.equal(newBackup.format,JSON.parse(legacyBackup).format);assert.deepEqual(newBackup.data,restored);
 report.checks.push("actual rc.8 backup restores into fresh rc.64 context and exports v4 intact");
 assert.deepEqual(report.pageErrors,[]);
 console.log(JSON.stringify(report,null,2));
}catch(e){report.failures.push(String(e.stack??e));throw e;}
finally{await writeFile(out+"/report.json",JSON.stringify(report,null,2)+"\n");await ctx?.close();await browser?.close();await new Promise(ok=>server.close(ok));}
