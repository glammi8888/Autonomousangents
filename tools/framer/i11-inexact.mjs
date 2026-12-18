import { connect } from "framer-api";
const T=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");const items=await bp.getItems();
for(const t of T){const src=items.filter(i=>!i.draft&&i.slug!==t&&new RegExp(`(/blog/${t}"|slug="${t}"|"${t}")`).test(String(i.fieldData[body.id]?.value)));console.log(t,src.length,src.map(i=>i.slug).join(","));}}finally{await f.disconnect();}
