import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const b=fl.find(x=>x.type==="formattedText"),q=fl.find(x=>x.name==="FAQ Schema");
const its=await bp.getItems();
const J=[
["how-to-make-a-magazine-cover","Layout Rules That Make It Look Real","Magazine Cover Design: Layout Rules That Make It Look Real",
 `<p dir="auto">Good magazine cover design comes down to three things: one strong photo, one big line and enough empty space around both. Start with these six rules.</p>`,
 "What makes a good magazine cover design?","One clear photo with room at the top for the title, one main cover line, two or three small ones and a single accent color taken from the photo. If you squint and can still read the title and the main line, the design works."],
["how-to-make-a-magazine","A 12-Page Plan You Can Copy","Magazine Template: A 12-Page Plan You Can Copy",
 `<p dir="auto">Use this as your magazine template. It works in Canva, Google Slides or on paper, because it tells you what goes on each page before you choose a single font.</p>`,
 "Is there a free magazine template I can use?","Yes. Copy the 12-page plan above for the inside pages. It works in Canva, Google Slides or on paper. For the front, our free Cover Studio at issue11.app/cover-studio puts your photo on a finished cover."]];
for(const [slug,k,n,intro,Q,A] of J){const it=its.find(i=>i.slug===slug);let v=String(it.fieldData[b.id].value);
 if(v.includes(n)){console.log(slug,"already");continue;}
 if(v.split(k).length!==3)throw new Error("count "+slug);
 v=v.split(k).join(n).replace(n+"</h2>",n+"</h2>"+intro);
 const i=v.indexOf("Frequently Asked Questions</h2>"),j=v.indexOf("<h3",i);if(i<0||j<0)throw new Error("faq");
 v=v.slice(0,j)+`<h3 dir="auto">${Q}</h3><p dir="auto">${A}</p>`+v.slice(j);
 const js=JSON.parse(it.fieldData[q.id].value);js.mainEntity.unshift({"@type":"Question",name:Q,acceptedAnswer:{"@type":"Answer",text:A}});
 await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:{[b.id]:{type:"formattedText",value:v},[q.id]:{type:q.type,value:JSON.stringify(js)}}}]);console.log(slug,"ok",js.mainEntity.length);}
}finally{await f.disconnect();}
