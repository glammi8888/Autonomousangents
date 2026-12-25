// usage: node i11-setdates.mjs '{"slug":"YYYY-MM-DD",...}'  (drafts only, no publish; the daily run publishes the oldest date first)
import { connect } from "framer-api";const D=JSON.parse(process.argv[2]);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const F=Object.fromEntries((await bp.getFields()).map(x=>[x.name,x.id]));
const its=await bp.getItems();for(const [s,d] of Object.entries(D)){const it=its.find(i=>i.slug===s);if(!it||!it.draft){console.log("skip",s);continue;}
await bp.addItems([{id:it.id,slug:s,draft:true,fieldData:{[F["Published Date"]]:{type:"date",value:d}}}]);}
for(const i of (await bp.getItems()).filter(i=>i.draft))console.log(String(i.fieldData[F["Published Date"]].value).slice(0,10),i.slug,"draft",i.draft);}finally{await f.disconnect();}
