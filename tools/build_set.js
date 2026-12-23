/* Builds a sticker set from its drawing scripts, and draws it so the artist can look.
   node tools/build_set.js <key> look <part> <out-folder> [stickerId]   part = scene, a or b; a sticker id draws that one large. The small black shape beside each sticker is its silhouette: it must be nameable by itself
   node tools/build_set.js <key> install                               writes js/sets/<key>.js and scenes/<key>.svg
   Sources: art/<key>/set.json {name,sheetTint,sheetInk}, scene.js (exports the picture), stickers-a.js and stickers-b.js (export an array). */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const [key, cmd, part, out, only] = process.argv.slice(2), dir = path.join(root, 'art', key);
const OK = new Set('g path circle ellipse rect line polyline polygon defs linearGradient radialGradient stop clipPath use svg'.split(' ')), bad = [];
const lint = (id, s) => { for (const m of s.matchAll(/<([a-zA-Z]+)/g)) if (!OK.has(m[1])) bad.push(`${id}: <${m[1]}> is not allowed`); if (/NaN|undefined/.test(s)) bad.push(id + ': NaN or undefined in the drawing (a wrong argument)'); };
const kit = require('./draw.js');
// the whole set file stays under 290 KB: a light scene leaves more room for its stickers
const room = () => { try { return Math.min(80, Math.max(64, Math.floor((286 - scene().length / 1024) / 2))); } catch (e) { return 64; } };
const scene = () => { kit.reseed(5); const s = require(path.join(dir, 'scene.js')).out(); lint('scene', s); return s; };
const half = p => { kit.reseed(11); const l = require(path.join(dir, `stickers-${p}.js`)); l.forEach(s => lint(s.id, s.svg)); return l; };
const doc = (s, W, H, k = 1) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W * k}" height="${H * k}">${s}</svg>`;
const uri = x => 'data:image/svg+xml;base64,' + Buffer.from(x).toString('base64'), kb = s => (s.length / 1024).toFixed(1);
(async () => {
  if (cmd === 'install') {
    const m = JSON.parse(fs.readFileSync(path.join(dir, 'set.json'))), sc = scene(), st = [...half('a'), ...half('b')];
    if (st.length !== 12) bad.push(st.length + ' stickers, want 12');
    if (bad.length) { console.log('PROBLEMS\n  ' + bad.join('\n  ')); process.exit(1); }
    const q = s => JSON.stringify(s);
    fs.writeFileSync(path.join(root, 'js/sets', key + '.js'), `(window.FS2_SETS = window.FS2_SETS || []).push({\n  key: ${q(key)}, name: ${q(m.name)}, sheetTint: ${q(m.sheetTint)}, sheetInk: ${q(m.sheetInk)},\n  scene: \`${sc}\`,\n  stickers: [\n` +
      st.map(s => `    { id: ${q(s.id)}, label: ${q(s.label)}, finish: ${q(s.finish)}, w: ${s.w}, h: ${s.h}, svg: \`${s.svg}\` }`).join(',\n') + '\n  ]\n});\n');
    fs.writeFileSync(path.join(root, 'scenes', key + '.svg'), doc(sc, 1200, 1200).replace(' width="1200" height="1200"', ''));
    return console.log('installed', key, kb(sc), 'KB scene');
  }
  let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
  fs.mkdirSync(out, { recursive: true });
  const b = await pw.chromium.launch({ args: ['--no-sandbox'] }), p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
  let file;
  if (part === 'scene') {
    const s = scene(); file = path.join(out, key + '-scene.png'); console.log(kb(s), 'KB (limit 160)'); if (s.length > 160 * 1024) bad.push('scene over 160 KB: fewer leaves, gravel or tufts; not fewer objects');
    await p.setContent(`<body style="margin:0"><img width="1200" src="${uri(doc(s, 1200, 1200))}">`); await p.waitForTimeout(150);
    if (!(await p.evaluate(() => document.images[0].naturalWidth))) bad.push('the SVG does not parse');
    if (only) { const [x, y, w, h] = only.split(',').map(Number); await p.setViewportSize({ width: 1200, height: Math.round(1200 * h / w) }); await p.setContent(`<body style="margin:0;overflow:hidden"><img style="position:absolute;width:${1200 * 1200 / w}px;left:${-x * 1200 / w}px;top:${-y * 1200 / w}px" src="${uri(doc(s, 1200, 1200, 2))}">`); file = path.join(out, key + '-crop-' + only.replace(/,/g, '-') + '.png'); }
    await p.waitForTimeout(150); await p.screenshot({ path: file });
  } else {
    const lim = room(); let l = half(part), t = l.reduce((n, s) => n + s.svg.length, 0); console.log(l.map(s => `${s.id} ${kb(s.svg)}`).join(', '), '=', (t / 1024).toFixed(0), `KB (limit ${lim})`);
    if (t > lim * 1024) bad.push(`stickers over ${lim} KB`); if (only) l = l.filter(s => s.id === only);
    const edge = [0, 45, 90, 135, 180, 225, 270, 315].map(a => `drop-shadow(${(3 * Math.cos(a / 57.3)).toFixed(1)}px ${(3 * Math.sin(a / 57.3)).toFixed(1)}px 0 #fff)`).join(' ');
    file = path.join(out, `${key}-${only || part}.png`);
    await p.setContent(`<body style="margin:0;background:#cfd8d2;display:flex;flex-wrap:wrap;gap:24px;padding:20px;width:1160px;font:14px sans-serif">` + l.map(s => { const k = only ? Math.min(900 / s.w, 1000 / s.h) : 1.7; return `<div><img src="${uri(doc(s.svg, s.w, s.h, k))}" style="filter:${edge}"><img src="${uri(doc(s.svg, s.w, s.h, .45))}" style="filter:brightness(0);opacity:.8;margin-left:8px"><div>${s.id} ${s.w}x${s.h} ${s.finish}</div></div>`; }).join(''));
    await p.waitForTimeout(200);
    if (await p.evaluate(() => [...document.images].some(i => !i.naturalWidth))) bad.push('an SVG does not parse');
    // art that touches its frame is cut off when it is printed
    const cut = await p.evaluate(async () => { const r = []; for (const i of document.images) { const c = document.createElement('canvas'), W = c.width = i.naturalWidth, H = c.height = i.naturalHeight, g = c.getContext('2d'); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, W, H).data; let n = 0; for (let x = 0; x < W; x++) n += (d[(x) * 4 + 3] > 60) + (d[((H - 1) * W + x) * 4 + 3] > 60); for (let y = 0; y < H; y++) n += (d[(y * W) * 4 + 3] > 60) + (d[(y * W + W - 1) * 4 + 3] > 60); if (n > 3 && i.nextSibling.tagName === 'IMG') r.push(i.nextSibling.nextSibling.textContent); } return r; });
    cut.forEach(c => bad.push(c + ': touches the edge of its box and is cut off; keep 4 px clear'));
    await p.screenshot({ path: file, fullPage: true });
  }
  await b.close(); console.log(bad.length ? 'PROBLEMS\n  ' + bad.join('\n  ') : 'ok', '\nlook at: ' + file);
})();
