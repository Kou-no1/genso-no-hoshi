// Active local assets only. Register exact reviewed bytes with scripts/register-everyday-art.mjs.
// Generated concept art is not a photograph, actual disassembly diagram, or the source of hotspot positions.
export const everydayArt={};
export const everydayArtRoomIds=["phone","battery","body","car","building"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function everydayArtProvenance(a){
 if(typeof a?.generationId==="string"&&a.generationId.trim())return "generation-id";
 const p=a?.recoveredOriginal;
 if(p&&typeof p.filename==="string"&&p.filename.trim()&&!/[\\/]/.test(p.filename)&&p.filename.endsWith(".png")&&/^[a-f0-9]{64}$/.test(a.originalSha256||""))return "recovered-original";
 return null;
}
export function everydayArtFor(id,registry=everydayArt){
 if(!everydayArtRoomIds.includes(id)||!Object.hasOwn(registry,id))return null;
 const a=registry[id];
 if(!a||a.id!==id||a.path!=="./assets/everyday/"+id+".webp"||a.kind!=="GPT Images生成の展示概念画"||a.review!=="approved-concept"||!everydayArtProvenance(a)||!a.alt||!/^[a-f0-9]{64}$/.test(a.sha256)||!Number.isInteger(a.bytes)||a.bytes<=0||!Number.isInteger(a.width)||!Number.isInteger(a.height)||a.width<1000||a.height<650)return null;
 return a;
}
export function everydayArtFigure(id,registry=everydayArt){
 const a=everydayArtFor(id,registry);if(!a)return "";
 return '<figure class="em-concept-figure" data-concept-room="'+esc(id)+'"><img data-everyday-art="'+esc(id)+'" src="'+esc(a.path)+'" alt="'+esc(a.alt)+'" width="'+a.width+'" height="'+a.height+'" decoding="async"><div class="em-concept-fallback" hidden>展示イラストを表示できません。下の学習用模式図で調べられます。</div><figcaption><strong>GPT Imagesによる展示概念画</strong><span>架空のイメージ。実物写真・正確な製品内部や人体の構造・含有量を示す資料ではありません。部位の操作と解説は下の学習用模式図を使用します。</span></figcaption></figure>';
}
