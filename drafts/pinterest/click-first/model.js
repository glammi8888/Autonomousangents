// Model pins (Megan Dec 19: "none of these posts i like except the one with the model" + "since she's gorgeous and have beautiful hair maybe it should send towards glow up kit"
// + "please consider storytelling between copywriting and images"). One model photo, the line on the pin talks about what you see, kit named, CTA pill.
// M2-M4 photos are Megan's Drive photos kept in the scratchpad (not in the public repo); re-download from Drive if wiped.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;700;800;900&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.lg{position:absolute;left:50px;top:46px;height:150px}.tag{position:absolute;left:50px;top:215px;font-weight:800;font-size:28px;letter-spacing:.08em}
.w{position:absolute;left:50px;background:#fff;padding:24px 28px;font-weight:900;font-size:60px;line-height:1.03;letter-spacing:-.025em}
.p{position:absolute;left:50px;background:#F6C6D9;padding:20px 26px;font-weight:700;font-size:34px;line-height:1.15}.p small{display:block;font-weight:500;font-size:26px;margin-top:8px}
.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;background:#111;color:#fff;font-weight:800;font-size:44px;letter-spacing:-.02em;padding:26px 58px;border-radius:999px;white-space:nowrap;z-index:5}
.url{position:absolute;left:0;right:0;bottom:46px;text-align:center;font-weight:800;font-size:30px}</style>`;
const pin=(o)=>`<img class="bg" src="${o.src}" style="object-position:${o.pos}">${o.dark?'':'<div style="position:absolute;left:0;top:0;width:400px;height:280px;background:#fff"></div>'}<img class="lg" src="${LOGO}" style="${o.dark?'filter:invert(1)':''}">
<div class="tag" style="color:${o.dark?'#fff':'#111'}">THE 2027 ISSUE · <span style="color:${o.dark?'#F6C6D9':'#d6336c'}">FREE</span></div>
<div style="position:absolute;left:50px;bottom:${o.b||300}px;width:${o.ww||540}px"><div class="w" style="position:static">${o.h}</div><div class="p" style="position:static">${o.s}<small>${o.small||'30 prompts + a 30-day challenge inside'}</small></div></div>
<div class="pill" style="${o.pillc||''}">get the free kit →</div><div class="url" style="color:${o.urlc||'#111'}">issue11.app</div>`;
const S={
// Megan's hooks, Dec 19, word for word: "Ready to become your own dream girl?" / "Want to be a baddie?" / "Want to glow up this year?"
'M1-hair-flip':pin({src:f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg'),pos:'45% 0%',dark:1,y:770,y2:965,h:'want to glow up this year?',s:'get the free 2027 glow up kit'}),
'M2-side-eye':pin({src:P('h3'),pos:'50% 0%',dark:0,y:1000,y2:1135,h:'want to be a baddie?',s:'get the free 2027 glow up kit',ww:540,pw:540,pillc:'bottom:70px',urlc:'transparent',b:250}),
'M3-windblown':pin({src:P('h2'),pos:'60% 0%',dark:0,y:900,y2:1095,h:'ready to become your own dream girl?',s:'get the free 2027 glow up kit',ww:540,pw:540}),
'M5-haters':pin({src:P('h5'),pos:'50% 0%',dark:0,h:"don't give your haters another year of being right",s:'get the free 2027 glow up kit',ww:620,b:250,pillc:'bottom:70px;background:#F6C6D9;color:#111',urlc:'transparent'}),
'M6-your-issue':pin({src:f('drafts/lead-magnets/vision-board-kit/img/cover-d35.jpg'),pos:'45% 0%',dark:1,h:'a magazine about you',s:'start yours with the free kit',ww:520,b:250}),
'MG3-album-hand':pin({src:P('a1'),pos:'50% 30%',dark:0,h:'a magazine about you',s:'start yours with the free kit',ww:520,b:250,pillc:'bottom:70px',urlc:'transparent'}),
'MG4-baddies':pin({src:P('a2'),pos:'50% 30%',dark:0,h:'magazine for the baddies',s:'start yours with the free kit',ww:520,b:250,pillc:'bottom:70px',urlc:'transparent'}),
'MG4-baddies-only':pin({src:P('a2'),pos:'50% 30%',dark:0,h:'a personal magazine for baddies only',s:'start yours with the free kit',ww:520,b:250,pillc:'bottom:70px',urlc:'transparent'}),
'MG4-me-myself-and-i':pin({src:P('a2'),pos:'50% 30%',dark:0,h:'a magazine about me, myself and i',s:'start yours with the free kit',ww:520,b:250,pillc:'bottom:70px',urlc:'transparent'}),
'M7-baddify':pin({src:P('h4'),pos:'100% 0%',dark:0,h:'want to baddi-fy yourself in 2027?',s:'get the free 2027 glow up kit',ww:560,pw:560,b:250,pillc:'bottom:70px',urlc:'transparent'}),
'S1-dream-closet':pin({src:P('c1'),pos:'50% 50%',dark:0,h:"ready for your dream closet and everything else on your vision board?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'S2-baddie-wardrobe':pin({src:P('c2'),pos:'50% 50%',dark:0,h:"ready to get the life of your dreams?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'S3-mirror-unrecognizable':pin({src:P('q3'),pos:'50% 30%',dark:0,h:"ready to be unrecognizable by next december?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'S4-morning-routine':pin({src:P('q2'),pos:'50% 40%',dark:0,h:"ready for the morning routine of your dreams?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'S6-level-up':pin({src:P('r2'),pos:'50% 50%',dark:0,h:"want your whole life to level up?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'L1-discipline':pin({src:P('p12'),pos:'50% 30%',dark:0,h:"want to level up your discipline?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'L2-manifestation':pin({src:P('q1'),pos:'50% 40%',dark:0,h:"want to level up your manifestation?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 journal prompts: 30 prompts + a letter from future you'}),
'L3-looks':pin({src:P('g5'),pos:'50% 20%',dark:0,h:"want to level up your looks?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'L4-whole-life':pin({src:P('p10'),pos:'50% 20%',dark:0,h:"want an entire life glow up?",s:"click here if you know deep down that you're meant for more",ww:640,pw:640,b:250,pillc:'bottom:70px',urlc:'transparent',small:'the free 2027 glow up kit: 30 prompts + a 30-day future self challenge'}),
'M4-unwrap':pin({src:P('n1'),pos:'50% 30%',dark:0,h:'unwrap your 2027 glow up',s:'the free glow up kit is yours to open.',ww:540,pw:540,pillc:'bottom:70px',urlc:'transparent',b:250}),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
