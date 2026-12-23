// usage: node i11-refresh.mjs <slug> <new.json>  (sets Content, FAQ Schema, Title, SEO Title, SEO Description from json {body,faq,title,seo,desc}; keeps draft state; no publish)
import { connect } from "framer-api";import fs from "fs";
const [slug,file]=process.argv.slice(2);const N=JSON.parse(fs.readFileSync(file,"utf8"));
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const bp=(await f.getCollections()).find(c=>c.name==="Blog Posts");const fl=await bp.getFields();const F=Object.fromEntries(fl.map(x=>[x.name,x]));
const it=(await bp.getItems()).find(i=>i.slug===slug);const fd={};
if(N.body)fd[F["Content"].id]={type:"formattedText",value:N.body};
if(N.faq)fd[F["FAQ Schema"].id]={type:F["FAQ Schema"].type,value:N.faq};
for(const [k,n] of [["title","Title"],["seo","SEO Title"],["desc","SEO Description"]]) if(N[k]){if(!F[n])throw new Error("no field "+n);fd[F[n].id]={type:F[n].type,value:N[k]};}
await bp.addItems([{id:it.id,slug,draft:it.draft,fieldData:fd}]);console.log("updated",slug,Object.keys(fd).length,"fields; draft:",it.draft);}finally{await f.disconnect();}
