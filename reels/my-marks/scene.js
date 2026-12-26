// One page over a clear clip: white label blocks with emojis, and all the text is there from the start. The text is in rows.js, which is not in git
const W = 1080, H = 1920, cv = document.getElementById('c'), g = cv.getContext('2d');
let bgImg = null, vidImg = null; async function ready() {}
const PX = 26, GAP = 22, Y0 = 165;
const size = b => b == 0 ? 92 : b == BLOCKS.length - 1 ? 76 : 56; // headline biggest, last line second biggest
function draw() { // all text together from the first frame
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.drawImage(bgImg, 0, 0, W, H); g.textBaseline = 'alphabetic'; g.textAlign = 'left';
  let y = Y0;
  BLOCKS.forEach((block, b) => {
    const Z = size(b), LH = Math.round(Z * 1.286), lines = block.map(([, l]) => l.replaceAll('|', ''));
    g.font = `600 ${Z}px "Barlow Condensed", "Noto Color Emoji"`;
    const w = lines.map(l => g.measureText(l).width);
    g.fillStyle = '#fff'; lines.forEach((_, i) => { const a = i ? 10 : 0; g.beginPath(); g.roundRect(W / 2 - w[i] / 2 - PX, y + i * LH - a, w[i] + PX * 2, LH + a + (i == lines.length - 1 ? 8 : 0), 16); g.fill(); });
    g.fillStyle = '#111'; lines.forEach((l, i) => g.fillText(l, W / 2 - w[i] / 2, y + i * LH + Z));
    y += lines.length * LH + 8 + GAP;
  });
}
