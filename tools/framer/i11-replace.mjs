import { connect } from "framer-api";
const [slug,from,to]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const it=(await bp.getItems()).find(i=>i.slug===slug);const v=String(it.fieldData[body.id].value);const n=v.split(from).length-1;
if(n!==1){console.log("matches:",n,"abort");process.exit(1);}
await bp.addItems([{id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v.split(from).join(to)}}}]);
const ch=await f.getChangedPaths();console.log("replaced; pagechanges:",(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length);}finally{await f.disconnect();}
