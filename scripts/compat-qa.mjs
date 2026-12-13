import {chromium,webkit,devices} from "playwright";
import {spawn} from "node:child_process";
import {mkdtemp,mkdir,symlink,writeFile,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join} from "node:path";
import assert from "node:assert/strict";

const engine=process.argv[2]||"webkit";
if(!["webkit","chromium"].includes(engine))throw Error("Use webkit or chromium");
const browserType=engine==="webkit"?webkit:chromium;
const root=await mkdtemp(join(tmpdir(),"genso-subpath-")),port=8766,base="http://127.0.0.1:"+port+"/genso-no-hoshi/",out="qa-output/compat-"+engine;
await symlink(process.cwd(),join(root,"genso-no-hoshi"),"dir");await mkdir(out,{recursive:true});
const server=spawn("python3",["-m","http.server",String(port),"--bind","127.0.0.1","--directory",root],{stdio:"ignore"});
const report={engine,environment:"Linux Playwright browser, emulated dimensions and touch; not a physical iOS or Android device",layouts:[],interactions:[],offline:[],errors:[]};
let browser;
const key="manabitane.genso.v1";
const routes=["home","guide","more","map","atlas","gallery","gallery/photo-detective","gallery/rare-earths","gallery/technology","gallery/stored-samples","gallery/metal-surfaces","gallery/compare","gallery/everyday","gallery/everyday/mission","gallery/everyday/forms","gallery/everyday/elements","gallery/everyday/element-14","gallery/everyday/phone/display","gallery/everyday/battery","gallery/everyday/body","gallery/history","gallery/history/modern","gallery/spectra","gallery/prediction","gallery/trends","gallery/trends/79","gallery/ion-config","gallery/bond-lab","gallery/crystal-3d","gallery/crystal-density","gallery/crystal-packing","gallery/high-study","gallery/crystal-workbook","gallery/specimen-candidates","gallery/evidence","gallery/evidence/113","gallery/evidence/109","gallery/evidence/118","gallery/evidence-index/small","gallery/relations/26","gallery/relations/57","course/find","course/e5","element/6","element/26","element/33","element/100","element/118","compare","quest",...["space","volcano","mine","ocean","life","future","unknown"].map(id=>"field/"+id),"investigate/space-0","collection","study/6/2","research-log","review","lab",...["atom","molecule","temperature","density","flame","spectrum","crystal"].map(id=>"lab/"+id),"tower","tower-floor/1","tower-review","tower-log","classroom","projection","settings","sources"];
async function ready(){for(let i=0;i<70;i++){try{if((await fetch(base)).ok)return}catch{}await new Promise(r=>setTimeout(r,100))}throw Error("Server did not start")}
async function open(p,route){await p.evaluate(r=>{location.hash=r},route);await p.waitForFunction(r=>location.hash==="#"+r&&document.documentElement.dataset.route===r.split("/")[0]&&document.querySelector("#main")?.children.length>0,route);await p.locator("#main").waitFor({state:"visible"})}
async function layout(p,profile,route){const d=await p.evaluate(()=>{const width=document.documentElement.clientWidth,scroll=document.documentElement.scrollWidth;const bad=scroll>width+2?[...document.querySelectorAll("body *")].filter(e=>{const r=e.getBoundingClientRect();return r.width&&r.right>width+2&&!e.closest(".museum-media")}).slice(0,8).map(e=>({tag:e.tagName,cls:typeof e.className==="string"?e.className:e.getAttribute("class"),right:Math.round(e.getBoundingClientRect().right)})):[];return {width,scroll,bad};});report.layouts.push({profile,route,...d});assert.ok(d.scroll<=d.width+2,profile+" "+route+" horizontal overflow "+JSON.stringify(d))}
const mobileDevice=devices[engine==="webkit"?"iPhone 13":"Pixel 7"]||{};
const tabletDevice=devices["iPad Mini"]||{};
const profiles=[
 ["phone-portrait",390,844,mobileDevice],
 ["phone-landscape",844,390,mobileDevice],
 ["tablet-portrait",768,1024,tabletDevice],
 ["tablet-landscape",1024,768,tabletDevice]
];
function options(profile){const [,width,height,d]=profile;const {defaultBrowserType,...rest}=d;return {...rest,viewport:{width,height},screen:{width,height},deviceScaleFactor:1,isMobile:true,hasTouch:true,acceptDownloads:true}}
function monitor(p){p.on("pageerror",e=>report.errors.push(String(e)))}
async function raw(p){return p.evaluate(k=>localStorage.getItem(k),key)}
try{
 await ready();browser=await browserType.launch({headless:true});
 for(const profile of profiles){
  const context=await browser.newContext(options(profile)),p=await context.newPage();monitor(p);await p.goto(base);await p.locator(".home-hero").waitFor();
  // Each profile uses a fresh session. Layout checks cover the full app and the independent guide.
  for(const route of routes){await open(p,route);await layout(p,profile[0],route)}
  await p.goto(base+"guide/");await p.locator(".feature-grid").waitFor();await layout(p,profile[0],"public-guide");
  assert.ok(await p.locator(".hero h1").evaluate(e=>e.getBoundingClientRect().height<=parseFloat(getComputedStyle(e).lineHeight)*2+2),"Guide headline wrap in "+profile[0]);
  for(const route of ["home","map","element/26","lab/atom","classroom","projection"]){await p.goto(base+"#"+route);await p.waitForFunction(r=>document.documentElement.dataset.route===r.split("/")[0],route);await p.evaluate(async()=>{if(document.fonts)await document.fonts.ready});await p.waitForFunction(()=>Array.from(document.images).filter(img=>{const r=img.getBoundingClientRect();return !img.hidden&&r.width>0&&r.height>0&&r.top<innerHeight&&r.bottom>0&&r.left<innerWidth&&r.right>0}).every(img=>img.complete&&img.naturalWidth>0),null,{timeout:15000});if(route==="element/26"){
   await p.locator('.specimen-figure img[data-photo="26"]').waitFor({state:"visible"});
   await p.locator('.specimen-figure img[data-photo="26"]').evaluate(async img=>{await img.decode();await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
   assert.equal(await p.locator('.specimen-figure img[data-photo="26"]').evaluate(img=>img.complete&&img.naturalWidth>0&&!img.hidden),true,"decoded iron specimen "+profile[0]);
   report.interactions.push("decoded iron specimen before capture: "+profile[0]);
  }if(profile[0]==="phone-landscape"&&route==="map"){assert.ok(await p.locator("#results").evaluate(el=>el.getBoundingClientRect().top<innerHeight),"landscape results must start in viewport")}await p.screenshot({path:out+"/"+profile[0]+"-"+route.replaceAll("/","-")+".png",fullPage:false,animations:"disabled"})}
  await context.close();
 }
 const context=await browser.newContext(options(profiles[0])),p=await context.newPage();monitor(p);await p.goto(base);await p.locator(".home-hero").waitFor();
 await p.locator(".beginner-strip a").tap();await p.locator(".guide-hero").waitFor();await p.locator('.guide-hero a[href="#element/6"]').tap();await p.locator('[data-discover="6"]').tap();assert.match(await p.locator("#element-reward").innerText(),/新しい元素カード/);assert.deepEqual(JSON.parse(await raw(p)).found,[6]);
 await p.reload();await p.locator('[data-discover="6"]').waitFor();assert.ok(await p.locator('[data-discover="6"]').isDisabled());
 await open(p,"lab/molecule");await p.locator('[data-lab-action="mol-example"][data-lab-value="water"]').tap();assert.match(await p.locator("#lab-live").innerText(),/H₂O/);await open(p,"map");await p.locator('[data-view="table"]').tap();assert.equal(await p.locator(".period-grid .element").count(),118);
 // Rotate the same page: don't lose the chosen view or current progress.
 await p.setViewportSize({width:844,height:390});await layout(p,"rotation","map");assert.equal(await p.locator(".period-grid .element").count(),118);
 await p.setViewportSize({width:390,height:844});await layout(p,"rotation-back","map");assert.deepEqual(JSON.parse(await raw(p)).found,[6]);
 report.interactions.push("touch navigation, discovery, reload persistence, molecule interaction, rotate and keep table selection");
 // A stale tab cannot replace the newer saved record, including after a storage event.
 const other=await context.newPage();monitor(other);await other.goto(base+"#element/8");await other.locator('[data-discover="8"]').waitFor();
 await open(p,"element/26");await p.locator('[data-discover="26"]').tap();
 await other.locator('[data-discover="8"]').tap();await other.locator("#storage-warning").waitFor({state:"visible"});assert.match(await other.locator("#storage-warning").innerText(),/別のタブ/);assert.deepEqual(JSON.parse(await raw(p)).found,[6,26]);
 await open(other,"settings");assert.ok(await other.locator("#storage-warning").isVisible());await other.close();
 report.interactions.push("multi-tab stale write blocked, warning persists through navigation");
 // Verify backup and explicit restoration on the current tab.
 await open(p,"settings");const dl=p.waitForEvent("download");await p.locator('[data-backup-action="export"]').tap();const file=await (await dl).path();assert.ok(file);const b=JSON.parse(await readFile(file,"utf8"));assert.deepEqual(b.data.found,[6,26]);
 await p.locator("#backup-file").setInputFiles(file);await p.locator('[data-backup-action="restore"]').waitFor();await p.locator('[data-backup-action="restore"]').tap();assert.match(await p.locator("#notice").innerText(),/復元しました/);
 report.interactions.push("backup download and confirmed restore");
 await open(p,"classroom");await p.locator('[data-class-action="kind"][data-class-value="periodic"]').tap();assert.equal(await p.locator(".sheet-cell").count(),236);await p.emulateMedia({media:"print"});assert.equal(await p.locator(".class-controls").evaluate(e=>getComputedStyle(e).display),"none");await p.emulateMedia({media:"screen"});
 await open(p,"projection");await p.locator('[data-class-action="projection"][data-class-value="flash"]').tap();assert.match(await p.locator(".project-flash h2").innerText(),/？/);await p.locator('[data-class-action="project-reveal"]').tap();assert.doesNotMatch(await p.locator(".project-flash h2").innerText(),/？/);
 await p.locator('[data-class-action="projection"][data-class-value="specimens"]').tap();await p.locator(".co-projection").waitFor();await p.waitForFunction(()=>[...document.querySelectorAll('.co-photo img')].every(i=>i.naturalWidth>0));assert.equal(await p.locator(".co-projection-guide").count(),0);await p.locator('[data-class-action="project-reveal"]').tap();assert.equal(await p.locator(".co-projection-guide").count(),1);await p.locator('[data-class-action="specimen-pair"][data-class-value="carbon-bismuth"]').tap();assert.equal(await p.locator(".co-projection-guide").count(),0);
 report.interactions.push("print stylesheet and projection reveal, specimen comparison (physical printing not tested)");
 await p.locator('[data-class-action="projection"][data-class-value="atoms"]').tap();await p.locator("[data-atom-three]").waitFor();await p.locator('[data-atom-three] [data-m3-action="open"]').tap();await p.waitForFunction(()=>["ready","fallback"].includes(document.querySelector("[data-atom-three]")?.dataset.m3State));assert.ok(await p.locator(".a3-shell-rows").count());if(await p.locator('[data-atom-three][data-m3-state="ready"]').count())await p.locator('[data-atom-three] [data-m3-action="close"]').tap();report.interactions.push("projector atomic model and 2D fallback in "+engine);
 await p.evaluate(async()=>{await navigator.serviceWorker.ready});
 if(!(await p.evaluate(()=>navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href))){await p.reload();await p.locator(".projection-shell").waitFor();}
 await p.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href,null,{timeout:15000});
 const registration=await p.evaluate(async()=>(await navigator.serviceWorker.getRegistration()).scope);assert.equal(registration,base);
 await context.setOffline(true);await p.reload();await p.locator(".projection-shell").waitFor();
 for(const route of ["home","map","element/26","quest","field/life","lab/atom","tower","classroom","guide"]){await open(p,route);if(route==="element/26")await p.waitForFunction(()=>document.querySelector(".specimen-figure img")?.naturalWidth>0);if(route==="field/life")await p.waitForFunction(()=>document.querySelector(".field-map .field-art")?.naturalWidth>0);report.offline.push(route)}
 for(const id of ["phone","battery"]){await open(p,"gallery/everyday/"+id);await p.waitForFunction(id=>document.querySelector('[data-everyday-art="'+id+'"]')?.naturalWidth===1536,id);report.offline.push("everyday/"+id+" concept art");}
 await open(p,"gallery/evidence/109");await p.locator('[data-archive-detail="109"]').waitFor();assert.doesNotMatch(await p.locator(".ea-fact").innerText(),/未収録/);await p.locator('[data-archive-next="110"]').tap();await p.locator('[data-archive-detail="110"]').waitFor();report.offline.push("39-element research archive and navigation");
 await open(p,"gallery/everyday/forms");await p.locator(".edm-form-choice").first().waitFor();report.offline.push("everyday forms");
 await open(p,"gallery/relations/26");await p.locator('[data-relation="group"]').waitFor();assert.equal(await p.locator('[data-relation="group"] a.element').count(),3);report.offline.push("element connections");
 await open(p,"gallery/evidence-index/small");await p.locator(".ec-grid").waitFor();assert.equal(await p.locator("[data-ec-z]").count(),10);report.offline.push("evidence catalog");
 await open(p,"course/e5");await p.locator(".course-extensions").waitFor();assert.equal(await p.locator(".course-extensions .course-task").count(),2);report.offline.push("grade museum extensions");
 await open(p,"projection");await p.locator('[data-class-action="projection"][data-class-value="specimens"]').tap();await p.locator(".co-projection").waitFor();await p.waitForFunction(()=>[...document.querySelectorAll('.co-photo img')].every(i=>i.naturalWidth>0));report.offline.push("specimen observation projection");
 await p.goto(base+"guide/");await p.locator(".feature-grid").waitFor();report.offline.push("public-guide");await context.close();
 // Simulated denied writes must be visible and must not be reported as successfully saved.
 const blocked=await browser.newContext(options(profiles[0]));await blocked.addInitScript(k=>{const orig=Storage.prototype.setItem;Storage.prototype.setItem=function(name,value){if(name===k)throw new DOMException("Quota","QuotaExceededError");return orig.call(this,name,value)}},key);
 const denied=await blocked.newPage();monitor(denied);await denied.goto(base+"#element/6");await denied.locator('[data-discover="6"]').tap();await denied.locator("#storage-warning").waitFor({state:"visible"});assert.match(await denied.locator("#storage-warning").innerText(),/保存できません/);assert.doesNotMatch(await denied.locator("#notice").innerText(),/登録しました/);await open(denied,"settings");assert.ok(await denied.locator("#storage-warning").isVisible());await denied.screenshot({path:out+"/storage-warning.png",fullPage:false});await blocked.close();
 report.interactions.push("quota failure warning survives success toast and navigation");
 assert.deepEqual(report.errors,[]);
 console.log(JSON.stringify({engine,layouts:report.layouts.length,interactions:report.interactions,offline:report.offline},null,2));
}finally{await writeFile(out+"/report.json",JSON.stringify(report,null,2));await browser?.close();server.kill();await rm(root,{recursive:true,force:true})}
