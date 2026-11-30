// "Project:" pins in the phone notes format (Megan, Nov 30: "Maybe we can use the notes format since it did so well").
// Same look as batch1 Pin01 (our #1 pin). Logo moved to the footer's left: never bottom-right (Pinterest buttons cover it).
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SYS = "-apple-system,'Inter',system-ui,sans-serif", EMO = "'Apple Color Emoji','Noto Color Emoji'";
const PINS = [
  ['PN01-personal-rebrand-2027', 'November 30, 2026 at 23:11', 'Project: Personal Rebrand 2027 🎀🫧', [
    ['Body', ['pilates 3x a week (or just walk lol)', 'drink water. actually', 'fix my sleep']],
    ['Mind', ['stop explaining myself', 'journal, or finally book therapy', 'unfollow anyone who makes me feel behind']],
    ['Style', ['find my signature scent', 'get rid of what i don’t wear', 'one really good coat']]]],
  ['PN02-becoming-unrecognizable', 'December 1, 2026 at 06:52', 'Project: Becoming Unrecognizable 🦋', [
    ['Habits', ['up before 7', 'no phone the first hour', 'gym even when i don’t feel like it']],
    ['Money', ['track every dollar for 30 days', 'no more “it’s just $20”', 'a savings account i can’t see']],
    ['People', ['stop texting back first', 'say no without a paragraph', 'more time alone']]]],
  ['PN03-best-version-of-myself', 'November 28, 2026 at 22:40', 'Project: Becoming the best version of myself ✨', [
    ['Every day', ['10 min walk outside', 'read 10 pages', 'make my bed']],
    ['Every week', ['plan it on sunday night', 'call someone i love', 'one thing just for me']],
    ['Every month', ['check my money', 'clean out my phone', 'try one new thing']]]],
  ['PN04-rich-girl-era', 'November 29, 2026 at 01:17', 'Project: My Rich Girl Era 💸💅', [
    ['Money', ['pay myself first', 'learn what an index fund is', 'stop buying stuff to feel better']],
    ['Work', ['raise my prices', 'ask for the raise', 'start the side thing that pays']],
    ['Life', ['fewer things, better quality', 'cook at home 4x a week', 'a clean car (finally)']]]],
  ['PN05-reinventing-myself-90-days', 'December 2, 2026 at 21:08', 'Project: Reinventing Myself in 90 Days 📆', [
    ['Days 1–30', ['pick one habit. just one', 'delete the apps that eat my time', 'in bed by 11']],
    ['Days 31–60', ['add a second habit', 'save something every week', 'clean out my closet']],
    ['Days 61–90', ['start the thing i keep talking about', 'tell someone my plan', 'look back at day 1']]]],
  ['PN06-own-dream-girl', 'November 27, 2026 at 23:56', 'Project: Becoming My Own Dream Girl 🎀', [
    ['Her mornings', ['up before everyone', 'coffee, no scrolling', 'pilates or a walk']],
    ['Her money', ['a savings goal she actually hits', 'no online shopping after 10pm', 'knows her numbers']],
    ['Her energy', ['says no without guilt', 'leaves when it’s not fun anymore', 'keeps her promises to herself']]]],
  ['PN07-woman-i-want-to-be', 'November 30, 2026 at 00:34', 'Project: The Woman I Want to Be 🤍', [
    ['She is', ['calm when things go wrong', 'honest even when it’s awkward', 'soft but not a pushover']],
    ['She has', ['her own money', 'a home that feels like her', 'friends who clap for her']],
    ['She does', ['keeps her word', 'rests without feeling guilty', 'goes places alone']]]],
  ['PN08-winter-arc-glow-up', 'December 3, 2026 at 05:47', 'Project: My winter arc Glow Up ❄️', [
    ['Body', ['gym 4x a week, even in the dark', 'protein with every meal', '8 hours of sleep']],
    ['Skin + hair', ['spf even in winter', 'hair mask every sunday', 'lip balm in every bag lol']],
    ['Mind', ['journal before bed', 'read instead of scroll', 'don’t talk about it. just do it']]]],
];
const html = ([id, date, title, secs]) => `<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Inter+Tight:wght@500;800&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1000px;height:1500px;overflow:hidden;background:#000;position:relative}
.n{position:absolute;inset:0 0 150px 0;padding:40px 64px;font-family:${SYS},${EMO};color:#fff}
.li{display:flex;gap:26px;margin:8px 0}</style></head><body><div class="n">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin-top:34px;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 id="h" style="margin-top:22px;font-size:76px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
<div id="b">${secs.map(([h, it]) => `<p class="sh" style="margin:36px 0 6px;font-weight:700;font-size:44px">${h}</p><div class="it" style="padding-left:30px;font-size:42px;line-height:1.3">${it.map(t => `<div class="li"><span>–</span><span>${t}</span></div>`).join('')}</div>`).join('')}</div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:150px;padding:0 64px;background:#fff;display:flex;gap:34px;align-items:center;color:#0D0D0D;font-family:'Inter Tight',${SYS}">
<img src="${LOGO}" style="height:44px"><div><p style="font-size:26px;font-weight:500">30 ChatGPT prompts + a 30-day challenge · free kit</p><p style="margin-top:4px;font-size:44px;font-weight:800;letter-spacing:-.03em">Get it free at issue11.app →</p></div></div>
<script>document.fonts.ready.then(()=>{const b=document.getElementById('b');let f=42;while(b.getBoundingClientRect().bottom>1320&&f>30){f-=1;document.querySelectorAll('.it').forEach(x=>x.style.fontSize=f+'px');document.querySelectorAll('.sh').forEach(x=>{x.style.fontSize=(f+2)+'px';x.style.marginTop=Math.round(f*.8)+'px'})}document.body.dataset.r=Math.round(b.getBoundingClientRect().bottom)})</script></body></html>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (const pin of PINS) {
    const f = path.join(D, pin[0] + '.html'); fs.writeFileSync(f, html(pin));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForSelector('body[data-r]'); await p.waitForTimeout(300);
    const r = await p.evaluate(() => +document.body.dataset.r);
    await p.screenshot({path: path.join(D, pin[0] + '.png')}); console.log(pin[0], r > 1330 ? 'CHECK ' + r : 'ok ' + r);
  }
  await b.close();
})();
