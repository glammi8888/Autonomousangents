import { connect } from "framer-api";
const SLUG="bucket-list-ideas", ANCHOR='<h3 dir="auto">How many things should be on a bucket list?</h3>';
const QA=[["What are some interesting bucket list ideas?","Pick ones that are a little odd and very you: sleep under the northern lights, take a class in something you are bad at, eat at a counter in another country where you do not speak the language, write a letter to yourself to open in 10 years, see your favorite artist live from the front row or learn to make one dish from your family really well. The best ones make a good story afterwards."]];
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
