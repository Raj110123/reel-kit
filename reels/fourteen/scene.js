// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['ask', 'table']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
// each reel: scenes in order, [seconds, draw]
const REELS = {
  '01-think-aloud': [
    [2, () => hook('Silent in interviews?', 'You can lose marks', 'Even if your code works 💀')],
    [2.5, () => hook('1. Say the simple way', "“I'd use 2 loops”", 'Brute force first')],
    [2.5, () => hook('2. Say its problem', "“That's O(n²)”", '“Too slow for a big input”')],
    [2.5, () => hook('3. Say the better idea', '“A hash map helps”', "“Now it's O(n)”")],
    [3, t => { label(['Practise this out loud 👇'], 400); list(['Simple|2 loops', 'Problem|too slow', 'Better|hash map'], 560, t, 0.5, 62); }]],
  '02-dont-know': [
    [2, () => hook("Don't know the answer?", "Don't go silent", 'Say this instead 👀')],
    [2.5, t => { hook('Asked something like this?', 'Say what you know', 'Even if it is only a part', 270); sticker(IM.ask, 992, 1505, 700, -1, () => line(278, 486, 1386, p(t, .9, .45), GR), 960); }],
    [3.5, t => { label(['Then say'], 400); list(["“I'm not sure,", "but here's how", "I'd work it out.”"], 560, t, 0.6, 66); }],
    [2, () => hook('But never', 'Make it up', 'They will ask more 💀')],
    [2, () => hook('After the interview', 'Write it down', 'Learn it that night. Save this 👇')]],
  '03-saw-solution': [
    [2, () => hook('You saw the solution', "You didn't learn it", 'Not yet 👀')],
    [2, () => hook('Step 1', 'Close it', 'No peeking')],
    [2.5, () => hook('Step 2', 'Write from memory', 'Where you stop is what to learn')],
    [2.5, () => hook('Step 3', 'Wait 3 days', 'Then solve it from zero')],
    [2, () => hook("Can't solve it?", 'Do it again', 'Save this 👇')]],
  '04-before-coding': [
    [2, () => hook('Got the question?', "Don't code yet", 'Ask these 3 things first ✋')],
    [2, () => hook('1. Input', 'How big is n?', 'It hints at the approach')],
    [2.5, () => hook('2. Edge cases', 'Empty? Repeats?', 'Can it have negatives?')],
    [2, () => hook('3. Output', 'What do I return?', 'Index, value or count?')],
    [3, t => { label(['Save this 👇'], 400); list(['Input|how big is n?', 'Edge|empty or repeats?', 'Output|what do I return?'], 560, t, 0.5, 58); }]],
  '05-day-1-3-7': [
    [2, () => hook('Solved it today?', 'You may forget it', 'In just a few days 💀')],
    [3.5, t => { label(['So solve it 3 times'], 400); list(['Day 1|hints allowed', 'Day 3|no hints', 'Day 7|with a timer'], 560, t, 0.6, 62); }],
    [2.5, () => hook('No time?', 'Say the approach', 'That takes 2 minutes')],
    [2, () => hook('How to remember?', 'Write the date', 'Next to every question')],
    [2, () => hook('Every morning', 'Old ones first', 'Save this 👇')]],
  '06-thirty-minutes': [
    [2, () => hook('Stuck for 30 minutes?', 'Stop', "But don't open the solution")],
    [2.5, () => hook('Read only', '1 hint', 'Then close it')],
    [2, () => hook('Now try again for', '10 minutes', 'With only that hint')],
    [2.5, () => hook('Still stuck? Then', 'Read the solution', 'Find the step you missed')],
    [2, () => hook('Write down', 'The missing idea', 'Not the full code. Save this 👇')]],
  '07-questions-for-us': [
    [2, () => hook('“Any questions for us?”', "Don't say no", 'Ask one of these 👀')],
    [2.5, () => hook('1. What would I work on in', 'My first 3 months?', "Shows you're thinking ahead")],
    [2.5, () => hook('2. How do new people', 'Get feedback?', 'Shows you want to improve')],
    [2.5, () => hook('3. What do you like', 'About this team?', 'Easy and friendly')],
    [2, () => hook('Pick 2 and', 'Write them down', 'Save this 👇')]],
  '08-rereading': [
    [2, () => hook('Reading notes again?', 'Feels like studying', 'But will you remember it? 👀')],
    [2.5, () => hook('Close the book', 'Write what you know', 'No peeking')],
    [2.5, () => hook('Left some blanks?', 'Revise only those', 'Not the whole chapter')],
    [2.5, t => { hook('Or get tested', 'I got 5.5/10', 'Now I know what to fix 😅', 270); sticker(IM.table, 465, 1318, 630, -1, () => loop(806, 1258, 66, 36, p(t, .8, .4), 1, RD), 860); }],
    [2, () => hook('Next time', "Test, don't reread", 'Save this 👇')]],
  '09-night-before-oa': [
    [2, () => hook('Online test tomorrow?', "Don't start DP", 'Not tonight 💀')],
    [3.5, t => { label(['Check these tonight'], 400); list(['Laptop and charger', 'Internet and a backup', 'Login and test link', 'Webcam and ID'], 560, t, 0.5, 58); }],
    [2.5, () => hook('Revise only', 'What you know', 'Old notes, old mistakes')],
    [2, () => hook('Then', 'Sleep on time', 'A tired brain misses easy bugs')],
    [2, () => hook('Tomorrow', 'Log in early', 'Send this to a friend 👇')]],
  '10-better-break': [
    [2, () => hook('Study break?', "Don't scroll", 'You may come back more tired')],
    [3.5, t => { label(['Do these for 5 minutes'], 400); list(['Walk|around the room', 'Water|fill your bottle', 'Stretch|neck and back', 'Eyes|look far away'], 560, t, 0.5, 58); }],
    [2.5, () => hook('Set a timer', '5 minutes', 'Or it becomes 50 😅')],
    [2, () => hook('Your phone', 'Stays at the desk', 'You walk, it rests')],
    [2, () => hook('Next break', 'Stand up first', 'Save this 👇')]],
  '11-resume-match': [
    [2, () => hook('Same resume everywhere?', 'Fix it in 5 minutes', 'Before you apply 👀')],
    [2.5, () => hook('1. Read the job post', 'Find 3 skills', 'The ones they repeat')],
    [2.5, () => hook('2. Already have them?', 'Move them up', 'Skills and projects first')],
    [2.5, () => hook('3. Missing one?', "Don't fake it", 'They will ask about it 💀')],
    [2, () => hook('Do this for', 'Every application', 'Save this 👇')]],
  '12-end-of-day': [
    [2, () => hook('Done studying today?', 'Wait 2 minutes', 'Do this first 👀')],
    [2.5, () => hook('Open', "Tomorrow's question", 'Just read it once')],
    [2.5, () => hook('Then write', 'The first step', 'One line is enough')],
    [2.5, () => hook('Tomorrow, no more', '“Where do I start?”', "It's already open")],
    [2, () => hook('Tonight', 'Leave it ready', 'Save this 👇')]],
  '13-ten-tabs': [
    [2, () => hook('10 tabs open', '0 work done', 'Count yours 💀')],
    [2.5, () => hook('Keep only', '1 tab', "The question you're solving")],
    [2.5, () => hook('Need the others?', 'Note the links', 'Then close them')],
    [2.5, () => hook('Set a timer', '25 minutes', '1 task until it rings')],
    [2, () => hook('1 tab, 1 task', '1 timer', 'How many tabs right now? 👇')]],
  '14-sunday': [
    [2, () => hook('Every Sunday', 'Take 10 minutes', 'For a better week 👀')],
    [3.5, t => { label(['Write 3 answers'], 400); list(['Worked|early DSA', "Didn't|phone on the desk", 'Change|phone in the bag'], 560, t, 0.6, 58); }],
    [2.5, () => hook('Change only', '1 thing', 'Not your whole life 😅')],
    [2, () => hook('Next Sunday', 'Did it work?', 'Keep it or change it')],
    [2, () => hook("What's your", '1 change?', 'Tell me below 👇')]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
