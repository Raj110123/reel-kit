// node make.js [premium]   writes slides/1.png ... 7.png (1080x1350)
const { chromium } = require('playwright'), fs = require('fs');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 5400, height: 1350 } }); fs.mkdirSync('slides', { recursive: true });
  await p.goto('file://' + __dirname + '/' + (process.argv[2] || 'slides') + '.html'); await p.evaluate(() => document.fonts.ready); const s = await p.$$('.s');
  for (let i = 0; i < s.length; i++) await s[i].screenshot({ path: `slides/${process.argv[2] || 'oop'}-${i + 1}.png` }); await b.close(); })();
