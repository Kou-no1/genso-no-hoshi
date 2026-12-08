// S68: data-based, symbolic reaction balancing only; not a reaction procedure.
export const reactionSource="https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations";
const species={
 H2:["水素",{H:2}],O2:["酸素",{O:2}],H2O:["水",{H:2,O:1}],
 C:["炭素",{C:1}],CO2:["二酸化炭素",{C:1,O:2}],Mg:["マグネシウム",{Mg:1}],MgO:["酸化マグネシウム",{Mg:1,O:1}],
 Fe:["鉄",{Fe:1}],Fe2O3:["酸化鉄(III)",{Fe:2,O:3}],CH4:["メタン",{C:1,H:4}],CaCO3:["炭酸カルシウム",{Ca:1,C:1,O:3}],CaO:["酸化カルシウム",{Ca:1,O:1}],
 C6H12O6:["グルコース",{C:6,H:12,O:6}]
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
 ["glucose","グルコースの酸化モデル","発展",["C6H12O6","O2"],["CO2","H2O"],[1,6,6,6],"炭素を6個、水素を12個にそろえ、グルコース自身に含まれる酸素も数えよう。","呼吸などの全体変化を表す総括式。細胞内で一段階で反応するわけではない。"]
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
export const newReactionState=()=>({id:"water",coefficients:[1,1,1],hint:false,checked:false,solved:[]});
export function reactionAction(s,action,value){
 const r=reactionById[s.id];if(!r)return s;
 if(action==="select"&&Object.hasOwn(reactionById,value)){const next=reactionById[value];return {...s,id:value,coefficients:[...next.left,...next.right].map(()=>1),hint:false,checked:false}}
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
export function reactionEntry(){return '<a class="reaction-entry" href="#reaction"><span class="reaction-entry-art" aria-hidden="true"><b>H<sub>2</sub></b><span>＋</span><b>O<sub>2</sub></b><span>→</span><b>H<sub>2</sub>O</b></span><span><strong>原子の数をそろえる</strong><small>化学反応ラボ · 係数を動かして保存則を体験</small></span><span aria-hidden="true">›</span></a>'}
const button=(a,v,label,extra="")=>'<button type="button" data-rx-action="'+a+'" data-rx-value="'+esc(v)+'" '+extra+'>'+label+'</button>';
function term(id,i,c){const t=reactionSpecies[id];return '<div class="rx-term"><div class="rx-formula"><strong>'+formulaHtml(id)+'</strong><span>'+esc(t.name)+'</span></div><div class="rx-unit" aria-label="'+esc(Object.entries(t.atoms).map(([s,n])=>s+" "+n+"個").join("、"))+'">'+atoms(id)+'</div><small>1組の原子（模式図）</small><div class="rx-stepper">'+button("dec",i,"−",'aria-label="'+id+'の係数を1減らす" '+(c===1?'disabled':'') )+'<output aria-label="'+id+'の係数">'+c+'</output>'+button("inc",i,"＋",'aria-label="'+id+'の係数を1増やす" '+(c===12?'disabled':''))+'</div><small>係数 × '+c+'</small></div>'}
function side(r,ids,start,c,label){return '<section class="rx-side"><h3>'+label+'</h3><div class="rx-terms">'+ids.map((id,i)=>term(id,start+i,c[start+i])).join("")+'</div></section>'}
export function reactionPage(s){
 const r=reactionById[s.id],c=s.coefficients,res=reactionResult(r,c);
 const status=s.checked?(res.minimal?"✓ 正解！ 原子の種類と数が保存され、最小の整数比です。":res.balanced?"原子数は一致！ 全係数を "+res.divisor+" で割り、最小の整数比にしよう。":"まだ原子数が一致していないよ。下の表で数を比べよう。"):"係数を変えてから判定しよう。";
 return '<div class="backrow"><a href="#lab" class="btn back">研究所へ戻る</a><a href="#lab/molecule" class="btn back">分子ビルダーへ</a></div><section class="rx-hero"><div class="eyebrow">S68 · REACTION LAB</div><h1>化学反応ラボ</h1><p>式の前にある数字（係数）を変えて、反応前後で原子の種類と数をそろえよう。</p><p class="rx-session">この画面を開いている間のクリア '+s.solved.length+' / '+reactions.length+'（再読み込みするとリセット）</p></section><section class="rx-picker" aria-label="反応を選ぶ"><h2>1. 反応を選ぶ</h2><div class="rx-pick-grid">'+reactions.map(x=>button("select",x.id,'<small>'+x.level+'</small><strong>'+x.title+'</strong><span>'+x.left.map(formulaHtml).join(" + ")+' → '+x.right.map(formulaHtml).join(" + ")+'</span>'+(s.solved.includes(x.id)?'<small>✓ クリア済み</small>':""),'aria-pressed="'+(x.id===r.id)+'" class="rx-pick"')).join("")+'</div></section><section class="rx-work panel"><h2>2. 係数を動かす：'+r.title+'</h2><p>原子の数を変えるのではなく、物質の組の数を変える。小さな数字（添字）は固定だよ。</p><div class="rx-formula-line" aria-label="'+esc(formulaLine(r,c))+'">'+r.left.map((id,i)=>'<span>'+ (c[i]===1?"":'<b>'+c[i]+'</b>')+formulaHtml(id)+'</span>').join('<span>＋</span>')+'<span>→</span>'+r.right.map((id,i)=>'<span>'+(c[i+r.left.length]===1?"":'<b>'+c[i+r.left.length]+'</b>')+formulaHtml(id)+'</span>').join('<span>＋</span>')+'</div><div class="rx-sides">'+side(r,r.left,0,c,"反応前")+side(r,r.right,r.left.length,c,"反応後")+'</div><p class="muted">丸は1組に含まれる原子数を示します。形・距離・結合・反応経路の図ではありません。金属やイオン結晶は原子・式単位として表します。</p><h2>3. 原子数を比べる</h2><table class="rx-count"><thead><tr><th scope="col">原子</th><th scope="col">反応前</th><th scope="col">反応後</th><th scope="col">比較</th></tr></thead><tbody>'+res.rows.map(x=>'<tr><th scope="row"><span class="rx-atom atom-'+atomClass(x.symbol)+'">'+x.symbol+'</span></th><td>'+x.left+'</td><td>'+x.right+'</td><td>'+(x.left===x.right?'✓ 一致':'差 '+Math.abs(x.left-x.right))+'</td></tr>').join("")+'</tbody></table><div class="rx-actions">'+button("check","", "式を判定する",'class="btn primary"')+button("hint","","ヒント",'class="btn" aria-expanded="'+s.hint+'"')+button("reset","","係数を戻す",'class="btn"')+'</div>'+(s.hint?'<p class="rx-hint">'+esc(r.hint)+'</p>':"")+'<p class="rx-status" role="status" aria-live="polite">'+esc(status)+'</p>'+(s.checked&&res.minimal?'<p class="rx-explanation">'+esc(r.note)+'<br>化学反応の前後で原子は新しく作られたり消えたりせず、組み合わせが変わります。</p>':"")+'</section><section class="panel prose"><h2>モデルの約束</h2><p>これは化学式と原子数を学ぶ画面上のモデルです。実験手順・反応条件・反応の速さは扱いません。家庭で薬品・火気・ガスを使って試さないでください。</p><p>参考：<a href="'+reactionSource+'" target="_blank" rel="noopener noreferrer">OpenStax Chemistry 2e 4.1（化学反応式の係数と保存）</a>。個別式と解説は専門家確認前です。</p></section>';
}
