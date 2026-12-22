/* Felix Stickers V2: the sticker renderer (WebGL2). Classic script, no build.
   A sticker is a sheet of printed vinyl: a 32 x 32 mesh that bends round a cylinder. The part past the fold line
   lifts, rolls over, and shows its white back. js/app.js decides where stickers are; this file only draws them. */
(function () {
  'use strict';
  var GRID = 32, BORDER = 7;           // BORDER: white die-cut edge, in scene units (scene = 1200)
  var FINISH = { vinyl: 0, paper: 1, puffy: 2, foil: 3, glitter: 4 };

  var VERT = `#version 300 es
  precision highp float; precision highp int;
  in vec2 a;
  uniform vec2 uView, uSize, uPos, uDir;
  uniform float uRot, uLine, uR, uLift, uScale;
  uniform int uPass;
  out vec2 vUv; out vec2 vWorld; out vec3 vN; out float vTh; out float vZ;
  const float PI = 3.14159265;
  void main() {
    vec2 p = (a - .5) * uSize;
    float along = dot(p, uDir), s = uLine - along, th = 0., z = 0.;
    if (s > 0.) {
      th = min(s / uR, PI);
      float to = th < PI ? uLine - uR * sin(th) : uLine + (s - PI * uR);
      z = uR * (1. - cos(th));
      p += uDir * (to - along);
    }
    vec3 n = vec3(uDir * sin(th), cos(th));
    float c = cos(uRot), k = sin(uRot);
    mat2 m = mat2(c, k, -k, c);
    z += uLift;
    vec2 w = uPos + m * p * uScale * (1. + z * .0009);
    if (uPass == 2 || uPass == 3) w += vec2(.42, .62) * z + vec2(.7, 1.3);   // light comes from the upper left
    vUv = a; vWorld = w; vN = vec3(m * n.xy, n.z); vTh = th; vZ = z;
    gl_Position = vec4(w / uView * 2. - 1., 0., 1.);
    gl_Position.y = -gl_Position.y;
  }`;

  var FRAG = `#version 300 es
  precision highp float; precision highp int;
  in vec2 vUv; in vec2 vWorld; in vec3 vN; in float vTh; in float vZ;
  uniform sampler2D uArt, uData;      // uData: r = edge soft, g = edge very soft, b = padded height
  uniform vec2 uView, uSize;
  uniform float uRot, uShadow;
  uniform vec3 uBack;                 // backing paper colour
  uniform int uPass, uFinish;         // pass 0 front, 1 back, 2 shadow, 3 flap shadow, 4 backing paper
  out vec4 o;
  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float box(vec2 p, vec2 c, vec2 r, float s) { vec2 d = smoothstep(r + s, r - s, abs(p - c)); return d.x * d.y; }
  // the room's window, seen in the shiny surface: two tall panes, up and to the left
  float window(vec3 N, float blur) {
    vec3 V = normalize(vec3((vWorld / uView - .5) * vec2(-.95, -.8), 1.));
    vec3 R = reflect(-V, N);
    R.xy = mat2(.94, .34, -.34, .94) * R.xy;
    return box(R.xy, vec2(-.34, -.16), vec2(.075, .34), blur) + box(R.xy, vec2(-.15, -.16), vec2(.075, .34), blur);
  }
  void main() {
    float half_ = 1.5708;
    if ((uPass == 1 || uPass == 3) && vTh < half_) discard;
    if (uPass == 0 && vTh >= half_) discard;
    vec4 d = texture(uData, vUv);
    if (uPass == 2 || uPass == 3) {
      float h = clamp(vZ / 46., 0., 1.);
      o = vec4(.13, .09, .06, 1.) * mix(d.r, d.g, h) * mix(.42, .27, h) * uShadow;
      o.rgb *= .5; return;
    }
    vec4 t = texture(uArt, vUv);
    vec3 L = normalize(vec3(-.45, -.6, .8));
    if (uPass == 4) {
      vec2 off = vec2(1.1, 1.7) / uSize;
      float inner = 1. - texture(uData, vUv - off).r;
      vec3 c = uBack * (1. - .24 * smoothstep(.12, .75, inner));
      c += window(vec3(0., 0., 1.), .12) * .16 + (hash(floor(vWorld * 1.5)) - .5) * .012;
      float line = d.r * .26 * (1. - t.a);
      o = vec4(c * t.a, t.a) + vec4(.2, .16, .12, 1.) * line * vec4(vec3(1.), 1.);
      return;
    }
    vec3 N = normalize(vN);
    if (uPass == 1) {
      N = -N;
      float dl = dot(N, L) / L.z;
      vec3 c = vec3(.955, .948, .925) * clamp(.52 + .46 * dl, .4, 1.06);
      c = mix(c, c * (t.rgb / max(t.a, .01)), .07);                      // the print just shows through
      c += window(N, .16) * .10 + (hash(floor(vUv * uSize)) - .5) * .014;
      o = vec4(c * t.a, t.a); return;
    }
    bool puffy = uFinish == 2;
    vec2 e = 2.2 / uSize;
    vec2 g = vec2(texture(uData, vUv + vec2(e.x, 0.)).b - texture(uData, vUv - vec2(e.x, 0.)).b,
                  texture(uData, vUv + vec2(0., e.y)).b - texture(uData, vUv - vec2(0., e.y)).b);
    float c_ = cos(uRot), s_ = sin(uRot);
    g = mat2(c_, s_, -s_, c_) * g;
    N = normalize(N + vec3(-g * (puffy ? 3.6 : .55), 0.));
    vec3 col = t.rgb / max(t.a, .01);
    float dl = dot(N, L) / L.z;
    col *= clamp(.55 + .45 * dl, puffy ? .66 : .34, 1.12);
    vec2 lp = vUv * uSize;
    if (uFinish == 3) {
      vec2 q = lp / 13.; q.x += q.y * .5; vec2 cell = floor(q), f = fract(q);
      float tri = hash(cell + step(1., f.x + f.y) * 37.);
      float ph = dot(vWorld, vec2(.0042, .0031)) + tri * .5 + dot(N.xy, vec2(1.3, .9)) + uRot * .5;
      vec3 rb = .5 + .5 * cos(6.2831 * (ph + vec3(0., .33, .67)));
      float glint = pow(.5 + .5 * sin(6.2831 * (ph * 2. + tri)), 6.);
      col = mix(col, 1. - (1. - col) * (1. - rb * .55), .42) + glint * .10;
    }
    if (uFinish == 4) {
      vec2 cell = floor(lp / 1.9); float r = hash(cell), r2 = hash(cell + 91.7);
      float fleck = smoothstep(.52, .18, length(fract(lp / 1.9) - .5));
      float tw = pow(max(0., sin(r * 40. + dot(vWorld, vec2(.05, .037)) * (r2 + .4) + N.x * 9.)), 14.);
      col = col * (.95 + .10 * r) + tw * fleck * step(.45, r2) * vec3(1., .97, .88) * .75;
    }
    float w = window(N, puffy ? .07 : .05);
    if (uFinish == 1) col += (hash(floor(lp)) - .5) * .035;
    else col += (1. - col * .5) * w * (puffy ? .42 : .20);
    if (puffy) col += pow(max(dot(N, normalize(L + vec3(0., 0., 1.))), 0.), 70.) * .35;
    col *= .90 + .10 * smoothstep(.45, .8, d.r);                         // the cut edge has a little thickness
    o = vec4(col * t.a, t.a);
  }`;

  function Stage(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.init();
  }

  Stage.prototype.init = function () {
    var gl = this.canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) throw new Error('This browser cannot draw the stickers (WebGL 2 is missing).');
    this.gl = gl;
    var prog = gl.createProgram();
    [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (s) {
      var sh = gl.createShader(s[0]);
      gl.shaderSource(sh, s[1]); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('shader: ' + gl.getShaderInfoLog(sh));
      gl.attachShader(prog, sh);
    });
    gl.bindAttribLocation(prog, 0, 'a');
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('shader: ' + gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    var u = this.u = {};
    ['uView', 'uSize', 'uPos', 'uDir', 'uRot', 'uLine', 'uR', 'uLift', 'uScale', 'uPass', 'uArt', 'uData', 'uShadow', 'uBack', 'uFinish']
      .forEach(function (n) { u[n] = gl.getUniformLocation(prog, n); });
    var v = [], ix = [], x, y, n = GRID + 1;
    for (y = 0; y <= GRID; y++) for (x = 0; x <= GRID; x++) v.push(x / GRID, y / GRID);
    for (y = 0; y < GRID; y++) for (x = 0; x < GRID; x++) { var i = y * n + x; ix.push(i, i + 1, i + n, i + 1, i + n + 1, i + n); }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
    this.count = ix.length;
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniform1i(u.uArt, 0); gl.uniform1i(u.uData, 1);
  };

  Stage.prototype.resize = function (w, h, dpr) {
    this.w = w; this.h = h;
    this.canvas.width = Math.round(w * dpr); this.canvas.height = Math.round(h * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  };

  Stage.prototype.begin = function () {
    var gl = this.gl;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(this.u.uView, this.w, this.h);
  };

  Stage.prototype.bind = function (s, unit) {
    var gl = this.gl;
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, s.data);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.art);
    gl.uniform2f(this.u.uSize, s.fw * unit, s.fh * unit);
    gl.uniform1i(this.u.uFinish, FINISH[s.finish] || 0);
  };

  Stage.prototype.pass = function (n) {
    this.gl.uniform1i(this.u.uPass, n);
    this.gl.drawElements(this.gl.TRIANGLES, this.count, this.gl.UNSIGNED_SHORT, 0);
  };

  // the empty place a sticker leaves on the sheet
  Stage.prototype.backing = function (s, unit, x, y, rgb) {
    var gl = this.gl, u = this.u;
    this.bind(s, unit);
    gl.uniform2f(u.uPos, x, y); gl.uniform1f(u.uRot, 0); gl.uniform2f(u.uDir, 1, 0); gl.uniform1f(u.uLine, -1e5);
    gl.uniform1f(u.uR, 1); gl.uniform1f(u.uLift, 0); gl.uniform1f(u.uScale, 1); gl.uniform3f(u.uBack, rgb[0], rgb[1], rgb[2]);
    this.pass(4);
  };

  /* v: x, y (centre, px), rot, lift (px above the page), scale, shadow (0..1),
     dir [x, y] (sticker's own axes, from the lifted edge inward), peel (px lifted from that edge), r (curl radius) */
  Stage.prototype.sticker = function (s, unit, v) {
    var gl = this.gl, u = this.u, ext = this.extent(s, unit, v.dir);
    this.bind(s, unit);
    gl.uniform2f(u.uPos, v.x, v.y); gl.uniform1f(u.uRot, v.rot); gl.uniform1f(u.uLift, v.lift); gl.uniform1f(u.uScale, v.scale);
    gl.uniform2f(u.uDir, v.dir[0], v.dir[1]);
    gl.uniform1f(u.uLine, v.peel > .5 ? ext.min + v.peel : -1e5);
    gl.uniform1f(u.uR, Math.max(1, v.r)); gl.uniform1f(u.uShadow, v.shadow);
    if (v.shadow > .01) this.pass(2);
    this.pass(0);
    if (v.peel > v.r * 1.5) { gl.uniform1f(u.uShadow, 1); this.pass(3); this.pass(1); }
  };

  // how far the sticker's real outline reaches along a direction (px, from its centre)
  Stage.prototype.extent = function (s, unit, dir) {
    var min = 1e9, max = -1e9;
    for (var i = 0; i < s.outline.length; i += 2) {
      var d = s.outline[i] * dir[0] + s.outline[i + 1] * dir[1];
      if (d < min) min = d; if (d > max) max = d;
    }
    return { min: min * unit, max: max * unit, len: (max - min) * unit };
  };

  /* ---------- making a sticker from its drawing ---------- */
  function mk(w, h) { var c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; }

  function loadSvg(inner, w, h, pxW, pxH) {
    return new Promise(function (ok, no) {
      var img = new Image();
      img.onload = function () { ok(img); };
      img.onerror = function () { no(new Error('a drawing could not be read')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ' +
        w + ' ' + h + '" width="' + Math.round(pxW) + '" height="' + Math.round(pxH) + '">' + inner + '</svg>');
    });
  }

  // paints src many times round a circle: grows a shape by r
  function stamp(ctx, src, r) { for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2; ctx.drawImage(src, Math.cos(a) * r, Math.sin(a) * r); } ctx.drawImage(src, 0, 0); }

  function boxBlur(src, w, h, r) {
    var a = src, b = new Float32Array(src.length), n = r * 2 + 1, pass, x, y, sum, i;
    for (pass = 0; pass < 3; pass++) {
      for (y = 0; y < h; y++) { sum = 0; for (i = -r; i <= r; i++) sum += (i >= 0 && i < w) ? a[y * w + i] : 0;
        for (x = 0; x < w; x++) { b[y * w + x] = sum / n; sum += (x + r + 1 < w ? a[y * w + x + r + 1] : 0) - (x - r >= 0 ? a[y * w + x - r] : 0); } }
      var c = new Float32Array(src.length);
      for (x = 0; x < w; x++) { sum = 0; for (i = -r; i <= r; i++) sum += (i >= 0 && i < h) ? b[i * w + x] : 0;
        for (y = 0; y < h; y++) { c[y * w + x] = sum / n; sum += (y + r + 1 < h ? b[(y + r + 1) * w + x] : 0) - (y - r >= 0 ? b[(y - r) * w + x] : 0); } }
      a = c;
    }
    return a;
  }

  // def -> the finished sticker: print + white die-cut edge, soft maps for light and shadow, outline for touch
  Stage.prototype.make = function (def, pxPerUnit) {
    var self = this, pad = Math.max(def.w, def.h) * .13 + BORDER;
    var fw = def.w + pad * 2, fh = def.h + pad * 2, k = Math.min(pxPerUnit, 1000 / Math.max(fw, fh));
    return loadSvg(def.svg, def.w, def.h, def.w * k, def.h * k).then(function (img) {
      var W = fw * k, H = fh * k, ink = mk(W, H), ic = ink.getContext('2d');
      ic.drawImage(img, pad * k, pad * k, def.w * k, def.h * k);
      // silhouette, made fully solid so soft paint edges still cut cleanly
      var sil = mk(W, H), sc = sil.getContext('2d');
      for (var i = 0; i < 4; i++) sc.drawImage(ink, 0, 0);
      sc.globalCompositeOperation = 'source-in'; sc.fillStyle = '#fdfdfb'; sc.fillRect(0, 0, W, H);
      // a cutter cannot follow tiny notches: grow by more than the border, then shrink back
      var grown = mk(W, H), gc = grown.getContext('2d'); stamp(gc, sil, BORDER * 2.1 * k);
      var inv = mk(W, H), vc = inv.getContext('2d'); vc.fillStyle = '#000'; vc.fillRect(0, 0, W, H);
      vc.globalCompositeOperation = 'destination-out'; vc.drawImage(grown, 0, 0);
      gc.globalCompositeOperation = 'destination-out'; stamp(gc, inv, BORDER * 1.1 * k);
      gc.globalCompositeOperation = 'source-over';
      var lw = Math.max(24, Math.round(150 * fw / Math.max(fw, fh))), lh = Math.max(24, Math.round(150 * fh / Math.max(fw, fh)));
      var low = mk(lw, lh), lc = low.getContext('2d', { willReadFrequently: true });
      lc.imageSmoothingQuality = 'high'; lc.drawImage(grown, 0, 0, lw, lh);
      gc.drawImage(ink, 0, 0);
      var px = lc.getImageData(0, 0, lw, lh).data, a = new Float32Array(lw * lh), n;
      for (n = 0; n < a.length; n++) a[n] = px[n * 4 + 3];
      var soft = boxBlur(a, lw, lh, 1), wide = boxBlur(a, lw, lh, 5), plump = boxBlur(a, lw, lh, 4), out = new Uint8Array(a.length * 4);
      var hit = new Uint8Array(a.length), outline = [], x, y;
      for (n = 0; n < a.length; n++) {
        out[n * 4] = soft[n]; out[n * 4 + 1] = wide[n];
        out[n * 4 + 2] = Math.sqrt(Math.max(0, plump[n] - 110) / 145) * 255; out[n * 4 + 3] = 255;
        hit[n] = a[n] > 127 ? 1 : 0;
      }
      for (y = 0; y < lh; y++) { var l = -1, r = -1; for (x = 0; x < lw; x++) if (hit[y * lw + x]) { if (l < 0) l = x; r = x; }
        if (l >= 0) outline.push((l / lw - .5) * fw, ((y + .5) / lh - .5) * fh, ((r + 1) / lw - .5) * fw, ((y + .5) / lh - .5) * fh); }
      return { id: def.id, label: def.label, finish: def.finish, w: def.w, h: def.h, fw: fw, fh: fh, hit: hit, lw: lw, lh: lh, outline: outline,
        art: self.texture(grown, true), data: self.texture({ px: out, w: lw, h: lh }, false) };
    });
  };

  Stage.prototype.texture = function (src, mip) {
    var gl = this.gl, t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, mip);
    if (src.px) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, src.w, src.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src.px);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };

  Stage.BORDER = BORDER;
  Stage.loadSvg = loadSvg;
  Stage.mk = mk;
  window.FS2Stage = Stage;
})();
