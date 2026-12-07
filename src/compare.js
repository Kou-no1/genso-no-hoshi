import {standardWeight,formatStandardWeight} from "./atomic-weights.js";
import {properties,toCelsius} from "./atlas-data.js";
import {byZ} from "./elements.js";
// CIAAW has standard atomic weights for Bi, Th, Pa, U although they have no stable isotope.
export const noStandardWeight=z=>standardWeight(z)===null;
export const metrics={
 mass:{label:"原子量",unit:"",stops:[20,60,120,200],ranges:["20未満","20〜60未満","60〜120未満","120〜200未満","200以上"],note:"CIAAW 2024年簡約標準原子量の代表値。原子量には単位がありません。組成による変動や不確かさがあり、標準原子量のない元素は対象外。"},
 melting:{label:"融点",unit:"℃",stops:[0,200,1000,2000],ranges:["0℃未満","0〜200℃未満","200〜1000℃未満","1000〜2000℃未満","2000℃以上"],note:"参考値。圧力や同素体で変化。炭素・ヘリウム・ヒ素など、常圧で単純に比較できない値は除外。"},
 boiling:{label:"沸点",unit:"℃",stops:[0,300,1500,3000],ranges:["0℃未満","0〜300℃未満","300〜1500℃未満","1500〜3000℃未満","3000℃以上"],note:"参考値。圧力や同素体で変化。常圧で単純に比較できない値は除外。"},
 density:{label:"密度",unit:"g/cm³",stops:[0.01,1,5,10],ranges:["0.01未満","0.01〜1未満","1〜5未満","5〜10未満","10以上"],note:"資料上の参考値。気体・固体は測定条件が異なるため厳密な同条件比較ではない。"}
};
export const colors=["#dbeef6","#a9d3e5","#6ca9cb","#3478a3","#184e76"];
export function metricValue(z,key){
 const p=properties[z];if(!p||!Object.hasOwn(metrics,key))return null;
 if(key==="mass"){const w=standardWeight(z);return w?Number(w.value):null}
 if(z>=104||z===85||z===87)return null;
 // Arsenic sublimes at normal pressure; the source melting point is pressure dependent.
 if(z===33&&(key==="melting"||key==="boiling"))return null;
 const n=p[key];if(!Number.isFinite(n))return null;
 return key==="melting"||key==="boiling"?toCelsius(n):n;
}
export function metricBand(z,key){const v=metricValue(z,key);if(v==null)return -1;const i=metrics[key].stops.findIndex(s=>v<s);return i<0?4:i}
export function formatMetric(z,key){if(key==="mass")return formatStandardWeight(z);const v=metricValue(z,key);if(v==null)return "対象外・未確定";return v.toLocaleString("ja-JP",{maximumSignificantDigits:5})+(metrics[key].unit?" "+metrics[key].unit:"")}
export function normalizeComparison(list){return [...new Set(list.filter(z=>Number.isInteger(z)&&Object.hasOwn(byZ,z)))].slice(0,3)}
export function toggleComparison(list,z){const normalized=normalizeComparison(list);if(normalized.includes(z))return normalized.filter(x=>x!==z);if(normalized.length>=3||!Object.hasOwn(byZ,z))return normalized;return [...normalized,z]}
