import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const re=/[^.>]{0,60}\b(isn't|is not|aren't|wasn't|not)\b[^.<]{0,50}[.,;:] (It's|It is|They're|That's|This is|but)\b[^.<]{0,50}/g;let n=0;
for(const it of await bp.getItems()){const v=String(it.fieldData[body.id]?.value||"");let m;while((m=re.exec(v))){n++;console.log(it.slug,"|",m[0].trim());}}console.log("hits",n);}finally{await f.disconnect();}
