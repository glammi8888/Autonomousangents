// usage: node i11-faqadd.mjs <slug> '<json [[q,a],...]>'  (adds FAQs at the top of the FAQ section + FAQ Schema; no publish)
import { connect } from "framer-api";
const [SLUG,J]=process.argv.slice(2);const QA=JSON.parse(J);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const F=Object.fromEntries(fl.map(x=>[x.name,x]));const body=fl.find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===SLUG);let v=String(it.fieldData[body.id].value);
if(v.includes(QA[0][0])){console.log("already");process.exit(0);}
const i=v.indexOf("Frequently Asked Questions</h2>");if(i<0)throw new Error("no FAQ h2");const j=v.indexOf("<h3",i);if(j<0)throw new Error("no h3");
v=v.slice(0,j)+QA.map(([q,a])=>`<h3 dir="auto">${q}</h3><p dir="auto">${a}</p>`).join("")+v.slice(j);
const js=JSON.parse(it.fieldData[F["FAQ Schema"].id].value||'{"@context":"https://schema.org","@type":"FAQPage","mainEntity":[]}');js.mainEntity.unshift(...QA.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a.replace(/<[^>]+>/g,"")}})));
await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v},[F["FAQ Schema"].id]:{type:F["FAQ Schema"].type,value:JSON.stringify(js)}}}]);
console.log(SLUG,"faqs now",js.mainEntity.length);}finally{await f.disconnect();}
