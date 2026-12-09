// usage: node i11-rawfield.mjs <slug> "<Field Name>"  (prints the full field value)
import { connect } from "framer-api";
const [slug,name]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=(await bp.getFields()).find(x=>x.name===name);
const it=(await bp.getItems()).find(i=>i.slug===slug);process.stdout.write(String(it.fieldData[fl.id]?.value));}finally{await f.disconnect();}
