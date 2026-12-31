const {chromium}=require('playwright');const D=__dirname;(async()=>{const b=await chromium.launch();
if(process.argv[2]=='mag'){const p=await b.newPage({viewport:{width:816,height:1040},deviceScaleFactor:2});await p.goto('file://'+D+'/magcover.html');await p.waitForTimeout(600);await p.screenshot({path:D+'/a/magcover.png'});return b.close()}
const only=process.argv.slice(2).map(Number);
await Promise.all([0,1,2].map(async w=>{const p=await b.newPage({viewport:{width:816,height:1056},deviceScaleFactor:2.5});await p.goto('file://'+D+'/kit.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);const g=await p.$$('.pg');for(let i=w;i<g.length;i+=3)if(!only.length||only.includes(i+1))await g[i].screenshot({path:`${D}/sample-${String(i+1).padStart(2,'0')}.jpg`,type:'jpeg',quality:88})}));
await b.close()})()
