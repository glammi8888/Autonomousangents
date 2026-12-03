import sys; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_base import *

def bd(*ps): return ''.join(f'<p class="bd">{p}</p>' for p in ps)
PT = 'margin:0; font-size:13px; font-weight:600; letter-spacing:-0.02em; line-height:1.3'
DK = 'font-size:22px; line-height:1.15; letter-spacing:-0.03em'

STYLE = ("I used to save outfits I never wore. This year I started wearing the pink suit on a Tuesday, for no reason, and the whole day felt different. "
 "So here is the rule I'm keeping: if I saved it twice, I try it once. Not to impress anyone. Just to see who I am in it.",
 "The pink glasses were a dare from my sister. Now they live in my bag. I wore them to the bank appointment, to brunch, to the gym once (that was a mistake). "
 "Small things, every week. That's the whole plan.",
 "Next action: pick one saved look and wear it on a normal day. Take a photo. Put it in the issue.")
ROUTINE = ("Day one I set an alarm I actually respected. Day three I skipped it and didn't spiral, I just started again the next morning. By day ten the routine was boring, and boring turned out to be the point.",
 "What changed: water before coffee, phone in the kitchen, ten minutes of writing before anything else. What didn't stick: the 5am run. I tried it twice and hated it both times, so it's gone.",
 "What I'm keeping for January: the writing, the early night on Sundays, and a walk after lunch. Nothing heroic. Just things I can repeat on a bad week too.",
 "If you're starting your own, pick one thing you'd still do on your worst day. Start there.")
BEAUTY = ("Red lip, early night. That's my whole beauty routine on the days I have nothing left. It takes four minutes and it changes how I walk into a room.",
 "I stopped buying ten products and kept three: a cleanser I like, a moisturiser I finish, and one lipstick in the exact red I saved on my board in March.",
 "The early night is the harder part. Phone off at ten, lights low, a page in my journal. Some nights I manage it, some nights I don't, and I write that down too.",
 "Next action: book the facial I've been talking about for weeks. It's in my calendar for the 14th.")
MONEY = (["I'd been avoiding one conversation for a year: asking what the next level pays, and what it takes to get there.",
  "So I wrote it down first. Three things I've done this year, with numbers. One thing I want to learn next. One question for my manager."],
 ["I practised it out loud in the car. Twice. It still felt awkward, and that's fine.",
  "The meeting took twelve minutes. No answer yet, but there's a plan on paper and a date to check in. That already feels like a different job."],
 ["What helped: writing the facts before the feelings, and asking a question instead of making a speech.",
  "Next action: send the follow-up email on Friday, with the three things attached."])

# L12 F: photo top, headline, 2 columns, colour bar
page('L12.dc.html', 'L12 · Photo, headline, 2 columns + colour bar', f'''
{im("p11", "position:absolute; left:0; top:0; width:816px; height:540px", "Her photo: pink sunglasses, pink gloves, holding pink bills", "center 18%")}
<div style="position:absolute; left:0; top:540px; width:44px; height:516px; background:{{{{accent}}}}"></div>
<p class="lab" style="position:absolute; left:16px; top:580px; writing-mode:vertical-rl; transform:rotate(180deg)">Style · Style · Style · Style</p>
<p class="hd" style="position:absolute; left:88px; top:572px; width:640px; font-size:72px; line-height:0.88">Pink is a mood, not a phase.</p>
<div style="position:absolute; left:88px; top:750px; width:656px; height:230px; columns:2; column-gap:24px">{bd(*STYLE)}</div>
''', section='Style', num='52', hc='#FFFFFF', accent=ACC['rose'], opts=['#E84C7A','#D9B3FF','#FF9A7A','#7DE3C7'])

# L13 O: stacked title + half photo + 2 columns
page('L13.dc.html', 'L13 · Stacked title + half photo', f'''
{im("p6", "position:absolute; left:440px; top:56px; width:376px; height:560px", "Her photo: white hair and freckles, bills falling around her", "center")}
<p class="hd" style="position:absolute; left:88px; top:80px; width:330px; font-size:72px; line-height:0.88">Ten days into my routine.</p>
<p class="hd" style="position:absolute; left:88px; top:310px; width:320px; {DK}">What I changed, what stuck and what I'm keeping for January.</p>
<div style="position:absolute; left:88px; top:652px; width:656px; height:330px; columns:2; column-gap:24px">{bd(*ROUTINE)}</div>
''', section='Routine', num='60', hc='#0D0D0D')

# L14 tall photo + one column
page('L14.dc.html', 'L14 · Tall photo + one column', f'''
{im("p4", "position:absolute; left:408px; top:56px; width:408px; height:944px", "Her photo: red lips, white sunglasses, pearls", "45% center")}
<p class="hd" style="position:absolute; left:88px; top:80px; width:300px; font-size:64px; line-height:0.9">Red lip, early night.</p>
<p class="hd" style="position:absolute; left:88px; top:290px; width:290px; {DK}">The four-minute routine I do when I have nothing left.</p>
<div style="position:absolute; left:88px; top:420px; width:290px">{bd(*BEAUTY)}</div>
''', section='Beauty', num='64', hc='#0D0D0D', fc='#0D0D0D')

# L15 three columns + round photo
cols = ''.join(f'<div style="min-width:0">{bd(*c)}</div>' for c in MONEY)
page('L15.dc.html', 'L15 · Three columns + round photo', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:640px; font-size:64px; line-height:0.9">The money talk I kept putting off.</p>
{im("p1", "position:absolute; left:88px; top:290px; width:300px; height:300px; border-radius:50%", "Her photo: a hand wearing a diamond ring")}
<p class="hd" style="position:absolute; left:420px; top:300px; width:320px; {DK}">One meeting, twelve minutes, a plan on paper.</p>
<div style="position:absolute; left:88px; top:640px; width:656px; display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:24px">{cols}</div>
''', section='Money', num='72')

# L16 two photos side by side
page('L16.dc.html', 'L16 · Two photos side by side', f'''
<div style="position:absolute; left:88px; top:88px; width:656px; display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:24px">
  <div style="display:flex; flex-direction:column; gap:10px">{im("p7", "width:316px; height:410px", "Her photo: green leather coat, black sunglasses", "center top")}{lab("Look 01")}<p style="{PT}">Saturday, the green coat.</p></div>
  <div style="display:flex; flex-direction:column; gap:10px">{im("p8", "width:316px; height:410px", "Her photo: black bob, pink fluffy coat", "center top")}{lab("Look 02")}<p style="{PT}">Sunday, the pink one.</p></div>
</div>
<p class="hd" style="position:absolute; left:88px; top:700px; width:600px; font-size:72px; line-height:0.88">Two looks, one weekend.</p>
<p class="hd" style="position:absolute; left:88px; top:870px; width:440px; {DK}">I wore what I saved instead of saving it again.</p>
''', section='Style', num='54')

# L17 three staggered photos on colour (R)
page('L17.dc.html', 'L17 · Three staggered photos on colour', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:380px; font-size:64px; line-height:0.9">Moodboard for the new flat.</p>
{im("p13", "position:absolute; left:500px; top:80px; width:244px; height:316px", "Her photo: pink and gold bank notes")}
{im("p14", "position:absolute; left:88px; top:380px; width:300px; height:390px", "Her photo: a painted portrait in black sunglasses on pink")}
{im("p10", "position:absolute; left:440px; top:460px; width:304px; height:394px", "Her photo: a pink metallic suit in a vault", "center top")}
<p style="position:absolute; left:88px; top:800px; width:300px; {PT}">Pink walls, one big mirror, a chair I can read in.</p>
<p class="bd" style="position:absolute; left:88px; top:850px; width:300px">Saving for the deposit first. Saving the ideas here so I remember what it's for.</p>
{lab("My saves · November", "position:absolute; left:440px; top:874px")}
''', bg='{{accent}}', section='Home', num='80', accent=ACC['lilac'])

# L18 2x2 grid
cells = [("p4","01","The red I keep coming back to.","Her photo: red lips and white sunglasses","center 30%"),
         ("p5","02","Sparkle, but make it Tuesday.","Her photo: a sparkling visor over red lips","center 70%"),
         ("p9","03","Glitter for no reason.","Her photo: glitter around her eyes","center 30%"),
         ("p14","04","Painted, pink, done.","Her photo: a painted portrait on pink","center 40%")]
g = ''.join(f'<div style="display:flex; flex-direction:column; gap:8px">{im(k,"width:316px; height:330px",a,pos)}<p style="{PT}"><span style="color:#C2207E">{n}</span> {t}</p></div>' for k,n,t,a,pos in cells)
page('L18.dc.html', 'L18 · Four-photo grid', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:656px; font-size:64px; line-height:0.9">Four Fridays in a row.</p>
<div style="position:absolute; left:88px; top:186px; width:656px; display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:24px">{g}</div>
''', section='Beauty', num='66')

# L19 contact sheet 6
cs = [("p1","The ring","Her photo: a diamond ring"),("p2","Savings goal","Her photo: cash floating over clouds"),
      ("p3","Dressing up","Her photo: crown and pearls","center 40%"),("p6","Payday","Her photo: bills falling, white hair","center 40%"),
      ("p10","Office, pink","Her photo: a pink suit in a vault","center top"),("p15","Dream big","Her photo: cash in pink clouds")]
cells = ''.join(f'<div style="display:flex; flex-direction:column; gap:8px">{im(c[0],"width:200px; height:258px",c[2],c[3] if len(c)>3 else "center")}{lab(f"{i+1:02d} · " + c[1])}</div>' for i,c in enumerate(cs))
page('L19.dc.html', 'L19 · Contact sheet, 6 photos', f'''
<p class="hd" style="position:absolute; left:88px; top:80px; width:656px; font-size:64px; line-height:0.9">Contact sheet: December.</p>
<div style="position:absolute; left:88px; top:190px; width:656px; display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:26px 28px">{cells}</div>
<p class="bd" style="position:absolute; left:88px; top:860px; width:420px">Everything I saved this month, in one place. The ring is a someday. The rest is already in motion.</p>
''', section='My saves', num='12')

# L20 vision board grid 12 (Q)
ks = ['p1','p2','p3','p4','p5','p6','p8','p9','p11','p13','p14','p15']
cells = ''.join(im(k, "width:152px; height:200px", "Her saved photo", "center 30%") for k in ks)
W = 'position:absolute; margin:0; font-size:80px; font-weight:500; letter-spacing:-0.06em; line-height:0.86'
page('L20.dc.html', 'L20 · Vision board grid, 12 photos', f'''
<p style="{W}; left:88px; top:76px">My</p>
<p style="{W}; left:220px; top:150px">2027</p>
<p style="{W}; left:420px; top:224px">board.</p>
<div style="position:absolute; left:88px; top:350px; width:656px; display:grid; grid-template-columns:repeat(4, minmax(0, 1fr)); gap:16px">{cells}</div>
''', section='Vision board', num='08')

# L21 one giant word
page('L21.dc.html', 'L21 · One giant word', f'''
<p class="hd" style="position:absolute; left:76px; top:70px; font-size:300px; line-height:0.8">yes.</p>
{im("p9", "position:absolute; left:88px; top:420px; width:260px; height:338px", "Her photo: glitter around her eyes", "center 30%")}
<p class="hd" style="position:absolute; left:380px; top:420px; width:364px; font-size:26px; line-height:1.12; letter-spacing:-0.03em">I said yes to the trip, the class and the early nights.</p>
{lab("From my journal · Oct 30", "position:absolute; left:380px; top:560px")}
''', section='Glow', num='30')

# L22 stacked giant letters + portrait (T)
LT = 'margin:0; font-size:230px; font-weight:500; letter-spacing:-0.04em; line-height:0.84'
letters = ''.join(f'<p style="{LT}">{c}</p>' for c in 'GLOW')
page('L22.dc.html', 'L22 · Stacked giant letters + portrait', f'''
<div style="position:absolute; left:88px; top:76px">{letters}</div>
{im("bface", "position:absolute; left:400px; top:96px; width:344px; height:656px", "Her photo: glowing skin and freckles on pink", "center top")}
<p style="position:absolute; left:400px; top:776px; width:344px; {PT}">Skin first, then everything else.</p>
{lab("My glow chapter", "position:absolute; left:400px; top:806px")}
''', bg='#F6F3EE', section='Glow', num='28')

# L23 repeated word + ID card (V)
YW = 'margin:0; font-size:210px; font-weight:500; letter-spacing:-0.06em; line-height:0.8; color:#FFFFFF'
yous = ''.join(f'<p style="{YW}">you</p>' for _ in range(5))
rows = [("Name","Future you"),("Based in","[Her city]"),("Era","Building"),("Next action","Book the class")]
card = ''.join(f'<div style="display:flex; justify-content:space-between; gap:12px; border-top:1px solid #0D0D0D; padding:9px 0">{lab(a)}<p style="{PT}; text-align:right">{b}</p></div>' for a,b in rows)
page('L23.dc.html', 'L23 · Repeated word + ID card', f'''
<div style="position:absolute; left:76px; top:80px">{yous}</div>
<div style="position:absolute; left:480px; top:120px; padding:8px; background:#fff">{im("p8", "width:248px; height:322px", "Her photo: black bob, pink fluffy coat", "center top")}</div>
<div style="position:absolute; left:480px; top:478px; width:232px; background:#fff; padding:6px 16px 8px">{card}</div>
''', bg='{{accent}}', section='Future you', num='06', accent=ACC['rose'], opts=['#E84C7A','#FF9A7A','#D9B3FF','#7DE3C7'])
print('ok')
