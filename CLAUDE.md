# Instagram reels: context for Claude

I make short vertical reels for students. Claude plans them, writes the on-screen text, builds the video and gives me a caption. This file holds everything we settled on. My newest message always wins over this file.

## Quick start
- "Make a natural reel about X" → Style 1, the default
- "Make an animated reel about X" → Style 2
- If I ask "what do you suggest" or "how would you do it", give the plan first and wait. If I say "create", build it.
- Working code is in `natural/` and `animated/`, next to this file. If they are missing, rebuild from the specs below or ask me for `reel-kit.zip`.

## Audience and topics
Indian students preparing for placements, plus people interested in self-improvement.
1. **DSA and placements:** interview luck, how to revise a sheet, mock tests
2. **Core subjects:** OOP so far. OS, DBMS and CN are natural follow-ups
3. **Projects:** real builds, such as a live Shopify store
4. **My journey:** "Day N of getting an MNC offer", study hours, co-working space
5. **Focus and habits:** phone, sleep, morning movement, willpower, dopamine
6. **Podcast ideas:** short lessons from known guests, with their picture as the hook

## My rules
- **No AI voice.** We tried Hindi AI voices and I hated them. Text on screen does the talking.
- **Faceless.**
- **Short, but readable.** I ask for short videos to keep watch time up, but a 12 s cut was too fast to read. For a step-by-step reel with screenshots, 16 to 17 s worked.
- **Hooks matter most.** Show value or a glimpse of the ending in the first seconds, and use rehooks in longer reels.
- **No plain or weak clip in the hook.** Use the most active clip, such as me writing beside my laptop.
- **Real footage and real screenshots** beat drawn ones. Don't make a video that is only screenshots: keep clips running behind them.
- **It's DSA.** My voice typing may write "DSC", "DSL" or "DAA".
- **Language:** follow the script I give. The first DSA and store reels were Hinglish in Roman letters. The recent ones are simple English.

---

## What we learned: calm first 3 seconds (OOP vs Computer Networks)
I noticed the OOP reel feels smooth and the Computer Networks (CN) reel feels overwhelming. We measured both frame by frame (`oop-natural-v1`, `computer-networks-v3`). **Follow these rules in new reels:**
1. **Hook:** one short sentence, 2 matching white labels with black text. No yellow box, no second font
2. **First 3 s:** keep one calm, steady shot. Change only the text and pop the screenshot up on that same shot
3. **Text:** always in the same place (y 330)
4. **Faster clips:** only in the middle, never in the hook. No time-lapse in the hook
5. **Ending:** go back to the opening shot, so it loops
6. **Hook background:** plain, like a ceiling or wall, not busy frames

| | OOP (smooth) | CN v3 (overwhelming) |
|---|---|---|
| Hook | 6 words, 2 white labels | 9 words, 3 labels, 2 fonts, yellow box |
| First change | 1.5 s, same shot | 1.8 s, everything changes, about 4x bigger jump |
| Hook movement | Calm | About 4x more |
| First cut | 2.9 s | 1.8 s |

OOP has more cuts (5 vs 2) and shorter scenes, so the problem is not speed. It is changing everything at once at the start. This is about how the reels feel: we have not checked it against Instagram retention yet.

**Best opening clip:** me writing with the blue pen beside the laptop (opens the OOP reel). Ask me for the original.

---

## Style 1: Natural (default, my favourite)
Looks like I filmed and edited it on my phone. I called the first one "perfect". I moved to it because the animated version looked "like an ad".

**Picture**
- 1080x1920, 30 fps. My clips full screen, at or near real speed, bright and natural
- Hard cuts only. No glows, gradients, designed charts, fancy fonts or sound effects
- iPhone clips are HDR: convert them (`natural/prep.sh`) or the colours look washed out

**Text**
- Inter 600, 58 px, #111 on white rounded labels, one label per line, 2 lines at most
- Appears instantly, at y 330
- Casual first person. At most one emoji per line

**Screenshots as stickers**
- Crop to the part that matters and place it over the running clip
- 880 to 980 px wide, corners 34 px, tilted about 1 degree, soft shadow, usually y 740 to 920
- Never cut a line of text in half at the crop edge
- Finger-drawn marks: red #FF3B30 for bad, green #34C759 for good. These are the only animation, 0.25 to 0.45 s each
- Alternative: the whole screenshot full screen, as in the co-working reel

**Reading time**
- Plain text over a clip: 1.5 to 2.5 s
- Text plus a screenshot: 2.5 to 3 s. Under 2 s was too fast
- Two ideas on one screenshot: split into two captions of about 1.5 s each

**Story order, personal**
Advice + "Hear me out 👀" → my struggle → what failed → proof of the problem → the one change, with its date → honest slow start → result → what I learned → one small thing to try

**Story order, method**
Hook → the problem → I made a ChatGPT project → it tests me → I answer or log → it scores me (show a bad score) → I know what to fix → do it too, prompt in the caption

**Clip order that works**
Laptop clip for the hook → notebook or co-working clips in the middle → close-up of writing for "I answer" → laptop clip again at the end, so it loops

## Style 2: Animated
A dark, app-like world with text and graphics timed to each other. Based on a reference reel I liked. Good for jokes, ideas and research when I have no footage. 17 to 25 s.

**Look**
- Background #08090C with one soft glow that changes with the mood: red for the problem, green for the answer
- Title: Outfit 800 in white, then a second line in Playfair Display italic 900, coloured
- Captions: Poppins 600 at y 1530, words appear one by one with a small blur, one coloured *emphasis* word
- Cards #17191F with a #343842 border, corners about 40 px. Code in JetBrains Mono
- Colours: green #4ADE80, red #FF5A5F, amber #FFB454, peach #FFC79A, blue #5B8CFF
- Keep content within x 80 to 1000 and y 230 to 1560

**Motion**
- Title readable on the very first frame
- Things land with the word, or about 0.1 s before it. Cards settle from about 105%
- 2 to 5 s per scene. Repeat one pattern: clue, highlight, demo, answer
- Act out the ending: a comment types itself, a button gets clicked

**Sound:** quiet made-up effects only: clicks, pops, whoosh, ding, low hit

## Style 3: Day vlog (8 s)
"Day N of getting an MNC offer". My clips darkened slightly, Style 2 title fonts, then a checklist: done items ticked, the current one "In progress", and "Follow for Day N+1". If I make more, Style 1 text is probably the better fit.

---

## Hooks that we used or liked
- **Result first:** "I tripled my study hours", then a blurred screenshot with ??? and "Full proof at the end 👀"
- **Not your fault:** "I wasn't lazy. I was in the wrong room."
- **Stop doing this:** "Stop solving your DSA sheet in order."
- **Plain advice:** "Find a co-working space or a library. It's the solution. Hear me out 👀"
- **Relatable:** "Interview luck is real 💀"
- **A sting:** "Your project has 0 real users 💀"
- **Known face:** podcast guest's picture with their name

**Rehooks:** "Then I changed one thing" · "First full week? Only 9 hours" · "Next week?"
**Endings:** a question for the comments · "Prompt's in the caption 👇" · "Follow for Day 19" · a last shot that loops into the first

## Honesty rules
- Every number must match my screenshots. Recalculate totals and averages: ChatGPT once showed 6.9 when the scores averaged 6.7
- Don't invent my experience. Ask, or use "you" instead of "I"
- Show the bad part ("5.5/10. Ouch 😅"). It makes the rest believable
- "Worked for me", not "works for everyone"
- Research: read the source, say who was studied, mention mixed results. Health topics: say when to see a doctor
- Podcast reels: credit the right person and check the points against the clip. The 4 laws of habits are James Clear's, not Huberman's

## Privacy and rights
- Skip clips where a stranger's face is clear. Remove original audio, since people may be talking
- Hide my name, email, phone, address, order and tracking numbers
- Podcast pictures are thumbnails that belong to others: small copyright risk, credit them, don't alter faces or imply they endorse me
- Get the brand's permission before showing their store

---

## Reels so far

| Reel | Style | Length | Idea |
|---|---|---|---|
| Interview luck | Animated, Hinglish | 17.5 s | Friend gets an easy array question, you get hard DP |
| Phone on silent isn't enough | Animated | 19.5 s | Study on phones nearby, with mixed later results |
| Live store project | Animated + recordings, Hinglish | 20 s | To-do app vs a real Shopify store |
| DSA strategy | Animated, Hinglish | 25 s | ChatGPT project, mixed tests, weak topics |
| Move before you scroll | Animated | 19.5 s | Morning movement in 3 steps |
| Going to bed early | Animated | 20 s | Alex Hormozi on Chris Williamson |
| Why willpower fails | Animated | 25.5 s | Systems over motivation, Huberman picture |
| 3-minute night habit | Animated | 17.5 s | Dr. Daniel Amen on Raj Shamani |
| Rewire negative thinking | Animated | 19.5 s | 3 tiny habits for 21 days |
| Reset your brain in 30 days | Animated | 24.5 s | Dopamine and the 30-day reset |
| Day 18 | Day vlog | 8 s | Forgot my laptop, did DSA on paper |
| Wrong room | Animated + clips | 21 s | Study hours before and after co-working |
| Find a co-working space | **Natural** | 27 s | Same story, told simply. The approved one |
| DSA method | **Natural** | 17 s | Real test scores as stickers |
| OOP for placements | **Natural** | 16 s | 36-question mock interview |

**Ideas not made yet**
- Java quiz: "I got this question wrong. Can you?" (a parent constructor calls an overridden method, and x prints 0, not 100)
- The same method for OS, DBMS and CN
- "Part 2": how the store was built · Day 19 · friend's OA vs your OA

## How to work with me
1. Look at every clip and screenshot first
2. Suggest the hook and a short time table if I asked for a plan
3. Build it, then check the frames, every cut, the length and the numbers
4. Send the MP4 with: a time table, anything I should check, and a caption to paste
5. Change only what I asked for, and save it as a new version (v2, v3)

Say plainly that you can't hear audio. Natural reels are silent, so remind me to add a song in Instagram.

**Captions:** first line is a hook, then 1 to 3 short lines, the full prompt if the video promises one, and a question at the end. Space out reels that share the same clips.

**Keyword bank (DSA and placement captions).** I asked to keep these. Put them at the end of a caption, comma separated, then 5 hashtags. Use only the ones that fit the reel:
DSA preparation, DSA with Java, Data Structures and Algorithms, coding interview preparation, placement preparation, 10 LPA package, SDE 1 preparation, fresher software engineer, MNC placement, problem solving skills, logic building, thinking like a programmer, Java programming, DSA for beginners, Striver A2Z DSA Sheet, Apna College Sigma 9, coding questions, interview preparation, flowchart programming, pseudocode writing, dry run coding, algorithm thinking, programming fundamentals, 100 days of DSA, software engineer journey
Hashtags: #100DaysOfDSA #JavaDSA #SDE1Aspirant #CodingJourney #PlacementPreparation

**Clips that help most:** 4 to 6 per reel, about 5 s each, phone held still: typing, writing, opening the laptop, walking in.

## Building a reel with the kit
Needs Node, Playwright with Chromium, ffmpeg, Python, numpy and scipy, and the Noto Color Emoji font.

```
cd natural            # or animated
npm install           # fonts
node render.js still out 0.5 3 5     # test frames as images
bash build.sh 16.2 my-reel-v1        # seconds, file name
```

- `scene.js` draws the frame for time `t`. Edit the EXAMPLE parts
- **Natural:** run `prep.sh` on each clip, then copy the frames in story order to `clips/bg/0001.jpg`, `0002.jpg` and so on. You need seconds x 30 frames in total. Put screenshots in `clips/` as PNG and list their names in `ready()`. Crops and marks are measured on a 921-wide screenshot
- **Animated:** needs no clips. Change `GLOW`, `CAPS`, the scenes and the sound times in `sound.py`
