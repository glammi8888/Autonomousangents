const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
// [id,bg,ink,accent,invertLogo,headline,bodyHTML,closer,foot]
const row=(a,b)=>`<div class="r"><span class="a">${a}</span><span class="b">${b}</span></div>`;
const PINS=[
['BP01','#FAF3EA','#141414','#C2185B',0,
 `what happens when your imagination is <i>years ahead</i> of your habits`,
 `<div class="k">give your vision board a tuesday</div>`+
 row('desire','pin the picture')+row('imagine','picture a normal tuesday in that life')+row('act','one small action this week')+row('evolve','swap a picture when you change'),
 `keep the board. give it a tuesday.`,{img:'lead-magnets/vision-board-kit/page-01.png',name:'2027 vision board kit',inside:'2 boards, a picture pack and the next steps'}],
['BP02','#141414','#F6EFE6','#F2A7C3',1,
 `it didn't manifest. and no, you <i>didn't block it.</i>`,
 `<div class="k">a slow month gives you 4 honest choices</div>`+
 row('1','keep going')+row('2','adjust')+row('3','pause')+row('4','let it go'),
 `a setback is not a verdict.`,{img:'lead-magnets/journaling-prompts/page-01.png',name:'2027 journal prompts',inside:'10 pages of prompts for the year you just had and the one coming'}],
['BP03','#FCE8EC','#141414','#C2185B',0,
 `what if we've been manifesting <i>wrong</i> this entire time`,
 `<div class="k">the old way → the new way</div>`+
 row('visualize and wait','imagine and participate')+row('all or nothing','try, learn, adjust')+row('perfect mindset','human and strategic')+row('one-time manifestation','a continuous loop'),
 `you don't have to see it to believe it. but you have to participate to create it.`,{img:'pinterest/kit-mockups/gu-01.png',name:'life glow up kit',inside:'30 chatgpt prompts and a 30 day challenge'}],
['BP04','#FF6633','#1F2A6B','#FFF3E8',0,
 `if "i am a millionaire" makes you <i>cringe,</i> read this`,
 `<div class="k">swap the finish line for what you do on the way</div>`+
 row('"i am rich"','"i check my balance without flinching"')+row('"money flows to me"','"i\'m someone who saves something every friday"')+row('your turn','"i\'m becoming someone who&nbsp;___"'),
 `fill the blank with a habit, not a result.`,{img:'lead-magnets/journaling-prompts/page-01.png',name:'2027 journal prompts',inside:'the money prompts are on page 6'}],
];
const PH={'BP01': ['e4.jpg', '50% 30%'], 'BP02': ['m26.jpg', '50% 8%'], 'BP03': ['e27.jpg', '50% 30%'], 'BP04': ['m24.jpg', '50% 72%']};
const html=([id,bg,ink,acc,inv,h,body,closer,kit])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400;1,600&family=Inter+Tight:wght@500;600;700&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;background:${bg};color:${ink};font-family:'Playfair Display';display:flex;flex-direction:column}
.ph{position:relative;height:640px;flex:0 0 640px;background:url(file://${R}/drafts/issue11-gift/rebrand-kit/img/${PH[id][0]}) center/cover;background-position:${PH[id][1]}}
.ph img{position:absolute;left:60px;top:50px;height:74px}
.ph .no{position:absolute;right:60px;top:66px;font-family:'Inter Tight';font-weight:700;font-size:24px;letter-spacing:.14em;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.4)}
.pn{flex:1;padding:50px 60px 54px;display:flex;flex-direction:column}
.h{font-size:72px;line-height:1.03;letter-spacing:-.015em;text-wrap:balance}
.box{margin-top:26px}
.k{font-family:'Inter Tight';font-weight:600;font-size:26px;color:${acc};margin-bottom:8px}
.r{display:flex;gap:24px;padding:9px 0;border-top:1.5px solid ${ink}22;font-size:31px;line-height:1.15}
.r .a{flex:0 0 280px;font-style:italic;opacity:.75}.r .b{flex:1}
.c{display:none}.sp{flex:1;min-height:20px}
.kit{display:flex;gap:28px;align-items:center;background:${ink};color:${bg};padding:22px}
.kit img{width:170px;border:2px solid ${bg}}
.kl{font-family:'Inter Tight';font-weight:700;font-size:22px;letter-spacing:.12em;color:${acc}}
.kn{font-size:48px;line-height:1.02;margin:6px 0 8px}
.ki{font-family:'Inter Tight';font-weight:500;font-size:25px;line-height:1.25;opacity:.9}
.kb{display:inline-block;margin-top:14px;background:${bg};color:${ink};font-family:'Inter Tight';font-weight:700;font-size:28px;padding:12px 22px}
</style></head><body>
<div class="ph"><img src="file://${R}/drafts/issue11-gift/rebrand-kit/img/logo-white.png"><div class="no">FREE KIT INSIDE</div></div>
<div class="pn"><div class="h">${h}</div><div class="box">${body}</div><div class="sp"></div>
<div class="kit"><img src="file://${R}/drafts/${kit.img}"><div><div class="kl">FREE PDF · ISSUE11.APP</div><div class="kn">${kit.name}</div><div class="ki">${kit.inside}</div><div class="kb">get the free kit →</div></div></div></div>
<script>document.fonts.ready.then(()=>{document.body.dataset.r=1})</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'-mag.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);
const ov=await p.evaluate(()=>Math.round(document.querySelector('.sp').getBoundingClientRect().height));
await p.screenshot({path:path.join(D,pin[0]+'-mag.png')});console.log(pin[0],'spare',ov)}
await b.close()})();
