// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of []) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
// finger underline under the first words of a label line (line i of a label at y 330)
function under(line, words, i, k) {
  if (k <= 0) return; g.font = FONT(58); const x = W / 2 - g.measureText(line).width / 2, w = g.measureText(words).width, y = 330 + i * 82.4 + 74;
  g.strokeStyle = GR; g.lineWidth = 8; g.lineCap = 'round'; g.beginPath(); for (let j = 0; j <= 30 * k; j++) { const a = x + w * j / 30, b = y + 2 * Math.sin(j * .4); j ? g.lineTo(a, b) : g.moveTo(a, b); } g.stroke();
}
// one receipt row: name on the left, number on the right
function row(a, b, y, red) {
  g.fillStyle = '#fff'; g.beginPath(); g.roundRect(80, y, 920, 122, 20); g.fill();
  g.textAlign = 'left'; g.fillStyle = '#111'; g.font = FONT(50); g.fillText(a, 118, y + 79);
  g.textAlign = 'right'; g.fillStyle = red ? '#FF3B30' : '#111'; g.font = FONT(red ? 84 : 56); g.fillText(b, 962, y + (red ? 91 : 81)); g.textAlign = 'center';
}
const page = (offers, end) => {
  label(['My 2026 Wrapped', '(jobless edition) 💀'], 230, 80);
  [['CGPA', '9.1'], ['LeetCode solved', '254'], ['Amazon test', 'Cleared ✅'], ['Amazon call', 'Never came']].forEach(([a, b], i) => row(a, b, 506 + i * 138));
  row('Job offers', offers, 506 + 4 * 138, true);
  if (end) label(["2027, I'm not done."], 1262, 66);
};
const REELS = {
  'wrapped-2026': [[2.8, () => page('???')], [1, () => page('0 💀')], [2.2, () => page('0 💀', true)]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
