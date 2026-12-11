const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const V=[['DOER-H1','#C2207E'],['DOER-H2','#0D0D0D']];
const html=(id,ink)=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;1,800&family=Caveat+Brush&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;background:#F6F3EE;position:relative;font-family:'Inter Tight'}
.w{position:absolute;left:0;right:0;top:560px;text-align:center}
.dr{display:inline-block;position:relative;font-style:italic;font-weight:800;font-size:200px;letter-spacing:-.05em;color:#0D0D0D}
.dr svg{position:absolute;left:-30px;top:40px;width:calc(100% + 60px);height:200px;overflow:visible}
.doer{position:absolute;left:0;right:0;top:820px;text-align:center;color:#C2207E}
.hand{font-family:'Caveat Brush';font-size:250px;transform:rotate(-6deg);letter-spacing:-.01em}
.sans{font-style:italic;font-weight:800;font-size:200px;letter-spacing:-.05em}
.ft{position:absolute;left:70px;bottom:64px;font-family:'Inter Tight';font-style:normal}.ft img{height:52px;display:block;margin-bottom:12px}.ft span{font-weight:600;font-size:30px;color:#0D0D0D;letter-spacing:.01em}
</style></head><body><div class="w"><span class="dr">dreamer.<svg viewBox="0 0 900 200" preserveAspectRatio="none"><path d="M10 118 C 150 96, 300 112, 450 98 S 760 86, 890 92" stroke="${ink}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M30 132 C 200 112, 380 124, 560 108 S 800 100, 880 104" stroke="${ink}" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/></svg></span></div><div class="doer hand" style="color:${ink};top:800px">doer.</div><div class="ft"><img src="${LOGO}"><span>issue11.app</span></div>
<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,d] of V){const fl=path.join(D,id+'.html');fs.writeFileSync(fl,html(id,d));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')});fs.unlinkSync(fl)}
await b.close()})();
