// usage: node i11-beforefaq.mjs <map.json {"slug":"<p>html</p>"}> <mustNotContain>  puts one block before the FAQ heading (skips a page that already has mustNotContain). No publish.
import { connect } from "framer-api";import fs from "fs";
const M=JSON.parse(fs.readFileSync(process.argv[2])),no=process.argv[3];
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const b=(await bp.getFields()).find(x=>x.type==="formattedText");const its=await bp.getItems();
for(const [s,h] of Object.entries(M)){const it=its.find(i=>i.slug===s);if(!it){console.log("NO SLUG",s);continue;}let v=String(it.fieldData[b.id].value);if(v.includes(no)){console.log("has it",s);continue;}
const m=v.match(/<h2[^>]*>(?:<[^>]+>)*Frequently Asked Questions/);if(!m){console.log("no FAQ",s);continue;}
v=v.replace(m[0],()=>h+m[0]);await bp.addItems([{id:it.id,slug:s,draft:it.draft,fieldData:{[b.id]:{type:"formattedText",value:v}}}]);console.log("added",s);}
}finally{await f.disconnect();}
