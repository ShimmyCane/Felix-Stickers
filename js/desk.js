/* Felix Stickers V2: everything that lies still. The wooden table, the sticker book page and the printed sheet,
   painted once per layout on two plain canvases. Also works out where it all goes. */
(function () {
  'use strict';
  var mk = window.FS2Stage.mk, BORDER = window.FS2Stage.BORDER;

  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  /* ---------- layout ----------
     Stickers keep one true size, on the sheet and on the page. So: the biggest page that still leaves a sheet
     all the stickers fit on. */
  function pack(defs, u, w, h, gap) {
    var list = defs.map(function (d) { return { id: d.id, w: (d.w + BORDER * 2) * u, h: (d.h + BORDER * 2) * u }; });
    list.sort(function (a, b) { return b.h - a.h; });
    var rows = [];
    list.forEach(function (it) {
      var row = rows.filter(function (r) { return r.w + gap + it.w <= w; })[0];
      if (!row) { if (it.w > w) rows.bad = true; row = { w: -gap, h: it.h, items: [] }; rows.push(row); }
      row.items.push(it); row.w += gap + it.w;
    });
    var need = rows.reduce(function (s, r) { return s + r.h; }, 0) + gap * (rows.length - 1);
    if (rows.bad || need > h) return null;
    var vgap = Math.min((h - need) / (rows.length + 1), gap * 3.4), y = (h - need - vgap * (rows.length - 1)) / 2, slots = {};
    rows.forEach(function (r, i) {
      var space = (w - r.w + gap * (r.items.length - 1)) / (r.items.length + 1), x = 0;
      var items = i % 2 ? r.items.slice().reverse() : r.items;
      if (r.items.length === 1) space = (w - r.items[0].w) / 2;
      items.forEach(function (it) { x += space; slots[it.id] = { x: x + it.w / 2, y: y + r.h / 2 }; x += it.w; });
      y += r.h + gap + vgap;
    });
    return slots;
  }

  /* On a phone there is one page, shared: the scene is printed on it and the stickers sit in the paper around it.
     The scene is as big as it can be while every sticker keeps a size a small finger can take. */
  function shared(W, H, defs) {
    var m = 6, coil = 11, pad = 7, tall = H > W, page = { x: m, y: m + coil, w: W - m * 2, h: H - m * 2 - coil }, slots, S, u, box, k;
    for (k = tall ? 1.12 : 1.8; k > .5 && !slots; k -= .06) {        // stickers a touch bigger against the scene than on an iPad, if they fit
      for (S = Math.min(tall ? page.w - pad * 2 : page.w * .62, page.h - pad * 2); S > Math.min(W, H) * .74; S -= 3) {
        u = S / 1200 * k;
        box = tall ? { x: page.x + pad, y: page.y + pad * 2 + S, w: page.w - pad * 2, h: page.h - pad * 3 - S } : { x: page.x + pad, y: page.y + pad, w: page.w - pad * 3 - S, h: page.h - pad * 2 };
        slots = pack(defs, u, box.w, box.h, 4); if (slots) break;
      }
    }
    if (!slots) slots = {};
    var out = { W: W, H: H, shared: true, page: page, sheet: box, head: 0, coil: coil, u: u, slots: {},
      scene: tall ? { x: (W - S) / 2, y: page.y + pad, s: S } : { x: page.x + page.w - pad - S, y: page.y + (page.h - S) / 2, s: S } };
    Object.keys(slots).forEach(function (id) { out.slots[id] = { x: box.x + slots[id].x, y: box.y + slots[id].y }; });
    return out;
  }

  function layout(W, H, defs) {
    if (Math.min(W, H) < 520) return shared(W, H, defs);
    var m = Math.max(10, Math.min(W, H) * .024), coil = Math.max(12, Math.min(W, H) * .026), wide = W > H * 1.02;
    var head = 44, gap = 11;
    var S = wide ? Math.min(H - m * 2 - coil, W * .7) : Math.min(W - m * 2, H * .72), sheet, slots;
    for (; S > 120; S -= 4) {
      sheet = wide ? { w: Math.min(W - S - m * 3, S * .95), h: H - m * 2 } : { w: W - m * 2, h: H - S - m * 3 - coil };
      var pad = 14;
      if (sheet.w < 60 || sheet.h < 60) continue;
      slots = pack(defs, S * .956 / 1200, sheet.w - pad * 2, sheet.h - pad * 2 - head, gap);
      if (slots) break;
    }
    if (!slots) slots = {};
    var page;
    if (wide) {
      var x0 = (W - S - sheet.w - m) / 2;
      sheet.x = x0; sheet.y = m; page = { x: x0 + sheet.w + m, y: (H - S + coil) / 2, s: S };
    } else { page = { x: (W - S) / 2, y: m + coil, s: S }; sheet.x = m; sheet.y = page.y + S + m; }
    var inset = S * .022;
    var out = { W: W, H: H, page: { x: page.x, y: page.y, w: page.s, h: page.s }, sheet: sheet, head: head, coil: coil, scene: { x: page.x + inset, y: page.y + inset, s: S - inset * 2 }, slots: {} };
    out.u = out.scene.s / 1200;
    Object.keys(slots).forEach(function (id) { out.slots[id] = { x: sheet.x + 14 + slots[id].x, y: sheet.y + head + 14 + slots[id].y }; });
    return out;
  }

  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function shadow(c, blur, x, y, a, dpr) { c.shadowColor = 'rgba(45,28,14,' + a + ')'; c.shadowBlur = blur * dpr; c.shadowOffsetX = x * dpr; c.shadowOffsetY = y * dpr; }
  function noShadow(c) { c.shadowColor = 'transparent'; c.shadowBlur = c.shadowOffsetX = c.shadowOffsetY = 0; }

  /* a pale oak table, planks running left to right */
  function table(cv, W, H, dpr) {
    cv.width = W * dpr; cv.height = H * dpr;
    var c = cv.getContext('2d'), R = rng(77), ph = Math.max(110, Math.min(W, H) * .2), y = -ph * .4, i;
    c.scale(dpr, dpr);
    while (y < H) {
      var base = 0.5 + R() * .5;
      c.fillStyle = 'rgb(' + [204 - base * 16, 164 - base * 18, 118 - base * 19].map(Math.round).join() + ')';
      c.fillRect(0, y, W, ph);
      c.save(); c.beginPath(); c.rect(0, y, W, ph); c.clip();
      var kx = R() * W, ky = y + ph * (.25 + R() * .5), knot = R() > .45;
      for (i = 0; i < ph / 1.7; i++) {
        var gy = y + i * 1.7 + R() * 2, amp = 2 + R() * 3, f = .003 + R() * .002, p = R() * 7;
        c.strokeStyle = R() > .3 ? 'rgba(116,74,38,' + (.03 + R() * .10) + ')' : 'rgba(255,232,196,' + (.05 + R() * .10) + ')';
        c.lineWidth = .5 + R() * 1.1; c.beginPath();
        for (var x = 0; x <= W + 14; x += 14) {
          var bend = 0;
          if (knot) { var dx = (x - kx) / 70, dy = gy - ky; bend = Math.exp(-dx * dx) * (dy > 0 ? 1 : -1) * 13 * Math.exp(-Math.abs(dy) / 26); }
          c.lineTo(x, gy + Math.sin(x * f + p * .15 + y) * amp + bend);
        }
        c.stroke();
      }
      if (knot) { var g = c.createRadialGradient(kx, ky, 1, kx, ky, 11); g.addColorStop(0, 'rgba(84,48,22,.75)'); g.addColorStop(.55, 'rgba(120,74,38,.45)'); g.addColorStop(1, 'rgba(120,74,38,0)');
        c.fillStyle = g; c.save(); c.translate(kx, ky); c.scale(1.7, .8); c.translate(-kx, -ky); c.fillRect(kx - 14, ky - 14, 28, 28); c.restore(); }
      c.restore();
      c.fillStyle = 'rgba(70,40,18,.5)'; c.fillRect(0, y + ph - 1.2, W, 1.4);
      c.fillStyle = 'rgba(255,236,205,.35)'; c.fillRect(0, y + ph + .2, W, 1);
      y += ph;
    }
    var l = c.createRadialGradient(W * .2, H * .05, 0, W * .2, H * .05, Math.hypot(W, H));
    l.addColorStop(0, 'rgba(255,246,222,.34)'); l.addColorStop(.45, 'rgba(255,240,214,0)'); l.addColorStop(1, 'rgba(58,32,12,.34)');
    c.fillStyle = l; c.fillRect(0, 0, W, H);
  }

  var grainCv = null;
  function grain(c, x, y, w, h, a) {
    if (!grainCv) {
      grainCv = mk(160, 160); var g = grainCv.getContext('2d'), d = g.createImageData(160, 160), R = rng(5);
      for (var i = 0; i < d.data.length; i += 4) { var v = R() > .5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = R() * 26; }
      g.putImageData(d, 0, 0);
    }
    c.save(); c.globalAlpha = a; c.fillStyle = c.createPattern(grainCv, 'repeat'); c.fillRect(x, y, w, h); c.restore();
  }

  /* the wire-bound sticker book and the loose sticker sheet beside it */
  function paper(cv, L, set, scene, dpr) {
    cv.width = L.W * dpr; cv.height = L.H * dpr;
    var c = cv.getContext('2d'), P = L.page, i; c.scale(dpr, dpr);
    // cover board, then a few pages, each showing a sliver
    c.save(); shadow(c, 26, 7, 13, .45, dpr); c.fillStyle = '#7c5a3c'; rr(c, P.x - 4, P.y - 3, P.w + 8, P.h + 9, 7); c.fill(); c.restore();
    for (i = 3; i >= 0; i--) {
      c.save(); shadow(c, 2, .4, .8, .3, dpr); c.fillStyle = i ? ['#f3ecdc', '#efe7d5', '#e9e0cc'][i - 1] : '#fbf8f0';
      rr(c, P.x + i * .9, P.y + i * 1.3, P.w, P.h, 4); c.fill(); c.restore();
    }
    if (L.shared) { c.save(); rr(c, P.x, P.y, P.w, P.h, 4); c.clip(); c.fillStyle = set.sheetTint; c.fillRect(P.x, P.y, P.w, P.h); c.restore(); }
    c.save(); rr(c, L.scene.x, L.scene.y, L.scene.s, L.scene.s, 2); c.clip();
    c.drawImage(scene, L.scene.x, L.scene.y, L.scene.s, L.scene.s);
    c.fillStyle = 'rgba(255,250,238,.10)'; c.fillRect(P.x, P.y, P.w, P.h); c.restore();
    grain(c, P.x, P.y, P.w, P.h, .34);
    var g = c.createLinearGradient(0, P.y, 0, P.y + P.w * .12); g.addColorStop(0, 'rgba(60,40,20,.20)'); g.addColorStop(1, 'rgba(60,40,20,0)');
    c.fillStyle = g; c.fillRect(P.x, P.y, P.w, P.w * .12);
    // wire binding
    var n = Math.round(P.w / (L.coil * 1.9)), step = P.w / n, r = L.coil * .17;
    for (i = 0; i < n; i++) {
      var cx = P.x + step * (i + .5), hy = P.y + L.coil * .42;
      c.fillStyle = 'rgba(48,32,20,.85)'; c.beginPath(); c.arc(cx, hy, r * 1.25, 0, 7); c.fill();
      [-1, 1].forEach(function (s) {
        var x = cx + s * r * .8; c.lineCap = 'round';
        c.save(); shadow(c, 3, 2, 3, .5, dpr); c.strokeStyle = '#7d838a'; c.lineWidth = r * .95;
        c.beginPath(); c.moveTo(x, hy); c.bezierCurveTo(x, hy - L.coil * 1.5, x + s * .5, P.y - L.coil * .95, x + 1.5, P.y - 1); c.stroke(); c.restore();
        c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = r * .28;
        c.beginPath(); c.moveTo(x - r * .15, hy - 1); c.bezierCurveTo(x - r * .15, hy - L.coil * 1.45, x, P.y - L.coil * .95, x + 1, P.y - 3); c.stroke();
      });
    }
    if (L.shared) return;
    // the sheet: glossy printed stock with rounded corners and a hang hole
    var s = L.sheet;
    c.save(); shadow(c, 13, 4, 7, .42, dpr); c.fillStyle = set.sheetTint; rr(c, s.x, s.y, s.w, s.h, 11); c.fill(); c.restore();
    c.save(); rr(c, s.x, s.y, s.w, s.h, 11); c.clip();
    c.strokeStyle = 'rgba(255,255,255,.38)'; c.lineWidth = 7;
    for (i = -s.h; i < s.w; i += 24) { c.beginPath(); c.moveTo(s.x + i, s.y + s.h); c.lineTo(s.x + i + s.h, s.y); c.stroke(); }
    c.fillStyle = set.sheetInk; c.fillRect(s.x, s.y, s.w, L.head);
    var sh = c.createLinearGradient(s.x, s.y, s.x + s.w, s.y + s.h);
    sh.addColorStop(0, 'rgba(255,255,255,.34)'); sh.addColorStop(.32, 'rgba(255,255,255,0)'); sh.addColorStop(.6, 'rgba(255,255,255,.16)'); sh.addColorStop(.72, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(60,40,20,.10)');
    c.fillStyle = sh; c.fillRect(s.x, s.y, s.w, s.h); c.restore();
    c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 1; rr(c, s.x + .5, s.y + .5, s.w - 1, s.h - 1, 11); c.stroke();
    var hw = 20, hh = 6, hx = s.x + s.w - 40, hy2 = s.y + L.head / 2;
    c.fillStyle = '#fff'; c.textBaseline = 'middle';
    var fs = 21, room = s.w - 92;
    do { c.font = '700 ' + fs + 'px Quicksand, system-ui, sans-serif'; fs -= .5; } while (c.measureText(set.name).width > room && fs > 9);
    c.fillText(set.name, s.x + 18, hy2 + 1);
    c.save(); c.globalCompositeOperation = 'destination-out'; rr(c, hx - hw, hy2 - hh, hw * 2, hh * 2, hh); c.fill(); c.restore();
    c.save(); rr(c, hx - hw, hy2 - hh, hw * 2, hh * 2, hh); c.clip(); shadow(c, 4, 1, 3, .7, dpr); c.strokeStyle = 'rgba(40,24,10,.5)'; c.lineWidth = 1.5; rr(c, hx - hw - .5, hy2 - hh - .5, hw * 2 + 1, hh * 2 + 1, hh); c.stroke(); c.restore();
  }

  window.FS2Desk = { layout: layout, table: table, paper: paper };
})();
