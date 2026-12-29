// usage: node i11-link-publish.mjs <target> "<anchor>" <src1> [src2...]  (env PUBLISH=1 to publish)
import { connect } from "framer-api";
const [target,anchor,...srcs]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const items=await bp.getItems();
for(const s of srcs){const it=items.find(i=>i.slug===s);let v=String(it.fieldData[body.id].value);
 if(v.includes("/blog/"+target+'"')){console.log("skip (already links)",s);continue;}
 const li=`<li data-preset-tag="p"><p><a href="/blog/${target}">${anchor}</a></p></li>`;
 const kr=v.match(/<p[^>]*><strong>Keep reading<\/strong><\/p>\s*<ul[^>]*>/);
 if(kr){const e=v.indexOf("</ul>",kr.index);v=v.slice(0,e)+li+v.slice(e);}
 else{const m=v.match(/<h2[^>]*>(?:<[^>]+>)*Frequently Asked Questions/);if(!m){console.log("no FAQ h2",s);continue;}
 v=v.replace(m[0],()=>`<p dir="auto"><strong>Keep reading</strong></p><ul dir="auto">${li}</ul>`+m[0]);}
 await bp.addItems([{id:it.id,slug:s,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log("linked",s,it.draft?"(draft)":"");}
if(process.env.PUBLISH){const ch=await f.getChangedPaths();const n=(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length;
 if(n>0){console.log("ABORT publish: page changes pending",JSON.stringify(ch));}else{const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}}
}finally{await f.disconnect();}
