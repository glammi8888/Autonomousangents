import { connect } from "framer-api";
const SLUG="personal-magazine", ANCHOR='<h3 dir="auto">Where can I print a personal magazine?</h3>';
const QA=[["Can I print my vision board as a magazine?","Yes. Sort the images on your vision board into pages, one goal or area of life per page, add a cover and a few lines of your own words, then export it as a PDF. Print it at home or with a print-on-demand magazine service like Blurb or Mixam. ISSUE11 does the layout for you: it turns your saves into a personal magazine you can order as a printed Issue."]];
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
