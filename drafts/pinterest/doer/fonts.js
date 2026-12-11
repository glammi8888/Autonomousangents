const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const F=[['Caveat Brush',250],['Homemade Apple',170],['Reenie Beanie',290],['Nothing You Could Do',190],['Rock Salt',150],['Sedgwick Ave',240],['La Belle Aurore',210],['Nanum Pen Script',300]];
const ink='#C2207E';
const html=(f,sz)=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;1,800&family=${f.replace(/ /g,'+')}&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;background:#F6F3EE;position:relative;font-family:'Inter Tight'}
.w{position:absolute;left:0;right:0;top:560px;text-align:center}
.dr{display:inline-block;position:relative;font-style:italic;font-weight:800;font-size:200px;letter-spacing:-.05em;color:#0D0D0D}
.dr svg{position:absolute;left:-30px;top:40px;width:calc(100% + 60px);height:200px;overflow:visible}
.doer{position:absolute;left:0;right:0;top:810px;text-align:center;color:${ink};font-family:'${f}';font-size:${sz}px;transform:rotate(-6deg)}
.ft{position:absolute;left:70px;bottom:64px}.ft img{height:52px;display:block;margin-bottom:12px}.ft span{font-weight:600;font-size:30px;color:#0D0D0D}
.lab{position:absolute;right:40px;top:40px;font-size:28px;color:#999}
</style></head><body><div class="lab">${f}</div><div class="w"><span class="dr">dreamer.<svg viewBox="0 0 900 200" preserveAspectRatio="none"><path d="M10 118 C 150 96, 300 112, 450 98 S 760 86, 890 92" stroke="${ink}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M30 132 C 200 112, 380 124, 560 108 S 800 100, 880 104" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/></svg></span></div><div class="doer">doer.</div><div class="ft"><img src="${LOGO}"><span>issue11.app</span></div>
<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
let i=1;for(const [f,sz] of F){const fl=path.join(D,'f.html');fs.writeFileSync(fl,html(f,sz));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,`font-${i++}.png`)})}
fs.unlinkSync(path.join(D,'f.html'));await b.close()})();
