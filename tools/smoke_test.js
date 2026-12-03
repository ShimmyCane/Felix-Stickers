#!/usr/bin/env node
/* Headless smoke test for every sticker sheet: iPhone portrait, iPad portrait and iPad landscape.

   node tools/smoke_test.js [--shots DIR] [--only TEXT]

   --shots DIR save a screenshot of every sheet on every device into DIR
   --only TEXT only sheets whose title contains TEXT

   Needs Playwright with Chromium (cloud sessions have it: NODE_PATH=$(npm root -g) node tools/smoke_test.js).
   It serves the repo itself over HTTP (a peel does nothing on file://), so no server is needed.

   Errors (exit code 1): page errors, files that fail to load, a sheet frame that is not the picture's shape,
   stickers off the page. Warnings: on a plain sheet, stickers whose boxes overlap each other or the gear
   button (boxes are rectangles, so touching pieces often overlap harmlessly). When the page has chosen a
   generated layout (js/sheets/layouts/, joined to its sheet by js/app.js) these are errors, plus a sticker on
   the main picture. Last, a saved creature with one sticker is opened on the bedroom page and the screen is turned: it must
   survive the switch of layout, still on the page. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const flag = n => args.includes(n);
const opt = n => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const shotsDir = opt('--shots');
const only = opt('--only');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.webp': 'image/webp' };

function serve() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const file = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    }).listen(0, () => resolve(server));
  });
}

// [label, device, the generated layout made for this screen shape]
const DEVICES = [
  ['iPhone portrait', { ...devices['iPhone 14'] }, 'iphone-portrait'],
  ['iPad portrait', { ...devices['iPad (gen 7)'] }, 'ipad-portrait'],
  ['iPad landscape', { ...devices['iPad (gen 7)'], viewport: { width: 1080, height: 810 } }, 'ipad-landscape'],
];

// runs in the page: measures the current sheet
function measure() {
  const rect = e => e.getBoundingClientRect();
  const hit = (a, b, t) => a.left < b.right - t && b.left < a.right - t && a.top < b.bottom - t && b.top < a.bottom - t;
  const title = document.title.split('– ')[1] || document.title;
  const sheets = [window.FS_SHEET].concat(window.FS_EXTRA_SHEETS || []);
  const sheet = sheets.find(s => s.name === title);
  const page = rect(document.querySelector('.sheetPage'));
  const st = document.querySelector('#stage').style;
  const shown = { w: +st.getPropertyValue('--refW'), h: +st.getPropertyValue('--refH') };   // the arrangement on screen
  const slots = [...document.querySelectorAll('.sheetPage .slot')].map(s => ({ id: s.dataset.sid, r: rect(s), main: s.classList.contains('main') }));
  const stickers = slots.filter(s => !s.main);
  const main = (slots.find(s => s.main) || {}).r;
  const gear = document.querySelector('#gear') ? rect(document.querySelector('#gear')) : null;
  const overlaps = [];
  for (let i = 0; i < stickers.length; i++) for (let j = i + 1; j < stickers.length; j++)
    if (hit(stickers[i].r, stickers[j].r, 2)) overlaps.push(stickers[i].id + '/' + stickers[j].id);
  return {
    title, key: sheet ? sheet.key : '', ref: shown, layout: !!(sheet && (shown.w !== sheet.ref.w || shown.h !== sheet.ref.h)),
    pageW: page.width, pageH: page.height, scrollW: document.documentElement.scrollWidth, innerW: innerWidth,
    stickers: stickers.length,
    off: slots.filter(s => s.r.left < page.left - 1 || s.r.top < page.top - 1 || s.r.right > page.right + 1 || s.r.bottom > page.bottom + 1).map(s => s.id),
    overlaps,
    overMain: main ? stickers.filter(s => hit(s.r, main, 2)).map(s => s.id) : [],
    underGear: gear ? stickers.filter(s => hit(s.r, gear, 0)).map(s => s.id) : [],
    minSide: Math.round(Math.min(...stickers.map(s => Math.min(s.r.width, s.r.height)))),
  };
}

(async () => {
  const server = await serve();
  const base = `http://localhost:${server.address().port}`;
  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  let errors = 0, warnings = 0;

  for (const [label, device, shape] of DEVICES) {
    const pg = await browser.newPage(device);
    const problems = [];
    pg.on('pageerror', e => problems.push('page error: ' + e.message));
    pg.on('requestfailed', r => problems.push('failed to load ' + r.url().replace(base, '')));
    pg.on('response', r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url().replace(base, '')}`); });
    await pg.goto(base + '/index.html', { waitUntil: 'load' });
    await pg.waitForTimeout(400);
    const total = await pg.evaluate(() => { const m = document.body.innerText.match(/(\d+)\s*\/\s*(\d+)/); return m ? +m[2] : 1; });
    console.log(`\n${label} (${pg.viewportSize().width}x${pg.viewportSize().height}), ${total} sheets`);
    for (let i = 0; i < total; i++) {
      const m = await pg.evaluate(measure);
      const isLayout = m.layout;
      if (!only || m.title.includes(only)) {
        const strict = isLayout;
        const errs = [], warns = [];
        if (m.ref && Math.abs(m.pageW / m.pageH - m.ref.w / m.ref.h) > 0.01) errs.push(`frame ${m.pageW | 0}x${m.pageH | 0} is not the picture's shape ${m.ref.w}x${m.ref.h}`);
        if (m.scrollW > m.innerW) errs.push('page scrolls sideways');
        if (m.off.length) errs.push('off the page: ' + m.off.join(', '));
        (strict ? errs : warns).push(...(m.overlaps.length ? ['overlap: ' + m.overlaps.join(', ')] : []),
          ...(m.underGear.length ? ['under the gear: ' + m.underGear.join(', ')] : []));
        if (strict && m.overMain.length) errs.push('on the main picture: ' + m.overMain.join(', '));
        errors += errs.length; warnings += warns.length;
        const mark = errs.length ? 'FAIL' : warns.length ? 'warn' : 'ok  ';
        console.log(`  ${mark} ${m.title}${isLayout ? ' [layout]' : ''}  (${m.stickers} stickers, frame ${m.pageW | 0}x${m.pageH | 0}, smallest sticker ${m.minSide}px)`);
        [...errs, ...warns].forEach(t => console.log('        ' + t));
        if (shotsDir) await pg.screenshot({ path: path.join(shotsDir, `${label.replace(/ /g, '-')}-${String(i + 1).padStart(2, '0')}.png`) });
      }
      await pg.locator('button', { hasText: '▶' }).first().click();
      await pg.waitForTimeout(250);
    }
    const uniq = [...new Set(problems)];
    errors += uniq.length;
    uniq.forEach(t => console.log('  FAIL ' + t));
    await pg.close();
  }
  // peel a sticker on the bedroom page in portrait, press it, turn the screen, and look for it
  {
    const pg = await browser.newPage({ ...devices['iPad (gen 7)'] });
    const probs = [];
    pg.on('pageerror', e => probs.push('page error: ' + e.message));
    await pg.goto(base + '/index.html?sheet=bedroom', { waitUntil: 'load' });
    await pg.waitForTimeout(400);
    // a peel is a long gesture, so open a saved creature instead: one sticker on the plain sheet, left of the main picture's middle
    await pg.evaluate(() => {
      localStorage.setItem('fs.creations.v1', JSON.stringify([{ id: 'c1', sheetId: 'x', sheetName: 'Pink Princess Bedroom', savedAt: new Date().toISOString(),
        items: [{ stickerId: 'teddy', x: 40, y: 60, rot: 0, committed: true }] }]));
    });
    await pg.reload({ waitUntil: 'load' }); await pg.waitForTimeout(400);
    await pg.click('#btnMy'); await pg.click('#creationList button:has-text("Open")'); await pg.waitForTimeout(300);
    const where = () => pg.evaluate(() => {
      const p = document.querySelector('.ps'), page = document.querySelector('.sheetPage').getBoundingClientRect();
      if (!p) return null;
      const r = p.getBoundingClientRect(), main = document.querySelector('.sheetPage .slot.main').getBoundingClientRect();
      return { u: (r.left + r.width / 2 - main.left) / main.width, v: (r.top + r.height / 2 - main.top) / main.height,
        inside: r.left >= page.left - 1 && r.right <= page.right + 1 && r.top >= page.top - 1 && r.bottom <= page.bottom + 1,
        shape: Math.round(page.width / page.height * 100) };
    });
    const before = await where();
    await pg.setViewportSize({ width: 1080, height: 810 }); await pg.waitForTimeout(300);
    const after = await where();
    let msg = null;
    if (!before) msg = 'turn test: the creature did not open';
    else if (!after) msg = 'turn test: the sticker vanished when the screen turned';
    else if (!after.inside) msg = 'turn test: the sticker is off the page after turning';
    else if (before.shape === after.shape) msg = 'turn test: the layout did not change on turning';
    else if (Math.hypot(before.u - after.u, before.v - after.v) > 0.05) msg = `turn test: the sticker moved on its picture (${before.u.toFixed(2)},${before.v.toFixed(2)} to ${after.u.toFixed(2)},${after.v.toFixed(2)})`;
    console.log(`\nTurn test (bedroom, iPad portrait to landscape): ${msg ? 'FAIL ' + msg : 'ok   sticker kept its place on the picture'}`);
    if (msg) errors++;
    probs.forEach(t => { console.log('  FAIL ' + t); errors++; });
    await pg.close();
  }
  await browser.close();
  server.close();
  console.log(`\n${errors} errors, ${warnings} warnings`);
  process.exit(errors ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
