import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {verifiedPhotos} from "../src/verified-photos.js";
test("all 30 accepted photographs exist and match their recorded byte sizes and SHA-256",()=>{const files=Object.values(verifiedPhotos);assert.equal(files.length,30);assert.equal(new Set(files.map(p=>p.sha256)).size,30);for(const p of files){const b=readFileSync(new URL("../"+p.local.replace(/^\.\//,""),import.meta.url));assert.equal(b.length,p.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),p.sha256);assert.equal(b.toString("ascii",0,4),"RIFF");assert.equal(b.toString("ascii",8,12),"WEBP");assert.ok(p.credit&&p.license&&p.page);assert.ok(p.renderedSize.every(n=>n>=1&&n<=1800))}assert.equal(verifiedPhotos[26].caption,"電解鉄の標本");assert.equal(verifiedPhotos[29].license,"https://creativecommons.org/licenses/by-sa/3.0/")});
test("all accepted local photos are included in the offline shell",()=>{const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");const list=JSON.parse(sw.match(/const SHELL=(\[.*?\]);/)[1]);for(const p of Object.values(verifiedPhotos))assert.ok(list.includes(p.local));assert.ok(list.includes("./src/verified-photos.js"))});
