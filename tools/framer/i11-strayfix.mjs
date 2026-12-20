import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");let n=0;const slugs=[];
for(const it of await bp.getItems()){const v=String(it.fieldData[body.id]?.value||"");const nv=v.replace(/\. It\.<\/p>/g,".</p>");
 if(nv!==v){n+=(v.match(/\. It\.<\/p>/g)||[]).length;slugs.push(it.slug);await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:nv}}}]);}}
console.log("fixed",n,"in",slugs.join(","));const ch=await f.getChangedPaths();console.log("pagechanges",(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length);}finally{await f.disconnect();}
