import { connect } from "framer-api";
const map={"birthday-magazine":'Want a magazine about your own year, not only someone else\'s? <a href="https://issue11.app" rel="noopener" target="_blank">ISSUE11</a>, our app, is Pinterest meets a habit tracker: you save what you want, pick up to three manifestations and get one to three small actions a week. The reward for showing up is a personal magazine filled with your saves and your wins.',
"morning-journal-prompts":'Want your morning pages to turn into something you actually do? <a href="https://issue11.app" rel="noopener" target="_blank">ISSUE11</a>, our app, is Pinterest meets a habit tracker: you save what you want, pick up to three manifestations and get one to three small actions a week. The reward is a personal magazine of your saves and your wins.'};
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const items=await bp.getItems();
for(const [slug,txt] of Object.entries(map)){const it=items.find(i=>i.slug===slug);let v=String(it.fieldData[body.id].value);if(/href="https:\/\/issue11\.app"[^>]*>ISSUE11<\/a>, our app/.test(v)){console.log("skip",slug);continue;}
const m=v.match(/<h2[^>]*>(?:<[^>]+>)*Frequently Asked Questions/);if(!m)throw new Error("no faq "+slug);
v=v.replace(m[0],`<p dir="auto">${txt}</p>`+m[0]);
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}}]);console.log("kit",slug,it.draft);}
const ch=await f.getChangedPaths();const c=(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length;if(c>0){console.log("ABORT",JSON.stringify(ch));process.exit(2);}
const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}finally{await f.disconnect();}
