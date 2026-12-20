// Photo + one white line affirmation pins in the style of Megan's Dec 19 inspo (her photos, our lines). No faces under the text.
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
const P=n=>'file:///tmp/claude-0/s/219075174928/scratchpad/newpics/'+n+'.png';
const HEAD=`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700&display=swap"><style>*{margin:0}body{width:1000px;height:1500px;overflow:hidden;position:relative;background:#222}
.bg{position:absolute;inset:0;width:1000px;height:1500px;object-fit:cover}.sh{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.28) 0%,rgba(0,0,0,.10) 40%,rgba(0,0,0,.35) 100%)}
.t{position:absolute;left:100px;right:100px;text-align:center;color:#fff;font-family:'Inter Tight',sans-serif;font-weight:700;font-size:88px;line-height:1.08;letter-spacing:-.02em;text-shadow:0 2px 14px rgba(0,0,0,.55)}
.sm{position:absolute;left:0;right:0;bottom:250px;text-align:center;color:#fff;font-family:'Inter Tight',sans-serif;font-weight:600;font-size:38px;text-shadow:0 2px 10px rgba(0,0,0,.6)}
.lg{position:absolute;left:50%;transform:translateX(-50%);bottom:110px;height:92px;filter:invert(1)}</style>`;
const L={
'P1-vision-todo':['c1','50% 50%','my vision board is my to-do list now','free 2027 vision board kit at issue11.app',560],
'P2-weekly-plan':['q2','50% 50%','my dream life has a weekly plan','free 2027 vision board kit at issue11.app',250],
'P3-promises-reward':['r2','50% 50%','i keep my promises to myself, then i collect the reward','free 2027 glow up kit at issue11.app',420],
'P4-wants-me-back':['a1','50% 30%','everything i want wants me back','free 2027 journal prompts at issue11.app',560],
'P5-write-it-down':['q1','50% 50%','write it down, then take one small action','free 2027 journal prompts at issue11.app',520],
'P6-bed-rotting':['p7','50% 50%',"bed rotting isn't on the vision board",'free 2027 vision board kit at issue11.app',250]};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const [id,[ph,pos,t,sm,top]] of Object.entries(L)){const fl=path.join(D,'t.html');fs.writeFileSync(fl,`<html><head>${HEAD}</head><body><img class="bg" src="${P(ph)}" style="object-position:${pos}"><div class="sh"></div><div class="t" style="top:${top}px">${t}</div><div class="sm">${sm}</div><img class="lg" src="${LOGO}"><script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`);await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(400);await p.screenshot({path:path.join(D,id+'.png')})}
fs.unlinkSync(path.join(D,'t.html'));await b.close()})();
