// usage: node i11-story.mjs <story.json> <imagesDir> <htmlDir> ; uploads each story image and puts it + a caption in the start/end of the named H2 section, in the CMS and the local html. No publish.
import { connect } from "framer-api";import fs from "fs";
const [j,dir,hd]=process.argv.slice(2);const L=JSON.parse(fs.readFileSync(j));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
const norm=s=>s.replace(/<[^>]*>/g,"").replace(/’|&#39;|&#x27;/g,"'").trim();
function put(v,o,html){const hs=[...v.matchAll(/<h[23][^>]*>.*?<\/h[23]>/gs)];const k=hs.findIndex(m=>norm(m[0])===o.h);if(k<0)throw Error("no h2 "+o.slug);
const at=o.pos==="start"?hs[k].index+hs[k][0].length:hs[k+1].index;return v.slice(0,at)+html+v.slice(at);}
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const b=(await bp.getFields()).find(x=>x.type==="formattedText");let its;
for(const o of L){its=await bp.getItems();const it=its.find(i=>i.slug===o.slug);let v=String(it.fieldData[b.id].value);if(v.includes(o.cap)){console.log("already",o.slug);continue;}fs.writeFileSync(`../bk-${o.slug}.html`,v);
const a=await f.uploadImage({image:{bytes:new Uint8Array(fs.readFileSync(dir+"/"+o.img)),mimeType:"image/jpeg"},name:o.img,altText:o.alt});
const html=`<img src="${a.url}" alt="${o.alt}"><p><em>${o.cap}</em></p>`;v=put(v,o,html);
await bp.addItems([{id:it.id,slug:o.slug,draft:it.draft,fieldData:{[b.id]:{type:"formattedText",value:v}}}]);
const p=hd+"/"+fs.readdirSync(hd).find(x=>x.startsWith(o.n+"-")&&x.endsWith(".html"));try{fs.writeFileSync(p,put(fs.readFileSync(p,"utf8"),o,"\n"+html+"\n"));}catch(e){console.log("local html older than CMS, skipped",o.slug);}
const n=(await bp.getItems()).find(i=>i.slug===o.slug);const nv=String(n.fieldData[b.id].value);console.log(o.slug,"draft",n.draft,"img",(nv.match(/<img[^>]*>/g)||[]).join(" ").slice(0,200),"cap",nv.includes(o.cap));}
}finally{await f.disconnect();}
