// Local developer workflow. Validates the candidate before writing any runtime file; never pushes.
import {readFile,writeFile,mkdir,access} from "node:fs/promises";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {everydayArt,everydayArtFor} from "../src/everyday-art.js";
const root=fileURLToPath(new URL("../",import.meta.url));
const [metaPath,webpPath,confirmation]=process.argv.slice(2);
if(!metaPath||!webpPath||confirmation!=="--approve-concept")throw Error("Usage: node scripts/register-everyday-art.mjs metadata.json image.webp --approve-concept (after visual review)");
const a=JSON.parse(await readFile(metaPath,"utf8")),bytes=await readFile(webpPath);
assert.ok(everydayArtFor(a.id,{[a.id]:a}),"invalid asset metadata");
assert.ok(!Object.hasOwn(everydayArt,a.id),"existing registered art: intentional replacement requires separate review");
assert.equal(bytes.length,a.bytes);assert.equal(createHash("sha256").update(bytes).digest("hex"),a.sha256);
assert.equal(bytes.toString("ascii",0,4),"RIFF");assert.equal(bytes.toString("ascii",8,12),"WEBP");
function webpSize(b){
 const tag=b.toString("ascii",12,16);
 if(tag==="VP8X")return [1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)];
 if(tag==="VP8 "){assert.deepEqual([...b.subarray(23,26)],[157,1,42]);return [b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff];}
 if(tag==="VP8L"){assert.equal(b[20],47);const n=b.readUInt32LE(21);return [1+(n&0x3fff),1+((n>>>14)&0x3fff)];}
 throw Error("Unsupported WebP header");
}
assert.deepEqual(webpSize(bytes),[a.width,a.height]);
const dest=resolve(root,a.path);
try{await access(dest);throw Error("Asset path already exists; refusing overwrite");}catch(e){if(e.code!=="ENOENT")throw e}
const files=["package.json","index.html","guide/index.html","sw.js"];
const original=Object.fromEntries(await Promise.all(files.map(async p=>[p,await readFile(resolve(root,p),"utf8")])));
const version=JSON.parse(original["package.json"]).version;
const match=version.match(/^1\.0\.0-rc\.(\d+)$/);assert.ok(match,"expected candidate version");
const next="1.0.0-rc."+(Number(match[1])+1);
const updated=Object.fromEntries(files.map(p=>{assert.equal(original[p].split(version).length,2,p+" version mismatch");return [p,original[p].replace(version,next)]}));
const shellMatch=updated["sw.js"].match(/const SHELL=(\[.*?\]);/);assert.ok(shellMatch);
const shell=JSON.parse(shellMatch[1]);assert.ok(!shell.includes(a.path));shell.push(a.path);
updated["sw.js"]=updated["sw.js"].replace(shellMatch[0],"const SHELL="+JSON.stringify(shell)+";");
const registryPath=resolve(root,"src/everyday-art.js"),registrySource=await readFile(registryPath,"utf8"),pattern=/export const everydayArt=\{[^\n]*\};/;
assert.ok(pattern.test(registrySource));
const registry={...everydayArt,[a.id]:a};
const newRegistry=registrySource.replace(pattern,"export const everydayArt="+JSON.stringify(registry)+";");
await mkdir(dirname(dest),{recursive:true});await writeFile(dest,bytes,{flag:"wx"});
await writeFile(registryPath,newRegistry);
for(const p of files)await writeFile(resolve(root,p),updated[p]);
console.log("Registered "+a.id+"; local candidate "+next+". Run npm test, npm run build:release, and browser QA before committing. No push performed.");
