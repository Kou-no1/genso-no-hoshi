import {readFile,writeFile,mkdir,copyFile,rm,lstat} from "node:fs/promises";
import {dirname,resolve,relative} from "node:path";
import {fileURLToPath} from "node:url";
import {createHash} from "node:crypto";
import assert from "node:assert/strict";
import {hubGroups} from "../src/lab-hub.js";
import {testVisualAudit} from "../src/classroom-test-visual.js";
import {observationPairs,observationReviewRows} from "../src/classroom-observation.js";
import {researchWorksheetSpecs,researchPhotoIds} from "../src/classroom-research.js";
import {notebookId,notebookSpecs} from "../src/passport-notebook.js";
import {worksheetSpecs} from "../src/worksheet-visual.js";
import {reviewQuestions,reviewTopics,worksheetQuestions} from "../src/chemistry-review.js";
import {geometrySources,structures,bondingTypes,geometryQuestions} from "../src/molecular-geometry.js";
import {electroSources,phValues,phModel,transferSteps,cellModel,splitModel} from "../src/electrochemistry.js";
import {advancedSources,ionExamples,ionModel,electrolyteExamples,electrolyteAmounts,electrolyteModel,acidAmounts,neutralizationModel,moleExamples,moleAmounts,moleModel,stoichIds,stoichAmounts,stoichModel} from "../src/advanced-chemistry.js";
import {courseLevels,curriculumSources} from "../src/grade-course.js";
import {phaseIds,phaseModel,waterAmounts,sugarAmounts,solutionModel} from "../src/particle-model.js";
import {trainingQuestions} from "../src/reaction-training.js";
import {reactions,reactionResult} from "../src/reaction.js";
import {elements,byZ,families,rows} from "../src/elements.js";
import {classKinds} from "../src/classroom-engine.js";
import {properties,research} from "../src/atlas-data.js";
import {extraResearch} from "../src/research-extra.js";
import {standardWeight,atomicWeightSource} from "../src/atomic-weights.js";
import {metricValue,propertyReference} from "../src/compare.js";
import {questionFor} from "../src/study.js";
import {towerFloors} from "../src/tower-data.js";
import {fieldWorlds} from "../src/field-data.js";
import {labCatalog,labMolecules,labFlames,labSpectra,labCrystals,labPhaseIds,labDensityIds,labIsotopes} from "../src/lab-engine.js";
import {verifiedPhotos} from "../src/verified-photos.js";
import {specimenRooms,specimenIds,specimenPresets} from "../src/specimen-gallery.js";
import {photoDetectiveCases} from "../src/photo-detective.js";
import {everydayRooms,everydaySources,everydayElementIds,everydayUses} from "../src/everyday-museum.js";
import {everydayMissionCases,everydayMissionReviewRows,everydayFormCases,everydayFormReviewRows} from "../src/everyday-mission.js";
import {everydayDiagrams} from "../src/everyday-diagrams.js";
import {everydayArt,everydayArtFor,everydayArtProvenance} from "../src/everyday-art.js";
import {discoveryEvents,discoveryCheckedAt} from "../src/discovery-museum.js";
import {spectrumCases,spectrumCandidates} from "../src/spectrum-detective.js";
import {predictionCases,predictionCheckedAt} from "../src/prediction-lab.js";
import {trendMetrics,trendValue,trendStatus,trendSources,trendCheckedAt,trendShells} from "../src/periodic-trends.js";
import {atlasEvidence,atlasEvidenceSummary,evidencePhotoReviewRows,evidenceCatalogSelection} from "../src/atlas-evidence.js";
import {archiveElements,archiveFacts,archiveReviewRows} from "../src/evidence-archive.js";
import {specimenCandidates} from "../src/specimen-candidates.js";
import {supplementalPhotos} from "../src/verified-photos.js";
import {nistIonization,nistIonizationSource,ionizationChanges,legacyIonization,ionizationStatus,ionizationDisplay} from "../src/nist-ionization.js";
import {ionConfigurationCases,ionConfigurationModel,ionConfigurationSources} from "../src/ion-configuration.js";
import {neutralAtomIds} from "../src/atom-three.js";
import {ionicCases,covalentCases,metallicCases,propertyCases,bondSources} from "../src/bond-lab.js";
import {crystalExhibits,crystalModel,crystalSources} from "../src/crystal-museum.js";
import {densityCases,densityStages,densityModel,densityQuestion,densitySources} from "../src/crystal-density.js";
import {packingCases,packingStages,packingModel,packingQuestion,packingSource} from "../src/crystal-packing.js";
import {highStudyPaths} from "../src/high-school-study.js";
import {workbookSpecs,workbookItem} from "../src/crystal-workbook.js";
import {generatedFieldArt,generatedSceneArt} from "../src/field-art.js";

const root=fileURLToPath(new URL("../",import.meta.url)),dest=resolve(root,"release-output"),site=resolve(dest,"site"),review=resolve(dest,"review");
const read=p=>readFile(resolve(root,p),"utf8");
const pkg=JSON.parse(await read("package.json")),worker=await read("sw.js");
const shell=JSON.parse(worker.match(/const SHELL=(\[.*?\]);/)[1]);
const threeLock=JSON.parse(await read("vendor/three/vendor-lock.json"));assert.equal(threeLock.version,"0.180.0");assert.equal(threeLock.license,"MIT");
for(const [name,entry] of Object.entries(threeLock.files)){const path="vendor/three/"+name,bytes=await readFile(resolve(root,path));assert.ok(shell.includes("./"+path));assert.equal(createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex"),entry.gitBlobSha,"upstream Three.js blob "+name);}
assert.ok(shell.includes("./src/manabitane-3d.js")&&shell.includes("./src/molecule-three.js")&&shell.includes("./src/crystal-three.js")&&shell.includes("./src/crystal-section.js")&&shell.includes("./src/atom-three.js"));
const heroRegistered=(await read("src/hero-registry.js")).includes("export const heroMediaRegistered=true;");
const heroExpected=JSON.parse(await read("assets/hero/expected-manifest.json"));for(const f of heroExpected.files){assert.equal(shell.includes("./"+f.path),heroRegistered);if(heroRegistered){const b=await readFile(resolve(root,f.path));assert.equal(b.length,f.bytes);assert.equal(createHash("sha256").update(b).digest("hex"),f.sha256);}}
assert.match(worker,new RegExp("genso-shell-"+pkg.version.replaceAll(".","\\.")));
const paths=[...new Set(shell.map(p=>p.replace(/^\.\//,"")).map(p=>p.endsWith("/")?p+"index.html":p||"index.html")),"sw.js",".nojekyll","docs/content-policy.md","docs/field-art.md"];
const files=[...new Set(paths)].sort();
assert.ok(files.includes("index.html")&&files.includes("guide/index.html"));
const allResearch={...research,...extraResearch};
const groups=Object.fromEntries(families.map(([id,name])=>[id,name]));
const source=z=>"https://pubchem.ncbi.nlm.nih.gov/element/"+z+" ; https://ciaaw.org/abridged-atomic-weights.htm";
const elementRows=elements.map(e=>{
 const p=properties[e.z],r=allResearch[e.z],w=standardWeight(e.z),photo=verifiedPhotos[e.z];
 assert.ok((e.note?.[0]||r.headline)&&r.uses&&r.observation&&r.history, 'missing learning content '+e.z);
 assert.ok(p.shells.reduce((s,n)=>s+n,0)===e.z);
 return [e.z,e.symbol,e.name,e.en,e.period,e.group??"系列",groups[e.family],e.state,e.radioactive?"なし":"あり",w?.value??"",w?.uncertainty??"",w?"":p.mass,metricValue(e.z,"melting")??"",metricValue(e.z,"boiling")??"",metricValue(e.z,"density")??"",...["melting","boiling","density"].map(k=>propertyReference(e.z,k).status),p.melting??"",p.boiling??"",p.density??"",p.configuration,p.shells.join("・"),e.note?.[0]??r.headline,e.note?.[1]??r.observation,r.uses,r.observation,r.history,photo?.caption??"",photo?.page??"",photo?.license??"",source(e.z),"未レビュー","",""];
});
assert.equal(elementRows.length,118);
assert.deepEqual(rows.flat().filter(Number.isInteger).sort((a,b)=>a-b),elements.map(e=>e.z));
assert.equal(elements.filter(e=>standardWeight(e.z)).length,84);
const qs=[],add=(type,id,route,prompt,options,correct,explanation,ref)=>{
 assert.equal(options.length,4,type+" "+id+" options");
 assert.equal(new Set(options).size,4,type+" "+id+" uniqueness");
 assert.equal(options.filter(x=>x===correct).length,1,type+" "+id+" answer");
 assert.ok(prompt&&explanation&&ref);
 qs.push([type,id,route,prompt,...options,correct,explanation,ref,"未レビュー","",""]);
};
for(const e of elements)for(let stage=2;stage<=5;stage++){
 const q=questionFor(e.z,stage);add("研究",q.id,"#study/"+e.z+"/"+stage,q.prompt,q.options,q.correct,q.explanation,source(e.z));
}
for(const floor of towerFloors)for(const q of floor.questions)add("研究塔",q.id,"#tower-floor/"+floor.floor,q.prompt,q.options,q.correct,q.explanation,q.route);
for(const w of fieldWorlds)for(const m of w.missions){
 const name=z=>byZ[z].name+" "+byZ[z].symbol;
 add("探検",m.id,"#investigate/"+m.id,m.label+"｜"+m.clues.join("｜"),m.choices.map(name),name(m.z),m.explanation,source(m.z));
}
assert.equal(qs.length,627);assert.equal(new Set(qs.map(q=>q[0]+":"+q[1])).size,627);
const labs=[
 ["原子", "同位体の収録質量数", JSON.stringify(labIsotopes),"中性原子・既知の例のみ"],
 ...labMolecules.map(m=>["分子",m.name,m.formula+" / "+m.geometry,m.note]),
 ...labPhaseIds.map(z=>["状態変化",byZ[z].name,"融点・沸点（℃）："+metricValue(z,"melting")+" / "+metricValue(z,"boiling"),"常圧付近の平衡モデル"]),
 ...labDensityIds.map(z=>["密度",byZ[z].name,String(metricValue(z,"density"))+" g/cm³","同体積・常温付近の純金属の参考値"]),
 ...labFlames.map(f=>["炎色",byZ[f.z].name,f.label,"RSCの代表色。画面の色は模式的"]),
 ...labSpectra.map(p=>["発光線",byZ[p.z].name,p.lines.join(" / ")+" nm","NISTの代表発光線。強度は非再現"]),
 ...labCrystals.map(c=>["結晶",c.name,c.type,c.description])
];
const csvCell=v=>{let s=String(v??"");if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
const csv=(header,data)=>"\uFEFF"+[header,...data].map(row=>row.map(csvCell).join(",")).join("\r\n")+"\r\n";
await rm(dest,{recursive:true,force:true});await mkdir(site,{recursive:true});await mkdir(review,{recursive:true});
const manifest=[];
for(const p of files){
 assert.ok(p&&!p.startsWith("/")&&!p.split("/").includes(".."),"unsafe path "+p);
 const src=resolve(root,p),target=resolve(site,p);assert.ok(relative(root,src)!=="");
 const meta=await lstat(src);assert.ok(meta.isFile()&&!meta.isSymbolicLink(),"not a regular file "+p);
 const bytes=await readFile(src);await mkdir(dirname(target),{recursive:true});await copyFile(src,target);
 manifest.push({path:p,bytes:bytes.length,sha256:createHash("sha256").update(bytes).digest("hex")});
}
const set=new Set(files);
for(const p of files.filter(p=>p.endsWith(".js")&&p.startsWith("src/"))){
 const code=await read(p);
 for(const match of code.matchAll(/^import\s+.*?\s+from\s+["'](\.\/[^"']+)["'];/gm)){
  assert.ok(set.has(relative(root,resolve(root,dirname(p),match[1])).replaceAll("\\","/")),"missing runtime import "+p+" "+match[1]);
 }
}
for(const p of Object.values(verifiedPhotos))assert.ok(set.has(p.local.slice(2)));
for(const p of [...Object.values(generatedFieldArt),...Object.values(generatedSceneArt)])assert.ok(set.has(p.path.slice(2)));
await writeFile(resolve(review,"01-elements.csv"),csv(["原子番号","記号","元素名","英名","周期","族","分類","常温付近の状態","安定同位体","標準原子量2024簡約値","不確かさ","代表同位体原子質量u","融点℃比較対象値","沸点℃比較対象値","密度g/cm3比較対象値","融点の扱い","沸点の扱い","密度の扱い","原資料融点K","原資料沸点K","原資料密度g/cm3","電子配置","電子殻","見出し","冒頭解説","用途","観察","歴史","写真キャプション","写真出典","画像ライセンス","参考資料","レビュー状況","修正案","確認した出典"],elementRows));
await writeFile(resolve(review,"02-questions.csv"),csv(["種類","問題ID","アプリ内ルート","問題・観察資料","選択肢1","選択肢2","選択肢3","選択肢4","正解","解説","参考資料・ルート","レビュー状況","修正案","確認した出典"],qs));
await writeFile(resolve(review,"03-laboratory.csv"),csv(["領域","題材","表示値・構造","説明","レビュー状況","修正案","確認した出典"],labs.map(r=>[...r,"未レビュー","",""])));
const reactionReview=reactions.map(r=>{assert.ok(reactionResult(r,r.answer)?.minimal,r.id);return [r.id,r.title,r.level,r.left.join(" + "),r.right.join(" + "),r.answer.join(":"),r.hint,r.note,r.source,"未レビュー","",""]});
await writeFile(resolve(review,"04-reactions.csv"),csv(["ID","題材","段階","反応前","反応後","最小係数","ヒント","説明・モデル限界","参考","レビュー状況","修正案","確認した出典"],reactionReview));
const trainingReview=trainingQuestions.map(q=>{assert.equal(q.options.length,4,q.id);assert.equal(new Set(q.options).size,4,q.id);assert.ok(q.options.includes(q.correct),q.id);return [q.id,q.reactionId,q.level,q.kind,q.prompt,q.equation||"",...q.options,q.correct,q.explanation,q.source,"未レビュー","",""]});
assert.equal(trainingReview.length,60);await writeFile(resolve(review,"05-reaction-training.csv"),csv(["ID","反応ID","段階","形式","問題","式","選択肢1","選択肢2","選択肢3","選択肢4","正解","解説","参考","レビュー状況","修正案","確認した出典"],trainingReview));
const courseReview=courseLevels.flatMap(c=>c.tasks.map(([id,title,detail,route],index)=>[c.id,c.label,c.theme,c.id+"-"+id,title,detail,route,index+1,index?c.id+"-"+c.tasks[index-1][0]:"",c.tasks[index+1]?c.id+"-"+c.tasks[index+1][0]:"",c.pending||"",index<c.coreTaskCount?"recommended":"optional-museum",curriculumSources[c.id.startsWith("e")?0:c.id.startsWith("j")?1:2],"未レビュー"]));
await writeFile(resolve(review,"06-grade-course.csv"),csv(["学年ID","学年","単元","安定タスクID","題材","学習目標・説明","ルート","順序","前の題材","次の題材","未実装","対応状況","参考資料","レビュー状況"],courseReview));
const particleReview=[...phaseIds.map(id=>{const m=phaseModel(id);assert.equal(m.points.length,12);return ["三態",id,m.label,m.count,m.relativeMass,m.motion,m.note,"未レビュー"]}),...waterAmounts.flatMap(w=>sugarAmounts.map(s=>{const m=solutionModel(w,s,true);assert.equal(m.total,w+s);return ["溶解",w+"g+"+s+"g","砂糖",s,m.total,m.concentration.toFixed(2)+"%","砂糖全量溶解の質量モデル","未レビュー"]}))];
await writeFile(resolve(review,"07-particle-models.csv"),csv(["領域","ID","対象","モデル個数","相対質量または全質量g","動きまたは質量濃度","説明","レビュー状況"],particleReview));
const advancedReview=[
 ...ionExamples.flatMap(e=>Array.from({length:7},(_,i)=>{const m=ionModel(e.id,i-3);assert.equal(m.z-m.electrons,m.charge);return ["イオン",e.id+":"+m.electrons,m.label,"陽子 "+m.z+"、電子 "+m.electrons,"電荷 "+m.charge,advancedSources.ions,"未レビュー"]})),
 ...electrolyteExamples.flatMap(e=>electrolyteAmounts.map(n=>{const m=electrolyteModel(e.id,n);assert.equal(m.netCharge,0);return ["溶解",e.id+":"+n,m.equation,n+"組",m.particles.map(p=>p.label+" "+p.count).join("、"),advancedSources.electrolytes,"未レビュー"]})),
 ...acidAmounts.flatMap(h=>acidAmounts.map(oh=>{const m=neutralizationModel(h,oh);assert.equal(m.netChargeBefore,m.netChargeAfter);return ["中和",h+":"+oh,"H⁺ + OH⁻ → H₂O",h+" : "+oh,"水 "+m.water+"、H⁺ "+m.leftH+"、OH⁻ "+m.leftOH,advancedSources.acid,"未レビュー"]})),
 ...moleExamples.flatMap(e=>moleAmounts.map(n=>{const m=moleModel(e.id,n);return ["物質量",e.id+":"+n,e.formula,n+" mol",m.mass+" g / "+m.entities+" "+m.entity,advancedSources.mole,"未レビュー"]})),
 ...stoichIds.flatMap(id=>stoichAmounts.flatMap(a=>stoichAmounts.map(b=>{const m=stoichModel(id,a,b);assert.ok(m.limiting.length);return ["反応量",id+":"+a+":"+b,id,a+" : "+b,m.products.map(p=>p.symbol+" "+p.amount+" mol").join("、"),advancedSources.stoich,"未レビュー"]})))
];assert.equal(advancedReview.length,178);
await writeFile(resolve(review,"08-advanced-chemistry.csv"),csv(["領域","ID","対象","条件","結果","参考","レビュー状況"],advancedReview));
const electroReview=[...phValues.map(n=>{const m=phModel(n);return ["pH",n,m.kind,m.btb,m.hydrogen,m.hydroxide,electroSources.ph+" ; "+electroSources.indicator,"未レビュー"]}),...transferSteps.map(n=>{const m=cellModel(n);return ["電池",n,"Zn/Cu",m.electrons,m.zincAtoms+m.zincIons,m.copperAtoms+m.copperIons,electroSources.cell,"未レビュー"]}),...transferSteps.map(n=>{const m=splitModel(n);return ["電気分解",n,"H2O",m.water,m.hydrogen,m.oxygen,electroSources.electrolysis,"未レビュー"]})];
assert.equal(electroReview.length,17);
await writeFile(resolve(review,"09-electrochemistry.csv"),csv(["領域","条件","対象・性質","結果1","結果2","結果3","参考","レビュー状況"],electroReview));
const geometryReview=structures.map(m=>[m.id,m.name,m.formula,m.shape,m.angle??"該当なし",m.polarity,m.atoms.map(a=>a.symbol+"("+[a.x,a.y,a.z].map(x=>x.toFixed(5)).join(" ")+")").join(" ; "),m.bonds.map(b=>b.join(":")).join(" ; "),m.note,geometrySources.shape,"未レビュー"]);
assert.equal(geometryReview.length,8);
await writeFile(resolve(review,"10-molecular-geometry.csv"),csv(["ID","名称","化学式","形","結合角","極性","理想座標","結合","説明","参考","レビュー状況"],geometryReview));
const bondingReview=bondingTypes.map(t=>[t.id,t.label,t.example,t.description,t.link,geometrySources[t.id==="metallic"?"solid":t.id],"未レビュー"]);
await writeFile(resolve(review,"11-bonding.csv"),csv(["ID","結合の種類","例","説明","関連ルート","参考","レビュー状況"],bondingReview));
await writeFile(resolve(review,"12-geometry-questions.csv"),csv(["ID","問題","選択肢1","選択肢2","選択肢3","正解","解説","レビュー状況"],geometryQuestions.map(q=>[q.id,q.prompt,...q.options,q.options[q.correct],q.explain,"未レビュー"])));
const crossReview=reviewQuestions.map(q=>[q.id,reviewTopics.find(t=>t.id===q.topic).label,q.prompt,...q.options,q.answer,q.explain,worksheetQuestions.some(x=>x.id===q.id)?"無料印刷見本":"画面内","未レビュー"]);
assert.equal(crossReview.length,40);
await writeFile(resolve(review,"13-cross-chemistry-review.csv"),csv(["ID","分野","問題","選択肢1","選択肢2","選択肢3","正答","解説","用途","レビュー状況"],crossReview));
assert.equal(hubGroups.flatMap(g=>g.items).length,17);
await writeFile(resolve(review,"14-visual-worksheet.csv"),csv(["worksheetId","questionId","認知操作（仮）","対応モード","記入内容","レビュー"],worksheetSpecs.map(s=>[s.worksheetId,s.questionId,s.operation,s.route,s.writing,s.review])));
await writeFile(resolve(review,"15-observation-notebook.csv"),csv(["worksheetId","lessonId","認知操作（仮）","対応モード","元素番号","記入内容","レビュー状態"],notebookSpecs.map(s=>[notebookId,s.id,s.operation,s.route,s.elements.join(" ; "),s.writing,"未レビュー"])));
await writeFile(resolve(review,"16-classroom-research-visual.csv"),csv(["worksheetId","lessonId","元素番号","認知操作（仮）","対応モード","図版","記入内容","写真出典","写真ライセンス","レビュー"],researchWorksheetSpecs.map(s=>[s.worksheetId,s.lessonId,s.z,s.operation,s.route,s.visual,s.writing,s.photoSource,s.license,s.review])));
await writeFile(resolve(review,"17-classroom-test-visual.csv"),csv(["ID","段階","関連学習","問題図版","問題側の判断理由","解答図版","解答側の判断理由","レビュー状況"],testVisualAudit.map(s=>[s.id,s.tier,s.route,s.questionVisual,s.questionReason,s.answerVisual,s.answerReason,s.review])));
await writeFile(resolve(review,"18-everyday-elements.csv"),csv(["テーマ","部位ID","部位","元素番号","存在する形","役割","参照URL","レビュー"],everydayRooms.flatMap(r=>r.parts.map(p=>[r.title,r.id+"/"+p.id,p.title,p.zs.join("・"),p.form,p.role,p.source.map(k=>everydaySources[k].url).join(" / "),"資料参照・専門家レビュー前"]))));
await writeFile(resolve(review,"19-everyday-diagrams.csv"),csv(["テーマID","部位ID","x%","y%","模式図注記","レビュー"],Object.entries(everydayDiagrams).flatMap(([id,d])=>d.regions.map(p=>[id,p.id,p.x,p.y,d.caption,"学習用概念図・目視レビュー前"]))));
for(const [id,a] of Object.entries(everydayArt)){assert.ok(everydayArtFor(id));assert.ok(set.has(a.path.slice(2)));}
await writeFile(resolve(review,"20-everyday-art.csv"),csv(["テーマID","画像パス","来歴区分","生成ID","回収原画名","幅","高さ","SHA256","レビュー"],Object.values(everydayArt).map(a=>[a.id,a.path,everydayArtProvenance(a),a.generationId||"",a.recoveredOriginal?.filename||"",a.width,a.height,a.sha256,a.review])));
await writeFile(resolve(review,"21-discovery-history.csv"),csv(["ID","元素番号","表示時期","出来事の種類","観察・証拠","出典URL","確認日","レビュー"],discoveryEvents.map(e=>[e.id,e.z,e.date,e.type,e.evidence,e.sources.map(s=>s[1]).join(" / "),discoveryCheckedAt,"公開資料照合・専門家レビュー前"])));
await writeFile(resolve(review,"22-spectrum-detective.csv"),csv(["ID","元素番号","候補数","波長（nm）","モデル・レビュー"],spectrumCases.map(c=>[c.id,c.z,spectrumCandidates.length,labSpectra.find(s=>s.z===c.z).lines.join(" / "),"既存NIST代表線の完全一致モデル・専門家レビュー前"])));
await writeFile(resolve(review,"23-periodic-prediction.csv"),csv(["ID","元素番号","参照元素","原子量の範囲","歴史的予測","発見の説明","参照URL","確認日","レビュー"],predictionCases.map(c=>[c.id,c.z,c.neighbors.join(" / "),c.ranges.map(r=>r.join("–")).join(" / "),c.historical,c.result,c.source.join(" / "),predictionCheckedAt,"RSC公開資料照合・専門家レビュー前"])));
await writeFile(resolve(review,"24-periodic-trends.csv"),csv(["元素番号","記号","性質","値","単位","収録状態","出典","確認日","レビュー"],elements.flatMap(e=>Object.entries(trendMetrics).map(([key,m])=>[e.z,e.symbol,m.label,trendValue(e.z,key)??"",m.unit,trendStatus(e.z,key),key==="radius"?trendSources.radius+" / "+trendSources.radiusTable:trendSources[key],trendCheckedAt,"資料照合・専門家レビュー前"]))));
await writeFile(resolve(review,"25-periodic-shells.csv"),csv(["元素番号","記号","電子殻ごとの個数","共有結合半径 pm","第1イオン化エネルギー eV","レビュー"],elements.filter(e=>trendShells(e.z)).map(e=>[e.z,e.symbol,trendShells(e.z).join(" / "),trendValue(e.z,"radius"),trendValue(e.z,"ion"),"既存図鑑・NIST ASD（イオン化エネルギー）、専門家レビュー前"])));
await writeFile(resolve(review,"26-ion-configurations.csv"),csv(["ID","元素番号","目標電荷","電子の増減","生成後電子数","電子殻ごとの個数","比較希ガス番号","物質例","出典","レビュー"],ionConfigurationCases.map(c=>{const m=ionConfigurationModel(c.id,-c.charge);assert.ok(m.correct);return [c.id,c.z,c.charge,m.delta,m.electrons,m.targetShells.join(" / "),c.reference,c.example,ionConfigurationSources.map(s=>s[1]).join(" / "),"公開教科書参照・専門家レビュー前"]})));
await writeFile(resolve(review,"27-bond-lab.csv"),csv(["分類","ID","代表例","確認内容","出典","レビュー"],[...ionicCases.map(c=>["イオン結合",c.id,c.formula,c.ratio.join(" : "),bondSources.ionic,"専門家レビュー前"]),...covalentCases.map(c=>["共有結合",c.id,c.formula,c.pairs+"共有電子対",bondSources.lewis,"専門家レビュー前"]),...metallicCases.map(c=>["金属結合",c.id,c.name,"定性的な電子の平均移動",bondSources.solid,"専門家レビュー前"]),...propertyCases.map(c=>["性質",c.id,c.name,c.explain,bondSources.solid,"専門家レビュー前"])]));
await writeFile(resolve(review,"28-crystal-museum.csv"),csv(["ID","物質","構造","表示範囲","表示サイト数","内部最近接配位数","重み付き計数","出典","レビュー"],crystalExhibits.flatMap(c=>[1,2].map(n=>{const m=crystalModel(c.id,n);return [c.id,c.name,c.kind,n,m.sites.length,c.coordination,m.count?JSON.stringify(m.count):"有限部分・単位格子でない",crystalSources[c.source],"幾何モデル・専門家レビュー前"]}))));
await writeFile(resolve(review,"29-crystal-density.csv"),csv(["題材","段階","設問","選択肢","正答","解説","出典","レビュー"],densityCases.flatMap(c=>densityStages.map(([stage])=>{const q=densityQuestion(c.id,stage);assert.equal(new Set(q.options).size,4);return [c.id,stage,q.prompt,q.options.join(" / "),q.options[q.correct],q.explain,Object.values(densitySources).join(" / "),"丸めた問題設定値・専門家レビュー前"]}))));
await writeFile(resolve(review,"30-crystal-packing.csv"),csv(["格子","段階","設問","選択肢","正答","解説","出典","レビュー"],packingCases.flatMap(c=>packingStages.map(([stage])=>{const q=packingQuestion(c.id,stage);assert.equal(new Set(q.options).size,4);return [c.id,stage,q.prompt,q.options.join(" / "),q.options[q.correct],q.explain,packingSource,"理想硬球モデル・専門家レビュー前"]}))));
await writeFile(resolve(review,"31-crystal-workbook.csv"),csv(["ID","段階","題材","設問","与条件","正答","解説","出典","レビュー"],workbookSpecs.map(s=>{const q=workbookItem(s);assert.ok(q.answer&&q.given&&q.explain);return [q.id,q.section,q.title,q.prompt,q.given,q.answer,q.explain,q.source,"既存計算モデル再利用・専門家レビュー前"]})));
await writeFile(resolve(review,"32-high-school-paths.csv"),csv(["ルート","順序","題材","アプリ内リンク","学習内容"],highStudyPaths.flatMap(g=>g.items.map(([title,route,note],i)=>[g.id,i+1,title,route,note]))));
await writeFile(resolve(review,"33-atlas-evidence.csv"),csv(["原子番号","記号","写真の登録状態","写真資料","共有結合半径","電気陰性度","第1イオン化エネルギー","確認日","レビュー"],elements.map(e=>{const a=atlasEvidence(e.z);return [e.z,e.symbol,a.photo?"登録済み":"未収録",a.photo?.page||"",...a.metrics.map(m=>m.text),trendCheckedAt,"資料の収録状態・専門家レビュー前"]})));
await writeFile(resolve(review,"34-nist-ionization.csv"),csv(["原子番号","記号","NIST原資料表記 eV","数値 eV","資料の区分","画面表示","旧PubChem採用値","確認日","NIST出典","レビュー"],elements.map(e=>{const r=nistIonization[e.z];return [e.z,e.symbol,r?.sourceValue||"",r?.value??"",ionizationStatus(e.z),ionizationDisplay(e.z),legacyIonization[e.z]??"",nistIonizationSource.checked,nistIonizationSource.url,"原資料表記の転記・専門家レビュー前"]})));
await writeFile(resolve(review,"35-ionization-differences.csv"),csv(["元素番号","記号","旧採用値 eV","NIST丸め値 eV","原資料表記"],ionizationChanges().map(r=>[r.z,elements.find(e=>e.z===r.z).symbol,r.previous,r.current,r.source])));
await writeFile(resolve(review,"36-specimen-candidates.csv"),csv(["原子番号","記号","原資料ファイル","説明","作者","ライセンス","元画像寸法","原資料URL","注意","確認日","採用状態"],specimenCandidates.map(c=>[c.z,elements.find(e=>e.z===c.z).symbol,c.file,c.caption,c.credit,c.licenseName,c.originalSize.join(" × "),c.page,c.note,c.checked,c.status])));
await writeFile(resolve(review,"37-photo-detective.csv"),csv(["ID","写真元素番号","設問","選択肢","正答","解説","資料の確認","出典","レビュー"],photoDetectiveCases.map(c=>[c.id,c.ids.join(" / "),c.prompt,c.options.join(" / "),c.options[c.answer],c.explain,c.source,c.ids.map(z=>verifiedPhotos[z].page).join(" / "),"写真資料確認・教育内容の専門家レビュー前"])));
await writeFile(resolve(review,"37-specimen-supplemental.csv"),csv(["原子番号","別標本写真","作者","ライセンス","出典","画像寸法","SHA256"],Object.values(supplementalPhotos).map(p=>[p.z,p.caption,p.credit,p.licenseName,p.page,p.renderedSize.join(" × "),p.sha256])));
await writeFile(resolve(review,"38-everyday-reverse.csv"),csv(["元素番号","テーマ","部位ID","部位","存在する形","参照URL"],everydayElementIds.flatMap(z=>everydayUses(z).map(({room,part})=>[z,room.title,room.id+"/"+part.id,part.title,part.form,part.source.map(k=>everydaySources[k].url).join(" / ")]))));
await writeFile(resolve(review,"39-everyday-missions.csv"),csv(["ID","テーマ","部位","選択肢","正答","存在する形","解説","参照URL"],everydayMissionReviewRows()));
await writeFile(resolve(review,"43-classroom-specimen-observation.csv"),csv(["worksheetId","lessonId","題材","元素番号","観察の視点","先生用考察例","対応ルート","写真出典","ライセンス","レビュー"],observationReviewRows()));
await writeFile(resolve(review,"42-photo-evidence-catalog.csv"),csv(["原子番号","記号","区分","写真種類","キャプション","ローカルファイル","著作者","追加帰属","ライセンス","ライセンスURL","原資料URL","表示画像寸法","バイト数","SHA-256","表示寸法の確認区分","レビュー"],evidencePhotoReviewRows()));
await writeFile(resolve(review,"41-everyday-forms.csv"),csv(["ID","テーマ","部位","選択肢","正答","存在する形","解説","参照URL","レビュー"],everydayFormReviewRows()));
await writeFile(resolve(review,"40-element-evidence-archive.csv"),csv(["原子番号","記号","元素名","展示区分","陽子数","写真状況","個別資料区分","資料時点","個別解説","元素資料URL","個別出典URL","資料照合日"],archiveReviewRows()));
const summary={archiveElements:archiveElements.length,archiveIndividualFacts:Object.keys(archiveFacts).length,everydayMissions:everydayMissionCases.length,everydayFormMissions:everydayFormCases.length,everydayTotalMissions:everydayMissionCases.length+everydayFormCases.length,everydayReverseElements:everydayElementIds.length,everydayUseLinks:everydayElementIds.reduce((n,z)=>n+everydayUses(z).length,0),supplementalSpecimenPhotos:Object.keys(supplementalPhotos).length,photoDetectiveTasks:photoDetectiveCases.length,specimenSourceCandidates:specimenCandidates.filter(c=>!verifiedPhotos[c.z]).length,specimenReviewedCandidates:specimenCandidates.length,nistIonizationRows:Object.keys(nistIonization).length,nistIonizationKinds:Object.fromEntries(["unmarked","theoretical","semiempirical"].map(k=>[k,Object.values(nistIonization).filter(r=>r.kind===k).length])),ionizationChangedRoundedRows:ionizationChanges().length,atlasEvidenceCoverage:atlasEvidenceSummary(),evidenceCatalogElements:evidenceCatalogSelection('all').length,evidenceCatalogPhotos:evidencePhotoReviewRows().length,smallPrimaryPhotos:evidenceCatalogSelection('small').length,highSchoolPaths:highStudyPaths.length,highSchoolStudyEntries:highStudyPaths.flatMap(g=>g.items).length,crystalWorkbookQuestions:workbookSpecs.length,crystalWorkbookPages:8,crystalPackingModels:packingCases.length,crystalPackingQuestions:packingCases.length*packingStages.length,crystalDensityCases:densityCases.length,crystalDensityQuestions:densityCases.length*densityStages.length,threeNeutralAtoms:neutralAtomIds.length,threeIonCases:ionConfigurationCases.length,atomWorksheets:classKinds.filter(x=>x[0]==="atom-sheet").length,crystalSectionModels:crystalExhibits.length,threeCrystalModels:crystalExhibits.length,threeCrystalViews:crystalExhibits.length*2,crystalMuseumModels:crystalExhibits.length,crystalMuseumViews:crystalExhibits.length*2,bondLabCases:ionicCases.length+covalentCases.length+metallicCases.length+propertyCases.length,ionConfigurationCases:ionConfigurationCases.length,periodicShellCoverage:elements.filter(e=>trendShells(e.z)).length,periodicTrendMetrics:Object.keys(trendMetrics).length,periodicTrendCoverage:Object.fromEntries(Object.keys(trendMetrics).map(k=>[k,elements.filter(e=>trendValue(e.z,k)!==null).length])),periodicPredictionCases:predictionCases.length,spectrumDetectiveCases:spectrumCases.length,discoveryEvents:discoveryEvents.length,discoveryQuestions:discoveryEvents.length,everydayConceptArt:Object.keys(everydayArt).length,everydayDiagrams:Object.keys(everydayDiagrams).length,everydayHotspots:Object.values(everydayDiagrams).flatMap(d=>d.regions).length,everydayRooms:everydayRooms.length,everydayParts:everydayRooms.flatMap(r=>r.parts).length,specimenComparePresets:specimenPresets.length,specimenRooms:specimenRooms.length,specimenExhibits:specimenIds.length,classroomObservationPairs:observationPairs.length,classroomTemplates:classKinds.length,atomWorksheets:classKinds.filter(x=>x[0]==="atom-sheet").length,classroomTestAudited:testVisualAudit.length,classroomTestQuestionVisuals:testVisualAudit.filter(x=>x.questionVisual!=="none").length,classroomTestAnswerVisuals:testVisualAudit.filter(x=>x.answerVisual!=="none").length,classroomResearchElements:researchWorksheetSpecs.length,classroomResearchPhotos:researchPhotoIds.length,passportNotebookPages:4,passportNotebookActivities:notebookSpecs.length,visualWorksheetPages:4,visualWorksheetQuestions:worksheetSpecs.length,labHubGroups:hubGroups.length,labHubEntries:17,crossReviewQuestions:40,worksheetSampleQuestions:10,geometryModels:geometryReview.length,bondTypes:bondingReview.length,geometryQuestions:geometryQuestions.length,electroModes:3,electroModelCases:electroReview.length,advancedModelCases:advancedReview.length,advancedModes:5,gradeCourses:courseLevels.length,gradeCoreTasks:courseLevels.reduce((n,c)=>n+c.coreTaskCount,0),gradeExtensionTasks:courseLevels.reduce((n,c)=>n+c.tasks.length-c.coreTaskCount,0),particleModels:particleReview.length,reactionExamples:reactionReview.length,reactionTrainingQuestions:trainingReview.length,version:pkg.version,kind:"release-candidate",runtimeFiles:files.length,runtimeBytes:manifest.reduce((n,f)=>n+f.bytes,0),elements:elementRows.length,standardWeights:84,questions:qs.length,researchQuestions:472,towerQuestions:120,surveyQuestions:35,labModes:labCatalog.length,labReviewRows:labs.length,photos:Object.keys(verifiedPhotos).length,generatedArt:Object.keys(generatedFieldArt).length+Object.keys(generatedSceneArt).length,atomicWeightSource,limitations:["機械的整合性の確認であり、科学専門家による内容監修ではない。","公開候補版。物理端末・本番公開URLの確認は別途必要。"]};
await writeFile(resolve(dest,"manifest.json"),JSON.stringify({summary,files:manifest},null,2)+"\n");
await writeFile(resolve(review,"README.md"),"# 元素のほし "+pkg.version+" 科学レビュー資料\n\n全118元素の表示データ、全627問、研究所の収録例をCSVにまとめました。判定欄は未レビューです。Excel等で開き、修正案と確認した原資料を記入してください。空欄の物性は比較対象外・未収録の意味で、0ではありません。扱い欄と原資料の値も分離しています。原資料値は必ずしも実測値ではありません。原子量はCIAAW 2024年簡約値、他の物性は元資料の参考値です。問題IDを変更せず修正してください。物理端末の動作確認・個別出典確認・専門家レビューは別途必要です。\n");
console.log(JSON.stringify(summary,null,2));
