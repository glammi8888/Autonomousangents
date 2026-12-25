// usage: node i11-story-swap.mjs <story.json> <imagesDir> <htmlDir> <slug,slug> ; re-uploads a story image and swaps its src/alt (found by the caption after it) in CMS + local html. No publish.
import { connect } from "framer-api";import fs from "fs";
const [j,dir,hd,s]=process.argv.slice(2);const L=JSON.parse(fs.readFileSync(j)).filter(o=>s.split(",").includes(o.slug));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const b=(await bp.getFields()).find(x=>x.type==="formattedText");const its=await bp.getItems();
for(const o of L){const it=its.find(i=>i.slug===o.slug);const a=await f.uploadImage({image:{bytes:new Uint8Array(fs.readFileSync(dir+"/"+o.img)),mimeType:"image/jpeg"},name:o.img,altText:o.alt});
const sw=v=>{const c=v.indexOf(o.cap);if(c<0)throw Error("no caption "+o.slug);const i=v.lastIndexOf("<img",c),e=v.indexOf(">",i)+1;return v.slice(0,i)+`<img src="${a.url}" alt="${o.alt}">`+v.slice(e);};
await bp.addItems([{id:it.id,slug:o.slug,draft:it.draft,fieldData:{[b.id]:{type:"formattedText",value:sw(String(it.fieldData[b.id].value))}}}]);
const p=hd+"/"+fs.readdirSync(hd).find(x=>x.startsWith(o.n+"-")&&x.endsWith(".html"));fs.writeFileSync(p,sw(fs.readFileSync(p,"utf8")));
const n=(await bp.getItems()).find(i=>i.slug===o.slug);console.log(o.slug,"draft",n.draft,String(n.fieldData[b.id].value).includes(a.url));}
}finally{await f.disconnect();}
