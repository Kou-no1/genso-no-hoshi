import test from "node:test";
import assert from "node:assert/strict";
import {mkdtemp,readFile,writeFile,mkdir,rm,copyFile,access} from "node:fs/promises";
import {tmpdir} from "node:os";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
import {createHash} from "node:crypto";
const root=fileURLToPath(new URL("../",import.meta.url)),hash=b=>createHash("sha256").update(b).digest("hex");
const run=(dir,args)=>spawnSync(process.execPath,[resolve(dir,"scripts/register-everyday-art.mjs"),...args],{encoding:"utf8"});
async function fixture(t){
 const dir=await mkdtemp(resolve(tmpdir(),"everyday-art-"));t.after(()=>rm(dir,{recursive:true,force:true}));
 for(const p of ["scripts/register-everyday-art.mjs","src/everyday-art.js"]){await mkdir(dirname(resolve(dir,p)),{recursive:true});await copyFile(resolve(root,p),resolve(dir,p));}
 // The repository registry may later contain approved images; isolate fixture to an empty registry.
 const registry=await readFile(resolve(dir,"src/everyday-art.js"),"utf8");
 await writeFile(resolve(dir,"src/everyday-art.js"),registry.replace(/export const everydayArt=\{[^\n]*\};/,"export const everydayArt={};"));
 await mkdir(resolve(dir,"guide"));await writeFile(resolve(dir,"package.json"),JSON.stringify({type:"module",version:"1.0.0-rc.30"}));await writeFile(resolve(dir,"index.html"),"1.0.0-rc.30");await writeFile(resolve(dir,"guide/index.html"),"1.0.0-rc.30");await writeFile(resolve(dir,"sw.js"),'const VERSION="genso-shell-1.0.0-rc.30";\nconst SHELL=[];');
 await mkdir(resolve(dir,"pack"));
 for(const id of ["phone","battery"]){
  // Minimal header fixtures deliberately test header validation, not image decoding.
  const b=Buffer.alloc(30);b.write("RIFF",0);b.writeUInt32LE(22,4);b.write("WEBPVP8X",8);b.writeUInt32LE(10,16);b.writeUIntLE(1535,24,3);b.writeUIntLE(1023,27,3);
  const png=Buffer.alloc(24);Buffer.from([137,80,78,71,13,10,26,10]).copy(png);png.writeUInt32BE(1536,16);png.writeUInt32BE(1024,20);
  const a={id,path:"./assets/everyday/"+id+".webp",kind:"GPT Images生成の展示概念画",review:"approved-concept",generationId:"fixture",alt:"概念画",sha256:hash(b),bytes:b.length,width:1536,height:1024,originalSha256:hash(png)};
  await writeFile(resolve(dir,"pack",id+".json"),JSON.stringify(a));await writeFile(resolve(dir,"pack",id+".webp"),b);await writeFile(resolve(dir,"pack",id+".png"),png);
 }
 const manifest=resolve(dir,"pack/manifest.json");await writeFile(manifest,JSON.stringify({schema:1,entries:["phone","battery"].map(id=>({metadata:id+".json",image:id+".webp",original:id+".png"}))}));
 return {dir,manifest};
}
test("batch dry-run changes nothing; valid registration adds both assets and bumps version once",async t=>{
 const {dir,manifest}=await fixture(t);
 const args=["--batch",manifest,"--approve-concept"];
 const dry=run(dir,[...args,"--dry-run"]);assert.equal(dry.status,0,dry.stderr);
 await assert.rejects(access(resolve(dir,"assets/everyday/phone.webp")));
 assert.equal(JSON.parse(await readFile(resolve(dir,"package.json"),"utf8")).version,"1.0.0-rc.30");
 const result=run(dir,args);assert.equal(result.status,0,result.stderr);
 for(const id of ["phone","battery"])assert.equal((await readFile(resolve(dir,"assets/everyday",id+".webp"))).length,30);
 assert.equal(JSON.parse(await readFile(resolve(dir,"package.json"),"utf8")).version,"1.0.0-rc.31");
 const sw=await readFile(resolve(dir,"sw.js"),"utf8");assert.match(sw,/phone\.webp/);assert.match(sw,/battery\.webp/);
 assert.notEqual(run(dir,args).status,0,"duplicate registration must fail");
});
test("bad second candidate rejects the entire batch before any writes",async t=>{
 const {dir,manifest}=await fixture(t);
 await writeFile(resolve(dir,"pack/battery.webp"),"corrupt");
 const result=run(dir,["--batch",manifest,"--approve-concept"]);assert.notEqual(result.status,0);
 assert.equal(JSON.parse(await readFile(resolve(dir,"package.json"),"utf8")).version,"1.0.0-rc.30");
 await assert.rejects(access(resolve(dir,"assets/everyday/phone.webp")));
 assert.match(await readFile(resolve(dir,"src/everyday-art.js"),"utf8"),/export const everydayArt=\{\};/);
});

test("recovered original may register only with verified original PNG in batch",async t=>{const {dir,manifest}=await fixture(t),path=resolve(dir,"pack/phone.json"),m=JSON.parse(await readFile(path,"utf8"));delete m.generationId;m.recoveredOriginal={filename:"phone.png"};await writeFile(path,JSON.stringify(m));const single=run(dir,[path,resolve(dir,"pack/phone.webp"),"--approve-concept"]);assert.notEqual(single.status,0);assert.match(single.stderr,/original PNG/);const valid=run(dir,["--batch",manifest,"--approve-concept","--dry-run"]);assert.equal(valid.status,0,valid.stderr);await assert.rejects(access(resolve(dir,"assets/everyday/phone.webp")));});
