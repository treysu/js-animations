# Prompt scaffold for generating animations

A reusable template for prompting an LLM to generate a new lightweight,
aesthetic animation for this project. Copy the relevant block, fill in the
brackets, delete what doesn't apply.

## Base prompt (include in every request)

```
Generate a [CATEGORY] animation as a single self-contained [OUTPUT FORMAT — see options below].

Hard requirements:
- Vanilla JS/CSS only. No libraries, no build step, no external assets or fonts.
- Animate only `transform` and `opacity` (GPU-friendly). Never animate `width`,
  `top`/`left`, `box-shadow` spread, etc. in a loop.
- Respect `prefers-reduced-motion: reduce` — freeze on frame one or slow to a crawl.
- If it runs a rAF loop: pause it via the Page Visibility API when the tab is
  hidden, and make sure it can be cleanly stopped/removed (no dangling loop).
- Loop seamlessly, forever — no visible jump, reset, or stutter at the seam.
- Palette: [2–4 colors, or describe a mood/vibe] — restraint over noise,
  generous negative space. This should read as calm and ambient, not
  attention-grabbing, unless I say otherwise.
- Keep it small: [rough size budget, e.g. "under ~100 lines" or "under 5KB"].
- Comment only the non-obvious math (why a constant/formula was chosen), not
  what the code obviously does.
```

## Category add-ons

### A. Loading cluster / micro-loader
Small looping decorative widget — orbiting dots, morphing blob, pulsing rings,
that kind of thing. Meant to sit in a corner or inline, not fill the page.

```
- Fixed footprint: [e.g. "48x48px" or "fits a 200px-wide sidebar card"].
- Seamless loop via continuous phase, not a reset: drive position/opacity
  purely from sin/cos of elapsed time (or CSS @keyframes 0%→100% back to the
  starting values) so there's no discontinuity — never accumulate state that
  has to be reset.
- Prefer CSS @keyframes/transitions if the motion is simple enough; only
  reach for canvas/JS if you need per-frame procedural variation.
```

### B. Infinite scroller (marquee)
Content drifts continuously horizontally or vertically and wraps invisibly.

```
- Direction: [horizontal | vertical]. Speed: [px/s, or "slow ambient drift"].
- Implementation: duplicate the scrolling content exactly once (two identical
  copies back to back), then animate `transform: translateX/Y` from 0 to
  -50% with `animation-timing-function: linear` and
  `animation-iteration-count: infinite`. That's the whole trick to a seamless
  loop — no JS needed for the scroll itself.
- Pause the animation on `:hover` / when off-screen (IntersectionObserver) if
  it's decorative chrome rather than the focal point.
- Content: [what's scrolling — logos, text ticker, images, shapes].
```

### C. Dwitter-style generative screensaver
Ambient, math-driven, ideally reads as: "huh, I could watch this for a while."

```
- Pure function of elapsed time t (seconds) — no accumulating/mutable state
  beyond what's needed for perf (e.g. a particle array seeded once). Given
  the same t, it should render the same frame every time.
- Design the motion to be periodic: pick a loop duration L and build phases
  as multiples of 2π/L, so it recurs seamlessly and could be screen-recorded
  into a perfect GIF loop.
- Scale for devicePixelRatio so it stays crisp; handle window resize.
- Favor a small idea pushed further over several unrelated effects layered
  together — one flow field, one particle system, one recursive shape, done well.
- Style: [flow field / orbiting particles / recursive geometry / noise
  terrain / plasma / cellular / your idea].
```

## Output format options

Pick one and put it in `[OUTPUT FORMAT]` above:

- **Standalone HTML file** — full `<!DOCTYPE html>` page, drop into
  `pieces/` and open directly in a browser (matches the convention in this
  project: see `pieces/forest-drive.html`). Then add it to the gallery —
  see `index.html`'s `PIECES` array.
- **Embeddable snippet** — a `<div>` + scoped `<style>` + IIFE `<script>`
  block meant to be pasted into an existing page (namespace any classes/IDs
  to avoid collisions).
- **Dwitter `u(t)` body** — just the function body (using globals `t`, `c`,
  `x`, `S`, `C`, `T`, `R` per `pieces/forest-drive.html`'s convention),
  pasteable straight into the editor in `pieces/forest-drive.html` for
  instant iteration. Best for category C. No need to keep it under 140
  chars unless you want the actual dwitter-golfing challenge — that viewer
  just runs whatever you paste.

## Example filled-in prompts

**Micro-loader:**
> Generate a loading cluster animation as an embeddable snippet. Vanilla
> CSS/JS only, no deps. Fixed footprint 40x40px. Three dots orbiting a center
> point at different radii/speeds via CSS @keyframes transform, fading
> opacity as they pass behind an implied center. Palette: single accent color
> on transparent background so it sits on any surface. Respects
> prefers-reduced-motion. Under 40 lines.

**Scroller:**
> Generate a horizontal infinite scroller as an embeddable snippet. A row of
> small pill-shaped tags drifting right-to-left at ~30px/s, pure CSS
> transform loop (duplicate content once, translateX 0→-50%, linear,
> infinite). Pauses on hover. Muted palette, low contrast against a dark
> background — ambient, not a ticker demanding attention.

**Screensaver:**
> Generate a dwitter-style generative screensaver as a `u(t)` body for
> pieces/forest-drive.html. A flow field of a few hundred short line segments whose
> angle comes from layered sin/cos noise of position and t, slowly drifting
> and redrawing with a faint trail (low-alpha fillRect instead of clearRect).
> Cool monochrome palette on near-black. Should loop cleanly every ~20s.

## Loop-seam checklist (before calling it done)

- [ ] Watch it for 2+ full loop cycles — does the seam actually disappear, or
      just get harder to see?
- [ ] Does it hold at 60fps with dev tools' CPU throttling on ("4x slowdown")?
- [ ] Does `prefers-reduced-motion: reduce` actually change something?
- [ ] Does it stop consuming CPU when the tab/panel is hidden?
- [ ] Would this still feel calm at 3am on a screensaver, or is it too busy?
