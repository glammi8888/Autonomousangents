// Model pins (Megan Dec 19: "none of these posts i like except the one with the model" + "since she's gorgeous and have beautiful hair maybe it should send towards glow up kit"
// + "please consider storytelling between copywriting and images"). One model photo, the line on the pin talks about what you see, kit named, CTA pill.
// M2-M4 photos are Megan's Drive photos kept in the scratchpad (not in the public repo); re-download from Drive if wiped.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800;900&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.lg{position:absolute;left:50px;top:46px;height:150px}.tag{position:absolute;left:50px;top:215px;font-weight:800;font-size:28px;letter-spacing:.08em}
.w{position:absolute;left:50px;background:#fff;padding:24px 28px;font-weight:800;font-size:50px;line-height:1.05;letter-spacing:-.025em}
.p{position:absolute;left:50px;background:#F6C6D9;padding:20px 26px;font-weight:700;font-size:34px;line-height:1.15}.p small{display:block;font-weight:500;font-size:26px;margin-top:8px}
.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 58px;border-radius:999px;white-space:nowrap;z-index:5}
.url{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-weight:800;font-size:30px}</style>`;
const pin=(o)=>`<img class="bg" src="${o.src}" style="object-position:${o.pos}">${o.dark?'':'<div style="position:absolute;left:0;top:0;width:400px;height:280px;background:#fff"></div>'}<img class="lg" src="${LOGO}" style="${o.dark?'filter:invert(1)':''}">
<div class="tag" style="color:${o.dark?'#fff':'#111'}">THE 2027 ISSUE · <span style="color:${o.dark?'#F6C6D9':'#d6336c'}">FREE</span></div>
<div class="w" style="top:${o.y}px;width:${o.ww||470}px">${o.h}</div><div class="p" style="top:${o.y2}px;width:${o.pw||470}px">${o.s}<small>30 prompts + a 30-day challenge inside</small></div>
<div class="pill" style="${o.pillc||''}">get the free kit →</div><div class="url" style="color:${o.urlc||'#111'}">issue11.app</div>`;
const S={
'M1-hair-flip':pin({src:f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg'),pos:'45% 0%',dark:1,y:800,y2:935,h:'free 2027 glow up kit',s:'hair flip first. plan right after.'}),
'M2-side-eye':pin({src:P('h3'),pos:'50% 0%',dark:0,y:1000,y2:1135,h:'free 2027 glow up kit',s:'the look when your 2027 is already planned.',pw:560,pillc:'bottom:70px',urlc:'transparent'}),
'M3-windblown':pin({src:P('h2'),pos:'60% 0%',dark:0,y:980,y2:1115,h:'free 2027 glow up kit',s:'same hair. completely different plan.',pw:520}),
'M4-unwrap':pin({src:P('n1'),pos:'50% 30%',dark:0,y:960,y2:1095,h:'unwrap your 2027 glow up',s:'the free glow up kit is yours to open.',ww:560,pw:520,pillc:'bottom:70px',urlc:'transparent'}),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
