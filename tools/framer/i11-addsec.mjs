// usage: node i11-addsec.mjs <slug> "<before H2 text>" <section.json {"h2","html"}>  (adds H2 section + TOC line; no publish)
import { connect } from "framer-api";import fs from "fs";
const [slug,before,file]=process.argv.slice(2);const S=JSON.parse(fs.readFileSync(file));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);
if(v.includes(S.h2)){console.log("already");process.exit(0);}
const e=v.indexOf(before+"</h2>");if(e<0||v.indexOf(before+"</h2>",e+1)>0)throw new Error("heading not unique");const h=v.lastIndexOf("<h2",e);
const t=v.indexOf(before);if(t>=h)throw new Error("no toc line");const l=v.lastIndexOf("<li",t);
v=v.slice(0,l)+`<li data-preset-tag="p"><p dir="auto">${S.h2}</p></li>`+v.slice(l,h)+`<h2 dir="auto">${S.h2}</h2>`+S.html+v.slice(h);
await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log(slug,"section added");
}finally{await f.disconnect();}
