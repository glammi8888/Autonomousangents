// replaces the retired "You've saved enough. Do something with it." line in LIVE posts (Megan Dec 24: "Yes replace it in all the older articles"). No publish.
import { connect } from "framer-api";
const NEW="<strong>Your vision board is the life you want. Start living it.</strong> ISSUE11 helps you take the next small step, and your own magazine is the reward. ";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const b=(await bp.getFields()).find(x=>x.type==="formattedText");
const out=[];let q=0,c=0;for(const it of await bp.getItems()){if(it.draft)continue;const v0=String(it.fieldData[b.id].value);
let v=v0.replace(/<blockquote[^>]*>\s*<p[^>]*>You(?:'|’|&#39;)ve saved enough\. Do something with it\.<\/p>\s*<\/blockquote>/g,()=>{q++;return "";})
.replace(/<strong>You(?:'|’|&#39;)ve saved enough\. Do something with it\.<\/strong>[^<]*/g,()=>{c++;return NEW;})
.replace(/ve saved enough workout videos\./g,"ve watched enough workout videos.");
if(v===v0)continue;if(!/Join the waitlist/.test(v)||v.length<v0.length*0.95){console.log("SKIP check",it.slug);continue;}
out.push({id:it.id,slug:it.slug,draft:false,fieldData:{[b.id]:{type:"formattedText",value:v}}});}
console.log("items",out.length,"quotes",q,"closers",c);
for(let i=0;i<out.length;i+=15){await bp.addItems(out.slice(i,i+15));}
const left=(await bp.getItems()).filter(i=>!i.draft&&String(i.fieldData[b.id].value).includes("saved enough")).map(i=>i.slug);console.log("live left",left);
console.log("changed pages",JSON.stringify(await f.getChangedPaths()));}finally{await f.disconnect();}
