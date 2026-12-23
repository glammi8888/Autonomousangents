// usage: node i11-linkbeforefaq.mjs <pairs.json [[slug,"<p>..</p>"],...]>  inserts each paragraph before the FAQ h2 (skips if the target href already there); no publish
import { connect } from "framer-api";import fs from "fs";
const P=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");const items=await bp.getItems();
for(const [slug,para] of P){const it=items.find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);const href=para.match(/href="([^"]+)"/)[1];
if(v.includes(`href="${href}"`)){console.log("skip",slug);continue;}const k='<h2 dir="auto">Frequently Asked Questions</h2>';if(v.split(k).length!==2){console.log("no single FAQ h2",slug);continue;}
v=v.replace(k,para+k);await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log("linked",slug);}}finally{await f.disconnect();}
