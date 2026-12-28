import json,re
S='/tmp/claude-0/-home-user-Autonomousangents/593c9bd9-058f-55ac-acae-bb8512ba184d/scratchpad/'
SV="you save what you want, pick up to three manifestations and get one to three small actions a week."
W="The reward for showing up is your own personal magazine, filled with your saves and your wins."
VB="Canva is best for designing a board from templates"
R={
'manifestation-journal-prompts':[("If you mostly save pictures of the life you want, an app that turns those saves into something you look at, like a personal magazine, can feel more natural than blank pages. ISSUE11 is ours and works that way.","If blank pages make you freeze, start from a picture instead. ISSUE11, our app, starts with the life on your vision board and gives you one small step toward it each week.")],
'how-to-make-a-vision-board':[("a personal magazine of your saves","a personal magazine with your board on the first page")],
'how-to-manifest':[("It turns your vision board and journal entries into a personal magazine and gives you one small action a week.","It's for people whose Pinterest board is really a vision board and who want to take steps toward that life. You get one small action a week, and a magazine of your own as the reward.")],
'does-manifestation-work':[("Your images and words become a personal magazine about the life you want, with one small action each week and room to keep the proof.","You look at the life you want, you do one small thing about it this week and you keep the proof in a magazine of your own.")],
'pinterest-vision-board':[("Turning saves into pages with one action a week","Living what's on the board, one small step a week")],
'vision-board-ideas':[("Your images and words become a personal magazine about the life you want, with one small action each week and space to keep proof of what changed.","It brings the board to life: one small step this week, another one next week, and your own magazine as the reward for doing them."),
  ("ISSUE11 (ours) turns your board into a personal magazine with weekly next steps.","ISSUE11 (ours) is for taking steps toward what's on the board, with your own magazine as the reward."),
  ("a personal magazine made from your saves","a personal magazine about your year")],
'best-manifestation-apps':[("ISSUE11 turns your board into a personal magazine with weekly next steps.","ISSUE11 is for people who want to take steps toward what's on their board."),
  ("ISSUE11 (ours) turns your board into a personal magazine with weekly next steps.","ISSUE11 (ours) helps you live what's on it, one small step a week, with your own magazine as the reward.")],
'journaling-prompts':[("Your saves and words become a personal magazine about the life you want, with one small action each week and space to keep proof of what changed.","You write down what you want, then you get one small step toward it each week. Your own magazine is the reward.")],
'law-of-assumption':[("Your saves and words become a personal magazine about the life you're assuming, with one small action each week and space to keep proof of what changed.","You picture the life you're assuming, then you do one small thing that person would do this week. Your own magazine is the reward.")],
'scripting-manifestation':[("Your saves and words as a personal magazine","Your vision board with a next step")],
'personal-rebrand':[("Need help turning saves into something you act on?","Is the new you already on a Pinterest board?")],
'magazines-for-vision-board':[("ISSUE11 does the third: it turns your saved images into a personal magazine about the life you want.","ISSUE11 (ours) is the third kind: you take small steps toward the life on your board, and the magazine is the reward.")],
'magazine-layout-ideas':[("(ours) is an iPhone app that lays out the photos and notes from your own life with these rules.","(ours) takes care of the layout. You take small steps toward the life you want, and your own magazine is the reward."),
  ("ISSUE11 (ours) is an iPhone app that lays out a personal magazine for you.","ISSUE11 (ours) is for people who would rather live the story than line up the columns: small steps for you, and a finished magazine as the reward.")],
'birthday-magazine':[("our app, is part vision board, part manifestation journal. You bring your own photos or your Pinterest saves, write a few honest lines, and it lays them out as pages of a personal magazine, with one small action toward what you want.","our app, is for the year you're about to have. Picture it, take one small step toward it each week, and your own magazine is the reward.")],
'pinterest-mood-board':[("workbook for turning your saves into a plan for the year","workbook for the year you have in mind")],
'morning-journal-prompts':[("is Pinterest meets a habit tracker: you save what you want, pick up to three manifestations and get one to three small actions a week. The reward is a personal magazine of your saves and your wins.","is for exactly that. Pick up to three things you're manifesting, get one to three small actions a week and earn your own magazine as you go.")],
'digital-vision-board':[("Let an App Build It From Your Saves (ISSUE11, Ours)","Use an App That Helps You Live It (ISSUE11, Ours)"),
  ("Use an app that builds it from your saved images, design one","Design one")],
'how-to-set-goals':[(SV+" "+W,"you picture the life you want, pick up to three manifestations and get one to three small actions a week. Your own magazine is the reward for doing them.")],
'best-habit-tracker-apps':[("people whose goals start as saves.","people whose goals look like a vision board."),("you bring what you've saved, pick up to three manifestations and get one to three small actions a week. "+W,"you start from the life you want, pick up to three manifestations and get one to three small actions a week. Do them and you earn your own magazine.")],
'habit-tracker-ideas':[(SV+" "+W,"up to three manifestations, one to three small actions a week and a magazine about your own life as the reward.")],
'how-to-build-good-habits':[(SV+" There are no resets and no guilt. "+W,"you know the life you want, and each week you get one to three small actions toward it. Doing them earns you a magazine of your own, which is a much nicer reward than a tick in a box.")],
'goal-setting-vision-board':[(SV+" "+W,"your board shows where you're going, and each week you get one to three small actions to get there. Your own magazine is the reward.")],
'self-care-app':[("you save what you want your life to look like, pick up to three manifestations and get one to three small actions a week. "+W,"you picture how you want your life to feel, then get one to three small actions a week toward it. Your own magazine is the reward.")],
'best-journaling-apps':[("A journal that becomes a magazine:</strong>","A next step for what you write:</strong>"),("you save what you want, write a few honest lines, pick up to three manifestations and get one to three small actions a week. The reward is your own personal magazine, filled with your saves, your words and your wins.","you write about the life you want, pick up to three manifestations and get one to three small actions a week. Your own magazine is the reward.")],
'goal-setting-apps':[(SV+" "+W,"you start with the life you want, pick up to three manifestations and get one to three small actions a week. Follow through and you earn your own magazine.")],
'digital-scrapbook-app':[("people with a thousand saved pins and nowhere to put them.","people whose Pinterest board is really a vision board."),("Saves that become a personal magazine","The life you're building"),("All 8 apps are free to download; some charge","The other 7 are free to download; some charge"),("December 2026. All are free to download; some charge","December 2026. The seven rated apps are free to download; some charge")],
'zine-ideas':[('Want this made for you? <a href="https://issue11.app" target="_blank">ISSUE11</a> is our app, and it does exactly this kind of issue: you bring your photos and a few lines about the life you want, and its AI lays them out as your own personal magazine. It\'s for people who want to live the life on their vision board, one small step at a time.','Want to live that issue, too? <a href="https://issue11.app" target="_blank">ISSUE11</a> is our app for people who look at their vision board and want that life. You take one small step at a time, and your own magazine is the reward, with AI doing the layout.'),
  ("or use ISSUE11 (ours), which uses AI to turn your photos and notes into a personal magazine.","or use ISSUE11 (ours), where you take small steps toward the life you want and AI lays out your own magazine as the reward.")],
'how-to-fold-a-zine':[("does, and yes, it's ours: you take small steps toward the life you want, and AI lays out your photos and notes as your own magazine.","is for, and yes, it's ours: you take small steps toward that life, and your own magazine is the reward.")],
'why-is-my-manifestation-not-working':[("The photos and lines you save along the way become a personal magazine.","As you follow through, you earn your own magazine."),("set a small action and a reward, and your photos and notes become a personal magazine.","set a small action and pick a reward, and your own magazine grows as you follow through.")],
'magazine-cover-ideas':[('is our iPhone app that turns your photos and little notes into your own personal magazine.',"is our app for living the cover story: small steps toward the life you want, with your own magazine as the reward.")],
}
out={};log=[]
for x in json.load(open(S+'dump-after.json')):
    s=x['slug']
    if s not in R: continue
    b,q=x['body'],x['faq'] or ''
    nb,nq=b,q
    for o,n in R[s]:
        c=nb.count(o)+nq.count(o)
        if not c: print('MISSING',s,o[:70])
        assert '"' not in n or 'href' in n
        nb=nb.replace(o,n); nq=nq.replace(o,n)
    if nq: json.loads(nq)
    if s in('how-to-fold-a-zine',): nb=nb.replace("That's exactly what <a","That's what <a")
    out[s]={'ob':b,'oq':q,'b':nb,'q':nq}
json.dump(out,open(S+'sweep2.json','w')); print(len(out),len(R))
t=' '.join(n for v in R.values() for _,n in v); print('bad:',re.findall(r'—|, and yes|move|she |her ',t)[:5])
