// usage: node i11-upimg.mjs <png> <name> "<alt>"  -> prints framerusercontent URL (no CMS change, no publish)
import { connect } from "framer-api";import fs from "fs";
const [file,name,alt]=process.argv.slice(2);
const f=await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD",process.env.FRAMER_API_KEY_ISSUE11landing);
try{const a=await f.uploadImage({image:{bytes:new Uint8Array(fs.readFileSync(file)),mimeType:"image/png"},name,altText:alt});console.log(a.url);}finally{await f.disconnect();}
