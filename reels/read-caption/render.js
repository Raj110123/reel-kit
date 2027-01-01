// REEL=<name> node render.js <startFrame> <endFrame> <out.mp4>   |   node render.js still <dir> t1 t2 ...
// Optional clips: frames in clips/bg/0001.jpg... (time-lapse) and clips/video/0001.jpg... (phone video), 30 fps
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), { spawn } = require('child_process'), http = require('http');
(async () => {
  const srv = http.createServer((q, r) => fs.readFile(path.join(__dirname, path.normalize(decodeURI(q.url.split('?')[0]))), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': { '.html': 'text/html', '.js': 'text/javascript', '.woff2': 'font/woff2', '.jpg': 'image/jpeg' }[path.extname(q.url)] || 'text/plain' }); r.end(d); })).listen(0, '127.0.0.1');
  await new Promise(r => srv.on('listening', r));
  const b = await chromium.launch(), pg = await b.newPage(); pg.on('pageerror', e => { console.error('PAGE', e.message); process.exitCode = 1; });
  await pg.goto(`http://127.0.0.1:${srv.address().port}/index.html`);
  await pg.evaluate(async () => { const r = await Promise.all([...document.fonts].map(f => f.load())); if (r.some(f => f.status != 'loaded')) throw Error('font'); });
  const REEL = process.env.REEL; await pg.evaluate(r => { window.REEL = r; return ready(); }, REEL);
  const cnt = d => { try { return fs.readdirSync(path.join(__dirname, 'clips', REEL, d)).filter(f => f.endsWith('.jpg')).length } catch { return 0 } }, nb = cnt('bg'), nv = cnt('video');
  const shot = async t => Buffer.from(await pg.evaluate(async ([t, nb, nv]) => {
    const im = async (d, n) => { if (!n) return null; const i = new Image; i.src = `clips/${window.REEL}/${d}/${String(Math.round(t * 30) % n + 1).padStart(4, '0')}.jpg`; await i.decode(); return i; };
    bgImg = await im('bg', nb); vidImg = await im('video', nv); draw(t); return cv.toDataURL('image/jpeg', .95).split(',')[1];
  }, [t, nb, nv]), 'base64');
  const a = process.argv.slice(2);
  if (a[0] == 'still') { fs.mkdirSync(a[1], { recursive: true }); for (const t of a.slice(2)) fs.writeFileSync(`${a[1]}/${t.padStart(5, '0')}.jpg`, await shot(+t)); }
  else {
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '17', '-pix_fmt', 'yuv420p', a[2]], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let f = +a[0]; f < +a[1]; f++) if (!ff.stdin.write(await shot(f / 30))) await new Promise(r => ff.stdin.once('drain', r));
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }
  await b.close(); srv.close();
})();
