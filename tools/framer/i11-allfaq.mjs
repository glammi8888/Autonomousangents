import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const F=(await bp.getFields()).find(x=>x.name==="FAQ Schema");
for(const it of await bp.getItems()){if(it.draft)continue;try{for(const q of JSON.parse(it.fieldData[F.id]?.value||"{}").mainEntity||[])console.log(it.slug+"\t"+q.name);}catch{}}}finally{await f.disconnect();}
