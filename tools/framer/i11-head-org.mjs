// one-off Dec 29: drop the old Organization node from the API headEnd snippet (Megan's own Organization block has the same @id); keeps WebSite + Bing tag. No publish.
import { connect } from "framer-api";import fs from "fs";
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const c=(await f.getCustomCode()).headEnd;fs.writeFileSync("../headend-backup-dec29.html",c.html);
const h=c.html.replace(/(<script type="application\/ld\+json">)(.*?)(<\/script>)/s,(m,a,j,z)=>{const o=JSON.parse(j);const n=o["@graph"].filter(x=>x["@type"]!=="Organization");if(n.length!==o["@graph"].length-1)throw Error("unexpected graph");o["@graph"]=n;return a+JSON.stringify(o)+z;});
if(!h.includes("msvalidate.01"))throw Error("bing tag lost");await f.setCustomCode({html:h,location:"headEnd"});console.log((await f.getCustomCode()).headEnd.html);}finally{await f.disconnect();}
