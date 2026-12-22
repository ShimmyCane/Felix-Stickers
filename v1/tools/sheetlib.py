"""Shared helpers for the sticker-sheet tools (intake.py, reflow_sheet.py)."""
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]


def q(text):
    """A JavaScript single-quoted string literal (so labels with an apostrophe cannot break the file)."""
    text = str(text).replace('\\', '\\\\').replace("'", "\\'").replace('\n', ' ').replace('\r', ' ')
    return f"'{text}'"


def slug(label):
    """A short id from a label: 'Baby's bottle' -> 'babys_bottle'."""
    s = re.sub(r"[^a-z0-9]+", '_', label.lower().replace("'", '')).strip('_')
    return s or 'piece'


def unique_ids(labels):
    """Slugs for labels, made unique by a numeric suffix."""
    seen, out = {}, []
    for label in labels:
        base = slug(label)
        seen[base] = seen.get(base, 0) + 1
        out.append(base if seen[base] == 1 else f'{base}_{seen[base]}')
    return out


def _box(b):
    return f"{{ x: {round(b['x'])}, y: {round(b['y'])}, w: {round(b['w'])}, h: {round(b['h'])} }}"


def sheet_js(*, header, ref, sheet_id, key, name, art, main, stickers, base=None):
    """Sheet data in the format js/app.js reads (window.FS_EXTRA_SHEETS).

    header   comment text, without the comment marks (may span lines)
    ref      (w, h) of the picture the boxes are measured on
    art      {sticker id: image path}; used for the sheet and for placed stickers
    main     {'id', 'label', 'box'}
    stickers list of {'id', 'label', 'box'}
    base     path of the base picture, or None to show the plain sheet colour
    """
    art_js = ',\n'.join(f'      {k}: {q(v)}' for k, v in art.items())
    base_js = f'    base: {q(base)},\n' if base else ''
    stickers_js = ',\n'.join(
        f"    {{ id: {q(s['id'])}, label: {q(s['label'])}, box: {_box(s['box'])}, svg: '' }}" for s in stickers)
    return f"""/* {header} */
window.FS_EXTRA_SHEETS = (window.FS_EXTRA_SHEETS || []).concat([{{
  ref: {{ w: {ref[0]}, h: {ref[1]} }},
  id: {q(sheet_id)},
  key: {q(key)},
  name: {q(name)},
  mainFirst: true,   // the main picture is drawn under the features, so a feature on its edge is still tappable
  native: {{
{base_js}    art: {{
{art_js}
    }},
    // Placed stickers use the same cutouts as the sheet.
    placed: {{
{art_js}
    }}
  }},
  main: {{
    id: {q(main['id'])}, label: {q(main['label'])},
    box: {_box(main['box'])}, svg: ''
  }},
  stickers: [
{stickers_js}
  ]
}}]);
"""


def wire_script(rel):
    """Add (or re-version) <script src="rel"> in index.html, just before js/native.js. Layouts go in the same way."""
    import datetime, re
    index = REPO / 'index.html'
    html = index.read_text()
    stamp = datetime.datetime.now().strftime('%Y%m%d%H%M')
    tag = f'<script src="{rel}?v='
    if tag in html:
        html = re.sub(re.escape(tag) + r'[^"]*"', f'{tag}{stamp}"', html)
    else:
        m = re.search(r'^(\s*)<script src="js/native\.js', html, re.M)
        if not m:
            raise SystemExit('index.html has no js/native.js script tag to insert before')
        html = html[:m.start()] + f'{m.group(1)}{tag}{stamp}"></script>\n' + html[m.start():]
    index.write_text(html)


def unwire_script(rel):
    """Remove the <script src="rel"> line from index.html, if there."""
    import re
    index = REPO / 'index.html'
    html = re.sub(r'^[ \t]*<script src="' + re.escape(rel) + r'\?v=[^"]*"></script>\n', '', index.read_text(), flags=re.M)
    index.write_text(html)
