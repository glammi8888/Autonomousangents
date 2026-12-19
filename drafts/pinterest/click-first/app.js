// App-keyword pins in the soft-pink listicle look Megan sent (Dec 19): gradient, condensed serif title, handwritten lines, gold stars, photo in an arch.
// Photos are Megan's Drive photos kept in the scratchpad (not in the public repo). Her stickers go in the .st layer when they arrive.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Caveat:wght@500;700&family=Inter+Tight:wght@800&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:linear-gradient(180deg,#fff3f8 0%,#fbe0ec 55%,#f6c6d9 100%);color:#111;font-family:'Caveat',cursive}
.lb{position:absolute;left:50%;top:50px;transform:translateX(-50%);border:2px dotted #111;padding:14px 34px;background:rgba(255,255,255,.5)}.lb img{height:92px;display:block}
.t{position:absolute;left:60px;right:60px;top:250px;text-align:center;font-family:'Instrument Serif',serif;font-size:128px;line-height:.95;letter-spacing:-.035em}
.sub{position:absolute;left:90px;right:90px;text-align:center;font-weight:500;font-size:46px;line-height:1.1}
.ph{position:absolute;left:190px;width:620px;height:640px;border-radius:310px 310px 28px 28px;object-fit:cover}
.star{position:absolute;color:#d4af37;font-family:'Inter Tight',sans-serif}
.kit{position:absolute;left:90px;right:90px;text-align:center;font-weight:700;font-size:40px;bottom:200px;line-height:1.05}
.pill{position:absolute;left:50%;transform:translateX(-50%);bottom:90px;background:#111;color:#fff;font-family:'Inter Tight',sans-serif;font-weight:800;font-size:42px;padding:24px 56px;border-radius:999px;white-space:nowrap}</style>`;
const CTA="click here if you know deep down that you're meant for more";
const G='the free 2027 glow up kit',J='the free 2027 journal prompts',V='the free 2027 vision board kit';
const SK='file:///tmp/claude-0/s/219075174928/scratchpad/stickers/ISSUE11-Pinterest-Stickers/';
const stk=(l)=>l.map((n,k)=>{const pos=[['left:10px;top:730px;width:230px'],['right:10px;top:690px;width:215px'],['right:20px;top:985px;width:215px']][k];return `<img src="${SK}${n}.png" style="position:absolute;${pos};z-index:3">`}).join('');
const star='<span class="star" style="left:60px;top:1130px;font-size:44px">✦</span>';
const a=(src,pos,h,small,tsz,sk)=>`<div class="lb"><img src="${LOGO}"></div><div class="t" style="font-size:${tsz}px">${h}</div><div class="sub" style="top:555px">${CTA}</div><img class="ph" src="${P(src)}" style="top:700px;height:540px;object-fit:cover;object-position:${pos}">${stk(sk)}${star}<div class="kit" style="font-size:44px;bottom:185px">${small}</div><div class="pill">get the free kit →</div>`;
const S={
'APP2-habit-tracker':a('p5','50% 0%',"one small action a day. that's the whole tracker.",G,104,['Wellness/Tumbler','Career and money/New-phone','Style/Sneakers']),
'APP3-vision-board-phone':a('p8','62% 30%','your 2027 vision board, but it lives on your phone',V,104,['Career and money/New-phone','Career and money/Laptop','Style/Pink-Lucky-Star-Charm']),
'APP4-self-improvement':a('q6','50% 30%','self improvement for girls who want to become unrecognizable',G,92,['Little joys/Reading-time','Beauty/Skincare','Style/Sneakers']),
'APP5-morning-journal':a('q4','50% 40%','5 minutes, one thing, every morning',J,112,['Little joys/Reading-time','Little joys/Sleep-mask','Treats/Strawberry-matcha']),
'APP6-personal-growth':a('p4','50% 0%','personal growth, but make it pretty',G,112,['Beauty/Perfume','Style/Heels','Style/Pink-Lucky-Star-Charm']),
'APP7-manifest-action':a('p7','62% 50%','manifest it, then do the one small thing',V,104,['Home/Dream-house','Love and life/Love-letter','Style/Pink-Lucky-Star-Charm']),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
