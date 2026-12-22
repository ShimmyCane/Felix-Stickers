/* Checks a scene, measures its tone, and draws it to PNG.
   node tools/render_scene.js scenes/<key>.svg [out-folder] [x,y,w,h]     (out-folder: default scenes/)
   Writes <key>.png, and <key>-paper.png with the sticker book's printed-paper finish.
   With x,y,w,h it also writes <key>-crop.png, that part at twice the size.
   Tone lines are advice, for daylight scenes; only broken rules make it exit 1. */
const fs = require('fs'), path = require('path');
let pw; try { pw = require('playwright'); } catch (e) { pw = require(require('child_process').execSync('npm root -g').toString().trim() + '/playwright'); }
const [file, out = path.join(__dirname, '..', 'scenes'), crop] = process.argv.slice(2);
if (!file) { console.log('node tools/render_scene.js scenes/<key>.svg [out-folder]'); process.exit(1); }
const svg = fs.readFileSync(file, 'utf8'), key = path.basename(file, '.svg'), bad = [], note = [];
const OK = new Set('svg g path circle ellipse rect line polyline polygon defs linearGradient radialGradient stop clipPath use'.split(' '));
for (const t of new Set([...svg.matchAll(/<([a-zA-Z]+)/g)].map(m => m[1]))) if (!OK.has(t)) bad.push(`<${t}> is not allowed`);
if (/(href|src)="(?!#)|url\((?!["']?#)/.test(svg)) bad.push('it points at something outside the file');
const vb = (svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) || []).slice(1).map(Number);
if (vb.length !== 2) bad.push('it needs viewBox="0 0 W H"');
if (!/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svg)) bad.push('it needs xmlns="http://www.w3.org/2000/svg"');
if (svg.length > 110 * 1024) note.push(`${svg.length >> 10} KB is heavy (aim for 110 or less)`);
const body = svg.replace(/<(defs|clipPath)\b[\s\S]*?<\/\1>/g, ''), drawn = (body.match(/<(path|circle|ellipse|rect|line|polyline|polygon|use)\b/g) || []).length;
if (!/<clipPath/.test(svg)) note.push('no clipPath: surface texture (bark, grain, stone) is probably missing');
if ((body.match(/<circle\b/g) || []).length > 25) note.push('many circles: natural shapes should be traced outlines (tools/draw.js)');
(async () => {
  if (bad.length) { console.log('PROBLEMS\n  ' + bad.join('\n  ')); process.exit(1); }
  const [W, H] = vb, b = await pw.chromium.launch({ args: ['--no-sandbox'] }), p = await b.newPage();
  const r = await p.evaluate(async ([src, W, H, crop]) => {
    const img = new Image(); const ok = await new Promise(k => { img.onload = () => k(true); img.onerror = () => k(false); img.src = src; });
    if (!ok) return null;
    const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
    const c = mk(W, H), g = c.getContext('2d'); g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data, bands = []; let clear = 0;
    for (const [a, z] of [[0, .28], [.33, .63], [.71, 1]]) {
      let L = 0, S = 0, n = 0;
      for (let y = Math.floor(a * H); y < Math.floor(z * H); y += 6) for (let x = 0; x < W; x += 6) { const i = (y * W + x) * 4, q = [d[i], d[i + 1], d[i + 2]], m = Math.max(...q); L += (.2126 * q[0] + .7152 * q[1] + .0722 * q[2]) / 255; S += m ? (m - Math.min(...q)) / m : 0; n++; }
      bands.push([Math.round(L / n * 100), Math.round(S / n * 100)]);
    }
    for (let i = 3; i < d.length; i += 4) if (d[i] < 250) clear++;
    const plain = c.toDataURL('image/png');
    let part = null;
    if (crop) { const [x, y, w, h] = crop, k = mk(w * 2, h * 2); k.getContext('2d').drawImage(img, -x * 2, -y * 2, W * 2, H * 2); part = k.toDataURL('image/png'); }
    g.fillStyle = 'rgba(255,250,238,.10)'; g.fillRect(0, 0, W, H);
    const t = mk(160, 160), tg = t.getContext('2d'), td = tg.createImageData(160, 160);
    for (let i = 0; i < td.data.length; i += 4) { const v = Math.random() > .5 ? 255 : 0; td.data[i] = td.data[i + 1] = td.data[i + 2] = v; td.data[i + 3] = Math.random() * 26; }
    tg.putImageData(td, 0, 0); g.globalAlpha = .5; g.fillStyle = g.createPattern(t, 'repeat'); g.fillRect(0, 0, W, H);
    return { bands, clear: clear / (W * H), plain, part, paper: c.toDataURL('image/png') };
  }, ['data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'), W, H, crop ? crop.split(',').map(Number) : null]);
  await b.close();
  if (!r) { console.log('PROBLEMS\n  the SVG does not parse'); process.exit(1); }
  fs.mkdirSync(out, { recursive: true });
  for (const [n, u] of [['', r.plain], ['-paper', r.paper], ['-crop', r.part]]) if (u) fs.writeFileSync(path.join(out, key + n + '.png'), Buffer.from(u.split(',')[1], 'base64'));
  const [far, mid, near] = r.bands;
  console.log(`${drawn} drawn elements, ${svg.length >> 10} KB\ntone      light  saturation\n  top     ${far[0]}%    ${far[1]}%   (family 80-88, 10-19)\n  middle  ${mid[0]}%    ${mid[1]}%   (family 65-75, 19-36)\n  bottom  ${near[0]}%    ${near[1]}%   (family 62-76, 22-39)`);
  if (far[0] - near[0] < 8) note.push('the top is not clearly paler than the bottom: little sense of distance');
  if (near[1] <= far[1]) note.push('colour does not build toward the viewer');
  if (Math.max(far[1], mid[1], near[1]) > 48) note.push('colours are stronger than the family: mix in cream');
  if (r.clear > .001) { bad.push(`${(r.clear * 100).toFixed(1)}% of the picture is unpainted`); }
  if (note.length) console.log('LOOK AT\n  ' + note.join('\n  '));
  if (bad.length) console.log('PROBLEMS\n  ' + bad.join('\n  ')); else console.log('ok: ' + path.join(out, key + '.png'));
  process.exit(bad.length ? 1 : 0);
})();
