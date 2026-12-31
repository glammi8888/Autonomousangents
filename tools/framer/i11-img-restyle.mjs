// usage: node i11-img-restyle.mjs <map.json [[file,slug,captionStart]]> <imagesDir> <backup.json>  swaps a story image's src (found by the caption after it), keeps alt + caption. No publish.
import { connect } from "framer-api";import fs from "fs";
const [m,dir,bk]=process.argv.slice(2);const M=JSON.parse(fs.readFileSync(m));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const b=(await bp.getFields()).find(x=>x.type==="formattedText");const its=await bp.getItems();const V={},old=[];
const plan=M.map(([file,slug,cap])=>{const it=its.find(i=>i.slug===slug);if(!it)throw Error("no "+slug);V[slug]??={it,v:String(it.fieldData[b.id].value)};const v=V[slug].v.replace(/&#39;|&#x27;/g,"'");const raw=V[slug].v;let c=raw.indexOf("<em>"+cap);if(c<0)c=raw.indexOf("<em>"+cap.replace(/'/g,"&#39;"));if(c<0)throw Error("caption not found "+slug+" "+cap);const i=raw.lastIndexOf("<img",c);const tag=raw.slice(i,raw.indexOf(">",i)+1);if(i<0||c-i-tag.length>60)throw Error("image not next to caption "+slug);return {file,slug,tag};});
for(let k=0;k<plan.length;k+=5)await Promise.all(plan.slice(k,k+5).map(async p=>{const alt=(p.tag.match(/alt="([^"]*)"/)||[])[1]||"";const a=await f.uploadImage({image:{bytes:new Uint8Array(fs.readFileSync(dir+"/"+p.file+".jpg")),mimeType:"image/jpeg"},name:p.file+"-vol1",altText:alt});p.url=a.url;}));
for(const p of plan){old.push([p.slug,p.tag]);const s=V[p.slug];s.v=s.v.replace(p.tag,()=>p.tag.replace(/src="[^"]*"/,`src="${p.url}"`));}
fs.writeFileSync(bk,JSON.stringify(old,null,1));
await bp.addItems(Object.entries(V).map(([slug,s])=>({id:s.it.id,slug,draft:s.it.draft,fieldData:{[b.id]:{type:"formattedText",value:s.v}}})));
const n=await bp.getItems();let ok=0;for(const p of plan)if(String(n.find(i=>i.slug===p.slug).fieldData[b.id].value).includes(p.url.split("?")[0]))ok++;console.log("swapped",ok,"of",plan.length);
}finally{await f.disconnect();}
