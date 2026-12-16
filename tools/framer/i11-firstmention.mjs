// usage: node i11-firstmention.mjs [APPLY=1 env to write + publish]. Links the first in-body "ISSUE11" (inside a <p>, before the FAQ heading, not already in a link) to https://issue11.app
import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const body=(await bp.getFields()).find(x=>x.type==="formattedText");
const items=await bp.getItems();let changed=[],skipped=[],updates=[];
for(const it of items){if(it.draft)continue;let v=String(it.fieldData[body.id]?.value||"");
 const faq=v.search(/<h2[^>]*>(?:<[^>]+>)*Frequently Asked Questions/);const end=faq<0?v.length:faq;
 const pre=v.slice(0,end);if(/href="https:\/\/(www\.)?issue11\.app\/?"/.test(pre)){skipped.push(it.slug+"(has)");continue;}
 let pos=-1;const re=/ISSUE11/g;let m;
 while((m=re.exec(pre))){const i=m.index;const lt=pre.lastIndexOf("<",i),gt=pre.lastIndexOf(">",i);if(lt>gt)continue;
  const lo=pre.lastIndexOf("<a",i),lc=pre.lastIndexOf("</a>",i);if(lo>lc)continue;
  const po=pre.lastIndexOf("<p",i),pc=pre.lastIndexOf("</p>",i);if(!(po>pc))continue;
  const ho=Math.max(pre.lastIndexOf("<h2",i),pre.lastIndexOf("<h3",i));if(ho>po)continue;
  pos=i;break;}
 if(pos<0){skipped.push(it.slug);continue;}
 v=v.slice(0,pos)+'<a href="https://issue11.app" rel="noopener" target="_blank">ISSUE11</a>'+v.slice(pos+7);
 changed.push(it.slug);updates.push({id:it.id,slug:it.slug,draft:it.draft,fieldData:{[body.id]:{type:"formattedText",value:v}}});}
console.log("would link:",changed.length);console.log("no eligible mention:",skipped.length,skipped.join(","));
if(process.env.APPLY){for(let i=0;i<updates.length;i+=20)await bp.addItems(updates.slice(i,i+20));
 const ch=await f.getChangedPaths();const c=(ch.added||[]).length+(ch.removed||[]).length+(ch.modified||[]).length;
 if(c>0){console.log("ABORT publish, page changes:",JSON.stringify(ch));}else{const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}}
}finally{await f.disconnect();}
