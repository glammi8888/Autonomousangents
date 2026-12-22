// usage: node i11-inshort.mjs <slug> '<json ["b1","b2","b3"]>' ['<from>' '<to>']  adds "In short" box after the first paragraph (no publish); optional one exact replace in the first paragraph
import { connect } from "framer-api";
const [slug,J,from,to]=process.argv.slice(2);const B=JSON.parse(J);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);
if(v.includes("<strong>In short</strong>")){console.log("already");process.exit(0);}
const i=v.indexOf("</p>")+4;let first=v.slice(0,i);
if(from){if(first.split(from).length!==2)throw new Error("from not found once in first paragraph");first=first.replace(from,to);}
const box=`<blockquote><p dir="auto"><strong>In short</strong></p><ul dir="auto">${B.map(b=>`<li data-preset-tag="p"><p dir="auto">${b}</p></li>`).join("")}</ul></blockquote>`;
v=first+box+v.slice(i);
await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);
const back=String((await bp.getItems()).find(x=>x.slug===slug).fieldData[body.id].value);const k=back.indexOf("In short");console.log(slug,"draft:",it.draft,"|",back.slice(k-60,k+320));}finally{await f.disconnect();}
