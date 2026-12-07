import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdir,writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const port=8765,base='http://127.0.0.1:'+port+'/',server=spawn('python3',['-m','http.server',String(port),'--bind','127.0.0.1'],{stdio:'ignore'});
let browser;
const report={viewportChecks:[],overflows:[],interactions:[],pageErrors:[],print:[],offline:[]};
const out='qa-output';
await mkdir(out,{recursive:true});
async function ready(){for(let i=0;i<80;i++){try{if((await fetch(base)).ok)return}catch{}await new Promise(r=>setTimeout(r,100))}throw Error('Local server did not start')}
const routes=['home','more','map','atlas','element/6','element/26','element/29','element/118','compare','quest','field/space','field/volcano','field/mine','field/ocean','field/life','field/future','field/unknown','investigate/space-0','collection','research-log','review','lab','lab/atom','lab/molecule','lab/temperature','lab/density','lab/flame','lab/spectrum','lab/crystal','tower','tower-floor/1','tower-review','tower-log','classroom','projection','settings','sources'];
async function go(p,route){await p.evaluate(r=>{location.hash=r},route);await p.waitForFunction(r=>location.hash==='#'+r&&document.querySelector('main')?.innerHTML.length>0,route);await p.waitForTimeout(120);await p.locator('main').waitFor({state:'visible'})}
async function overflow(p,route,w){const dims=await p.evaluate(()=>{const width=document.documentElement.clientWidth,scroll=document.documentElement.scrollWidth;const bad=Array.from(document.querySelectorAll('body *')).filter(e=>{const r=e.getBoundingClientRect();if(r.width===0||r.right<=width+2)return false;let a=e.parentElement;while(a&&a!==document.body){const cs=getComputedStyle(a);if(['auto','scroll','hidden','clip'].includes(cs.overflowX))return false;a=a.parentElement}return true}).slice(0,8).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:e.getAttribute('class'),right:Math.round(e.getBoundingClientRect().right),width:Math.round(e.getBoundingClientRect().width)}));return {width,scroll,bad}});report.viewportChecks.push({width:w,route,...dims});if(dims.scroll>dims.width+2){const issue={width:w,route,...dims};report.overflows.push(issue);console.error('UI OVERFLOW '+JSON.stringify(issue));}}

try{
 await ready();browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 for(const width of [320,360,390,768,1024,1440]){
  const context=await browser.newContext({viewport:{width,height:width<768?844:960},deviceScaleFactor:1,acceptDownloads:true});
  const page=await context.newPage();page.on('pageerror',e=>report.pageErrors.push(String(e)));
  await page.route('**/*',r=>{const url=new URL(r.request().url());return url.origin===new URL(base).origin?r.continue():r.abort()});
  await page.goto(base);await page.locator('.home-hero').waitFor();
  for(const route of routes){
   await go(page,route);await overflow(page,route,width);if(route==='home'){assert.equal(await page.locator('main').evaluate(e=>getComputedStyle(e).outlineStyle),'none');}
   if([390,1440].includes(width)&&['home','more','map','atlas','element/6','element/26','element/29','quest','field/space','field/volcano','field/mine','field/ocean','field/life','field/future','field/unknown','lab','lab/atom','lab/molecule','tower','classroom','projection'].includes(route))await page.screenshot({path:out+'/'+width+'-'+route.replaceAll('/','-')+'.png',fullPage:true,animations:'disabled'});
  }
  await context.close();
 }
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
 const p=await context.newPage();p.on('pageerror',e=>report.pageErrors.push(String(e)));
 await p.goto(base);
 await p.waitForFunction(()=>document.querySelector('.home-hero-visual img')?.naturalWidth>0);
 assert.match(await p.locator('.home-hero-visual img').getAttribute('src'),/space\.webp$/);
 await go(p,'quest');assert.equal(await p.locator('.field-card').count(),7);assert.equal(await p.locator('.field-card img[data-art-kind="generated"]').count(),7);
 for(const id of ['space','volcano','mine','ocean','life','future','unknown']){await go(p,'field/'+id);await p.waitForFunction(()=>document.querySelector('.field-map .field-art')?.naturalWidth>0);assert.equal(await p.locator('.field-point').count(),5);const src=await p.locator('.field-map .field-art').getAttribute('src');assert.ok(src.endsWith('.webp'));await p.locator('.field-point').first().click();await p.locator('.investigation').waitFor();assert.equal(await p.locator('[data-field-scan]').count(),2)}
 report.interactions.push('seven generated backgrounds, seven field maps and all survey entry links');
 await p.locator('#mobile-nav a[href="#more"]').click();await p.locator('.more-head').waitFor();await p.locator('.more-grid a[href="#lab"]').click();await p.locator('.lab-landing').waitFor();await p.waitForFunction(()=>document.querySelector('.lab-scene-art')?.naturalWidth>0);assert.equal(await p.locator('#mobile-nav a[aria-current]').getAttribute('href'),'#more');report.interactions.push('mobile bottom navigation and secondary menu');
 await go(p,'map');await p.locator('[data-view="table"]').click();assert.equal(await p.locator('.period-grid .element').count(),118);await go(p,'element/6');await go(p,'map');assert.equal(await p.locator('.period-grid .element').count(),118);
 await p.locator('[data-filter-toggle]').click();await p.locator('button[data-family="noble"]').click();assert.match(await p.locator('#result-count').innerText(),/7 \/ 118/);
 await p.locator('[data-search-clear]').click();assert.match(await p.locator('#result-count').innerText(),/118 \/ 118/);
 report.interactions.push('periodic table, filter, clear and persistent view');
 await go(p,'element/6');assert.ok(await p.locator('.element-intro').count()===1);await p.locator('.specimen-figure img').waitFor({state:'visible'});await p.waitForFunction(()=>document.querySelector('.specimen-figure img')?.naturalWidth>0);assert.match(await p.locator('.specimen-figure img').getAttribute('src'),/006\.webp$/);await p.locator('[data-discover="6"]').click();assert.match(await p.locator('#element-reward').innerText(),/新しい元素カードを獲得/);await go(p,'collection');assert.ok(await p.locator('.collectible').count()>0);await p.locator('.album-panel summary').click();await p.locator('[data-album-family="nonmetal"]').click();assert.equal(await p.locator('[data-coll-view="all"]').getAttribute('aria-pressed'),'true');await p.locator('[data-coll-view="unfound"]').click();assert.ok(await p.locator('.collectible.unowned').count()>0);assert.equal(await p.locator('.collectible.owned').count(),0);await p.screenshot({path:out+'/390-album.png',fullPage:true,animations:'disabled'});await go(p,'study/6/2');await p.locator('.study-answer').filter({has:p.getByText('C',{exact:true})}).click();assert.match(await p.locator('.journey-reward').innerText(),/Lv.1 → Lv.2/);await go(p,'investigate/space-0');await p.locator('[data-field-scan="0"]').click();await p.locator('[data-field-scan="1"]').click();await p.locator('[data-field-answer="1"]').click();assert.match(await p.locator('.journey-reward').innerText(),/新しい元素カードを獲得/);assert.equal(await p.locator('.journey-reward a').getAttribute('href'),'#investigate/space-1');await go(p,'home');assert.ok(await p.locator('.journey-next-card').count()>0);await p.emulateMedia({reducedMotion:'reduce'});await go(p,'element/26');await p.locator('[data-discover="26"]').click();assert.equal(await p.locator('.journey-reward').evaluate(e=>getComputedStyle(e).animationName),'none');await p.screenshot({path:out+'/390-reward.png',fullPage:true,animations:'disabled'});report.interactions.push('family album, card levels, field rewards, next learning, reduced motion');
 await go(p,'lab/atom');await p.locator('[data-lab-action="atom"][data-lab-value="8"]').click();assert.match(await p.locator('#lab-live').innerText(),/酸素/);await p.locator('#lab-atom').fill('26');assert.match(await p.locator('#lab-live').innerText(),/鉄/);await p.locator('[data-lab-jump]').click();assert.equal(await p.locator('#lab-result').evaluate(el=>document.activeElement===el),true);
 await go(p,'lab/molecule');await p.locator('[data-lab-action="mol-example"][data-lab-value="water"]').click();assert.match(await p.locator('#lab-result').innerText(),/H₂O/);assert.match(await p.locator('#lab-live').innerText(),/H₂O/);
 await go(p,'tower');await p.waitForFunction(()=>document.querySelector('.tower-scene-art')?.naturalWidth>0);assert.equal(await p.locator('.tower-art svg').count(),1);await go(p,'tower-floor/1');const answer=p.locator('.tower-answer').filter({has:p.getByText('H',{exact:true})});await answer.click();assert.match(await p.locator('.tower-feedback').innerText(),/1階クリア/);
 report.interactions.push('collection, molecule and tower');
 await go(p,'settings');const dl=p.waitForEvent('download');await p.locator('[data-backup-action="export"]').click();const download=await dl;const file=await download.path();assert.ok(file);
 await p.locator('#backup-file').setInputFiles(file);await p.locator('[data-backup-action="restore"]').waitFor();await p.locator('[data-backup-action="restore"]').click();assert.match(await p.locator('#notice').innerText(),/復元しました/);
 await p.locator('#backup-file').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{bad')});await p.waitForFunction(()=>document.querySelector('#notice').textContent.includes('JSON'));assert.equal(await p.locator('[data-backup-action="restore"]').count(),0);
 report.interactions.push('backup download, confirm restore, invalid rejection');
 await go(p,'classroom');await p.locator('[data-class-action="kind"][data-class-value="periodic"]').click();assert.equal(await p.locator('.sheet-cell').count(),236);
 const landscape=await p.pdf({path:out+'/periodic-a4.pdf',preferCSSPageSize:true,printBackground:true});
 const pages=buf=>Array.from(buf.toString('latin1').matchAll(/\/Type\s*\/Page\b/g)).length;
 report.print.push({kind:'periodic',pages:pages(landscape)});assert.equal(pages(landscape),2,'periodic worksheet page count');
 await p.locator('[data-class-action="kind"][data-class-value="research"]').click();await p.locator('[data-class-action="research-count"][data-class-value="1"]').click();const portrait=await p.pdf({path:out+'/research-a4.pdf',preferCSSPageSize:true,printBackground:true});report.print.push({kind:'research',pages:pages(portrait)});assert.equal(pages(portrait),1,'research worksheet page count');
 await go(p,'projection');await p.locator('[data-class-action="projection"][data-class-value="flash"]').click();assert.match(await p.locator('.project-flash h2').innerText(),/？/);await p.locator('[data-class-action="project-reveal"]').click();assert.doesNotMatch(await p.locator('.project-flash h2').innerText(),/？/);await p.locator('[data-class-action="project-step"][data-class-value="1"]').click();assert.match(await p.locator('.project-flash h2').innerText(),/？/);
 report.interactions.push('projection answer reveal and reset');
 await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});await context.setOffline(true);await p.reload();await p.locator('.projection-shell').waitFor();
 for(const route of ['home','map','element/118','quest','field/space','lab/atom','tower','classroom']){await go(p,route);report.offline.push(route)}
 for(const id of ['space','volcano','mine','ocean','life','future','unknown']){await go(p,'field/'+id);await p.waitForFunction(()=>document.querySelector('.field-map .field-art')?.naturalWidth>0);report.offline.push('field/'+id+' generated artwork')}
 await go(p,'lab');await p.waitForFunction(()=>document.querySelector('.lab-scene-art')?.naturalWidth>0);report.offline.push('museum scene');await go(p,'tower');await p.waitForFunction(()=>document.querySelector('.tower-scene-art')?.naturalWidth>0);report.offline.push('tower scene');for(const z of [6,26,29]){await go(p,'element/'+z);await p.waitForFunction(()=>document.querySelector('.specimen-figure img')?.naturalWidth>0);report.offline.push('element/'+z+' photograph')}await context.close();assert.deepEqual(report.pageErrors,[]);assert.equal(report.overflows.length,0,JSON.stringify(report.overflows));
 console.log(JSON.stringify({viewportChecks:report.viewportChecks.length,interactions:report.interactions,print:report.print,offline:report.offline},null,2));
}finally{await writeFile(out+'/report.json',JSON.stringify(report,null,2));await browser?.close();server.kill()}
