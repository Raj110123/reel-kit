// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['five', 'paper', 'speak', 'night', 'brain', 'books', 'cal', 'partner', 'reset', 'page']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
const FONT = z => `600 ${z}px "Inter", "Noto Color Emoji"`;

// one white label per line, like Instagram's own text tool
function label(lines, y, z = 58) {
  g.font = FONT(z); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const lh = z * 1.42, px = z * .42;
  const ws = lines.map(l => g.measureText(l).width + px * 2);
  g.fillStyle = '#fff'; lines.forEach((l, i) => { g.beginPath(); g.roundRect(W / 2 - ws[i] / 2, y + i * lh - (i ? 6 : 0), ws[i], lh + (i ? 6 : 0), z * .26); g.fill(); });
  g.fillStyle = '#111'; lines.forEach((l, i) => g.fillText(l, W / 2, y + i * lh + z * 1.05));
}
const Q = 1080 / 921; // screenshot units -> output
// wobbly loop drawn by finger
function loop(cx, cy, rx, ry, k, seed = 0, col = '#FF3B30') {
  if (k <= 0) return; g.strokeStyle = col; g.lineWidth = 9; g.lineCap = g.lineJoin = 'round'; g.beginPath(); const N = 90;
  for (let i = 0; i <= N * k; i++) { const f = i / N, a = -2.3 + f * 6.75, w = 1 + .035 * Math.sin(a * 2.1 + seed) + .05 * f; const x = cx + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w + 5 * Math.sin(a * 3 + seed); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
}
// cropped screenshot stuck on top of the clip; crop y0..y1 and marks use screenshot units
function sticker(im, y0, y1, y, rot, fn, w = 880) {
  const k = w / 921, h = (y1 - y0) * k, f = im.width / 921; g.save(); g.translate(W / 2, y + h / 2); g.rotate(rot * Math.PI / 180); g.translate(-w / 2, -h / 2);
  g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 8; g.fillStyle = '#000'; g.beginPath(); g.roundRect(0, 0, w, h, 34); g.fill(); g.restore();
  g.save(); g.beginPath(); g.roundRect(0, 0, w, h, 34); g.clip(); g.drawImage(im, 0, y0 * f, im.width, (y1 - y0) * f, 0, 0, w, h); g.restore();
  g.scale(k, k); g.translate(0, -y0); fn(); g.restore();
}
// quick finger underline, screenshot units
function line(x1, x2, y, k, col = '#FF3B30') { if (k <= 0) return; g.strokeStyle = col; g.lineWidth = 8; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let j = 0; j <= 30 * k; j++) { const a = x1 + (x2 - x1) * j / 30, b = y + 3 * Math.sin(j * .4 + x2) - j * .12; j ? g.lineTo(a, b) : g.moveTo(a, b); } g.stroke(); }
const GR = '#34C759';
const RD = '#FF3B30';
// big yellow label with a white label under it
function big(txt, b, y) {
  g.font = '800 80px "Outfit"'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const w = g.measureText(txt).width + 56;
  g.fillStyle = '#FFD60A'; g.beginPath(); g.roundRect(W / 2 - w / 2, y, w, 116, 20); g.fill();
  g.fillStyle = '#111'; g.fillText(txt, W / 2, y + 86); label([b], y + 128);
}
function hook(a, txt, b, y = 300) { label([a], y); big(txt, b, y + 94); }
// plain white text on the black screen
function plain(lines, y, z = 72) { g.font = FONT(z); g.textAlign = 'center'; g.fillStyle = '#fff'; lines.forEach((l, i) => g.fillText(l, W / 2, y + i * z * 1.35)); }
const black = () => { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); };
// the original video's thumbnail with its credit
const video = (im, who) => { sticker(im, 0, 518, 700, -1, () => {}, 940); label([who], 1290, 44); };
// left-aligned list on one white card; lines appear one after another. '*' starts a bold line
function list(items, y, t, step = .5, z = 54) {
  const lh = z * 1.62, w = 940, h = items.length * lh + 70, x = (W - w) / 2;
  g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = 28; g.shadowOffsetY = 8; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(x, y, w, h, 34); g.fill(); g.restore();
  g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  items.forEach((l, i) => { if (t < i * step) return; const [a, b] = l.split('|'), by = y + 35 + i * lh + z * 1.15; g.fillStyle = '#111';
    if (b === undefined) { g.font = FONT(z); g.fillText(a, x + 44, by); return; }
    g.font = `800 ${z}px "Outfit"`; const aw = g.measureText(a).width; g.fillStyle = '#FFD60A'; g.beginPath(); g.roundRect(x + 34, by - z * .95, aw + 28, z * 1.28, 12); g.fill();
    g.fillStyle = '#111'; g.fillText(a, x + 48, by); g.font = FONT(z); g.fillText(b, x + 48 + aw + 32, by); });
}
// 5-4-3-2-1, one number each half second
function count(t) { const n = Math.max(1, 5 - Math.floor(t / .5)); g.font = '800 420px "Outfit"'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#FFD60A'; g.beginPath(); g.roundRect(W / 2 - 240, 720, 480, 480, 60); g.fill(); g.fillStyle = '#111'; g.fillText(n, W / 2, 1108); }
// each reel: scenes in order, [seconds, draw]
const REELS = {
  '01-dsa-or-ai': [
    [2, () => hook('For a tech job in 2027', 'DSA or AI?', "Wrong question 👀")],
    [2.5, t => { hook('Put 70% of your time in', 'Fundamentals', 'Interviews still test these', 300); list(['DSA', 'OS, DBMS, networks', 'One real project'], 720, t, .4, 58); }],
    [2.5, t => { hook('And 30% in', 'Using AI well', "I'm building this AI tool", 270); sticker(IM.page, 0, IM.page.height * 921 / IM.page.width, 740, 1, () => {}, 900); }],
    [2, () => hook('Then show it with', 'Real projects', 'Even for a local shop')],
    [2.5, () => hook('So learn both', '70 / 30', "What's your split? 👇")]],
  '02-five-second': [
    [2, () => hook('You know what to do', "But you don't start", 'Sounds familiar? 💀')],
    [2.5, () => { hook('Try this', 'The 5-second rule', "Don't wait for motivation", 270); video(IM.five, 'Mel Robbins, on Raj Shamani'); }],
    [2.5, t => { label(['Count backwards'], 400, 66); count(t); }],
    [2, () => hook('Then move', 'Open the laptop', 'Before your brain says no')],
    [2.5, () => hook('Action first', 'Mood comes later', 'Try it right now 👇')]],
  '03-think-on-paper': [
    [2, () => hook('Stuck on a question?', "Don't open AI yet", 'Do this first 👀')],
    [2.5, () => { hook('Step 1', 'Think on paper', 'Slower, but it sticks', 270); video(IM.paper, 'Sandeep Swadia, on YouTube'); }],
    [3.5, t => { label(['Use all three, in this order'], 400); list(['Paper|to think', 'Keyboard|to write it', 'AI|to check it'], 560, t, .6, 62); }],
    [2, () => hook('Blank page?', 'Write it messy', 'Nobody will see it')],
    [2, () => hook('Next question', 'Paper first', 'Save this 👇')]],
  '04-ten-minutes': [
    [2, () => hook('Stop waiting for', 'Willpower', 'You need 10 minutes ⏱️')],
    [2.5, () => hook('First, ask', "What's blocking me?", 'Phone? Noise? A hard topic?')],
    [2.5, () => hook('Then set a', '10-minute timer', 'Open 1 question. Just start')],
    [2.5, () => hook("Don't count streaks", 'Count the work', '2 questions tried = progress')],
    [2, () => hook('Stuck right now?', 'Start the timer', 'Save this for later 👇')]],
  '05-speak-better': [
    [2, () => hook('You solved it, but', "Couldn't explain it", 'Interviews need both 💀')],
    [2.5, () => { hook('Good news', "Speaking is a skill", 'You can practise it', 270); video(IM.speak, 'Vinh Giang, on Raj Shamani'); }],
    [4, t => { label(['In your next interview'], 400); list(['Voice|a little louder', 'Body|sit up straight', 'Story|give a real example', 'Listen|pause, then answer'], 560, t, .6, 58); }],
    [2, () => hook('How to practise', 'Record yourself', 'Every day for 30 days')],
    [2, () => hook('First topic', 'Your own project', 'Save this 👇')]],
  '06-phone-away': [
    [2, () => hook("You're not lazy", "Your desk is wrong", 'Fix it in 2 minutes 👀')],
    [2.5, () => hook('Make studying easy', 'Leave it open', 'Laptop, notebook, 1 question')],
    [2.5, () => hook('Make scrolling hard', 'Phone in another room', 'Not just on silent')],
    [3, t => { label(['Tonight, set up'], 400); list(['1 question open', 'Notebook and pen out', 'Phone charging far away'], 560, t, .6, 58); }],
    [2, () => hook('Change the desk', 'Not your willpower', 'Save this 👇')]],
  '07-night-question': [
    [2, () => hook('Before you sleep', 'You replay mistakes', 'Every single one 💀')],
    [2.5, () => { hook('Ask this instead', 'What went well?', 'It takes 2 minutes', 270); video(IM.night, 'Dr. Daniel Amen, on Raj Shamani'); }],
    [2.5, () => hook('Replay your day', 'Morning to night', 'And look for good moments')],
    [3, t => { label(['Small things count'], 400); list(['Solved 1 question', 'Understood 1 topic', 'Went for a walk'], 560, t, .6, 58); }],
    [2, () => hook('Try it', 'Tonight', 'What went well today? 👇')]],
  '08-never-ready': [
    [2, () => { black(); plain(["“I'll apply", "when I'm ready.”"], 900, 88); }],
    [2, () => hook("You won't", 'Ever feel ready', 'Nobody does 💀')],
    [2.5, () => hook('Your brain wants', 'Easy and comfortable', "It doesn't mean you're lazy")],
    [2.5, () => hook('So lower the bar', 'Apply to 1 job', 'Today, not next month')],
    [2, () => hook('Small steps count', 'Start unready', 'What are you delaying? 👇')]],
  '09-two-notebooks': [
    [2.5, () => { hook('For placement prep', 'Use 2 notebooks', 'Not one more app 📓', 270); video(IM.books, 'Idea from Reysu, on YouTube'); }],
    [2, () => hook('Small one', 'For today', 'It goes everywhere with you')],
    [2.5, t => { label(['Every morning, write 3 things'], 400); list(['1. Two DSA questions', '2. One OS topic', '3. Fix one project bug'], 560, t, .5, 58); }],
    [2.5, () => hook('Big one', 'For the long run', 'Goals, mistakes, lessons')],
    [2.5, () => hook('One for your day', 'One for your growth', 'Save this 👇')]],
  '10-walk-and-think': [
    [2, () => hook('Stuck on a problem?', 'Leave your desk', 'Seriously 👀')],
    [2.5, () => { hook('Cal Newport calls it', 'Productive meditation', "It's in his book, Deep Work", 270); video(IM.cal, 'Cal Newport, author of Deep Work'); }],
    [2.5, () => hook('Go for a walk with', 'Just 1 problem', 'No reels, no music')],
    [2, () => hook('Mind wandered?', 'Bring it back', "That's the training")],
    [2, () => hook('Start with', '10 minutes', 'Try it today 👇')]],
  '11-study-partner': [
    [2, () => hook('Preparing alone?', 'Find a partner', 'Not your best friend 👀')],
    [2.5, () => { hook('Why not?', 'Friends go easy', "They'll let you skip", 270); video(IM.partner, 'Matt C Smith, on YouTube'); }],
    [2, () => hook('Pick someone', 'Also preparing', 'Both of you commit')],
    [2, () => hook('Every night', 'Send 1 screenshot', 'What you solved today')],
    [3.5, t => { label(['Copy this message 👇'], 400); list(["Hi! I'm preparing too.", '30 days, 2 questions daily.', 'We send proof every night.', 'Are you in?'], 560, t, .4, 56); }]],
  '12-focus-target': [
    [2, () => hook("Can't focus?", 'Your goal is vague', '“Study” is not a goal 💀')],
    [2, () => hook('1. How long?', '45 minutes', 'Decide before you start')],
    [2, () => hook('2. What exactly?', '1 tree question', 'Not “some DSA”')],
    [2, () => hook('3. Done means?', 'Solved + noted', 'So you know when to stop')],
    [3.5, t => { label(['Write this before you sit down'], 400); list(['Time|45 minutes', 'Task|1 tree question', 'Done|solved + noted'], 560, t, .5, 62); }]],
  '13-thirty-days': [
    [2, () => hook("Can't stop scrolling?", 'Take 30 days off', 'From just 1 app 👀')],
    [2.5, () => { hook('A psychiatrist suggests', 'A 30-day break', 'To reset the habit', 270); video(IM.reset, 'Dr. Anna Lembke, on Huberman Lab'); }],
    [2.5, () => hook('First 2 weeks', 'Feel the hardest', 'Bored and restless')],
    [2.5, () => hook('Weeks 3 and 4', 'Usually get easier', "Don't quit on day 5")],
    [2, () => hook('Pick 1 app', 'Start today', 'Which one? 👇')]],
  '14-habit-stack': [
    [2, () => hook("Can't stay consistent?", 'Stack your habits', 'It takes 2 minutes 👀')],
    [2, () => hook('Pick something', 'You already do', 'Like your morning chai ☕')],
    [2.5, () => hook('Add 2 minutes after it', 'Read 1 question', "Just read. Don't solve yet")],
    [2, () => hook('Why so small?', 'Easy to start', 'You can always do more')],
    [3, t => { label(['Fill this in 👇'], 400); list(['After|my morning chai', "I will|read 1 question", ], 540, t, .7, 62); label(['From Atomic Habits by James Clear'], 860, 44); }]],
  '15-after-rejection': [
    [2, () => { black(); plain(['“We regret', 'to inform you…”'], 900, 88); }],
    [2.5, () => { hook('After a rejection', 'Do these 3 things', 'About 3 minutes a day', 270); video(IM.brain, 'Dr. Daniel Amen, on Raj Shamani'); }],
    [4, t => { label(['Every day'], 400); list(['Morning|say “Today will', '            be a great day”', 'Midday|spot 1 small win', 'Night|ask “What went well?”'], 560, t, .6, 56); }],
    [2, () => hook("It won't get you hired", 'But it helps you', 'Notice the good too')],
    [2, () => hook('Then', 'Apply again', 'Send this to a friend ❤️')]],
  '16-notebook-not-reels': [
    [2, () => hook('Study break?', "Don't open reels", "Yes, you're on one now 😅")],
    [2.5, () => { hook('Swap the phone for a', 'Pocket notebook', 'That fits anywhere', 270); video(IM.books, 'Idea from Reysu, on YouTube'); }],
    [2, () => hook('Want to scroll?', 'Doodle instead', "It doesn't have to be good")],
    [2.5, () => hook('Random thought?', 'Write it down', 'Then get back to work')],
    [2, () => hook('Next break', 'Try it once', 'Save this 👇')]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
