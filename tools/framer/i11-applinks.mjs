import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
let none=[],ctaOnly=[],both=0;
for(const it of await bp.getItems()){if(it.draft)continue;const v=String(it.fieldData[body.id]?.value||"");const n=(v.match(/href="https:\/\/(www\.)?issue11\.app\/?"/g)||[]).length;const named=/ISSUE11/.test(v.replace(/Written by:[^<]*<\/?[^>]*>?\s*ISSUE11/,""));
if(n===0)none.push(it.slug);else if(n===1)ctaOnly.push(it.slug);else both++;}
console.log("no app link:",none.length,none.join(","));console.log("CTA link only:",ctaOnly.length);console.log("2+ app links:",both);}finally{await f.disconnect();}
