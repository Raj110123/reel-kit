// One page: the hook stays on top and my marks appear line by line, white text only
const W = 1080, H = 1920, cv = document.getElementById('c'), g = cv.getContext('2d');
let bgImg = null, vidImg = null; async function ready() {}
const ROWS = [ // time it appears, label, text
  [1.2, '10th', '86%'],
  [2.1, '11th', '49%, grace marks in maths'],
  [3.3, '12th', '64%, started bad habits'],
  [4.4, 'Exams', 'NEET, JEE, CET: gave none'],
  [5.6, 'Drop 1', 'NEET 317, MHT-CET 78'],
  [6.7, 'Drop 2', 'NEET 298, MHT-CET 95'],
  [7.8, 'Drop 3', 'MHT-CET 96.72'],
  [8.8, 'College', 'DJ Sanghvi, IT 🎉'],
  [9.8, '8 sems', '8.3 to 9.57'],
  [10.8, 'But', 'no committees, no skills'],
  [12.3, 'Now', 'Jobless 💀'],
];
function txt(s, x, y, z, w = 600, a = 'left') { g.font = `${w} ${z}px "Inter", "Noto Color Emoji"`; g.textAlign = a; g.fillText(s, x, y); }
function draw(t) {
  t += 1e-4; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.shadowColor = 'transparent'; g.drawImage(bgImg, 0, 0, W, H);
  g.fillStyle = '#fff'; g.textBaseline = 'alphabetic'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 12;
  txt('Tell me you did it worse 💀', W / 2, 400, 70, 700, 'center');
  ROWS.forEach(([s, a, b], i) => { if (t < s) return; const last = i == ROWS.length - 1, y = 540 + i * 88 + (last ? 24 : 0), z = last ? 62 : 48; txt(a, 90, y, z, 700); txt(b, 310, y, z); });
}
