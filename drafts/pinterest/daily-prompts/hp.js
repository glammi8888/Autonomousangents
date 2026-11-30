// Hook pins (Megan, Nov 30: "We should Create pins around that too" + her 4 hooks). Same pink journal style as the daily
// prompt pins (her pick). Each pin: her hook, 3 things to do tonight (value on the pin), then the free download that fits.
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@600;800;900&family=Homemade+Apple&display=swap">';
const PINS = [
  ['HP01-transform', 'looking to transform your life for good?', 'start with these 3 tonight:',
    ['write down what you’re done tolerating', 'pick one thing future you does daily', 'do it once before bed'],
    'get the free life glow up kit →', '30 chatgpt prompts + a 30-day challenge'],
  ['HP02-attract', 'ready to attract your dream life?', 'start with these 3 tonight:',
    ['write how your dream life feels, not just what’s in it', 'find 5 pictures that match that feeling', 'add one small action next to each one'],
    'get the free life glow up kit →', 'then write your 2027 list in the kit'],
  ['HP03-potential', 'looking to achieve your highest potential?', 'start with these 3 this week:',
    ['pick the one area of your life you’d rebrand first', 'write who you are in it by december 2027', 'spend 10 minutes on it today'],
    'get the free life glow up kit →', '30 chatgpt prompts on real habit methods'],
  ['HP04-dreamgirl', 'want to be your own dream girl?', 'she starts small:',
    ['she protects her mornings', 'she saves before she spends', 'she does the thing scared'],
    'get my free life glow up kit →', 'write your 2027 list, then start day 1'],
];
const html = ([id, hook, lead, items, btn, sub]) => `<html><head>${FONTS}<style>*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:#0D0D0D;
background:#FCD2DD repeating-linear-gradient(to bottom,transparent 0 63px,rgba(224,33,127,.18) 63px 65px)}
li{display:flex;gap:18px;list-style:none;font-weight:700;font-size:48px;line-height:1.12;letter-spacing:-.02em}li b{color:${PINK}}
</style></head><body><div class="pin">
<div style="position:absolute;top:0;bottom:0;left:120px;width:3px;background:${PINK};opacity:.5"></div>
<img src="${LOGO}" style="position:absolute;left:160px;top:60px;height:60px">
<div style="position:absolute;left:160px;right:70px;top:170px;font-weight:900;font-size:104px;line-height:.98;letter-spacing:-.05em;text-wrap:balance">${hook}</div>
<div id="lead" style="position:absolute;left:150px;font-family:'Homemade Apple',cursive;font-size:52px;color:${PINK};white-space:nowrap">${lead}</div>
<ul id="list" style="position:absolute;left:160px;right:70px;display:grid;gap:26px">${items.map(i => `<li><b>+</b><span>${i}</span></li>`).join('')}</ul>
<div style="position:absolute;left:160px;right:70px;bottom:60px;display:flex;flex-direction:column;align-items:flex-start;gap:22px">
<div style="display:inline-flex;white-space:nowrap;background:#0D0D0D;color:#fff;border-radius:60px;padding:24px 36px;font-weight:800;font-size:36px">${btn}</div>
<div style="font-weight:600;font-size:27px;line-height:1.3">link on this pin · ${sub}</div>
</div>
</div><script>document.fonts.ready.then(()=>{const h=document.querySelector('.pin > div:nth-of-type(2)').getBoundingClientRect().bottom;
const l=document.getElementById('lead');l.style.top=(h+50)+'px';document.getElementById('list').style.top=(h+50+l.offsetHeight+40)+'px';document.body.dataset.ready=1})</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (const pin of PINS) {
    const f = path.join(D, pin[0] + '.html'); fs.writeFileSync(f, html(pin));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForSelector('body[data-ready]'); await p.waitForTimeout(300);
    const bottom = await p.evaluate(() => document.getElementById('list').getBoundingClientRect().bottom);
    await p.screenshot({path: path.join(D, pin[0] + '.png')}); console.log(pin[0], bottom > 1330 ? 'CHECK list runs into the button ' + bottom : 'ok');
  }
  await b.close();
})();
