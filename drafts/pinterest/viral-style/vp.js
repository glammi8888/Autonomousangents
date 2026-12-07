const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const D=__dirname,R=path.resolve(D,'../../..'),LOGO='file://'+R+'/drafts/issue11-gift/rebrand-kit/logo-black.png';
// [id, bg, ink, logoInvert, align, size, bodyHTML, footer]
const PINS=[
['VP01','#FAF3EA','#111',0,'left',92,`write it down<br><i>tonight.</i><br>read it back<br>next <i>december.</i>`,'30 journal prompts for 2027 · free pdf'],
['VP02','#FF6633','#1F2A6B',0,'center',104,`<i>what would<br>you buy if<br>money wasn't<br>the question?</i>`,'the money prompts are in the free kit'],
['VP03','#FCE8EC','#111',0,'left',128,`i plan.<br>i <i>write it.</i><br>i do it.<br>i <i>did it.</i><br>hi 2027.`,'the 30 day reset · free pdf'],
['VP04','#F7A3C6','#A3195B',0,'center',96,`<b>my 2027 vision<br>board is going<br>to happen.</b>`,'free vision board kit · issue11.app'],
['VP05','#E6E6E6','#111',0,'center',88,`be the girl who<br><span style="font-family:'Caveat Brush';font-size:1.35em">finally</span><br>makes the<br>vision board.`,'free vision board kit · issue11.app'],
['VP06','#FFFDF8','#2A2A2A',0,'left',50,Array(16).fill('i\'m doing it this year.').join('<br>'),'the 30 day reset · free pdf'],
];
const html=([id,bg,ink,inv,al,sz,body,foot])=>`<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Caveat+Brush&family=Cormorant+Garamond:wght@500&display=swap"><style>*{margin:0;box-sizing:border-box}
body{width:1000px;height:1500px;overflow:hidden;position:relative;background:${bg};color:${ink};font-family:'Playfair Display'}
i{font-style:italic}</style></head><body>
<img src="${LOGO}" style="position:absolute;top:70px;left:50%;transform:translateX(-50%);height:52px${inv?';filter:invert(1)':''}">
<div style="position:absolute;left:90px;right:90px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;text-align:${al}">
<div style="font-size:${sz}px;line-height:${sz<60?1.32:1.08};letter-spacing:-.01em;${id=='VP06'?"font-family:'Cormorant Garamond';":''}">${body}</div></div>
<div style="position:absolute;left:0;right:0;bottom:80px;text-align:center;font-size:36px;font-style:italic;opacity:.9">${foot} →</div>
<script>document.fonts.ready.then(()=>document.body.dataset.r=1)</script></body></html>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:1500}});
for(const pin of PINS){const fl=path.join(D,pin[0]+'.html');fs.writeFileSync(fl,html(pin));await p.goto('file://'+fl,{waitUntil:'networkidle'});await p.waitForSelector('body[data-r]');await p.waitForTimeout(300);await p.screenshot({path:path.join(D,pin[0]+'.png')});console.log(pin[0])}
await b.close()})();
