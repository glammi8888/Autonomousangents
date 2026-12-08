const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P='#C2207E';
const sw=(o,n)=>`<div class="sw"><div class="o">${o}</div><div class="n">${n}</div></div>`;
const li=(a,b)=>`<div class="li"><span>${a}</span> ${b}</div>`;
const PINS=[
['BP01','#EAF6FF',`what happens when your imagination is years ahead of your habits`,
 `<div class="sub">give your vision board a tuesday:</div>`+li('desire','pin the picture')+li('imagine','a normal tuesday in that life')+li('act','one small action this week')+li('evolve','swap a picture when you change'),
 '2027 vision board kit'],
['BP02','#F6F3EE',`it didn't manifest. and no, you didn't block it.`,
 `<div class="sub">a slow month gives you 4 honest choices:</div><div class="big">keep going.<br>adjust.<br>pause.<br>let it go.</div><div class="cl">a setback is not a verdict.</div>`,
 '2027 journal prompts'],
['BP03','#D9B3FF',`what if we've been manifesting wrong this entire time`,
 sw('visualize and wait','imagine and participate')+sw('all or nothing','try, learn, adjust')+sw('perfect mindset','human and strategic')+sw('one-time manifestation','a continuous loop'),
 'life glow up kit'],
['BP04','#FF9A7A',`if "i am a millionaire" makes you cringe, read this`,
 sw('i am rich','i check my balance without flinching')+sw('money flows to me',"i'm someone who saves something every friday")+`<div class="li"><span>your turn</span> i'm becoming someone who&nbsp;___</div>`,
 '2027 journal prompts'],
];
const html=([id,bg,h,body,kit])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;background:${bg};color:#0D0D0D;font-family:'Inter Tight';padding:96px 80px 70px;display:flex;flex-direction:column}
.h{font-weight:800;font-size:100px;line-height:.98;letter-spacing:-.04em;text-wrap:balance}
.b{margin-top:70px}
.sub{font-weight:500;font-size:40px;color:${P};margin-bottom:22px}
.li{font-weight:500;font-size:50px;line-height:1.2;margin:0 0 30px}.li span{font-weight:800;color:${P}}
.big{font-weight:800;font-size:150px;line-height:1;letter-spacing:-.04em}
.cl{margin-top:44px;font-weight:500;font-size:48px}
.sw{margin:0 0 40px}.o{font-weight:400;font-size:42px;text-decoration:line-through;text-decoration-thickness:3px;opacity:.55}.n{font-weight:800;font-size:58px;letter-spacing:-.02em;line-height:1.1}
.sp{flex:1;min-height:20px}
.kit{align-self:flex-start;background:#0D0D0D;color:#fff;padding:26px 34px}
.kit small{display:block;font-weight:700;font-size:22px;letter-spacing:.14em;opacity:.75;margin-bottom:6px}
.kit b{font-weight:800;font-size:48px;letter-spacing:-.02em}
.cta{font-weight:800;font-size:44px;letter-spacing:-.02em;line-height:1.15}.cta{text-decoration:underline;text-decoration-thickness:4px;text-underline-offset:10px;text-decoration-color:#C2207E}
.cta2{margin-top:14px;font-weight:500;font-size:32px}
.f{margin-top:36px;display:flex;align-items:center;gap:18px;font-weight:500;font-size:26px}
</style></head><body>
<div class="h">${h}</div><div class="b">${body}</div><div class="sp" id="sp"></div>
<div class="cta">free pdf: the ${kit}</div><div class="cta2">link on this pin ↗</div>
<div class="f"><img src="${LOGO}" style="height:40px">issue11.app</div>
<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'-v3.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);
console.log(pin[0],'spare',await p.evaluate(()=>Math.round(document.getElementById('sp').getBoundingClientRect().height)));
await p.screenshot({path:path.join(D,pin[0]+'-v3.png')})}
await b.close()})();
