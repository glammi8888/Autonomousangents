// usage: node i11-seotitles.mjs <{"slug":"new SEO title"}.json> <backup.json>  ; batch SEO titles, saves the old ones first. No publish.
import { connect } from "framer-api";import fs from "fs";const T=JSON.parse(fs.readFileSync(process.argv[2]));
for(const [s,t] of Object.entries(T))if(t.length>60||/—/.test(t))throw Error(s+" "+t.length);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const id=(await bp.getFields()).find(x=>x.name==="SEO Title").id;const its=await bp.getItems();
const old={},up=[];for(const [s,t] of Object.entries(T)){const it=its.find(i=>i.slug===s);if(!it){console.log("MISSING",s);continue;}old[s]=it.fieldData[id].value;up.push({id:it.id,slug:s,draft:it.draft,fieldData:{[id]:{type:"string",value:t}}});}
fs.writeFileSync(process.argv[3],JSON.stringify(old,null,1));for(let i=0;i<up.length;i+=15)await bp.addItems(up.slice(i,i+15));
const now=await bp.getItems();console.log("set",up.length,"wrong",up.filter(u=>now.find(i=>i.slug===u.slug).fieldData[id].value!==T[u.slug]||now.find(i=>i.slug===u.slug).draft!==u.draft).map(u=>u.slug));}finally{await f.disconnect();}
