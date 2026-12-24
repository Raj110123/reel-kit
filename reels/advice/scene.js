// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['phone', 'brain', 'card']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
const video = im => { sticker(im, 0, 518, 700, -1, () => {}, 940); label(['Dr. Sahar Yousef, on Raj Shamani'], 1290, 44); };
// each reel: scenes in order, [seconds, draw]
const REELS = {
  'no-phone': [
    [2.5, () => hook('My placement prep started with', 'Scrolling in bed', 'You too? Be honest 💀')],
    [2.5, () => { hook('Then I heard this advice', 'No phone for 30 min', 'After you wake up', 270); video(IM.phone); }],
    [2, () => hook('Do this instead', 'Move for 5 minutes', 'Walk or stretch')],
    [2, () => label(['Keep the phone', 'away from your bed'], 330)],
    [2, () => hook('Now it goes', 'Move, then study', 'Try it tomorrow 👇')]],
  'bad-day': [
    [2, () => hook('I missed one morning', 'Wasted the whole week', 'Classic me 💀')],
    [2.5, () => { hook('Then I heard this advice', 'Shame makes it worse', 'So stop blaming yourself', 270); video(IM.brain); }],
    [2.5, () => hook('On a bad day, do', 'Only 1 DSA question', 'It still counts')],
    [2, () => label(['Missed a day?', 'Restart at the next chance'], 330)],
    [2.5, () => hook('One bad morning', "Can't ruin your week", 'Save this for a bad day 👇')]],
  'next-step': [
    [2, () => hook('My to-do list said', '"Study DSA"', 'I did nothing 💀')],
    [2.5, () => { hook('Then I learned this', 'Write the next step', 'Not the whole goal', 270); sticker(IM.card, 0, 293, 700, -1, () => {}, 980); }],
    [2, () => hook('2:15 PM', 'Finished 1 question', 'Write what you did')],
    [2, () => hook('2:20 PM', 'Open the next one', 'Write what comes next')],
    [2.5, () => hook('Still stuck?', 'Make the step smaller', 'Save this for later 👇')]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
