import {standardWeight,formatStandardWeight} from "./atomic-weights.js";
import {properties,toCelsius} from "./atlas-data.js";
import {byZ,bulkStateUncertain} from "./elements.js";
// CIAAW has standard atomic weights for Bi, Th, Pa, U although they have no stable isotope.
export const noStandardWeight=z=>standardWeight(z)===null;
export const metrics={
 mass:{label:"原子量",unit:"",stops:[20,60,120,200],ranges:["20未満","20〜60未満","60〜120未満","120〜200未満","200以上"],note:"CIAAW 2024年簡約標準原子量の代表値。原子量には単位がありません。組成による変動や不確かさがあり、標準原子量のない元素は対象外。"},
 melting:{label:"融点",unit:"℃",stops:[0,200,1000,2000],ranges:["0℃未満","0〜200℃未満","200〜1000℃未満","1000〜2000℃未満","2000℃以上"],note:"参考値。圧力や同素体で変化。炭素・ヘリウム・ヒ素など、常圧で単純に比較できない値や、単体の状態が未確定の元素は除外。"},
 boiling:{label:"沸点",unit:"℃",stops:[0,300,1500,3000],ranges:["0℃未満","0〜300℃未満","300〜1500℃未満","1500〜3000℃未満","3000℃以上"],note:"参考値。圧力や同素体で変化。常圧で単純に比較できない値や、単体の状態が未確定の元素は除外。"},
 density:{label:"密度",unit:"g/cm³",stops:[0.01,1,5,10],ranges:["0.01未満","0.01〜1未満","1〜5未満","5〜10未満","10以上"],note:"資料上の参考値。気体・固体は測定条件が異なるため厳密な同条件比較ではない。単体の状態が未確定の元素は除外。"}
};
export const colors=["#dbeef6","#a9d3e5","#6ca9cb","#3478a3","#184e76"];
export function metricValue(z,key){
 const p=properties[z];if(!p||!Object.hasOwn(metrics,key))return null;
 if(key==="mass"){const w=standardWeight(z);return w?Number(w.value):null}
 if(bulkStateUncertain(z))return null;
 // Arsenic sublimes at normal pressure; the source melting point is pressure dependent.
 if(z===33&&(key==="melting"||key==="boiling"))return null;
 const n=p[key];if(!Number.isFinite(n))return null;
 return key==="melting"||key==="boiling"?toCelsius(n):n;
}
export function metricBand(z,key){const v=metricValue(z,key);if(v==null)return -1;const i=metrics[key].stops.findIndex(s=>v<s);return i<0?4:i}
export function formatMetric(z,key){if(key==="mass")return formatStandardWeight(z);const v=metricValue(z,key);if(v==null)return "対象外・未確定";return v.toLocaleString("ja-JP",{maximumSignificantDigits:5})+(metrics[key].unit?" "+metrics[key].unit:"")}
export function normalizeComparison(list){return [...new Set(list.filter(z=>Number.isInteger(z)&&Object.hasOwn(byZ,z)))].slice(0,3)}
export function toggleComparison(list,z){const normalized=normalizeComparison(list);if(normalized.includes(z))return normalized.filter(x=>x!==z);if(normalized.length>=3||!Object.hasOwn(byZ,z))return normalized;return [...normalized,z]}

// One classification for the detail page, comparison, and review exports.
// The original reference snapshot is never altered by a presentation rule.
export function propertyReference(z,key){
 if(!Object.hasOwn(byZ,z)||!["melting","boiling","density"].includes(key))return {status:"missing",text:"未収録",note:""};
 const raw=properties[z]?.[key],v=metricValue(z,key),unit=metrics[key].unit;
 const rawValue=Number.isFinite(raw)?key==="density"?raw:toCelsius(raw):null;
 if(bulkStateUncertain(z))return {status:"uncertain",text:"未確定・推定を含む",note:"単体の通常の物性としては比較対象外。",rawValue,unit};
 if((z===6||z===33)&&key!=="density")return {status:"condition",text:"常圧では昇華",note:"圧力や同素体によって異なるため、通常の融点・沸点として比較しない。",rawValue,unit};
 if(z===2&&key==="melting")return {status:"condition",text:"常圧では固化しない",note:"固化には圧力が必要なため、通常の融点として比較しない。",rawValue,unit};
 if(v===null)return {status:"missing",text:"未収録",note:"この資料では比較可能な値がない。",rawValue,unit};
 return {status:"reference",text:formatMetric(z,key),note:"資料上の参考値。測定条件や同素体に依存する。",rawValue,unit};
}
export function bulkPropertyNote(z){
 if(z>=100&&z<=103)return "単体を十分な量で調べることが難しい元素です。資料には推定された物性値もあります。このアプリでは常温の状態・融点・沸点・密度を確認済みの値として扱いません。";
 if(z>=104)return "原子がごく少数しか得られない超重元素です。通常の単体の外観や物性には未確定の部分が多く、このアプリでは比較対象外にしています。";
 if(z===85||z===87)return "短寿命で希少な元素のため、単体の状態や物性には推定・未確定のものがあります。このアプリでは比較対象外にしています。";
 if(z===6)return "炭素はダイヤモンドや黒鉛などの同素体によって性質が異なります。通常の圧力では昇華し、融点・沸点の単純比較には適しません。";
 if(z===2)return "ヘリウムは常圧では固体にならず、固化には圧力が必要です。";
 if(z===33)return "ヒ素は常圧で昇華します。資料の高圧条件の融点と昇華温度は、通常の融点・沸点として比較しません。有害な物質なので実物を扱いません。";
 return "";
}
