import test from "node:test";
import assert from "node:assert/strict";
import {properties,photoCatalog,research,featuredIds,toCelsius} from "../src/atlas-data.js";
import {elements} from "../src/elements.js";
test("118 property records and valid electron shell sums",()=>{assert.equal(Object.keys(properties).length,118);for(const e of elements){const p=properties[e.z];assert.ok(p);if(p.shells.length)assert.equal(p.shells.reduce((a,b)=>a+b,0),e.z)}});
test("30 featured elements have matching story and photo metadata",()=>{assert.equal(featuredIds.length,30);assert.equal(new Set(featuredIds).size,30);for(const z of featuredIds){assert.equal(photoCatalog[z].z,z);assert.ok(research[z].history);assert.ok(photoCatalog[z].credit);assert.ok(photoCatalog[z].page.startsWith("https://"));assert.ok(photoCatalog[z].license.startsWith("https://creativecommons.org/"));assert.ok(photoCatalog[z].local.endsWith(".webp"))}});
test("temperature conversion and special conditions",()=>{assert.equal(toCelsius(273.15),0);assert.equal(toCelsius(null),null);assert.equal(properties[6].melting,null);assert.equal(properties[2].melting,null)});
test("distinguish discharge and related samples",()=>{assert.equal(photoCatalog[1].kind,"放電管の写真");assert.equal(photoCatalog[26].kind,"関連標本の写真");assert.ok(photoCatalog[26].caption.includes("合金"))});
