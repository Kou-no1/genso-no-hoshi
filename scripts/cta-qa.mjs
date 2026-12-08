import {chromium,webkit} from "playwright";import {spawn} from "node:child_process";import {mkdir,writeFile} from "node:fs/promises";import assert from "node:assert/strict";
const engine=process.argv[2]||"chromium",browserType=engine==="webkit"?webkit:chromium,base="http://127.0.0.1:8769/",out="qa-output/cta-"+engine;
const server=spawn("python3",["-m","http.server","8769","--bind","127.0.0.1"],{stdio:"ignore"});
const report={engine,checks:[],errors:[],limitations:["Browser engine tests; not physical devices or child usability testing."]};let browser;
await mkdir(out,{recursive:true});
const profiles=[[320,740],[375,812],[390,844],[768,1024],[844,390],[1024,768],[1440,960]];
const selectors=[["quest",".field-card"],["atlas","#results"],["map","#results"],["lab",".lab-hero"]];
async function ready(){for(let i=0;i<60;i++){try{if((await fetch(base)).ok)return}catch{}await new Promise(r=>setTimeout(r,100))}throw Error("server unavailable")}
async function home(p){await p.goto(base+"#home");await p.locator(".master-primary .home-mode").first().waitFor();await p.waitForFunction(()=>document.documentElement.dataset.route==="home");await p.evaluate(async()=>{await document.fonts.ready});}
async function overflow(p){return p.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+2)}
try{await ready();browser=await browserType.launch({headless:true});
for(const [w,h] of profiles){
 const ctx=await browser.newContext({viewport:{width:w,height:h},isMobile:w<900,hasTouch:w<900,deviceScaleFactor:1});const p=await ctx.newPage();p.on("pageerror",e=>report.errors.push(String(e)));await home(p);
 const cards=p.locator(".master-primary .home-mode");assert.equal(await cards.count(),4);assert.equal(await p.locator(".home-mode").count(),8);
 const metrics=await cards.evaluateAll(es=>es.map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e),title=getComputedStyle(e.querySelector("h3")),desc=getComputedStyle(e.querySelector("p"));return {href:e.getAttribute("href"),width:r.width,height:r.height,top:r.top,bottom:r.bottom,bg:s.backgroundColor,border:s.borderTopColor,title:title.color,desc:desc.color}}));
 const gap=await p.locator(".master-primary .home-mode-grid").evaluate(e=>parseFloat(getComputedStyle(e).gap));
 const bottom=await p.evaluate(()=>{const nav=document.querySelector(".mobile-nav"),r=nav.getBoundingClientRect();return getComputedStyle(nav).display!=="none"&&r.height>0?Math.min(innerHeight,r.top):innerHeight});
 const lum=s=>{const a=s.match(/[\d.]+/g).slice(0,3).map(Number).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);return a[0]*.2126+a[1]*.7152+a[2]*.0722};const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
 assert.ok(metrics.every(r=>r.width>=48&&r.height>=48));assert.ok(gap>=8);assert.ok(metrics[0].bottom<=bottom,"first entrance must fit above nav");assert.ok(await overflow(p));for(const r of metrics){assert.ok(ratio(r.title,r.bg)>=4.5);assert.ok(ratio(r.desc,r.bg)>=4.5);assert.ok(ratio(r.border,r.bg)>=3)}
 if([390,1440].includes(w)){await p.waitForFunction(()=>Array.from(document.querySelectorAll(".master-primary img")).filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.height&&r.top<innerHeight}).every(i=>i.complete&&i.naturalWidth>0));await p.screenshot({path:out+"/"+w+"-home.png",fullPage:false,animations:"disabled"})}
 for(const [route,selector] of selectors){await p.locator('.master-primary a[href="#'+route+'"]').click();await p.waitForFunction(r=>document.documentElement.dataset.route===r,route);assert.ok((await p.locator("main").innerText()).trim());assert.ok(await overflow(p));await home(p)}
 await cards.first().focus();assert.ok(await cards.first().evaluate(e=>document.activeElement===e));await p.keyboard.press("Enter");await p.waitForFunction(()=>document.documentElement.dataset.route==="quest");await home(p);
 if(w===390){await p.locator(".master-primary .mode-quest img").evaluate(e=>e.src="data:image/png;base64,bad");await p.locator(".master-primary .mode-quest").click();await p.waitForFunction(()=>document.documentElement.dataset.route==="quest");await home(p);await p.goto(base+"#element/6");await p.locator('[data-discover="6"]').click();assert.deepEqual(JSON.parse(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1"))).found,[6]);await home(p);assert.match(await p.locator(".home-stat").first().innerText(),/1\s*\/\s*118/);await p.reload();await p.locator(".master-primary").waitFor();assert.deepEqual(JSON.parse(await p.evaluate(()=>localStorage.getItem("manabitane.genso.v1"))).found,[6]);}
 await p.emulateMedia({reducedMotion:"reduce"});assert.ok(await cards.first().evaluate(e=>getComputedStyle(e).transitionDuration.split(",").every(x=>parseFloat(x)===0)));
 // Explicit text-size stress test (not an OS-level magnification/assistive technology claim).
 await p.addStyleTag({content:".master-primary .mode-content h3{font-size:32px!important}.master-primary .mode-content p{font-size:26px!important}"});assert.ok(await overflow(p));assert.equal(await cards.count(),4);
 report.checks.push({viewport:[w,h],cards:4,routeClicks:4,visibleCards:metrics.filter(r=>r.bottom<=bottom).length,touchTargets:true,gap,contrast:true,keyboard:true,textEnlargement:true,motion:true,imageFallbackAndSave:w===390});await ctx.close();
}assert.deepEqual(report.errors,[]);console.log(JSON.stringify(report,null,2))}
finally{await writeFile(out+"/report.json",JSON.stringify(report,null,2));await browser?.close();server.kill()}
