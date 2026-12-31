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
// same places every time: tip at y 330, the smaller line under it 0.6 s later
const tip = (a, b) => t => { label(a, 330, 56); if (t >= .6) label(b, 530, 46); };
// one tier row: coloured letter box, then white labels
function tier(k, col, a, b, y) {
  g.fillStyle = col; g.beginPath(); g.roundRect(70, y, 132, 132, 22); g.fill(); g.fillStyle = '#111'; g.font = '700 84px "Inter"'; g.textAlign = 'center'; g.fillText(k, 136, y + 97);
  g.textAlign = 'left'; g.font = FONT(48); const w = g.measureText(a).width; g.fillStyle = '#fff'; g.beginPath(); g.roundRect(218, y, Math.max(w, (g.font = FONT(38), g.measureText(b).width)) + 44, 132, 18); g.fill();
  g.fillStyle = '#111'; g.font = FONT(48); g.fillText(a, 240, y + 58); g.fillStyle = '#555'; g.font = FONT(38); g.fillText(b, 240, y + 108); g.textAlign = 'center';
}
const REELS = {
  // if I started over, one page
  'start-over': [[4, () => {
    label(['If I started DSA', 'again in 2027 🔁'], 230, 78);
    [['1. Stop hiding in easy topics', '(I solved 131 array questions, only 3 trie 💀)'], ['2. Learn patterns, not questions', '("longest substring" → sliding window)'],
     ['3. Take mixed tests from month 1', '(not after finishing the whole sheet)'], ['4. Redo what I got wrong', '(3 days later, without looking at notes)']]
      .forEach(([a, b], i) => { label([a], 500 + i * 172, 52); label([b], 572 + i * 172, 40); });
  }]],
  // tier list, one page
  'prep-tiers': [[4, () => {
    label(['Placement prep, ranked', 'by a jobless 2026 grad 💀'], 230, 70);
    [['S', '#FF7F7F', 'Communication', "a must. Can't explain it? Doesn't count"], ['S', '#FF7F7F', 'DSA + mock interviews', 'you need both'],
     ['A', '#FFBF7F', 'Your internship story', 'keep it straight: real problems you solved'], ['A', '#FFBF7F', 'Sitting for every company', "I got greedy. Don't 💀"],
     ['B', '#FFE680', 'OOP, DBMS, OS, CN', 'revise, then get tested'], ['C', '#B5E68A', '9+ CGPA', 'I have 9.1. Still no offer']]
      .forEach(([k, c, a, b], i) => tier(k, c, a, b, 470 + i * 150));
  }]],
  // the reverse: 3 mistakes with the fix under each, one page, 4 s
  'dsa-mistakes': [[4, () => {
    label(["Don't make these DSA", 'mistakes in 2027 🛑'], 250, 78);
    [['❌ Rereading the question 10 times', '✅ Work only on the step where you got stuck'],
     ['❌ Opening the solution in 5 minutes', '✅ Write 3 approaches first, even bad ones'],
     ['❌ Testing one topic at a time', '✅ Mix random questions, like an interview']]
      .forEach(([a, b], i) => { label([a], 530 + i * 196, 52); label([b], 610 + i * 196, 42); });
  }]],
  // everything on one page, 4 s
  'dsa-short': [[4, () => {
    label(['Still stuck in DSA?', 'Fix these 3 in 2027 📌'], 250, 78);
    label(["1. You're not stuck on the question.", "You're stuck on one step."], 505, 50);
    label(['(find that step, write it down,', 'and work only on that ✍️)'], 645, 42);
    label(['❌ "I can\'t do DP"  ✅ "I can\'t find the base case"'], 776, 38);
    label(['2. Write 3 approaches before', 'the solution, no matter what.'], 876, 50);
    label(['(use all your brainpower: brute force, bad ideas,', 'or 3 things you understand about it 🧠)'], 1016, 40);
    label(['3. Test all topics together.'], 1172, 50);
    label(['(pick random questions, or ask ChatGPT to', 'pick them. It prepares you for interviews 🎯)'], 1241, 40);
  }]],
  'dsa-2027': [
    [2.2, () => label(['Save this for 2027 📌', '3 DSA tips I wish I knew'], 330, 56)],
    [3.6, tip(["1. You're not stuck on the question.", "You're stuck on one step."], ['Find that step, write it down,', 'and work only on that ✍️'])],
    [3.4, tip(['2. Hard question? Write 3', 'approaches before the solution.'], ['Write them down,', 'however bad they are 😅'])],
    [3.2, tip(['3. Test all topics together,', 'not one at a time.'], ['It shows your weak topics.', 'Note them down 📒'])],
  ],
};
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H);
  let a = 0; for (const [d, fn] of REELS[window.REEL]) { if (t < a + d) return fn(t - a); a += d; }
}
