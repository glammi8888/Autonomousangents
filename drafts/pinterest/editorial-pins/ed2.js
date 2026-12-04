// Editorial v2 (Megan, Dec 4: "These look great but less compelling" / "Also image doesn't match the text").
// Fix: every photo shows what the line is about; the line is a real question or promise with a payoff, bigger.
const {chromium}=require('/opt/node22/lib/node_modules/playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const f=p=>'file://'+R+'/'+p, VB=n=>f('drafts/lead-magnets/vision-board-kit/img/'+n+'.jpg');
const CSS=`*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#0D0D0D;font-family:'Inter Tight';color:#fff}
.ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.sh{position:absolute;left:0;right:0;bottom:0;height:760px;background:linear-gradient(to bottom,rgba(0,0,0,0),rgba(0,0,0,.78) 55%)}
.lab{font-family:'IBM Plex Mono';font-weight:500;font-size:24px;letter-spacing:.14em;color:#F7C6D9}
.line{margin-top:20px;font-weight:600;font-size:80px;line-height:1.0;letter-spacing:-.03em;text-wrap:balance}
.pay{margin-top:26px;font-weight:500;font-size:32px;color:#fff;opacity:.92}
.tag{border:1.5px solid #F7C6D9;color:#F7C6D9;font-family:'IBM Plex Mono';font-size:20px;letter-spacing:.1em;padding:8px 14px}`;
const txt=(lab,line,pay,link)=>`<div style="position:absolute;left:64px;right:80px;bottom:150px"><div class="lab">${lab}</div><div class="line">${line}</div><div class="pay">${pay}</div></div>
<div style="position:absolute;left:64px;bottom:70px;display:flex;gap:16px;align-items:center"><span class="tag">FREE KIT</span><span style="font-weight:500;font-size:26px">${link} →</span></div>`;
const logo=inv=>`<img src="${LOGO}" style="position:absolute;left:60px;top:60px;height:46px;${inv?'filter:invert(1)':''}">`;
const P={
'EV01-journal-prompt-cost':`<img class="ph" src="${VB('pack-e4')}" style="object-position:50% 20%"><div class="sh"></div>${logo(0)}${txt('JOURNAL PROMPT NO. 1','what did 2026 cost you that nobody saw?','the uncomfortable ones are in the free 2027 journal','issue11.app/journal-prompts')}`,
'EV02-money-question':`<img class="ph" src="${VB('pack-mj10')}" style="object-position:50% 30%"><div class="sh"></div>${logo(1)}${txt('THE MONEY QUESTION','what do you secretly think you don’t deserve to earn?','4 more money prompts, free to print','issue11.app/journal-prompts')}`,
'EV03-vision-board-pictures':`<div style="position:absolute;left:0;right:0;top:0;height:930px;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:6px">${['pack-mj02','pack-e22','pack-mj01','pack-l19','pack-e13','pack-walk'].map(n=>`<img src="${VB(n)}" style="width:100%;height:100%;object-fit:cover">`).join('')}</div>${logo(1)}${txt('FREE TO PRINT','every picture for your 2027 vision board','cut them out, then give each one a next step','issue11.app/vision-board-kit')}`,
'EV04-feels-behind':`<img class="ph" src="${f('drafts/issue11-gift/rebrand-kit/img/e25.jpg')}" style="object-position:50% 25%"><div class="sh"></div>${logo(1)}${txt('FOR THE GIRL WHO FEELS BEHIND','30 days. one small thing a day. starting tonight.','the free 2027 life glow up challenge','issue11.app/rebrand-kit')}`,
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(P)){const fl=path.join(D,id+'.html');fs.writeFileSync(fl,`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=IBM+Plex+Mono:wght@500&display=swap"><style>${CSS}</style></head><body>${body}</body></html>`);
await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForTimeout(500);await p.screenshot({path:path.join(D,id+'.png')});console.log(id)}
await b.close()})();
