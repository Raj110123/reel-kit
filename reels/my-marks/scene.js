// One page: the hook stays on top and the story appears bit by bit, white text only. The text itself is in rows.js, which is not in git
const W = 1080, H = 1920, cv = document.getElementById('c'), g = cv.getContext('2d');
let bgImg = null, vidImg = null; async function ready() {}
function txt(s, x, y, z, w = 600, a = 'left') { g.font = `${w} ${z}px "Inter", "Noto Color Emoji"`; g.textAlign = a; g.fillText(s, x, y); }
const show = (t, s) => (g.globalAlpha = Math.min(1, Math.max(0, (t - s) / .2))) > 0;
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.shadowColor = 'transparent'; g.drawImage(bgImg, 0, 0, W, H);
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 12;
  txt(HOOK, W / 2, 290, 70, 700, 'center');
  for (const [s, a, b, y, z = 44] of ROWS) if (show(t, s)) { txt(a, 80, y, Math.max(z, 44), 700); txt(b, 230, y, z); }
  SEMS.forEach((v, i) => { if (!show(t, SEM0 + i * .35)) return; const x = 230 + (i % 4) * 195, y = 1118 + (i > 3 ? 110 : 0); txt('Sem ' + (i + 1), x, y, 30); txt(v, x, y + 50, 50, 700); });
}
