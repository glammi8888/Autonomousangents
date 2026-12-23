// usage: node i11-seotitle.mjs <slug> "<SEO title>" "<SEO description>"  (no publish)
import { connect } from "framer-api";const [slug,t,d]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const F=Object.fromEntries((await bp.getFields()).map(x=>[x.name,x.id]));
const it=(await bp.getItems()).find(i=>i.slug===slug);const fd={};if(t)fd[F["SEO Title"]]={type:"string",value:t};if(d)fd[F["SEO Description"]]={type:"string",value:d};
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:fd}]);console.log("ok",slug,t.length,(d||"").length);}finally{await f.disconnect();}
