// The deployed application is tested in a fresh browser context. No personal learner
// data is read or modified. Local mode tests only the extracted distribution ZIP.
import {chromium} from "playwright";
import {spawn} from "node:child_process";
import {mkdir,writeFile} from "node:fs/promises";
import {resolve} from "node:path";
import assert from "node:assert/strict";

const mode=process.argv[2],target=process.argv[3];
if(!["package","production"].includes(mode))throw Error("Specify package <extracted server root> or production");
const production="https://kou-no1.github.io/genso-no-hoshi/";
const base=mode==="production"?production:"http://127.0.0.1:8767/genso-no-hoshi/";
const server=mode==="package"?spawn("python3",["-m","http.server","8767","--bind","127.0.0.1","--directory",resolve(target)],{stdio:"ignore"}):null;
const out=resolve("deployment-check",mode);
await mkdir(out,{recursive:true});
const report={mode,base,checks:[],errors:[],failures:[]};
let browser;
async function ready(){
 if(!server)return;
 for(let i=0;i<70;i++){try{if((await fetch(base)).ok)return}catch{}await new Promise(r=>setTimeout(r,100))}
 throw Error("Extracted package server failed to start");
}
try{
 await ready();browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const p=await ctx.newPage();p.on("pageerror",e=>report.errors.push(String(e)));
 await p.goto(base,{waitUntil:"domcontentloaded"});
 await p.locator(".home-hero").waitFor();
 await p.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href,null,{timeout:45000});
 const scope=await p.evaluate(async()=>(await navigator.serviceWorker.getRegistration())?.scope);
 assert.equal(scope,base);
 report.checks.push("application root and exact service worker scope");
 const go=async(route,selector)=>{
  await p.goto(base+"#"+route);
  await p.locator(selector).first().waitFor({state:"visible"});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2),route+" overflow");
 };
 await go("map","#results");
 await p.locator('[data-view="table"]').click();
 assert.equal(await p.locator(".period-grid .element").count(),118);
 report.checks.push("periodic table: 118 elements");
 await go("element/100",".element-intro");
 await p.locator(".research-panel > summary").click();
 assert.equal(await p.locator(".property-grid dd").filter({hasText:/^未確定・推定を含む$/}).count(),3);
 await p.locator(".science-terms summary").click();
 assert.equal(await p.locator(".science-terms dl").evaluate(e=>getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length),1);
 await p.screenshot({path:out+"/glossary.png",fullPage:true,animations:"disabled"});
 report.checks.push("uncertain values and readable single-column glossary");
 await go("element/26",".specimen-figure img");
 await p.waitForFunction(()=>document.querySelector(".specimen-figure img")?.naturalWidth>0);
 await p.locator('[data-discover="26"]').click();
 assert.match(await p.locator("#element-reward").innerText(),/新しい元素カード/);
 report.checks.push("local specimen photograph and card discovery");
 await go("field/life",".field-map img");await p.waitForFunction(()=>document.querySelector(".field-map img")?.naturalWidth>0);
 await go("lab/molecule","#lab-result");await p.locator('[data-lab-action="mol-example"][data-lab-value="water"]').click();
 assert.match(await p.locator("#lab-result").innerText(),/H₂O/);
 await go("tower",".tower-hero");await go("classroom",".class-controls");
 report.checks.push("field art, molecule model, tower and classroom");
 await p.goto(base+"guide/");await p.locator(".feature-grid").waitFor();assert.equal(await p.locator(".feature").count(),6);
 report.checks.push("independent introduction page");
 await ctx.setOffline(true);await p.reload();await p.locator(".feature-grid").waitFor();
 await go("element/26",'[data-discover="26"]');assert.ok(await p.locator('[data-discover="26"]').isDisabled());
 await p.waitForFunction(()=>document.querySelector(".specimen-figure img")?.naturalWidth>0);
 await go("home",".home-hero");await p.screenshot({path:out+"/offline-home.png",fullPage:true,animations:"disabled"});
 report.checks.push("offline guide, photo, card record and home");
 assert.deepEqual(report.errors,[]);
 console.log(JSON.stringify(report,null,2));
}catch(e){report.failures.push(String(e));throw e}
finally{await writeFile(out+"/report.json",JSON.stringify(report,null,2));await browser?.close();server?.kill()}
