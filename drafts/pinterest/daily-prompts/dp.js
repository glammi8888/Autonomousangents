// Daily journal prompt pins (Megan, Nov 30: "Oh we could do daily journal prompts I think that is relevant").
// Format adapted from viral "journal prompt #20" pins (VIRAL-PINS-2026-11-30.md): one prompt per pin, big type, numbered series.
// Prompts come from our own 2027 Journal Prompts kit (drafts/lead-magnets/journaling-prompts/copy.json), lowercased.
// Type only (no photo), so the series can run every day without using up photos. Lined-paper ground in brand colors.
const {chromium} = require('/opt/node22/lib/node_modules/playwright');
const path = require('path'); const fs = require('fs');
const D = __dirname, R = path.resolve(D, '../../..');
const LOGO = 'file://' + R + '/drafts/issue11-gift/rebrand-kit/logo-black.png';
const PINK = '#E0217F';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,600;0,800;0,900;1,700&family=Homemade+Apple&display=swap">';
const GROUNDS = [ // all pink (Megan, Nov 30: "I like the original pin in pink")
  ['#FCD2DD', 'rgba(224,33,127,.18)', '#0D0D0D', PINK],
];
const PROMPTS = [ // Megan, Nov 30: "Let's make the prompts transformative too and about creating their lives". Tags = DESIRE → IMAGINE → EMBODY → BECOME.
  ['if your life were a magazine, what would the 2027 cover say?', 'imagine'],
  ['describe a normal tuesday in your dream life. which part can you have this week?', 'imagine'],
  ['what do you want so much it scares you to write it down? write it anyway.', 'desire'],
  ['what would the 2027 you stop doing tomorrow?', 'embody'],
  ['what\'s one decision future you would make today? make it.', 'become'],
  ['what would you try if you knew you couldn\'t embarrass yourself?', 'desire'],
  ['what\'s the smallest action that would make you trust yourself again?', 'embody'],
  ['what does rich feel like to you? where can you feel it for 10 minutes today?', 'embody'],
  ['write the first line of your 2027 story.', 'imagine'],
  ['which habit belongs to the old you? what replaces it this week?', 'become'],
  ['what would your dream life thank you for doing today?', 'become'],
  ['which corner of your home would future you redo first? start there.', 'embody'],
  ['who are you when you stop asking for permission?', 'desire'],
  ['what one thing, done every day for 30 days, would change everything? pick it.', 'become'],
];
const CURIOUS = n => [`tomorrow: #${n + 1}. it’s a harder one.`, 'page 5 of the kit is the uncomfortable one. start there if you dare.', 'the kit ends with a letter from future you. what will she say?'][n === 14 ? 2 : (n - 1) % 3];
const pin = (n, text, tag, g) => {
  const [paper, line, ink, acc] = g;
  const size = text.length > 70 ? 78 : text.length > 55 ? 86 : text.length > 42 ? 96 : 110;
  return `<html><head>${FONTS}<style>*{box-sizing:border-box;margin:0;padding:0}
.pin{width:1000px;height:1500px;position:relative;overflow:hidden;font-family:"Inter Tight",sans-serif;color:${ink};
background:${paper} repeating-linear-gradient(to bottom,transparent 0 63px,${line} 63px 65px)}
.margin{position:absolute;top:0;bottom:0;left:120px;width:3px;background:${acc};opacity:.5}
</style></head><body><div class="pin"><div class="margin"></div>
<img src="${LOGO}" style="position:absolute;left:160px;top:60px;height:60px;${ink === '#FFFFFF' ? 'filter:invert(1)' : ''}">
<div style="position:absolute;left:150px;top:170px;font-family:'Homemade Apple',cursive;font-weight:400;font-size:76px;white-space:nowrap;color:${acc}">journal prompt #${n}</div>
<div style="position:absolute;left:160px;right:80px;top:390px;font-weight:800;font-size:${size}px;line-height:1.02;letter-spacing:-.04em;text-wrap:balance">${text}</div>
<div style="position:absolute;left:160px;right:80px;bottom:250px;font-weight:700;font-size:38px;line-height:1.2">${CURIOUS(n)}</div>
<div style="position:absolute;left:160px;bottom:120px;display:inline-flex;align-items:center;gap:14px;background:${ink};color:${paper === '#0D0D0D' ? '#0D0D0D' : '#FFFFFF'};${ink === '#FFFFFF' ? 'background:#FCD2DD;' : ''}border-radius:60px;padding:26px 40px;font-weight:800;font-size:40px">get the free 2027 journal prompts →</div>
<div style="position:absolute;left:160px;bottom:60px;font-weight:600;font-size:26px;opacity:.7">${tag} · issue11.app</div>
</div></body></html>`;
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport: {width: 1000, height: 1500}});
  for (let i = 0; i < PROMPTS.length; i++) {
    const n = i + 1, id = 'JP' + String(n).padStart(2, '0');
    const f = path.join(D, id + '.html'); fs.writeFileSync(f, pin(n, PROMPTS[i][0], PROMPTS[i][1], GROUNDS[i % GROUNDS.length]));
    await p.goto('file://' + f, {waitUntil: 'networkidle'}); await p.waitForTimeout(400);
    const bottom = await p.evaluate(() => document.querySelectorAll('.pin > div')[2].getBoundingClientRect().bottom);
    await p.screenshot({path: path.join(D, id + '.png')}); console.log(id, bottom > 1300 ? 'CHECK: text runs low ' + bottom : 'ok');
  }
  await b.close();
})();
