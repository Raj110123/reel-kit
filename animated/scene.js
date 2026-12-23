// Animated reel. draw(t) paints one frame, purely from time t (seconds).
const W = 1080, H = 1920, DUR = 6;
const C = { friend: '#4ADE80', you: '#FF5A5F', card: '#17191F', head: '#22252D', line: '#343842', dim: '#8B92A1', soft: '#FFC79A', blue: '#5B8CFF', tile: '#2B2F39' };
const cv = document.getElementById('c'), g = cv.getContext('2d');
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const p = (t, s, d) => cl((t - s) / d);
const out = x => 1 - Math.pow(1 - x, 3);
const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const rnd = i => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
const F = { o: '"Outfit"', p: '"Poppins"', s: '"Playfair Display"', m: '"JetBrains Mono"' };

function rr(x, y, w, h, r, fill, stroke, lw = 2) {
  g.beginPath(); g.roundRect(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
function tx(s, x, y, font, col = '#fff', al = 'left') { g.font = font; g.fillStyle = col; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); }
function group(a, fn, { x = W / 2, y = H / 2, s = 1, sx = 1, dx = 0, dy = 0, rot = 0, blur = 0 } = {}) {
  if (a <= 0.003) return;
  g.save(); g.globalAlpha *= a;
  if (blur > .3) g.filter = `blur(${blur}px)`;
  g.translate(x + dx, y + dy); g.rotate(rot); g.scale(s * sx, s); g.translate(-x, -y);
  fn(); g.restore();
}
const shadow = (b = 40, a = .55, y = 14) => { g.shadowColor = `rgba(0,0,0,${a})`; g.shadowBlur = b; g.shadowOffsetY = y; };
const noShadow = () => { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; };


let bgImg = null, vidImg = null;
async function ready() {} // load screenshots here if you use any
const RED = C.you, GRN = C.friend, AMB = '#FFB454';
// EXAMPLE. Mood glow over time: [second, r, g, b]
const GLOW = [[0, 255, 60, 66], [2.8, 255, 60, 66], [3.2, 74, 222, 128], [6, 74, 222, 128]];
// captions: start, end, text with one *emphasis*, seconds to reveal, colour
const CAPS = [[.4, 2.9, 'Name the *pain* here', .6, RED], [3.4, 5.8, 'Then the *answer*', .5, GRN]];
function bg(t) {
  g.fillStyle = '#08090C'; g.fillRect(0, 0, W, H); let i = 0; while (i < GLOW.length - 2 && t > GLOW[i + 1][0]) i++;
  const A = GLOW[i], B = GLOW[i + 1], k = cl((t - A[0]) / (B[0] - A[0])), c = [1, 2, 3].map(j => Math.round(lerp(A[j], B[j], k))).join(','), gr = g.createRadialGradient(W / 2, 820, 0, W / 2, 820, 1150);
  for (let j = 0; j <= 8; j++) gr.addColorStop(j / 8, `rgba(${c},${(.17 + .02 * Math.sin(t * 2)) * Math.pow(1 - j / 8, 1.7)})`);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
}
function caption(t, a, b, s, dur, col, y = 1530) {
  if (t < a || t > b) return;
  const ws = s.split(' ').map(w => { const e = /\*/.test(w); return { s: w.replace(/\*/g, ''), f: e ? `italic 900 72px ${F.s}` : `600 52px ${F.p}`, c: e ? col : '#fff' }; });
  let tot = -15; ws.forEach(w => { g.font = w.f; w.w = g.measureText(w.s).width; tot += w.w + 15; });
  let x = (W - tot) / 2; const o = 1 - p(t, b - .1, .1);
  ws.forEach((w, i) => { const k = out(p(t, a + dur * i / ws.length, .17)); group(k * o, () => { shadow(16, .8, 3); tx(w.s, x, y, w.f, w.c); }, { dy: (1 - k) * 14, blur: (1 - k) * 9 }); x += w.w + 15; });
}
function title(t, a, l1, l2, col, y, z1 = 142, z2 = 136, still = false) {
  const k = still ? 1 : out(p(t, a, .2)), m = still ? 1 : out(p(t, a + .22, .2));
  group(k, () => { shadow(26, .8, 5); tx(l1, W / 2, y, `800 ${z1}px ${F.o}`, '#fff', 'center'); }, { dy: (1 - k) * 22, blur: (1 - k) * 10 });
  group(m, () => { shadow(26, .8, 5); tx(l2, W / 2, y + z2 * 1.02 + 6, `italic 900 ${z2}px ${F.s}, "Noto Color Emoji"`, col, 'center'); }, { dy: (1 - m) * 22, blur: (1 - m) * 10 });
}
const card = (x, y, w, h, r = 40) => { shadow(60, .55, 22); rr(x, y, w, h, r, C.card, C.line, 3); noShadow(); };
const pill = (s, cx, cy, col, k = 1, z = 34) => { g.font = `700 ${z}px ${F.o}`; const w = g.measureText(s).width + 48; group(cl(k * 1.5), () => { rr(cx - w / 2, cy - z * .85, w, z * 1.7, z, col); tx(s, cx, cy + z * .35, `700 ${z}px ${F.o}`, '#0C0E12', 'center'); }, { x: cx, y: cy, s: lerp(1.5, 1, out(k)) }); };
const tick = (x, y, r, k) => { if (!k) return; g.fillStyle = GRN; g.beginPath(); g.arc(x, y, r * k, 0, 7); g.fill(); g.strokeStyle = '#0B1A10'; g.lineWidth = r * .24; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - r * .42, y); g.lineTo(x - r * .1, y + r * .33); g.lineTo(x + r * .46, y - r * .34); g.stroke(); };


function s1(t) { if (t > 3.05) return; const q = 1 - p(t, 2.9, .15); group(q, () => { title(t, 0, 'The problem', 'in one line', RED, 340, 138, 140, true); ['Example one', 'Example two', 'Example three'].forEach((s, i) => { const k = out(p(t, .5 + i * .35, .22)), y = 640 + i * 230; group(k, () => { card(80, y, 920, 200); tx(s, 150, y + 122, `800 66px ${F.o}`); }, { x: 540, y: y + 100, s: lerp(1.06, 1, k) }); }); }); }
function s2(t) { if (t < 3.05) return; title(t, 3.1, 'The fix', 'works like this', GRN, 340, 138, 140); const k = out(p(t, 3.5, .25)); group(k, () => { card(80, 640, 920, 430); tx('Show it, not tell it', 540, 780, `800 72px ${F.o}`, '#fff', 'center'); tick(540, 920, 70, out(p(t, 3.9, .25))); }, { x: 540, y: 850, s: lerp(1.06, 1, k) }); }
function draw(t) { g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.filter = 'none'; noShadow(); bg(t); s1(t); s2(t); CAPS.forEach(c => caption(t, ...c)); }
