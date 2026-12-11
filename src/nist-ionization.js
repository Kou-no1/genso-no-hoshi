// NIST ASD v5.12 (2024), neutral spectra I, atomic numbers 1–108, e. V.
// Numeric strings and original source markers are preserved; no values inferred for 109–118.
export const nistIonizationSource=Object.freeze({
 version:"5.12",year:2024,checked:"2026-12-11",
 url:"https://physics.nist.gov/cgi-bin/ASD/ie.pl?at_num_out=on&e_out=0&el_name_out=on&format=0&order=0&sp_name_out=on&spectra=H-Ds+i&submit=Retrieve+Data&units=1",
 help:"https://physics.nist.gov/PhysRefData/ASD/Html/iehelp.html",doi:"https://doi.org/10.18434/T4W30F"
});
const raw=[
 "(13.598434599702)","24.587389011","5.391714996","9.322699","8.298019","11.2602880","14.53413","13.618055","17.42282","21.564541",
 "5.13907696","7.646236","5.985769","8.15168","10.486686","10.3600167","12.967633","15.7596119","4.34066373","6.1131549210",
 "6.56149","6.828120","6.746187","6.76651","7.4340380","7.9024681","7.88101","7.639878","7.726380","9.394197",
 "5.9993020","7.899435","9.78855","9.752368","11.81381","13.9996055","4.1771281","5.69486745","6.21726","6.634126",
 "6.75885","7.09243","7.11938","7.36050","7.45890","8.336839","7.576234","8.993820","5.7863558","7.343918",
 "8.608389","9.009808","10.451236","12.1298437","3.89390572743","5.2116646","5.5769","5.5386","[5.4702]","5.52475",
 "5.58187","5.643722","5.670385","6.14980","5.8638","5.939061","6.0215","6.1077","6.184402","6.254160",
 "5.425871","6.825070","7.549571","7.86403","7.83352","8.43823","8.96702","8.95883","9.225554","10.437504",
 "6.1082873","7.4166799","7.285516","8.418070","9.31751","10.74850","4.0727411","5.2784239","5.380235","6.30670",
 "[5.89]","6.19405","6.265608","6.02576","5.97381","5.992241","6.19785","6.281878","6.36840","[6.50]",
 "[6.58]","6.62621","4.96","(6.02)","(6.8)","[7.8]","[7.7]","[7.6]"
];
export const legacyIonization=Object.freeze(Object.fromEntries([13.598,24.587,5.392,9.323,8.298,11.260,14.534,13.618,17.423,21.565,5.139,7.646,5.986,8.152,10.487,10.360,12.968,15.760,4.341,6.113,6.561,6.828,6.746,6.767,7.434,7.902,7.881,7.640,7.726,9.394,5.999,7.900,9.815,9.752,11.814,14.000].map((v,i)=>[i+1,v])));
export const nistIonization=Object.freeze(Object.fromEntries(raw.map((s,i)=>{
 const kind=s.startsWith("[")?"semiempirical":s.startsWith("(")?"theoretical":"unmarked";
 const literal=s.replace(/[()[\]]/g,"");
 return [i+1,Object.freeze({z:i+1,sourceValue:s,literal,value:Number(literal),kind})];
})));
export const firstIonization=Object.freeze(Object.fromEntries(Object.entries(nistIonization).map(([z,r])=>[z,r.value])));
export function ionizationRecord(z){return Number.isInteger(z)?nistIonization[z]??null:null}
export function ionizationMark(z){const k=ionizationRecord(z)?.kind;return k==="theoretical"?"△":k==="semiempirical"?"◇":""}
export function ionizationStatus(z){const r=ionizationRecord(z);return !r?"今回のNIST一覧に値なし":r.kind==="theoretical"?"理論値等（NIST丸括弧）":r.kind==="semiempirical"?"半経験的推定値（NIST角括弧）":"NIST評価資料値（無印）";}
export function ionizationDisplay(z,unit=true){
 const r=ionizationRecord(z);if(!r)return ionizationStatus(z);
 // At most 3 decimals; do not invent trailing precision for coarser estimates.
 const n=r.value.toFixed(Math.min(3,(r.literal.split(".")[1]||"").length));
 return n+(unit?" eV":"")+ionizationMark(z);
}
export function ionizationChanges(){return Object.keys(legacyIonization).map(Number).map(z=>({z,previous:legacyIonization[z],current:Number(ionizationRecord(z).value.toFixed(3)),source:ionizationRecord(z).sourceValue})).filter(r=>r.previous!==r.current);}
