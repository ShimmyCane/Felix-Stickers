# Prompts for new sets

Three versions of each job, for three tiers of model: **high** (most capable), **medium** (balanced) and **low** (fastest, cheapest). Use the tier you have; the page in the app shows the same text.

- `sticker-set.<tier>.md`: draw six stickers for one part (a or b) of a set.
- `scene.<tier>.md`: draw one background scene for a set.
- `KEY` and `PART` are replaced by the set key (for example `woods`) and the part (`a` or `b`).

The text is edited here and built into `planning/prompts/prompts.json` and `js/prompts.js`:

```bash
node tools/build_prompts.js --check   # placeholders and sizes
node tools/build_prompts.js           # writes both generated files
```

Read `planning/lessons_learned.md` before changing a prompt. Changes are welcome: send a pull request, or export the JSON from the settings page with your edits.
