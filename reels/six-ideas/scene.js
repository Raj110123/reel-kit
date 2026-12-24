// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['git', 'pay', 'mail', 'leet', 'strong', 'weak', 'track']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
// each reel: scenes in order, [seconds, draw(t since the scene started)]
const REELS = {
  'projects': [
    [1.5, () => hook('2026 graduate', '0 offers', '3 real projects 👀')],
    [2, () => { sticker(vidImg, 100, 1000, 700, -1, () => {}, 900); label(['So I built', 'a real store'], 330); }],
    [2, t => { sticker(IM.git, 298, 742, 780, 1, () => line(70, 770, 474, p(t, .5, .4), GR), 960); label(['An AI trip planner'], 330); }],
    [2, t => { sticker(IM.strong, 0, 568, 720, -1, () => line(36, 870, 222, p(t, .6, .4), GR), 940); label(['And an AI hiring agent'], 330); }],
    [1.5, () => hook('Which one', 'Should I explain?', 'Tell me below 👇')]],
  'oa-part-2': [
    [2, t => { hook('Amazon OA clear hua', 'Call nahi aaya', 'Toh ab kya? 👀', 270); sticker(IM.mail, 0, 530, 700, -1, () => line(34, 486, 325, p(t, .5, .3), GR), 960); }],
    [2.5, () => label(['Ab ek company ka', 'wait nahi karta'], 330)],
    [2.5, () => hook('Ab bas', 'Apply. Prep. Repeat.', 'Tumhare saath bhi hua? 👇')]],
  'todo-app': [
    [2, () => hook('Still building a', 'To-do app?', 'Build this instead 👀')],
    [2.5, t => { sticker(IM.pay, 0, 430, 760, -1, () => loop(290, 206, 262, 58, p(t, .6, .35), 1, GR), 980); label(['Something with', 'real payments'], 330); }],
    [2.5, t => { label(['And order tracking 📦'], 330); sticker(IM.track, 0, 1000, 500, 1, () => loop(222, 114, 180, 44, p(t, .5, .35), 1, GR), 760); if (t >= 1.1) label(['What are you building? 👇'], 1390); }]],
  'easy-topics': [
    [2, t => { hook('My AI checked my DSA', '131 Array questions', 'Looks good 😎', 270); sticker(IM.strong, 0, 568, 700, -1, () => loop(122, 200, 108, 32, p(t, .5, .35), 1, GR), 940); }],
    [2.5, t => { hook('Then it showed', '3 Trie questions', 'Exposed 💀', 270); sticker(IM.weak, 0, 547, 700, 1, () => loop(104, 247, 92, 38, p(t, .6, .35), 1, RD), 940); }],
    [2.5, t => { label(['I only practised', 'what felt easy'], 330); if (t >= 1) big('You too?', "What's your weak topic? 👇", 1250); }]],
  '254-solved': [
    [2.5, t => { hook('LeetCode', '254 solved', 'Feels like a lot 😌'); sticker(IM.leet, 0, 402, 760, -1, () => loop(186, 276, 128, 62, p(t, .7, .35), 1, GR), 800); }],
    [2.5, t => { plain(['Only 23 are hard 💀'], 900); if (t >= 1.1) plain(["What's your hard count? 👇"], 1060, 54); }]],
  'open-laptop': [
    [2, () => hook("Don't plan to", 'Study for 3 hours', 'Do this instead 👀')],
    [2, () => label(['Just open', 'the laptop'], 330)],
    [2, () => hook('Then start with', 'One question', "That's it. Try it today")]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
