# CLAUDE.md — js-animations

Playground for exploring JS/canvas animations, largely built with AI
assistance. No fixed direction yet — each animation is a standalone,
self-contained HTML page (open directly in a browser, no build step, no
server needed) living in `pieces/`.

- `index.html` — gallery: cards with a live preview for every piece in
  `pieces/`, filterable by category, click through to open one full-page.
  Static, no server needed. The `PIECES` array is generated, not hand-edited.

- `build-gallery.js` — regenerates the `PIECES` array in `index.html` from a
  metadata comment in each piece file. **When adding a new animation:** drop
  the file into `pieces/`, add a comment right after `<!DOCTYPE html>`:
  ```
  <!-- gallery:
  title: Piece Title
  category: loader | scroller | screensaver | tool
  tag: micro-loader | marquee | generative | live editor
  desc: One sentence for the gallery card.
  -->
  ```
  then run `node build-gallery.js` from this folder to rewrite `index.html`.
  Also add a line to the list below — that part is still manual.

- `PROMPT-SCAFFOLD.md` — reusable template for prompting an LLM to generate
  new animations (micro-loaders, infinite scrollers, dwitter-style
  screensavers). Copy/fill/paste when starting a new piece.

- `DRIVEBY-TEMPLATE.html` — blank starting point for "drive-by" scenic
  scrollers (parallax silhouette layers + optional wavy atmosphere band,
  e.g. forest/desert/mountain/city passing scenes). Splits each file into
  a small `SCENE` config (colors, per-layer spread/height/speed/baseline,
  an optional list of atmosphere bands) plus a shared, scene-agnostic
  `ENGINE` (canvas/DPR/resize, deterministic item placement, parallax
  scroll+wrap, atmosphere rendering, rAF loop with visibility pause). To
  add a new scene: copy this file into `pieces/`, add the gallery
  metadata comment, edit only `SCENE` and your `draw` function(s), leave
  `ENGINE` alone. `pieces/forest.html` is the reference implementation.

- `pieces/forest-drive.html` — dwitter-style live-coding viewer: a canvas
  (top) driven by a short `u(t)` function typed into an editor (bottom),
  recompiled ~380ms after you stop typing. Default snippet renders a
  looping night forest drive (scrolling parallax pine layers, sky gradient,
  stars, moon, car window frame). Started as a scratch experiment
  (`scratch/forest-drive.html`).

- `pieces/orbit-field.html` — generative screensaver (Category C): particle
  clusters slowly orbiting fixed centers with breathing radii, low-alpha
  trail fill. Seamless 20s loop via integer-multiple angular speeds.
  Generated as a worked example of the prompt scaffold.

- `pieces/pulse-rings.html` — micro-loader (Category A): three CSS-only
  concentric rings pulsing outward, staggered via animation-delay.
  Transform/opacity only, no JS.

- `pieces/marquee-tags.html` — infinite scroller (Category B): a row of
  pill tags drifting right-to-left, pure CSS translateX 0→-50% over
  duplicated content, pauses on hover.

- `pieces/flow-field.html` — generative screensaver (Category C): a grid of
  line segments whose angle comes from layered sin/cos of position and
  time, low-alpha trail. Seamless 24s loop via integer-multiple time terms.

- `pieces/goo-blob.html` — micro-loader (Category A): three circles
  animated via transform only, merged into an organic morphing blob by an
  SVG blur+contrast ("goo") filter.

- `pieces/starfield-drift.html` — generative screensaver (Category C):
  layered parallax stars drifting via position wrapped with modulo rather
  than a fixed loop length — seamless indefinitely since a random field
  looks the same after any wrap.

- `pieces/forest.html` — generative screensaver (Category C): parallax pine
  layers with pixel-locked baselines and a single wavy fog band drifting
  behind the trees. Rebuilt on the drive-by
  scroller pattern — see `DRIVEBY-TEMPLATE.html`.

- `pieces/driveby-worlds.html` — **Drive-By Worlds** (was `western.html`;
  rewritten 2026-12-18, expanded 2026-12-19). Side-window parallax drive
  through 20 swappable worlds: desert (golden hour + night), savanna, pine
  valley, harvest country, prairie storm, northern lights, highlands,
  tuscany, sakura, coast road, karst jungle, the deep (underwater), faerie
  hollow, hallow's eve, ember lands (volcano), red planet, xeno prime,
  outrun (synthwave grid), night city. Not built on `DRIVEBY-TEMPLATE.html`.
  Structure: `SPRITES` (~50 tiny silhouette draw fns, `(x, groundY, size,
  r, t)`), `THEMES` (palette + layers + actors + motes + sky extras like
  `aurora`, `rays`, `lightning`; layer extras like `water`, `grid`,
  `wires`), and a generic engine below. Layer color is lerped `near`→`far`
  by depth, so a palette swap re-tints everything. Picker strip at the
  bottom (CSS-painted thumbnails built from each theme's palette, appears
  on mouse move) plus a tour mode that auto-advances every 30s with a
  crossfade. Keys: ←/→ theme, ↑/↓ speed, space pause, T tour; click =
  next. URL: `?theme=coast`, `?tour=1`, `?t=40` fast-forwards the sim
  (use for headless screenshots — Chrome's `--virtual-time-budget` hangs
  on the endless rAF loop). New world = copy a theme object in `THEMES`,
  change colors and the sprite names in `items`; it joins the picker
  automatically.

Hosting: published via GitHub Pages at https://treysu.github.io/js-animations/
(repo `treysu/js-animations`, Pages from `main` /root), linked from the
"Vibe" index at https://treysu.github.io/vibe/ (lives in the
`treysu.github.io` repo). Pushing to `main` updates the live site, so
everything committed here is public.

Accessibility conventions (keep for new pieces): honour
`prefers-reduced-motion` (render a still frame instead of looping), give
the page a `<title>` plus a visually hidden `<h1>`, mark decorative canvases
`aria-hidden`, and keep any controls keyboard-reachable with visible focus.
The gallery loads every piece as a live preview in a sandboxed iframe;
pieces with UI should hide it when embedded (`window.self !== window.top`).

Status: active, just getting started (2026-07-21). Add new experiments to
`pieces/`; promote a piece into its own tool only if it outgrows "single
animation file." Open `index.html` for a browsable gallery of everything
in this folder.
