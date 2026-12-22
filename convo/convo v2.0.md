# Felix Stickers: Convo v2.0

**Round:** V2 (2026-12-22)

## Jimmy's notes
> Archive the existing as V1. Reimagine this. Keep it as true to actual as possible. Use sub agents to create new stickers.

> So on an iPhone, obviously you'll have to fit for sticker on to the main page. Kind of share the space but on an iPad yeah we can have a whole sticker sheet and whole separate sticker scenery to drop those on.

## Claude's reading
- "True to actual": real sticker behaviour and materials, and stickers of real things drawn true to life.
- V1 is moved whole to `v1/` and still plays; V2 links to it in settings.
- iPhone: one shared page. iPad: sheet and scene apart.

## Questions
1. Is the peel right on a real iPad: too easy, too stiff, or good?
   - Answer:
2. A new sticker lies with one edge up until it is tapped flat. Keep that, or stick at once?
   - Answer:
3. Sound is still parked. A soft peel and press sound would add a lot. Add it?
   - Answer:

## Scenes in the same tone (Jimmy, 2026-12-22)
> Ok, love the graphics in the background. Can you create a script that will allow me to generate similar tone, but various subjects. If not maybe a prompt description for working with Claude to generate these types of graphics since normal graphics are typically weak

A plain script cannot draw a new subject, so: a prompt (`planning/scene_prompt.md`), a command (`/make-scene`) and a checking script (`tools/render_scene.js`). Tested cold by two sub-agents: `scenes/harbour.svg` and `scenes/workshop.svg`; their complaints were fixed in the prompt.
