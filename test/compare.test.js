import test from "node:test";
import assert from "node:assert/strict";
import {extraResearch} from "../src/research-extra.js";
import {research,properties} from "../src/atlas-data.js";
import {elements} from "../src/elements.js";
import {metrics,metricValue,metricBand,formatMetric,noStandardWeight,normalizeComparison,toggleComparison} from "../src/compare.js";
test("all 118 elements have research summaries",()=>{const combined={...research,...extraResearch};assert.equal(Object.keys(combined).length,118);for(const e of elements){assert.ok(combined[e.z].uses);assert.ok(combined[e.z].history);assert.ok(combined[e.z].observation)}});
test("standard atomic weight distinguishes radioactive isotopes",()=>{for(const z of [43,61,84,89,93,118])assert.equal(metricValue(z,"mass"),null);for(const z of [83,90,91,92])assert.ok(metricValue(z,"mass")>0);assert.equal(noStandardWeight(83),false)});
test("temperature and unknown data are handled",()=>{assert.equal(metricValue(6,"melting"),null);assert.equal(metricValue(2,"melting"),null);assert.equal(metricValue(118,"boiling"),null);assert.ok(metricValue(1,"boiling")<0);assert.equal(metricBand(118,"density"),-1);assert.equal(formatMetric(118,"density"),"対象外・未確定")});
test("all value bands are in range",()=>{for(const e of elements)for(const k of Object.keys(metrics)){const n=metricBand(e.z,k);assert.ok(Number.isInteger(n)&&n>=-1&&n<=4)}});
test("compare selection enforces unique three IDs",()=>{assert.deepEqual(normalizeComparison([1,1,2,3,4,0,119]),[1,2,3]);assert.deepEqual(toggleComparison([1,2,3],4),[1,2,3]);assert.deepEqual(toggleComparison([1,2],1),[2]);assert.deepEqual(toggleComparison([1,2],3),[1,2,3])});

test("phase comparison excludes condition-dependent arsenic values",()=>{assert.equal(metricValue(33,"melting"),null);assert.equal(metricValue(33,"boiling"),null);assert.ok(metricValue(33,"density")>0);for(const e of elements){const m=metricValue(e.z,"melting"),b=metricValue(e.z,"boiling");if(m!==null&&b!==null)assert.ok(m<b,"phase comparison ordering for "+e.symbol)}});
