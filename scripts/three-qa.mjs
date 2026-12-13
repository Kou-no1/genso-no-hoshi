import {chromium} from "playwright";
import {spawn} from "node:child_process";
import {mkdir,writeFile} from "node:fs/promises";
import assert from "node:assert/strict";
const port=8769,base="http://127.0.0.1:"+port+"/",out="qa-output/three";
const server=spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1"],{stdio:"ignore"});
await mkdir(out,{recursive:true});
const report={checks:[],errors:[],limitations:["software WebGL in Linux Chromium; not physical devices or GPU performance"]};let browser;
try{
 for(let i=0;i<80;i++){try{if((await fetch(base)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true,args:["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
 const ctx=await browser.newContext({viewport:{width:390,height:844},reducedMotion:"reduce"});
 const p=await ctx.newPage();p.on("pageerror",e=>report.errors.push(String(e)));
 const go=async route=>{await p.goto(base+"#"+route);await p.locator("[data-molecule-three]").waitFor();};
 await go("structure/water");
 assert.equal(await p.locator(".m3-stage canvas").count(),0);
 await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 assert.equal(await p.locator(".m3-stage canvas").count(),1);assert.equal(await p.locator('[data-m3-action="open"]').getAttribute("aria-expanded"),"true");
 await p.locator('[data-m3-action="select"][data-m3-value="1"]').click();assert.equal(await p.locator('[data-m3-action="select"][data-m3-value="1"]').getAttribute("aria-pressed"),"true");
 await p.locator('[data-m3-action="top"]').click();await p.locator(".m3-stage").focus();await p.keyboard.press("ArrowLeft");await p.keyboard.press("+");await p.keyboard.press("Home");
 assert.equal(await p.locator('[data-m3-action="select"][data-m3-value="1"]').getAttribute("aria-pressed"),"false");
 await p.locator('[data-m3-action="quality"][data-m3-value="normal"]').click();assert.equal(await p.locator('[data-m3-action="quality"][data-m3-value="normal"]').getAttribute("aria-pressed"),"true");
 await p.locator(".m3-stage").screenshot({path:out+"/water.png",animations:"disabled"});
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));
 const before=await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1"));
 await p.locator('[data-m3-action="close"]').click();assert.equal(await p.locator('[data-m3-action="open"]').getAttribute("aria-expanded"),"false");assert.ok(await p.locator('[data-m3-action="open"]').evaluate(e=>e===document.activeElement));assert.equal(await p.locator(".m3-stage canvas").count(),0);assert.equal(await p.locator(".geom-viewer").count(),1);
 for(const id of ["carbon-dioxide","ammonia","methane","hydrogen","oxygen","nitrogen","ozone"]){
  await p.locator('[data-geometry-action="choose"][data-geometry-value="'+id+'"]').click();await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
  assert.equal(await p.locator(".m3-stage canvas").count(),1);await p.locator('[data-m3-action="close"]').click();
 }
 await p.locator('[data-geometry-action="choose"][data-geometry-value="methane"]').click();await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor();await p.locator(".m3-stage").screenshot({path:out+"/methane.png",animations:"disabled"});
 // Real context loss when supported by the browser.
 const canLose=await p.locator(".m3-stage canvas").evaluate(c=>{const gl=c.getContext("webgl2");const ext=gl?.getExtension("WEBGL_lose_context");if(ext)ext.loseContext();return !!ext;});
 if(canLose){await p.locator('[data-m3-state="fallback"]').waitFor();assert.equal(await p.locator(".geom-viewer").count(),1);}
 report.checks.push("8 canonical molecules, view/selection/quality/reset and context loss "+(canLose?"tested":"extension unavailable"));
 await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:60000});await ctx.setOffline(true);await p.reload();await p.locator("[data-molecule-three]").waitFor();await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 assert.equal(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1")),before);report.checks.push("offline Three.js load; learner bytes unchanged");
 // Crystal interaction uses the same cached engine while offline.
 await p.goto(base+"#gallery/crystal-3d");await p.locator("[data-crystal-three]").waitFor();
 assert.equal(await p.locator(".m3-stage canvas").count(),0);
 await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 for(const [id,counts] of [["iron",[9,35]],["copper",[14,63]],["salt",[27,125]],["diamond",[5,17]],["graphite",[16,36]]]){
  await p.locator('[data-cm-action="choose"][data-cm-value="'+id+'"]').click();
  await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
  await p.waitForFunction(n=>document.querySelector(".m3-stage")?.dataset.modelSites===String(n),counts[0]);
  await p.locator('[data-m3-action="select-next"]').click();assert.match(await p.locator(".m3-selection").innerText(),/粒子 1 \/ /);
  await p.locator('[data-m3-action="top"]').click();
  await p.locator('[data-cm-action="extent"][data-cm-value="2"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
  await p.waitForFunction(n=>document.querySelector(".m3-stage")?.dataset.modelSites===String(n),counts[1]);
  await p.locator('[data-m3-action="select-next"]').click();
  if(id==="salt"){await p.waitForFunction(()=>Number(document.querySelector(".m3-stage")?.dataset.drawCalls)>0);assert.ok(Number(await p.locator(".m3-stage").getAttribute("data-draw-calls"))<12,"125 ions use instancing and limited draw calls");await p.locator('[data-m3-action="wire"]').click();assert.equal(await p.locator('[data-m3-action="wire"]').getAttribute("aria-pressed"),"false");}
  await p.locator(".m3-stage").screenshot({path:out+"/crystal-"+id+".png",animations:"disabled"});
  assert.equal(await p.locator(".cm-view").count(),1);assert.equal(await p.locator(".cm-quiz").count(),1);
 }
 await p.locator('[data-m3-action="close"]').click();assert.equal(await p.locator(".m3-stage canvas").count(),0);assert.equal(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1")),before);
 report.checks.push("all 5 crystals and 10 extents offline; instanced salt 125 sites, selection, wire toggle, unchanged storage");
 await p.goto(base+"#gallery/crystal-section/iron");await p.locator(".cs-shell").waitFor();
 assert.equal(await p.locator("[data-section-site]").count(),1);assert.equal(await p.locator(".m3-stage canvas").count(),0);
 await p.locator('[data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="1");
 await p.locator('[data-cs-action="level"][data-cs-value="0"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="4");assert.equal(await p.locator("[data-section-site]").count(),4);
 await p.locator('[data-cs-action="display"][data-cs-value="all"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="9");
 await p.locator('[data-cs-action="weight"][data-cs-value="0.25"]').click();assert.equal(await p.locator(".cs-share-pieces span").count(),4);
 await p.locator('[data-cs-action="predict"][data-cs-value="0.5"]').click();assert.match(await p.locator(".cs-feedback").innerText(),/正解/);
 await p.locator('[data-cs-action="case"][data-cs-value="salt"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});assert.equal(await p.locator("[data-hard-site]").count(),0);await p.locator('[data-cs-action="extent"][data-cs-value="2"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="25");
 await p.locator('[data-cs-action="axis"][data-cs-value="x"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});await p.locator(".m3-stage").screenshot({path:out+"/salt-layer.png",animations:"disabled"});
 assert.equal(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1")),before);report.checks.push("offline center layers, stable full-frame scale, boundary sharing, ideal hard sphere distinction");
 // Atom and ion count models reuse the cached renderer.
 await p.goto(base+"#gallery/atom-3d/36");await p.locator(".a3-shell").waitFor();assert.equal(await p.locator("[data-a3-electrons]").innerText(),"36");
 await p.locator('[data-atom-three] [data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="37");
 await p.locator('[data-m3-action="select"][data-m3-value="0"]').click();assert.match(await p.locator(".m3-selection").innerText(),/陽子 36個/);
 await p.locator('[data-m3-action="wire"]').click();assert.equal(await p.locator('[data-m3-action="wire"]').getAttribute("aria-pressed"),"false");
 await p.locator('[data-a3-action="mode"][data-a3-value="ion"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.locator('[data-a3-action="case"][data-a3-value="na"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.locator('[data-a3-action="electron"][data-a3-value="-1"]').click();assert.equal(await p.locator("[data-a3-species]").getAttribute("data-a3-species"),"中性原子");
 await p.locator('[data-a3-action="check"]').click();await p.locator('[data-a3-result="correct"]').waitFor();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});
 await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="11");assert.equal(await p.locator("[data-a3-protons]").innerText(),"11");assert.equal(await p.locator("[data-a3-charge]").innerText(),"+1");
 await p.locator(".m3-stage").screenshot({path:out+"/sodium-ion.png",animations:"disabled"});
 await p.locator('[data-a3-action="view"][data-a3-value="reference"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});assert.equal(await p.locator("[data-a3-protons]").innerText(),"10");assert.equal(await p.locator("[data-a3-electrons]").innerText(),"10");
 await p.locator('[data-a3-action="case"][data-a3-value="cl"]').click();await p.locator('[data-a3-action="electron"][data-a3-value="1"]').click();await p.locator('[data-a3-action="check"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="19");assert.equal(await p.locator("[data-a3-charge]").innerText(),"-1");
 assert.equal(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1")),before);report.checks.push("offline atomic shell counts and ions, no unsupported intermediate configurations");
 await p.goto(base+"#gallery/atom-3d/na");await p.locator(".a3-shell").waitFor();
 await p.goto(base+"#projection");await p.locator('[data-class-action="projection"][data-class-value="atoms"]').click();await p.locator("[data-atom-three]").waitFor();await p.locator('[data-atom-three] [data-m3-action="open"]').click();await p.locator('[data-m3-state="ready"]').waitFor({timeout:30000});await p.waitForFunction(()=>document.querySelector(".m3-stage")?.dataset.modelSites==="12");await p.locator('[data-m3-action="close"]').click();assert.equal(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1")),before);report.checks.push("atom shell model in projector and unchanged learner storage");
 await ctx.close();
 const fallback=await browser.newContext({viewport:{width:320,height:844}});await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return /^webgl/.test(type)?null:original.call(this,type,...args);};});
 const q=await fallback.newPage();q.on("pageerror",e=>report.errors.push(String(e)));await q.goto(base+"#structure/water");await q.locator('[data-m3-action="open"]').click();await q.locator('[data-m3-state="fallback"]').waitFor();assert.equal(await q.locator(".geom-viewer").count(),1);assert.equal(await q.locator(".geom-quiz").count(),1);await q.locator('[data-geometry-action="yaw"]').first().click();assert.equal(await q.locator(".geom-viewer").count(),1);report.checks.push("no WebGL: equivalent 2D operation and existing quiz at 320px");
 await q.goto(base+"#gallery/crystal-3d");await q.locator('[data-crystal-three] [data-m3-action="open"]').click();await q.locator('[data-m3-state="fallback"]').waitFor();assert.equal(await q.locator(".cm-view").count(),1);assert.equal(await q.locator(".cm-quiz").count(),1);report.checks.push("crystal no-WebGL fallback");
 await q.goto(base+"#gallery/crystal-section/copper");await q.locator(".cs-shell").waitFor();await q.locator('[data-m3-action="open"]').click();await q.locator('[data-m3-state="fallback"]').waitFor();
 await q.locator('[data-cs-action="axis"][data-cs-value="x"]').click();assert.ok(await q.locator("[data-section-site]").count()>0);assert.ok(await q.locator("[data-hard-site]").count()>0);assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));report.checks.push("section and hard-sphere 2D fallback at 320px");
 await q.goto(base+"#gallery/atom-3d/na");await q.locator(".a3-shell").waitFor();await q.locator('[data-atom-three] [data-m3-action="open"]').click();await q.locator('[data-m3-state="fallback"]').waitFor();await q.locator('[data-a3-action="electron"][data-a3-value="-1"]').click();await q.locator('[data-a3-action="check"]').click();assert.equal(await q.locator("[data-a3-electrons]").innerText(),"10");assert.equal(await q.locator(".a3-shell-row").count(),2);assert.ok(await q.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2));report.checks.push("atom ion count 2D fallback");
 await q.goto(base+"#projection");await q.locator('[data-class-action="projection"][data-class-value="atoms"]').click();await q.locator('[data-atom-three] [data-m3-action="open"]').click();await q.locator('[data-m3-state="fallback"]').waitFor();assert.ok(await q.locator(".a3-shell-rows").count());report.checks.push("projector non-WebGL shell count fallback");
 assert.deepEqual(report.errors,[]);await fallback.close();
}finally{await writeFile(out+"/report.json",JSON.stringify(report,null,2));await browser?.close();server.kill();}
