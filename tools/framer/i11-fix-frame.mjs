// usage: node i11-fix-frame.mjs <changes.json {"slug":[[from,to],...]}> ; also swaps the "saved enough" lines; drafts and live, no publish; saves a backup of each body
import { connect } from "framer-api";import fs from "fs";
const C=JSON.parse(fs.readFileSync(process.argv[2]));const NEW="<strong>Bring your vision board to life.</strong> ISSUE11 helps you take small steps toward the life you want, and your own magazine is the reward.";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const b=fl.find(x=>x.type==="formattedText"),q=fl.find(x=>x.name==="FAQ Schema");const its=await bp.getItems();
for(const [s,L] of Object.entries(C)){const it=its.find(i=>i.slug===s);let v=String(it.fieldData[b.id].value),j=String(it.fieldData[q.id].value);fs.writeFileSync(`../bk-${s}.html`,v);
for(const [a,z] of L){const n=v.split(a).length-1,m=j.split(a).length-1;if(!n)console.log("  MISSING",s,a.slice(0,60));v=v.split(a).join(z);j=j.split(a).join(z);}
const r0=v.length;v=v.replace(/<blockquote[^>]*>\s*<p[^>]*>You(?:'|’|&#39;)ve saved enough\. Do something with it\.<\/p>\s*<\/blockquote>/g,"");
const c0=v;v=v.replace(/<strong>You(?:'|’|&#39;)ve saved enough\. Do something with it\.<\/strong>[^<]*/g,NEW+" ");
JSON.parse(j);console.log(s,"quote",r0!==c0.length,"close",c0!==v,"left",(v.match(/saved enough|\bsaves\b/g)||[]).length);
await bp.addItems([{id:it.id,slug:s,draft:it.draft,fieldData:{[b.id]:{type:"formattedText",value:v},[q.id]:{type:q.type,value:j}}}]);}
}finally{await f.disconnect();}
