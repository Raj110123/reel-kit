// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['leet', 'gitstill', 'storestill']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
const TEXT = [ // start, end, lines (2 at most)
  [0, 2.5, ['Placements or projects?', 'I do both in one day 👀']],
  [2.5, 4.5, ['DSA first']],
  [4.5, 6.1, ['Agentic AI course', 'in between']],
  [6.1, 7.7, ['Then my store project']],
  [7.7, 9.3, ['6 PM: create content']],
  [9.3, 10.9, ['How do you split', 'your day? 👇']],
];
function draw(t) {
  t += 1e-4; const on = (a, b) => t >= a && t < b; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
  g.filter = on(7.7, 9.3) ? 'none' : 'brightness(.93) contrast(1.03)'; g.drawImage(bgImg, 0, 0, W, H); g.filter = 'none';
  if (on(0, 2.5)) { // calm 3-way split: DSA on top, AI course, store
    sticker(IM.leet, 0, 324, 530, -1, () => {}, 880);
    g.drawImage(IM.gitstill, 0, 350, W, 500, 0, 920, W, 500); g.drawImage(IM.storestill, 0, 280, W, 500, 0, 1420, W, 500);
    g.fillStyle = '#fff'; g.fillRect(0, 914, W, 10); g.fillRect(0, 1415, W, 10);
  }
  if (on(2.5, 4.5)) sticker(IM.leet, 0, 487, 700, -1, () => loop(124, 150, 72, 40, p(t, 3, .4), 1, GR), 960);
  if (on(4.5, 6.1)) sticker(vidImg, 80, 1080, 700, 1, () => {}, 900);
  if (on(6.1, 7.7)) sticker(vidImg, 100, 1100, 680, -1, () => {}, 900);
  const c = TEXT.find(c => t >= c[0] && t < c[1]); if (c) label(c[2], 330);
}
