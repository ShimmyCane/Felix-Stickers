#!/usr/bin/env python3
"""Reflow a sticker sheet for another screen shape (phone portrait, iPad, ...).

The cut-out pieces (art/sheets/<key>/pieces/) are reused as they are. This script only
decides where each piece and the main body sit on a new canvas, then writes:

  art/sheets/<key>/layouts/<preset>/base.png   the empty cream sheet (the app draws pieces on it)
  js/sheets/layouts/<key>-<preset>.js          sheet data with the new boxes

It does not touch index.html, so nothing changes on the live site until a layout is wired in.

Method: for each candidate size of the main body (centred), the stickers are packed into the
strips left around it (top, bottom, left, right) with shelf packing. The largest sticker scale
that still fits wins, with the main body between MIN_MAIN_H and MAX_MAIN_H of the canvas height.

Usage:
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --preset iphone-portrait
  python3 tools/reflow_sheet.py art/sheets/bedroom --name "Pink Princess Bedroom" --all
"""
import argparse
import json
import os
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parents[1]

# Canvas sizes in pixels. Only the shape matters for the layout; the app scales the sheet to fit.
PRESETS = {
    'iphone-portrait': (1000, 1700),   # about 390 x 664 pt viewport, with no header or footer room spent
    'ipad-portrait': (1000, 1432),     # 834 x 1194 pt
    'ipad-landscape': (1400, 980),     # 1194 x 834 pt
}

PAD = 14                 # px between stickers on the new canvas
MIN_MAIN_H = 0.6         # the main body keeps at least this share of the canvas height
MAX_MAIN_H = 0.85        # ...and at most this, so stickers have room above and below
SHEET_BG = (255, 253, 248)
# The gear button sits in the lower-right corner of the play area. Keep that corner free of stickers.
GEAR_CORNER = (0.80, 0.88)   # x and y where the reserved corner starts, as shares of the canvas


def strips(W, H, main):
    """Free strips around the main rectangle (x, y, w, h)."""
    mx, my, mw, mh = main
    return [
        (0, 0, W, my),                           # top
        (0, my + mh, W, H - my - mh),            # bottom
        (0, my, mx, mh),                         # left
        (mx + mw, my, W - mx - mw, mh),          # right
    ]


def shelf_pack(items, regions):
    """items: list of (key, w, h), packed in order. Returns {key: (x, y)} or None if one does not fit."""
    placed = {}
    pending = list(items)
    for rx, ry, rw, rh in regions:
        x, y, row_h = rx, ry, 0
        still = []
        for key, w, h in pending:
            if x + w > rx + rw:             # new shelf
                x, y, row_h = rx, y + row_h, 0
            if y + h > ry + rh or x + w > rx + rw:
                still.append((key, w, h))   # does not fit here; try the next strip
                continue
            placed[key] = (x, y)
            x += w + PAD
            row_h = max(row_h, h + PAD)
        pending = still
    return placed if not pending else None


def try_layout(W, H, aspect_main, items, fw):
    mw = W * fw
    mh = mw / aspect_main
    if mh > H * MAX_MAIN_H or mh < H * MIN_MAIN_H:
        return None
    main = (round((W - mw) / 2), round((H - mh) / 2), round(mw), round(mh))
    corner = (GEAR_CORNER[0] * W, GEAR_CORNER[1] * H, W, H)   # reserved from its start to the edge
    regions = [(x + PAD, y + PAD, w - 2 * PAD, h - 2 * PAD) for x, y, w, h in strips(W, H, main)]
    regions = [clip_corner(r, corner) for r in regions]
    regions = [r for r in regions if r[2] > 0 and r[3] > 0]
    return main, regions


def clip_corner(region, corner):
    """Shrink a region so it no longer overlaps the reserved corner (keeps it above or left of the corner)."""
    x, y, w, h = region
    cx, cy, cw, ch = corner
    if x < cx + cw and y < cy + ch and x + w > cx and y + h > cy:
        if y < cy:
            h = cy - y - PAD          # above the corner
        elif x < cx:
            w = cx - x - PAD          # left of the corner
    return (x, y, w, h)


def best_scale(W, H, aspect_main, boxes, fw):
    """Largest scale k (canvas px per source px) for which the stickers fit around the main body."""
    layout = try_layout(W, H, aspect_main, None, fw)
    if layout is None:
        return None, None
    main, regions = layout
    lo, hi, best = 0.05, 2.0, None
    for _ in range(18):
        k = (lo + hi) / 2
        items = [(b['id'], b['w'] * k, b['h'] * k) for b in sorted(boxes, key=lambda b: -b['h'])]
        if shelf_pack(items, regions) is not None:
            best, lo = k, k
        else:
            hi = k
    return best, main


def reflow(key_dir, name, preset):
    key_dir = Path(key_dir).resolve()
    data = json.loads((key_dir / 'pieces.json').read_text())
    key = key_dir.name
    W, H = PRESETS[preset]
    aspect_main = data['main']['box']['w'] / data['main']['box']['h']
    boxes = [dict(id=p['id'], label=p['label'], file=p['file'], w=p['box']['w'], h=p['box']['h'])
             for p in data['pieces']]

    best = None
    for fw in [i / 100 for i in range(30, 96, 1)]:
        k, main = best_scale(W, H, aspect_main, boxes, fw)
        if k is not None and (best is None or k > best[0]):
            best = (k, fw, main)
    if best is None:
        raise SystemExit(f'{key}: no layout fits {preset}; try a larger canvas or fewer stickers')
    k, fw, main = best

    # final placement at the chosen scale
    items = [(b['id'], b['w'] * k, b['h'] * k) for b in sorted(boxes, key=lambda b: -b['h'])]
    _, regions = try_layout(W, H, aspect_main, None, fw)
    placed = shelf_pack(items, regions)
    assert placed is not None

    out_dir = key_dir / 'layouts' / preset
    out_dir.mkdir(parents=True, exist_ok=True)
    Image.new('RGB', (W, H), SHEET_BG).save(out_dir / 'base.png')

    base_rel = os.path.relpath(out_dir / 'base.png', REPO)
    pieces_rel = os.path.relpath(key_dir / 'pieces', REPO)
    sticker_js = []
    for b in boxes:
        x, y = placed[b['id']]
        sticker_js.append(
            f"    {{ id: '{b['id']}', label: '{b['label']}', box: {{ x: {round(x)}, y: {round(y)}, "
            f"w: {round(b['w'] * k)}, h: {round(b['h'] * k)} }}, svg: '' }}")
    art = {b['id']: f"{pieces_rel}/{b['file']}" for b in boxes}
    art[data['main']['id']] = f"{pieces_rel}/main.png"
    art_js = ',\n'.join(f"      {kk}: '{v}'" for kk, v in art.items())
    mx, my, mw, mh = main
    sheet_id = f'{key}-{preset}-01'
    js = f"""/* Layout: {name}, {preset} ({W} x {H}). Generated by tools/reflow_sheet.py from art/sheets/{key}/.
   Same cut-out pieces as the landscape sheet; only the boxes and the base picture change. */
window.FS_EXTRA_SHEETS = (window.FS_EXTRA_SHEETS || []).concat([{{
  ref: {{ w: {W}, h: {H} }},
  id: '{sheet_id}',
  key: '{key}-{preset}',
  name: '{name} ({preset})',
  mainFirst: true,
  native: {{
    base: '{base_rel}',
    art: {{
{art_js}
    }},
    placed: {{
{art_js}
    }}
  }},
  main: {{
    id: '{data['main']['id']}', label: '{data['main']['label']}',
    box: {{ x: {mx}, y: {my}, w: {mw}, h: {mh} }}, svg: ''
  }},
  stickers: [
{',\n'.join(sticker_js)}
  ]
}}]);
"""
    js_dir = REPO / 'js' / 'sheets' / 'layouts'
    js_dir.mkdir(parents=True, exist_ok=True)
    (js_dir / f'{key}-{preset}.js').write_text(js)
    print(f'{key} {preset}: sticker scale {k:.3f}, main {fw:.0%} of width, '
          f'{len(boxes)} stickers, wrote {out_dir.relative_to(REPO)} and js/sheets/layouts/{key}-{preset}.js')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('key_dir', help='art/sheets/<key> folder with pieces.json')
    ap.add_argument('--name', required=True, help='sheet name, 3 or more words')
    ap.add_argument('--preset', choices=sorted(PRESETS), help='one screen shape')
    ap.add_argument('--all', action='store_true', help='every preset')
    args = ap.parse_args()
    presets = sorted(PRESETS) if args.all else [args.preset]
    if presets == [None]:
        ap.error('give --preset or --all')
    for p in presets:
        reflow(args.key_dir, args.name, p)


if __name__ == '__main__':
    main()
