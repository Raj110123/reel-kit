// White one-line labels, same look as natural/scene.js, plus optional finger marks. node labels.js jobs.json
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2])), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const font = fs.readFileSync(path.join(__dirname, '../natural/node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2')).toString('base64');
  await p.setContent(`<style>@font-face{font-family:Inter;font-weight:600;src:url(data:font/woff2;base64,${font})}body{margin:0;background:transparent}</style><canvas id=c width=1080 height=1920></canvas>`);
  await p.evaluate(() => document.fonts.load('600 58px Inter'));
  for (const j of jobs) {
    const im = j.img && 'data:image/jpeg;base64,' + fs.readFileSync(path.join(process.env.PH || path.join(__dirname, 'photos'), j.img.f + '.jpg')).toString('base64');
    const r = await p.evaluate(async ({ lines, y, marks, img, im }) => {
      const W = 1080, z = 58, g = c.getContext('2d'); g.clearRect(0, 0, W, 1920);
      if (im) { // photo stuck on top of the running clip
        const I = new Image; I.src = im; await I.decode(); const w = img.w, h = w * I.height / I.width; g.save(); g.translate(W / 2, img.y + h / 2); g.rotate(-.017); g.translate(-w / 2, -h / 2);
        g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 30; g.shadowOffsetY = 8; g.beginPath(); g.roundRect(0, 0, w, h, 34); g.fill(); g.restore();
        g.save(); g.beginPath(); g.roundRect(0, 0, w, h, 34); g.clip(); g.drawImage(I, 0, 0, w, h); g.restore();
        g.font = '600 34px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle';
        (img.pts || []).forEach(([a, b], i) => { g.fillStyle = '#34C759'; g.beginPath(); g.arc(a * w, b * h, 27, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(i + 1, a * w, b * h + 2); });
        g.restore();
      }
      for (const m of marks) {
        if (m.n) { g.font = '600 64px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#34C759'; g.beginPath(); g.arc(m.x, m.y, 48, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText(m.n, m.x, m.y + 4); }
        else { g.strokeStyle = m.c || '#FF3B30'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= 90; i++) { const f = i / 90, a = -2.3 + f * 6.75, w = 1 + .035 * Math.sin(a * 2.1) + .05 * f, X = m.x + Math.cos(a) * m.rx * w, Y = m.y + Math.sin(a) * m.ry * w; i ? g.lineTo(X, Y) : g.moveTo(X, Y); } g.stroke(); }
      }
      g.font = `600 ${z}px Inter, "Noto Color Emoji"`; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
      const lh = z * 1.42, px = z * .42, ws = lines.map(l => g.measureText(l).width + px * 2);
      g.fillStyle = '#fff'; lines.forEach((l, i) => { g.beginPath(); g.roundRect(W / 2 - ws[i] / 2, y + i * lh - (i ? 6 : 0), ws[i], lh + (i ? 6 : 0), z * .26); g.fill(); });
      g.fillStyle = '#111'; lines.forEach((l, i) => g.fillText(l, W / 2, y + i * lh + z * 1.05));
      return [Math.max(0, ...ws), c.toDataURL()];
    }, { ...j, im });
    if (r[0] > 980) console.log('TOO WIDE', Math.round(r[0]), j.lines);
    fs.writeFileSync(j.out, Buffer.from(r[1].split(',')[1], 'base64'));
  }
  await b.close();
})();
