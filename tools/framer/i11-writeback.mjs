// usage: node i11-writeback.mjs <sweep.json {"slug":{ob,oq,b,q}}> [offset] [count]; writes body + FAQ schema only if the CMS still holds the old text (ob/oq). No publish.
import { connect } from "framer-api";import fs from "fs";
const C=Object.entries(JSON.parse(fs.readFileSync(process.argv[2])));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const b=fl.find(x=>x.type==="formattedText"),q=fl.find(x=>x.name==="FAQ Schema");const its=await bp.getItems();let n=0,sk=[];const up=[];
for(const [s,o] of C){const it=its.find(i=>i.slug===s);if(String(it.fieldData[b.id].value)!==o.ob){sk.push(s);continue;}const fd={[b.id]:{type:"formattedText",value:o.b}};if(o.q&&String(it.fieldData[q.id]?.value)===o.oq)fd[q.id]={type:q.type,value:o.q};else if(o.q!==o.oq)console.log("faq differs",s);up.push({id:it.id,slug:s,draft:it.draft,fieldData:fd});}
for(let i=0;i<up.length;i+=10){await bp.addItems(up.slice(i,i+10));n+=Math.min(10,up.length-i);}
console.log("written",n,"skipped (changed meanwhile)",sk);
const now=await bp.getItems();let bad=0;for(const u of up){const it=now.find(i=>i.slug===u.slug);if(it.draft!==u.draft)console.log("DRAFT FLAG CHANGED",u.slug);const v=String(it.fieldData[b.id].value);if(/honest lines, and they become|turns your (Pinterest )?saves/.test(v)){bad++;console.log("still old",u.slug);}}console.log("check: old text left on",bad);
}finally{await f.disconnect();}
