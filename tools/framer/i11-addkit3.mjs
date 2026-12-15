import { connect } from "framer-api";
const map={"travel-journal-ideas":'Want a few printed pages to start with? The free <a href="/rebrand-kit">2027 Life Glow Up Kit</a> is a magazine-style workbook you can tuck into your travel journal for the year ahead.',
"manifestation-methods":'Want one method on paper today? The free <a href="/rebrand-kit">2027 Life Glow Up Kit</a> is a printable, magazine-style workbook for writing down what you want next year and the small steps toward it.',
"pinterest-mood-board":'Ready to take your board off the screen? The free <a href="/rebrand-kit">2027 Life Glow Up Kit</a> is a printable, magazine-style workbook for turning your saves into a plan for the year.'};
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const items=await bp.getItems();
for(const [slug,txt] of Object.entries(map)){const it=items.find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);if(v.includes("/rebrand-kit")){console.log("skip",slug);continue;}
const m=v.match(/<h2[^>]*>(?:<[^>]+>)*Frequently Asked Questions/);if(!m)throw new Error("no faq "+slug);
v=v.replace(m[0],`<p dir="auto">${txt}</p>`+m[0]);
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log("kit",slug,it.draft);}
const ch=await f.getChangedPaths();const c=(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length;if(c>0){console.log("ABORT",JSON.stringify(ch));process.exit(2);}
const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}finally{await f.disconnect();}
