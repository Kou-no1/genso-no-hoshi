import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {generatedFieldArt,fieldArtSource,fieldArtKind} from "../src/field-art.js";
import {fieldWorlds} from "../src/field-data.js";
test("four generated background assets have exact verified bytes and distinct hashes",()=>{const list=Object.values(generatedFieldArt);assert.equal(list.length,4);assert.equal(new Set(list.map(p=>p.sha256)).size,4);for(const p of list){const b=readFileSync(new URL("../"+p.path.replace(/^\.\//,""),import.meta.url));assert.equal(b.length,p.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),p.sha256);assert.equal(b.toString("ascii",0,4),"RIFF");assert.equal(b.toString("ascii",8,12),"WEBP");assert.ok(p.width>=800&&p.height>=450);assert.equal(fieldArtKind(p.id),"generated")}});
test("all seven worlds have local and cached art with correct remaining diagram labels",()=>{const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");const list=JSON.parse(sw.match(/const SHELL=(\[.*?\]);/)[1]);assert.equal(fieldWorlds.length,7);for(const w of fieldWorlds){const p=fieldArtSource(w.id);assert.ok(p&&list.includes(p));assert.ok(readFileSync(new URL("../"+p.replace(/^\.\//,""),import.meta.url)).length>0)}for(const id of ["life","future","unknown"])assert.equal(fieldArtKind(id),"diagram");assert.equal(fieldArtSource("unknown-invalid"),null)});
