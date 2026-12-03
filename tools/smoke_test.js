#!/usr/bin/env node
/* Headless smoke test for every sticker sheet: iPhone portrait, iPad portrait and iPad landscape.

   node tools/smoke_test.js [--layouts] [--shots DIR] [--only TEXT]

   --layouts   also load the generated phone/iPad layouts in js/sheets/layouts/ (they are not in index.html)
   --shots DIR save a screenshot of every sheet on every device into DIR
   --only TEXT only sheets whose title contains TEXT

   Needs Playwright with Chromium (cloud sessions have it: NODE_PATH=$(npm root -g) node tools/smoke_test.js).
   It serves the repo itself over HTTP (a peel does nothing on file://), so no server is needed.

   Errors (exit code 1): page errors, files that fail to load, a sheet frame that is not the picture's shape,
   stickers off the page. Warnings: on a normal sheet, stickers whose boxes overlap each other or the gear
   button (boxes are rectangles, so touching pieces often overlap harmlessly). On a generated layout these
   three are errors, plus a sticker on the main picture. A layout is only checked on the screen shape it was
   made for (iphone-portrait on the iPhone, and so on). */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium, devices } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const flag = n => args.includes(n);
const opt = n => (args.includes(n) ? args[args.indexOf(n) + 1] : null);
const withLayouts = flag('--layouts');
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
  const slots = [...document.querySelectorAll('.sheetPage .slot')].map(s => ({ id: s.dataset.sid, r: rect(s), main: s.classList.contains('main') }));
  const stickers = slots.filter(s => !s.main);
  const main = (slots.find(s => s.main) || {}).r;
  const gear = document.querySelector('#gear') ? rect(document.querySelector('#gear')) : null;
  const overlaps = [];
  for (let i = 0; i < stickers.length; i++) for (let j = i + 1; j < stickers.length; j++)
    if (hit(stickers[i].r, stickers[j].r, 2)) overlaps.push(stickers[i].id + '/' + stickers[j].id);
  return {
    title, key: sheet ? sheet.key : '', ref: sheet ? sheet.ref : null,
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
  const layoutTags = withLayouts
    ? fs.readdirSync(path.join(ROOT, 'js/sheets/layouts')).filter(f => f.endsWith('.js'))
        .map(f => `<script src="js/sheets/layouts/${f}"></script>`).join('\n')
    : '';
  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });
  const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
  let errors = 0, warnings = 0;

  for (const [label, device, shape] of DEVICES) {
    const pg = await browser.newPage(device);
    const problems = [];
    pg.on('pageerror', e => problems.push('page error: ' + e.message));
    pg.on('requestfailed', r => problems.push('failed to load ' + r.url().replace(base, '')));
    pg.on('response', r => { if (r.status() >= 400) problems.push(`${r.status()} ${r.url().replace(base, '')}`); });
    if (layoutTags) await pg.route('**/index.html', async route => {
      const res = await route.fetch();
      await route.fulfill({ response: res, body: (await res.text()).replace(/^(\s*)<script src="js\/native\.js/m, `$1${layoutTags}\n$1<script src="js/native.js`) });
    });
    await pg.goto(base + '/index.html', { waitUntil: 'load' });
    await pg.waitForTimeout(400);
    const total = await pg.evaluate(() => { const m = document.body.innerText.match(/(\d+)\s*\/\s*(\d+)/); return m ? +m[2] : 1; });
    console.log(`\n${label} (${pg.viewportSize().width}x${pg.viewportSize().height}), ${total} sheets`);
    for (let i = 0; i < total; i++) {
      const m = await pg.evaluate(measure);
      const isLayout = /-(iphone|ipad)-/.test(m.key);
      if (isLayout && !m.key.endsWith('-' + shape)) {
        // a layout made for another screen shape is not expected to fit here
      } else if (!only || m.title.includes(only)) {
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
        console.log(`  ${mark} ${m.title}  (${m.stickers} stickers, frame ${m.pageW | 0}x${m.pageH | 0}, smallest sticker ${m.minSide}px)`);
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
  await browser.close();
  server.close();
  console.log(`\n${errors} errors, ${warnings} warnings`);
  process.exit(errors ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
