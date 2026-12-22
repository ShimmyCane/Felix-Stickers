# planning/input

One folder per sticker sheet that was given to us, kept so the sheet can be rebuilt any time:

```
planning/input/<key>/
  picture.png     the sticker-sheet picture as received (never edited)
  sheet.json      name, rights, main picture label, piece labels (see tools/intake.py for every key)
  check/          overlay.png and pieces.png made by the tools (not committed)
```

Add one with `python3 tools/intake.py new <key> --picture ... --name "..." --rights "..." --main "..."`,
then follow the steps in `.claude/skills/make-sticker-sheet/SKILL.md`. `python3 tools/intake.py list` shows
what has been built. Only public pictures belong here: this repo is public.
