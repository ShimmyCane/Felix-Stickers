/* Plays V2 headlessly at five screen sizes with real touches.
   node tools/play_test.js [screenshot-folder] [screen]      exit 1 if anything fails
   Give a screen name (see SCREENS) to test one size; the sizes can run side by side. */
const http = require('http'), fs = require('fs'), path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const ROOT = path.resolve(__dirname, '..'), out = process.argv[2];
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png' };
const SCREENS = [['ipad-landscape', 1180, 820], ['ipad-portrait', 820, 1180], ['phone', 390, 664], ['phone-landscape', 844, 340], ['desktop', 1440, 900]];
let fails = 0;
const check = (ok, what) => { if (!ok) fails++; console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${what}`); };

(async () => {
  const srv = http.createServer((q, r) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  });
  await new Promise(k => srv.listen(0, k));
  const base = `http://localhost:${srv.address().port}/index.html`;
  if (out) fs.mkdirSync(out, { recursive: true });
  const b = await pw.chromium.launch({ args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const [name, width, height] of SCREENS.filter(s => !process.argv[3] || s[0] === process.argv[3])) {
    console.log(`\n${name} ${width}x${height}`);
    const cx = await b.newContext({ viewport: { width, height }, deviceScaleFactor: name.startsWith('phone') ? 2 : 1, hasTouch: true, reducedMotion: 'reduce' });
    const p = await cx.newPage(), bad = [];
    p.on('pageerror', e => bad.push(e.message)); p.on('console', m => { if ((m.type() === 'error' && !/fonts\.g|ERR_/.test(m.text())) || /INVALID_|shader/.test(m.text())) bad.push(m.text()); });
    p.on('response', r => { if (r.status() >= 400 && r.url().startsWith('http://localhost')) bad.push(r.status() + ' ' + r.url()); });
    const cdp = await cx.newCDPSession(p);
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
    const view = () => p.evaluate(() => FS2.view());
    const shot = async n => { if (out) await p.screenshot({ path: path.join(out, `${name}-${n}.png`) }); };
    const still = async () => { await p.waitForFunction(() => { const v = FS2.view(); return v.ready && !v.moving; }, null, { timeout: 30000 }); };
    const one = async id => (await view()).stickers.find(s => s.id === id);
    const swipe = async (a, z, n = 14) => { await touch('touchStart', [a]); for (let i = 1; i <= n; i++) await touch('touchMove', [[a[0] + (z[0] - a[0]) * i / n, a[1] + (z[1] - a[1]) * i / n]]); };
    const tap = async q => { await touch('touchStart', [q]); await touch('touchEnd', []); };
    await p.goto(base); await still(); await shot('1-start');
    let v = await view(); const S = v.scene, spot = (x, y) => [S.x + S.s * x, S.y + S.s * y];
    const r = v.stickers.map(s => [s.x - s.w / 2, s.y - s.h / 2, s.x + s.w / 2, s.y + s.h / 2, s.id]);
    check(r.every(q => q[0] >= 0 && q[1] >= 0 && q[2] <= width && q[3] <= height), 'every sticker is on the screen');
    check(r.every((q, i) => r.every((k, j) => i >= j || q[2] <= k[0] || k[2] <= q[0] || q[3] <= k[1] || k[3] <= q[1])), `no stickers overlap (page ${Math.round(S.s)} px, smallest sticker ${Math.round(Math.min(...v.stickers.map(s => Math.min(s.w, s.h))))} px)`);
    const drawn = await p.evaluate(ids => ids.filter(id => FS2.painted(id) > .5).length, v.stickers.map(s => s.id));
    check(drawn >= v.stickers.length - 2, `stickers are really painted (${drawn} of ${v.stickers.length} at their centre)`);
    const A = v.stickers[0], B = v.stickers[4];
    // a half peel lies back down
    await swipe([A.x, A.y], [A.x + A.w * .16, A.y - A.h * .1], 8); await p.waitForTimeout(260); await shot('2-peel');
    check((await one(A.id)).peel > 8, 'an edge lifts while it is pulled'); await touch('touchEnd', []); await still();
    let a = await one(A.id); check(a.where === 'sheet' && a.peel < 1, 'a half peel lies back down');
    // a full peel comes away, follows, lies down with one edge up, and is pressed flat
    await swipe([A.x, A.y], spot(.4, .45)); check((await one(A.id)).where === 'hand', 'a full peel comes away'); await p.waitForTimeout(350); await shot('3-hand');
    await touch('touchEnd', []); await still(); await shot('4-laid');
    a = await one(A.id); check(a.where === 'page' && !a.pressed && a.peel > 3, 'laid down with one edge up');
    await tap([a.x, a.y]); await still(); a = await one(A.id); check(a.pressed && a.peel < 1, 'a tap presses it flat');
    // second sticker, twisted with a second finger
    await swipe([B.x, B.y], spot(.7, .7)); const t = spot(.7, .7);
    await touch('touchStart', [t, [t[0] + 60, t[1]]]);
    for (let i = 1; i <= 8; i++) { const g = i / 8 * Math.PI / 4; await touch('touchMove', [t, [t[0] + 60 * Math.cos(g), t[1] + 60 * Math.sin(g)]]); }
    await touch('touchEnd', []); await still(); let q = await one(B.id);
    check(Math.abs(q.rot - Math.PI / 4) < .06, `two fingers twist it (${Math.round(q.rot * 57.3)}°)`);
    // a pressed sticker can be peeled again; off the page it goes home; undo brings it back
    a = await one(A.id); const off = [(await view()).stickers.find(s => s.where === 'sheet').x, (await view()).stickers.find(s => s.where === 'sheet').y];
    await swipe([a.x, a.y], off); await touch('touchEnd', []); await still(); check((await one(A.id)).where === 'sheet', 'put back on the sheet, it goes to its own place');
    await p.click('#btnUndo'); await still(); check((await one(A.id)).where === 'page', 'undo brings it back to the page');
    // saved, reloaded, opened again
    await p.click('#btnSave'); await p.reload(); await still(); check((await view()).stickers.filter(s => s.where === 'page').length === 2, 'the page is still there after a reload');
    await p.click('#btnMy'); check(await p.locator('#creationList img').count() === 1, 'it is in My Creations'); await shot('5-mine'); await p.click('#btnMineClose');
    await p.setViewportSize({ width: height, height: width }); await p.waitForTimeout(400); await still(); check((await view()).stickers.filter(s => s.where === 'page').length === 2, 'stickers stay on the page when the screen turns');
    await p.setViewportSize({ width, height }); await p.waitForTimeout(400); await still();
    for (let i = 1; i < v.sets; i++) { await p.click('#btnNext'); await p.waitForTimeout(60); await still(); await shot('6-' + (await view()).set); }
    await p.click('#gear'); await shot('7-settings'); await p.click('#btnClose');
    check(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector('#bar').scrollWidth <= innerWidth), 'nothing runs off sideways');
    check(!bad.length, 'no errors ' + bad.join(' | ')); await cx.close();
  }
  await b.close(); srv.close(); console.log(`\n${fails} failures`); process.exit(fails ? 1 : 0);
})();
