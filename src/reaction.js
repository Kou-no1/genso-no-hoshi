// S68: data-based, symbolic reaction balancing only; not a reaction procedure.
export const reactionSource="https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations";
const species={
 H2:["水素",{H:2}],O2:["酸素",{O:2}],H2O:["水",{H:2,O:1}],
 C:["炭素",{C:1}],CO2:["二酸化炭素",{C:1,O:2}],Mg:["マグネシウム",{Mg:1}],MgO:["酸化マグネシウム",{Mg:1,O:1}],
 Fe:["鉄",{Fe:1}],Fe2O3:["酸化鉄(III)",{Fe:2,O:3}],CH4:["メタン",{C:1,H:4}],CaCO3:["炭酸カルシウム",{Ca:1,C:1,O:3}],CaO:["酸化カルシウム",{Ca:1,O:1}],
 C6H12O6:["グルコース",{C:6,H:12,O:6}],S:["硫黄",{S:1}],SO2:["二酸化硫黄",{S:1,O:2}],Cu:["銅",{Cu:1}],CuO:["酸化銅(II)",{Cu:1,O:1}],Zn:["亜鉛",{Zn:1}],ZnO:["酸化亜鉛",{Zn:1,O:1}],Al:["アルミニウム",{Al:1}],Al2O3:["酸化アルミニウム",{Al:2,O:3}],Ca:["カルシウム",{Ca:1}],CO:["一酸化炭素",{C:1,O:1}],H2O2:["過酸化水素",{H:2,O:2}],NaHCO3:["炭酸水素ナトリウム",{Na:1,H:1,C:1,O:3}],Na2CO3:["炭酸ナトリウム",{Na:2,C:1,O:3}],N2:["窒素",{N:2}],NO:["一酸化窒素",{N:1,O:1}],NO2:["二酸化窒素",{N:1,O:2}]
};
export const reactionSpecies=Object.fromEntries(Object.entries(species).map(([id,[name,atoms]])=>[id,{id,name,atoms}]));
const data=[
 ["carbon","炭素と酸素","入門",["C","O2"],["CO2"],[1,1,1],"まずは変える前の式で、炭素と酸素が左右で同じ数か確かめよう。","炭素が二酸化炭素になる例。すべての燃焼で二酸化炭素だけができるわけではない。"],
 ["water","水ができる","入門",["H2","O2"],["H2O"],[2,1,2],"酸素原子を2個ずつにしてから、水素原子の数を確かめよう。","水素と酸素から水ができる反応を式で表した例。実際の反応条件は扱わない。"],
 ["water-split","水の分解","標準",["H2O"],["H2","O2"],[2,2,1],"右の酸素分子は酸素原子が2個。左の水を何組にするとそろう？","水が水素と酸素に分かれる化学変化のモデル。実際の分解方法は扱わない。"],
 ["magnesium","マグネシウムの酸化","標準",["Mg","O2"],["MgO"],[2,1,2],"酸化マグネシウムの酸素を2個分にすると、左の金属も増やす必要がある。","MgOはイオン結晶。1枚の粒子カードは分子ではなく式単位を示す。"],
 ["calcium","炭酸カルシウムの分解","標準",["CaCO3"],["CaO","CO2"],[1,1,1],"右側に酸素が合計いくつあるか、2種類の物質を合計して数えよう。","炭酸カルシウムが酸化カルシウムと二酸化炭素になる式のモデル。実際の操作条件は扱わない。"],
 ["iron","鉄の酸化モデル","発展",["Fe","O2"],["Fe2O3"],[4,3,2],"2個ずつと3個ずつの酸素をそろえるには、最小公倍数の6個を考えよう。","酸化鉄(III)が生成する場合の理想化した式。実際のさびの組成・生成物は条件で異なる。"],
 ["methane","メタンの完全燃焼モデル","発展",["CH4","O2"],["CO2","H2O"],[1,2,1,2],"炭素、水素、酸素の順に数えてみよう。右側の酸素は両方の物質から数える。","完全燃焼の理想化した化学式。実際の反応条件や燃焼方法は扱わない。"],
 ["glucose","グルコースの酸化モデル","発展",["C6H12O6","O2"],["CO2","H2O"],[1,6,6,6],"炭素を6個、水素を12個にそろえ、グルコース自身に含まれる酸素も数えよう。","呼吸などの全体変化を表す総括式。細胞内で一段階で反応するわけではない。"],
 ["sulfur","硫黄の酸化モデル","入門",["S","O2"],["SO2"],[1,1,1],"硫黄と酸素の原子を左右で数えよう。","硫黄の単体はS₈などの形をとるため、Sは原子数を表す化学量論上の表記。"],
 ["copper","銅の酸化","標準",["Cu","O2"],["CuO"],[2,1,2],"右の酸化銅の係数を2にすると酸素がそろう。","酸化銅(II)が生成する場合のモデル。酸化物の種類は条件により異なる。"],
 ["zinc","亜鉛の酸化","標準",["Zn","O2"],["ZnO"],[2,1,2],"酸素分子1組の酸素原子2個と、右の式単位の数を比べよう。","酸化亜鉛の式単位による総括式。"],
 ["aluminum","アルミニウムの酸化","発展",["Al","O2"],["Al2O3"],[4,3,2],"酸素原子は左が2個ずつ、右が3個ずつ。6個にそろえよう。","酸化アルミニウムの化学量論モデル。金属と酸化物を分子として扱わない。"],
 ["calcium-oxide","カルシウムの酸化","標準",["Ca","O2"],["CaO"],[2,1,2],"酸素を2個にそろえ、カルシウムも一致させよう。","酸化カルシウムが生成する場合の式単位モデル。"],
 ["carbon-monoxide","一酸化炭素の酸化","標準",["CO","O2"],["CO2"],[2,1,2],"左のCOにも酸素原子がある。左側の酸素を合計しよう。","二酸化炭素への酸化の総括式。一酸化炭素は有毒で実験は行わない。"],
 ["peroxide","過酸化水素の分解","標準",["H2O2"],["H2O","O2"],[2,2,1],"右の酸素原子を水と酸素分子の両方から数えよう。","水と酸素を生成物とする分解の総括式。薬品や反応条件は扱わない。"],
 ["bicarbonate","炭酸水素ナトリウムの変化","発展",["NaHCO3"],["Na2CO3","CO2","H2O"],[2,1,1,1],"右のナトリウムが2個ある。左を2組にして残りの元素を確認しよう。","炭酸ナトリウム・二酸化炭素・水が生成する分解の総括式。"],
 ["nitrogen-oxide","窒素と酸素の反応モデル","標準",["N2","O2"],["NO"],[1,1,2],"左の窒素と酸素はそれぞれ2個。右の係数を考えよう。","一酸化窒素を生成物とする総括式。生成条件は扱わない。"],
 ["nitrogen-dioxide","一酸化窒素の酸化","標準",["NO","O2"],["NO2"],[2,1,2],"NOにも酸素が含まれるので、左側の合計に注意しよう。","二酸化窒素を生成物とする総括式。有害なガスの実験は行わない。"],
 ["carbonate-formation","炭酸カルシウムの生成モデル","入門",["CaO","CO2"],["CaCO3"],[1,1,1],"右の酸素3個は左の2種類の物質から来ている。","酸化カルシウムと二酸化炭素から炭酸カルシウムが生成する場合の総括式。"],
 ["photosynthesis","光合成の総括モデル","発展",["CO2","H2O"],["C6H12O6","O2"],[6,6,1,6],"炭素6個、水素12個をそろえて酸素を確認しよう。","光合成をグルコース生成で表す簡略な総括式。植物内で一段階で起きる反応ではなく、光エネルギーが必要。"]
];
export const reactions=data.map(([id,title,level,left,right,answer,hint,note])=>({id,title,level,left,right,answer,hint,note,source:reactionSource}));
export const reactionById=Object.fromEntries(reactions.map(r=>[r.id,r]));
const gcd=(a,b)=>b?gcd(b,a%b):a;
const valid=(r,c)=>Array.isArray(c)&&c.length===r.left.length+r.right.length&&c.every(n=>Number.isInteger(n)&&n>=1&&n<=12);
export function reactionCounts(r,c){
 if(!r||!valid(r,c))return null;
 const symbols=[...new Set([...r.left,...r.right].flatMap(id=>Object.keys(reactionSpecies[id].atoms)))];
 const sum=(ids,start,symbol)=>ids.reduce((n,id,i)=>n+(reactionSpecies[id].atoms[symbol]||0)*c[start+i],0);
 return symbols.map(symbol=>({symbol,left:sum(r.left,0,symbol),right:sum(r.right,r.left.length,symbol)}));
}
export function reactionResult(r,c){
 const rows=reactionCounts(r,c);if(!rows)return null;
 const balanced=rows.every(x=>x.left===x.right),divisor=c.reduce(gcd);
 return {rows,balanced,minimal:balanced&&divisor===1,divisor};
}
export const newReactionState=(solved=[])=>({id:"water",coefficients:[1,1,1],hint:false,checked:false,solved:reactions.filter(r=>solved.includes(r.id)).map(r=>r.id),filter:"入門"});
export function reactionAction(s,action,value){
 const r=reactionById[s.id];if(!r)return s;
 if(action==="select"&&Object.hasOwn(reactionById,value)){const next=reactionById[value];return {...s,id:value,coefficients:[...next.left,...next.right].map(()=>1),hint:false,checked:false}}
 if(action==="filter"&&["all","入門","標準","発展"].includes(value))return {...s,filter:value};
 if(action==="reset")return {...s,coefficients:s.coefficients.map(()=>1),hint:false,checked:false};
 if(action==="hint")return {...s,hint:!s.hint};
 if(action==="check"){const result=reactionResult(r,s.coefficients);return {...s,checked:true,solved:result?.minimal?[...new Set([...s.solved,r.id])]:s.solved}}
 if(action==="inc"||action==="dec"){const i=Number(value);if(!Number.isInteger(i)||i<0||i>=s.coefficients.length)return s;const c=[...s.coefficients];c[i]=Math.min(12,Math.max(1,c[i]+(action==="inc"?1:-1)));return {...s,coefficients:c,checked:false}}
 return s;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const formulaHtml=id=>esc(id).replace(/(\d+)/g,"<sub>$1</sub>");
const atomClass=s=>({H:"h",O:"o",C:"c",Mg:"mg",Fe:"fe",Ca:"ca"}[s]||"other");
function atoms(id){return Object.entries(reactionSpecies[id].atoms).map(([symbol,n])=>Array.from({length:n},()=>'<span class="rx-atom atom-'+atomClass(symbol)+'" aria-hidden="true">'+symbol+'</span>').join("")).join("")}
function formulaLine(r,c){return r.left.map((id,i)=>(c[i]===1?"":c[i])+id).join(" + ")+" → "+r.right.map((id,i)=>(c[i+r.left.length]===1?"":c[i+r.left.length])+id).join(" + ")}
export function reactionEntry(){return '<a class="reaction-entry" href="#reaction"><span class="reaction-entry-art" aria-hidden="true"><b>H<sub>2</sub></b><span>＋</span><b>O<sub>2</sub></b><span>→</span><b>H<sub>2</sub>O</b></span><span><strong>原子の数をそろえる</strong><small>化学反応ラボ · 20式を動かして保存則を体験</small></span><span aria-hidden="true">›</span></a>'}
const button=(a,v,label,extra="")=>'<button type="button" data-rx-action="'+a+'" data-rx-value="'+esc(v)+'" '+extra+'>'+label+'</button>';
function term(id,i,c){const t=reactionSpecies[id];return '<div class="rx-term"><div class="rx-formula"><strong>'+formulaHtml(id)+'</strong><span>'+esc(t.name)+'</span></div><div class="rx-unit" aria-label="'+esc(Object.entries(t.atoms).map(([s,n])=>s+" "+n+"個").join("、"))+'">'+atoms(id)+'</div><small>1組の原子（模式図）</small><div class="rx-stepper">'+button("dec",i,"−",'aria-label="'+id+'の係数を1減らす" '+(c===1?'disabled':'') )+'<output aria-label="'+id+'の係数">'+c+'</output>'+button("inc",i,"＋",'aria-label="'+id+'の係数を1増やす" '+(c===12?'disabled':''))+'</div><small>係数 × '+c+'</small></div>'}
function side(r,ids,start,c,label){return '<section class="rx-side"><h3>'+label+'</h3><div class="rx-terms">'+ids.map((id,i)=>term(id,start+i,c[start+i])).join("")+'</div></section>'}
export function reactionPage(s){
 const r=reactionById[s.id],c=s.coefficients,res=reactionResult(r,c);
 const status=s.checked?(res.minimal?"✓ 正解！ 原子の種類と数が保存され、最小の整数比です。":res.balanced?"原子数は一致！ 全係数を "+res.divisor+" で割り、最小の整数比にしよう。":"まだ原子数が一致していないよ。下の表で数を比べよう。"):"係数を変えてから判定しよう。";
 return '<div class="backrow"><a href="#lab" class="btn back">研究所へ戻る</a><a href="#lab/molecule" class="btn back">分子ビルダーへ</a></div><section class="rx-hero"><div class="eyebrow">S68 · REACTION LAB</div><h1>化学反応ラボ</h1><p>式の前にある数字（係数）を変えて、反応前後で原子の種類と数をそろえよう。</p><p class="rx-session">クリア '+s.solved.length+' / '+reactions.length+'（学習記録に保存）</p><a class="btn rx-course-link" href="#reaction-training">60題のトレーニングへ ›</a></section><section class="rx-picker" aria-label="反応を選ぶ"><h2>1. 反応を選ぶ</h2><div class="rx-filters" role="group" aria-label="学習レベル">'+[["入門","入門"],["標準","標準"],["発展","発展"],["all","すべて20式"]].map(([id,label])=>button("filter",id,label,'aria-pressed="'+(s.filter===id)+'" class="rx-filter"')).join("")+'</div><p class="muted">現在の反応：'+r.title+'</p><div class="rx-pick-grid">'+reactions.filter(x=>s.filter==="all"||x.level===s.filter).map(x=>button("select",x.id,'<small>'+x.level+'</small><strong>'+x.title+'</strong><span>'+x.left.map(formulaHtml).join(" + ")+' → '+x.right.map(formulaHtml).join(" + ")+'</span>'+(s.solved.includes(x.id)?'<small>✓ クリア済み</small>':""),'aria-pressed="'+(x.id===r.id)+'" class="rx-pick"')).join("")+'</div></section><section class="rx-work panel" id="rx-work" tabindex="-1"><h2>2. 係数を動かす：'+r.title+'</h2><p>原子の数を変えるのではなく、物質の組の数を変える。小さな数字（添字）は固定だよ。</p><div class="rx-formula-line" aria-label="'+esc(formulaLine(r,c))+'">'+r.left.map((id,i)=>'<span>'+ (c[i]===1?"":'<b>'+c[i]+'</b>')+formulaHtml(id)+'</span>').join('<span>＋</span>')+'<span>→</span>'+r.right.map((id,i)=>'<span>'+(c[i+r.left.length]===1?"":'<b>'+c[i+r.left.length]+'</b>')+formulaHtml(id)+'</span>').join('<span>＋</span>')+'</div><div class="rx-sides">'+side(r,r.left,0,c,"反応前")+side(r,r.right,r.left.length,c,"反応後")+'</div><p class="muted">丸は1組に含まれる原子数を示します。形・距離・結合・反応経路の図ではありません。金属やイオン結晶は原子・式単位として表します。</p><h2>3. 原子数を比べる</h2><table class="rx-count"><thead><tr><th scope="col">原子</th><th scope="col">反応前</th><th scope="col">反応後</th><th scope="col">比較</th></tr></thead><tbody>'+res.rows.map(x=>'<tr><th scope="row"><span class="rx-atom atom-'+atomClass(x.symbol)+'">'+x.symbol+'</span></th><td>'+x.left+'</td><td>'+x.right+'</td><td>'+(x.left===x.right?'✓ 一致':'差 '+Math.abs(x.left-x.right))+'</td></tr>').join("")+'</tbody></table><div class="rx-actions">'+button("check","", "式を判定する",'class="btn primary"')+button("hint","","ヒント",'class="btn" aria-expanded="'+s.hint+'"')+button("reset","","係数を戻す",'class="btn"')+'</div>'+(s.hint?'<p class="rx-hint">'+esc(r.hint)+'</p>':"")+'<p class="rx-status" role="status" aria-live="polite">'+esc(status)+'</p>'+(s.checked&&res.minimal?'<p class="rx-explanation">'+esc(r.note)+'<br>化学反応の前後で原子は新しく作られたり消えたりせず、組み合わせが変わります。</p>':"")+'</section><section class="panel prose"><h2>モデルの約束</h2><p>これは化学式と原子数を学ぶ画面上のモデルです。実験手順・反応条件・反応の速さは扱いません。家庭で薬品・火気・ガスを使って試さないでください。</p><p>参考：<a href="'+reactionSource+'" target="_blank" rel="noopener noreferrer">OpenStax Chemistry 2e 4.1（化学反応式の係数と保存）</a>。個別式と解説は専門家確認前です。</p></section>';
}
