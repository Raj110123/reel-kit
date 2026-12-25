# 40 animal reels. Scene = (text lines, shots, options). See engine.py for what the shot numbers mean.
REELS = []
def R(id, title, scenes, cam, pace, audio, caption, cta): REELS.append(dict(id=id, title=title, scenes=scenes, cam=cam, pace=pace, audio=audio, caption=caption, cta=cta))

R('01-snack-heist', 'The great snack heist', [
 (['Breaking news 🚨', 'A snack got stolen today.'], [('P',11.25,2.0,.02,.08,.8,.55)]),
 (['The suspect.', 'Acting very normal.'], [('P',13.0,1.9)]),
 (['The only witness.', 'Saw everything 👀'], [('P',7.45,2.0,0,0,1,.45)]),
 (['Then the packet', 'started moving.'], [('P',6.4,.8,0,.05,.9),('P',11.6,1.2,0,0,.88)]),
 (['Found at the hideout.'], [('P',15.6,2.1,.44,.08,.52)], dict(y=1400)),
 (['Guilty or not guilty?', 'Comments decide 👇'], [('P',17.9,2.1,.38,0,.6,.6)], dict(y=1400)),
], 'Told like a CCTV crime report: the getaway first, then suspect, witness, hideout.', '6 cuts, about 2 s each. The witness shot is slowed down for the joke.', 'Sneaky detective or heist tune.', "Breaking: snack theft inside our own house 🚨\nOne suspect. One witness. Zero regret.\n\nGuilty or not guilty?", 'Vote guilty or not guilty in the comments')

R('02-leaf-review', 'Three food critics, one leaf', [
 (['We gave 3 dogs a leaf.', 'Honest reviews only 🍃'], [('H',5.4,2.2,.3,.04,.64)]),
 (['Critic 1:', '"Is this a joke?"'], [('H',2.6,2.2,.3,.06,.62)]),
 (['Critic 2:', '"Hmm. Notes of grass."'], [('H',20,2.3,.32,0,.58)]),
 (['Critic 3:', '"No thanks. I am full."'], [('H',37.15,2.3,.22,0,.58,.48)], dict(y=1400)),
 (['Final rating:', '1 leaf out of 5.'], [('H',23.2,2.0,.32,0,.58)]),
 (['Tag a friend who eats', 'anything you offer 😂'], [('H',7.4,2.2,.3,.04,.64,.7)]),
], 'Tight crops on each dog face, no hands in frame.', 'One review per dog, about 2 s each, like a cooking show.', 'Light cooking-show or posh classical tune.', "3 dogs reviewed a leaf 🍃\nThe third critic did not even get up.\n\nWhat is the weirdest thing your dog loves to eat?", 'Tag the friend who eats everything')

R('03-tail-heart', 'Wait for their tails', [
 (['Wait for their tails 🧡'], [('F',4.0,2.0)], dict(y=1350)),
 (['Two orange cats.', 'One fridge.'], [('F',0.6,2.2)], dict(y=1350)),
 (['They do everything', 'together.'], [('F',6.0,2.0)], dict(y=1350)),
 (['And then this happened.'], [('F',8.5,2.4)], dict(y=1350)),
 (['A whole heart 🧡'], [('F',15.3,1.8,0,0,1,.7)], dict(y=1350)),
 (['Send this to', 'your person.'], [('F',13.0,2.0)], dict(y=1350)),
], 'Low angle looking up at the fridge. Keep the heart full frame.', 'Slow build, then hold on the heart. The hook promises it, so people wait.', 'Soft love song, heart lands on the chorus.', "Wait for the tails 🧡\nNobody trained them to do this.\n\nWho would you make a heart with?", 'Send it to your person')

R('04-someone-runs', 'Everyone needs someone who runs to them', [
 (['Find someone who runs', 'to you like this.'], [('B',.8,2.5,.2,0,.56,.5)], dict(y=1380)),
 (['No text back needed.'], [('B',2.35,1.9,0,.21,.79)], dict(y=1380)),
 (['No "I am busy".'], [('B',5.0,1.8,0,0,.96,.45)], dict(y=1380)),
 (['Just happy that', 'you came home.'], [('B',7.55,.8),('B',10.7,1.5,.27,.16,.66,.4)]),
 (['Who runs to you', 'like this? ❤️'], [('B',.5,2.4,.12,0,.62,.6)], dict(y=1380)),
], 'Camera low and still, dog runs into frame. Ends on the run so it loops.', 'Short text, let the running do the work.', 'Warm acoustic song that lifts at the run.', "Find someone who runs to you like this ❤️\n\nWho is waiting at your gate?", 'Tag who runs to you')

R('05-cupboard', 'We have no space for clothes', [
 (['POV: you open the cupboard', 'to get a T-shirt.'], [('CB',1.4,2.2)]),
 (['Shelf 1:', 'taken 🐱'], [('CB',5.0,2.0)]),
 (['Shelf 2:', 'also taken.'], [('CU',1.6,2.2)]),
 (['Storage box:', 'very taken.'], [('BX',.5,1.9,.05,0,.6,.55)], dict(y=1350)),
 (['Bottom shelf:', 'a family of kittens.'], [('N2',5.0,2.2)]),
 (['So this is why', 'I repeat my clothes 😂'], [('CB',9.25,1.1),('CB',3.0,1.4)]),
], 'Door opens like a reveal, each shelf is a new surprise.', 'One shelf per beat, about 2 s.', 'Suspense tune with a small hit on every shelf.', "I went to get a T-shirt. I came back with nothing.\nEvery shelf has a tenant now.\n\nWhat has your cat taken over at home?", 'Comment what your pet has taken over')

R('06-kitten-boxing', 'Kitten boxing main event', [
 (['Tonight. Main event 🥊'], [('K',6.0,1.9)]),
 (['In the left corner:', 'zero fear.'], [('K',1.0,1.9)]),
 (['In the right corner:', 'zero skills.'], [('K',2.9,1.4),('K',5.4,.6)]),
 (['Round 1.', 'Lots of missing.'], [('K',7.4,2.1)]),
 (['Who won this one?', 'Left or right? 👇'], [('K',9.0,1.6),('K',1.6,.6)]),
], 'Full frame in real sunlight, no zooms.', 'Fast, about 10 s, like a fight promo.', 'Boxing or sports intro music.', "Tonight's main event 🥊\nWeight class: 1 mango.\n\nLeft or right, who won?", 'Pick a winner in the comments')

R('07-complaint-desk', 'Customer care, please hold', [
 (['Good evening.', 'I have a complaint.'], [('S',2.1,2.0)], dict(y=1400)),
 (['My dinner was', '4 minutes late.'], [('S',5.5,1.9,.28,.12,.62,.6)], dict(y=1400)),
 (['I can see the bottom', 'of my bowl.'], [('S',3.2,1.9)], dict(y=1400)),
 (['And you petted', 'ANOTHER cat today.'], [('S',4.5,.9,.1,.1,.75),('S',.9,1.2,.3,.12,.5)], dict(y=1400)),
 (['I want to speak', 'to the manager 😾'], [('S',9.6,1.7)]),
 (['What is your cat', 'complaining about today?'], [('S',2.3,2.1,.2,.05,.72)], dict(y=1400)),
], 'One cat, one ledge, straight to camera.', 'Each meow gets a subtitle.', 'Keep your own clip sound low if the meows are clear, or office hold music.', "Customer care is open 24 hours 😾\nTicket status: still open.\n\nWhat would your cat complain about?", 'Comment your cat\'s complaint')

R('08-bed-sheet', 'Trying to make the bed', [
 (['Me: "I will quickly', 'make the bed."'], [('BD',27.8,.7,0,0,.88),('BD',25.2,1.5,0,.05,.85)]),
 (['Inspector 1 has arrived.'], [('BD',.1,1.3,0,.1,.75),('BD',1.0,.4,.2,.35,.65)]),
 (['Inspector 2 brought', 'full body weight.'], [('BD',26.0,1.9,0,0,.86)]),
 (['Bed status:', 'worse than before.'], [('BD',6.0,.4,0,.1,.8),('BD',9.6,1.4,0,.3,.7)]),
 (['They sleep better', 'this way anyway 😌'], [('BD',29.3,1.8,0,.34,.62)]),
 (['Who makes your bed', 'impossible to make?'], [('BD',25.4,2.0,0,.05,.85)]),
], 'Handheld from above, dogs fill the frame.', 'Messy and quick, about 2 s a beat.', 'Chaotic circus tune.', "10 minutes to make a bed. 2 dogs. 0 progress.\n\nWho makes your bed impossible to make?", 'Tag the bed thief')

R('09-vet-day', 'What cats think on vet day', [
 (['Vet day.', 'These faces say it all.'], [('V2',4.1,1.9,.24,.15,.42,.28)], dict(y=1420)),
 (['In the car:', '"Are we going to the park?"'], [('CAR',1.1,1.8,.3,.32,.62,.3)]),
 (['At the clinic:', '"This is not the park."'], [('V2',3.75,2.1,.14,.17,.54,.4)], dict(y=1420)),
 (['On the table:', '"I trusted you."'], [('V1',15.47,.9,.24,.16,.56,.3),('V1',3.5,1.1,.2,0,.58,.4)]),
 (['Back home:', '"We will not discuss this."'], [('ph:04a30c07',2.2,.22,.18,.6)], dict(y=1420)),
 (['Brave ones 🧡', 'Say something nice below.'], [('ph:04a30c07',2.0,.42,.26,.36)], dict(y=1420)),
], 'Close crops on the face only, no people in frame.', 'Slowed a little so the face reads. Ends calm at home.', 'Sad violin that turns happy at "Back home".', "Vet day. Nobody warned them 😿\nBack home now. We are being forgiven. Slowly.\n\nHow does your cat act at the vet?", 'Leave something nice for the brave ones')

R('10-carrier', 'The carrier came out', [
 (['The carrier came out.', 'One cat got in...'], [('OC',5.6,2.0)]),
 (['...and one cat', 'left the chat.'], [('OC',1.3,1.9)]),
 (['Wait. Zoom in.'], [('OC',8.0,1.0),('OC',8.6,.9)]),
 (['Perfect hiding spot 👀'], [('OC',9.0,1.2),('OC',2.1,.8)]),
 (['Cat 1: "Check', 'the cupboard."'], [('OC',6.3,1.0),('OC',6.9,.8)]),
 (['Are you cat 1', 'or cat 2?'], [('OC',9.0,1.1),('OC',6.0,1.0)]),
], 'Pan from the open basket to the cupboard, then zoom on the hidden face.', 'Quick reveal by second 4.', 'Mission-style sneaky music.', "One got in the basket. One vanished.\nThe hiding spot was almost perfect.\n\nAre you cat 1 or cat 2?", 'Choose cat 1 or cat 2')

CATS = dict(f='2924d7f5', y=640, w=1000)
R('11-how-many-cats', 'How many cats can you count?', [
 (['How many cats?', 'You have 5 seconds.'], [('PD',8.6,2.0)], dict(img=CATS)),
 (['5'], [('PD',10.6,1.0)], dict(img=CATS)),
 (['4'], [('PD',11.6,1.0)], dict(img=CATS)),
 (['3'], [('PD',12.6,1.0)], dict(img=CATS)),
 (['2'], [('PD',13.6,1.0)], dict(img=CATS)),
 (['1'], [('PD',8.6,1.0)], dict(img=CATS)),
 (['It is 10.', 'Did you miss number 1? 👀'], [('PD',9.6,3.5)], dict(img=dict(CATS, pts=[(.03,.68),(.28,.31),(.30,.36),(.39,.38),(.485,.43),(.57,.45),(.71,.445),(.75,.54),(.565,.2),(.80,.86)]))),
], 'One still photo of dinner time with a countdown, then the answer.', 'Countdown keeps people watching.', 'Quiz-show ticking clock.', "Only sharp eyes get this one 👀\nOne of them is hiding really well.\n\nWhat did you count first? Be honest.", 'Comment the number before the answer')

R('12-sleep-like-this', 'Send this to who you sleep like this with', [
 (['Send this to the person', 'you sleep like this with.'], [('L',.6,2.4)], dict(y=1450)),
 (['The leg-on-you one.'], [('ph:be7b4f82',2.1,.3,.0,.6)], dict(y=1450)),
 (['The pillow one.'], [('IG',5.4,1.7)]),
 (['The "give me space" one.'], [('Q',9.6,1.9)]),
 (['The one who', 'steals the bed.'], [('IG',2.0,1.9)], dict(y=1450)),
 (['Which one are you? 😴'], [('L',2.4,1.6),('L',.6,.5)], dict(y=1450)),
], 'Sleeping pairs, still shots.', 'Slow and soft, 2 s per pair.', 'Sleepy lo-fi.', "Everyone has a sleeping style 😴\nI am the bed thief.\n\nWhich one are you? Send it to the other one.", 'Send it to your sleep partner')

R('13-slow-blink', 'Stop calling cats', [
 (['Stop calling cats.', 'Try this instead 👀'], [('W2',2.0,1.4),('W',5.0,.7)]),
 (['When you call:', 'this happens.'], [('TW',6.4,.95),('TW',.7,1.1,0,0,.8)]),
 (['Look at the cat', 'with a soft face.'], [('W2',2.1,1.2),('W',4.0,.9)]),
 (['Close your eyes slowly.', 'Then open them slowly.'], [('W2',2.3,2.4,.1,.1,.7,.45)]),
 (['In a small 2020 study, cats', 'came closer more after this.'], [('CM',.8,1.7),('ph:04a30c07',1.2,.22,.18,.6)], dict(y=1450)),
 (['Try it tonight.', 'Tell me what happened 👇'], [('W',4.6,1.3),('W2',2.0,.9)]),
], 'Cat looking straight at the lens, so viewers can blink back.', 'Problem, method, proof, try it.', 'Calm piano.', "Your cat is not ignoring you. You are speaking the wrong language 👀\nLook softly, close your eyes slowly, open them slowly.\nIt came from a small 2020 study, so it may not work on every cat.\n\nTry it tonight. Did your cat blink back?", 'Try it and report back')

R('14-found-kitten', 'Found a kitten alone? Wait', [
 (['Found a tiny kitten alone?', 'Do not pick it up yet.'], [('NK',2.6,2.5,.08,.1,.62)]),
 (['Its mom may be out', 'looking for food.'], [('N2',.3,2.3)]),
 (['Watch from far first.', 'She can take hours.'], [('N1',2.0,2.4)]),
 (['Cold, hurt, dirty or in danger?', 'Then help right away.'], [('NK',5.85,2.5,.08,.05,.66,.75)]),
 (['Keep it warm', 'and call a vet.'], [('N2',4.6,2.2)]),
 (['Save this.', 'You may need it one day.'], [('N2',6.4,1.5),('NK',3.4,.8,.08,.1,.62)]),
], 'Calm close shots of newborns with their mothers.', 'One tip per screen, slow enough to read.', 'Soft, no drama.', "Found a kitten alone? Read this first 🐾\n1. Watch from far. Mom may be out for food, sometimes for hours.\n2. If the kitten is cold, hurt, dirty or in danger, help right away.\n3. Keep it warm and call a vet.\n\nSave this and send it to one animal lover.", 'Save and share')

R('15-dont-scroll', 'Do not scroll past her', [
 (['She is not perfect.', 'Look at her anyway.'], [('R',2.4,1.8,.15,0,.75)]),
 (['Messy coat.', 'Tiny body.'], [('R',5.0,1.9,.19,0,.62)]),
 (['And this is what she does', 'when the sun comes out.'], [('R',3.4,.8,.15,0,.75),('R',5.9,1.4,.19,0,.62)]),
 (['She rolls.', 'Like it is the best day ever.'], [('ph:34040f8e',2.3,.24,.0,.55)]),
 (['Stop here for 3 seconds.', 'Just for her 🤍'], [('R',2.4,2.6,.15,0,.75,.7)]),
], 'Warm sunlight, floor level, she rolls toward the lens.', 'Slow. Lets people feel it.', 'Gentle piano or soft Hindi instrumental.', "Do not scroll past her 🤍\nShe is having the best day under one patch of sun.\n\nLeave a 🤍 so she knows you stopped.", 'Leave a heart for her')

R('16-calico-girl', 'I can guess this cat\'s gender', [
 (['I can guess this cat is a girl.', 'Without checking.'], [('CM',.3,2.3)], dict(y=1450)),
 (['Look at the colours.', 'Orange, black and white.'], [('IG',12.0,.8),('ph:9d093001',1.6,.02,.26,.62)]),
 (['A cat usually needs two X', 'chromosomes for that mix.'], [('C',20.5,2.6,.12,0,.52)]),
 (['So calico cats are', 'almost always female.'], [('ph:d6c80230',2.3,.6,.18,.4)]),
 (['Boys exist, but they', 'are very rare.'], [('C',23.4,2.1,.12,0,.52)]),
 (['Do you have a calico?', 'Show me 👇'], [('CM',1.1,1.8)], dict(y=1450)),
], 'Every calico in the house, one fact per shot.', 'Hook claim, reason, answer.', 'Curious, light quiz tune.', "I can guess her gender from the colours 🧡🖤🤍\nOrange and black both sit on the X chromosome, so a calico is almost always a girl. Males are very rare.\n\nDo you have a calico? Is she also the boss?", 'Show your calico in the comments')

R('17-hotel-review', 'Cat hotel review', [
 (['Cat hotel review ⭐'], [('Q',15.2,1.8)]),
 (['Reception:', 'already judging you.'], [('SN',.3,1.9,.2,.08,.64)], dict(y=1400)),
 (['Room: private cave.', '10/10.'], [('IG',10.6,1.9)]),
 (['Bunk beds available.'], [('Q',6.0,1.8)]),
 (['Plastic box suite.', 'Very exclusive.'], [('ph:d6c80230',2.0,.58,.1,.42)]),
 (['Sunny balcony', 'with a jungle view.'], [('RF',5.0,1.9)]),
 (['Only complaint:', 'the staff wakes up late.'], [('GT',2.6,1.9)], dict(y=1400)),
 (['4 stars.', 'Would you check in?'], [('Q',15.9,1.9,.05,.05,.85,.6)]),
], 'Room tour, one cat per facility.', 'Fast tour, 2 s per room.', 'Elevator or hotel lobby jazz.', "Honest hotel review by a paying guest (paid nothing) ⭐\n\nWhich room are you booking?", 'Pick your room')

R('18-runs-ahead', 'Always comes back', [
 (['Watch what happens', 'when I stop walking.'], [('T',10.0,2.2)]),
 (['Always runs ahead.'], [('T',.4,1.9)]),
 (['Far, far ahead.'], [('T',4.6,1.9)]),
 (['But never leaves.'], [('T',12.4,2.0)]),
 (['Every single time...'], [('T',14.2,1.5)]),
 (['...comes back for me ❤️'], [('T',15.7,1.3,0,0,1,.6),('T',10.0,.5)]),
], 'Terrace, camera at walking height, dog goes far then runs to the lens.', 'Slow start, the payoff is the run back.', 'Emotional build, drop on the run back.', "Runs ahead. Always comes back ❤️\n\nWho always comes back for you?", 'Tag the one who comes back')

R('19-im-fine', 'When she says "I\'m fine"', [
 (['When she says', '"I\'m fine."'], [('M',17.5,2.0)]),
 (['Him: "Okay cool."'], [('M',19.5,1.8)]),
 (['Wrong answer, brother.'], [('M',21.3,2.0)]),
 (['Him, 3 seconds later.'], [('M',23.3,1.8)]),
 (['Lesson:', 'fine is never fine 😂'], [('M',25.0,1.7)]),
], 'Two cats, one floor, text does the talking.', '5 beats, comedy timing.', 'Sad old love song or a drama serial sound.', "He said \"okay cool\" 💀\nPray for him.\n\nTag someone who needs this lesson.", 'Tag the "okay cool" person')

R('20-which-one', 'Which one are you today?', [
 (['Which one are you today?', 'Pick a number.'], [('GT',2.6,1.9)], dict(y=1420)),
 (['1. Laughs at', 'own jokes'], [('ph:82e838b7',1.9,.32,.27,.42)], dict(y=1420)),
 (['2. Tired but polite'], [('A',18.0,1.9,.2,0,.5)], dict(y=1420)),
 (['3. Up to something'], [('BX',.5,1.8,.05,0,.6,.55)], dict(y=1420)),
 (['4. Professional napper'], [('ph:4408eea0',1.9,.2,.3,.62)]),
 (['5. "I will handle it"', '(will not handle it)'], [('PK',10.8,2.1,.1,.02,.8)]),
 (['Drop your number 👇'], [('GT',3.3,1.7)], dict(y=1420)),
], 'Five faces, five moods.', '2 s each. Easy to comment, easy to send.', 'Any trending fun sound.', "Be honest. Which one are you today?\nI am a solid 4.\n\nDrop your number and tag a 1.", 'Comment your number')

R('21-babysitter', 'We hired a babysitter', [
 (['We hired a babysitter 🐶'], [('DK',1.8,1.9)], dict(y=1450)),
 (['Experience:', 'none.'], [('DK',.1,1.7)], dict(y=1450)),
 (['First task:', 'count the kittens.'], [('DK',3.5,1.6)], dict(y=1450)),
 (['One is leaving.', 'The sitter noticed... late.'], [('DK',7.0,1.6),('DK',5.0,.9)], dict(y=1450)),
 (['Sir, the kitten', 'went THAT way.'], [('DK',9.75,1.6,0,0,1,.55)], dict(y=1450)),
 (['Hired anyway ❤️', 'Rate the new staff /10'], [('DK',2.4,2.1)], dict(y=1450)),
], 'From above, big dog and tiny kittens in one frame.', 'Job interview style, quick beats.', 'Playful pizzicato.', "New babysitter, day 1 🐶\nVery gentle. Not very useful.\n\nRate the staff out of 10.", 'Rate the babysitter')

R('22-study-group', 'My study group', [
 (['My study group.', 'Exam is tomorrow.'], [('NB',12.0,2.1)], dict(y=1450)),
 (['Dog 1: not one', 'word written.'], [('NB',9.6,1.8,.15,0,.85)], dict(y=1450)),
 (['Dog 2: "Let\'s take', 'a 5 minute break."'], [('NB',5.8,2.1)], dict(y=1450)),
 (['Moral support:', '100%.'], [('NB',17.8,2.0)], dict(y=1450)),
 (['Notes:', '0%.'], [('NB',1.4,1.7)], dict(y=1450)),
 (['Tag your useless', 'but loyal study group 😂'], [('NB',20.0,2.2)], dict(y=1450)),
], 'Phone above the bed, notebook next to two dogs.', 'Ends on the paw held out, the soft moment.', 'Lo-fi study beat.', "My study group has 4 legs each.\nSyllabus done: 0%. Moral support: 100%.\n\nTag your study group.", 'Tag your study group')

R('23-hide-and-seek', 'Hide and seek champion', [
 (['Hide and seek.', 'The dog is counting.'], [('HS',1.85,2.0,0,0,.88,.4)]),
 (['Cat 1 is right', 'above him 😭'], [('HS',2.65,1.7,.1,0,.6,.35)], dict(y=1200)),
 (['He has checked everywhere.', 'Except up.'], [('HS',1.6,2.0,0,0,.86,.45)]),
 (['Cat 2 is not', 'even hiding.'], [('HS',5.3,1.8,.1,.05,.8,.5)]),
 (['Still loses.'], [('HS',1.9,1.7,.1,.38,.56,.4)]),
 (['Look UP, brother.', 'Tag someone like him 😂'], [('HS',1.95,2.0,0,0,.88,.45)]),
], 'Wide so you see the cat and the dog at once, then punch in.', 'Viewer knows more than the dog. That is the joke.', 'Sneaky cartoon music.', "The cat is right above him 😭\nHe looked everywhere except up.\n\nTag someone who can never find things.", 'Tag someone who never finds things')

R('24-boy-band', 'The new boy band', [
 (['Their first album', 'drops tonight 🎤'], [('KW',14.35,1.9,.06,.04,.9,.35)], dict(y=1450)),
 (['The bad boy.'], [('KW',15.0,1.5,0,.02,.6,.25)], dict(y=1450)),
 (['The cute one.'], [('KW',15.5,1.6,.3,.12,.62,.3)], dict(y=1450)),
 (['The main singer.'], [('KW',16.2,1.6,.05,0,.75,.3)], dict(y=1450)),
 (['The one who', 'joined yesterday.'], [('KW',17.0,1.6,.22,.1,.62,.4)], dict(y=1450)),
 (['Name this band 👇'], [('KW',14.3,2.1,.06,.04,.9,.35)], dict(y=1450)),
], 'Window light, lined up like an album cover, then solo shots.', 'Group, four solos, group.', 'Boy band chorus.', "4 members. 0 talent. 10 million fans soon 🎤\n\nWhat should we name this band? Best name gets pinned.", 'Name the band')

R('25-delivery', 'We ordered groceries', [
 (['We ordered groceries.', 'This came instead.'], [('BG',1.8,2.1)], dict(y=1450)),
 (['One cat.', 'Slightly used.'], [('BG',2.8,1.6)], dict(y=1450)),
 (['Delivery status:', 'fell asleep on the way.'], [('BG',6.0,1.0,0,0,.72),('BG',.3,1.1)], dict(y=1450)),
 (['The dog came', 'to check the order.'], [('ph:75c90541',2.3,.1,.22,.74)]),
 (['No returns.', 'We are keeping it 😌'], [('BG',3.4,1.0),('BG',8.1,.7)], dict(y=1450)),
 (['What did your', 'last delivery bring?'], [('BG',2.0,2.0)], dict(y=1450)),
], 'Bag first, then the sleeping face inside.', 'Reveal in the first second, jokes after.', 'Doorbell-style happy tune.', "Order received. 1 cat, slightly used 📦\nNo returns.\n\nWould you accept this delivery?", 'Say if you would accept it')

R('26-quality-check', 'Every parcel gets checked', [
 (['Every parcel in this house', 'goes through security.'], [('PK',11.0,2.1,.1,.02,.84)]),
 (['Step 1: stare.'], [('PK',3.0,1.4,0,0,.85)]),
 (['Step 2: smell.'], [('PK',13.0,1.3,.1,.02,.84)]),
 (['Backup walks past.', 'Does nothing.'], [('PK',12.0,1.0,0,.0,.84),('PK',13.7,1.0,0,0,.84)]),
 (['Step 3: sit near it', 'until it gives up.'], [('PK',14.0,1.2,.15,.1,.8),('PK',.1,.9,0,0,.8)]),
 (['Parcel approved ✅', 'Who checks yours?'], [('PK',10.9,1.9,.1,.02,.84)]),
], 'From above, cat and parcel, dog strolling through.', 'Steps, like an airport.', 'Airport announcement or spy tune.', "No parcel enters without a check 👮\nSecurity: 1 cat. Backup: 1 dog, no training.\n\nWho checks the parcels at your home?", 'Tell who checks your parcels')

R('27-cat-translated', 'Cat voice note, translated', [
 (['My cat sent a voice note.', 'I translated it.'], [('GT',2.6,2.0)], dict(y=1450)),
 (['"Bro. Listen."'], [('GT',3.9,1.4)], dict(y=1450)),
 (['"I ate, yes. But that', 'was 20 minutes ago."'], [('GT',16.8,1.2),('GT',4.5,1.0)], dict(y=1450)),
 (['"I am basically', 'a skeleton now."'], [('GT',31.5,2.1)], dict(y=1450)),
 (['"If you loved me', 'you would know."'], [('GT',41.0,1.2),('GT',40.5,.9)], dict(y=1450)),
 (['What is your cat', 'really saying?'], [('GT',2.9,2.0)], dict(y=1450)),
], 'Talking straight to camera, one meow per line.', 'Text changes with the meows.', 'If the meows are clear, keep your own clip sound. Or a voice-note beep.', "Voice note, 0:14. Subject: second dinner 🧡\n\nWhat is your cat really saying?", 'Translate your cat in the comments')

R('28-someone-at-window', 'There is someone at the window', [
 (['Something is climbing', 'our window 😰'], [('WN',.1,1.5)], dict(y=1420)),
 (['It has claws.'], [('WN',2.4,1.6)], dict(y=1420)),
 (['It is getting closer.'], [('WN',4.0,1.0),('WN',3.1,.8)], dict(y=1420)),
 (['It is staring', 'into the room.'], [('WN',6.0,.8,0,0,.75,.6),('WN',13.0,.7,0,0,.7)], dict(y=1420)),
 (['It is just our cat.', 'Too cool for doors.'], [('WN',.2,2.1)], dict(y=1420)),
 (['Rate the jump scare /10'], [('WN',2.5,1.7)], dict(y=1420)),
], 'Dark window, horror framing, silly ending.', 'Tension for 7 s, then the joke.', 'Horror strings that cut to a funny sound at "just our cat".', "We heard scratching at the window at night 😰\nDoors exist. Our cat knows. Our cat does not care.\n\nRate the jump scare out of 10.", 'Rate the jump scare')

R('29-diet-monday', 'Diet starts Monday', [
 (['Diet starts Monday.', 'They promised.'], [('SC',.1,1.9,0,0,1,.8)]),
 (['The scale came out.', 'Nobody stepped on it.'], [('SC',1.3,2.2,0,0,1,.55)]),
 (['Tuesday.'], [('TR',9.7,1.6,.24,0,.56,.7)], dict(y=1450)),
 (['Wednesday.'], [('TR',8.4,1.6,.24,.02,.56,.35)], dict(y=1450)),
 (['Thursday: workout', '(TV remote only).'], [('ph:4408eea0',2.2,.08,.1,.72)]),
 (['New plan:', 'diet starts next Monday 😂'], [('SC',.4,2.1,0,0,1,.8)]),
], 'Weighing scale in the middle, cats avoiding it.', 'Day by day, quick.', 'Gym motivation song, used as a joke.', "Diet starts Monday. Not this one. The next one 😂\n\nTag your diet partner.", 'Tag your diet partner')

R('30-orange-cats', 'Orange cat behaviour', [
 (['Orange cats share', 'one brain cell 🧡'], [('GT',2.9,1.0),('F',4.1,1.0)], dict(y=1420)),
 (['Not today, buddy.'], [('GT',33.0,1.8)]),
 (['Not you either.'], [('OC',6.2,1.6)], dict(y=1420)),
 (['These two are', 'waiting in line.'], [('F',2.6,2.0)], dict(y=1420)),
 (['Real fact: about 8 in 10', 'orange cats are male.'], [('RF',5.8,1.1),('WL',14.3,1.3,.1,0,1,.6)], dict(y=1450)),
 (['Tag an orange cat', 'owner. Pray for them 😂'], [('GT',17.6,.7),('GT',3.2,1.3)], dict(y=1420)),
], 'All the orange cats, one after another.', 'Quick cuts, one fact in the middle.', 'Silly tuba tune.', "One brain cell. Shared between all orange cats 🧡\nToday was nobody's turn.\nReal fact: around 80% of orange cats are male.\n\nTag an orange cat owner.", 'Tag an orange cat owner')

R('31-wildlife', 'Wildlife documentary, but it\'s our wall', [
 (['Wildlife documentary.', 'Location: our wall.'], [('WL',12.9,2.1,.06,0,1,.7)], dict(y=1450)),
 (['Here we see the boss.', 'Fierce. Tired.'], [('WL',12.3,2.0,.02,0,1,.4)], dict(y=1450)),
 (['The young one hunts', 'its first prey: a tail.'], [('WL',17.2,2.2,.38,0,1,.5)]),
 (['And this one?', 'Does nothing. All day.'], [('WL',11.2,1.0,.62,0,1,.6),('WL',3.0,1.0,.68,0,1)]),
 (['Nature is beautiful 🌿'], [('WL',14.4,1.7,.1,0,1,.45)], dict(y=1450)),
 (['What animal should', 'we film next?'], [('WL',2.95,2.0,.68,0,1,.3)]),
], 'Zoomed from the street like a safari.', 'Slow, serious text on ordinary cats.', 'Documentary orchestra.', "Season 1, episode 1. The wall 🌿\nNo cats were disturbed. They did not even look up.\n\nWhat should we film next?", 'Suggest the next episode')

R('32-night-shift', '2 AM meeting', [
 (['What cats do', 'at 2 AM.'], [('ST',2.4,1.9)]),
 (['There is a meeting.', 'On the wall.'], [('ST',4.2,2.0)]),
 (['One takes notes.'], [('ST',2.9,1.0,.3,.1,.65),('ST',1.8,.8)]),
 (['One checks the', 'security desk.'], [('G',1.2,1.0),('G',3.6,1.1)]),
 (['One shouts at', 'the whole colony.'], [('S',2.1,2.0)], dict(y=1400)),
 (['Meeting topic: waking', 'you up at 5 AM 😈'], [('ST',2.2,2.2)]),
], 'Street light, night colours, everyone up to something.', 'One job per cat.', 'Secret agent bass line.', "The 2 AM meeting is real 🌙\nAgenda: your sleep.\n\nWhat time does your cat wake you up?", 'Comment your cat alarm time')

R('33-bath-day', 'POV: you said the B word', [
 (['POV: you said', 'the word "bath".'], [('BT',14.15,2.0,.06,0,.6,.35)], dict(y=1480)),
 (['This is the face', 'of betrayal.'], [('BT',7.6,2.0,.1,.1,.46,.12)], dict(y=1480)),
 (['5 minutes ago', 'we were best friends.'], [('BT',12.25,1.9,.03,.1,.54,.15)], dict(y=1480)),
 (['Wet hair.', 'No comments please.'], [('BT',8.6,1.9,0,.18,.66,.4)]),
 (['Forgiven after', '1 biscuit ❤️'], [('BT',11.85,1.8,.04,.1,.52,.2)], dict(y=1480)),
 (['Who hates bath day', 'more, yours or mine?'], [('BT',14.5,2.0,.04,0,.58,.12)], dict(y=1480)),
], 'Very close on the eyes, sun behind.', 'Slowed so the look lands.', 'Dramatic heartbreak song.', "I said the B word 🛁\nTrust level: 0. After 1 biscuit: 100.\n\nHow does your dog react to bath day?", 'Share your bath day story')

R('34-every-mom', 'Mom needs five minutes', [
 (['Mom just wanted', '5 minutes alone.'], [('FK',.1,2.2,0,.05,.8,.8)]),
 (['"Mom. Mom. Mom."'], [('FK',1.0,1.7,0,.05,.8,.7)]),
 (['She has not finished one', 'hot meal in weeks.'], [('KB',4.0,1.0),('PB',1.0,1.3)], dict(y=1500)),
 (['No day off.', 'No thank you.'], [('CM',.9,2.0)], dict(y=1450)),
 (['And still she', 'holds them close.'], [('N1',4.0,2.1,0,0,.9,.6)]),
 (['Send this to', 'your mom today ❤️'], [('PB',.4,2.2,0,0,1,.8)], dict(y=1450)),
], 'Kittens climbing up to reach her, then the soft cuddle.', 'Funny for 5 s, then it turns warm.', 'Funny start, then a soft mother song.', "Moms are the same everywhere ❤️\n5 minutes alone. That is all she wanted.\n\nSend this to your mom.", 'Send it to mom')

R('35-tiny-everest', 'Tiny kitten, big mountain', [
 (['This table is 2 feet tall.', 'To a kitten it is Everest 🏔️'], [('PG',1.0,2.2,0,0,.84,.6)], dict(y=1500)),
 (['Base camp.', 'Mom is watching.'], [('PG',5.8,2.1)]),
 (['The first try.'], [('PG',3.4,1.6,0,0,.85)]),
 (['Slips. Gets up.', 'Tries again.'], [('PG',7.6,2.2)]),
 (['Does it with nobody', 'clapping.'], [('PG',9.4,1.4)]),
 (['So clap 👏'], [('RG',6.4,1.9)]),
], 'Low sun, kitten on the wooden stool, mom behind.', 'Small story with a win at the end.', 'Uplifting climb music.', "2 feet for you. Everest for a kitten 🏔️\n\nLeave a 👏 for the climb. What is your Everest this week?", 'Leave a clap')

R('36-quiet-place', 'The quietest spot in the garden', [
 (['Find the dog', 'in this garden 👀'], [('PD',9.0,2.2)]),
 (['Found the dog.', 'And the quietest spot.'], [('PD',.4,2.2)], dict(y=1500)),
 (['Feet in cool water.', 'Nobody to talk to.'], [('PD',2.4,2.3)], dict(y=1500)),
 (['No phone. No rush.'], [('PD',4.4,1.9)], dict(y=1500)),
 (['Maybe dogs know', 'something we forgot.'], [('PD',16.2,2.3)], dict(y=1500)),
 (['Where is your', 'quiet place? 🌿'], [('PD',6.6,2.2)]),
], 'Wide garden, slow push in to the dog, then back out.', 'The calm one. Longer shots.', 'Birds, soft flute.', "No phone. No rush. Just cool water 🌿\n\nWhere is your quiet place?", 'Share your quiet place')

R('37-five-more-minutes', 'Five more minutes', [
 (['Me when the alarm', 'rings on Monday.'], [('PL',9.7,1.9,0,0,1,.75)]),
 (['"5 more minutes."'], [('PL',3.4,1.0,0,0,.72),('PL',13.0,.8)]),
 (['Alarm number 6.'], [('PL',14.4,1.4,0,0,1,.8)]),
 (['Okay fine. I am up.'], [('PL',7.6,1.8,0,.15,.6)]),
 (['Update: not up.'], [('PL',10.4,.7),('PL',11.7,1.0,0,0,1,.75)]),
 (['Tag someone who has', '9 alarms 😴'], [('PL',9.7,2.0,0,0,1,.7)]),
], 'Dog under a pillow, face half hidden.', 'Loops: starts and ends under the pillow.', 'Alarm sound, then sleepy music.', "Alarm 1 to 9: ignored 😴\n\nHow many alarms do you need? Tag the 9 alarm person.", 'Tag the 9 alarms person')

R('38-coding-partner', 'My coding partner', [
 (['My DSA partner.', 'Strict but fair.'], [('ph:e178d05e',2.1,.0,.12,.72)]),
 (['Me: "Memoization is easy."'], [('ph:e178d05e',2.0,.24,.16,.62)]),
 (['Cat: "Then why', 'the 14 errors?"'], [('ph:e178d05e',2.2,.0,.16,.42)]),
 (['Our intern is', 'under the table.'], [('ph:d09fe268',2.2,.22,.58,.38)]),
 (['HR sits here.', 'Hears no one.'], [('C',20.6,2.2,.08,0,.52)]),
 (['Who is in your', 'work from home team? 💻'], [('ph:e178d05e',2.1,.0,.12,.72)]),
], 'Laptop, cat and one slide, then the rest of the team.', 'Office introductions, 2 s each.', 'Office comedy theme.', "My DSA partner has never solved one question 💻\nStill judges my code.\n\nWho is in your work from home team?", 'Introduce your WFH team')

R('39-ten-seconds', 'Bad day? Stay for ten seconds', [
 (['Bad day?', 'Stay for 10 seconds.'], [('SL',3.6,2.3,.42,.2,.55)]),
 (['Breathe in...'], [('NK',3.0,2.6,.08,.1,.62,.7)]),
 (['...and breathe out.'], [('SL',4.6,2.8,.42,.2,.55,.4)]),
 (['Nothing to fix', 'right now.'], [('CU',1.7,2.2)], dict(y=1450)),
 (['You did enough today.'], [('KB',1.0,2.3,0,0,1,.8)], dict(y=1450)),
 (['Save this for', 'the next bad day 🤍'], [('SL',5.0,2.3,.42,.2,.55,.3)]),
], 'Sleeping kittens only, very close.', 'The slowest one, long shots.', 'Rain or soft piano.', "Bad day? Borrow this for 10 seconds 🤍\n\nSave it. Send it to someone who had a long day.", 'Save it for later')

R('40-still-smiling', 'Hurt, and still smiling', [
 (['Look at this face.'], [('HD',9.0,1.8,.35,.27,.5)], dict(y=1450)),
 (['Got hurt badly.'], [('HD',.6,1.8,0,0,.72)]),
 (['Has every reason', 'to be scared of people.'], [('HD',9.8,2.3,.3,.25,.5)], dict(y=1450)),
 (['Still walks up', 'to say hi.'], [('HD',14.0,.4,.2,.35,.6),('HD',10.4,1.6,.3,.25,.5)], dict(y=1450)),
 (['Be kind to the dog', 'on your street ❤️'], [('HD',17.4,2.4)]),
 (['One bowl of water', 'is a good start.'], [('HD',9.0,2.2,.35,.27,.5)], dict(y=1450)),
], 'Face first. The wound is kept out of close-up on purpose.', 'Quiet, no music drop.', 'Soft single instrument.', "Hurt, and still the friendliest one around ❤️\nPut out one bowl of water today.\n\nIs there a street dog you say hi to? Tell me their name.", 'Put out a water bowl')
