// One page over a clear clip: white label blocks with emojis, and all the text is there from the start. The text is in rows.js, which is not in git
const W = 1080, H = 1920, cv = document.getElementById('c'), g = cv.getContext('2d');
let bgImg = null, vidImg = null; async function ready() {}
const Z = 56, LH = 72, PX = 26, GAP = 26, Y0 = 215;
const font = () => { g.font = `600 ${Z}px "Barlow Condensed", "Noto Color Emoji"`; };
function draw(t) {
  t = 99; // all text together from the first frame
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H); font(); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  let y = Y0;
  for (const block of BLOCKS) {
    const on = block.filter(([s]) => t >= s);
    const w = on.map(([, l]) => g.measureText(l.replaceAll('|', '')).width);
    g.fillStyle = '#fff'; on.forEach((_, i) => { const a = i ? 10 : 0; g.beginPath(); g.roundRect(W / 2 - w[i] / 2 - PX, y + i * LH - a, w[i] + PX * 2, LH + a + (i == on.length - 1 ? 8 : 0), 16); g.fill(); });
    g.fillStyle = '#111'; on.forEach(([s, l], i) => { const parts = l.split('|'), n = Math.floor((t - s) / .28) + 1; g.fillText(parts.slice(0, parts.length > 1 ? n : 1).join(''), W / 2 - w[i] / 2, y + i * LH + 56); });
    y += block.length * LH + 8 + GAP;
  }
}
