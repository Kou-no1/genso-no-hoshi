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
const routes=['home','guide','more','map','atlas','gallery','gallery/glow','gallery/conditions','gallery/materials','gallery/crystals','gallery/diversity','gallery/compare','gallery/compare/none','gallery/everyday','gallery/everyday/phone','gallery/everyday/battery','gallery/everyday/body','gallery/everyday/car','gallery/everyday/building','gallery/history','gallery/history/modern','gallery/spectra','gallery/spectra/light-04','gallery/prediction','gallery/prediction/eka-boron','gallery/trends','gallery/ion-config','gallery/bond-lab','gallery/crystal-3d','gallery/crystal-density','gallery/crystal-packing','element/6','element/26','element/29','element/100','element/118','compare','quest','field/space','field/volcano','field/mine','field/ocean','field/life','field/future','field/unknown','investigate/space-0','collection','research-log','review','lab','lab/atom','lab/molecule','lab/temperature','lab/density','lab/flame','lab/spectrum','lab/crystal','tower','tower-floor/1','tower-review','tower-log','classroom','projection','settings','sources'];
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
   if([390,1440].includes(width)&&['home','guide','more','map','atlas','gallery','gallery/glow','gallery/compare','gallery/everyday','gallery/everyday/phone','gallery/history','gallery/spectra','gallery/prediction','gallery/trends','gallery/ion-config','gallery/bond-lab','gallery/crystal-3d','gallery/crystal-density','gallery/crystal-packing','element/6','element/26','element/29','quest','field/space','field/volcano','field/mine','field/ocean','field/life','field/future','field/unknown','lab','lab/atom','lab/molecule','tower','classroom','projection'].includes(route))await page.screenshot({path:out+'/'+width+'-'+route.replaceAll('/','-')+'.png',fullPage:true,animations:'disabled'});
  }
  await page.goto(base+'guide/');await page.locator('.feature-grid').waitFor();await overflow(page,'public-guide',width);assert.ok(await page.locator('.hero h1').evaluate(e=>e.getBoundingClientRect().height<=parseFloat(getComputedStyle(e).lineHeight)*2+2),'public guide headline wraps beyond two lines at '+width);if([390,1440].includes(width))await page.screenshot({path:out+'/'+width+'-public-guide.png',fullPage:true,animations:'disabled'});await context.close();
 }
 const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});
 const p=await context.newPage();p.on('pageerror',e=>report.pageErrors.push(String(e)));
 await p.goto(base);
 await p.locator('.beginner-strip a[href="#guide"]').click();await p.locator('.guide-hero').waitFor();assert.equal(await p.locator('.guide-step').count(),3);await p.locator('.guide-hero a[href="#element/6"]').click();await p.locator('[data-discover="6"]').waitFor();assert.match(await p.locator('[data-discover="6"]').innerText(),/カードを集める/);await go(p,'home');await p.locator('.skip').evaluate(e=>e.focus());await p.keyboard.press('Enter');assert.equal(await p.locator('main').evaluate(e=>document.activeElement===e),true);assert.equal(await p.evaluate(()=>location.hash),'#home');await p.goto(base+'guide/');await p.locator('.feature-grid').waitFor();await overflow(p,'public-guide',390);assert.equal(await p.locator('.feature').count(),6);await p.locator('.hero .button.gold').click();await p.locator('.home-hero').waitFor();report.interactions.push('beginner guide, public guide navigation, keyboard skip');
 await p.waitForFunction(()=>document.querySelector('.home-hero-visual img')?.naturalWidth>0);
 assert.match(await p.locator('.home-hero-visual img').getAttribute('src'),/space\.webp$/);
 await go(p,'gallery');await p.locator('.gallery-exhibit').first().waitFor();assert.equal(await p.locator('.gallery-exhibit').count(),30);assert.equal(await p.locator('.gallery-room-link').count(),5);
 const galleryBefore=await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1'));
 for(const [id,count] of [['glow',5],['conditions',4],['materials',9],['crystals',7],['diversity',5]]){
  await p.locator('.gallery-room-link[href="#gallery/'+id+'"]').click();
  await p.waitForFunction(id=>document.querySelector('.gallery-room-link[aria-current="page"]')?.getAttribute('href')==='#gallery/'+id,id);
  assert.equal(await p.locator('.gallery-exhibit').count(),count);
  assert.equal(await p.locator('.gallery-observe').count(),1);
 }
 await p.locator('.gallery-room-link[href="#gallery/glow"]').click();await p.locator('.gallery-exhibit[data-exhibit="10"]').click();await p.locator('.specimen-figure').waitFor();assert.match(await p.locator('.photo-credit').innerText(),/ネオンの放電管/);
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('five photo rooms, 30 exhibits, observation prompts, source detail, unchanged save');
 await go(p,'gallery');await p.locator('.gallery-compare-entry a').click();await p.locator('.sc-observation').waitFor();
 assert.equal(await p.locator('.sc-plate').count(),3);
 assert.equal(await p.locator('[data-specimen-pick="6"]').isDisabled(),true);
 await p.locator('[data-specimen-pick="29"]').click();
 assert.equal(await p.locator('.sc-plate').count(),2);
 assert.equal(await p.locator('[data-specimen-pick="6"]').isDisabled(),false);
 await p.locator('[data-specimen-pick="6"]').click();
 assert.deepEqual(await p.locator('.sc-plate').evaluateAll(es=>es.map(e=>Number(e.dataset.specimenPlate))),[26,79,6]);
 assert.equal(await p.locator('[data-specimen-pick="6"]').evaluate(e=>document.activeElement===e),true);
 await p.locator('[data-specimen-clear]').click();assert.equal(await p.locator('.sc-plate').count(),0);
 await p.locator('.sc-preset[href="#gallery/compare/2-10-18"]').click();await p.locator('[data-specimen-plate="10"]').waitFor();
 await p.waitForFunction(()=>document.querySelector('[data-specimen-plate="10"] img')?.naturalWidth>0);
 await p.screenshot({path:out+'/390-specimen-compare.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('specimen comparison selection, limit, clear, presets, focus, unchanged save');
 await go(p,'gallery');await p.locator('.em-entry').click();await p.locator('.em-nav').waitFor();
 await p.waitForFunction(()=>document.querySelector('.em-museum-scene img')?.naturalWidth>0);
 assert.equal(await p.locator('.em-room').count(),5);
 for(const id of ['phone','battery','body','car','building']){
  await p.locator('.em-room[href="#gallery/everyday/'+id+'"]').click();
  await p.waitForFunction(id=>document.querySelector('.em-room[aria-current="page"]')?.getAttribute('href')==='#gallery/everyday/'+id,id);
  assert.equal(await p.locator('.em-part').count(),3);
  assert.equal(await p.locator('.em-part[open]').count(),0);
  assert.equal(await p.locator('.em-hotspot').count(),3);
  for(const marker of await p.locator('.em-hotspot').all()){
   const part=await marker.getAttribute('data-everyday-hotspot');
   const panel=p.locator('[data-everyday-part="'+part+'"]');
   assert.equal(await marker.getAttribute('aria-expanded'),'false');
   await marker.click();assert.equal(await panel.evaluate(e=>e.open),true);
   assert.equal(await marker.getAttribute('aria-expanded'),'true');
   assert.equal(await panel.locator('summary').evaluate(e=>document.activeElement===e),true);
   await panel.locator('[data-everyday-return]').click();assert.equal(await marker.evaluate(e=>document.activeElement===e),true);
   await panel.locator('summary').click();assert.equal(await panel.evaluate(e=>e.open),false);
   await p.waitForFunction(id=>[...document.querySelectorAll('[data-everyday-hotspot]')].find(e=>e.dataset.everydayHotspot===id)?.getAttribute('aria-expanded')==='false',part);
  }
  await p.locator('.em-hotspot').first().focus();await p.keyboard.press('Enter');assert.equal(await p.locator('.em-part[open]').count(),1);
  assert.ok(await p.locator('.em-part[open] .em-element').count()>0);
  await p.locator('.em-reflect summary').click();assert.equal(await p.locator('.em-reflect[open]').count(),1);
  await overflow(p,'everyday/'+id,390);
  await p.setViewportSize({width:320,height:844});
  const markerFit=await p.locator('.em-blueprint').evaluate(e=>{const box=e.getBoundingClientRect(),rs=[...e.querySelectorAll('.em-hotspot')].map(x=>x.getBoundingClientRect());return rs.every((r,i)=>r.width>=44&&r.height>=44&&r.left>=box.left&&r.right<=box.right&&r.top>=box.top&&r.bottom<=box.bottom&&rs.every((s,j)=>i===j||r.right<=s.left||s.right<=r.left||r.bottom<=s.top||s.bottom<=r.top))});
  assert.ok(markerFit,id+' marker fit at 320px');
  await overflow(p,'everyday/hotspots/'+id,320);await p.setViewportSize({width:390,height:844});
 }
 await p.screenshot({path:out+'/390-everyday-building.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('everyday exhibits, all 15 hotspot jumps, keyboard, 320px marker fit, reflection, unchanged save');
 await go(p,'gallery');await p.locator('.dh-entry').click();await p.locator('.dh-event').first().waitFor();
 assert.equal(await p.locator('.dh-event').count(),8);
 const gold=p.locator('[data-discovery-event="gold"]');
 await gold.locator('[data-discovery-choice="1"]').click();assert.match(await gold.locator('.dh-feedback').innerText(),/もう一度/);
 await gold.locator('[data-discovery-choice="0"]').focus();await p.keyboard.press('Enter');assert.match(await gold.locator('.dh-feedback').innerText(),/正解/);
 await p.locator('.dh-filters a[href="#gallery/history/modern"]').click();await p.waitForFunction(()=>document.querySelector('.dh-filters [aria-current="page"]')?.getAttribute('href')==='#gallery/history/modern'&&document.querySelectorAll('.dh-event').length===2);
 assert.equal(await p.locator('.dh-event').count(),2);assert.equal(await p.locator('.dh-milestones li').count(),4);
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('discovery timeline filters, evidence quiz, keyboard, naming milestones, unchanged save');
 await p.locator('.sd-entry').click();await p.locator('.sd-work').waitFor();
 assert.equal(await p.locator('.sd-case').count(),5);
 assert.equal(await p.locator('[data-spectrum-check]').isDisabled(),true);
 await p.locator('[data-spectrum-reference="1"]').click();
 assert.equal(await p.locator('.sd-plot').count(),2);
 await p.locator('[data-spectrum-check]').click();assert.match(await p.locator('.sd-feedback').innerText(),/まだ一致していません/);
 await p.locator('[data-spectrum-reference="2"]').focus();await p.keyboard.press('Enter');
 assert.equal(await p.locator('[data-spectrum-reference="2"]').getAttribute('aria-pressed'),'true');
 await p.locator('[data-spectrum-check]').click();assert.match(await p.locator('.sd-feedback').innerText(),/照合成功/);
 await p.locator('.sd-values summary').first().click();assert.equal(await p.locator('.sd-values[open]').count(),1);
 await p.screenshot({path:out+'/390-spectrum-detective.png',fullPage:true,animations:'disabled'});
 await p.locator('.sd-feedback a[href="#gallery/spectra/light-02"]').click();
 await p.waitForFunction(()=>document.querySelector('.sd-case[aria-current="page"]')?.getAttribute('href')==='#gallery/spectra/light-02');
 assert.equal(await p.locator('[data-spectrum-check]').isDisabled(),true);
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('spectrum matching, reference selection, keyboard, numeric wavelengths, next case, unchanged save');
 await go(p,'gallery/history/chemistry');await p.locator('[data-discovery-event="gallium"] a[href="#gallery/prediction/eka-aluminium"]').click();await p.locator('.pl-work').waitFor();
 assert.equal(await p.locator('.pl-case').count(),3);assert.equal(await p.locator('[data-prediction-check]').isDisabled(),true);
 await p.locator('[data-prediction-choice="0"]').click();await p.locator('[data-prediction-check]').click();assert.match(await p.locator('.pl-feedback').innerText(),/範囲を見直そう/);
 assert.equal(await p.locator('.pl-unknown').count(),1);
 await p.locator('[data-prediction-choice="1"]').focus();await p.keyboard.press('Enter');await p.locator('[data-prediction-check]').click();
 assert.match(await p.locator('.pl-feedback').innerText(),/予測成功/);assert.equal(await p.locator('.pl-unknown').count(),0);
 await p.screenshot({path:out+'/390-prediction-lab.png',fullPage:true,animations:'disabled'});
 await p.locator('.pl-feedback a[href="#gallery/prediction/eka-boron"]').click();await p.waitForFunction(()=>document.querySelector('.pl-case[aria-current="page"]')?.getAttribute('href')==='#gallery/prediction/eka-boron');
 assert.equal(await p.locator('[data-prediction-check]').isDisabled(),true);
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('periodic prediction, hidden identity, keyboard, next case, unchanged save');
 await go(p,'map');await p.locator('a[href="#gallery/trends"]').click();await p.locator('.tr-work').waitFor();
 assert.equal(await p.locator('.tr-cell').count(),118);
 await p.locator('[data-tr-mission="pull"]').click();assert.match(await p.locator('.tr-selected').innerText(),/3.98/);
 await p.locator('.tr-cell[data-tr-element="10"]').click();assert.match(await p.locator('.tr-selected').innerText(),/資料値なし/);
 assert.equal(await p.locator('.tr-graph [data-tr-plot-z="10"]').count(),0);
 await p.locator('[data-tr-mission="reversal"]').click();assert.equal(await p.locator('[data-tr-scope="first36"]').getAttribute('aria-pressed'),'true');
 await p.locator('.tr-values summary').click();assert.equal(await p.locator('.tr-values tbody tr').count(),36);
 await p.locator('.tr-data-button[data-tr-element="18"]').focus();await p.keyboard.press('Enter');assert.match(await p.locator('.tr-selected h3').innerText(),/Ar/);
 assert.equal(await p.locator('.tr-values').evaluate(e=>e.open),true);
 await p.locator('[data-tr-mission="ion-exception"]').click();assert.match(await p.locator('.tr-selected').innerText(),/13.618 eV/);
 assert.equal(await p.locator('[data-tr-metric="ion"]').getAttribute('aria-pressed'),'true');
 assert.match(await p.locator('[data-tr-atom="7"]').innerText(),/14.534 eV/);
 await p.locator('[data-tr-mission="shell-down"]').click();
 assert.equal(await p.locator('[data-tr-atom="19"] .tr-shell-row').count(),4);assert.equal(await p.locator('[data-tr-atom="11"] .tr-shell-row').count(),3);
 await p.locator('[data-tr-pin]').click();await p.locator('.tr-cell[data-tr-element="11"]').click();
 assert.equal(await p.locator('[data-tr-atom="19"]').count(),1);
 assert.equal(await p.locator('[data-tr-atom="11"]').count(),1);
 await p.locator('[data-tr-clear]').click();assert.equal(await p.locator('.tr-atom-card.tr-empty').count(),1);
 assert.equal(await p.locator('.tr-values').evaluate(e=>e.open),true);
 await p.screenshot({path:out+'/390-periodic-trends.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('periodic trends, 118 table cells, missing values, ionization, shell comparison, pin/clear, keyboard, unchanged save');
 await p.locator('.ic-entry').click();await p.locator('.ic-work').waitFor();
 assert.equal(await p.locator('.ic-case').count(),10);assert.equal(await p.locator('.ic-reference').count(),0);
 await p.locator('[data-ic-case="na"]').click();await p.locator('[data-ic-electron="1"]').click();await p.locator('[data-ic-check]').click();
 assert.match(await p.locator('.ic-feedback').innerText(),/電荷をもう一度/);assert.equal(await p.locator('.ic-reference').count(),0);
 await p.locator('[data-ic-reset]').click();await p.locator('[data-ic-electron="-1"]').focus();await p.keyboard.press('Enter');await p.locator('[data-ic-check]').click();
 assert.match(await p.locator('.ic-feedback').innerText(),/目標イオンと一致/);assert.equal(await p.locator('.ic-reference .ic-species').count(),2);
 await p.locator('[data-ic-reason="1"]').click();assert.match(await p.locator('.ic-reason-feedback').innerText(),/陽子数/);
 await p.locator('[data-ic-reason="0"]').click();assert.match(await p.locator('.ic-reason-feedback').innerText(),/正解/);
 await p.screenshot({path:out+'/390-ion-configuration.png',fullPage:true,animations:'disabled'});
 await p.locator('[data-ic-filter="negative"]').click();assert.equal(await p.locator('.ic-case').count(),4);
 await p.locator('[data-ic-case="o"]').click();await p.locator('[data-ic-electron="1"]').click();await p.locator('[data-ic-electron="1"]').click();await p.locator('[data-ic-check]').click();
 assert.match(await p.locator('.ic-feedback').innerText(),/目標イオンと一致/);
 await p.setViewportSize({width:320,height:844});await overflow(p,'ion-configuration/answer',320);await p.setViewportSize({width:390,height:844});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('ion configuration, positive and negative cases, hidden configuration, reason, keyboard, unchanged save');
 await p.locator('.bl-entry').click();await p.locator('.bl-work').waitFor();
 await p.locator('[data-bl-action="ionic"][data-bl-value="magnesium"]').click();await p.locator('[data-bl-action="check"]').click();assert.match(await p.locator('.bl-feedback').innerText(),/調整しよう/);
 await p.locator('[data-bl-action="b"][data-bl-value="2"]').focus();await p.keyboard.press('Enter');await p.locator('[data-bl-action="check"]').click();assert.match(await p.locator('.bl-result').innerText(),/1 : 2/);
 await p.locator('[data-bl-action="mode"][data-bl-value="covalent"]').click();await p.locator('[data-bl-action="covalent"][data-bl-value="oxygen"]').click();await p.locator('[data-bl-action="check"]').click();assert.equal(await p.locator('.bl-lewis').count(),0);
 await p.locator('[data-bl-action="pairs"][data-bl-value="2"]').click();await p.locator('[data-bl-action="check"]').click();assert.equal(await p.locator('.bl-shared>span').count(),2);
 await p.locator('[data-bl-action="mode"][data-bl-value="metallic"]').click();await p.locator('[data-bl-action="field"][data-bl-value="1"]').click();assert.match(await p.locator('.bl-directions').innerText(),/電子の平均的な移動.*←/s);
 await p.setViewportSize({width:320,height:844});await overflow(p,'bond-lab/metallic',320);await p.setViewportSize({width:390,height:844});
 await p.locator('[data-bl-action="mode"][data-bl-value="properties"]').click();await p.locator('[data-bl-action="property"][data-bl-value="graphite"]').click();await p.locator('[data-bl-action="guess"][data-bl-value="1"]').click();await p.locator('[data-bl-action="check"]').click();assert.match(await p.locator('.bl-feedback').innerText(),/正解/);
 await p.screenshot({path:out+'/390-bond-lab.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('bond lab, ionic ratio, Lewis reveal, electron drift, conductivity, keyboard, unchanged save');
 await p.locator('.cm-entry').click();await p.locator('.cm-work').waitFor();
 assert.equal(await p.locator('.cm-site').count(),9);assert.match(await p.locator('.cm-counts').innerText(),/Fe.*2個分/s);
 const oldX=await p.locator('[data-cm-site="0"]').getAttribute('cx');
 await p.locator('[data-cm-action="yaw"][data-cm-value="30"]').focus();await p.keyboard.press('Enter');
 assert.notEqual(await p.locator('[data-cm-site="0"]').getAttribute('cx'),oldX);
 await p.locator('[data-cm-action="extent"][data-cm-value="2"]').click();assert.equal(await p.locator('.cm-site').count(),35);assert.match(await p.locator('.cm-counts').innerText(),/16個分/);
 await p.locator('.cm-facts summary').click();assert.equal(await p.locator('.cm-facts details').evaluate(e=>e.open),true);
 await p.locator('[data-cm-action="wire"]').click();assert.equal(await p.locator('.cm-wire').count(),0);assert.equal(await p.locator('.cm-facts details').evaluate(e=>e.open),true);
 for(const [id,count] of [['copper',14],['salt',27],['diamond',5],['graphite',16]]){
  await p.locator('[data-cm-action="choose"][data-cm-value="'+id+'"]').click();assert.equal(await p.locator('.cm-site').count(),count);
  await p.locator('[data-cm-action="zoom"][data-cm-value="1.15"]').click();
  await p.setViewportSize({width:320,height:844});await overflow(p,'crystal-3d/'+id,320);await p.setViewportSize({width:390,height:844});
 }
 await p.locator('[data-cm-action="quiz"][data-cm-value="2"]').click();assert.match(await p.locator('.cm-feedback').innerText(),/正解/);
 await p.screenshot({path:out+'/390-crystal-museum.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('3D crystals, boundary counts, rotation, expansion, wire toggle, all five models, keyboard, unchanged save');
 await p.locator('.cd-entry').click();await p.locator('.cd-work').waitFor();
 assert.equal(await p.locator('[data-cd-site]').count(),9);
 assert.equal(await p.locator('[data-cd-action="check"]').isDisabled(),true);
 await p.locator('.cd-choices [data-cd-value="1"]').click();await p.locator('[data-cd-action="check"]').click();assert.match(await p.locator('.cd-feedback').innerText(),/もう一度/);
 await p.locator('.cd-choices [data-cd-value="0"]').focus();await p.keyboard.press('Enter');await p.locator('[data-cd-action="check"]').click();assert.match(await p.locator('.cd-feedback').innerText(),/正解/);
 await p.locator('.cd-stages [data-cd-value="units"]').click();await p.locator('.cd-question summary').click();
 await p.locator('.cd-choices [data-cd-value="1"]').click();assert.equal(await p.locator('.cd-question details').evaluate(e=>e.open),true);
 await p.locator('[data-cd-action="check"]').click();assert.match(await p.locator('.cd-feedback').innerText(),/正解/);
 await p.locator('[data-cd-action="case"][data-cd-value="salt"]').click();assert.equal(await p.locator('[data-cd-site]').count(),27);
 await p.locator('[data-cd-action="scale"][data-cd-value="110"]').click();assert.match(await p.locator('.cd-note').innerText(),/1.33 倍/);
 assert.match(await p.locator('.cd-progress').innerText(),/2 \/ 12/);
 await p.setViewportSize({width:320,height:844});await overflow(p,'crystal-density/salt',320);await p.setViewportSize({width:390,height:844});
 await p.screenshot({path:out+'/390-crystal-density.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('crystal density, four stages, choices, hint, scaling, keyboard, unchanged save');
 await p.locator('.pk-entry').click();await p.locator('.pk-work').waitFor();
 assert.equal(await p.locator('.pk-site').count(),8);assert.match(await p.locator('.pk-metrics').innerText(),/52.4%/);
 await p.locator('[data-pk-action="case"][data-pk-value="bcc"]').click();assert.equal(await p.locator('.pk-site').count(),9);assert.match(await p.locator('.pk-metrics').innerText(),/68%/);
 const pkX=await p.locator('[data-pk-site="0"]').getAttribute('cx');await p.locator('[data-pk-action="yaw"][data-pk-value="30"]').focus();await p.keyboard.press('Enter');assert.notEqual(await p.locator('[data-pk-site="0"]').getAttribute('cx'),pkX);
 await p.locator('[data-pk-action="contact"]').click();assert.equal(await p.locator('.pk-contact-line').count(),0);
 await p.locator('[data-pk-action="case"][data-pk-value="fcc"]').click();assert.equal(await p.locator('.pk-site').count(),14);assert.match(await p.locator('.pk-metrics').innerText(),/74%/);
 await p.locator('[data-pk-action="edge"][data-pk-value="420"]').click();assert.match(await p.locator('.pk-metrics').innerText(),/148.5 pm/);assert.match(await p.locator('.pk-metrics').innerText(),/74%/);
 await p.locator('[data-pk-action="choice"][data-pk-value="2"]').click();await p.locator('[data-pk-action="check"]').click();assert.match(await p.locator('.pk-feedback').innerText(),/正解/);
 await p.setViewportSize({width:320,height:844});await overflow(p,'crystal-packing/fcc',320);await p.setViewportSize({width:390,height:844});
 await p.screenshot({path:out+'/390-crystal-packing.png',fullPage:true,animations:'disabled'});
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),galleryBefore);
 report.interactions.push('crystal packing, three lattices, contact paths, radius and fill, keyboard, unchanged save');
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
 await go(p,'element/100');await p.locator('.research-panel > summary').click();assert.match(await p.locator('.property-context').innerText(),/確認済みの値として扱いません/);assert.equal(await p.locator('.property-grid dd').filter({hasText:/^未確定・推定を含む$/}).count(),3);await p.locator('.science-terms summary').click();assert.match(await p.locator('.science-terms').innerText(),/質量数/);assert.equal(await p.locator('.science-terms dl').evaluate(e=>getComputedStyle(e).gridTemplateColumns.trim().split(/\s+/).length),1);await go(p,'element/33');await p.locator('.research-panel > summary').click();assert.equal(await p.locator('.property-grid dd').filter({hasText:/^常圧では昇華$/}).count(),2);await p.screenshot({path:out+'/390-phase-context.png',fullPage:true,animations:'disabled'});await go(p,'element/100');await p.locator('.research-panel > summary').click();await p.locator('.science-terms summary').click();await p.screenshot({path:out+'/390-property-glossary.png',fullPage:true,animations:'disabled'});report.interactions.push('uncertain bulk properties, phase exceptions and glossary');
 await go(p,'settings');const dl=p.waitForEvent('download');await p.locator('[data-backup-action="export"]').click();const download=await dl;const file=await download.path();assert.ok(file);
 await p.locator('#backup-file').setInputFiles(file);await p.locator('[data-backup-action="restore"]').waitFor();await p.locator('[data-backup-action="restore"]').click();assert.match(await p.locator('#notice').innerText(),/復元しました/);
 await p.locator('#backup-file').setInputFiles({name:'invalid.json',mimeType:'application/json',buffer:Buffer.from('{bad')});await p.waitForFunction(()=>document.querySelector('#notice').textContent.includes('JSON'));assert.equal(await p.locator('[data-backup-action="restore"]').count(),0);
 report.interactions.push('backup download, confirm restore, invalid rejection');
 await go(p,'classroom');await p.locator('[data-class-action="kind"][data-class-value="periodic"]').click();assert.equal(await p.locator('.sheet-cell').count(),236);
 const landscape=await p.pdf({path:out+'/periodic-a4.pdf',preferCSSPageSize:true,printBackground:true});
 const pages=buf=>Array.from(buf.toString('latin1').matchAll(/\/Type\s*\/Page\b/g)).length;
 report.print.push({kind:'periodic',pages:pages(landscape)});assert.equal(pages(landscape),2,'periodic worksheet page count');
 await p.locator('[data-class-action="kind"][data-class-value="research"]').click();await p.locator('[data-class-action="research-count"][data-class-value="1"]').click();await p.locator('.cr-visual').first().waitFor();assert.equal(await p.locator('.cr-field').count(),6);assert.equal(await p.locator('[data-locator-selected="true"]').count(),1);const storageBeforeResearch=await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1'));await p.emulateMedia({media:'print'});await p.evaluate(()=>document.fonts.ready);const portrait=await p.pdf({path:out+'/research-a4.pdf',preferCSSPageSize:true,printBackground:true});report.print.push({kind:'research',pages:pages(portrait)});assert.equal(pages(portrait),1,'research worksheet page count');await p.emulateMedia({media:'screen'});await p.locator('[data-class-action="research-count"][data-class-value="6"]').click();await p.locator('[data-class-action="ink"][data-class-value="color"]').click();assert.equal(await p.locator('.cr-visual').count(),6);assert.equal(await p.locator('.cr-field').count(),36);await p.emulateMedia({media:'print'});await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll('.cr-photo img')].map(i=>i.decode()))});assert.ok(await p.locator('.cr-sketch').evaluateAll(es=>es.every(e=>e.getBoundingClientRect().height>=104)));assert.ok(await p.locator('.class-sheet').evaluateAll(es=>es.every(e=>{const f=e.querySelector('.sheet-footer');const content=e.querySelector('.cr-visual');return f&&content&&content.getBoundingClientRect().bottom<=f.getBoundingClientRect().top+1&&f.getBoundingClientRect().bottom<=e.getBoundingClientRect().bottom+1})));const researchSix=await p.pdf({path:out+'/research-6-color-a4.pdf',preferCSSPageSize:true,printBackground:true});assert.equal(pages(researchSix),6,'six research sheets');await p.emulateMedia({media:'screen'});assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),storageBeforeResearch);
 await go(p,'classroom');await p.locator('[data-class-action="kind"][data-class-value="test"]').click();await p.locator('[data-class-action="count"][data-class-value="30"]').click();await p.locator('[data-class-action="part"][data-class-value="both"]').click();const beforeVisualTest=await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1'));for(const difficulty of ['easy','standard','advanced']){await p.locator('[data-class-action="difficulty"][data-class-value="'+difficulty+'"]').click();await p.locator('.ct-list').first().waitFor();assert.equal(await p.locator('.ct-question-list .ct-question').count(),30);assert.equal(await p.locator('.ct-answer-list .ct-question').count(),30);assert.equal(await p.locator('.ct-question-list [data-test-visual]:not([data-test-visual="given"])').count(),0);assert.ok(await p.locator('.ct-answer-list .ct-visual').count()>0);await p.emulateMedia({media:'print'});await p.evaluate(()=>document.fonts.ready);assert.ok(await p.locator('.class-sheet').evaluateAll(es=>es.every(e=>{const content=e.querySelector('.ct-list'),f=e.querySelector('.sheet-footer');return content&&f&&content.getBoundingClientRect().bottom<=f.getBoundingClientRect().top+1&&f.getBoundingClientRect().bottom<=e.getBoundingClientRect().bottom+1})),difficulty+' test footer fit');const pdf=await p.pdf({path:out+'/test-'+difficulty+'-visual-a4.pdf',preferCSSPageSize:true,printBackground:false});assert.equal(pages(pdf),12,difficulty+' test pages');report.print.push({kind:'test-'+difficulty,pages:pages(pdf)});await p.emulateMedia({media:'screen'});}assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),beforeVisualTest);
 await go(p,'projection');await p.locator('[data-class-action="projection"][data-class-value="flash"]').click();assert.match(await p.locator('.project-flash h2').innerText(),/？/);await p.locator('[data-class-action="project-reveal"]').click();assert.doesNotMatch(await p.locator('.project-flash h2').innerText(),/？/);await p.locator('[data-class-action="project-step"][data-class-value="1"]').click();assert.match(await p.locator('.project-flash h2').innerText(),/？/);
 const beforeProjectionVisual=await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1'));
 await p.locator('[data-class-action="projection"][data-class-value="question"]').click();
 await p.locator('[data-class-action="difficulty"][data-class-value="advanced"]').click();
 let projectedVisual=false;
 for(let i=0;i<30;i++){
   assert.equal(await p.locator('.project-explanation').count(),0);
   assert.equal(await p.locator('.project-visual-stage [data-test-visual]:not([data-test-visual="given"])').count(),0);
   await p.locator('[data-class-action="project-reveal"]').click();
   if(await p.locator('.project-visual-stage .ct-visual').count()){
     projectedVisual=true;
     assert.ok(await p.locator('.project-visual-stage').evaluate(e=>e.scrollWidth<=e.clientWidth+2));
     await p.screenshot({path:out+'/projection-visual-answer.png',fullPage:true,animations:'disabled'});
     await p.locator('[data-class-action="project-reveal"]').click();
     assert.equal(await p.locator('.project-explanation').count(),0);
     assert.equal(await p.locator('.project-visual-stage [data-test-visual]:not([data-test-visual="given"])').count(),0);
     break;
   }
   const next=p.locator('[data-class-action="project-step"][data-class-value="1"]');
   if(await next.isDisabled())break;
   await next.click();
 }
 assert.ok(projectedVisual,'at least one advanced question has an answer model');
 assert.equal(await p.evaluate(()=>localStorage.getItem('manabitane.genso.v1')),beforeProjectionVisual);
 report.interactions.push('projection answer reveal and reset; audited visual model; hidden answers; unchanged save');
 await p.evaluate(()=>navigator.serviceWorker.ready);await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:20000});await context.setOffline(true);await p.reload();await p.locator('.projection-shell').waitFor();
 for(const route of ['home','map','element/118','quest','field/space','lab/atom','tower','classroom']){await go(p,route);report.offline.push(route)}
 for(const id of ['space','volcano','mine','ocean','life','future','unknown']){await go(p,'field/'+id);await p.waitForFunction(()=>document.querySelector('.field-map .field-art')?.naturalWidth>0);report.offline.push('field/'+id+' generated artwork')}
 await go(p,'guide');await p.locator('.guide-hero').waitFor();report.offline.push('in-app guide');await p.goto(base+'guide/');await p.locator('.feature-grid').waitFor();report.offline.push('public guide');await p.locator('.hero .button.gold').click();await p.locator('.home-hero').waitFor();await go(p,'lab');await p.waitForFunction(()=>document.querySelector('.lab-scene-art')?.naturalWidth>0);report.offline.push('museum scene');await go(p,'tower');await p.waitForFunction(()=>document.querySelector('.tower-scene-art')?.naturalWidth>0);report.offline.push('tower scene');for(const z of [6,26,29]){await go(p,'element/'+z);await p.waitForFunction(()=>document.querySelector('.specimen-figure img')?.naturalWidth>0);report.offline.push('element/'+z+' photograph')}await go(p,'gallery/glow');await p.locator('.gallery-exhibit').first().waitFor();assert.equal(await p.locator('.gallery-exhibit').count(),5);await p.waitForFunction(()=>document.querySelector('.gallery-exhibit img')?.naturalWidth>0);report.offline.push('gallery/glow photographs');await go(p,'gallery/compare/26-29-79');await p.locator('.sc-plate').first().waitFor();assert.equal(await p.locator('.sc-plate').count(),3);await p.waitForFunction(()=>[...document.querySelectorAll('.sc-plate img')].every(e=>e.naturalWidth>0));report.offline.push('specimen comparison');await go(p,'gallery/everyday/body');await p.locator('.em-hotspot').first().click();await p.waitForFunction(()=>document.querySelector('.em-part[open] img')?.naturalWidth>0);report.offline.push('everyday museum');await go(p,'gallery/history/modern');await p.locator('[data-discovery-event="nihonium"]').waitFor();await p.locator('[data-discovery-event="nihonium"] [data-discovery-choice="1"]').click();assert.match(await p.locator('[data-discovery-event="nihonium"] .dh-feedback').innerText(),/正解/);report.offline.push('discovery history');await go(p,'gallery/spectra/light-04');await p.locator('[data-spectrum-reference="11"]').click();await p.locator('[data-spectrum-check]').click();assert.match(await p.locator('.sd-feedback').innerText(),/照合成功/);report.offline.push('spectrum detective');await go(p,'gallery/prediction/eka-silicon');await p.locator('[data-prediction-choice="0"]').click();await p.locator('[data-prediction-check]').click();assert.match(await p.locator('.pl-feedback').innerText(),/予測成功/);report.offline.push('periodic prediction');await go(p,'gallery/trends');await p.locator('[data-tr-mission="size"]').click();assert.match(await p.locator('.tr-selected').innerText(),/155 pm/);await p.locator('[data-tr-mission="ion-period"]').click();assert.match(await p.locator('.tr-selected').innerText(),/21.565 eV/);report.offline.push('periodic trends and ionization');await go(p,'gallery/ion-config');await p.locator('[data-ic-filter="all"]').click();await p.locator('[data-ic-case="mg"]').click();await p.locator('[data-ic-electron="-1"]').click();await p.locator('[data-ic-electron="-1"]').click();await p.locator('[data-ic-check]').click();assert.match(await p.locator('.ic-feedback').innerText(),/目標イオンと一致/);report.offline.push('ion configuration');await go(p,'gallery/bond-lab');await p.locator('[data-bl-action="mode"][data-bl-value="ionic"]').click();await p.locator('[data-bl-action="ionic"][data-bl-value="aluminium"]').click();await p.locator('[data-bl-action="a"][data-bl-value="2"]').click();await p.locator('[data-bl-action="b"][data-bl-value="3"]').click();await p.locator('[data-bl-action="check"]').click();assert.match(await p.locator('.bl-result').innerText(),/2 : 3/);report.offline.push('bond lab');await go(p,'gallery/crystal-3d');await p.locator('[data-cm-action="choose"][data-cm-value="salt"]').click();assert.equal(await p.locator('.cm-site').count(),27);assert.match(await p.locator('.cm-counts').innerText(),/Na⁺.*4個分/s);report.offline.push('3D crystal museum');await go(p,'gallery/crystal-density');await p.locator('[data-cd-action="case"][data-cd-value="copper"]').click();await p.locator('.cd-choices [data-cd-value="1"]').click();await p.locator('[data-cd-action="check"]').click();assert.match(await p.locator('.cd-feedback').innerText(),/正解/);report.offline.push('crystal density');await go(p,'gallery/crystal-packing');await p.locator('[data-pk-action="case"][data-pk-value="sc"]').click();assert.match(await p.locator('.pk-metrics').innerText(),/52.4%/);report.offline.push('crystal packing');await context.close();assert.deepEqual(report.pageErrors,[]);assert.equal(report.overflows.length,0,JSON.stringify(report.overflows));
 console.log(JSON.stringify({viewportChecks:report.viewportChecks.length,interactions:report.interactions,print:report.print,offline:report.offline},null,2));
}finally{await writeFile(out+'/report.json',JSON.stringify(report,null,2));await browser?.close();server.kill()}
