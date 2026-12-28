// usage: node i11-faqdrop.mjs <slug> "<exact question>" ; removes one question from the FAQ schema (after removing it from the body). No publish.
import { connect } from "framer-api";const [slug,q]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const s=fl.find(x=>x.name==="FAQ Schema");const it=(await bp.getItems()).find(i=>i.slug===slug);
const j=JSON.parse(it.fieldData[s.id].value);const n=j.mainEntity.length;j.mainEntity=j.mainEntity.filter(x=>x.name!==q);if(j.mainEntity.length!==n-1)throw Error("matched "+(n-j.mainEntity.length));
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[s.id]:{type:s.type,value:JSON.stringify(j)}}}]);console.log(slug,"faq",n,"->",n-1);}finally{await f.disconnect();}
