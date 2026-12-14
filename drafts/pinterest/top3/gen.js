// Top 3 formats, more of them (Megan Dec 14: "Top 3 in particular"). Lines from affirmations/BANK.md, word for word.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}</style>`;
// Spoiled by the Universe format: baby pink, left-aligned big sans, one emoji
const pink=(html,size=150)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:50%;transform:translateY(-50%);font-weight:400;font-size:${size}px;line-height:1.05;letter-spacing:-.03em">${html}</div><div class="url">issue11.app</div>`;
// Lucky girl syndrome format: white, centred lowercase
const white=(html,size=140)=>`<div style="position:absolute;inset:0;background:#fff"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:60px;right:60px;top:50%;transform:translateY(-50%);text-align:center;font-weight:400;font-size:${size}px;line-height:1.02;letter-spacing:-.04em">${html}</div><div class="url">issue11.app</div>`;
const PINS={
 'PK1-wake-up-to-money':pink('I wake<br>up to<br>money 💸',170),
 'PK2-luckiest-girl':pink("I'm the<br>luckiest girl<br>on the<br>planet 🍀",150),
 'PK3-thank-you-universe':pink('Thank you<br>universe<br>for all the<br>blessings ✨',150),
 'PK4-it-all-worked-out':pink('it all<br>worked<br>out 🤍',180),
 'WH1-richer-prettier':white('i only get<br>richer and<br>prettier',140),
 'WH2-dream-life':white('dream life<br>is on its way',130),
 'WH3-art-director':white("i'm the<br>art director<br>of my life",130),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
