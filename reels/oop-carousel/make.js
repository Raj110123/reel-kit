// node make.js   writes slides/1.png ... 7.png (1080x1350)
const { chromium } = require('playwright'), fs = require('fs');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1080, height: 1350 } }); fs.mkdirSync('slides', { recursive: true });
  await p.goto('file://' + __dirname + '/slides.html'); await p.evaluate(() => document.fonts.ready); const s = await p.$$('.s');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `slides/oop-${i + 1}.png` }); await b.close(); })();
