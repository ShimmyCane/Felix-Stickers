#!/usr/bin/env python3
"""Reflow a built sticker sheet for another screen shape (phone portrait, iPad portrait, iPad landscape).

The cut-out pieces (art/sheets/<key>/pieces/, made by tools/intake.py) are reused as they are. This
script only decides where the main picture and each sticker sit on a new canvas, and writes one sheet
file per shape:

  js/sheets/layouts/<key>-<preset>.js

It adds the file's <script> tag to index.html (it does not touch the art). js/app.js joins each layout to its base
sheet (same key without the shape) and picks the one closest to the screen's shape, on load and on turning.
The layout has no base picture; the page's plain sheet colour shows behind the pieces.

Design (a sticker sheet is also a presentation, so the main picture comes first):
  The main picture is always centred on the page (the general practice for a sheet). Then:
  rows  portrait screens: NO side columns; the stickers sit in rows above and below it, so it can be bigger.
  cols  wide screens: the stickers sit in columns left and right of it.
  side  (optional, --mode side) a tall picture on one side, every sticker on the other.
The biggest main picture wins, as long as the stickers stay at least the preset's minimum scale. Gaps between
stickers, and around the main picture, are generous (PAD), as on a printed sheet you would peel. Rows are
staggered a little so they do not look like a spreadsheet. The lower-right corner stays clear for the gear
button, small stickers are enlarged to a minimum touch size, and the result is self-checked (on the page, no
overlaps, off the main picture, off the gear corner) before anything is written.

Usage:
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --preset iphone-portrait
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --all [--mode rows|cols|side]
"""
import argparse
import json
import zlib
from pathlib import Path

from sheetlib import REPO, sheet_js, unwire_script, wire_script

# canvas size in pixels (only the shape matters; the app scales the sheet to fit), the layout mode, the smallest
# sticker scale to accept (canvas px per source px: the main picture grows until the stickers would drop below it),
# and where the gear-button corner starts as shares of the canvas
PRESETS = {
    'iphone-portrait': dict(size=(1000, 1428), mode='rows', min_k=0.60, gear=(0.82, 0.90)),   # play area of a 390 x 664 pt phone
    'ipad-portrait': dict(size=(1000, 1432), mode='rows', min_k=0.60, gear=(0.89, 0.92)),     # 834 x 1194 pt
    'ipad-landscape': dict(size=(1400, 980), mode='cols', min_k=0.60, gear=(0.92, 0.89)),     # 1194 x 834 pt
}

PAD = 28                 # px between stickers, and around the main picture and the page edge (twice the first version)
STAGGER = 0.35           # rows are nudged up or down by up to this share of PAD (kept small so boxes never touch)
MAX_MAIN_H = 0.92        # the main picture is at most this share of the canvas height
MIN_SHORT_SIDE = 0.075   # smallest sticker side as a share of canvas width (a finger-sized target)


def make_items(boxes, k, W):
    """Sticker sizes at scale k (canvas px per source px); tiny stickers are enlarged to the minimum size."""
    items = []
    for b in boxes:
        s = max(k, MIN_SHORT_SIDE * W / min(b['w'], b['h']))
        items.append((b['id'], b['w'] * s, b['h'] * s))
    return items


def clip_corner(region, gx, gy):
    """Split a strip so it avoids the gear corner (the area right of gx and below gy)."""
    x, y, w, h = region
    if x + w <= gx or y + h <= gy:
        return [region]
    parts = []
    if gy - PAD - y > 0:
        parts.append((x, y, w, gy - PAD - y))                       # above the corner, full width
    left_w, top = gx - PAD - x, max(y, gy)
    if left_w > 0 and y + h - top > 0:
        parts.append((x, top, left_w, y + h - top))                  # beside it, left of the corner
    return parts


def candidates(W, H, aspect, mode, gear):
    """(main rectangle, free strips) from the biggest main picture down."""
    gx, gy = gear[0] * W, gear[1] * H
    for fw in (i / 100 for i in range(96, 29, -1)):
        mw = W * fw
        mh = mw / aspect
        if mh > H * MAX_MAIN_H or mh > H - 2 * PAD:
            continue
        if mode in ('rows', 'cols'):
            mx, my = round((W - mw) / 2), round((H - mh) / 2)   # exactly centred
            main = (mx, my, round(mw), round(mh))
            if mode == 'rows':
                strips = [(PAD, PAD, W - 2 * PAD, my - 2 * PAD),
                          (PAD, my + main[3] + PAD, W - 2 * PAD, H - my - main[3] - 2 * PAD)]
            else:
                strips = [(PAD, PAD, mx - 2 * PAD, H - 2 * PAD),
                          (mx + main[2] + PAD, PAD, W - mx - main[2] - 2 * PAD, H - 2 * PAD)]
            yield main, [r for p in strips if p[2] > 0 and p[3] > 0 for r in clip_corner(p, gx, gy)]
        else:   # side: the main picture on the left, every sticker on the right
            main = (PAD, round((H - mh) / 2), round(mw), round(mh))
            strip = (PAD + main[2] + PAD, PAD, W - main[2] - 3 * PAD, H - 2 * PAD)
            if strip[2] > 0:
                yield main, clip_corner(strip, gx, gy)


def pack_region(items, region):
    """Centred rows of items inside one strip, tallest first. {key: (x, y)} or None if they do not fit."""
    rx, ry, rw, rh = region
    rows, row = [], []
    for it in sorted(items, key=lambda it: -it[2]):
        if row and sum(i[1] for i in row) + PAD * len(row) + it[1] > rw:
            rows.append(row)
            row = []
        row.append(it)
    if row:
        rows.append(row)
    heights = [max(i[2] for i in r) for r in rows]
    total_h = sum(heights) + PAD * (len(rows) - 1)
    if total_h > rh:
        return None
    placed, y = {}, ry + (rh - total_h) / 2
    for r, row_h in zip(rows, heights):
        x = rx + (rw - (sum(i[1] for i in r) + PAD * (len(r) - 1))) / 2
        for key, w, h in r:
            nudge = (zlib.crc32(key.encode()) % 3 - 1) * PAD * STAGGER   # -, 0 or +, the same every run
            placed[key] = (x, y + (row_h - h) / 2 + nudge)
            x += w + PAD
        y += row_h + PAD
    return placed


def pack(items, regions):
    """Deal items into strips (largest first, to the strip with the lowest fill share), then pack each strip."""
    caps = [r[2] * r[3] for r in regions]
    load, groups = [0.0] * len(regions), [[] for _ in regions]
    for it in sorted(items, key=lambda it: -(it[1] * it[2])):
        fits = [i for i, r in enumerate(regions) if it[1] <= r[2] and it[2] <= r[3]]
        if not fits:
            return None
        i = min(fits, key=lambda i: (load[i] + it[1] * it[2]) / caps[i])
        groups[i].append(it)
        load[i] += it[1] * it[2]
    placed = {}
    for region, group in zip(regions, groups):
        if group:
            result = pack_region(group, region)
            if result is None:
                return None
            placed.update(result)
    return placed


def largest_scale(W, regions, boxes):
    """Largest scale k for which every sticker fits, with its placement."""
    lo, hi, best = 0.05, 2.0, (None, None)
    for _ in range(18):
        k = (lo + hi) / 2
        placed = pack(make_items(boxes, k, W), regions)
        if placed is not None:
            best, lo = (k, placed), k
        else:
            hi = k
    return best


def self_check(W, H, main, gear, rects):
    """Stop if any sticker is off the page, overlaps another, sits on the main picture or on the gear corner."""
    def hit(a, b):
        return a[0] < b[0] + b[2] and b[0] < a[0] + a[2] and a[1] < b[1] + b[3] and b[1] < a[1] + a[3]
    corner = (gear[0] * W, gear[1] * H, W, H)
    keys = list(rects)
    for i, key in enumerate(keys):
        r = rects[key]
        if r[0] < 0 or r[1] < 0 or r[0] + r[2] > W or r[1] + r[3] > H:
            raise SystemExit(f'self-check: {key} is off the page')
        if hit(r, main):
            raise SystemExit(f'self-check: {key} overlaps the main picture')
        if hit(r, corner):
            raise SystemExit(f'self-check: {key} overlaps the gear corner')
        for other in keys[i + 1:]:
            if hit(r, rects[other]):
                raise SystemExit(f'self-check: {key} overlaps {other}')


def plain_main_width(key, W, H, mb):
    """Width the main picture has when the plain sheet (js/sheets/<key>.js) is fitted into this canvas."""
    import re
    f = REPO / 'js' / 'sheets' / f'{key}.js'
    m = f.exists() and re.search(r'ref:\s*\{\s*w:\s*(\d+),\s*h:\s*(\d+)', f.read_text())
    return mb['w'] * min(W / int(m[1]), H / int(m[2])) if m else None


def reflow(key_dir, name, preset, mode=None):
    key_dir = Path(key_dir).resolve()
    data = json.loads((key_dir / 'pieces.json').read_text())
    key = key_dir.name
    W, H = PRESETS[preset]['size']
    gear = PRESETS[preset]['gear']
    mb = data['main']['box']
    aspect = mb['w'] / mb['h']
    boxes = [dict(id=p['id'], label=p['label'], file=p['file'], w=p['box']['w'], h=p['box']['h']) for p in data['pieces']]

    cfg = PRESETS[preset]
    mode = mode or cfg['mode']
    chosen = fallback = None
    for main, regions in candidates(W, H, aspect, mode, gear):
        k, placed = largest_scale(W, regions, boxes)
        if k is None:
            continue
        if fallback is None or k > fallback[0]:
            fallback = (k, main, placed)
        if k >= cfg['min_k']:
            chosen = (k, main, placed)
            break
    if chosen is None and fallback is None:
        print(f'{key} {preset}: no layout fits; skipped (the plain sheet is used on that screen)')
        return
    if chosen is None:
        print(f'{key} {preset}: stickers cannot reach scale {cfg["min_k"]}; using the best that fits')
    k, main, placed = chosen or fallback
    fw = main[2] / W

    # Only worth having if the main picture ends up bigger than on the plain sheet shown on this screen.
    plain = plain_main_width(key, W, H, mb)
    if plain and main[2] <= plain:
        print(f'{key} {preset}: main would be {main[2]} px against {plain:.0f} px on the plain sheet; skipped')
        stale = REPO / 'js' / 'sheets' / 'layouts' / f'{key}-{preset}.js'
        if stale.exists():
            stale.unlink()
        unwire_script(f'js/sheets/layouts/{key}-{preset}.js')
        return

    sizes = {i[0]: (i[1], i[2]) for i in make_items(boxes, k, W)}
    stickers = [dict(id=b['id'], label=b['label'],
                     box=dict(x=placed[b['id']][0], y=placed[b['id']][1], w=sizes[b['id']][0], h=sizes[b['id']][1]))
                for b in boxes]
    for s in stickers:
        s['box'] = {a: round(v) for a, v in s['box'].items()}
    self_check(W, H, main, gear, {s['id']: tuple(s['box'][a] for a in 'xywh') for s in stickers})

    pieces_rel = (key_dir / 'pieces').relative_to(REPO).as_posix()
    art = {b['id']: f"{pieces_rel}/{b['file']}" for b in boxes}
    art[data['main']['id']] = f'{pieces_rel}/main.png'
    js = sheet_js(
        header=(f'Layout: {name}, {preset} ({W} x {H}). Generated by tools/reflow_sheet.py from art/sheets/{key}/.\n'
                f'   Same cut-out pieces as the main sheet; only the boxes change.'),
        ref=(W, H), sheet_id=f'{key}-{preset}-01', key=f'{key}-{preset}', name=f'{name} ({preset})',
        art=art, main=dict(id=data['main']['id'], label=data['main']['label'],
                           box=dict(x=main[0], y=main[1], w=main[2], h=main[3])),
        stickers=stickers)
    out = REPO / 'js' / 'sheets' / 'layouts'
    out.mkdir(parents=True, exist_ok=True)
    (out / f'{key}-{preset}.js').write_text(js)
    wire_script(f'js/sheets/layouts/{key}-{preset}.js')
    print(f'{key} {preset} ({mode}): sticker scale {k:.3f}, main {fw:.0%} of width, {len(boxes)} stickers, '
          f'wrote js/sheets/layouts/{key}-{preset}.js')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('key_dir', help='art/sheets/<key> folder with pieces.json')
    ap.add_argument('--name', required=True, help='sheet name, 3 or more words')
    ap.add_argument('--mode', choices=('rows', 'cols', 'side'), help='override the preset layout mode')
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument('--preset', choices=sorted(PRESETS), help='one screen shape')
    group.add_argument('--all', action='store_true', help='every preset')
    args = ap.parse_args()
    for preset in (sorted(PRESETS) if args.all else [args.preset]):
        reflow(args.key_dir, args.name, preset, args.mode)


if __name__ == '__main__':
    main()
