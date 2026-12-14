import { connect } from "framer-api";
const SLUG="vision-board-for-manifestation", ANCHOR='<h3 dir="auto">Does a vision board for manifestation work?</h3>';
const QA=[["How do I make my vision board actually work?","Pick one thing on the board and give it a small action you can do this week, like booking the class or putting $20 aside. Keep the board where you see it daily, look at it for a minute in the morning and swap out anything that no longer feels like you. The board reminds you; the small actions are what change things."],
["How do I use a vision board every day?","Keep it somewhere you already look: your phone lock screen, the bathroom mirror or next to your desk. Each morning spend 60 seconds on one image and ask what one small step toward it looks like today. At night, note one thing you did toward it."]];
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
