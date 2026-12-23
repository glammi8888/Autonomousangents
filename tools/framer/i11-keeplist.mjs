// usage: node i11-keeplist.mjs <slug> "<lead line>"  turns 3+ "Keep reading:" paragraphs in a row into one short list (keeps every link; no publish)
import { connect } from "framer-api";const [slug,lead]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);const n0=(v.match(/<a /g)||[]).length;
const m=v.match(/(?:<p[^>]*>Keep reading: (?:(?!<\/p>).)*<\/p>\s*){3,}/s);if(!m){console.log("no run");process.exit(0);}
const L=[...m[0].matchAll(/<p[^>]*>Keep reading: (.*?)\.?<\/p>/gs)].map(x=>x[1].charAt(0)==="<"?x[1].replace(/>([a-z])/,(_,c)=>">"+c.toUpperCase()):x[1].charAt(0).toUpperCase()+x[1].slice(1));
v=v.replace(m[0],()=>`<p dir="auto"><strong>${lead}</strong></p><ul>${L.map(x=>`<li data-preset-tag="p"><p dir="auto">${x}</p></li>`).join("")}</ul>`);
if((v.match(/<a /g)||[]).length!==n0)throw new Error("link count changed");
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log(slug,"listed",L.length,"links",n0);}finally{await f.disconnect();}
