// Usage: node scripts/register-hero-media.mjs /path/to/extracted-hero-folder [--apply]
// No network calls, git push, or modification of learning records.
import {readFile,writeFile,mkdir,access} from "node:fs/promises";
import {resolve,basename} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
const root=fileURLToPath(new URL("../",import.meta.url)),args=process.argv.slice(2),dir=args.find(x=>x!=="--apply"),apply=args.includes("--apply");
assert.ok(dir&&args.length===(apply?2:1),"Supply the extracted hero folder");
const read=p=>readFile(resolve(root,p),"utf8"),expected=JSON.parse(await read("assets/hero/expected-manifest.json"));
assert.equal(expected.schema,1);assert.equal(expected.files.length,4);
const allowed=["genso_hero_leftspace_720p.mp4","genso_hero_leftspace_mobile_480p.mp4","genso_hero_leftspace.webm","genso_hero_leftspace_poster.webp"];
assert.deepEqual(expected.files.map(f=>basename(f.path)).sort(),allowed.sort());
const changes=new Map();
for(const f of expected.files){assert.equal(f.path,"assets/hero/"+basename(f.path));const b=await readFile(resolve(dir,basename(f.path)));assert.equal(b.length,f.bytes,f.path+" bytes");assert.equal(createHash("sha256").update(b).digest("hex"),f.sha256,f.path+" SHA-256");try{await access(resolve(root,f.path));throw Error("Refusing to overwrite "+f.path);}catch(e){if(e.code!=="ENOENT")throw e;}changes.set(f.path,b);}
const registry=await read("src/hero-registry.js");assert.ok(registry.includes("export const heroMediaRegistered=false;"));changes.set("src/hero-registry.js",registry.replace("heroMediaRegistered=false","heroMediaRegistered=true"));
const pkg=JSON.parse(await read("package.json")),old=pkg.version;assert.match(old,/^1\.0\.0-rc\.\d+$/);const next=old.replace(/\d+$/,n=>String(Number(n)+1));pkg.version=next;changes.set("package.json",JSON.stringify(pkg,null,2)+"\n");
for(const path of ["index.html","guide/index.html","sw.js"]){let c=await read(path);assert.ok(c.includes(old),path+" version mismatch");c=c.replaceAll(old,next);if(path==="guide/index.html"){const anchor='src="../assets/fields/museum.webp" alt="" decoding="async" fetchpriority="high"';assert.ok(c.includes(anchor));c=c.replace(anchor,'src="../assets/hero/genso_hero_leftspace_poster.webp" alt="" decoding="async" fetchpriority="high"');}if(path==="sw.js"){const list=c.match(/const SHELL=(\[.*?\]);/)[1],shell=JSON.parse(list);for(const f of expected.files){assert.ok(!shell.includes("./"+f.path));shell.push("./"+f.path);}c=c.replace("const SHELL="+list+";","const SHELL="+JSON.stringify(shell)+";");}changes.set(path,c);}
console.log("Verified 4 exact supplied assets; target "+next+"; "+(apply?"apply":"dry-run"));
if(apply){for(const [path,b] of changes)if(path.startsWith("assets/hero/")){await mkdir(resolve(root,"assets/hero"),{recursive:true});await writeFile(resolve(root,path),b,{flag:"wx"});}for(const [path,b] of changes)if(!path.startsWith("assets/hero/"))await writeFile(resolve(root,path),b);console.log("Registration completed locally. Run npm test and npm run build:release. No push.");}
