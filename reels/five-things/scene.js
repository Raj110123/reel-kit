// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'); let g = cv.getContext('2d');
const layer = Object.assign(document.createElement('canvas'), { width: W, height: H }), lg = layer.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['mail']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
const FONT = z => `600 ${z}px "Inter", "Noto Color Emoji"`;

// one white label per line, like Instagram's own text tool
// *word* is drawn in red
function label(lines, y, z = 58) {
  g.font = FONT(z); g.textAlign = 'left'; g.textBaseline = 'alphabetic'; const lh = z * 1.42, px = z * .42, tw = lines.map(l => g.measureText(l.replaceAll('*', '')).width);
  g.fillStyle = '#fff'; lines.forEach((l, i) => { g.beginPath(); g.roundRect(W / 2 - tw[i] / 2 - px, y + i * lh - (i ? 6 : 0), tw[i] + px * 2, lh + (i ? 6 : 0), z * .26); g.fill(); });
  lines.forEach((l, i) => { let x = W / 2 - tw[i] / 2; l.split('*').forEach((s, k) => { g.fillStyle = k % 2 ? '#E3202B' : '#111'; g.fillText(s, x, y + i * lh + z * 1.05); x += g.measureText(s).width; }); });
}
// draw fn softly: k 0 to 1 fades it in while it rises a little
function soft(k, fn) {
  if (k <= 0) return; if (k >= 1) return fn(); const o = g, e = 1 - (1 - k) ** 3; g = lg; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); fn(); g = o;
  g.globalAlpha = e; g.drawImage(layer, 0, (1 - e) * 26); g.globalAlpha = 1;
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
// finger underline under the first words of a label line (line i of a label at y 330)
function under(line, words, i, k) {
  if (k <= 0) return; g.font = FONT(58); const x = W / 2 - g.measureText(line).width / 2, w = g.measureText(words).width, y = 330 + i * 82.4 + 74;
  g.strokeStyle = GR; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j <= 30 * k; j++) { const a = x + w * j / 30, b = y + 2 * Math.sin(j * .4); j ? g.lineTo(a, b) : g.moveTo(a, b); } g.stroke();
}
// same places every time: tip at y 330, the evidence under it 0.5 s later
const tip = (a, proof, fn) => t => { label(a, 330); if (t >= .5) label(proof, 530, 46); if (fn) fn(t); };
// PTS: the five points, in text.js. Everything fades in over 0.45 s and out in the last 0.25 s, except the first frame and the last
const HOOK = 2.5, EACH = 5.5, IN = .45, OUT = .25, out = (t, d) => 1 - p(t, d - OUT, OUT);
const point = ([a, b], i) => [EACH, t => {
  const o = i == 4 ? 1 : out(t, EACH);
  soft(Math.min(p(t, 0, IN), o), () => label(a, 330)); soft(Math.min(p(t, .9, IN), o), () => label(b, 530, 46));
  if (i == 4) soft(p(t, 1.6, IN), () => sticker(IM.mail, 0, 340, 760, -1, () => line(34, 486, 325, p(t, 2.3, .45), GR), 960));
}];
const REELS = { 'five-things': [[HOOK, t => soft(out(t, HOOK), () => label(['5 things nobody tells', 'you about *placements* 💀'], 330, 74))], ...PTS.map(point)],
  // 6 s: the hook stays, the caption line fades in at 2.5 s
  'five-caption': [[6, t => { label(['5 things nobody tells', 'you about *placements* 💀'], 330, 74); soft(p(t, 2.5, IN), () => label(['Number 5 hurt the most.', '*Read the caption* 👇'], 590, 60)); }]],
  // series part 1, 7 s: the email stays from the first frame to the last, only the text changes
  'truth-1': [[7, t => {
    sticker(IM.mail, 0, 530, 640, -1, () => { line(290, 486, 325, p(t, .5, .4), GR); line(470, 855, 401, p(t, 3.3, .45)); }, 1000);
    soft(1 - p(t, 2.25, OUT), () => label(['*Amazon* sent me', 'this email.'], 330, 74));
    soft(Math.min(p(t, 2.5, IN), 1 - p(t, 4.75, OUT)), () => label(['The interview call', '*never came* 💀'], 330, 74));
    soft(p(t, 5, IN), () => label(['*Placement truths*, 1 of 5', 'Follow for part 2 👀'], 330, 74));
  }]] };
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
