import { connect } from "framer-api";
const SLUG="how-to-stop-overthinking", ANCHOR='<h3 dir="auto">Is overthinking a sign of anxiety?</h3>';
const QA=[["How do I stop overthinking and relax?","Give your body something to do first: take 5 slow breaths with a longer exhale, then a 5-minute walk or a warm shower. Then give your mind a container: write the loop down, circle the one part you can act on and park the rest for tomorrow. If the loop keeps coming back most days, talking to a therapist or doctor can help."]];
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
