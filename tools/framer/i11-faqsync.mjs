// usage: node i11-faqsync.mjs <slug>  rebuilds FAQ Schema from the FAQ section of the body (no publish)
import { connect } from "framer-api";const s=process.argv[2];
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const b=fl.find(x=>x.type==="formattedText"),q=fl.find(x=>x.name==="FAQ Schema");
const it=(await bp.getItems()).find(i=>i.slug===s);const v=String(it.fieldData[b.id].value);const t=v.slice(v.indexOf("Frequently Asked Questions</h2>"));
const c=x=>x.replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&#39;|&rsquo;/g,"'").replace(/&quot;/g,'"').replace(/&amp;/g,"&").trim();
const m=[...t.matchAll(/<h3[^>]*>(.*?)<\/h3>\s*<p[^>]*>(.*?)<\/p>/gs)].map(x=>({"@type":"Question",name:c(x[1]),acceptedAnswer:{"@type":"Answer",text:c(x[2])}}));
const old=JSON.parse(it.fieldData[q.id].value).mainEntity.length;if(m.length<old){console.log("ABORT: found",m.length,"of",old);process.exit(1);}
await bp.addItems([{id:it.id,slug:s,draft:it.draft,fieldData:{[q.id]:{type:q.type,value:JSON.stringify({"@context":"https://schema.org","@type":"FAQPage",mainEntity:m})}}}]);console.log(s,"faq schema",old,"->",m.length);}finally{await f.disconnect();}
