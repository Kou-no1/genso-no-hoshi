import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {everydayArt,everydayArtRoomIds,everydayArtFor,everydayArtFigure} from "../src/everyday-art.js";
import {everydayPage} from "../src/everyday-museum.js";
const fake={id:"phone",path:"./assets/everyday/phone.webp",kind:"GPT Images生成の展示概念画",review:"approved-concept",generationId:"test",alt:"概念画",sha256:"a".repeat(64),bytes:2000,width:1536,height:1024};
test("registered art requires approved concept metadata, valid local path and dimensions",()=>{
 assert.equal(everydayArtFor("phone",{phone:fake}),fake);
 for(const a of [{...fake,path:"https://example.org/a.webp"},{...fake,path:"./assets/everyday/../phone.webp"},{...fake,width:800},{...fake,review:"pending"},{...fake,sha256:"bad"}])assert.equal(everydayArtFor("phone",{phone:a}),null);
 assert.equal(everydayArtFor("__proto__",{}),null);
 assert.equal(everydayArtFigure("phone",{}),"");
});
test("artwork is separate from interactive schematic and missing art never hides hotspots",()=>{
 const opt={photo:()=>"<img alt='標本'>"};
 const h=everydayPage("phone",{...opt,artRegistry:{phone:fake}});
 assert.match(h,/data-concept-room="phone"/);assert.match(h,/実物写真・正確な製品内部/);
 assert.equal((h.match(/data-everyday-hotspot=/g)||[]).length,3);
 const missing=everydayPage("phone",{...opt,artRegistry:{}});
 assert.doesNotMatch(missing,/data-concept-room=/);assert.equal((missing.match(/data-everyday-hotspot=/g)||[]).length,3);
});
test("all registered assets have exact local bytes and an offline shell entry",()=>{
 const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8"),shell=JSON.parse(sw.match(/const SHELL=(\[.*?\]);/)[1]);
 for(const [id,a] of Object.entries(everydayArt)){assert.ok(everydayArtRoomIds.includes(id));assert.ok(everydayArtFor(id));const b=readFileSync(new URL("../"+a.path.slice(2),import.meta.url));assert.equal(b.length,a.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),a.sha256);assert.ok(shell.includes(a.path));}
 assert.ok(shell.includes("./src/everyday-art.js"));
});

test("recovered original provenance must retain a named original and SHA256 without inventing a generation ID",()=>{const recovered={...fake,generationId:undefined,recoveredOriginal:{filename:"original.png"},originalSha256:"b".repeat(64)};assert.equal(everydayArtFor("phone",{phone:recovered}),recovered);assert.equal(everydayArtFor("phone",{phone:{...recovered,originalSha256:"bad"}}),null);assert.equal(everydayArtFor("phone",{phone:{...recovered,recoveredOriginal:{filename:"../a.png"}}}),null);});
