// python3 build.py && node render.js : page PNGs, over-run check, PDF
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:816,height:1056},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/kit.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
const pg=await p.$$('.page');for(let i=0;i<pg.length;i++)await pg[i].screenshot({path:`${__dirname}/page-${String(i+1).padStart(2,'0')}.png`});
console.log(await p.evaluate(()=>[...document.querySelectorAll('.page')].map((g,i)=>{const r=g.getBoundingClientRect(),f=g.querySelector('.ft');let m=0,w=0;g.querySelectorAll('*').forEach(e=>{if(e.closest('.ft,.you,.cov,.mag'))return;const q=e.getBoundingClientRect();m=Math.max(m,q.bottom-r.top);w=Math.max(w,q.right-r.left)});return[i+1,m|0,w|0].join()}).join(' ')));
await p.pdf({path:__dirname+'/2027-Vision-Board-Kit-v3.pdf',width:'8.5in',height:'11in',printBackground:true});await b.close()})()
