// Natural storytelling reel. Plain phone look: real clips, Instagram-style labels, hard cuts, marker lines on real screenshots.
const W = 1080, H = 1920;
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = x => Math.min(1, Math.max(0, x)), p = (t, s, d) => cl((t - s) / d);
let bgImg = null, vidImg = null; const IM = {};
async function ready() { for (const k of ['cal']) { const i = new Image; i.src = `clips/${k}.png`; await i.decode(); IM[k] = i; } }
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
// same places every time: tip at y 330, the evidence under it 0.5 s later
const tip = (a, proof, fn) => t => { label(a, 330); if (t >= .5) label(proof, 530, 46); if (fn) fn(t); };
const REELS = {
  // everything on one page, 4 s
  'habits-short': [[4, () => {
    label(['5 habits to stop wasting', 'your day in 2027 📌'], 250, 74);
[['1. No phone after waking up', '(avoid a dopamine overload 🧠)'], ['2. Fix a time and place for each task', '(94 studies back this ✅)'], ['3. Keep your phone in another room', '(Andrew Huberman says it too 🎧)'], ["4. Don't study alone at home", '(my hours: 9 → 35 a week 📈)'], ["5. Write tomorrow's tasks before bed", '(people fell asleep ~9 min faster 😴)']]
      .forEach(([a, b], i) => { label([a], 500 + i * 176, 52); label([b], 572 + i * 176, 42); });
  }]],
  'habits-2027': [
    [2.6, tip(['5 habits to stop wasting your day', 'and be more productive in 2027'], ['I checked the research 👀'])],
    [3.3, tip(['1. Wake up.', "Don't touch your phone."], ['Avoid a dopamine overload', 'first thing in the morning 🧠'])],
    [3.5, tip(['2. Decide when and where', "you'll do each task."], ['94 studies. Why? The decision', 'is made, so you just start ✅'])],
    [3.1, tip(['3. Keep your phone', 'out of sight.'], ['Andrew Huberman says it too:', 'put it in another room 🎧'])],
    [3.1, tip(["4. Don't study alone", 'at home.'], ['My hours: 9 → 35 a week ✅'], t => { if (t >= .5) sticker(IM.cal, 0, 263, 960, -1, () => { line(20, 900, 118, p(t, .9, .35)); line(20, 900, 249, p(t, 1.3, .35), GR); }, 960); })],
    [3, tip(["5. Write tomorrow's tasks", 'before you sleep.'], ['Why? It clears your head. People', 'fell asleep ~9 min faster ✅'])],
  ],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
