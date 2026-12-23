// usage: node i11-dump.mjs <out.json>  (read-only: all posts, slug, draft, title, body, faq)
import { connect } from "framer-api";import fs from "fs";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const F=Object.fromEntries((await bp.getFields()).map(x=>[x.name,x.id]));
const o=(await bp.getItems()).map(i=>({slug:i.slug,draft:i.draft,title:i.fieldData[F["Title"]]?.value,seo:i.fieldData[F["SEO Title"]]?.value,body:String(i.fieldData[F["Content"]]?.value||""),faq:i.fieldData[F["FAQ Schema"]]?.value}));
fs.writeFileSync(process.argv[2],JSON.stringify(o));console.log(o.length);}finally{await f.disconnect();}
