// MOFU pins: real pages of our free 2027 Personal Rebrand Kit (glow up kit) shown big, with a plain headline. Output to scratchpad.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SP='/tmp/claude-0/s/219075174928/scratchpad/mofu/',OUT=SP+'out';fs.mkdirSync(OUT,{recursive:true});
const pg=n=>'file://'+SP+'hi-'+String(n).padStart(2,'0')+'.png';
const HEAD=`<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;800&family=Lora:ital@1&display=swap"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:'Inter Tight',sans-serif}
.lg{position:absolute;left:0;right:0;top:34px;text-align:center}.lg img{height:66px}.ft{position:absolute;left:0;right:0;bottom:46px;text-align:center;font:700 38px 'Inter Tight',sans-serif}
h1{position:absolute;left:70px;right:70px;top:130px;font:800 96px/1.0 'Inter Tight',sans-serif;letter-spacing:-.04em}
h2{position:absolute;left:70px;right:70px;top:340px;font:italic 400 44px 'Lora',serif}
.pgbox{position:absolute;left:110px;top:430px;width:780px;height:960px;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.28);transform:rotate(-1.5deg);background:#fff}
.pgbox img{width:780px;display:block}
.col{position:absolute;inset:0}</style>`;
const one=(bg,c,h,sub,n,off=0)=>`<div class="col" style="background:${bg};color:${c}"><h1>${h}</h1><h2>${sub}</h2><div class="pgbox"><img src="${pg(n)}" style="margin-top:${off}px"></div></div><div class="lg"><img src="${LOGO}"></div><div class="ft" style="color:${c}">issue11.app</div>`;
const four=(bg,c,h,sub,ns)=>`<div class="col" style="background:${bg};color:${c}"><h1>${h}</h1><h2>${sub}</h2>${ns.map((n,i)=>`<div style="position:absolute;left:${70+(i%2)*440}px;top:${440+Math.floor(i/2)*500}px;width:420px;height:470px;overflow:hidden;box-shadow:0 18px 40px rgba(0,0,0,.25);transform:rotate(${i%2?1.2:-1.2}deg);background:#fff"><img src="${pg(n)}" style="width:420px;display:block"></div>`).join('')}</div><div class="lg"><img src="${LOGO}"></div><div class="ft" style="color:${c}">issue11.app</div>`;
const PINS={
'M1-whats-inside':four('#ffd9ec','#111','what\'s inside the free glow up kit','prompts, a list and a 30-day challenge',[1,4,5,10]),
'M2-physical-prompts':one('#e6dcff','#111','physical glow up prompts','page 1 of 30 chatgpt prompts, free',4),
'M3-money-prompts':one('#ffd9ec','#111','money prompts for your 2027 goals','plan it page by page, free',5),
'M4-30-days':one('#d9f0ff','#111','30 days of future you','a one prompt a day challenge, free',10),
'M5-my-2027':one('#fff3d6','#111','my 2027: your list on one page','print it or fill it in, free',3),
'M6-fashion-prompts':one('#e0f5e3','#111','dress for the life you want','fashion and style prompts, free',7)
};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,body] of Object.entries(PINS)){const fl=path.join(D,'tm.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body>${body}</body></html>`);await p.goto('file://'+fl);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);await p.screenshot({path:path.join(OUT,id+'.png')});}
fs.unlinkSync(path.join(D,'tm.html'));await b.close()})();
