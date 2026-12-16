// VB in ISSUE11's tested pin formats (Megan Dec 14: "could you make it look more ISSUE11 like" / "or even use our already tested formats and adapt them in carousels").
// cover = pink card + emoji (Spoiled by the Universe, 10.2K) · inner = white minimal lowercase (lucky girl syndrome, 10.2K) · last = dark phone notes (Project: Personal Rebrand, 33.9K).
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}
.pg{position:absolute;top:70px;right:70px;font-weight:600;font-size:26px;color:#888}</style>`;
// MA · "how to manifest ANYTHING" hook (Megan Dec 16: "Bad style but good hook"). Our pink + Inter Tight, stacked words, no time promise.
const S={'MA-0':`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}">
<div style="position:absolute;left:80px;right:60px;top:190px;font-weight:400;font-size:168px;line-height:.98;letter-spacing:-.045em">how<br>to<br>manifest<br><span style="font-weight:700;letter-spacing:-.05em">ANYTHING</span><br>in 2027.</div>
<div style="position:absolute;left:80px;right:80px;top:1080px;font-size:50px;line-height:1.2;letter-spacing:-.02em">(the method that turns it<br>into actions) ✨</div>
<div style="position:absolute;left:80px;bottom:150px;font-size:34px;font-weight:500">free 2027 vision board kit at issue11.app →</div><div class="url">issue11.app</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
