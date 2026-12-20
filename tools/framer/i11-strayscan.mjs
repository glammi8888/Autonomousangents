import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const re=/[^.>]{0,60}\. (It|They|This|That|And|But)\.<\/p>/g;let n=0;
for(const it of await bp.getItems()){const v=String(it.fieldData[body.id]?.value||"");let m;while((m=re.exec(v))){n++;console.log(it.slug,"|",m[0]);}}console.log("hits",n);}finally{await f.disconnect();}
