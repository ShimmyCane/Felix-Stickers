#!/usr/bin/env python3
"""Sticker intake: turn one picture into a playable sticker sheet.

The picture is a sticker sheet drawn as ONE image: a main scene in the middle and separate stickers
(with white die-cut borders) on a cream background around it (see planning/chatgpt_sheet_prompt.md).

Steps (each input lives in planning/input/<key>/):

  1. new      save the input:   tools/intake.py new soccer --picture /path/pic.png --name "Soccer Team Day" \\
                                    --rights "Public picture, confirmed free to publish by <who>" --main "Football pitch"
  2. detect   find the pieces:  tools/intake.py detect soccer
              -> planning/input/soccer/check/overlay.png (numbered boxes) and detected.json
  3. label    edit planning/input/soccer/sheet.json: "labels": {"1": "Bunny in blue kit", ...}, "drop": [9, 14]
  4. build    make the sheet:   tools/intake.py build soccer [--layouts]
              -> art/sheets/soccer/ (pieces, base picture, pieces.json), js/sheets/soccer.js,
                 the <script> tag in index.html, planning/input/soccer/check/pieces.png
  5. check    node tools/smoke_test.js   (headless iPhone and iPad run; see tools/README.md)

sheet.json keys:
  name       sheet name, three or more words (the title shows "Felix Stickers - <name>")
  rights     where the picture came from and that it is free to publish (goes into the sheet file header)
  main       {"label": "...", "id": "..." (optional), "box": {x, y, w, h} (optional; detected when missing)}
  labels     {"<detected number>": "label"}   one per piece you keep
  drop       [detected numbers to leave out]  (crumbs, petals, bits too small to peel)
  pieces     optional explicit list [{"id", "label", "seed": [x, y]}]; replaces labels/drop. A seed is any
             point inside the piece (on its colour, not on a white body or a gap).
  id, key    optional sheet id and key (default "<folder>-01" and "<folder>")
  min_area   smallest piece to detect, in pixels (default 1200)
  background [r, g, b] of the cream page (default 253, 247, 240 = #FDF7F0)
"""
import argparse
import datetime
import json
import re
import shutil
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

from sheetlib import REPO, q, sheet_js, slug, unique_ids

INPUT_DIR = REPO / 'planning' / 'input'
ART_DIR = REPO / 'art' / 'sheets'
INDEX = REPO / 'index.html'

BACKGROUND = (253, 247, 240)   # #FDF7F0, the cream the ChatGPT prompt asks for
TOLERANCE = 26                 # colour distance that still counts as page background or white border
FRAME = 8                      # px of white frame kept around the main picture
MIN_AREA = 1200                # px; smaller blobs are crumbs
HALO = 7                       # px of white border painted out around a cut piece in base.png


def fail(msg):
    raise SystemExit(f'intake: {msg}')


# ---------- reading the input ----------

def input_dir(key):
    d = INPUT_DIR / key
    if not d.is_dir():
        fail(f'no input at {d.relative_to(REPO)}; run: tools/intake.py new {key} --picture ... --name ...')
    return d


def read_input(key):
    d = input_dir(key)
    pics = [p for p in d.iterdir() if p.stem == 'picture' and p.suffix.lower() in ('.png', '.jpg', '.jpeg', '.webp')]
    if len(pics) != 1:
        fail(f'{d.relative_to(REPO)} needs exactly one picture.png (found {len(pics)})')
    if not (d / 'sheet.json').is_file():
        fail(f'{d.relative_to(REPO)}/sheet.json is missing')
    sheet = json.loads((d / 'sheet.json').read_text())
    if len(sheet.get('name', '').split()) < 3:
        fail('sheet.json "name" needs three or more words')
    if not sheet.get('main', {}).get('label'):
        fail('sheet.json needs main.label (what the middle picture is)')
    if not sheet.get('rights'):
        fail('sheet.json needs "rights": where the picture came from and that it is free to publish')
    return d, pics[0], sheet


# ---------- finding the pieces ----------

def background_mask(arr, bg):
    """Page cream and white borders that are connected to the picture edge. Anything else is a piece or the main
    picture. (Flood fill from the edge, so a white body enclosed by colour, like a unicorn, stays part of its piece.)"""
    near = (np.linalg.norm(arr - np.array(bg, float), axis=2) <= TOLERANCE) | \
           (np.linalg.norm(arr - 255.0, axis=2) <= TOLERANCE)
    lab, _ = ndi.label(near)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    return np.isin(lab, list(edge))


def find_main_box(fg, sheet):
    """(x0, y0, x1, y1) of the main picture, with its white frame."""
    H, W = fg.shape
    given = sheet['main'].get('box')
    if given:
        return given['x'], given['y'], given['x'] + given['w'], given['y'] + given['h']
    lab, n = ndi.label(fg)
    areas = ndi.sum(fg, lab, range(1, n + 1))
    order = np.argsort(areas)[::-1]
    if n > 1 and areas[order[0]] < 2 * areas[order[1]]:
        fail('no clearly largest picture; add main.box {x, y, w, h} to sheet.json')
    sl = ndi.find_objects(lab)[order[0]]
    return (max(0, sl[1].start - FRAME), max(0, sl[0].start - FRAME),
            min(W, sl[1].stop + FRAME), min(H, sl[0].stop + FRAME))


def deepest_point(mask):
    """A point well inside a blob (survives thin parts like poles), as (x, y) in the blob's own coordinates."""
    y, x = np.unravel_index(np.argmax(ndi.distance_transform_edt(mask)), mask.shape)
    return int(x), int(y)


def detect_components(orig, sheet):
    """Segment the picture. Returns (labels array, main box, components in reading order)."""
    bg = tuple(sheet.get('background', BACKGROUND))
    arr = orig.astype(float)
    fg = ndi.binary_opening(~background_mask(arr, bg), iterations=1)
    x0, y0, x1, y1 = find_main_box(fg, sheet)
    fg[y0:y1, x0:x1] = False
    lab, n = ndi.label(fg)
    min_area = sheet.get('min_area', MIN_AREA)
    comps = []
    for i, sl in enumerate(ndi.find_objects(lab), 1):
        mask = lab[sl] == i
        area = int(mask.sum())
        if area < min_area:
            continue
        sx, sy = deepest_point(mask)
        comps.append(dict(label_id=i, area=area, seed=[sl[1].start + sx, sl[0].start + sy],
                          box=dict(x=sl[1].start, y=sl[0].start, w=sl[1].stop - sl[1].start, h=sl[0].stop - sl[0].start)))
    pcx, pcy = (x0 + x1) / 2, (y0 + y1) / 2

    def reading_order(c):
        b = c['box']
        cx, cy = b['x'] + b['w'] / 2, b['y'] + b['h'] / 2
        if cy < y0:
            return (0, cx)           # above the main picture, left to right
        if cy > y1:
            return (3, cx)           # below it
        return (1, cy) if cx < pcx else (2, cy)   # left column, then right column, top to bottom
    comps.sort(key=reading_order)
    for n_, c in enumerate(comps, 1):
        c['n'] = n_
    return lab, dict(x=x0, y=y0, w=x1 - x0, h=y1 - y0), comps


def component_at(lab, x, y):
    l = lab[y, x]
    if l == 0:   # a seed on the edge of a piece: take the most common piece nearby
        near = lab[max(0, y - 6):y + 7, max(0, x - 6):x + 7]
        vals = near[near > 0]
        if vals.size == 0:
            fail(f'no piece at seed ({x}, {y}); put the seed on the piece itself')
        l = np.bincount(vals).argmax()
    return int(l)


# ---------- choosing which pieces to keep ----------

def choose_pieces(sheet, lab, comps):
    """List of (id, label, label_id) for the pieces to keep."""
    if 'pieces' in sheet:
        out = [(p['id'], p['label'], component_at(lab, *p['seed'])) for p in sheet['pieces']]
        if len({o[2] for o in out}) != len(out):
            fail('two seeds in sheet.json land on the same piece')
        if len({o[0] for o in out}) != len(out):
            fail('duplicate piece ids in sheet.json')
        return out
    labels = {str(k): v for k, v in sheet.get('labels', {}).items()}
    drop = {int(n) for n in sheet.get('drop', [])}
    kept = [c for c in comps if c['n'] not in drop]
    missing = [c['n'] for c in kept if str(c['n']) not in labels]
    if missing:
        fail(f'give a label (or drop) for piece numbers {missing}; see check/overlay.png')
    ids = unique_ids([labels[str(c['n'])] for c in kept])
    return [(i, labels[str(c['n'])], c['label_id']) for i, c in zip(ids, kept)]


# ---------- commands ----------

def cmd_new(args):
    d = INPUT_DIR / args.key
    if d.exists():
        fail(f'{d.relative_to(REPO)} already exists')
    src = Path(args.picture)
    if not src.is_file():
        fail(f'picture not found: {src}')
    d.mkdir(parents=True)
    shutil.copyfile(src, d / f'picture{src.suffix.lower() or ".png"}')
    sheet = {'name': args.name, 'rights': args.rights,
             'main': {'label': args.main, 'id': slug(args.main)}, 'labels': {}, 'drop': []}
    (d / 'sheet.json').write_text(json.dumps(sheet, indent=2) + '\n')
    print(f'saved {d.relative_to(REPO)}/ (picture + sheet.json). Next: tools/intake.py detect {args.key}')


def cmd_detect(args):
    d, pic, sheet = read_input(args.key)
    img = Image.open(pic).convert('RGB')
    lab, main, comps = detect_components(np.array(img), sheet)
    check = d / 'check'
    check.mkdir(exist_ok=True)
    try:
        font = ImageFont.load_default(size=26)
    except TypeError:
        font = ImageFont.load_default()
    ov = img.copy()
    draw = ImageDraw.Draw(ov)
    draw.rectangle([main['x'], main['y'], main['x'] + main['w'], main['y'] + main['h']], outline=(0, 120, 255), width=4)
    for c in comps:
        b = c['box']
        draw.rectangle([b['x'], b['y'], b['x'] + b['w'], b['y'] + b['h']], outline=(255, 0, 0), width=3)
        draw.text((b['x'] + 5, b['y'] + 3), str(c['n']), fill=(255, 0, 0), font=font)
    ov.save(check / 'overlay.png')
    (check / 'detected.json').write_text(json.dumps({'size': img.size, 'main': main, 'pieces': [
        {k: c[k] for k in ('n', 'seed', 'box', 'area')} for c in comps]}, indent=1))
    print(f'{args.key}: picture {img.size[0]}x{img.size[1]}, main picture {main["w"]}x{main["h"]} at ({main["x"]}, {main["y"]})')
    for c in comps:
        b = c['box']
        print(f'  {c["n"]:>2}  {b["w"]:>3}x{b["h"]:<3} at ({b["x"]:>4}, {b["y"]:>4})  area {c["area"]:>6}')
    print(f'{len(comps)} pieces. Look at {check.relative_to(REPO)}/overlay.png, then fill "labels" (and "drop") in sheet.json.')


def cmd_build(args):
    d, pic, sheet = read_input(args.key)
    key = sheet.get('key', args.key)
    orig = np.array(Image.open(pic).convert('RGB'))
    H, W, _ = orig.shape
    lab, main, comps = detect_components(orig, sheet)
    chosen = choose_pieces(sheet, lab, comps)
    if not chosen:
        fail('no pieces chosen')

    out = ART_DIR / key
    (out / 'pieces').mkdir(parents=True, exist_ok=True)
    painted = np.zeros((H, W), bool)
    pieces = []
    for n, (pid, label, label_id) in enumerate(chosen, 1):
        mask = ndi.binary_fill_holes(lab == label_id)
        ys, xs = np.where(mask)
        x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
        rgba = np.dstack([orig[y0:y1, x0:x1], (mask[y0:y1, x0:x1] * 255).astype(np.uint8)])
        fname = f'p{n:02d}.png'
        Image.fromarray(rgba, 'RGBA').save(out / 'pieces' / fname)
        painted |= mask
        pieces.append(dict(id=pid, label=label, file=fname,
                           box=dict(x=int(x0), y=int(y0), w=int(x1 - x0), h=int(y1 - y0)), area=int(mask.sum())))
    # base.png: the picture with every piece (and its white border) painted out; the app draws pieces over it
    base = orig.copy()
    base[ndi.binary_dilation(painted, iterations=HALO)] = 255
    Image.fromarray(base).save(out / 'base.png')
    mx0, my0 = main['x'], main['y']
    Image.fromarray(orig[my0:my0 + main['h'], mx0:mx0 + main['w']]).save(out / 'pieces' / 'main.png')
    main_rec = dict(id=sheet['main'].get('id') or slug(sheet['main']['label']), label=sheet['main']['label'], box=main)
    (out / 'pieces.json').write_text(json.dumps({'main': main_rec, 'pieces': pieces}, indent=1))

    rel = lambda p: p.relative_to(REPO).as_posix()
    art = {p['id']: rel(out / 'pieces' / p['file']) for p in pieces}
    art[main_rec['id']] = rel(out / 'pieces' / 'main.png')
    js = sheet_js(
        header=(f"Sheet: {sheet['name']}. {sheet['rights']}\n"
                f"   Boxes are pixels of the picture ({W} x {H}). Pieces are cut from the picture by tools/intake.py\n"
                f"   (flood fill of the cream background). Cut-out files live in {rel(out)}/pieces/."),
        ref=(W, H), sheet_id=sheet.get('id', f'{key}-01'), key=key, name=sheet['name'],
        art=art, main=main_rec, stickers=pieces, base=rel(out / 'base.png'))
    js_path = REPO / 'js' / 'sheets' / f'{key}.js'
    js_path.write_text(js)
    wire_index(key)

    problems = validate(key, js_path, W, H, main_rec, pieces)
    montage(d / 'check' / 'pieces.png', out / 'pieces', pieces)
    print(f'{key}: {len(pieces)} stickers + main picture; wrote {rel(out)}/, {rel(js_path)}, index.html tag')
    print(f'look at {rel(d / "check" / "pieces.png")} for the cut-outs')
    if problems:
        fail('problems:\n  ' + '\n  '.join(problems))
    if args.layouts:
        import reflow_sheet
        for preset in sorted(reflow_sheet.PRESETS):
            reflow_sheet.reflow(out, sheet['name'], preset)
    print('next: node tools/smoke_test.js' + (' --layouts' if args.layouts else ''))


def wire_index(key):
    """Add (or re-version) the sheet's <script> tag in index.html, before js/native.js."""
    html = INDEX.read_text()
    stamp = datetime.datetime.now().strftime('%Y%m%d%H%M')
    tag = f'<script src="js/sheets/{key}.js?v='
    if tag in html:
        html = re.sub(re.escape(tag) + r'[^"]*"', f'{tag}{stamp}"', html)
    else:
        m = re.search(r'^(\s*)<script src="js/native\.js', html, re.M)
        if not m:
            fail('index.html has no js/native.js script tag to insert before')
        html = html[:m.start()] + f'{m.group(1)}{tag}{stamp}"></script>\n' + html[m.start():]
    INDEX.write_text(html)


def validate(key, js_path, W, H, main, pieces):
    problems = []
    ids = [p['id'] for p in pieces] + [main['id']]
    if len(set(ids)) != len(ids):
        problems.append('duplicate ids')
    for p in pieces + [main]:
        b = p['box']
        if b['x'] < 0 or b['y'] < 0 or b['x'] + b['w'] > W or b['y'] + b['h'] > H:
            problems.append(f"{p['id']}: box outside the picture")
    out = ART_DIR / key
    for f in [out / 'base.png', out / 'pieces' / 'main.png'] + [out / 'pieces' / p['file'] for p in pieces]:
        if not f.is_file():
            problems.append(f'missing {f.relative_to(REPO)}')
    if not js_path.is_file():
        problems.append('sheet file not written')
    if f'js/sheets/{key}.js' not in INDEX.read_text():
        problems.append('index.html tag missing')
    return problems


def montage(path, pieces_dir, pieces):
    """A contact sheet of the cut-outs on a blue-grey backdrop, to check the cuts by eye."""
    path.parent.mkdir(exist_ok=True)
    W, x, y, row_h = 1200, 10, 10, 0
    canvas = Image.new('RGBA', (W, 2400), (120, 140, 170, 255))
    for p in pieces:
        im = Image.open(pieces_dir / p['file']).convert('RGBA')
        im.thumbnail((180, 180))
        if x + im.width + 10 > W:
            x, y, row_h = 10, y + row_h + 10, 0
        canvas.alpha_composite(im, (x, y))
        x += im.width + 10
        row_h = max(row_h, im.height)
    canvas.crop((0, 0, W, y + row_h + 10)).save(path)


def cmd_list(_args):
    if not INPUT_DIR.is_dir():
        print('no inputs yet')
        return
    for d in sorted(p for p in INPUT_DIR.iterdir() if p.is_dir()):
        if not (d / 'sheet.json').is_file():
            continue
        sheet = json.loads((d / 'sheet.json').read_text())
        key = sheet.get('key', d.name)
        built = (ART_DIR / key / 'pieces.json').is_file()
        print(f'{d.name:<16} {"built" if built else "not built":<10} {sheet.get("name", "?")}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    p = sub.add_parser('new', help='save a picture as planning/input/<key>/')
    p.add_argument('key')
    p.add_argument('--picture', required=True, help='the sticker-sheet picture to save')
    p.add_argument('--name', required=True, help='sheet name, three or more words')
    p.add_argument('--rights', required=True, help='where it came from and that it is free to publish')
    p.add_argument('--main', required=True, help='label of the middle picture')
    p.set_defaults(fn=cmd_new)
    p = sub.add_parser('detect', help='find pieces; writes check/overlay.png')
    p.add_argument('key')
    p.set_defaults(fn=cmd_detect)
    p = sub.add_parser('build', help='cut pieces and write the sheet')
    p.add_argument('key')
    p.add_argument('--layouts', action='store_true', help='also reflow for phone and iPad (tools/reflow_sheet.py)')
    p.set_defaults(fn=cmd_build)
    p = sub.add_parser('list', help='inputs and whether each is built')
    p.set_defaults(fn=cmd_list)
    args = ap.parse_args()
    args.fn(args)


if __name__ == '__main__':
    main()
