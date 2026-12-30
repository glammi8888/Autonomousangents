// Dec 30 scrape: copies of top 2027 type formats (stretched type, repeated type, blurry pastel, maroon serif, two-line, cosmic). Output to scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const OUT='/tmp/claude-0/s/219075174928/scratchpad/viral1230/out';fs.mkdirSync(OUT,{recursive:true});
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800&family=Lora:ital,wght@0,400;1,400&family=Playfair+Display:ital,wght@1,500&family=Caveat:wght@700&family=Anton&family=Barlow+Condensed:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Dancing+Script:wght@700&display=swap"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1000px;height:1500px;position:relative;overflow:hidden}
.lg{position:absolute;left:0;right:0;top:34px;text-align:center;z-index:5}.lg img{height:66px}.ft{position:absolute;left:0;right:0;bottom:46px;text-align:center;font:700 38px 'Inter Tight',sans-serif;z-index:5}
.t{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 70px}
.j{font:500 205px/1.0 'Barlow Condensed',sans-serif;letter-spacing:-.02em;text-align:justify;text-align-last:justify;width:860px}</style>`;
const lg=c=>`<div class="lg"><img src="${LOGO}" style="${c?'filter:invert(1)':''}"></div>`,ft=c=>`<div class="ft" style="color:${c}">issue11.app</div>`;
const page=(bg,c,html)=>`<div class="t" style="background:${bg};color:${c}">${html}</div>`+lg(c==='#fff'||c==='#ff7ac8')+ft(c);
const PINS={
'V1-stretched':page('#f6f6f6','#111',`<div class="j">★ 2027 is<br>going to<br>be my<br>GLOW UP</div>`),
'V2-repeat':page('#ffdbe9','#111',`<div style="font:500 106px/1.0 'Barlow Condensed',sans-serif;width:900px;white-space:nowrap;transform:scaleY(1.3);transform-origin:center;letter-spacing:-.01em;text-align:center">${'2027 will be my<br>glow up year<br>'.repeat(4)}</div>`),
'V3-pleas':page('#d9f0ff','#222',`<div style="font:800 130px/1.15 'Inter Tight',sans-serif;filter:blur(2.5px);letter-spacing:-.03em;transform:scaleX(1.18)">dear 2027,<br>pls pls pls<br>be my glow up<br>year i need it</div>`),
'V4-maroon':`<div class="t" style="background:#4a1414;color:#f5e9e2;align-items:flex-start;justify-content:space-between;padding:150px 80px 170px"><div style="font:300 170px 'Cormorant Garamond',serif">2027</div><div style="font:300 112px/1.05 'Cormorant Garamond',serif;text-align:right;align-self:flex-end">the year i<br>glow up and get<br>everything i want.</div></div>`+lg(true)+ft('#f5e9e2'),
'V5-two-line':page('#e4e0d8','#222',`<div style="text-align:left;width:840px"><div style="font:800 150px 'Inter Tight',sans-serif;letter-spacing:-.04em;display:block">2026 <span style="font:500 62px 'Inter Tight';letter-spacing:0">made you strong.</span></div><div style="font:800 130px 'Inter Tight',sans-serif;letter-spacing:-.04em;margin-top:90px">2027 <span style="font:500 62px 'Inter Tight'">is going to make you glow.</span></div></div>`),
'V6-cosmic':`<div class="t" style="background:radial-gradient(ellipse at 50% 30%,#fff 0,#ffd6f2 5%,#c24bd6 14%,#3a1470 34%,#0b0620 65%);color:#fff;padding-top:560px"><div style="font:300 150px 'Cormorant Garamond',serif">2027</div><div style="font:italic 300 100px 'Cormorant Garamond',serif;margin-top:20px">is full of new beginnings</div></div>`+lg(true)+ft('#fff'),
'V7-2027-me':page('#fff','#111',`<div style="text-align:left;width:860px"><div style="font:italic 500 120px 'Playfair Display',serif;margin-bottom:60px">2027 me:</div>${['wakes up on purpose','has a plan for her glow up','romanticizes her routine','gets rewarded for showing up'].map(x=>`<div style="font:400 54px/1.3 'Lora',serif;margin:26px 0">◦ ${x}</div>`).join('')}</div>`),
'V8-dear':page('#0a0a0a','#ff7ac8',`<div style="font:700 170px/1.15 'Dancing Script',cursive;text-shadow:0 0 18px #ff2fa8,0 0 50px #ff2fa8">dear 2027,<br>i'm ready.</div>`)
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tv.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}</body></html>`);await p.goto('file://'+fl);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,id+'.png')});}
fs.unlinkSync(path.join(D,'tv.html'));await b.close()})();
