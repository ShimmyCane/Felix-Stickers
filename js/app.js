/* Felix Stickers V2: play. Peel a sticker off the sheet, carry it on a finger, lay it down, press it flat.
   Classic script, no build. Drawing is in js/stage.js, the table and paper in js/desk.js, the art in js/sets/. */
(function () {
  'use strict';
  var VERSION = '2.0.0';
  var KEYS = { book: 'fs2.book.v1', creations: 'fs2.creations.v1', notes: 'fs2.notes.v1', prefs: 'fs2.prefs.v1' };
  var SETS = window.FS2_SETS || [], Desk = window.FS2Desk, Stage = window.FS2Stage;
  var MAX_UNDO = 50;
  var FREE_AT = .78;      // a sticker comes away once this much of it has been peeled
  var SLOP = 7;           // px a finger may wander and still be a tap
  var REACH = 16;         // px a small finger may miss by
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };

  var stage = null, L = null, dpr = 1, cur = 0, stickers = [], ready = false, loadNo = 0;
  var undo = {}, book = read(KEYS.book, {}), prefs = read(KEYS.prefs, { undo: true, errors: false });
  var hold = null, twist = null, pointers = {}, lastTouched = '', played = false, busy = false;
  var cache = {}, errors = [];

  /* ---------- small things ---------- */
  function read(k, d) { try { var r = localStorage.getItem(k); return r ? JSON.parse(r) : d; } catch (e) { return d; } }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function mix(a, b, t) { return a + (b - a) * t; }
  function turn(x, y, a) { var c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; }
  function norm(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function set() { return SETS[cur]; }
  function toast(t) { var e = $('toast'); e.textContent = t; e.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(function () { e.classList.remove('show'); }, 2200); }
  function report(msg) { errors.push({ t: new Date().toLocaleTimeString(), m: String(msg) }); if (errors.length > 30) errors.shift(); showErrors(); }
  function showErrors() {
    $('errCount').textContent = errors.length; $('errList').textContent = '';
    errors.forEach(function (e) { var li = document.createElement('li'); li.textContent = e.t + ' ' + e.m; $('errList').appendChild(li); });
    var bar = $('errorBar'); bar.hidden = !(prefs.errors && errors.length); if (errors.length) bar.textContent = errors[errors.length - 1].m;
  }
  window.addEventListener('error', function (e) { report(e.message || 'something did not load'); });
  window.addEventListener('unhandledrejection', function (e) { report((e.reason && e.reason.message) || e.reason); });

  /* ---------- where stickers are ----------
     where: 'sheet' | 'page' | 'hand'. On the page, px/py are scene units (0..1200), so they survive a screen turn.
     v is what is drawn now, to is where it is settling. */
  function homeOf(s) { return L.slots[s.art.id] || { x: L.sheet.x + L.sheet.w / 2, y: L.sheet.y + L.sheet.h / 2 }; }
  function ext(s, dir) { return stage.extent(s.art, L.u, dir || s.v.dir); }
  function rest(s, jump) {
    var t = s.to;
    t.lift = 0; t.scale = 1; t.peel = 0; t.shadow = s.where === 'page' ? 1 : 0;
    if (s.where === 'sheet') { var h = homeOf(s); t.x = h.x; t.y = h.y; t.rot = 0; }
    else {
      t.x = L.scene.x + s.px * L.scene.s / 1200; t.y = L.scene.y + s.py * L.scene.s / 1200; t.rot = s.rot;
      if (!s.pressed) { var e = ext(s).len; t.peel = e * .30; t.r = e * .24; }   // laid down, one edge still up
    }
    s.k = 15;
    if (jump) { for (var n in t) s.v[n] = t[n]; } else s.v.rot = t.rot + norm(s.v.rot - t.rot);
    wake();
  }
  function snapshot() {
    return stickers.filter(function (s) { return s.where !== 'sheet'; }).map(function (s) {
      return { id: s.art.id, x: +s.px.toFixed(1), y: +s.py.toFixed(1), rot: +s.rot.toFixed(4), pressed: s.pressed, dir: s.v.dir.map(function (d) { return +d.toFixed(3); }) };
    });
  }
  function restore(items, jump) {
    var order = {};
    (items || []).forEach(function (it, i) { order[it.id] = i + 1; });
    stickers.forEach(function (s) {
      var i = order[s.art.id], it = i && items[i - 1];
      if (it) { s.where = 'page'; s.px = +it.x || 0; s.py = +it.y || 0; s.rot = +it.rot || 0; s.pressed = !!it.pressed; if (it.dir) s.v.dir = it.dir; }
      else { s.where = 'sheet'; s.rot = 0; s.pressed = true; }
      rest(s, jump);
    });
    stickers.sort(function (a, b) { return (order[a.art.id] || 0) - (order[b.art.id] || 0); });
    save();
  }
  function remember(state) { var h = undo[set().key] = undo[set().key] || []; h.push(state); if (h.length > MAX_UNDO) h.shift(); buttons(); }
  function save() {
    if (!ready) return;
    book.at = set().key; (book.sets = book.sets || {})[set().key] = snapshot();
    write(KEYS.book, book); buttons();
  }
  function buttons() {
    var h = undo[set().key] || [];
    $('btnUndo').disabled = !h.length; $('btnUndo').hidden = !prefs.undo;
    $('pagerPos').textContent = (cur + 1) + ' / ' + SETS.length;
  }

  /* ---------- drawing ---------- */
  var raf = 0, last = 0;
  function wake() { if (!raf && ready) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function settle(s, dt) {
    var v = s.v, t = s.to, k = 1 - Math.exp(-dt * (s.k || 15)), moving = false;
    ['x', 'y', 'rot', 'lift', 'scale', 'peel', 'r', 'shadow'].forEach(function (n) {
      var d = t[n] - v[n], tiny = n === 'rot' || n === 'scale' || n === 'shadow' ? .0008 : .12;
      if (Math.abs(d) < tiny) v[n] = t[n]; else { v[n] += d * k; moving = true; }
    });
    return moving;
  }
  /* Stickers at rest are kept on a still canvas under the live one, so a moving sticker is the only thing drawn
     each frame. The still layer holds everything below the lowest sticker that is moving. */
  var stillKey = '';
  function order() {
    var h = hold && hold.s, all = stickers.filter(function (s) { return s !== h && s.where === 'sheet'; }).concat(stickers.filter(function (s) { return s !== h && s.where !== 'sheet'; }));
    return h ? all.concat(h) : all;
  }
  function backings() { var tint = set().tintRgb; stickers.forEach(function (s) { var h = homeOf(s); stage.backing(s.art, L.u, h.x, h.y, tint); }); }
  function show(list) { list.forEach(function (s) { stage.sticker(s.art, L.u, s.v); }); }
  function drawAll() { stage.begin(); backings(); show(order()); }       // the whole picture in one go, for reading back
  function draw() {
    var all = order(), n = 0, c = $('still');
    while (n < all.length && !all[n].moving && !(hold && hold.s === all[n])) n++;
    var under = all.slice(0, n), key = L.u + set().key + under.map(function (s) { var v = s.v; return [s.art.id, v.x, v.y, v.rot, v.peel, v.shadow].join(); }).join('|');
    if (key !== stillKey || c.width !== stage.canvas.width || c.height !== stage.canvas.height) {
      stillKey = key; c.width = stage.canvas.width; c.height = stage.canvas.height;
      stage.begin(); backings(); show(under); c.getContext('2d').drawImage(stage.canvas, 0, 0);
    }
    stage.begin(); show(all.slice(n));
  }
  function frame(now) {
    raf = 0; if (!ready) return;
    var dt = Math.min(.05, Math.max(.001, (now - last) / 1000)), moving = false; last = now;
    stickers.forEach(function (s) { s.moving = settle(s, dt); if (s.moving) moving = true; });
    draw();
    if (moving) raf = requestAnimationFrame(frame);
  }

  /* ---------- finding the sticker under a finger ---------- */
  function depth(s, x, y) {    // 0 = on it, otherwise px to its outline
    var p = turn(x - s.v.x, y - s.v.y, -s.v.rot), a = s.art, ux = p[0] / L.u, uy = p[1] / L.u;
    var gx = Math.floor((ux / a.fw + .5) * a.lw), gy = Math.floor((uy / a.fh + .5) * a.lh);
    if (gx >= 0 && gy >= 0 && gx < a.lw && gy < a.lh && a.hit[gy * a.lw + gx]) return 0;
    var best = 1e9; for (var i = 0; i < a.outline.length; i += 2) best = Math.min(best, Math.hypot(a.outline[i] - ux, a.outline[i + 1] - uy));
    return best * L.u;
  }
  function pick(x, y) {
    var top = null, near = null, nd = REACH, i;
    for (i = stickers.length - 1; i >= 0; i--) {
      var s = stickers[i], d = depth(s, x, y);
      if (d === 0 && (!top || (top.where === 'sheet' && s.where === 'page'))) top = s;
      if (d < nd) { nd = d; near = s; }
    }
    return top || near;
  }

  /* ---------- the feel ---------- */
  function grab(e, s) {
    var local = turn(e.x - s.v.x, e.y - s.v.y, -s.v.rot);
    hold = { s: s, id: e.id, x0: e.x, y0: e.y, x: e.x, y: e.y, stage: 'down', before: snapshot(), local: local, loose: s.where === 'page' && !s.pressed, dir: null };
    lastTouched = s.art.id;
    if (!hold.loose) { s.to.scale = .985; s.k = 30; wake(); }   // it gives a little under the finger
  }

  // the edge behind the finger lifts first; the roll then runs along under the finger
  function peel(x, y) {
    var h = hold, s = h.s, dx = x - h.x0, dy = y - h.y0, d = Math.hypot(dx, dy);
    var ld = turn(dx / (d || 1), dy / (d || 1), -s.v.rot);
    if (!h.dir) h.dir = ld;
    else { var f = d < 26 ? .5 : .10; h.dir = [mix(h.dir[0], ld[0], f), mix(h.dir[1], ld[1], f)]; var n = Math.hypot(h.dir[0], h.dir[1]) || 1; h.dir = n < .2 ? ld : [h.dir[0] / n, h.dir[1] / n]; }
    var e = ext(s, h.dir), wd = turn(h.dir[0], h.dir[1], s.v.rot), pull = Math.max(0, dx * wd[0] + dy * wd[1] - SLOP * .6);
    var from = Math.max(0, h.local[0] * h.dir[0] + h.local[1] * h.dir[1] - e.min);     // finger's distance from the lifting edge
    var up = pull + from * (1 - Math.exp(-pull / (from * .55 + 6)));
    var part = clamp(up / e.len, 0, 1);
    s.v.dir = h.dir;
    s.to.peel = up; s.to.r = mix(Math.max(5, e.len * .07), e.len * .15, part); s.to.scale = 1; s.to.lift = 0; s.k = 38;
    if (s.where === 'sheet') s.to.shadow = 0;
    if (part >= FREE_AT) free(x, y);
    wake();
  }

  function free(x, y) {
    var h = hold, s = h.s, e;
    if (h.loose && h.dir === null) { var ld = turn(x - h.x0, y - h.y0, -s.v.rot), n = Math.hypot(ld[0], ld[1]) || 1; h.dir = s.v.dir; if (s.v.peel < 1) h.dir = s.v.dir = [ld[0] / n, ld[1] / n]; }
    h.stage = 'hand'; s.where = 'hand'; s.pressed = false; played = true;
    stickers.splice(stickers.indexOf(s), 1); stickers.push(s);
    e = ext(s).len; s.to.peel = e * .52; s.to.r = e * .52; s.to.lift = 24; s.to.shadow = 1; s.to.scale = 1.03; s.k = 17;
    s.to.rot = s.v.rot;
    if (navigator.vibrate) try { navigator.vibrate(8); } catch (_) { /* not allowed */ }
    carry(x, y, 0, 0);
  }

  function carry(x, y, dx, dy) {
    var h = hold, s = h.s, a = turn(-h.local[0], -h.local[1], s.to.rot);
    // slid by its rim, a loose sticker swings round to trail the finger, as it does on a table
    if (h.loose && !twist && (dx || dy)) {
      var arm = Math.hypot(a[0], a[1]), reach = ext(s).len / 2, w = clamp((arm / reach - .45) / .4, 0, 1);
      if (w > 0) { var da = (a[0] * -dy - a[1] * -dx) / (arm * arm) * w * .85; s.to.rot += da; a = turn(-h.local[0], -h.local[1], s.to.rot); }
    }
    s.to.x = x + a[0]; s.to.y = y + a[1];
    s.k = 26;
    var e = ext(s).len, speed = Math.min(1, Math.hypot(dx, dy) / 22);
    s.to.peel = e * (.50 + .12 * speed); s.to.r = e * (.52 - .10 * speed);     // the free edge flutters when it moves
    wake();
  }

  function drop() {
    var h = hold, s = h.s; hold = null; twist = null;
    var k = L.scene.s / 1200, x = (s.to.x - L.scene.x) / k, y = (s.to.y - L.scene.y) / k, over = L.shared ? 25 : 90;
    if (x > -over && y > -over && x < 1200 + over && y < 1200 + over) {
      s.where = 'page'; s.px = clamp(x, 0, 1200); s.py = clamp(y, 0, 1200); s.rot = norm(s.to.rot); s.pressed = false;
    } else { s.where = 'sheet'; s.pressed = true; s.rot = 0; }       // anywhere else, it goes back to its place on the sheet
    remember(h.before); rest(s); save();
  }

  function tap(s) {
    if (s.where === 'page' && !s.pressed) {
      remember(snapshot()); s.pressed = true; rest(s); s.k = 11; s.v.scale = .955; save();
      if (navigator.vibrate) try { navigator.vibrate(14); } catch (_) { /* not allowed */ }
    } else cornerUp(s);
  }
  // shows that a stuck sticker can be peeled: one edge lifts and lies down again
  function cornerUp(s) {
    if (s.v.peel > 2) return;
    var d = s.where === 'sheet' ? [.71, -.71] : s.v.dir; s.v.dir = d;
    var e = ext(s).len; s.v.r = s.to.r = e * .13; s.to.peel = e * .24; s.to.scale = 1; s.k = 12; wake();
    setTimeout(function () { if (!(hold && hold.s === s) && s.where !== 'hand' && s.to.peel === e * .24) { rest(s); s.k = 9; } }, 330);
  }

  /* ---------- fingers ---------- */
  function at(e) { var b = $('gl').getBoundingClientRect(); return { id: e.pointerId, x: e.clientX - b.left, y: e.clientY - b.top }; }
  function angle(a, b) { return Math.atan2(b.y - a.y, b.x - a.x); }

  function down(e) {
    if (!ready || busy || (e.pointerType === 'mouse' && e.button)) return;
    e.preventDefault();
    var p = at(e); pointers[p.id] = p;
    try { $('desk').setPointerCapture(p.id); } catch (_) { /* pointer already gone */ }
    if (!hold) { var s = pick(p.x, p.y); if (s) grab(p, s); return; }
    if (!twist && p.id !== hold.id) {
      if (hold.stage === 'down' && hold.s.where === 'page' && hold.loose) free(hold.x, hold.y);
      twist = { id: p.id, a: angle({ x: hold.x, y: hold.y }, p) };
    }
  }
  function move(e) {
    if (!pointers[e.pointerId]) return;
    var p = at(e), h = hold; pointers[p.id] = p;
    if (!h) return;
    if (p.id === h.id) {
      var dx = p.x - h.x, dy = p.y - h.y; h.x = p.x; h.y = p.y;
      if (h.stage === 'down' && Math.hypot(p.x - h.x0, p.y - h.y0) > SLOP) { if (h.loose) free(p.x, p.y); else h.stage = 'peel'; }
      if (h.stage === 'peel') peel(p.x, p.y); else if (h.stage === 'hand') carry(p.x, p.y, dx, dy);
    }
    if (twist && (p.id === twist.id || p.id === h.id) && pointers[twist.id]) {
      var a = angle({ x: h.x, y: h.y }, pointers[twist.id]), da = norm(a - twist.a); twist.a = a;
      if (h.stage === 'hand') { h.s.to.rot += da; carry(h.x, h.y, 0, 0); }
    }
  }
  function up(e) {
    if (!pointers[e.pointerId]) return;
    delete pointers[e.pointerId];
    if (twist && e.pointerId === twist.id) { twist = null; return; }
    if (!hold || e.pointerId !== hold.id) return;
    var h = hold, s = h.s;
    if (h.stage === 'hand') return drop();
    hold = null; twist = null;
    rest(s);                                  // not peeled far enough: it lies back down
    if (h.stage === 'down' && e.type === 'pointerup') tap(s);
  }
  function wheel(e) {
    e.preventDefault(); if (!ready || busy) return;
    var d = clamp(e.deltaY, -60, 60) * .004;
    if (hold && hold.stage === 'hand') { hold.s.to.rot += d; carry(hold.x, hold.y, 0, 0); return; }
    if (hold) return;
    var p = at({ pointerId: 0, clientX: e.clientX, clientY: e.clientY }), s = pick(p.x, p.y);
    if (s && s.where === 'page' && !s.pressed) {
      if (wheel.s !== s || performance.now() - wheel.t > 600) remember(snapshot());
      wheel.s = s; wheel.t = performance.now(); s.rot += d; rest(s); save();
    }
  }

  /* ---------- a sheet and its page ---------- */
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  function measure() {
    var b = $('stage').getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
    L = Desk.layout(b.width, b.height, set().stickers);
    stage.resize(b.width, b.height, dpr);
  }
  function prepare(i) {
    var st = SETS[i]; st.tintRgb = rgb(st.sheetTint).map(function (c) { return mix(c, .86, .4) * .935; });
    var need = L.u * dpr, c = cache[st.key];
    if (c && c.need >= need * .8) return Promise.resolve(c);
    if (c) c.arts.forEach(function (a) { stage.gl.deleteTexture(a.art); stage.gl.deleteTexture(a.data); });
    delete cache[st.key];
    var arts = [], chain = Promise.resolve();
    st.stickers.forEach(function (d) { chain = chain.then(function () { return stage.make(d, need * 1.1); }).then(function (a) { arts.push(a); }); });
    return chain.then(function () { return Stage.loadSvg(st.scene, 1200, 1200, 1200 * Math.max(1, need), 1200 * Math.max(1, need)); })
      .then(function (scene) { return (cache[st.key] = { need: need, arts: arts, scene: scene }); });
  }
  function paint(c) { var b = $('stage').getBoundingClientRect(); Desk.table($('table'), b.width, b.height, dpr); Desk.paper($('paper'), L, set(), c.scene, dpr); }
  function open(i, items) {
    var no = ++loadNo; cur = (i + SETS.length) % SETS.length; ready = false; hold = twist = null; pointers = {};
    measure();
    return prepare(cur).then(function (c) {
      if (no !== loadNo) return;
      var keep = {}; stickers.forEach(function (s) { keep[s.art.id] = s.v.dir; });
      stickers = c.arts.map(function (a) { return { art: a, where: 'sheet', px: 0, py: 0, rot: 0, pressed: true, k: 15,
        v: { x: 0, y: 0, rot: 0, lift: 0, scale: 1, peel: 0, r: 10, shadow: 0, dir: keep[a.id] || [.71, -.71] }, to: { r: 10 } }; });
      paint(c); ready = true; stillKey = '';
      restore(items || (book.sets || {})[set().key] || [], true);
      document.title = 'Felix Stickers – ' + set().name; $('stage').setAttribute('aria-label', set().name + ', sticker book page and sticker sheet');
      draw();
    });
  }
  function leaf(step) {
    if (busy || SETS.length < 2) return; if (hold) return toast('Put the sticker down first');
    var d = $('desk'), w = calm ? 0 : 1; busy = true;
    d.style.transition = w ? 'transform .32s cubic-bezier(.5,0,.9,.5)' : 'none'; d.style.transform = 'translateX(' + (-step * 104 * w) + '%)';
    setTimeout(function () {
      open(cur + step).then(function () {
        d.style.transition = 'none'; d.style.transform = 'translateX(' + (step * 104 * w) + '%)'; d.getBoundingClientRect();
        d.style.transition = w ? 'transform .45s cubic-bezier(.1,.6,.2,1)' : 'none'; d.style.transform = '';
        busy = false;
      }).catch(function (e) { busy = false; d.style.transform = ''; report(e.message); });
    }, w ? 330 : 0);
  }
  function relayout() {
    if (!stage || !stickers.length) return;
    var b = $('stage').getBoundingClientRect(); if (L && Math.abs(b.width - L.W) < 1 && Math.abs(b.height - L.H) < 1) return;
    if (hold && hold.stage === 'hand') drop();
    if (busy) return void setTimeout(relayout, 400);
    open(cur, ready ? snapshot() : null).catch(function (e) { report(e.message); });
  }

  /* ---------- creations, notes, family ---------- */
  function picture() {
    var c = Stage.mk(360, 360), g = c.getContext('2d'), s = L.scene; drawAll();
    [$('paper'), $('gl')].forEach(function (cv) { g.drawImage(cv, s.x * dpr, s.y * dpr, s.s * dpr, s.s * dpr, 0, 0, 360, 360); });
    draw(); return c.toDataURL('image/jpeg', .8);
  }
  function saveCreation() {
    if (!ready || hold) return;
    var items = snapshot(); if (!items.length) return toast('Stick something on the page first');
    var list = read(KEYS.creations, []), c = { id: uid(), sheetId: 'v2:' + set().key, sheetName: set().name, version: VERSION, savedAt: new Date().toISOString(), items: items };
    list.unshift(Object.assign({ thumb: picture() }, c));
    if (!write(KEYS.creations, list)) return toast('This device has no room to save');
    toast('Saved in My Creations');
    if (window.FSFamily && FSFamily.signedIn()) FSFamily.saveCreation(c).catch(function (e) { report('Family copy: ' + e.message); toast('Saved here, but not to the family'); });
  }
  function showCreations() {
    var ul = $('creationList'), list = read(KEYS.creations, []); ul.textContent = '';
    if (!list.length) { var li0 = document.createElement('li'); li0.textContent = 'Nothing saved yet. Press Save when you like your page.'; ul.appendChild(li0); }
    list.forEach(function (c) {
      var li = document.createElement('li'), img = document.createElement('img'), box = document.createElement('div'), t = document.createElement('strong'), m = document.createElement('div'), row = document.createElement('div');
      img.src = c.thumb || ''; img.alt = ''; t.textContent = c.sheetName; m.className = 'meta'; m.textContent = new Date(c.savedAt).toLocaleString(); row.className = 'row';
      var i = SETS.findIndex(function (s) { return 'v2:' + s.key === c.sheetId; });
      var op = document.createElement('button'), del = document.createElement('button'); op.className = del.className = 'btn small'; op.textContent = 'Open'; del.textContent = 'Delete';
      op.disabled = i < 0;
      op.onclick = function () {
        $('mine').hidden = true; if (busy) return;
        var k = SETS[i].key, before = i === cur ? snapshot() : (book.sets || {})[k] || [];
        open(i, c.items).then(function () { remember(before); }).catch(function (e) { report(e.message); });
      };
      del.onclick = function () { if (del.dataset.sure) { write(KEYS.creations, read(KEYS.creations, []).filter(function (x) { return x.id !== c.id; })); showCreations(); } else { del.dataset.sure = 1; del.textContent = 'Really delete?'; } };
      row.appendChild(op); row.appendChild(del); box.appendChild(t); box.appendChild(m); box.appendChild(row); li.appendChild(img); li.appendChild(box); ul.appendChild(li);
    });
    $('mine').hidden = false;
  }
  function showNotes() { var ul = $('noteList'); ul.textContent = ''; read(KEYS.notes, []).forEach(function (n) { var li = document.createElement('li'); li.textContent = n.text; var m = document.createElement('div'); m.className = 'meta'; m.textContent = [n.label, n.version, new Date(n.noted_at).toLocaleString()].filter(Boolean).join(' · '); li.appendChild(m); ul.appendChild(li); }); }
  function saveNote() {
    var text = $('noteText').value.trim(); if (!text) return;
    var s = stickers.filter(function (x) { return x.art.id === lastTouched; })[0], list = read(KEYS.notes, []);
    var n = { id: uid(), text: text, sheetId: 'v2:' + set().key, item: lastTouched, label: s ? s.art.label : set().name, version: VERSION, noted_at: new Date().toISOString() };
    list.unshift(n); if (!write(KEYS.notes, list)) return toast('This device has no room to save');
    $('noteText').value = ''; showNotes(); toast('Note saved');
    if (window.FSFamily && FSFamily.signedIn()) FSFamily.saveNote(n).catch(function (e) { report('Family copy: ' + e.message); });
  }
  function family() {
    var F = window.FSFamily; if (!F) return;
    $('famSignedOut').hidden = F.signedIn(); $('btnFamOut').hidden = !F.signedIn();
    F.check().then(function (r) { $('famStatus').textContent = r.text; });
  }

  /* ---------- buttons ---------- */
  function wire() {
    var d = $('desk');
    d.addEventListener('pointerdown', down); d.addEventListener('pointermove', move);
    d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up);
    d.addEventListener('wheel', wheel, { passive: false });
    // the page owns every gesture: no zoom, no scroll, no long-press menu
    ['gesturestart', 'gesturechange', 'gestureend', 'dblclick', 'contextmenu'].forEach(function (n) { document.addEventListener(n, function (e) { if (!e.target.closest || !e.target.closest('input,textarea')) e.preventDefault(); }, { passive: false }); });
    document.addEventListener('touchmove', function (e) { if (!e.target.closest('.allow-scroll')) e.preventDefault(); }, { passive: false });
    $('btnUndo').onclick = function () { var h = undo[set().key] || []; if (!ready || hold || !h.length) return; restore(h.pop()); };
    $('btnPrev').onclick = function () { leaf(-1); }; $('btnNext').onclick = function () { leaf(1); };
    $('btnSave').onclick = saveCreation; $('btnMy').onclick = showCreations;
    $('btnMineClose').onclick = function () { $('mine').hidden = true; };
    $('gear').onclick = function () { var b = $('btnReset'); b.textContent = 'Put every sticker back'; delete b.dataset.sure; showNotes(); showErrors(); family(); $('drawer').hidden = false; };
    $('btnClose').onclick = function () { $('drawer').hidden = true; };
    ['drawer', 'mine'].forEach(function (id) { $(id).addEventListener('click', function (e) { if (e.target === this) this.hidden = true; }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('drawer').hidden = $('mine').hidden = true; });
    $('btnReset').onclick = function () {
      if (!this.dataset.sure) { this.dataset.sure = 1; this.textContent = 'Are you sure? Tap again'; return; }
      $('drawer').hidden = true; if (snapshot().length) { remember(snapshot()); restore([]); }
    };
    $('btnNote').onclick = saveNote;
    $('tgUndo').checked = prefs.undo; $('tgErrors').checked = prefs.errors;
    $('tgUndo').onchange = function () { prefs.undo = this.checked; write(KEYS.prefs, prefs); buttons(); };
    $('tgErrors').onchange = function () { prefs.errors = this.checked; write(KEYS.prefs, prefs); showErrors(); };
    $('errorBar').onclick = function () { this.hidden = true; };
    $('btnFamIn').onclick = function () { FSFamily.signIn($('famEmail').value.trim(), $('famPass').value).then(function () { $('famPass').value = ''; family(); toast('Signed in'); }, function (e) { $('famStatus').textContent = e.message; }); };
    $('btnFamOut').onclick = function () { FSFamily.signOut(); family(); };
    $('ver').textContent = VERSION;
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(relayout, 160); });
    $('gl').addEventListener('webglcontextlost', function (e) { e.preventDefault(); ready = false; });
    $('gl').addEventListener('webglcontextrestored', function () { cache = {}; stillKey = ''; stage.init(); open(cur).catch(function (e) { report(e.message); }); });
    // until the first peel, now and then a corner lifts by itself
    if (!calm) setInterval(function () {
      if (played || hold || !ready || busy || document.hidden || !$('drawer').hidden || !$('mine').hidden) return;
      var on = stickers.filter(function (s) { return s.where === 'sheet'; }); if (on.length) cornerUp(on[Math.floor(Math.random() * on.length)]);
    }, 4200);
  }

  function start() {
    if (!SETS.length) throw new Error('No sticker sheets were found.');
    stage = new Stage($('gl')); wire();
    var want = book.at; try { want = new URLSearchParams(location.search).get('sheet') || want; } catch (e) { /* old address bar */ }
    cur = Math.max(0, SETS.findIndex(function (s) { return s.key === want; }));
    var font = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('700 20px Quicksand'), new Promise(function (r) { setTimeout(r, 900); })]).catch(function () { }) : Promise.resolve();
    return font.then(function () { return open(cur); });
  }
  function failed(e) { report(e.message); $('oops').textContent = e.message; $('oops').hidden = false; }
  try { start().catch(failed); } catch (e) { failed(e); }

  // read-only view for tools/play_test.js
  window.FS2 = {
    // share of a sticker's middle that is really painted, read back from the drawing
    painted: function (id) { drawAll(); var s = stickers.filter(function (q) { return q.art.id === id; })[0], g = stage.gl, n = 12, px = new Uint8Array(n * n * 4), c = 0;
      g.readPixels(Math.round(s.v.x * dpr) - n / 2, stage.canvas.height - Math.round(s.v.y * dpr) - n / 2, n, n, g.RGBA, g.UNSIGNED_BYTE, px);
      for (var i = 3; i < px.length; i += 4) if (px[i] > 200) c++; draw(); return c / (n * n); },
    view: function () { return { ready: ready && !busy, moving: !!raf, set: set().key, sets: SETS.length, scene: L.scene, unit: L.u, undo: (undo[set().key] || []).length,
    stickers: stickers.map(function (s) { return { id: s.art.id, where: s.where, pressed: s.pressed, x: s.v.x, y: s.v.y, rot: s.v.rot, peel: s.v.peel, w: s.art.w * L.u, h: s.art.h * L.u }; }) }; } };
})();
