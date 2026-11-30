// "Project:" list pins (Megan, Nov 30: "Pins I would create next / Project: Personal Rebrand 2027 / ...").
// Titles are Megan's, word for word. Format = our #1 pin (Project: Personal Rebrand, sectioned list) in the pink
// journal style Megan picked for the prompt pins (not phone notes: Nov 26 "Im tired of the notes app one").
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;700;800;900&family=Homemade+Apple&display=swap">';
const PINS = [
  ['PP01-personal-rebrand-2027', 'Personal Rebrand 2027', [
    ['body', ['pilates 3x a week (or just walk lol)', 'drink water. actually', 'fix my sleep']],
    ['mind', ['stop explaining myself', 'journal, or finally book therapy', 'unfollow anyone who makes me feel behind']],
    ['style', ['find my signature scent', 'get rid of what i don’t wear', 'one really good coat']]]],
  ['PP02-becoming-unrecognizable', 'Becoming Unrecognizable', [
    ['habits', ['up before 7', 'no phone the first hour', 'gym even when i don’t feel like it']],
    ['money', ['track every dollar for 30 days', 'no more “it’s just $20”', 'a savings account i can’t see']],
    ['people', ['stop texting back first', 'say no without a paragraph', 'more time alone']]]],
  ['PP03-best-version-of-myself', 'Becoming the best version of myself', [
    ['every day', ['10 min walk outside', 'read 10 pages', 'make my bed']],
    ['every week', ['plan it on sunday night', 'call someone i love', 'one thing just for me']],
    ['every month', ['check my money', 'clean out my phone', 'try one new thing']]]],
  ['PP04-rich-girl-era', 'My Rich Girl Era', [
    ['money', ['pay myself first', 'learn what an index fund is', 'stop buying stuff to feel better']],
    ['work', ['raise my prices', 'ask for the raise', 'start the side thing that pays']],
    ['life', ['fewer things, better quality', 'cook at home 4x a week', 'a clean car (finally)']]]],
  ['PP05-reinventing-myself-90-days', 'Reinventing Myself in 90 Days', [
    ['days 1–30', ['pick one habit. just one', 'delete the apps that eat my time', 'in bed by 11']],
    ['days 31–60', ['add a second habit', 'save something every week', 'clean out my closet']],
    ['days 61–90', ['start the thing i keep talking about', 'tell someone my plan', 'look back at day 1']]]],
  ['PP06-own-dream-girl', 'Becoming My Own Dream Girl', [
    ['her mornings', ['up before everyone', 'coffee, no scrolling', 'pilates or a walk']],
    ['her money', ['a savings goal she actually hits', 'no online shopping after 10pm', 'knows her numbers']],
    ['her energy', ['says no without guilt', 'leaves when it’s not fun anymore', 'keeps her promises to herself']]]],
  ['PP07-woman-i-want-to-be', 'The Woman I Want to Be', [
    ['she is', ['calm when things go wrong', 'honest even when it’s awkward', 'soft but not a pushover']],
    ['she has', ['her own money', 'a home that feels like her', 'friends who clap for her']],
    ['she does', ['keeps her word', 'rests without feeling guilty', 'goes places alone']]]],
  ['PP08-winter-arc-glow-up', 'My winter arc Glow Up', [
    ['body', ['gym 4x a week, even in the dark', 'protein with every meal', '8 hours of sleep']],
    ['skin + hair', ['spf even in winter', 'hair mask every sunday', 'lip balm in every bag lol']],
    ['mind', ['journal before bed', 'read instead of scroll', 'don’t talk about it. just do it']]]],
];
const html = ([id, title, secs]) => `<html><head>${FONTS}<style>*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:#0D0D0D;
background:#FCD2DD repeating-linear-gradient(to bottom,transparent 0 63px,rgba(224,33,127,.18) 63px 65px)}
h2{font-family:'Homemade Apple',cursive;font-weight:400;color:${PINK};font-size:40px;margin:0 0 6px -8px}
li{display:flex;gap:14px;list-style:none;font-weight:700;font-size:38px;line-height:1.2;letter-spacing:-.02em}li b{color:${PINK}}
</style></head><body><div class="pin">
<div style="position:absolute;top:0;bottom:0;left:120px;width:3px;background:${PINK};opacity:.5"></div>
<img src="${LOGO}" style="position:absolute;left:160px;top:60px;height:60px">
<div id="t" style="position:absolute;left:160px;right:70px;top:150px">
<div style="font-family:'Homemade Apple',cursive;color:${PINK};font-size:58px;margin-left:-10px">project:</div>
<div id="tt" style="font-weight:900;font-size:96px;line-height:.98;letter-spacing:-.05em;text-transform:lowercase;text-wrap:balance;margin-top:6px">${title}</div></div>
<div id="list" style="position:absolute;left:160px;right:70px;display:grid;gap:30px">${secs.map(([h, it]) => `<div><h2>${h}</h2><ul style="display:grid;gap:8px">${it.map(i => `<li><b>+</b><span>${i}</span></li>`).join('')}</ul></div>`).join('')}</div>
<div style="position:absolute;left:160px;right:70px;bottom:60px;display:flex;flex-direction:column;align-items:flex-start;gap:20px">
<div style="display:inline-flex;white-space:nowrap;background:#0D0D0D;color:#fff;border-radius:60px;padding:22px 34px;font-weight:800;font-size:34px">get the free life glow up kit →</div>
<div style="font-weight:600;font-size:26px">link on this pin · save it for january</div></div>
</div><script>document.fonts.ready.then(()=>{const t=document.getElementById('t');const l=document.getElementById('list');
l.style.top=(t.getBoundingClientRect().bottom+40)+'px';let fs=38,tf=96;while(l.getBoundingClientRect().bottom>1265&&fs>28){fs-=1;document.querySelectorAll('li').forEach(x=>x.style.fontSize=fs+'px');if(tf>80){tf-=2;document.getElementById('tt').style.fontSize=tf+'px';l.style.top=(t.getBoundingClientRect().bottom+40)+'px'}}document.body.dataset.ready=1})</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (const pin of PINS) {
    const f = path.join(D, pin[0] + '.html'); fs.writeFileSync(f, html(pin));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForSelector('body[data-ready]'); await p.waitForTimeout(300);
    const bottom = await p.evaluate(() => document.getElementById('list').getBoundingClientRect().bottom);
    await p.screenshot({path: path.join(D, pin[0] + '.png')}); console.log(pin[0], bottom > 1300 ? 'CHECK list runs into the button ' + Math.round(bottom) : 'ok ' + Math.round(bottom));
  }
  await b.close();
})();
