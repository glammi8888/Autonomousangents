// GG · "the only girl's guide before 2027" (Megan Dec 18: "I love the girlhood formats"). Format from @girlhood "20 little things to do before 2027"; list remixed in our words.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p;
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;800;900&family=Pinyon+Script&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;background:#fff;color:#111}
.dots{position:absolute;inset:0;background:#f7f7f5;background-image:radial-gradient(#b9b9b9 2.2px,transparent 2.4px);background-size:40px 40px}
.li{position:absolute;left:80px;right:80px;top:120px;font-weight:600;font-size:43px;line-height:1.28}.li div{margin:0 0 34px}
.logo{position:absolute;left:50%;top:44px;height:50px;transform:translateX(-50%);z-index:3}</style>`;
const list=(start,items)=>`<div class="dots"></div><img class="logo" src="${LOGO}"><div class="li" style="top:150px">${items.map((t,i)=>`<div>${start+i}. ${t}</div>`).join('')}</div>`;
const cover=(t,s,img,pos)=>`<img class="logo" src="${LOGO}"><div style="position:absolute;left:0;right:0;top:140px;text-align:center;font-weight:900;font-size:128px;line-height:1.04;letter-spacing:-.045em">${t}</div>
<div style="position:absolute;left:0;right:0;top:410px;text-align:center;font-family:'Pinyon Script';font-size:140px;line-height:1">${s}</div>
<img src="${f(img)}" style="position:absolute;left:0;bottom:0;width:1000px;height:900px;object-fit:cover;object-position:${pos}">
<div style="position:absolute;left:0;right:0;top:600px;height:180px;background:linear-gradient(#fff,rgba(255,255,255,0))"></div>`;
const S={
'GG-0':cover('the only<br>girl\'s guide','before 2027','drafts/lead-magnets/vision-board-kit/img/howto-d44.jpg','50% 0%'),
'GG-1':list(1,['look back at what 2026 taught you.','check your wrapped, then start a 2027 playlist.','clean out your camera roll.','unfollow anything that makes you feel bad.','write down your top 10 memories of 2026.','turn your pinterest boards into a 2027 vision board.','cook one recipe you saved.','finish the book on your nightstand.','sell what you don\'t wear.','new lock screen for 2027.']),
'GG-2':list(11,['write 10 things you want to experience in 2027.','pick 3 places you\'re actually going.','delete the apps you never open.','sort your notes and screenshots.','watch the movie you keep saving for later.','learn one thing just for fun.','back up your favorite photos.','pick your word for 2027.','write a letter from future you.','look at your january goals and notice what changed.']),
'GG-3':`<div class="dots"></div><img class="logo" src="${LOGO}"><div style="position:absolute;left:90px;right:90px;top:430px;text-align:center;font-weight:600;font-size:46px;line-height:1.4">and don't stop at a list.<br>give 2027 one small action a week, be proud of what 2026 taught you, and keep going even when it feels slow.<br><br>that's how dream lives actually happen 🤍</div>`,
'GG-4':cover('follow for more ✨','','drafts/lead-magnets/journaling-prompts/img/cover-d34.jpg','50% 8%').replace('top:600px;height:180px','top:600px;height:180px')+`<div style="position:absolute;left:0;right:0;top:330px;text-align:center;font-weight:500;font-size:38px;line-height:1.35">+ the free 2027 journal prompts<br>(the letter from future you is in there)</div>
<div style="position:absolute;left:50%;transform:translateX(-50%);top:470px;background:#111;color:#fff;font-weight:800;font-size:42px;padding:22px 52px;border-radius:999px;white-space:nowrap;z-index:3">issue11.app/free-kits →</div>`};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(S)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
