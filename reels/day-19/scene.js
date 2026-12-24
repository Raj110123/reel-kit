// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['page', 'strong', 'weak', 'course', 'sheet', 'leet']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
const TEXT = [ // start, end, lines (2 at most), y
  [1, 2.6, ['Only 254 questions solved.', "That's not enough 💀"], 330],
  [2.6, 4.2, ["Striver's 180 sheet?", 'Only 58% done'], 330],
  [4.2, 6.8, ['So I learned agentic AI', 'from this playlist'], 230],
  [6.8, 9, ['and built this 👀', 'It checks LeetCode + GitHub'], 330],
  [9, 11, ['It found my strengths...'], 330],
  [11, 12, ['...then it roasted me 💀'], 330],
];
function draw(t) {
  t += 1e-4; const on = (a, b) => t >= a && t < b; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  g.drawImage(bgImg, 0, 0, W, H);
  if (on(0, 1)) { label(['Day 19'], 300); big('2026 graduate', 'No offer yet', 394); }
  if (on(1, 4.2)) sticker(IM.leet, 0, 188, 620, -1, () => { loop(120, 128, 64, 38, p(t, 1.4, .3), 1, RD); loop(520, 128, 38, 38, p(t, 1.8, .3), 2, RD); }, 960);
  if (on(2.6, 4.2)) sticker(IM.sheet, 1140, 1372, 890, 1, () => loop(103, 1285, 74, 40, p(t, 3.1, .35), 1, RD), 960);
  if (on(4.2, 6.8)) sticker(IM.course, 245, 1045, 440, -1, () => line(385, 590, 988, p(t, 4.7, .3), GR), 880);
  if (on(5.1, 6.8)) big('Comment "AGENT"', "I'll send the playlist 👇", 1260);
  if (on(6.8, 9)) sticker(IM.page, 0, 384, 760, 1, () => line(112, 665, 318, p(t, 7.7, .4), GR), 940);
  if (on(9, 11)) sticker(IM.strong, 0, 568, 720, -1, () => line(36, 870, 222, p(t, 9.6, .4), GR), 940);
  if (t >= 11) sticker(IM.weak, 0, 547, 720, 1, () => loop(292, 247, 284, 41, p(t, 11.05, .25), 1, RD), 940);
  const c = TEXT.find(c => t >= c[0] && t < c[1]); if (c) label(c[2], c[3]);
}
