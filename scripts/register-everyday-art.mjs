// Local-only registration. Validate every candidate before any write; never push.
import {readFile,writeFile,mkdir,access,unlink} from "node:fs/promises";
import {resolve,dirname,isAbsolute,relative} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {everydayArt,everydayArtFor,everydayArtProvenance} from "../src/everyday-art.js";
const root=fileURLToPath(new URL("../",import.meta.url));
const args=process.argv.slice(2),dry=args.includes("--dry-run");
const pos=args.filter(a=>a!=="--dry-run"&&a!=="--approve-concept");
assert.ok(args.includes("--approve-concept"),"Visual review required: --approve-concept");
const hash=b=>createHash("sha256").update(b).digest("hex");
const readJson=async p=>JSON.parse(await readFile(p,"utf8"));
function within(dir,p){
 assert.ok(typeof p==="string"&&p&&!isAbsolute(p)&&!p.split(/[\\/]/).includes(".."),"unsafe manifest path");
 const full=resolve(dir,p);assert.ok(!relative(dir,full).startsWith(".."),"unsafe manifest path");return full;
}
let inputs;
if(pos[0]==="--batch"&&pos.length===2){
 const manifest=resolve(pos[1]),dir=dirname(manifest),m=await readJson(manifest);
 assert.equal(m.schema,1,"unsupported batch schema");assert.ok(Array.isArray(m.entries)&&m.entries.length>=1&&m.entries.length<=5,"expected 1–5 entries");
 inputs=m.entries.map(e=>({meta:within(dir,e.metadata),image:within(dir,e.image),original:within(dir,e.original)}));
}else if(pos.length===2&&pos[0]!=="--batch"){inputs=[{meta:pos[0],image:pos[1]}]}
else throw Error("Usage: node scripts/register-everyday-art.mjs metadata.json image.webp --approve-concept [--dry-run] OR --batch manifest.json --approve-concept [--dry-run]");
function webpSize(b){
 assert.ok(b.length>=30,"truncated WebP");
 assert.equal(b.toString("ascii",0,4),"RIFF");assert.equal(b.readUInt32LE(4)+8,b.length,"RIFF size mismatch");assert.equal(b.toString("ascii",8,12),"WEBP");
 const tag=b.toString("ascii",12,16);
 if(tag==="VP8X"){assert.equal(b[20]&2,0,"animated WebP is not accepted");return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];}
 if(tag==="VP8 "){assert.deepEqual([...b.subarray(23,26)],[157,1,42]);return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];}
 if(tag==="VP8L"){assert.equal(b[20],47);const n=b.readUInt32LE(21);return [1+(n&0x3fff),1+((n>>>14)&0x3fff)];}
 throw Error("Unsupported WebP header");
}
const candidates=[],seen=new Set(),registry={...everydayArt};
for(const input of inputs){
 const a=await readJson(input.meta),bytes=await readFile(input.image);
 assert.ok(everydayArtFor(a.id,{[a.id]:a}),"invalid asset metadata");
 if(everydayArtProvenance(a)==="recovered-original")assert.ok(input.original,"recovered artwork requires the original PNG in a batch");
 assert.ok(!Object.hasOwn(registry,a.id)&&!seen.has(a.id),"duplicate or already registered: "+a.id);
 assert.equal(bytes.length,a.bytes);assert.equal(hash(bytes),a.sha256);
 assert.deepEqual(webpSize(bytes),[a.width,a.height]);
 if(input.original){
  const original=await readFile(input.original);
  assert.match(a.originalSha256,/^[a-f0-9]{64}$/);
  assert.equal(hash(original),a.originalSha256,"original SHA mismatch: "+a.id);
  assert.deepEqual([...original.subarray(0,8)],[137,80,78,71,13,10,26,10],"original must be PNG");
  assert.equal(original.readUInt32BE(16),a.width,"original width");assert.equal(original.readUInt32BE(20),a.height,"original height");
 }
 const dest=resolve(root,a.path);
 try{await access(dest);throw Error("Asset already exists: "+a.id);}catch(e){if(e.code!=="ENOENT")throw e}
 seen.add(a.id);registry[a.id]=a;candidates.push({a,bytes,dest});
}
const files=["package.json","index.html","guide/index.html","sw.js","src/everyday-art.js"];
const original=Object.fromEntries(await Promise.all(files.map(async p=>[p,await readFile(resolve(root,p),"utf8")])));
const version=JSON.parse(original["package.json"]).version,match=version.match(/^1\.0\.0-rc\.(\d+)$/);assert.ok(match,"expected candidate version");
const next="1.0.0-rc."+(Number(match[1])+1);
const updated=Object.fromEntries(files.slice(0,4).map(p=>{assert.equal(original[p].split(version).length,2,p+" version mismatch");return [p,original[p].replace(version,next)]}));
const shellMatch=updated["sw.js"].match(/const SHELL=(\[.*?\]);/);assert.ok(shellMatch);
const shell=JSON.parse(shellMatch[1]);
for(const {a} of candidates){assert.ok(!shell.includes(a.path),"duplicate shell path");shell.push(a.path)}
updated["sw.js"]=updated["sw.js"].replace(shellMatch[0],"const SHELL="+JSON.stringify(shell)+";");
const pattern=/export const everydayArt=\{[^\n]*\};/;
assert.ok(pattern.test(original["src/everyday-art.js"]));
updated["src/everyday-art.js"]=original["src/everyday-art.js"].replace(pattern,"export const everydayArt="+JSON.stringify(registry)+";");
if(dry){console.log("Validated "+[...seen].join(", ")+"; candidate "+next+"; no files changed.");process.exit(0)}
// Roll back ordinary I/O errors. A crash/power loss is not a cross-file transaction; run on a clean review branch.
const created=[],written=[];
try{
 for(const {dest,bytes} of candidates){await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes,{flag:"wx"});created.push(dest)}
 for(const p of files){written.push(p);await writeFile(resolve(root,p),updated[p]);}
}catch(error){
 const rollback=await Promise.allSettled([...written.map(p=>writeFile(resolve(root,p),original[p])),...created.map(p=>unlink(p))]);
 if(rollback.some(r=>r.status==="rejected"))console.error("Rollback incomplete; inspect working tree before continuing.");
 throw error;
}
console.log("Registered "+[...seen].join(", ")+"; local candidate "+next+". Run npm test, npm run build:release and browser QA. No push performed.");
