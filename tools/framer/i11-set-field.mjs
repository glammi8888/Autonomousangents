// usage: node i11-set-field.mjs <slug> "<field name>" "<text>" [<slug> "<field>" "<text>" ...]  sets plain text fields (keeps draft state, no publish)
import { connect } from "framer-api";
const a=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fs=await bp.getFields();const its=await bp.getItems();
for(let i=0;i<a.length;i+=3){const [slug,name,val]=a.slice(i,i+3);const fd=fs.find(x=>x.name===name&&x.type==="string");const it=its.find(x=>x.slug===slug);if(!fd||!it)throw Error("not found "+slug+" "+name+" | fields: "+fs.filter(x=>x.type==="string").map(x=>x.name).join(", "));
console.log(slug,"|",it.fieldData[fd.id].value,"->",val);await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[fd.id]:{type:"string",value:val}}}]);}}finally{await f.disconnect();}
