// publishes CMS changes only; aborts when any page change is pending
import { connect } from "framer-api";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const c=await f.getChangedPaths();const n=[...(c.added||[]),...(c.removed||[]),...(c.modified||[])];
if(n.some(p=>!String(p.path||p).includes("/blog")))console.log("ABORT",JSON.stringify(c));else{const p=await f.publish();await f.deploy(p.deployment.id);console.log("published",p.deployment.id);}}finally{await f.disconnect();}
