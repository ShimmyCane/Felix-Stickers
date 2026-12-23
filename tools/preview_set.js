/* Validates js/sets/<key>.js and draws it to PNG, so an artist can look at the work.
   node tools/preview_set.js <key> <out-folder> [stickerId]   (a sticker id draws that one large) */
const fs = require('fs'), path = require('path'), vm = require('vm');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const [key, out, only] = process.argv.slice(2);
const file = path.join(__dirname, '..', 'js', 'sets', key + '.js');
const src = fs.readFileSync(file, 'utf8');
const w = {}; vm.runInNewContext(src, { window: w });
const set = w.FS2_SETS[0], bad = [];
const OK = new Set('g path circle ellipse rect line polyline polygon defs linearGradient radialGradient stop clipPath use'.split(' '));
const lint = (id, s) => { for (const m of s.matchAll(/<([a-zA-Z]+)/g)) if (!OK.has(m[1])) bad.push(`${id}: <${m[1]}> is not allowed`); };
if (set.key !== key) bad.push('key does not match the file name');
if (src.length > 290 * 1024) bad.push(`file is ${src.length >> 10} KB (limit 290)`);
if (set.stickers.length !== 12) bad.push(`${set.stickers.length} stickers, want 12`);
lint('scene', set.scene);
let area = 0; const ids = new Set();
for (const s of set.stickers) {
  lint(s.id, s.svg); area += s.w * s.h;
  if (ids.has(s.id)) bad.push(s.id + ': id used twice'); ids.add(s.id);
  if (Math.min(s.w, s.h) < 95 || Math.max(s.w, s.h) > 330) bad.push(`${s.id}: ${s.w}x${s.h} is out of the size range`);
  if (!['vinyl', 'paper', 'puffy', 'foil', 'glitter'].includes(s.finish)) bad.push(s.id + ': unknown finish ' + s.finish);
}
if (area > 480000) bad.push(`total sticker area ${area} (limit 480000)`);
const doc = (s, W, H) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${s}</svg>`;
const uri = x => 'data:image/svg+xml;base64,' + Buffer.from(x).toString('base64');
(async () => {
  const b = await pw.chromium.launch({ args: ['--no-sandbox'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  const broken = await p.evaluate(async list => { const r = []; for (const [id, u] of list) await new Promise(k => { const i = new Image(); i.onload = k; i.onerror = () => { r.push(id); k(); }; i.src = u; }); return r; },
    [['scene', uri(doc(set.scene, 1200, 1200))], ...set.stickers.map(s => [s.id, uri(doc(s.svg, s.w, s.h))])]);
  broken.forEach(id => bad.push(id + ': the SVG does not parse'));
  fs.mkdirSync(out, { recursive: true });
  const edge = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `drop-shadow(${(3 * Math.cos(a / 57.3)).toFixed(1)}px ${(3 * Math.sin(a / 57.3)).toFixed(1)}px 0 #fff)`).join(' ');
  const list = only ? set.stickers.filter(s => s.id === only) : set.stickers;
  await p.setContent(`<body style="margin:0;background:${set.sheetTint};display:flex;flex-wrap:wrap;gap:26px;padding:26px;width:1148px;font:14px sans-serif">` +
    list.map(s => `<div><img width="${s.w * (only ? 3 : 1.15)}" src="${uri(doc(s.svg, s.w, s.h))}" style="filter:${edge} drop-shadow(1px 2px 2px #0004)"><div>${s.id} · ${s.finish}</div></div>`).join(''));
  await p.screenshot({ path: path.join(out, only ? `${key}-${only}.png` : `${key}-stickers.png`), fullPage: true });
  if (!only) { await p.setContent(`<body style="margin:0"><img width="1200" src="${uri(doc(set.scene, 1200, 1200))}">`); await p.screenshot({ path: path.join(out, key + '-scene.png') }); }
  await b.close();
  console.log(bad.length ? 'PROBLEMS\n  ' + bad.join('\n  ') : `ok: ${set.stickers.length} stickers, area ${area}, ${src.length >> 10} KB`);
  process.exit(bad.length ? 1 : 0);
})();
