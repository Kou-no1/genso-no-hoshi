// Read-only preflight. No deployment, account authentication or mutation.
import {readFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import {fileURLToPath} from "node:url";
import {resolve} from "node:path";
export function deploymentBase(input){
 const url=new URL(input);
 if(url.protocol!=="https:"||url.username||url.password||url.search||url.hash)throw Error("HTTPSの公開先フォルダーURLを指定してください。");
 if(!url.pathname.endsWith("/"))url.pathname+="/";
 return url;
}
export function digest(bytes){return createHash("sha256").update(bytes).digest("hex")}
function checkError(kind,message){const error=new Error(message);error.kind=kind;return error;}
function safeNetworkCode(error){const code=error?.cause?.code??error?.code;return typeof code==="string"&&/^[A-Z0-9_]{1,64}$/.test(code)?code:error?.name==="TimeoutError"?"TIMEOUT":null;}
export async function verifyDeployment(base,manifest,fetcher=fetch){
 const url=deploymentBase(base);const entries=manifest.files.filter(f=>f.path!==".nojekyll");
 if(!entries.length)throw Error("Distribution manifest has no verifiable files");
 const failures=[],checked=[];let cursor=0;
 async function worker(){
  while(cursor<entries.length){
   const f=entries[cursor++];
   if(!f.path||f.path.startsWith("/")||f.path.split("/").includes("..")||/[:\\?#%]/.test(f.path)){failures.push({path:f.path,kind:"manifest",reason:"unsafe manifest path"});continue}
   try{
    const target=new URL(f.path,url);const res=await fetcher(target,{cache:"no-store",redirect:"error",signal:AbortSignal.timeout(20000)});
    if(!res.ok)throw checkError("http","HTTP "+res.status);
    const body=new Uint8Array(await res.arrayBuffer());if(body.length!==f.bytes||digest(body)!==f.sha256)throw checkError("integrity","size or SHA-256 mismatch");
    checked.push(f.path);
   }catch(err){const kind=err?.kind??"network",code=kind==="network"?safeNetworkCode(err):null;failures.push({path:f.path,kind,reason:kind==="network"?"Network request failed"+(code?" ("+code+")":""):String(err.message||err),...(code?{code}:{})})}
  }
 }
 await Promise.all(Array.from({length:6},worker));
 const status=failures.length===0?"verified":checked.length===0&&failures.every(f=>f.kind==="network")?"unreachable":"not-verified";
 return {version:manifest.summary.version,base:url.href,checked:checked.sort(),failures:failures.sort((a,b)=>a.path.localeCompare(b.path)),status,ok:status==="verified"};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const base=process.argv[2]||"https://kou-no1.github.io/genso-no-hoshi/";
 const manifest=JSON.parse(await readFile(new URL("../release-output/manifest.json",import.meta.url),"utf8"));
 const result=await verifyDeployment(base,manifest);
 console.log(JSON.stringify({version:result.version,base:result.base,verified:result.checked.length,status:result.status,failures:result.failures},null,2));
 if(!result.ok)process.exitCode=1;
}
