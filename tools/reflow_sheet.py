#!/usr/bin/env python3
"""Reflow a built sticker sheet for another screen shape (phone portrait, iPad portrait, iPad landscape).

The cut-out pieces (art/sheets/<key>/pieces/, made by tools/intake.py) are reused as they are. This
script only decides where the main picture and each sticker sit on a new canvas, and writes one sheet
file per shape:

  js/sheets/layouts/<key>-<preset>.js

It does not touch index.html or the art, so nothing changes on the live site until a layout is wired in.
The new sheet has no base picture; the page's plain sheet colour shows behind the pieces.

Method: for each candidate size of the main picture (centred), the stickers are dealt into the strips
left around it (top, bottom, left, right), balanced by area, and packed in centred rows. The largest
sticker scale that fits wins. The lower-right corner stays clear for the gear button, and small
stickers are enlarged to a minimum touch size. The result is self-checked (on the page, no overlaps,
off the main picture, off the gear corner) before anything is written.

Usage:
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --preset iphone-portrait
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --all
"""
import argparse
import json
from pathlib import Path

from sheetlib import REPO, sheet_js

# canvas size in pixels (only the shape matters; the app scales the sheet to fit), and where the
# gear-button corner starts as shares of the canvas
PRESETS = {
    'iphone-portrait': dict(size=(1000, 1428), gear=(0.82, 0.90)),    # the play area left on a 390 x 664 pt phone (390 x 557)
    'ipad-portrait': dict(size=(1000, 1432), gear=(0.89, 0.92)),     # 834 x 1194 pt
    'ipad-landscape': dict(size=(1400, 980), gear=(0.92, 0.89)),     # 1194 x 834 pt
}

PAD = 14                 # px between stickers on the new canvas
MIN_MAIN_H = 0.5         # the main picture keeps at least this share of the canvas height...
MAX_MAIN_H = 0.85        # ...and at most this, so stickers have room above and below
MIN_SHORT_SIDE = 0.075   # smallest sticker side as a share of canvas width (a finger-sized target)


def make_items(boxes, k, W):
    """Sticker sizes at scale k (canvas px per source px); tiny stickers are enlarged to the minimum size."""
    items = []
    for b in boxes:
        s = max(k, MIN_SHORT_SIDE * W / min(b['w'], b['h']))
        items.append((b['id'], b['w'] * s, b['h'] * s))
    return items


def layout_regions(W, H, aspect, fw, gear):
    """The main picture (centred, width share fw) and the free strips around it, or None if it does not fit."""
    mw = W * fw
    mh = mw / aspect
    if not MIN_MAIN_H * H <= mh <= MAX_MAIN_H * H:
        return None
    mx, my = round((W - mw) / 2), round((H - mh) / 2)
    main = (mx, my, round(mw), round(mh))
    gx, gy = gear[0] * W, gear[1] * H
    strips = [(0, 0, W, my), (0, my + main[3], W, H - my - main[3]),   # top, bottom
              (0, my, mx, main[3]), (mx + main[2], my, W - mx - main[2], main[3])]   # left, right
    regions = []
    for x, y, w, h in strips:
        x, y, w, h = x + PAD, y + PAD, w - 2 * PAD, h - 2 * PAD
        if x < W and y < H and x + w > gx and y + h > gy:      # overlaps the gear corner
            if y < gy:
                h = gy - y - PAD                              # keep above it
            elif x < gx:
                w = gx - x - PAD                              # keep left of it
        if w > 0 and h > 0:
            regions.append((x, y, w, h))
    return main, regions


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
            placed[key] = (x, y + (row_h - h) / 2)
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


def reflow(key_dir, name, preset):
    key_dir = Path(key_dir).resolve()
    data = json.loads((key_dir / 'pieces.json').read_text())
    key = key_dir.name
    W, H = PRESETS[preset]['size']
    gear = PRESETS[preset]['gear']
    mb = data['main']['box']
    aspect = mb['w'] / mb['h']
    boxes = [dict(id=p['id'], label=p['label'], file=p['file'], w=p['box']['w'], h=p['box']['h']) for p in data['pieces']]

    best = None
    for fw in (i / 100 for i in range(30, 96)):
        layout = layout_regions(W, H, aspect, fw, gear)
        if layout is None:
            continue
        k, placed = largest_scale(W, layout[1], boxes)
        if k is not None and (best is None or k > best[0]):
            best = (k, fw, layout[0], placed)
    if best is None:
        raise SystemExit(f'{key}: no layout fits {preset}; try fewer stickers')
    k, fw, main, placed = best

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
    print(f'{key} {preset}: sticker scale {k:.3f}, main {fw:.0%} of width, {len(boxes)} stickers, '
          f'wrote js/sheets/layouts/{key}-{preset}.js')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('key_dir', help='art/sheets/<key> folder with pieces.json')
    ap.add_argument('--name', required=True, help='sheet name, 3 or more words')
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument('--preset', choices=sorted(PRESETS), help='one screen shape')
    group.add_argument('--all', action='store_true', help='every preset')
    args = ap.parse_args()
    for preset in (sorted(PRESETS) if args.all else [args.preset]):
        reflow(args.key_dir, args.name, preset)


if __name__ == '__main__':
    main()
