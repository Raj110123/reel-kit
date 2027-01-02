// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'); let g = cv.getContext('2d');
const layer = Object.assign(document.createElement('canvas'), { width: W, height: H }), lg = layer.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['apps']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
// everything from the first frame, so both loop
const page = end => () => {
  label(['*104* job applications', 'in *3 hours* with Claude 🤯'], 330, 74);
  sticker(IM.apps, 0, 563, 615, -1, () => line(32, 604, 78, 1, GR), 880);
  label(end, 1215, 66);
};
const REELS = {
  'jobs-104': [[4, page(['*Comment "CLAUDE"*', "I'll send the prompt 👇"])]],
  'jobs-caption': [[6, page(['*Read the caption*', 'for the prompt 👇'])]],
  // Day 27, 7.5 s: the day stays on top, the 104 list from 1.5 to 4.8 s, then what else got done
  'day-27': [[7.5, t => {
    label(['*Day 27* of trying', 'to get an MNC offer'], 330, 74);
    soft(Math.min(p(t, 1.5, .4), 1 - p(t, 4.55, .25)), () => { label(['Applied to *104 jobs* today 🤯'], 600, 58); sticker(IM.apps, 0, 563, 730, -1, () => line(32, 604, 78, p(t, 2.1, .4), GR), 880); });
    soft(p(t, 4.8, .4), () => label(['Finished my *AI project* ✅'], 600, 58));
    soft(p(t, 5.3, .4), () => label(['Solved some *graph* questions ✅'], 715, 58));
  }]],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
