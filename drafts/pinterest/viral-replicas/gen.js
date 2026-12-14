const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight',sans-serif;background:#F4F4F2;color:#0D0D0D}
.j{position:absolute;left:70px;right:70px;font-weight:500;line-height:1.02;letter-spacing:-.03em}.row{display:flex;justify-content:space-between}
.ft{position:absolute;left:70px;bottom:60px}.ft img{height:44px;display:block;margin-bottom:10px}.ft span{font-weight:600;font-size:28px}</style>`;
const ft=`<div class="ft"><img src="${LOGO}"><span>issue11.app</span></div>`;
const just=(rows,size,top)=>`<div class="j" style="top:${top}px;font-size:${size}px">${rows.map(r=>`<div class="row">${r.map(w=>`<span>${w}</span>`).join('')}</div>`).join('')}</div>`;
const bank=(rows)=>`<div style="position:absolute;left:70px;right:70px;top:250px;background:#fff;border-radius:44px;box-shadow:0 6px 30px rgba(0,0,0,.08);padding:20px 60px">${rows.map(([h,a],i)=>`<div style="padding:46px 0;${i?'border-top:2px solid #e6e6e6':''}"><div style="font-weight:700;font-size:34px;letter-spacing:.02em">${h}</div><div style="font-weight:500;font-size:30px;color:#666;margin-top:8px">Available Balance</div><div style="font-weight:700;font-size:78px;letter-spacing:-.02em;margin-top:6px">${a}</div></div>`).join('')}</div>`;
const PINS={
 'R1-my-year':just([['★','2027','is'],['going','to'],['be','my'],['YEAR']],170,230),
 'R2-for-real':just([['★','2027','is'],['my','year'],['for','real'],['this','time']],170,230),
 'R3-universe':bank([['FROM THE UNIVERSE','$10,000.00'],['BUSINESS ACCOUNT · FROM THE UNIVERSE','$25,000.00'],['SAVINGS ACCOUNT · FROM THE UNIVERSE','$100,000.00']]),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}${ft}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
