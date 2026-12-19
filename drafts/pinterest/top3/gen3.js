// Round 3: the two phrases that started the boom (Megan, Dec 19: "it's when lucky girl syndrome and spoiled by the universe started booming").
// Same two winning looks as gen.js. Not a copy of the live originals: different wording, emoji and colour pairing so Pinterest sees new pins.
// Lines: "oh the universe loooves me" is a real viral pin line (Dec 19 scrape, 1,031 reactions) in Megan's stretched-letters style; others from BANK.md or reworded from it.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;700&display=swap"><style>*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;font-family:'Inter Tight','Noto Color Emoji',sans-serif;color:#111}
.tl{position:absolute;left:50%;top:44px;height:76px;transform:translateX(-50%)}.url{position:absolute;left:0;right:0;bottom:56px;text-align:center;font-weight:700;font-size:28px}</style>`;
const pink=(html,size=150)=>`<div style="position:absolute;inset:0;background:#F6C6D9"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:80px;right:60px;top:50%;transform:translateY(-50%);font-weight:400;font-size:${size}px;line-height:1.05;letter-spacing:-.03em">${html}</div><div class="url">issue11.app</div>`;
const white=(html,size=140)=>`<div style="position:absolute;inset:0;background:#fff"></div><img class="tl" src="${LOGO}"><div style="position:absolute;left:60px;right:60px;top:50%;transform:translateY(-50%);text-align:center;font-weight:400;font-size:${size}px;line-height:1.02;letter-spacing:-.04em">${html}</div><div class="url">issue11.app</div>`;
const PINS={
 'SP1-spoiled-white':white('spoiled by<br>the universe 🎀',150),
 'SP2-universe-spoils-me':pink('the universe<br>really spoils<br>me ⭐',150),
 'SP3-universe-loves-me':pink('oh, the universe<br>loooves me 💗',135),
 'LG1-lucky-girl-pink':pink('lucky girl<br>syndrome 🍀',170),
 'LG2-everything-works-out':white('i have lucky girl<br>syndrome and<br>everything works<br>out for me',105),
 'LG3-lucky-girl-era':white('lucky girl era.<br>spoiled by<br>the universe.',125),
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
