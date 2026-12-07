import {byZ} from "./elements.js";
import {properties} from "./atlas-data.js";
export const labCatalog=[
["atom","原子ビルダー","陽子の数で元素が変わる！","炭素と酸素の原子の違いは？","◎"],
["molecule","分子ビルダー","原子の数と分子の形","水分子には何個の原子がある？","●"],
["temperature","温度シミュレーター","固体・液体・気体の変化","常温で液体の元素はどれ？","♨"],
["density","重さくらべ","同じ体積の金属の質量比較","金とアルミニウムではどちらが重い？","▣"],
["flame","炎色反応ラボ","金属元素の炎の色を観察","ナトリウムの炎色は何色？","♢"],
["spectrum","元素スペクトル","元素ごとの光の線を比較","水素とネオンの光の線はどう違う？","▥"],
["crystal","結晶構造ラボ","原子・イオンの並び方","同じ炭素でも、なぜ性質が違う？","⬡"]
].map(([id,title,sub,question,icon])=>({id,title,sub,question,icon}));
export const labIds=labCatalog.map(x=>x.id);
export const labIsotopes={1:[1,2,3],2:[3,4],6:[12,13,14],7:[14,15],8:[16,17,18],11:[23],13:[27],17:[35,37],26:[54,56,57,58],29:[63,65],79:[197]};
export function labAtom(z,a=null){if(!Number.isInteger(z)||!Object.hasOwn(byZ,z))return null;const valid=labIsotopes[z]?.includes(a);return {z,element:byZ[z],protons:z,electrons:z,neutrons:valid?a-z:null,massNumber:valid?a:null,radioactive:valid&&(z===1&&a===3||z===6&&a===14),shells:properties[z]?.shells||[]}}
export const labMolecules=[
["water","水","H₂O",{H:2,O:1},"折れ線形","水素原子2個と酸素原子1個。結合角は約104.5°。",[["O",160,83],["H",91,137],["H",229,137]],[[0,1,1],[0,2,1]]],
["hydrogen","水素分子","H₂",{H:2},"直線形","水素原子2個が結合した分子。",[["H",113,105],["H",207,105]],[[0,1,1]]],
["oxygen","酸素分子","O₂",{O:2},"直線形","酸素原子2個からなる分子。呼吸に関わる酸素の単体の一つ。",[["O",109,105],["O",211,105]],[[0,1,2]]],
["nitrogen","窒素分子","N₂",{N:2},"直線形","窒素原子2個。空気の大部分を占める。",[["N",109,105],["N",211,105]],[[0,1,3]]],
["carbon-dioxide","二酸化炭素","CO₂",{C:1,O:2},"直線形","炭素原子1個と酸素原子2個が一直線に並ぶ。",[["O",70,105],["C",160,105],["O",250,105]],[[0,1,2],[1,2,2]]],
["ammonia","アンモニア","NH₃",{N:1,H:3},"三角すい形","窒素原子1個と水素原子3個。立体的な三角すい形。",[["N",160,79],["H",79,141],["H",241,141],["H",160,167]],[[0,1,1],[0,2,1],[0,3,1]]],
["methane","メタン","CH₄",{C:1,H:4},"正四面体形","炭素原子1個と水素原子4個。立体的な正四面体形。",[["C",160,105],["H",160,30],["H",78,145],["H",242,145],["H",160,178]],[[0,1,1],[0,2,1],[0,3,1],[0,4,1]]],
["ozone","オゾン","O₃",{O:3},"折れ線形","酸素原子3個。結合は単純な1本・2本に固定されないので、ここでは結合の位置だけを表す。",[["O",160,75],["O",80,125],["O",240,125]],[[0,1,1],[0,2,1]]]
].map(([id,name,formula,counts,geometry,note,atoms,bonds])=>({id,name,formula,counts,geometry,note,atoms,bonds}));
export const labMoleculeKeys=["H","C","N","O"];
export function labMoleculeMatch(c){return labMolecules.find(m=>labMoleculeKeys.every(k=>(c[k]||0)===(m.counts[k]||0)))||null}
export const labPhaseIds=[1,7,8,10,13,26,29,31,35,79,80];
export function labPhase(z,t){if(!labPhaseIds.includes(z)||!Number.isFinite(t)||t< -273.15)return null;const p=properties[z],melting=p.melting-273.15,boiling=p.boiling-273.15;return {melting,boiling,temp:t,state:Math.abs(t-melting)<.051?"融点付近（固体・液体）":Math.abs(t-boiling)<.051?"沸点付近（液体・気体）":t<melting?"固体":t<boiling?"液体":"気体"}}
export function labTempBounds(z){const p=labPhase(z,20);return p?{min:Math.min(20,Math.max(-273,Math.floor((p.melting-50)/10)*10)),max:Math.max(20,Math.ceil((p.boiling+50)/10)*10)}:null}
export const labDensityIds=[13,26,29,47,74,79];
export function labMass(z,volume){const density=properties[z]?.density;return labDensityIds.includes(z)&&Number.isFinite(volume)&&volume>0&&Number.isFinite(density)?{density,volume,grams:density*volume}:null}
export const labFlames=[[3,"Li⁺","#ff5379","赤〜深紅色"],[11,"Na⁺","#ffc94b","黄色"],[19,"K⁺","#ce9bf5","淡い紫色"],[20,"Ca²⁺","#ff8958","橙赤色"],[38,"Sr²⁺","#f24e59","赤色"],[56,"Ba²⁺","#b9df6a","淡い黄緑色"],[29,"Cu²⁺","#54dfbf","青緑色"]].map(([z,ion,color,label])=>({z,ion,color,label}));
export const labSpectra=[
[1,[410.17,434.05,486.13,656.28],"hydrogen"],[2,[402.62,447.15,471.31,492.19,501.57,587.56,667.82,706.52],"helium"],[10,[540.06,585.25,588.19,594.48,603,607.43,614.31,621.73,626.65,633.44,638.30,640.22,650.65,659.90,692.95,703.24],"neon"],[11,[568.26,568.82,588.995,589.592,615.42,616.07],"sodium"],[80,[404.66,435.83,546.07,576.96,579.07],"mercury"]
].map(([z,lines,source])=>({z,lines,source}));
export function labWavelengthColor(nm){if(nm<380||nm>780)return "#aab8c8";let r=0,g=0,b=0;if(nm<440){r=(440-nm)/60;b=1}else if(nm<490){g=(nm-440)/50;b=1}else if(nm<510){g=1;b=(510-nm)/20}else if(nm<580){r=(nm-510)/70;g=1}else if(nm<645){r=1;g=(645-nm)/65}else r=1;return "#"+[r,g,b].map(x=>Math.round(255*Math.pow(Math.max(0,x),.75)).toString(16).padStart(2,"0")).join("")}
export const labCrystals=[
["diamond","ダイヤモンド","C","炭素原子が4つの隣の炭素原子と立体的に結合する三次元の網目構造。","局所的な正四面体配位",6],
["graphite","黒鉛","C","炭素原子の六角形の網目が層状に重なる。層どうしは比較的ずれやすい。","六角形の網目と層",6],
["salt","塩化ナトリウム","NaCl","Na⁺とCl⁻が規則正しく交互に並ぶイオン結晶。食塩はナトリウム単体ではない。","結晶格子の断面",11],
["iron","鉄（α鉄）","Fe","常温・常圧の純鉄の代表的な構造。立方体の頂点と中心に原子がある。","体心立方格子",26],
["copper","銅","Cu","立方体の頂点と各面の中心に原子がある。","面心立方格子",29]
].map(([id,name,formula,description,type,element])=>({id,name,formula,description,type,element}));
export function newLabState(){return {atomZ:6,atomA:12,moleculeCounts:{H:0,C:0,N:0,O:0},tempZ:31,temp:20,densityA:13,densityB:79,volume:10,flameZ:11,spectrumA:1,spectrumB:10,crystal:"diamond"}}
const labClamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export function applyLabAction(s,action,value){const n=Number(value);switch(action){
case "atom":return Number.isInteger(n)&&Object.hasOwn(byZ,n)?{...s,atomZ:n,atomA:labIsotopes[n]?.[0]??null}:s;
case "isotope":return labIsotopes[s.atomZ]?.includes(n)?{...s,atomA:n}:s;
case "mol-add":case "mol-remove":return labMoleculeKeys.includes(value)?{...s,moleculeCounts:{...s.moleculeCounts,[value]:labClamp((s.moleculeCounts[value]||0)+(action==="mol-add"?1:-1),0,5)}}:s;
case "mol-reset":return {...s,moleculeCounts:{H:0,C:0,N:0,O:0}};
case "mol-example":{const m=labMolecules.find(x=>x.id===value);return m?{...s,moleculeCounts:Object.fromEntries(labMoleculeKeys.map(k=>[k,m.counts[k]||0]))}:s}
case "temp-element":return labPhaseIds.includes(n)?{...s,tempZ:n,temp:20}:s;
case "temperature":{const b=labTempBounds(s.tempZ);return Number.isFinite(n)&&b?{...s,temp:labClamp(n,b.min,b.max)}:s}
case "density-a":case "density-b":return labDensityIds.includes(n)?{...s,[action==="density-a"?"densityA":"densityB"]:n}:s;
case "volume":return Number.isFinite(n)?{...s,volume:labClamp(n,1,100)}:s;
case "flame":return labFlames.some(x=>x.z===n)?{...s,flameZ:n}:s;
case "spectrum-a":case "spectrum-b":return labSpectra.some(x=>x.z===n)?{...s,[action==="spectrum-a"?"spectrumA":"spectrumB"]:n}:s;
case "crystal":return labCrystals.some(x=>x.id===value)?{...s,crystal:value}:s;
default:return s}}
