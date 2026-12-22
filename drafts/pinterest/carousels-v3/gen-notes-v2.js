// "Project:" pins in the phone notes format (Megan, Nov 30: "Maybe we can use the notes format since it did so well").
// Same look as batch1 Pin01 (our #1 pin). Logo moved to the footer's left: never bottom-right (Pinterest buttons cover it).
const {chromium} = require('playwright');
const path = require('path'); const fs = require('fs');
const D = '/tmp/claude-0/s/219075174928/scratchpad/notes-v2', R = path.resolve(__dirname, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const SYS = "-apple-system,'Inter',system-ui,sans-serif", EMO = "'Apple Color Emoji','Noto Color Emoji'";
const PINS = [
  ['NV01-full-potential','December 27, 2026 at 06:41','Reaching My Full Potential in 2027 🌟',[['Lock in',['same wake up time. actually','one hard thing before noon','phone away after 10pm']],['Let go to level up',['the “i’ll start monday” story','friends who keep me small','what i don’t wear lol']],['New chapter energy',['tell one person my goal','book the thing i’m scared of','same girl, bigger dreams']]],'free vision board kit'],
  ['NV02-locked-in','December 27, 2026 at 23:05','Locked In: Discipline Era 🔒',[['Tiny habits',['make my bed','10 min walk (or just stretch lol)','water. actually']],['Non-negotiables',['one priority a day','phone in another room','in bed by 11']],['Discipline is self-love',['plan tomorrow in 5 min','one thing i’m proud of today','rest without the guilt']]],'30 ChatGPT prompts + a 30-day challenge · free kit'],
  ['NV03-smart-money','December 28, 2026 at 07:12','Smart Money Girl 2027 💸',[['Know it',['my numbers. every month. no hiding','what i spend on autopilot','my goal in dollars']],['Grow it',['pay myself first','one skill that raises my rate','ask for what i’m worth']],['Reward it',['stop buying stuff to feel better lol','a reward at every milestone','celebrate out loud']]],'free vision board kit'],
  ['NV04-success','December 28, 2026 at 12:30','Success in 2027 🏆',[['Clarity',['one goal. written down','why it matters to me','what “done” looks like']],['Tiny plan',['one small action a week','a calendar block for it','a friend who checks in']],['Reward',['a reward at week 4','another at week 12','a big one at the finish']]],'30 ChatGPT prompts + a 30-day challenge · free kit'],
  ['NV05-having-it-all','December 28, 2026 at 21:48','Having It All 🎀',[['Career',['say my goal out loud (scary, do it anyway)','ask for the next step','start the side thing']],['Love + friends',['plan the dinner. don’t wait for it','say what i need','protect my peace']],['Me',['a body i feel good in','sleep like it’s a job','one thing just for me every week']]],'free vision board kit'],
  ['NV06-unrecognizable','December 29, 2026 at 08:03','Come Back Unrecognizable 🦋',[['Glow',['spf every day','sleep 8 hours. non-negotiable','water. actually']],['Style',['one outfit i feel unreal in','let go of what i don’t wear','find my signature scent']],['Energy',['move 4x a week (or just walk lol)','stop explaining myself','walk in like i planned to be there']]],'30 ChatGPT prompts + a 30-day challenge · free kit'],
  ['NV07-lucky-girl','December 29, 2026 at 14:26','Lucky Girl Syndrome 2027 🍀',[['Expect it',['good things happen to me','the universe loves me','i say thank you early']],['Do it',['one small action a week','say yes to the first door','show up even when i’m shy']],['Keep it',['pick my reward first','protect my plans from other opinions','write down every win']]],'30 journal prompts + a letter from future you · free'],
  ['NV08-tiny-habits','December 29, 2026 at 19:19','Tiny Habits That Actually Stick 🧠',[['Start tiny',['2 minutes a day','same time, same place','one habit at a time']],['Make it easy',['put it where i can see it','prep the night before','delete the apps that eat my time']],['Keep going',['rest days don’t break it','track it','a reward at 4 weeks']]],'30 ChatGPT prompts + a 30-day challenge · free kit'],
  ['NV09-new-chapter','December 30, 2026 at 06:55','New Chapter Energy: Manifesting 2027 ✨',[['Write it',['one goal. one sentence','date it, sign it','script it like it already happened']],['Act on it',['one small action this week','tell one person','say yes to the first door']],['Collect it',['pick the reward now','thank the universe out loud','start the next goal']]],'30 journal prompts + a letter from future you · free'],
  ['NV10-clean-slate','December 30, 2026 at 22:14','Clean Slate January 📆',[['Clear',['clean out my phone','tidy one space a day','unfollow anyone who makes me feel behind']],['Choose',['one goal for the month','one habit to build','one thing to let go of']],['Start',['day 1 is january 1st. no waiting','tell someone my plan','celebrate week 1']]],'free vision board kit'],
];
const html = ([id, date, title, secs, kit]) => `<html><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&family=Inter+Tight:wght@500;800&display=swap">
<style>*{box-sizing:border-box;margin:0;padding:0}body{width:1000px;height:1500px;overflow:hidden;background:#000;position:relative}
.n{position:absolute;inset:0 0 150px 0;padding:40px 64px;font-family:${SYS},${EMO};color:#fff}
.li{display:flex;gap:26px;margin:8px 0}</style></head><body><div class="n">
<div style="display:flex;justify-content:space-between;font-size:30px;font-weight:600"><span>10:19</span><span>●●● ◔</span></div>
<div style="display:flex;justify-content:space-between;margin-top:30px"><span style="width:76px;height:76px;border-radius:50%;background:#1c1c1e;display:flex;align-items:center;justify-content:center;font-size:40px">‹</span><span style="height:76px;padding:0 30px;border-radius:40px;background:#1c1c1e;display:flex;align-items:center;font-size:34px">⤴ ⋯</span></div>
<p style="margin-top:34px;text-align:center;font-size:28px;color:#8e8e93">${date}</p>
<h1 id="h" style="margin-top:22px;font-size:76px;font-weight:800;letter-spacing:-.02em;line-height:1.05">${title}</h1>
<div id="b">${secs.map(([h, it]) => `<p class="sh" style="margin:36px 0 6px;font-weight:700;font-size:44px">${h}</p><div class="it" style="padding-left:30px;font-size:42px;line-height:1.3">${it.map(t => `<div class="li"><span>–</span><span>${t}</span></div>`).join('')}</div>`).join('')}</div></div>
<div style="position:absolute;left:0;right:0;bottom:0;height:150px;padding:0 64px;background:#fff;display:flex;gap:34px;align-items:center;color:#0D0D0D;font-family:'Inter Tight',${SYS}">
<img src="${LOGO}" style="height:44px"><div><p style="font-size:26px;font-weight:500">${kit}</p><p style="margin-top:4px;font-size:44px;font-weight:800;letter-spacing:-.03em">Get it free at issue11.app →</p></div></div>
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
