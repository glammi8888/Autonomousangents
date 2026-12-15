import { connect } from "framer-api";
const SLUG="how-to-make-a-magazine", ANCHOR='<h3 dir="auto">Can I make a magazine for free?</h3>';
const QA=[["Where can I get a magazine printed?","For one or a few copies, use a print-on-demand magazine printer like Blurb or Mixam: you upload a PDF, pick the size and paper and they ship it. A local print shop works too if you want to see the paper first, and a home printer is fine for a draft on US Letter or A4. If you build your magazine in ISSUE11, you can order it as a printed Issue in the app."]];
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const F=Object.fromEntries(fl.map(x=>[x.name,x]));const body=fl.find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===SLUG);let v=String(it.fieldData[body.id].value);
if(v.includes(QA[0][0])){console.log("already");process.exit(0);}
if(!v.includes(ANCHOR))throw new Error("anchor missing");
v=v.replace(ANCHOR,QA.map(([q,a])=>`<h3 dir="auto">${q}</h3><p dir="auto">${a}</p>`).join("")+ANCHOR);
const js=JSON.parse(it.fieldData[F["FAQ Schema"].id].value);js.mainEntity.unshift(...QA.map(([q,a])=>({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}})));
await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v},[F["FAQ Schema"].id]:{type:F["FAQ Schema"].type,value:JSON.stringify(js)}}}]);
const nn=(await bp.getItems()).find(i=>i.slug===SLUG);console.log("draft:",nn.draft,"faqs:",JSON.parse(nn.fieldData[F["FAQ Schema"].id].value).mainEntity.length);
const ch=await f.getChangedPaths();const c=(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length;if(c>0)console.log("ABORT",JSON.stringify(ch));else{const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}}finally{await f.disconnect();}
