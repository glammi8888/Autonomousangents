// Winning text pins, round 2 (Megan Dec 19: "We can use the terms you just scraped too or similar ones"; Spoiled by the Universe + lucky girl syndrome are in her top 3).
// Same two looks as gen.js (pink + emoji, white lowercase). Lines are agent drafts in the audience's words (design/editorial/LEXICON.md + viral scrape), Megan corrects.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}</style>`;
const pink=(html,size=150)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:50%;transform:translateY(-50%);font-weight:400;font-size:${size}px;line-height:1.05;letter-spacing:-.03em">${html}</div><div class="url">issue11.app</div>`;
const white=(html,size=140)=>`<div style="position:absolute;inset:0;background:#fff"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:60px;right:60px;top:50%;transform:translateY(-50%);text-align:center;font-weight:400;font-size:${size}px;line-height:1.02;letter-spacing:-.04em">${html}</div><div class="url">issue11.app</div>`;
const PINS={
 'PK5-locked-in':pink("I'm<br>locked in<br>for 2027 🔒",150),
 'PK6-let-go-to-level-up':pink('let go<br>to level<br>up ✨',170),
 'PK7-new-chapter':pink('new chapter<br>energy 🤍',150),
 'WH4-old-version':white('the old version<br>of me no longer<br>fits my future',120),
 'WH5-unrecognizable':white('unrecognizable<br>by next<br>december',130),
 'WH6-lucky-girl-2027':white('lucky girl<br>syndrome,<br>2027 edition',125),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
