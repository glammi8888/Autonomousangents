// usage: node i11-head.mjs show | add "<html line>"   (adds to site headEnd custom code, keeps existing)
import { connect } from "framer-api";
const [cmd,line]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const cc=await f.getCustomCode();const cur=cc?.headEnd?.html||"";
if(cmd==="show"){console.log(JSON.stringify(Object.fromEntries(Object.entries(cc||{}).map(([k,v])=>[k,(v?.html||"").slice(0,300)])),null,1));}
else if(cmd==="add"){if(cur.includes(line)){console.log("already there");}else{await f.setCustomCode({html:(cur?cur+"\n":"")+line,location:"headEnd"});console.log("added");}}}finally{await f.disconnect();}
